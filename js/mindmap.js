/* ==========================================================================
   Native Offline Interactive SVG Mindmap Engine
   Supports expand/collapse subtrees, pan/zoom, crisp bezier edges,
   accent bars, and direct click-to-navigate links.
   ========================================================================== */
(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function cloneTree(node) {
    return {
      id: node.id,
      label: node.label,
      sub: node.sub || '',
      accent: node.accent || null,
      link: node.link || null,
      collapsed: Boolean(node.collapsed),
      children: (node.children || []).map(cloneTree)
    };
  }

  function estimateTextWidth(str, fontSize) {
    let w = 0;
    for (let i = 0; i < str.length; i++) {
      w += str.charCodeAt(i) > 255 ? fontSize * 1.02 : fontSize * 0.58;
    }
    return w;
  }

  function measureNode(node, depth) {
    const labelW = estimateTextWidth(node.label, depth === 0 ? 14.2 : 13.0);
    const subW = node.sub ? estimateTextWidth(node.sub, 11.0) : 0;
    const width = Math.max(106, Math.min(286, Math.ceil(Math.max(labelW, subW) + 34)));
    const height = node.sub ? 46 : 34;
    node._w = width;
    node._h = height;
    node._depth = depth;
  }

  function layoutTree(root) {
    const V_GAP = 14;
    const H_GAP = 50;
    let nextY = 0;

    function compute(node, depth, x) {
      measureNode(node, depth);
      node._x = x;
      const visibleChildren = node.collapsed ? [] : node.children;
      if (visibleChildren.length === 0) {
        node._y = nextY;
        nextY += node._h + V_GAP;
        return;
      }
      const childX = x + node._w + H_GAP;
      visibleChildren.forEach((c) => compute(c, depth + 1, childX));
      const first = visibleChildren[0];
      const last = visibleChildren[visibleChildren.length - 1];
      node._y = (first._y + first._h / 2 + last._y + last._h / 2) / 2 - node._h / 2;
    }

    compute(root, 0, 28);

    // Compute bounds
    let maxX = 0, maxY = 0;
    function walk(n) {
      if (n._x + n._w + 40 > maxX) maxX = n._x + n._w + 40;
      if (n._y + n._h + 28 > maxY) maxY = n._y + n._h + 28;
      if (!n.collapsed) n.children.forEach(walk);
    }
    walk(root);
    return { width: Math.max(maxX, 420), height: Math.max(maxY, 160) };
  }

  function setCollapseAll(node, collapsed, keepDepth) {
    if (node._depth >= keepDepth && node.children.length > 0) {
      node.collapsed = collapsed;
    } else if (!collapsed) {
      node.collapsed = false;
    }
    node.children.forEach((c) => setCollapseAll(c, collapsed, keepDepth));
  }

  function createSvgEl(tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function mountMindmap(container, mapData, options) {
    if (!container || !mapData || !mapData.root) return;
    const opts = options || {};
    const state = {
      root: cloneTree(mapData.root),
      tx: 14,
      ty: 14,
      scale: 1,
      dragging: false,
      startX: 0,
      startY: 0
    };

    container.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'mindmap-box';

    const toolbar = document.createElement('div');
    toolbar.className = 'mindmap-toolbar';
    toolbar.innerHTML = `
      <div class="mindmap-title">
        <span>${mapData.title || '逻辑思维导图'}</span>
        <span class="mindmap-hint">点击节点跳转 · 点击 +/- 折叠分支 · 拖拽平移</span>
      </div>
      <div class="mindmap-actions">
        <button class="mm-btn" data-act="expand">展开全部</button>
        <button class="mm-btn" data-act="collapse">收起二级</button>
        <button class="mm-btn" data-act="zoom-in">＋</button>
        <button class="mm-btn" data-act="zoom-out">－</button>
        <button class="mm-btn" data-act="reset">适配</button>
      </div>
    `;

    const viewport = document.createElement('div');
    viewport.className = 'mindmap-viewport' + (opts.tall ? ' tall' : '');

    const svg = createSvgEl('svg', { role: 'img', 'aria-label': mapData.title || '思维导图' });
    const gRoot = createSvgEl('g', { class: 'mm-stage' });
    svg.appendChild(gRoot);
    viewport.appendChild(svg);

    box.appendChild(toolbar);
    box.appendChild(viewport);
    container.appendChild(box);

    function applyTransform() {
      gRoot.setAttribute('transform', `translate(${state.tx.toFixed(1)}, ${state.ty.toFixed(1)}) scale(${state.scale.toFixed(3)})`);
    }

    function fitView(bounds) {
      const vw = viewport.clientWidth || 700;
      const vh = viewport.clientHeight || (opts.tall ? 460 : 360);
      const sx = (vw - 24) / bounds.width;
      const sy = (vh - 24) / bounds.height;
      state.scale = Math.max(0.58, Math.min(1.06, Math.min(sx, sy)));
      state.tx = Math.max(12, (vw - bounds.width * state.scale) / 2);
      state.ty = Math.max(12, (vh - bounds.height * state.scale) / 2);
      applyTransform();
    }

    function render(shouldFit) {
      const bounds = layoutTree(state.root);
      while (gRoot.firstChild) gRoot.removeChild(gRoot.firstChild);

      const linksLayer = createSvgEl('g', { class: 'mm-links' });
      const nodesLayer = createSvgEl('g', { class: 'mm-nodes' });
      gRoot.appendChild(linksLayer);
      gRoot.appendChild(nodesLayer);

      function draw(node) {
        const children = node.collapsed ? [] : node.children;
        children.forEach((child) => {
          const x1 = node._x + node._w + 17;
          const y1 = node._y + node._h / 2;
          const x2 = child._x;
          const y2 = child._y + child._h / 2;
          const mx = (x1 + x2) / 2;
          const path = createSvgEl('path', {
            class: 'mm-link',
            d: `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`
          });
          linksLayer.appendChild(path);
          draw(child);
        });

        const g = createSvgEl('g', {
          class: `mm-node depth-${node._depth}${node.link ? ' has-link' : ''}`,
          transform: `translate(${node._x}, ${node._y})`
        });

        const rect = createSvgEl('rect', {
          class: 'mm-card',
          x: 0,
          y: 0,
          width: node._w,
          height: node._h
        });
        g.appendChild(rect);

        // Colored left accent stripe for depth >= 1
        if (node._depth >= 1 && (node.accent || node.link)) {
          const color = node.accent || (node.link && node.link.startsWith('#wiki') ? '#A97222' : node.link && node.link.startsWith('#exams') ? '#B44C3A' : '#2B6E63');
          const bar = createSvgEl('rect', {
            x: 0,
            y: 0,
            width: 3.5,
            height: node._h,
            rx: 2,
            fill: color
          });
          g.appendChild(bar);
        }

        const label = createSvgEl('text', {
          class: 'mm-label',
          x: 12,
          y: node.sub ? 18 : 20.5
        });
        label.textContent = node.label;
        g.appendChild(label);

        if (node.sub) {
          const sub = createSvgEl('text', {
            class: 'mm-sub',
            x: 12,
            y: 34
          });
          sub.textContent = node.sub;
          g.appendChild(sub);
        }

        g.addEventListener('click', (e) => {
          e.stopPropagation();
          if (node.link) {
            window.location.hash = node.link;
          } else if (node.children.length > 0) {
            node.collapsed = !node.collapsed;
            render(false);
          }
        });

        // Expand/collapse button on right edge if node has children
        if (node.children.length > 0) {
          const btn = createSvgEl('g', {
            class: 'mm-toggle-btn',
            transform: `translate(${node._w + 9}, ${node._h / 2})`
          });
          btn.appendChild(createSvgEl('circle', { r: 8 }));
          const sign = createSvgEl('text', { x: 0, y: 0.5 });
          sign.textContent = node.collapsed ? '+' : '−';
          btn.appendChild(sign);
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            node.collapsed = !node.collapsed;
            render(false);
          });
          g.appendChild(btn);
        }

        nodesLayer.appendChild(g);
      }

      draw(state.root);
      if (shouldFit) {
        requestAnimationFrame(() => fitView(bounds));
      } else {
        applyTransform();
      }
      return bounds;
    }

    // Pan & Zoom interactions
    viewport.addEventListener('mousedown', (e) => {
      if (e.target.closest('.mm-node') || e.target.closest('.mm-toggle-btn')) return;
      state.dragging = true;
      state.startX = e.clientX - state.tx;
      state.startY = e.clientY - state.ty;
    });
    window.addEventListener('mousemove', (e) => {
      if (!state.dragging) return;
      state.tx = e.clientX - state.startX;
      state.ty = e.clientY - state.startY;
      applyTransform();
    });
    window.addEventListener('mouseup', () => { state.dragging = false; });

    viewport.addEventListener('wheel', (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      state.scale = Math.max(0.42, Math.min(1.85, state.scale * factor));
      applyTransform();
    }, { passive: false });

    toolbar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const act = btn.getAttribute('data-act');
      if (act === 'expand') {
        layoutTree(state.root);
        setCollapseAll(state.root, false, 1);
        render(true);
      } else if (act === 'collapse') {
        layoutTree(state.root);
        setCollapseAll(state.root, true, 1);
        render(true);
      } else if (act === 'zoom-in') {
        state.scale = Math.min(1.85, state.scale * 1.15);
        applyTransform();
      } else if (act === 'zoom-out') {
        state.scale = Math.max(0.42, state.scale * 0.87);
        applyTransform();
      } else if (act === 'reset') {
        render(true);
      }
    });

    render(true);
  }

  window.MARX_MINDMAP = { mount: mountMindmap };
})();
