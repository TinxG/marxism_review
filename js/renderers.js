/* ==========================================================================
   Manuscript View Renderers
   1. Overview (Exam Intel & Chapters with diverse anti-linear logic blocks)
   2. Past Exams (Dedicated single-question editorial manuscript view)
   3. Wiki Knowledge Base (Multi-level mindmaps + structured term pages)
   4. Toolkit (4-step methods, 12 templates, interactive Political Economy lab)
   ========================================================================== */
(function () {
  const esc = (s) => window.MARX_FMT.escapeHtml(s);
  const fmt = (s) => window.MARX_FMT.formatInline(s);

  function renderMarginalia(notes) {
    if (!notes || notes.length === 0) return '<aside class="margin-col"></aside>';
    const items = notes
      .map(
        (n) => `
      <div class="margin-note" data-tag="${esc(n.tag || '批注')}">
        <div class="margin-note-head">
          <span class="margin-tag">${esc(n.tag || '随文批注')}</span>
          ${n.ref ? `<span class="margin-ref">${esc(n.ref)}</span>` : ''}
        </div>
        <div class="margin-body">${fmt(n.text)}</div>
      </div>`
      )
      .join('');
    return `<aside class="margin-col" aria-label="随文批注">${items}</aside>`;
  }

  function renderLogicBlock(block) {
    if (!block) return '';
    switch (block.type) {
      case 'dialectic':
        return `
        <div class="logic-block">
          <div class="logic-block-head">
            <span>⇄ ${esc(block.title)}</span>
            <span class="mnemonic-pill">辩证对立统一</span>
          </div>
          <div class="dialectic-grid">
            <div class="dialectic-side">
              <div class="dialectic-label">${fmt(block.left.label)}</div>
              <ul class="dialectic-list">${block.left.points.map((p) => `<li>${fmt(p)}</li>`).join('')}</ul>
            </div>
            <div class="dialectic-side">
              <div class="dialectic-label">${fmt(block.right.label)}</div>
              <ul class="dialectic-list">${block.right.points.map((p) => `<li>${fmt(p)}</li>`).join('')}</ul>
            </div>
          </div>
          ${block.synthesis ? `<div class="dialectic-synthesis"><strong>辩证统一 · 方法论：</strong>${fmt(block.synthesis)}</div>` : ''}
        </div>`;

      case 'chain':
        return `
        <div class="logic-block">
          <div class="logic-block-head">
            <span>↳ ${esc(block.title)}</span>
            <span class="mnemonic-pill">逻辑推演链</span>
          </div>
          <div class="chain-flow">
            ${block.steps
              .map(
                (st, idx) => `
              <div class="chain-step${st.highlight ? ' highlight' : ''}">
                <div class="chain-marker">
                  <div class="chain-dot">${idx + 1}</div>
                  <div class="chain-line"></div>
                </div>
                <div class="chain-content">
                  <div class="chain-label">${fmt(st.label)}</div>
                  <div class="chain-desc">${fmt(st.desc)}</div>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>`;

      case 'matrix':
        return `
        <div class="logic-block">
          <div class="logic-block-head">
            <span>⊞ ${esc(block.title)}</span>
            <span class="mnemonic-pill">结构对比矩阵</span>
          </div>
          <div class="matrix-wrap">
            <table class="matrix-table">
              <thead><tr>${block.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>
                ${block.rows
                  .map((row) => `<tr>${row.map((cell) => `<td>${fmt(cell)}</td>`).join('')}</tr>`)
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>`;

      case 'pillars':
        return `
        <div class="logic-block">
          <div class="logic-block-head">
            <span>❖ ${esc(block.title)}</span>
            ${block.mnemonic ? `<span class="mnemonic-pill">口诀：${esc(block.mnemonic)}</span>` : ''}
          </div>
          <div class="pillars-grid">
            ${block.items
              .map(
                (it) => `
              <div class="pillar-card">
                <div class="pillar-head">
                  <span class="pillar-title">${fmt(it.title)}</span>
                  ${it.badge ? `<span class="pillar-badge">${esc(it.badge)}</span>` : ''}
                </div>
                <div class="pillar-desc">${fmt(it.desc)}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>`;

      case 'cycle':
        return `
        <div class="logic-block">
          <div class="logic-block-head">
            <span>↻ ${esc(block.title)}</span>
            <span class="mnemonic-pill">循环跃迁过程</span>
          </div>
          <div class="cycle-grid">
            ${block.stages
              .map(
                (s) => `
              <div class="cycle-stage">
                <div class="cycle-step">${esc(s.step)}</div>
                <div class="cycle-title">${fmt(s.title)}</div>
                <div class="cycle-desc">${fmt(s.desc)}</div>
              </div>`
              )
              .join('')}
          </div>
          ${block.footer ? `<div class="cycle-footer">${fmt(block.footer)}</div>` : ''}
        </div>`;

      case 'formula':
        return `
        <div class="logic-block">
          <div class="logic-block-head">
            <span>∑ ${esc(block.title)}</span>
            <span class="mnemonic-pill">政经核心公式</span>
          </div>
          <div class="formula-list">
            ${block.formulas
              .map(
                (f) => `
              <div class="formula-item">
                <div class="formula-expr">${esc(f.expr)}</div>
                <div>
                  <div class="formula-name">${fmt(f.name)}</div>
                  <div class="formula-meaning">${fmt(f.meaning)}</div>
                  ${f.trap ? `<div class="formula-trap">⚠ 易错警示：${fmt(f.trap)}</div>` : ''}
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>`;

      case 'callout': {
        const variant = block.variant || 'thesis';
        const icon = variant === 'trap' ? '⚠' : variant === 'method' ? '✎' : '◆';
        return `
        <div class="callout-box ${variant}">
          <div class="callout-title">${icon} ${esc(block.title)}</div>
          <div>${fmt(block.content)}</div>
        </div>`;
      }

      default:
        return '';
    }
  }

  function renderFoldables(foldables) {
    if (!foldables || foldables.length === 0) return '';
    const kindLabels = {
      textbook: '教材精析',
      trap: '辨析避坑',
      distinction: '深层辨析'
    };
    return foldables
      .map((f) => {
        const paragraphs = Array.isArray(f.content)
          ? f.content.map((p) => `<p>${fmt(p)}</p>`).join('')
          : `<p>${fmt(f.content)}</p>`;
        return `
        <details class="fold-drawer">
          <summary>
            <span class="fold-arrow">▶</span>
            <span class="fold-kind ${esc(f.kind || 'textbook')}">${kindLabels[f.kind] || '延伸阅读'}</span>
            <span>${esc(f.title)}</span>
            ${f.textbookPage ? `<span class="fold-page-ref">${esc(f.textbookPage)}</span>` : ''}
          </summary>
          <div class="fold-body">${paragraphs}</div>
        </details>`;
      })
      .join('');
  }

  /* ========================================================================
     1A. Overview -> Exam Intelligence & Global Map
     ======================================================================== */
  function renderOverviewIntel(canvas) {
    const intel = window.MARX_DATA.overview.examIntel;
    const totalExams = window.MARX_DATA.exams.length;
    const totalWiki = window.MARX_DATA.wiki.length;

    canvas.innerHTML = `
      <div class="editorial-row">
        <div class="prose-col">
          <header class="page-header">
            <div class="page-kicker">BOOKMARK I · 复习资料总览</div>
            <h1 class="page-title">考情总览与全局知识地图</h1>
            <p class="page-lead">以《期末复习资料（背诵版）》为核心骨架，对照《2023版国家统编教材》补齐精确页码与深层阐释，并双向贯通 2008–2025 历年真题与 Wiki 概念图谱。</p>
            <div class="kpi-grid">
              <div class="kpi-card"><div class="kpi-num">50 分</div><div class="kpi-label">期末大题（哲25 + 政经25）</div></div>
              <div class="kpi-card"><div class="kpi-num">12 题</div><div class="kpi-label">必背核心母题与模板</div></div>
              <div class="kpi-card"><div class="kpi-num">${totalExams} 道</div><div class="kpi-label">2008–2025 真题独立精解</div></div>
              <div class="kpi-card"><div class="kpi-num">${totalWiki} 条</div><div class="kpi-label">Wiki 核心概念词条</div></div>
            </div>
          </header>

          <div id="global-mindmap-host"></div>

          <section class="section-block" id="intel-format">
            <div class="section-heading-bar">
              <span class="section-num">0.1</span>
              <h2 class="section-title">题型分值结构与三大命题规律</h2>
            </div>
            <div class="logic-block">
              <div class="logic-block-head"><span>期末试卷题型分布</span><span class="mnemonic-pill">哲学政经各半</span></div>
              <div class="matrix-wrap">
                <table class="matrix-table">
                  <thead><tr><th>题型</th><th>分值</th><th>核心范围</th><th>能力要求</th></tr></thead>
                  <tbody>
                    ${intel.formats.map((f) => `<tr><td>${esc(f.type)}</td><td><strong>${esc(f.score)}</strong></td><td>${esc(f.scope)}</td><td>${esc(f.requirement)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
            <div class="callout-box method">
              <div class="callout-title">✎ 三大命题铁律</div>
              <div>${intel.rules.map((r, i) => `<div>${i + 1}. ${fmt(r)}</div>`).join('')}</div>
            </div>
          </section>

          <section class="section-block" id="intel-hotlines">
            <div class="section-heading-bar">
              <span class="section-num">0.2</span>
              <h2 class="section-title">六大高频命题主线与精力分配</h2>
            </div>
            <div class="logic-block">
              <div class="logic-block-head"><span>2008–2025 高频主线热力表</span><span class="mnemonic-pill">点击直达章节</span></div>
              <div class="matrix-wrap">
                <table class="matrix-table">
                  <thead><tr><th>命题主线</th><th>所属板块</th><th>高频年份</th><th>热度</th></tr></thead>
                  <tbody>
                    ${intel.hotlines
                      .map(
                        (h) => `<tr>
                          <td><a href="#overview/${h.targetChapter}${h.targetSection ? '/' + h.targetSection : ''}"><strong>${esc(h.title)}</strong></a></td>
                          <td>${esc(h.module)}</td>
                          <td>${esc(h.years)}</td>
                          <td><span style="color:var(--danger)">${esc(h.heat)}</span></td>
                        </tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </div>
            <div class="logic-block">
              <div class="logic-block-head"><span>复习精力分配建议</span><span class="mnemonic-pill">二四章占 52%</span></div>
              <div class="matrix-wrap">
                <table class="matrix-table">
                  <thead><tr><th>板块</th><th>建议精力</th><th>最优复习法</th></tr></thead>
                  <tbody>
                    ${intel.allocation.map((a) => `<tr><td>${esc(a.area)}</td><td><strong>${esc(a.pct)}</strong></td><td>${esc(a.method)}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section class="section-block" id="intel-core12">
            <div class="section-heading-bar">
              <span class="section-num">0.3</span>
              <h2 class="section-title">12 个必背核心母题（闭眼默写级）</h2>
            </div>
            <div class="core12-grid">
              ${intel.core12
                .map(
                  (c) => `
                <a class="core12-item" href="#overview/${c.chapterId}/${c.sectionId}">
                  <span class="core12-num">${String(c.num).padStart(2, '0')}</span>
                  <span class="core12-title">${esc(c.title)}</span>
                </a>`
                )
                .join('')}
            </div>
          </section>

          <section class="section-block" id="intel-mainlines">
            <div class="section-heading-bar">
              <span class="section-num">0.4</span>
              <h2 class="section-title">全书三条贯通主线与跨章关联</h2>
            </div>
            ${intel.mainlines
              .map(
                (m) => `
              <div class="logic-block">
                <div class="logic-block-head"><span>${esc(m.title)}</span><span class="mnemonic-pill">贯通主线</span></div>
                <div class="chain-flow">
                  ${m.chain
                    .map(
                      (step, idx) => `
                    <div class="chain-step${idx === m.chain.length - 1 ? ' highlight' : ''}">
                      <div class="chain-marker"><div class="chain-dot">${idx + 1}</div><div class="chain-line"></div></div>
                      <div class="chain-content"><div class="chain-desc">${fmt(step)}</div></div>
                    </div>`
                    )
                    .join('')}
                </div>
                <div class="cycle-footer"><strong>核心方法论：</strong>${fmt(m.summary)}</div>
              </div>`
              )
              .join('')}
            <div class="logic-block">
              <div class="logic-block-head"><span>跨章节高频串联点</span><span class="mnemonic-pill">综合材料题</span></div>
              <div class="pillars-grid">
                ${intel.crossLinks
                  .map(
                    (cl) => `
                  <div class="pillar-card">
                    <div class="pillar-title">${esc(cl.title)}</div>
                    <div class="pillar-desc" style="margin-top:5px">${fmt(cl.desc)}</div>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </section>
        </div>

        ${renderMarginalia([
          { tag: '使用指南', text: '本页为全书总揽。点击上方四枚彩色书签切换顶层模块；点击正文带虚线的术语可悬停预览释义或直达 Wiki。' },
          { tag: '背诵技巧', text: '点击顶部右上角「背诵遮罩」按钮，可将全站所有核心采分关键词一键隐藏，点按单个词条即可自测核对。' },
          { tag: '命题风向', ref: '2023–2025秋', text: '近年连续考查「实践与认识 + AI时代青年成长」及「AI/无人工厂 + 剩余价值与劳动报酬同步」，23版教材新增的「产业空心化/经济金融化/资本红绿灯」已成为新宠。' },
          { tag: '检索快捷键', text: '随时按下 Ctrl+K，可跨复习总览、全部真题与 Wiki 词条秒级定位。' }
        ])}
      </div>
    `;

    const host = document.getElementById('global-mindmap-host');
    if (host && window.MARX_DATA.mindmaps['mm-global']) {
      window.MARX_MINDMAP.mount(host, window.MARX_DATA.mindmaps['mm-global']);
    }
  }

  /* ========================================================================
     1B. Overview -> Single Chapter View
     ======================================================================== */
  function renderOverviewChapter(canvas, chapterId, targetSectionId) {
    const ch = window.MARX_INDEX.chapterById[chapterId];
    if (!ch) {
      renderOverviewIntel(canvas);
      return;
    }

    const chapters = window.MARX_DATA.overview.chapters;
    const chIdx = chapters.findIndex((c) => c.id === chapterId);
    const prevCh = chIdx > 0 ? chapters[chIdx - 1] : null;
    const nextCh = chIdx < chapters.length - 1 ? chapters[chIdx + 1] : null;

    const sectionsHtml = ch.sections
      .map((sec) => {
        const linkedExams = (sec.examIds || [])
          .map((eid) => window.MARX_INDEX.examById[eid])
          .filter(Boolean);
        const linkedWiki = (sec.wikiIds || [])
          .map((wid) => window.MARX_INDEX.wikiById[wid])
          .filter(Boolean);

        return `
        <section class="section-block" id="${esc(sec.id)}">
          <div class="editorial-row">
            <div class="prose-col">
              <div class="section-heading-bar">
                <span class="section-num">${esc(sec.num)}</span>
                <h2 class="section-title">${esc(sec.title)}</h2>
                ${sec.examTag ? `<span class="section-tag${sec.heat === 3 ? ' hot' : ''}">${esc(sec.examTag)}</span>` : ''}
              </div>

              <div class="thesis-summary">${fmt(sec.summary)}</div>

              ${(sec.blocks || []).map(renderLogicBlock).join('')}
              ${renderFoldables(sec.foldables)}

              ${
                linkedWiki.length > 0
                  ? `<div class="link-strip">
                      ${linkedWiki
                        .map(
                          (w) =>
                            `<a class="ref-chip wiki-chip wiki-link" href="#wiki/${w.id}" data-wiki-id="${w.id}">◈ ${esc(w.term)}</a>`
                        )
                        .join('')}
                    </div>`
                  : ''
              }

              ${
                linkedExams.length > 0
                  ? `<details class="fold-drawer" style="margin-top:12px">
                      <summary>
                        <span class="fold-arrow">▶</span>
                        <span class="fold-kind exams">历年真题</span>
                        <span>本节关联真题（共 ${linkedExams.length} 道，点击进入单题独立解析）</span>
                      </summary>
                      <div class="fold-body">
                        <div class="linked-exams-list">
                          ${linkedExams
                            .map(
                              (q) => `
                            <a class="linked-exam-row" href="#exams/${q.id}">
                              <span class="exam-year-tag">${esc(q.year)} · ${esc(q.type)}</span>
                              <span>${esc(q.title)}</span>
                            </a>`
                            )
                            .join('')}
                        </div>
                      </div>
                    </details>`
                  : ''
              }
            </div>
            ${renderMarginalia(sec.marginalia)}
          </div>
        </section>`;
      })
      .join('');

    canvas.innerHTML = `
      <div class="editorial-row full-width">
        <header class="page-header">
          <div class="breadcrumb">
            <a href="#overview/intel">复习资料总览</a>
            <span class="sep">/</span>
            <span>${esc(ch.code)}</span>
          </div>
          <div class="page-kicker">${esc(ch.code)} · ${esc(ch.tag)}</div>
          <h1 class="page-title">${esc(ch.title)}</h1>
          <p class="page-lead">${fmt(ch.lead)}</p>
          <div class="meta-strip">
            <span class="meta-pill accent">${esc(ch.weight)}</span>
            <span class="meta-pill">${esc(ch.textbookPages)}</span>
            <span class="meta-pill">共 ${ch.sections.length} 个逻辑模块</span>
          </div>
        </header>

        <div id="chapter-mindmap-host"></div>
      </div>

      ${sectionsHtml}

      <div class="editorial-row full-width">
        <nav class="exam-pager">
          ${
            prevCh
              ? `<a class="pager-btn" href="#overview/${prevCh.id}"><span class="pager-dir">← 上一章</span><span class="pager-title">${esc(prevCh.code)} ${esc(prevCh.title)}</span></a>`
              : `<a class="pager-btn" href="#overview/intel"><span class="pager-dir">← 返回</span><span class="pager-title">考情总览与全局导图</span></a>`
          }
          ${
            nextCh
              ? `<a class="pager-btn" style="text-align:right" href="#overview/${nextCh.id}"><span class="pager-dir">下一章 →</span><span class="pager-title">${esc(nextCh.code)} ${esc(nextCh.title)}</span></a>`
              : `<a class="pager-btn" style="text-align:right" href="#toolkit/templates"><span class="pager-dir">进入冲刺 →</span><span class="pager-title">12大必背标准答题模板</span></a>`
          }
        </nav>
      </div>
    `;

    const mmHost = document.getElementById('chapter-mindmap-host');
    if (mmHost && ch.mindmapId && window.MARX_DATA.mindmaps[ch.mindmapId]) {
      window.MARX_MINDMAP.mount(mmHost, window.MARX_DATA.mindmaps[ch.mindmapId]);
    }

    if (targetSectionId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(targetSectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  /* ========================================================================
     2. Past Exams -> Single Question Dedicated Editorial View
     ======================================================================== */
  function renderExamQuestion(canvas, examId, orderedIds) {
    const q = window.MARX_INDEX.examById[examId] || window.MARX_DATA.exams[0];
    if (!q) return;

    const list = orderedIds && orderedIds.length ? orderedIds : window.MARX_DATA.exams.map((x) => x.id);
    const idx = list.indexOf(q.id);
    const prevQ = idx > 0 ? window.MARX_INDEX.examById[list[idx - 1]] : null;
    const nextQ = idx >= 0 && idx < list.length - 1 ? window.MARX_INDEX.examById[list[idx + 1]] : null;

    const verdictClass =
      q.verdict && q.verdict.includes('正确') && !q.verdict.includes('不准确')
        ? 'v-correct'
        : q.verdict && q.verdict.includes('片面')
        ? 'v-partial'
        : 'v-wrong';

    const materialsHtml =
      q.materials && q.materials.length > 0
        ? q.materials.length > 1 || q.materials.reduce((s, m) => s + (m.text || '').length, 0) > 260
          ? `<details class="fold-drawer" open>
              <summary>
                <span class="fold-arrow">▶</span>
                <span class="fold-kind exams">材料原文</span>
                <span>共 ${q.materials.length} 则材料（可折叠以便对照解析）</span>
              </summary>
              <div class="fold-body">
                ${q.materials
                  .map(
                    (m) => `
                  <div class="material-block">
                    <div class="material-head">
                      <span>${esc(m.label || '材料')}</span>
                      ${m.source ? `<span class="material-source">${esc(m.source)}</span>` : ''}
                    </div>
                    <div>${esc(m.text)}</div>
                  </div>`
                  )
                  .join('')}
              </div>
            </details>`
          : q.materials
              .map(
                (m) => `
              <div class="material-block">
                <div class="material-head">
                  <span>${esc(m.label || '材料原文')}</span>
                  ${m.source ? `<span class="material-source">${esc(m.source)}</span>` : ''}
                </div>
                <div>${esc(m.text)}</div>
              </div>`
              )
              .join('')
        : '';

    const calcHtml =
      q.calculation && q.calculation.length
        ? `<div class="logic-block" style="margin-top:14px">
            <div class="logic-block-head"><span>∑ 分步计算推演</span><span class="mnemonic-pill">公式 → 代入 → 单位</span></div>
            <div class="matrix-wrap">
              <table class="matrix-table">
                <thead><tr><th>步骤</th><th>公式</th><th>代入与推导</th><th>结果</th></tr></thead>
                <tbody>
                  ${q.calculation
                    .map(
                      (c) => `<tr><td>${esc(c.step)}</td><td><code>${esc(c.formula)}</code></td><td>${esc(c.sub)}</td><td><strong>${esc(c.result)}</strong></td></tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>`
        : '';

    const chapterChips = (q.chapterRefs || [])
      .map(
        (cr) =>
          `<a class="ref-chip ch-chip" href="#overview/${cr.chapterId}${cr.sectionId ? '/' + cr.sectionId : ''}">§ ${esc(cr.label)}</a>`
      )
      .join('');

    const wikiChips = (q.wikiIds || [])
      .map((wid) => window.MARX_INDEX.wikiById[wid])
      .filter(Boolean)
      .map(
        (w) =>
          `<a class="ref-chip wiki-chip wiki-link" href="#wiki/${w.id}" data-wiki-id="${w.id}">◈ ${esc(w.term)}</a>`
      )
      .join('');

    const similarChips = (q.similarIds || [])
      .map((sid) => window.MARX_INDEX.examById[sid])
      .filter(Boolean)
      .map(
        (sq) =>
          `<a class="ref-chip exam-chip" href="#exams/${sq.id}">↺ ${esc(sq.year)}·${esc(sq.type)} ${esc(sq.title)}</a>`
      )
      .join('');

    canvas.innerHTML = `
      <div class="editorial-row">
        <div class="prose-col">
          <header class="page-header">
            <div class="breadcrumb">
              <span>往年题与解析</span>
              <span class="sep">/</span>
              <span>${esc(q.part)}</span>
              <span class="sep">/</span>
              <span>${esc(q.topic)}</span>
            </div>
            <div class="page-kicker">[${esc(q.year)} · ${esc(q.type)}题] · 独立精解版面</div>
            <h1 class="page-title">${esc(q.title)}</h1>
            <div class="meta-strip">
              <span class="meta-pill accent">${esc(q.year)}</span>
              <span class="meta-pill danger">${esc(q.type)}题</span>
              <span class="meta-pill">${esc(q.topic)}</span>
              ${q.sourceNote ? `<span class="meta-pill">${esc(q.sourceNote)}</span>` : ''}
            </div>
          </header>

          <div class="exam-prompt-card">
            <div class="exam-prompt-label">真题原题</div>
            <div class="exam-prompt-text">${esc(q.prompt)}</div>
          </div>

          ${materialsHtml}

          <div class="answer-zone" id="exam-answer-zone">
            <div class="answer-toolbar">
              <h2 class="answer-section-title">方法论拆解与标准解析</h2>
              <button class="mm-btn" id="toggle-answer-blur">隐藏答案自测</button>
            </div>

            <div class="answer-steps-wrap">
              ${q.verdict ? `<div class="verdict-banner ${verdictClass}">定性判断：${esc(q.verdict)}</div>` : ''}
              ${(q.steps || [])
                .map(
                  (st) => `
                <div class="step-card">
                  <div class="step-badge">${esc(st.step)}</div>
                  <div class="step-content">
                    ${st.label ? `<p><strong>${esc(st.label)}：</strong>${fmt(st.content)}</p>` : `<p>${fmt(st.content)}</p>`}
                  </div>
                </div>`
                )
                .join('')}
              ${calcHtml}
            </div>
          </div>

          <section class="section-block" style="padding-top:20px">
            <div class="section-heading-bar">
              <span class="section-num">⇄</span>
              <h3 class="section-title" style="font-size:17.5px">双向溯源与关联巩固</h3>
            </div>
            ${
              chapterChips
                ? `<div style="margin-bottom:10px"><div class="sidebar-section-label">对应复习总览章节</div><div class="link-strip" style="margin-top:4px">${chapterChips}</div></div>`
                : ''
            }
            ${
              wikiChips
                ? `<div style="margin-bottom:10px"><div class="sidebar-section-label">涉及 Wiki 核心概念（悬停速览）</div><div class="link-strip" style="margin-top:4px">${wikiChips}</div></div>`
                : ''
            }
            ${
              similarChips
                ? `<div><div class="sidebar-section-label">同源高频变式真题</div><div class="link-strip" style="margin-top:4px">${similarChips}</div></div>`
                : ''
            }
          </section>

          <nav class="exam-pager">
            ${
              prevQ
                ? `<a class="pager-btn" href="#exams/${prevQ.id}"><span class="pager-dir">← 上一题 (${esc(prevQ.year)})</span><span class="pager-title">${esc(prevQ.title)}</span></a>`
                : `<span></span>`
            }
            ${
              nextQ
                ? `<a class="pager-btn" style="text-align:right" href="#exams/${nextQ.id}"><span class="pager-dir">下一题 (${esc(nextQ.year)}) →</span><span class="pager-title">${esc(nextQ.title)}</span></a>`
                : `<span></span>`
            }
          </nav>
        </div>

        ${renderMarginalia(q.marginalia)}
      </div>
    `;

    const blurBtn = document.getElementById('toggle-answer-blur');
    const zone = document.getElementById('exam-answer-zone');
    if (blurBtn && zone) {
      blurBtn.addEventListener('click', () => {
        const hidden = zone.classList.toggle('answer-hidden');
        blurBtn.textContent = hidden ? '显示参考解析' : '隐藏答案自测';
      });
    }
  }

  /* ========================================================================
     3A. Wiki Knowledge Base -> Multi-Level Mindmap Hub
     ======================================================================== */
  function renderWikiHome(canvas) {
    const mapSpecs = [
      { id: 'mm-wiki-l1', label: 'L1 · 马原三大组成全景' },
      { id: 'mm-wiki-phil', label: 'L2 · 哲学范畴层级树' },
      { id: 'mm-wiki-econ', label: 'L2 · 政经核心逻辑链' },
      { id: 'mm-wiki-ai', label: 'L3 · AI 与科技跨章专题' }
    ];

    const grouped = {};
    window.MARX_DATA.wiki.forEach((w) => {
      if (!grouped[w.domain]) grouped[w.domain] = [];
      grouped[w.domain].push(w);
    });

    canvas.innerHTML = `
      <div class="editorial-row full-width">
        <header class="page-header">
          <div class="page-kicker">BOOKMARK III · WIKI 资料库</div>
          <h1 class="page-title">核心概念百科与多层面思维导图</h1>
          <p class="page-lead">共收录 <strong>${window.MARX_DATA.wiki.length}</strong> 个马克思主义基本原理核心范畴。先通过下方多层面交互式导图把握概念的上下位与逻辑坐标，点击任意节点或下方词条即可进入深度阐释与真题反查。</p>
        </header>

        <div class="wiki-map-tabs" id="wiki-map-tabs">
          ${mapSpecs.map((m, i) => `<button class="wiki-map-tab${i === 0 ? ' active' : ''}" data-map="${m.id}">${esc(m.label)}</button>`).join('')}
        </div>
        <div id="wiki-mindmap-host"></div>

        ${Object.entries(grouped)
          .map(
            ([domain, items]) => `
          <section class="section-block" style="padding:20px 0">
            <div class="section-heading-bar">
              <span class="section-num">◈</span>
              <h2 class="section-title" style="font-size:19px">${esc(domain)}</h2>
              <span class="section-tag">${items.length} 条</span>
            </div>
            <div class="link-strip">
              ${items
                .map((w) => {
                  const cnt = (window.MARX_INDEX.wikiToExams[w.id] || []).length;
                  return `<a class="ref-chip wiki-chip wiki-link" href="#wiki/${w.id}" data-wiki-id="${w.id}">${esc(w.term)}${cnt ? ` <span style="opacity:.6;font-size:10.5px">(${cnt})</span>` : ''}</a>`;
                })
                .join('')}
            </div>
          </section>`
          )
          .join('')}
      </div>
    `;

    const host = document.getElementById('wiki-mindmap-host');
    const mountById = (id) => {
      if (window.MARX_DATA.mindmaps[id]) {
        window.MARX_MINDMAP.mount(host, window.MARX_DATA.mindmaps[id], { tall: true });
      }
    };
    mountById(mapSpecs[0].id);

    const tabs = document.getElementById('wiki-map-tabs');
    if (tabs) {
      tabs.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-map]');
        if (!btn) return;
        tabs.querySelectorAll('.wiki-map-tab').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        mountById(btn.getAttribute('data-map'));
      });
    }
  }

  /* ========================================================================
     3B. Wiki Knowledge Base -> Single Concept Entry View
     ======================================================================== */
  function renderWikiTerm(canvas, termId) {
    const w = window.MARX_INDEX.wikiById[termId];
    if (!w) {
      renderWikiHome(canvas);
      return;
    }

    const exams = window.MARX_INDEX.wikiToExams[w.id] || [];
    const relChip = (id) => {
      const t = window.MARX_INDEX.wikiById[id];
      if (!t) return '';
      return `<a class="ref-chip wiki-chip wiki-link" href="#wiki/${t.id}" data-wiki-id="${t.id}">◈ ${esc(t.term)}</a>`;
    };

    const rel = w.relations || {};
    const hasRelations =
      (rel.parent && rel.parent.length) ||
      (rel.children && rel.children.length) ||
      (rel.opposite && rel.opposite.length) ||
      (rel.related && rel.related.length);

    canvas.innerHTML = `
      <div class="editorial-row">
        <div class="prose-col">
          <header class="page-header">
            <div class="breadcrumb">
              <a href="#wiki">Wiki 资料库</a>
              <span class="sep">/</span>
              <span>${esc(w.domain)}</span>
              <span class="sep">/</span>
              <span>${esc(w.category || w.term)}</span>
            </div>
            <div class="page-kicker">WIKI 词条 · ${esc(w.breadcrumb || w.domain)}</div>
            <h1 class="page-title">${esc(w.term)}</h1>
            ${w.en ? `<div class="pop-en" style="font-size:14.5px;margin-bottom:6px">${esc(w.en)}</div>` : ''}
            <div class="meta-strip">
              ${w.textbookRef ? `<span class="meta-pill accent">${esc(w.textbookRef)}</span>` : ''}
              <span class="meta-pill">历年真题出场 ${exams.length} 次</span>
              ${
                w.chapterRef
                  ? `<a class="ref-chip ch-chip" href="#overview/${w.chapterRef.chapterId}${w.chapterRef.sectionId ? '/' + w.chapterRef.sectionId : ''}">§ 回到复习总览：${esc(w.chapterRef.label)}</a>`
                  : ''
              }
            </div>
          </header>

          <div class="wiki-def-box">
            <strong>核心定义：</strong>${fmt(w.oneLiner)}
          </div>

          ${
            w.keyPoints && w.keyPoints.length
              ? `<div class="logic-block">
                  <div class="logic-block-head"><span>核心要点拆解</span><span class="mnemonic-pill">背诵抓手</span></div>
                  <div style="padding:13px 16px">
                    <ul class="dialectic-list" style="margin:0">${w.keyPoints.map((p) => `<li>${fmt(p)}</li>`).join('')}</ul>
                  </div>
                </div>`
              : ''
          }

          ${
            w.logicBreakdown
              ? `<div class="logic-block">
                  <div class="logic-block-head"><span>❖ ${esc(w.logicBreakdown.title)}</span><span class="mnemonic-pill">逻辑透视</span></div>
                  <div class="pillars-grid">
                    ${w.logicBreakdown.items
                      .map(
                        (it) => `<div class="pillar-card"><div class="pillar-title">${fmt(it.label)}</div><div class="pillar-desc" style="margin-top:4px">${fmt(it.desc)}</div></div>`
                      )
                      .join('')}
                  </div>
                </div>`
              : ''
          }

          ${
            w.confusions && w.confusions.length
              ? `<section style="margin:20px 0">
                  <div class="sidebar-section-label" style="margin-bottom:8px">易混概念精准辨析</div>
                  ${w.confusions
                    .map(
                      (c) => `
                    <div class="confusion-card">
                      <div class="confusion-title">⚡ ${esc(w.term)} vs ${esc(c.vs)}</div>
                      <div>${fmt(c.diff)}</div>
                    </div>`
                    )
                    .join('')}
                </section>`
              : ''
          }

          ${
            hasRelations
              ? `<section style="margin:22px 0">
                  <div class="sidebar-section-label" style="margin-bottom:8px">概念逻辑关系网</div>
                  <div class="relation-grid">
                    ${rel.parent && rel.parent.length ? `<div class="relation-box"><div class="relation-label">↑ 上位统摄概念</div><div class="link-strip" style="margin-top:0">${rel.parent.map(relChip).join('')}</div></div>` : ''}
                    ${rel.children && rel.children.length ? `<div class="relation-box"><div class="relation-label">↓ 下位细分范畴</div><div class="link-strip" style="margin-top:0">${rel.children.map(relChip).join('')}</div></div>` : ''}
                    ${rel.opposite && rel.opposite.length ? `<div class="relation-box"><div class="relation-label">⇄ 辩证对立面</div><div class="link-strip" style="margin-top:0">${rel.opposite.map(relChip).join('')}</div></div>` : ''}
                    ${rel.related && rel.related.length ? `<div class="relation-box"><div class="relation-label">↔ 强关联概念</div><div class="link-strip" style="margin-top:0">${rel.related.map(relChip).join('')}</div></div>` : ''}
                  </div>
                </section>`
              : ''
          }

          <section class="section-block" style="padding-top:18px">
            <div class="section-heading-bar">
              <span class="section-num">★</span>
              <h2 class="section-title" style="font-size:18.5px">历年真题出场记录（${exams.length} 道）</h2>
            </div>
            ${
              exams.length
                ? `<div class="linked-exams-list">
                    ${exams
                      .map(
                        (q) => `
                      <a class="linked-exam-row" href="#exams/${q.id}">
                        <span class="exam-year-tag">${esc(q.year)} · ${esc(q.type)}</span>
                        <span>${esc(q.title)}</span>
                      </a>`
                      )
                      .join('')}
                  </div>`
                : `<p style="color:var(--ink-3);font-size:14px">该概念多作为基础理论背景或综合论述底层支撑出现，建议结合所属章节理解。</p>`
            }
          </section>
        </div>

        ${renderMarginalia(w.marginalia)}
      </div>
    `;
  }

  /* ========================================================================
     4. Toolkit -> Methods, 12 Standard Templates, Interactive Calculator
     ======================================================================== */
  function renderToolkit(canvas, subId) {
    const tk = window.MARX_DATA.toolkit;
    const mode = subId || 'methods';

    if (mode === 'methods') {
      canvas.innerHTML = `
        <div class="editorial-row">
          <div class="prose-col">
            <header class="page-header">
              <div class="page-kicker">BOOKMARK IV · 考场实战方法论</div>
              <h1 class="page-title">答题四步法与考前避坑清单</h1>
              <p class="page-lead">严格遵循《期末复习资料》阅卷采分逻辑：辨析题“先表态、再亮理、逐句析、作总结”，材料题“原理必须焊在材料关键句上”。</p>
            </header>

            ${tk.methods
              .map(
                (m) => `
              <section class="section-block">
                <div class="section-heading-bar">
                  <span class="section-num">${esc(m.code)}</span>
                  <h2 class="section-title">${esc(m.title)}</h2>
                  <span class="section-tag hot">${esc(m.score)}</span>
                </div>
                <div class="thesis-summary">${fmt(m.motto)}</div>
                <div class="logic-block">
                  <div class="logic-block-head"><span>标准作答四步流</span><span class="mnemonic-pill">缺步即丢分</span></div>
                  <div class="chain-flow">
                    ${m.steps
                      .map(
                        (s, i) => `
                      <div class="chain-step${i === 2 ? ' highlight' : ''}">
                        <div class="chain-marker"><div class="chain-dot">${i + 1}</div><div class="chain-line"></div></div>
                        <div class="chain-content">
                          <div class="chain-label">${esc(s.label)}</div>
                          <div class="chain-desc">${fmt(s.desc)}</div>
                        </div>
                      </div>`
                      )
                      .join('')}
                  </div>
                </div>
              </section>`
              )
              .join('')}

            <section class="section-block">
              <div class="section-heading-bar">
                <span class="section-num">⚠</span>
                <h2 class="section-title">考前最后一遍自查：六大常见失分点</h2>
              </div>
              <div class="pillars-grid" style="padding:0">
                ${tk.pitfalls
                  .map(
                    (p) => `
                  <div class="callout-box trap" style="margin:0">
                    <div class="callout-title">✕ ${esc(p.title)}</div>
                    <div>${fmt(p.fix)}</div>
                  </div>`
                  )
                  .join('')}
              </div>
            </section>
          </div>
          ${renderMarginalia([
            { tag: '采分警示', text: '阅卷按采分点给分：一段到底是大忌！务必用 (1)(2)(3) 或「一、二、三」清晰分层，让阅卷老师一眼锁定采分关键词。' },
            { tag: '大白话', text: '辨析题第三步「逐句析」是区分高分和普通分的分水岭——一定要把题干错在哪几个字、正确表述是什么写出来。' },
            { tag: '考场时间', text: '两道辨析各约 12–15 分钟，两道材料大题各约 25–30 分钟，留 10 分钟核对计算公式与单位。' }
          ])}
        </div>
      `;
      return;
    }

    if (mode === 'templates') {
      canvas.innerHTML = `
        <div class="editorial-row">
          <div class="prose-col">
            <header class="page-header">
              <div class="page-kicker">BOOKMARK IV · 考场直接默写级</div>
              <h1 class="page-title">12 大高频考点标准答题模板</h1>
              <p class="page-lead">涵盖哲学 6 套、政治经济学 5 套与 AI/无人工厂热点 1 套。建议开启右上角「背诵遮罩」，点击隐去的采分关键词反复自测默写。</p>
            </header>

            ${tk.templates
              .map(
                (t) => `
              <section class="section-block" id="${esc(t.id)}">
                <div class="section-heading-bar">
                  <span class="section-num">模板 ${t.num}</span>
                  <h2 class="section-title">${esc(t.title)}</h2>
                  <span class="section-tag hot">${esc(t.category)} · ${esc(t.stars)}</span>
                </div>
                <div class="logic-block">
                  <div class="logic-block-head">
                    <span>标准采分默写稿</span>
                    <a href="#overview/${t.chapterId}${t.sectionId ? '/' + t.sectionId : ''}" style="font-size:11.5px">溯源原理页 →</a>
                  </div>
                  <div style="padding:14px 16px;font-size:15px;line-height:1.82">
                    ${t.paragraphs.map((p) => `<p style="margin:0 0 8px">${fmt(p)}</p>`).join('')}
                  </div>
                </div>
                ${
                  t.examIds && t.examIds.length
                    ? `<div class="link-strip">
                        ${t.examIds
                          .map((eid) => window.MARX_INDEX.examById[eid])
                          .filter(Boolean)
                          .map((q) => `<a class="ref-chip exam-chip" href="#exams/${q.id}">真题演练：${esc(q.year)}·${esc(q.type)} ${esc(q.title)}</a>`)
                          .join('')}
                      </div>`
                    : ''
                }
              </section>`
              )
              .join('')}
          </div>
          ${renderMarginalia([
            { tag: '背诵策略', text: '背熟这 12 套模板可锁定主观题绝大部分采分点。材料题只需在模板基础上补充「结合材料原句」与「青年/现实升华」两段即可。' },
            { tag: '遮罩自测', text: '开启右上角「背诵遮罩」后，所有加粗限定词（如「唯一源泉」「社会必要劳动时间」「可变资本」）将自动隐藏，点击单个即可翻开检查。' }
          ])}
        </div>
      `;
      return;
    }

    // Calculator Lab
    const ex = tk.calcExample;
    canvas.innerHTML = `
      <div class="editorial-row">
        <div class="prose-col">
          <header class="page-header">
            <div class="page-kicker">BOOKMARK IV · 政经计算题专练</div>
            <h1 class="page-title">剩余价值率、利润率与商品价值交互实验室</h1>
            <p class="page-lead">政经材料题必考计算题型。下方既提供 2024 秋典型真题的完整满分步骤，也可自行调节参数实时观察 <code>p' &lt; m'</code> 如何掩盖剥削程度。</p>
          </header>

          <section class="section-block">
            <div class="section-heading-bar">
              <span class="section-num">1</span>
              <h2 class="section-title">交互式公式推演器（动手调参看本质）</h2>
            </div>
            <div class="calc-panel">
              <div class="calc-inputs">
                <div class="calc-field"><label>工作日长度（小时）</label><input id="c-work" type="number" value="8" min="1" max="24" step="0.5" /></div>
                <div class="calc-field"><label>必要劳动时间（小时）</label><input id="c-nec" type="number" value="2" min="0.5" max="23" step="0.5" /></div>
                <div class="calc-field"><label>不变资本 c（元）</label><input id="c-const" type="number" value="200" min="0" step="50" /></div>
                <div class="calc-field"><label>可变资本 v（元）</label><input id="c-var" type="number" value="300" min="1" step="50" /></div>
              </div>
              <div class="calc-outputs" id="calc-outputs"></div>
              <div class="calc-insight" id="calc-insight"></div>
            </div>
          </section>

          <section class="section-block">
            <div class="section-heading-bar">
              <span class="section-num">2</span>
              <h2 class="section-title">${esc(ex.title)}</h2>
            </div>
            <div class="exam-prompt-card">
              <div class="exam-prompt-label">经典真题例题</div>
              <div class="exam-prompt-text" style="font-size:16px">${esc(ex.prompt)}</div>
            </div>
            <div class="logic-block">
              <div class="logic-block-head"><span>满分标准作答步骤</span><span class="mnemonic-pill">公式 → 代入 → 结果 → 单位</span></div>
              <div class="matrix-wrap">
                <table class="matrix-table">
                  <thead><tr><th>求解项</th><th>核心公式</th><th>代入演算</th><th>结果</th></tr></thead>
                  <tbody>
                    ${ex.steps.map((s) => `<tr><td>${esc(s.item)}</td><td><code>${esc(s.formula)}</code></td><td>${esc(s.sub)}</td><td><strong>${esc(s.result)}</strong></td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div class="cycle-footer"><strong>关键结论（必写）：</strong>${fmt(ex.conclusion)}</div>
            </div>
            <div class="callout-box trap">
              <div class="callout-title">⚠ 计算题五条铁律</div>
              <div>${ex.tips.map((t) => `<div>• ${fmt(t)}</div>`).join('')}</div>
            </div>
          </section>
        </div>
        ${renderMarginalia([
          { tag: '采分警示', text: '剩余价值率 m\' = m/v 分母永远只是 v（可变资本）；利润率 p\' = m/(c+v) 分母是全部预付资本 c+v。记反分母直接扣光该问分数！' },
          { tag: '教材精注', ref: '教材 P.210–220', text: '利润本质上是剩余价值的转化形式。因 c + v > v，故 p\' 永远小于 m\'，利润率把剥削程度“稀释”得更不易察觉。' }
        ])}
      </div>
    `;

    function updateCalc() {
      const work = Math.max(1, parseFloat(document.getElementById('c-work').value) || 8);
      const nec = Math.max(0.25, Math.min(work - 0.25, parseFloat(document.getElementById('c-nec').value) || 2));
      const c = Math.max(0, parseFloat(document.getElementById('c-const').value) || 0);
      const v = Math.max(1, parseFloat(document.getElementById('c-var').value) || 300);

      const surpTime = +(work - nec).toFixed(2);
      const m = +(v * (surpTime / nec)).toFixed(2);
      const mRate = +((m / v) * 100).toFixed(1);
      const pRate = +((m / (c + v)) * 100).toFixed(1);
      const W = +(c + v + m).toFixed(2);
      const ratio = v > 0 ? +(c / v).toFixed(2) : 0;

      document.getElementById('calc-outputs').innerHTML = `
        <div class="calc-out-card"><div class="calc-out-val">${surpTime} h</div><div class="calc-out-label">剩余劳动时间</div></div>
        <div class="calc-out-card"><div class="calc-out-val">${m} 元</div><div class="calc-out-label">剩余价值 m</div></div>
        <div class="calc-out-card"><div class="calc-out-val" style="color:var(--danger)">${mRate}%</div><div class="calc-out-label">剩余价值率 m' = m/v</div></div>
        <div class="calc-out-card"><div class="calc-out-val" style="color:var(--bm-overview)">${pRate}%</div><div class="calc-out-label">利润率 p' = m/(c+v)</div></div>
        <div class="calc-out-card"><div class="calc-out-val">${W} 元</div><div class="calc-out-label">商品总价值 W = c+v+m</div></div>
        <div class="calc-out-card"><div class="calc-out-val">${ratio} : 1</div><div class="calc-out-label">资本有机构成 c : v</div></div>
      `;

      document.getElementById('calc-insight').innerHTML =
        `<strong>本质洞察：</strong>当前 <code>p' = ${pRate}%</code> 明显小于 <code>m' = ${mRate}%</code>（相差 ${(mRate - pRate).toFixed(1)} 个百分点）。` +
        `试着把<strong>不变资本 c 调高</strong>（模拟 AI 与自动化升级）：可见 <code>c:v</code> 上升，真实剥削率 <code>m'</code> 仍高达 ${mRate}%，但表面利润率 <code>p'</code> 却下降了——这正是利润率掩盖剩余价值来源、且资本有机构成提高导致平均利润率下降趋势的直观数学证明！`;
    }

    ['c-work', 'c-nec', 'c-const', 'c-var'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', updateCalc);
    });
    updateCalc();
  }

  window.MARX_RENDER = {
    renderOverviewIntel,
    renderOverviewChapter,
    renderExamQuestion,
    renderWikiHome,
    renderWikiTerm,
    renderToolkit
  };
})();
