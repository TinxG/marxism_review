/* ==========================================================================
   Interactive Multi-Level Mindmaps (12 Maps: Global + 7 Chapters + 4 Wiki Views)
   Every node supports click-to-navigate to Overview, Wiki, or Exams!
   ========================================================================== */
window.MARX_DATA.mindmaps = {
  // 1. Global Overview Mindmap
  'mm-global': {
    title: '马克思主义基本原理 · 全书五板块递进全景图',
    root: {
      id: 'g-root',
      label: '马克思主义基本原理',
      sub: '哲学 25分 + 政经 25分',
      children: [
        {
          id: 'g-intro',
          label: '导论 · 什么是马克思主义',
          sub: '科学性与革命性统一',
          accent: '#465B7A',
          link: '#overview/intro',
          children: [
            { id: 'g-i1', label: '三个组成部分', link: '#wiki/three-components' },
            { id: 'g-i2', label: '三大直接理论来源', link: '#wiki/three-sources' }
          ]
        },
        {
          id: 'g-ch1',
          label: '第一章 · 唯物论与辩证法',
          sub: '世界物质性及发展规律',
          accent: '#2B6E63',
          link: '#overview/ch1',
          children: [
            { id: 'g-c1a', label: '物质与意识辩证关系', link: '#overview/ch1/ch1-s1' },
            { id: 'g-c1b', label: '主观能动性与客观规律', link: '#overview/ch1/ch1-s3' },
            { id: 'g-c1c', label: '对立统一规律（核心）', link: '#overview/ch1/ch1-s5' }
          ]
        },
        {
          id: 'g-ch2',
          label: '第二章 · 认识论（重中之重）',
          sub: '占复习精力 22% · 几乎年年考',
          accent: '#B44C3A',
          link: '#overview/ch2',
          children: [
            { id: 'g-c2a', label: '实践是认识的基础（来动目检）', link: '#overview/ch2/ch2-s1' },
            { id: 'g-c2b', label: '两次飞跃与螺旋上升', link: '#overview/ch2/ch2-s2' },
            { id: 'g-c2c', label: '真理绝对性与相对性', link: '#overview/ch2/ch2-s4' }
          ]
        },
        {
          id: 'g-ch3',
          label: '第三章 · 历史唯物主义',
          sub: '社会存在、基本矛盾、人民群众',
          accent: '#2B6E63',
          link: '#overview/ch3',
          children: [
            { id: 'g-c3a', label: '社会存在与社会意识', link: '#overview/ch3/ch3-s1' },
            { id: 'g-c3b', label: '两对社会基本矛盾', link: '#overview/ch3/ch3-s2' },
            { id: 'g-c3c', label: '人民群众创造历史', link: '#overview/ch3/ch3-s3' }
          ]
        },
        {
          id: 'g-ch4',
          label: '第四章 · 政经核心（重中之重）',
          sub: '占复习精力 30% · 价值+剩余价值',
          accent: '#B44C3A',
          link: '#overview/ch4',
          children: [
            { id: 'g-c4a', label: '商品二因素与劳动二重性', link: '#overview/ch4/ch4-s1' },
            { id: 'g-c4b', label: '劳动力商品与资本总公式', link: '#overview/ch4/ch4-s5' },
            { id: 'g-c4c', label: '剩余价值、c/v 与计算公式', link: '#overview/ch4/ch4-s6' },
            { id: 'g-c4d', label: '资本积累与经济危机', link: '#overview/ch4/ch4-s8' }
          ]
        },
        {
          id: 'g-ch5',
          label: '第五章 · 资本主义发展与热点',
          sub: '垄断、金融化、AI 无人工厂',
          accent: '#A97222',
          link: '#overview/ch5',
          children: [
            { id: 'g-c5a', label: '垄断与金融资本', link: '#overview/ch5/ch5-s1' },
            { id: 'g-c5b', label: '当代新变化、AI 与金融化', link: '#overview/ch5/ch5-s4' },
            { id: 'g-c5c', label: '两个必然与两个决不会', link: '#overview/ch5/ch5-s5' }
          ]
        },
        {
          id: 'g-ch67',
          label: '第六、七章 · 社会主义与共产主义',
          sub: '速览 · 材料题升华金句库',
          accent: '#465B7A',
          link: '#overview/ch67'
        }
      ]
    }
  },

  // Chapter Mindmaps
  'mm-intro': {
    title: '导论 · 马克思主义整体图谱',
    root: {
      id: 'mi-0',
      label: '什么是马克思主义',
      link: '#wiki/marxism',
      children: [
        {
          id: 'mi-1',
          label: '四个角度定义',
          link: '#overview/intro/intro-s1',
          children: [
            { id: 'mi-1a', label: '哲学：自然·社会·思维一般规律', link: '#wiki/marxism' },
            { id: 'mi-1b', label: '政经科社：社会主义代替资本主义', link: '#wiki/two-inevitabilities' },
            { id: 'mi-1c', label: '最终目的：每个人自由全面发展', link: '#wiki/free-comprehensive-development' },
            { id: 'mi-1d', label: '鲜明特征：科学性与革命性统一', link: '#wiki/scientific-revolutionary' }
          ]
        },
        {
          id: 'mi-2',
          label: '三大组成部分',
          link: '#wiki/three-components',
          children: [
            { id: 'mi-2a', label: '马克思主义哲学 ← 德国古典哲学', link: '#wiki/three-sources' },
            { id: 'mi-2b', label: '政治经济学 ← 英国古典政经', link: '#wiki/three-sources' },
            { id: 'mi-2c', label: '科学社会主义 ← 英法空想社会主义', link: '#wiki/utopian-socialism' }
          ]
        },
        { id: 'mi-3', label: '诞生标志：1848《共产党宣言》', link: '#wiki/communist-manifesto' }
      ]
    }
  },

  'mm-ch1': {
    title: '第一章 · 唯物论与辩证法逻辑图',
    root: {
      id: 'm1-0',
      label: '世界的物质性及发展规律',
      children: [
        {
          id: 'm1-1',
          label: '唯物论（世界是什么）',
          accent: '#2B6E63',
          link: '#overview/ch1/ch1-s1',
          children: [
            { id: 'm1-1a', label: '物质定义与四大理论意义', link: '#wiki/matter' },
            { id: 'm1-1b', label: '运动静止 · 时空存在形式', link: '#wiki/motion-rest' },
            { id: 'm1-1c', label: '意识本质与四大能动作用', link: '#wiki/consciousness-activity' },
            { id: 'm1-1d', label: '世界物质统一性', link: '#wiki/world-material-unity' }
          ]
        },
        {
          id: 'm1-2',
          label: '实践观与规律观（桥梁）',
          accent: '#A97222',
          link: '#overview/ch1/ch1-s2',
          children: [
            { id: 'm1-2a', label: '实践三特征（客·能·社）', link: '#wiki/practice' },
            { id: 'm1-2b', label: '主观能动性 ⇄ 客观规律性', link: '#wiki/subjective-objective' },
            { id: 'm1-2c', label: '实事求是哲学依据', link: '#wiki/seeking-truth-from-facts' }
          ]
        },
        {
          id: 'm1-3',
          label: '唯物辩证法（世界怎么样）',
          accent: '#B44C3A',
          link: '#overview/ch1/ch1-s4',
          children: [
            { id: 'm1-3a', label: '总观点：普遍联系与永恒发展', link: '#wiki/connection-development' },
            { id: 'm1-3b', label: '新事物不可战胜 · 扬弃', link: '#wiki/new-vs-old' },
            { id: 'm1-3c', label: '实质与核心：对立统一规律', link: '#wiki/unity-of-opposites' },
            { id: 'm1-3d', label: '同一性/斗争性 · 普遍/特殊性', link: '#wiki/universality-particularity' },
            { id: 'm1-3e', label: '两点论与重点论 · 矛盾分析法', link: '#wiki/contradiction-analysis' }
          ]
        }
      ]
    }
  },

  'mm-ch2': {
    title: '第二章 · 认识论与真理观核心思维导图',
    root: {
      id: 'm2-0',
      label: '实践与认识及其发展规律',
      children: [
        {
          id: 'm2-1',
          label: '实践是认识的基础（必默）',
          sub: '口诀：来·动·目·检',
          accent: '#B44C3A',
          link: '#overview/ch2/ch2-s1',
          children: [
            { id: 'm2-1a', label: '来源 · 动力 · 目的', link: '#wiki/practice-basis-cognition' },
            { id: 'm2-1b', label: '检验真理唯一标准（直接现实性）', link: '#wiki/practice-criterion' },
            { id: 'm2-1c', label: '逻辑证明（重要补充）', link: '#wiki/logical-proof' }
          ]
        },
        {
          id: 'm2-2',
          label: '认识的本质与两次飞跃',
          accent: '#2B6E63',
          link: '#overview/ch2/ch2-s2',
          children: [
            { id: 'm2-2a', label: '能动反映论（反映性+创造性）', link: '#wiki/cognition-essence' },
            { id: 'm2-2b', label: '第一次飞跃：感性 → 理性', link: '#wiki/perceptual-rational' },
            { id: 'm2-2c', label: '第二次飞跃：理性 → 实践（更重要）', link: '#wiki/two-leaps' },
            { id: 'm2-2d', label: '辩证运动：波浪前进·螺旋上升', link: '#wiki/dialectical-motion-cognition' }
          ]
        },
        {
          id: 'm2-3',
          label: '真理观与价值自由',
          accent: '#A97222',
          link: '#overview/ch2/ch2-s4',
          children: [
            { id: 'm2-3a', label: '真理客观性与一元性', link: '#wiki/truth-objectivity' },
            { id: 'm2-3b', label: '绝对性与相对性辩证统一', link: '#wiki/truth-absolute-relative' },
            { id: 'm2-3c', label: '真理与谬误相互转化', link: '#wiki/truth-vs-error' },
            { id: 'm2-3d', label: '真理与价值 · 必然走向自由', link: '#wiki/necessity-freedom' }
          ]
        }
      ]
    }
  },

  'mm-ch3': {
    title: '第三章 · 历史唯物主义结构导图',
    root: {
      id: 'm3-0',
      label: '人类社会及其发展规律',
      children: [
        {
          id: 'm3-1',
          label: '社会存在 ⇄ 社会意识',
          accent: '#2B6E63',
          link: '#overview/ch3/ch3-s1',
          children: [
            { id: 'm3-1a', label: '社会存在（物质生产方式决定）', link: '#wiki/social-being' },
            { id: 'm3-1b', label: '社会意识相对独立性三表现', link: '#wiki/social-consciousness' }
          ]
        },
        {
          id: 'm3-2',
          label: '社会基本矛盾（根本动力）',
          accent: '#B44C3A',
          link: '#overview/ch3/ch3-s2',
          children: [
            { id: 'm3-2a', label: '生产力 ⇄ 生产关系', link: '#wiki/productive-forces' },
            { id: 'm3-2b', label: '经济基础 ⇄ 上层建筑', link: '#wiki/economic-base-superstructure' },
            { id: 'm3-2c', label: '基本矛盾 ≠ 主要矛盾', link: '#wiki/social-principal-contradiction' },
            { id: 'm3-2d', label: '阶级斗争 · 改革 · 形态更替', link: '#wiki/social-formations' }
          ]
        },
        {
          id: 'm3-3',
          label: '人民群众是历史创造者',
          sub: '口诀：物质·精神·变革',
          accent: '#A97222',
          link: '#overview/ch3/ch3-s3',
          children: [
            { id: 'm3-3a', label: '三方面决定性作用', link: '#wiki/people-makers-of-history' },
            { id: 'm3-3b', label: '群众史观 vs 英雄史观', link: '#wiki/historical-figures' },
            { id: 'm3-3c', label: '群众观点与群众路线', link: '#wiki/mass-view-line' }
          ]
        }
      ]
    }
  },

  'mm-ch4': {
    title: '第四章 · 政治经济学内在逻辑链导图',
    root: {
      id: 'm4-0',
      label: '资本主义的本质及规律',
      children: [
        {
          id: 'm4-1',
          label: '前半 · 劳动价值论',
          accent: '#2B6E63',
          link: '#overview/ch4/ch4-s1',
          children: [
            { id: 'm4-1a', label: '商品二因素 ← 劳动二重性（枢纽）', link: '#wiki/dual-character-labor' },
            { id: 'm4-1b', label: '私人劳动与社会劳动（基本矛盾）', link: '#wiki/private-social-labor' },
            { id: 'm4-1c', label: '社会必要劳动时间 & 劳动生产率', link: '#wiki/socially-necessary-labor-time' },
            { id: 'm4-1d', label: '货币本质（金银辨析）& 价值规律', link: '#wiki/money' }
          ]
        },
        {
          id: 'm4-2',
          label: '后半 · 剩余价值论（核心）',
          accent: '#B44C3A',
          link: '#overview/ch4/ch4-s5',
          children: [
            { id: 'm4-2a', label: '劳动力商品 → 解决资本总公式矛盾', link: '#wiki/general-formula-capital' },
            { id: 'm4-2b', label: '不变资本 c 与可变资本 v', link: '#wiki/constant-variable-capital' },
            { id: 'm4-2c', label: '绝对 / 相对 / 超额剩余价值', link: '#wiki/relative-surplus-value' },
            { id: 'm4-2d', label: '计算公式：m\'、p\' 掩盖剥削、W', link: '#overview/ch4/ch4-s7' }
          ]
        },
        {
          id: 'm4-3',
          label: '趋势 · 积累、工资与危机',
          accent: '#A97222',
          link: '#overview/ch4/ch4-s8',
          children: [
            { id: 'm4-3a', label: '资本积累 → c:v 提高 → 相对过剩人口', link: '#wiki/capital-accumulation' },
            { id: 'm4-3b', label: '工资的本质（劳动力价格）', link: '#wiki/capitalist-wages' },
            { id: 'm4-3c', label: '基本矛盾 → 相对过剩经济危机', link: '#wiki/capitalist-basic-contradiction' }
          ]
        }
      ]
    }
  },

  'mm-ch5': {
    title: '第五章 · 垄断资本主义、当代新变化与热点导图',
    root: {
      id: 'm5-0',
      label: '资本主义的发展及其趋势',
      children: [
        {
          id: 'm5-1',
          label: '私人垄断与金融资本',
          accent: '#2B6E63',
          link: '#overview/ch5/ch5-s1',
          children: [
            { id: 'm5-1a', label: '垄断成因 · 不能消灭竞争', link: '#wiki/monopoly' },
            { id: 'm5-1b', label: '垄断价格不违背价值规律', link: '#wiki/monopoly-price' },
            { id: 'm5-1c', label: '金融资本融合 · 参与制与个人联合', link: '#wiki/finance-capital' }
          ]
        },
        {
          id: 'm5-2',
          label: '国家垄断与经济全球化',
          accent: '#465B7A',
          link: '#overview/ch5/ch5-s3',
          children: [
            { id: 'm5-2a', label: '国家垄断五种形式与实质', link: '#wiki/state-monopoly-capitalism' },
            { id: 'm5-2b', label: '经济全球化双刃剑', link: '#wiki/economic-globalization' }
          ]
        },
        {
          id: 'm5-3',
          label: '当代新变化与大变局热点',
          accent: '#B44C3A',
          link: '#overview/ch5/ch5-s4',
          children: [
            { id: 'm5-3a', label: '二战后新变化实质三句话', link: '#wiki/contemporary-capitalism-changes' },
            { id: 'm5-3b', label: 'AI / 无人工厂与剩余价值', link: '#wiki/ai-unmanned-factory' },
            { id: 'm5-3c', label: '产业空心化 / 经济金融化 / 红绿灯', link: '#wiki/hollowing-financialization' }
          ]
        },
        {
          id: 'm5-4',
          label: '历史地位与必然趋势',
          accent: '#A97222',
          link: '#overview/ch5/ch5-s5',
          children: [
            { id: 'm5-4a', label: '“两个必然”与“两个决不会”', link: '#wiki/two-inevitabilities' }
          ]
        }
      ]
    }
  },

  'mm-ch67': {
    title: '第六、七章 · 科学社会主义与共产主义速览图',
    root: {
      id: 'm67-0',
      label: '社会主义与共产主义',
      children: [
        { id: 'm67-1', label: '从空想到科学：两大理论基石', link: '#wiki/two-foundations' },
        { id: 'm67-2', label: '落后国家建设长期性', link: '#wiki/socialism-long-term' },
        { id: 'm67-3', label: '“两个必然”与“两个决不会”', link: '#wiki/two-inevitabilities' },
        { id: 'm67-4', label: '共产主义三大基本特征', link: '#wiki/communism-features' },
        { id: 'm67-5', label: '终极目标：每个人自由全面发展', link: '#wiki/free-comprehensive-development' }
      ]
    }
  },

  // Wiki Multi-Level Mindmaps (4 Perspectives)
  'mm-wiki-l1': {
    title: 'L1 宏观全景图 · 马克思主义理论体系顶层坐标',
    root: {
      id: 'wl1-0',
      label: '马克思主义理论体系',
      link: '#wiki/marxism',
      children: [
        {
          id: 'wl1-1',
          label: '马克思主义哲学',
          sub: '世界观与方法论基础',
          accent: '#2B6E63',
          children: [
            { id: 'wl1-1a', label: '辩证唯物论（物质·意识·规律）', link: '#wiki/matter' },
            { id: 'wl1-1b', label: '唯物辩证法（联系发展·对立统一）', link: '#wiki/unity-of-opposites' },
            { id: 'wl1-1c', label: '认识论（实践·两次飞跃·真理）', link: '#wiki/practice-basis-cognition' },
            { id: 'wl1-1d', label: '唯物史观（社会存在·基本矛盾·群众）', link: '#wiki/people-makers-of-history' }
          ]
        },
        {
          id: 'wl1-2',
          label: '马克思主义政治经济学',
          sub: '资本主义运动规律解剖',
          accent: '#B44C3A',
          children: [
            { id: 'wl1-2a', label: '劳动价值论（商品·劳动二重性·货币）', link: '#wiki/dual-character-labor' },
            { id: 'wl1-2b', label: '剩余价值论（劳动力·c/v·m\'/p\'）', link: '#wiki/surplus-value' },
            { id: 'wl1-2c', label: '资本积累与经济危机', link: '#wiki/capital-accumulation' },
            { id: 'wl1-2d', label: '垄断、金融化与当代新变化', link: '#wiki/monopoly' }
          ]
        },
        {
          id: 'wl1-3',
          label: '科学社会主义',
          sub: '历史归宿与价值目标',
          accent: '#A97222',
          children: [
            { id: 'wl1-3a', label: '两大理论基石', link: '#wiki/two-foundations' },
            { id: 'wl1-3b', label: '两个必然与两个决不会', link: '#wiki/two-inevitabilities' },
            { id: 'wl1-3c', label: '每个人自由而全面发展', link: '#wiki/free-comprehensive-development' }
          ]
        }
      ]
    }
  },

  'mm-wiki-phil': {
    title: 'L2 哲学范畴层级树 · 点击任意范畴直达 Wiki 词条',
    root: {
      id: 'wph-0',
      label: '马克思主义哲学范畴树',
      children: [
        {
          id: 'wph-1',
          label: '唯物论',
          accent: '#2B6E63',
          children: [
            { id: 'wph-1a', label: '物质与客观实在性', link: '#wiki/matter' },
            { id: 'wph-1b', label: '意识与能动作用', link: '#wiki/consciousness-activity' },
            { id: 'wph-1c', label: '运动静止与时空', link: '#wiki/motion-rest' },
            { id: 'wph-1d', label: '主观能动性与客观规律', link: '#wiki/subjective-objective' }
          ]
        },
        {
          id: 'wph-2',
          label: '唯物辩证法',
          accent: '#B44C3A',
          children: [
            { id: 'wph-2a', label: '联系发展与新事物', link: '#wiki/new-vs-old' },
            { id: 'wph-2b', label: '对立统一规律', link: '#wiki/unity-of-opposites' },
            { id: 'wph-2c', label: '同一性与斗争性', link: '#wiki/identity-struggle' },
            { id: 'wph-2d', label: '普遍性与特殊性（精髓）', link: '#wiki/universality-particularity' },
            { id: 'wph-2e', label: '辩证否定（扬弃）', link: '#wiki/dialectical-negation' }
          ]
        },
        {
          id: 'wph-3',
          label: '认识论与真理观',
          accent: '#A97222',
          children: [
            { id: 'wph-3a', label: '实践是认识的基础', link: '#wiki/practice-basis-cognition' },
            { id: 'wph-3b', label: '感性认识 → 理性认识', link: '#wiki/perceptual-rational' },
            { id: 'wph-3c', label: '实践检验真理唯一标准', link: '#wiki/practice-criterion' },
            { id: 'wph-3d', label: '真理绝对性与相对性', link: '#wiki/truth-absolute-relative' },
            { id: 'wph-3e', label: '真理与谬误 · 必然与自由', link: '#wiki/truth-vs-error' }
          ]
        },
        {
          id: 'wph-4',
          label: '历史唯物主义',
          accent: '#465B7A',
          children: [
            { id: 'wph-4a', label: '社会存在与社会意识', link: '#wiki/social-being' },
            { id: 'wph-4b', label: '社会基本矛盾 ≠ 主要矛盾', link: '#wiki/social-basic-contradictions' },
            { id: 'wph-4c', label: '人民群众创造历史', link: '#wiki/people-makers-of-history' },
            { id: 'wph-4d', label: '群众路线与杰出人物', link: '#wiki/mass-view-line' }
          ]
        }
      ]
    }
  },

  'mm-wiki-econ': {
    title: 'L2 政经核心逻辑链 · 从商品细胞到资本主义历史趋势',
    root: {
      id: 'wec-0',
      label: '政治经济学严密逻辑链',
      children: [
        {
          id: 'wec-1',
          label: '① 商品与劳动价值论',
          accent: '#2B6E63',
          children: [
            { id: 'wec-1a', label: '商品二因素（使用价值/价值）', link: '#wiki/commodity' },
            { id: 'wec-1b', label: '劳动二重性（枢纽）', link: '#wiki/dual-character-labor' },
            { id: 'wec-1c', label: '私人劳动与社会劳动矛盾', link: '#wiki/private-social-labor' },
            { id: 'wec-1d', label: '社会必要劳动时间 & 价值规律', link: '#wiki/socially-necessary-labor-time' },
            { id: 'wec-1e', label: '货币本质与商品拜物教', link: '#wiki/money' }
          ]
        },
        {
          id: 'wec-2',
          label: '② 资本与剩余价值论',
          accent: '#B44C3A',
          children: [
            { id: 'wec-2a', label: '劳动力成为商品', link: '#wiki/labor-power-commodity' },
            { id: 'wec-2b', label: '资本总公式矛盾解决', link: '#wiki/general-formula-capital' },
            { id: 'wec-2c', label: '不变资本 c 与可变资本 v', link: '#wiki/constant-variable-capital' },
            { id: 'wec-2d', label: '绝对 / 相对 / 超额剩余价值', link: '#wiki/relative-surplus-value' },
            { id: 'wec-2e', label: '剩余价值率 m\' vs 利润率 p\'', link: '#wiki/rate-of-profit' }
          ]
        },
        {
          id: 'wec-3',
          label: '③ 积累、危机与垄断趋势',
          accent: '#A97222',
          children: [
            { id: 'wec-3a', label: '资本积累与有机构成提高', link: '#wiki/organic-composition-capital' },
            { id: 'wec-3b', label: '相对过剩人口与经济危机', link: '#wiki/capitalist-basic-contradiction' },
            { id: 'wec-3c', label: '垄断价格与金融资本', link: '#wiki/finance-capital' },
            { id: 'wec-3d', label: '产业空心化与经济金融化', link: '#wiki/hollowing-financialization' }
          ]
        }
      ]
    }
  },

  'mm-wiki-ai': {
    title: 'L3 跨章热点专题图 · 一张图打通 AI / 科技革命所有马原考点',
    root: {
      id: 'wai-0',
      label: '人工智能与科技革命（跨章高频）',
      link: '#wiki/ai-unmanned-factory',
      children: [
        {
          id: 'wai-1',
          label: '第一章 · 意识观',
          sub: 'AI 能否拥有人的意识？',
          accent: '#2B6E63',
          link: '#wiki/consciousness',
          children: [
            { id: 'wai-1a', label: 'AI是人类意识的物化延伸，无自主意识', link: '#wiki/consciousness-activity' }
          ]
        },
        {
          id: 'wai-2',
          label: '第二章 · 认识论（25秋大题）',
          sub: '大模型与青年实践成长',
          accent: '#B44C3A',
          link: '#exams/q-2025f-3',
          children: [
            { id: 'wai-2a', label: '实践提供AI算力数据手段，推动认识跃升', link: '#wiki/practice-basis-cognition' },
            { id: 'wai-2b', label: '防止脱离实践的“AI空谈”，坚持实践检验', link: '#wiki/practice-criterion' }
          ]
        },
        {
          id: 'wai-3',
          label: '第四章 · 剩余价值论（23春/秋）',
          sub: '无人工厂是否推翻劳动价值论？',
          accent: '#A97222',
          link: '#wiki/ai-unmanned-factory',
          children: [
            { id: 'wai-3a', label: 'AI 属不变资本 c，只转移价值不创造剩余价值', link: '#wiki/constant-variable-capital' },
            { id: 'wai-3b', label: 'c:v 提高 → 相对过剩人口与两极分化加剧', link: '#wiki/organic-composition-capital' },
            { id: 'wai-3c', label: '先发获超额剩余价值，普及获相对剩余价值', link: '#wiki/relative-surplus-value' }
          ]
        },
        {
          id: 'wai-4',
          label: '第五章 · 当代资本主义与我国启示',
          sub: '科技向善与分配正义',
          accent: '#465B7A',
          link: '#wiki/contemporary-capitalism-changes',
          children: [
            { id: 'wai-4a', label: '资本主义下激化基本矛盾，未改变制度本质', link: '#wiki/capitalist-basic-contradiction' },
            { id: 'wai-4b', label: '我国：劳动报酬与劳动生产率提高同步', link: '#exams/q-2025f-4' },
            { id: 'wai-4c', label: '为资本设置红绿灯，引导服务实体与人民', link: '#wiki/capital-traffic-light' }
          ]
        }
      ]
    }
  }
};
