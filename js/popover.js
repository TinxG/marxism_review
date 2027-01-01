/* ==========================================================================
   Rich Inline Formatting (Wiki Hyperlinks + Recite Masks) & Hover Popover
   ========================================================================== */
(function () {
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Formats inline manuscript markup:
   * - [[wiki-id|Custom Label]] or [[wiki-id]] -> interactive Wiki hyperlink
   * - {{keyword}} -> recite mask span (hidden in Recite Mode, click to reveal)
   * - **bold** -> <strong>bold</strong>
   */
  function formatInline(text) {
    if (!text) return '';
    let html = escapeHtml(text);

    // Wiki hyperlinks: [[id|label]] or [[id]]
    html = html.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/gi, (_, id, label) => {
      const termObj = window.MARX_INDEX && window.MARX_INDEX.wikiById[id];
      const display = label || (termObj ? termObj.term : id);
      if (!termObj) return `<span>${display}</span>`;
      return `<a class="wiki-link" href="#wiki/${id}" data-wiki-id="${id}">${display}</a>`;
    });

    // Recite mask spans: {{text}}
    html = html.replace(/\{\{([^}]+)\}\}/g, '<span class="mask-term" tabindex="0" title="背诵模式下点击核对">$1</span>');

    // Bold emphasis: **text**
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

    return html;
  }

  // Hover Popover Controller
  const popoverEl = document.getElementById('wiki-popover');
  let hideTimer = null;
  let currentId = null;

  function renderPopoverContent(term) {
    const exams = (window.MARX_INDEX && window.MARX_INDEX.wikiToExams[term.id]) || [];
    const pointsHtml = (term.keyPoints || [])
      .slice(0, 3)
      .map((p) => `<li>${escapeHtml(p)}</li>`)
      .join('');

    return `
      <div class="pop-head">
        <div class="pop-term">${escapeHtml(term.term)}</div>
        ${term.textbookRef ? `<span class="pop-ref">${escapeHtml(term.textbookRef)}</span>` : ''}
      </div>
      ${term.en ? `<div class="pop-en">${escapeHtml(term.en)}</div>` : ''}
      <div class="pop-def">${escapeHtml(term.oneLiner)}</div>
      ${pointsHtml ? `<ul class="pop-points">${pointsHtml}</ul>` : ''}
      <div class="pop-foot">
        <span class="pop-stat">关联历年真题 ${exams.length} 道</span>
        <a class="pop-go" href="#wiki/${term.id}">进入 Wiki 词条 →</a>
      </div>
    `;
  }

  function positionPopover(anchorRect) {
    const pad = 12;
    const popW = popoverEl.offsetWidth || 340;
    const popH = popoverEl.offsetHeight || 200;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let left = anchorRect.left + anchorRect.width / 2 - popW / 2;
    if (left < pad) left = pad;
    if (left + popW > vw - pad) left = vw - popW - pad;

    let top = anchorRect.bottom + 8;
    if (top + popH > vh - pad) {
      top = anchorRect.top - popH - 8;
    }
    if (top < pad) top = pad;

    popoverEl.style.left = `${Math.round(left)}px`;
    popoverEl.style.top = `${Math.round(top)}px`;
  }

  function showPopover(target) {
    const id = target.getAttribute('data-wiki-id');
    const term = window.MARX_INDEX && window.MARX_INDEX.wikiById[id];
    if (!term) return;
    clearTimeout(hideTimer);
    if (currentId !== id) {
      currentId = id;
      popoverEl.innerHTML = renderPopoverContent(term);
    }
    popoverEl.classList.add('visible');
    popoverEl.setAttribute('aria-hidden', 'false');
    positionPopover(target.getBoundingClientRect());
  }

  function scheduleHide() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      popoverEl.classList.remove('visible');
      popoverEl.setAttribute('aria-hidden', 'true');
      currentId = null;
    }, 180);
  }

  function hideImmediately() {
    clearTimeout(hideTimer);
    popoverEl.classList.remove('visible');
    popoverEl.setAttribute('aria-hidden', 'true');
    currentId = null;
  }

  document.addEventListener('mouseover', (e) => {
    const link = e.target.closest('.wiki-link');
    if (link) {
      showPopover(link);
    }
  });

  document.addEventListener('mouseout', (e) => {
    const link = e.target.closest('.wiki-link');
    if (link) {
      const to = e.relatedTarget;
      if (to && (to === popoverEl || popoverEl.contains(to))) return;
      scheduleHide();
    }
  });

  if (popoverEl) {
    popoverEl.addEventListener('mouseenter', () => clearTimeout(hideTimer));
    popoverEl.addEventListener('mouseleave', scheduleHide);
    popoverEl.addEventListener('click', (e) => {
      if (e.target.closest('a')) hideImmediately();
    });
  }

  window.addEventListener('scroll', hideImmediately, { passive: true });
  window.addEventListener('hashchange', hideImmediately);

  window.MARX_FMT = {
    escapeHtml,
    formatInline,
    hidePopover: hideImmediately
  };
})();
