/* ==========================================================================
   Main Application Controller
   - Builds unified bidirectional index (Overview <-> Wiki <-> Past Exams)
   - Hash Tree Router (#overview/..., #exams/..., #wiki/..., #toolkit/...)
   - Left Sidebar Tree Navigation (with Topic/Year dual view for Exams)
   - Recite Mask Mode + Global Ctrl+K Command Palette Search
   ========================================================================== */
(function () {
  const esc = (s) => window.MARX_FMT.escapeHtml(s);

  const state = {
    tab: 'overview',
    sub: 'intel',
    anchor: null,
    examViewMode: 'topic', // 'topic' | 'year'
    examTypeFilter: '全部',
    examQuery: '',
    wikiQuery: '',
    toggledGroups: new Map(), // key -> boolean (true=expanded, false=collapsed)
    orderedExamIds: []
  };

  function isGroupCollapsed(key, defaultCollapsed, forceOpen) {
    if (forceOpen) return false;
    if (state.toggledGroups.has(key)) return !state.toggledGroups.get(key);
    return defaultCollapsed;
  }

  /* ========================================================================
     1. Build Unified Cross-Link Index & Automatic Reverse Lookup
     ======================================================================== */
  function buildIndexes() {
    const D = window.MARX_DATA;
    const chapterById = {};
    const wikiById = {};
    const examById = {};
    const wikiToExams = {};

    (D.overview ? D.overview.chapters : []).forEach((ch) => {
      chapterById[ch.id] = ch;
    });

    D.wiki.forEach((w) => {
      wikiById[w.id] = w;
      wikiToExams[w.id] = [];
    });

    D.exams.forEach((q) => {
      examById[q.id] = q;
      const seen = new Set();
      (q.wikiIds || []).forEach((wid) => {
        if (wikiToExams[wid] && !seen.has(wid)) {
          wikiToExams[wid].push(q);
          seen.add(wid);
        }
      });
    });

    // Sort wikiToExams newest first
    Object.values(wikiToExams).forEach((arr) => {
      arr.sort((a, b) => (b.yearNum || 0) - (a.yearNum || 0));
    });

    window.MARX_INDEX = { chapterById, wikiById, examById, wikiToExams };

    const exBadge = document.getElementById('tab-exams-count');
    const wkBadge = document.getElementById('tab-wiki-count');
    if (exBadge) exBadge.textContent = String(D.exams.length);
    if (wkBadge) wkBadge.textContent = String(D.wiki.length);
  }

  /* ========================================================================
     2. Sidebar Rendering (Context-Aware Tree for Each Bookmark)
     ======================================================================== */
  function renderSidebar() {
    const header = document.getElementById('sidebar-header');
    const tree = document.getElementById('sidebar-tree');
    const D = window.MARX_DATA;

    if (state.tab === 'overview') {
      header.innerHTML = `<div class="sidebar-section-label"><span>复习提纲 · 树形目录</span><span>${D.overview.chapters.length} 章</span></div>`;
      let html = `
        <a class="tree-item${state.sub === 'intel' ? ' active' : ''}" href="#overview/intel">
          <span class="tree-item-num">00</span>
          <span>考情总览与全局导图</span>
          <span class="tree-item-badge hot">总纲</span>
        </a>
      `;

      D.overview.chapters.forEach((ch) => {
        const isCurrentCh = state.sub === ch.id;
        const gKey = `ov-${ch.id}`;
        const collapsed = isGroupCollapsed(gKey, state.sub !== 'intel', isCurrentCh);
        html += `
          <div class="tree-group${collapsed ? ' collapsed' : ''}" data-group="${gKey}">
            <button class="tree-group-toggle" data-toggle-group="${gKey}">
              <span class="tree-caret">▾</span>
              <span>${esc(ch.code)} · ${esc(ch.shortTitle || ch.title)}</span>
              <span class="tree-group-count">${ch.sections.length}</span>
            </button>
            <div class="tree-children">
              <a class="tree-item${isCurrentCh && !state.anchor ? ' active' : ''}" href="#overview/${ch.id}">
                <span class="tree-item-num">导图</span>
                <span>本章全景与思维导图</span>
              </a>
              ${ch.sections
                .map(
                  (s) => `
                <a class="tree-item${isCurrentCh && state.anchor === s.id ? ' active' : ''}" href="#overview/${ch.id}/${s.id}">
                  <span class="tree-item-num">${esc(s.num)}</span>
                  <span>${esc(s.title)}</span>
                  ${s.heat === 3 ? '<span class="tree-item-badge hot">必考</span>' : ''}
                </a>`
                )
                .join('')}
            </div>
          </div>`;
      });
      tree.innerHTML = html;
      return;
    }

    if (state.tab === 'exams') {
      const types = ['全部', '辨析', '材料', '简答', '论述', '问答'];
      header.innerHTML = `
        <div class="sidebar-section-label"><span>历年真题库</span><span>${D.exams.length} 题</span></div>
        <div class="sidebar-view-switch">
          <button class="view-switch-btn${state.examViewMode === 'topic' ? ' active' : ''}" data-ex-mode="topic">按专题树</button>
          <button class="view-switch-btn${state.examViewMode === 'year' ? ' active' : ''}" data-ex-mode="year">按年份卷</button>
        </div>
        <input class="sidebar-search" id="exam-sidebar-search" type="text" placeholder="筛选年份、考点或题干…" value="${esc(state.examQuery)}" />
        <div class="type-filter-bar">
          ${types
            .map(
              (t) => `<button class="mini-chip${state.examTypeFilter === t ? ' active' : ''}" data-ex-type="${t}">${t}</button>`
            )
            .join('')}
        </div>
      `;

      const qText = state.examQuery.trim().toLowerCase();
      const filtered = D.exams.filter((q) => {
        if (state.examTypeFilter !== '全部' && q.type !== state.examTypeFilter) return false;
        if (!qText) return true;
        return (
          q.title.toLowerCase().includes(qText) ||
          q.prompt.toLowerCase().includes(qText) ||
          q.year.toLowerCase().includes(qText) ||
          q.topic.toLowerCase().includes(qText)
        );
      });

      const groups = new Map();
      if (state.examViewMode === 'topic') {
        filtered.forEach((q) => {
          const key = `${q.part} › ${q.topic}`;
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(q);
        });
      } else {
        const sortedByYear = [...filtered].sort((a, b) => (b.yearNum || 0) - (a.yearNum || 0));
        sortedByYear.forEach((q) => {
          if (!groups.has(q.year)) groups.set(q.year, []);
          groups.get(q.year).push(q);
        });
      }

      const orderedIds = [];
      let html = '';
      groups.forEach((items, label) => {
        items.forEach((q) => orderedIds.push(q.id));
        const gKey = `ex-${state.examViewMode}-${label}`;
        const hasActive = items.some((q) => q.id === state.sub);
        const collapsed = isGroupCollapsed(gKey, true, hasActive || Boolean(qText));
        html += `
          <div class="tree-group${collapsed ? ' collapsed' : ''}" data-group="${esc(gKey)}">
            <button class="tree-group-toggle" data-toggle-group="${esc(gKey)}">
              <span class="tree-caret">▾</span>
              <span>${esc(label)}</span>
              <span class="tree-group-count">${items.length}</span>
            </button>
            <div class="tree-children">
              ${items
                .map(
                  (q) => `
                <a class="tree-item${state.sub === q.id ? ' active' : ''}" href="#exams/${q.id}">
                  <span class="tree-item-num">${esc(q.year.replace('年', ''))}</span>
                  <span>${esc(q.title)}</span>
                  <span class="tree-item-badge type-${esc(q.type)}">${esc(q.type)}</span>
                </a>`
                )
                .join('')}
            </div>
          </div>`;
      });

      state.orderedExamIds = orderedIds;
      tree.innerHTML = html || '<div class="search-empty">未找到匹配的真题</div>';
      bindExamSidebarControls();
      return;
    }

    if (state.tab === 'wiki') {
      header.innerHTML = `
        <div class="sidebar-section-label"><span>Wiki 概念层级树</span><span>${D.wiki.length} 条</span></div>
        <input class="sidebar-search" id="wiki-sidebar-search" type="text" placeholder="检索名词、别名或英文…" value="${esc(state.wikiQuery)}" />
      `;
      const qText = state.wikiQuery.trim().toLowerCase();
      const filtered = D.wiki.filter((w) => {
        if (!qText) return true;
        return (
          w.term.toLowerCase().includes(qText) ||
          (w.en && w.en.toLowerCase().includes(qText)) ||
          (w.oneLiner && w.oneLiner.toLowerCase().includes(qText)) ||
          (w.aliases && w.aliases.some((a) => a.toLowerCase().includes(qText)))
        );
      });

      const groups = new Map();
      filtered.forEach((w) => {
        if (!groups.has(w.domain)) groups.set(w.domain, []);
        groups.get(w.domain).push(w);
      });

      let html = `
        <a class="tree-item${!state.sub ? ' active' : ''}" href="#wiki">
          <span class="tree-item-num">导图</span>
          <span>多层面概念思维导图</span>
          <span class="tree-item-badge hot">总览</span>
        </a>
      `;
      groups.forEach((items, domain) => {
        const gKey = `wk-${domain}`;
        const hasActive = items.some((w) => w.id === state.sub);
        const collapsed = isGroupCollapsed(gKey, Boolean(state.sub), hasActive || Boolean(qText));
        html += `
          <div class="tree-group${collapsed ? ' collapsed' : ''}" data-group="${esc(gKey)}">
            <button class="tree-group-toggle" data-toggle-group="${esc(gKey)}">
              <span class="tree-caret">▾</span>
              <span>${esc(domain)}</span>
              <span class="tree-group-count">${items.length}</span>
            </button>
            <div class="tree-children">
              ${items
                .map((w) => {
                  const cnt = (window.MARX_INDEX.wikiToExams[w.id] || []).length;
                  return `
                  <a class="tree-item${state.sub === w.id ? ' active' : ''}" href="#wiki/${w.id}">
                    <span>${esc(w.term)}</span>
                    ${cnt ? `<span class="tree-item-badge">${cnt}题</span>` : ''}
                  </a>`;
                })
                .join('')}
            </div>
          </div>`;
      });
      tree.innerHTML = html;

      const inp = document.getElementById('wiki-sidebar-search');
      if (inp) {
        inp.addEventListener('input', () => {
          state.wikiQuery = inp.value;
          const pos = inp.selectionStart;
          renderSidebar();
          const newInp = document.getElementById('wiki-sidebar-search');
          if (newInp) {
            newInp.focus();
            newInp.setSelectionRange(pos, pos);
          }
        });
      }
      return;
    }

    if (state.tab === 'toolkit') {
      const tk = D.toolkit;
      header.innerHTML = `<div class="sidebar-section-label"><span>考前冲刺工具箱</span><span>3 板块</span></div>`;
      tree.innerHTML = `
        <a class="tree-item${state.sub === 'methods' ? ' active' : ''}" href="#toolkit/methods">
          <span class="tree-item-num">01</span>
          <span>四步答题法与失分自查</span>
        </a>
        <div class="tree-group" data-group="tk-tpl">
          <button class="tree-group-toggle" data-toggle-group="tk-tpl">
            <span class="tree-caret">▾</span>
            <span>12 大高频标准模板</span>
            <span class="tree-group-count">12</span>
          </button>
          <div class="tree-children">
            <a class="tree-item${state.sub === 'templates' && !state.anchor ? ' active' : ''}" href="#toolkit/templates">
              <span class="tree-item-num">全部</span>
              <span>查看全部 12 套模板</span>
            </a>
            ${tk.templates
              .map(
                (t) => `
              <a class="tree-item${state.sub === 'templates' && state.anchor === t.id ? ' active' : ''}" href="#toolkit/templates/${t.id}">
                <span class="tree-item-num">${String(t.num).padStart(2, '0')}</span>
                <span>${esc(t.title)}</span>
              </a>`
              )
              .join('')}
          </div>
        </div>
        <a class="tree-item${state.sub === 'calculator' ? ' active' : ''}" href="#toolkit/calculator">
          <span class="tree-item-num">03</span>
          <span>政经计算题与交互公式器</span>
          <span class="tree-item-badge hot">必练</span>
        </a>
      `;
    }
  }

  function bindExamSidebarControls() {
    document.querySelectorAll('[data-ex-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.examViewMode = btn.getAttribute('data-ex-mode');
        renderSidebar();
      });
    });
    document.querySelectorAll('[data-ex-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.examTypeFilter = btn.getAttribute('data-ex-type');
        renderSidebar();
      });
    });
    const inp = document.getElementById('exam-sidebar-search');
    if (inp) {
      inp.addEventListener('input', () => {
        state.examQuery = inp.value;
        const pos = inp.selectionStart;
        renderSidebar();
        const newInp = document.getElementById('exam-sidebar-search');
        if (newInp) {
          newInp.focus();
          newInp.setSelectionRange(pos, pos);
        }
      });
    }
  }

  /* ========================================================================
     3. Hash Tree Router
     ======================================================================== */
  function parseHash() {
    const raw = (window.location.hash || '#overview/intel').replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);
    const tab = ['overview', 'exams', 'wiki', 'toolkit'].includes(parts[0]) ? parts[0] : 'overview';
    let sub = parts[1] || '';
    let anchor = parts[2] || '';

    if (tab === 'overview' && !sub) sub = 'intel';
    if (tab === 'exams' && !sub && window.MARX_DATA.exams.length) {
      sub = window.MARX_DATA.exams[0].id;
    }
    if (tab === 'toolkit' && !sub) sub = 'methods';

    return { tab, sub, anchor };
  }

  function navigate() {
    const { tab, sub, anchor } = parseHash();
    const prevTab = state.tab;
    const prevSub = state.sub;
    state.tab = tab;
    state.sub = sub;
    state.anchor = anchor;

    document.body.setAttribute('data-tab', tab);
    document.querySelectorAll('.bookmark-tab').forEach((btn) => {
      const isAct = btn.getAttribute('data-tab') === tab;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });

    // Close mobile sidebar drawer on navigation
    const shell = document.getElementById('book-shell');
    if (shell) shell.classList.remove('mobile-sidebar-open');

    renderSidebar();

    const canvas = document.getElementById('book-canvas');
    if (tab === 'overview') {
      if (sub === 'intel') {
        window.MARX_RENDER.renderOverviewIntel(canvas);
      } else {
        window.MARX_RENDER.renderOverviewChapter(canvas, sub, anchor);
      }
    } else if (tab === 'exams') {
      window.MARX_RENDER.renderExamQuestion(canvas, sub, state.orderedExamIds);
    } else if (tab === 'wiki') {
      if (!sub) {
        window.MARX_RENDER.renderWikiHome(canvas);
      } else {
        window.MARX_RENDER.renderWikiTerm(canvas, sub);
      }
    } else if (tab === 'toolkit') {
      window.MARX_RENDER.renderToolkit(canvas, sub);
      if (anchor) {
        requestAnimationFrame(() => {
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }

    if (!anchor || prevTab !== tab || prevSub !== sub) {
      if (!anchor) window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Keep active item visible inside left sidebar
    const activeItem = document.querySelector('#sidebar-tree .tree-item.active');
    if (activeItem) {
      activeItem.scrollIntoView({ block: 'nearest' });
    }
  }

  /* ========================================================================
     4. Global Ctrl+K Command Palette Search
     ======================================================================== */
  const searchState = { scope: 'all', results: [], selectedIdx: 0 };

  function buildSearchCorpus() {
    const D = window.MARX_DATA;
    const items = [];
    D.overview.chapters.forEach((ch) => {
      ch.sections.forEach((sec) => {
        items.push({
          scope: 'overview',
          badge: '总览',
          title: `${ch.code} ${sec.num} ${sec.title}`,
          snippet: sec.summary.replace(/\[\[[^|\]]+\|?([^\]]*)\]\]/g, '$1').replace(/\{\{|\}\}/g, ''),
          hash: `#overview/${ch.id}/${sec.id}`,
          haystack: `${ch.code} ${ch.title} ${sec.title} ${sec.summary} ${sec.examTag || ''}`.toLowerCase()
        });
      });
    });
    D.wiki.forEach((w) => {
      items.push({
        scope: 'wiki',
        badge: 'Wiki',
        title: w.term + (w.en ? ` · ${w.en}` : ''),
        snippet: w.oneLiner,
        hash: `#wiki/${w.id}`,
        haystack: `${w.term} ${w.en || ''} ${(w.aliases || []).join(' ')} ${w.domain} ${w.oneLiner} ${(w.keyPoints || []).join(' ')}`.toLowerCase()
      });
    });
    D.exams.forEach((q) => {
      items.push({
        scope: 'exams',
        badge: `${q.year}·${q.type}`,
        title: q.title,
        snippet: q.prompt,
        hash: `#exams/${q.id}`,
        haystack: `${q.year} ${q.type} ${q.part} ${q.topic} ${q.title} ${q.prompt}`.toLowerCase()
      });
    });
    D.toolkit.templates.forEach((t) => {
      items.push({
        scope: 'toolkit',
        badge: `模板${t.num}`,
        title: t.title,
        snippet: t.paragraphs[0].replace(/\[\[[^|\]]+\|?([^\]]*)\]\]/g, '$1').replace(/\{\{|\}\}/g, ''),
        hash: `#toolkit/templates/${t.id}`,
        haystack: `${t.title} ${t.category} ${t.paragraphs.join(' ')}`.toLowerCase()
      });
    });
    return items;
  }

  let searchCorpus = [];

  function runSearch(query) {
    const q = (query || '').trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    const list = searchCorpus.filter((it) => {
      if (searchState.scope !== 'all' && it.scope !== searchState.scope) return false;
      if (!tokens.length) return true;
      return tokens.every((tk) => it.haystack.includes(tk));
    });
    searchState.results = list.slice(0, 32);
    searchState.selectedIdx = 0;
    renderSearchResults();
  }

  function renderSearchResults() {
    const host = document.getElementById('search-results');
    if (!searchState.results.length) {
      host.innerHTML = '<div class="search-empty">没有找到匹配条目，试试换一个关键词（如：实践、剩余价值、2025、货币、人工智能）</div>';
      return;
    }
    host.innerHTML = searchState.results
      .map(
        (it, idx) => `
      <a class="search-item${idx === searchState.selectedIdx ? ' selected' : ''}" href="${it.hash}" data-sidx="${idx}">
        <span class="search-item-kind kind-${it.scope}">${esc(it.badge)}</span>
        <div style="min-width:0">
          <div class="search-item-title">${esc(it.title)}</div>
          <div class="search-item-snippet">${esc(it.snippet)}</div>
        </div>
      </a>`
      )
      .join('');
  }

  function openSearch() {
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('search-input');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    input.value = '';
    runSearch('');
    requestAnimationFrame(() => input.focus());
  }

  function closeSearch() {
    const modal = document.getElementById('search-modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  /* ========================================================================
     5. Event Wiring & Bootstrap
     ======================================================================== */
  function init() {
    buildIndexes();
    searchCorpus = buildSearchCorpus();

    // Top Colored Bookmark Tabs
    document.querySelectorAll('.bookmark-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = btn.getAttribute('data-tab');
        if (t === 'overview') window.location.hash = '#overview/intel';
        else if (t === 'exams') {
          const id = state.tab === 'exams' && state.sub ? state.sub : (window.MARX_DATA.exams[0] && window.MARX_DATA.exams[0].id) || '';
          window.location.hash = `#exams/${id}`;
        } else if (t === 'wiki') window.location.hash = '#wiki';
        else if (t === 'toolkit') window.location.hash = '#toolkit/methods';
      });
    });

    // Sidebar Toggle (Desktop collapse / Mobile drawer)
    const shell = document.getElementById('book-shell');
    const sbBtn = document.getElementById('sidebar-toggle');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (sbBtn) {
      sbBtn.addEventListener('click', () => {
        if (window.innerWidth <= 900) {
          shell.classList.toggle('mobile-sidebar-open');
        } else {
          shell.classList.toggle('sidebar-collapsed');
        }
      });
    }
    if (backdrop) {
      backdrop.addEventListener('click', () => shell.classList.remove('mobile-sidebar-open'));
    }

    // Sidebar Tree Group Expand/Collapse
    document.getElementById('sidebar-tree').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-toggle-group]');
      if (!btn) return;
      const key = btn.getAttribute('data-toggle-group');
      const groupEl = btn.closest('.tree-group');
      const nowCollapsed = groupEl.classList.toggle('collapsed');
      state.toggledGroups.set(key, !nowCollapsed);
    });

    // Recite Mask Mode Toggle & Click-to-Reveal
    const reciteBtn = document.getElementById('recite-toggle');
    if (reciteBtn) {
      reciteBtn.addEventListener('click', () => {
        const on = document.body.classList.toggle('recite-mode');
        reciteBtn.classList.toggle('active', on);
        if (!on) {
          document.querySelectorAll('.mask-term.revealed').forEach((el) => el.classList.remove('revealed'));
        }
      });
    }
    document.addEventListener('click', (e) => {
      const mask = e.target.closest('.mask-term');
      if (mask && document.body.classList.contains('recite-mode')) {
        mask.classList.toggle('revealed');
      }
    });

    // Search Modal Events
    const searchBtn = document.getElementById('search-trigger');
    const searchClose = document.getElementById('search-close');
    const searchModal = document.getElementById('search-modal');
    const searchInput = document.getElementById('search-input');
    const searchFilters = document.getElementById('search-filters');
    const searchResults = document.getElementById('search-results');

    if (searchBtn) searchBtn.addEventListener('click', openSearch);
    if (searchClose) searchClose.addEventListener('click', closeSearch);
    if (searchModal) {
      searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) closeSearch();
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', () => runSearch(searchInput.value));
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          searchState.selectedIdx = Math.min(searchState.results.length - 1, searchState.selectedIdx + 1);
          renderSearchResults();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          searchState.selectedIdx = Math.max(0, searchState.selectedIdx - 1);
          renderSearchResults();
        } else if (e.key === 'Enter' && searchState.results[searchState.selectedIdx]) {
          e.preventDefault();
          window.location.hash = searchState.results[searchState.selectedIdx].hash;
          closeSearch();
        }
      });
    }
    if (searchFilters) {
      searchFilters.addEventListener('click', (e) => {
        const chip = e.target.closest('[data-scope]');
        if (!chip) return;
        searchFilters.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        searchState.scope = chip.getAttribute('data-scope');
        runSearch(searchInput.value);
      });
    }
    if (searchResults) {
      searchResults.addEventListener('click', (e) => {
        if (e.target.closest('.search-item')) closeSearch();
      });
    }

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape') {
        closeSearch();
        window.MARX_FMT.hidePopover();
      }
    });

    window.addEventListener('hashchange', navigate);
    navigate();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
