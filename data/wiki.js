/* ==========================================================================
   Wiki Knowledge Base — 93 Core Marxist Principles Concepts
   Structured definitions (Review Outline + 2023 Textbook), logic breakdowns,
   confusion distinctions, relational graph, and marginalia.
   ========================================================================== */
window.MARX_DATA.wiki = [
  // ==================== 1. 导论与总论 (6) ====================
  {
    id: 'marxism',
    term: '马克思主义',
    en: 'Marxism',
    domain: '导论与总论',
    category: '总论',
    breadcrumb: '导论 › 基本内涵',
    textbookRef: '教材 P.2–16',
    oneLiner: '由马克思和恩格斯创立、并为后继者所不断发展的科学理论体系，是关于自然、社会和人类思维发展一般规律的学说，是关于社会主义必然代替资本主义、最终实现共产主义的学说，是关于无产阶级解放、全人类解放和每个人自由而全面发展的学说。',
    keyPoints: [
      '创造者维度：由马克思恩格斯创立，并由后继者（列宁主义、马克思主义中国化时代化）不断丰富发展',
      '研究对象维度：揭示自然、社会、人类思维发展的一般规律',
      '鲜明特征：科学性、人民性、实践性、发展性（高度概括为科学性与革命性的统一）',
      '诞生标志：1848年《共产党宣言》公开发表'
    ],
    logicBreakdown: {
      title: '四个维度立体把握马克思主义',
      items: [
        { label: '哲学维度', desc: '关于自然、社会和人类思维发展一般规律的科学世界观和方法论。' },
        { label: '政经与科社维度', desc: '揭示资本主义运行规律，论证社会主义必然代替资本主义的学说。' },
        { label: '价值归宿维度', desc: '以无产阶级解放、全人类解放和每个人自由而全面发展为最终目的。' },
        { label: '实践品格维度', desc: '不是书斋里的学问，而是指导人民改变世界的行动指南。' }
      ]
    },
    relations: {
      children: ['three-components', 'scientific-revolutionary', 'three-sources'],
      related: ['communist-manifesto', 'two-foundations']
    },
    chapterRef: { chapterId: 'intro', sectionId: 'intro-s1', label: '导论 · 什么是马克思主义' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.2', text: '马克思主义基本原理是对马克思主义立场、观点、方法的集中概括，体现其根本性质和整体特征。' },
      { tag: '采分警示', text: '简答“什么是马克思主义”时，四个角度定义＋鲜明特征＋三组成部分缺一不可。' }
    ]
  },
  {
    id: 'scientific-revolutionary',
    term: '科学性与革命性的统一',
    en: 'Unity of Scientificity & Revolutionariness',
    domain: '导论与总论',
    category: '鲜明特征',
    breadcrumb: '导论 › 基本特征',
    textbookRef: '教材 P.13–15',
    oneLiner: '马克思主义最本质的特征是用一句话概括的“科学性与革命性的统一”——以科学性为基础，以革命性为品格，二者统一于实践和人民立场。',
    keyPoints: [
      '科学性：对自然、社会和人类思维发展本质和规律的正确反映（实事求是、不带偏见）',
      '革命性：彻底的批判精神和鲜明的无产阶级政治立场（人民性、实践性、发展性）',
      '辩证关系：科学性是革命性的前提和基础；革命性是科学性的必然归宿与动力'
    ],
    logicBreakdown: {
      title: '四大特征的归拢结构',
      items: [
        { label: '科学性', desc: '客观揭示客观规律，经得起实践与历史检验。' },
        { label: '人民性', desc: '人民至上是政治立场，站在最广大人民一边。' },
        { label: '实践性', desc: '从实践中来，到实践中去，以改造世界为使命。' },
        { label: '发展性', desc: '与时俱进、开放演进，绝非封闭僵化的教条。' }
      ]
    },
    relations: { parent: ['marxism'], related: ['practice', 'people-makers-of-history'] },
    chapterRef: { chapterId: 'intro', sectionId: 'intro-s1', label: '导论 · 鲜明特征' },
    marginalia: [
      { tag: '原典', ref: '《资本论》第一卷序言', text: '“辩证法不崇拜任何东西，按其本质来说，它是批判的和革命的。”' }
    ]
  },
  {
    id: 'three-components',
    term: '马克思主义三个组成部分',
    en: 'Three Component Parts of Marxism',
    domain: '导论与总论',
    category: '体系结构',
    breadcrumb: '导论 › 理论体系',
    textbookRef: '教材 P.3',
    oneLiner: '马克思主义哲学、马克思主义政治经济学和科学社会主义，是马克思主义理论体系不可分割的三个主要组成部分。',
    keyPoints: [
      '马克思主义哲学：提供科学的世界观和方法论（理论基础）',
      '马克思主义政治经济学：运用唯物史观剖析资本主义生产方式，创立剩余价值论（核心论证）',
      '科学社会主义：指出无产阶级解放道路与共产主义归宿（目的与结论）'
    ],
    relations: { parent: ['marxism'], related: ['three-sources', 'two-foundations'] },
    chapterRef: { chapterId: 'intro', sectionId: 'intro-s2', label: '导论 · 体系与来源' },
    marginalia: [
      { tag: '采分警示', ref: '2024秋辨析', text: '“马克思主义是由这三部分组成的完整科学体系”——正确！注意三者内在统一、不可割裂。' }
    ]
  },
  {
    id: 'three-sources',
    term: '三大直接理论来源',
    en: 'Three Direct Theoretical Sources',
    domain: '导论与总论',
    category: '创立背景',
    breadcrumb: '导论 › 创立与发展',
    textbookRef: '教材 P.4–7',
    oneLiner: '德国古典哲学、英国古典政治经济学和英法两国的空想社会主义，是马克思主义直接吸收和批判继承的三大理论来源。',
    keyPoints: [
      '德国古典哲学（黑格尔辩证法的合理内核 + 费尔巴哈唯物主义的基本内核）→ 马克思主义哲学',
      '英国古典政治经济学（亚当·斯密、大卫·李嘉图的劳动价值论萌芽）→ 马克思主义政治经济学',
      '英法空想社会主义（圣西门、傅立叶、欧文对资本主义的批判与未来构想）→ 科学社会主义',
      '三大自然科学前提：细胞学说、能量守恒与转化定律、生物进化论'
    ],
    relations: { parent: ['marxism'], related: ['three-components', 'utopian-socialism'] },
    chapterRef: { chapterId: 'intro', sectionId: 'intro-s2', label: '导论 · 体系与来源' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.5', text: '马克思主义不是简单拼凑前人学说，而是经过根本性的批判改造与革命变革创立的全新理论。' }
    ]
  },
  {
    id: 'utopian-socialism',
    term: '空想社会主义',
    en: 'Utopian Socialism',
    domain: '导论与总论',
    category: '理论来源',
    breadcrumb: '导论 / 第六章 › 社会主义演进',
    textbookRef: '教材 P.279–281',
    oneLiner: '16–19世纪以莫尔、圣西门、傅立叶、欧文为代表的社会主义思潮，深刻揭露了资本主义弊端并天才设想了未来社会，但因历史唯心主义立场而流于空想。',
    keyPoints: [
      '为何是“空想”：(1) 只看到资本主义必然灭亡的命运，却未能揭示资本主义必然灭亡的经济根源；(2) 看不到埋葬资本主义的社会力量（无产阶级）；(3) 找不到通往理想社会的现实道路（寄希望于统治者发善心与和平示范）',
      '历史功绩：为科学社会主义提供了直接思想材料'
    ],
    relations: { related: ['three-sources', 'two-foundations'] },
    chapterRef: { chapterId: 'ch67', sectionId: 'ch67-s1', label: '第六、七章 · 科社速览' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.281', text: '马克思恩格斯创立唯物史观和剩余价值学说，才真正把社会主义置于现实基础之上。' }
    ]
  },
  {
    id: 'communist-manifesto',
    term: '《共产党宣言》',
    en: 'The Communist Manifesto (1848)',
    domain: '导论与总论',
    category: '经典文献',
    breadcrumb: '导论 › 诞生标志',
    textbookRef: '教材 P.7',
    oneLiner: '1848年2月马克思和恩格斯发表的国际共产主义运动第一个纲领性文献，标志着马克思主义的公开问世。',
    keyPoints: [
      '系统阐述了唯物史观与阶级斗争学说，提出“两个必然”的科学论断',
      '描绘了未来社会“每个人的自由发展是一切人的自由发展的条件”的崇高理想'
    ],
    relations: { related: ['marxism', 'two-inevitabilities', 'free-comprehensive-development'] },
    chapterRef: { chapterId: 'intro', sectionId: 'intro-s2', label: '导论 · 体系与来源' },
    marginalia: [
      { tag: '原典', text: '“代替那存在着阶级和阶级对立的资产阶级旧社会的，将是这样一个联合体，在那里，每个人的自由发展是一切人的自由发展的条件。”' }
    ]
  },

  // ==================== 2. 唯物论与辩证法 (20) ====================
  {
    id: 'matter',
    term: '物质',
    en: 'Matter',
    domain: '唯物论与辩证法',
    category: '唯物论',
    breadcrumb: '第一章 › 物质观',
    textbookRef: '教材 P.27–28',
    oneLiner: '物质是标志客观实在的哲学范畴，这种客观实在是人通过感觉感知的，它不依赖于我们的感觉而存在，为我们的感觉所复写、摄影、反映。物质的唯一特性是客观实在性。',
    keyPoints: [
      '列宁物质定义抓住了“不依赖于人的意识而存在”和“能为人的意识所反映”两大核心',
      '物质的唯一特性：客观实在性（区分物质与意识的根本界限）',
      '四大理论意义：①坚持唯物主义一元论 ②坚持能动反映论和可知论 ③体现唯物论与辩证法统一 ④体现唯物主义自然观与历史观统一'
    ],
    confusions: [
      { vs: '具体物质形态（如原子、桌椅）', diff: '哲学上的“物质”是共性/抽象范畴（客观实在性），具体物质形态是个性。旧唯物主义把物质等同于原子，一旦原子可分就陷入危机；辩证唯物主义的物质范畴永不因科学新发现而过时。' }
    ],
    relations: { opposite: ['consciousness'], children: ['motion-rest', 'time-space'], related: ['world-material-unity'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s1', label: '第一章 · 物质与意识' },
    marginalia: [
      { tag: '采分警示', text: '列宁物质定义四大理论意义是简答/问答经典采分点，务必记住“一元论、可知论、辩证法、历史观”四个关键词。' }
    ]
  },
  {
    id: 'consciousness',
    term: '意识',
    en: 'Consciousness',
    domain: '唯物论与辩证法',
    category: '唯物论',
    breadcrumb: '第一章 › 物质与意识',
    textbookRef: '教材 P.33–36',
    oneLiner: '意识是自然界长期发展的产物，更是社会历史发展的产物（劳动起决定性作用）；从本质看，意识是人脑的机能和属性，是客观世界的主观映象。',
    keyPoints: [
      '内容是客观的（来源于客观世界），形式是主观的（感觉、思维、情感等）',
      '劳动在意识产生中起决定性作用，语言是意识的物质外壳',
      '人工智能只是人类意识的物化与模拟，不具备人的社会实践、情感意志与自主意识'
    ],
    confusions: [
      { vs: '人工智能（AI）', diff: 'AI 是基于算法、算力与数据的信息处理工具，本质上是人类智力的物化延伸（生产资料/不变资本），没有真正的人类意识、社会性与情感目的。' }
    ],
    relations: { opposite: ['matter'], children: ['consciousness-activity'], related: ['ai-unmanned-factory'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s1', label: '第一章 · 物质与意识' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.35', text: '马克思说：“观念的东西不外是移入人的头脑并在人的头脑中改造过的物质的东西而已。”' }
    ]
  },
  {
    id: 'consciousness-activity',
    term: '意识的能动作用',
    en: 'Active Role of Consciousness',
    domain: '唯物论与辩证法',
    category: '唯物论',
    breadcrumb: '第一章 › 物质与意识',
    textbookRef: '教材 P.36–37',
    oneLiner: '人在认识世界和改造世界过程中具有的主观能动性，表现为目的性计划性、创造性、指导实践改造客观世界以及调控人的行为和生理活动四个方面。',
    keyPoints: [
      '四大表现：①目的性和计划性 ②创造性 ③指导实践改造客观世界 ④调控人的行为和生理活动',
      '实现途径：意识本身不能直接创造物质世界，必须通过“实践”这一桥梁才能把观念变为现实',
      '前提条件：必须以尊重客观规律、以物质为基础为前提'
    ],
    confusions: [
      { vs: '“意识能够创造世界”', diff: '2025秋辨析核心考点！孤立说“意识能创造世界”是片面/不准确的：意识不能脱离物质凭空创造，只能通过指导实践、在尊重客观规律基础上能动地改造世界。' }
    ],
    relations: { parent: ['consciousness'], related: ['practice', 'subjective-objective'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s1', label: '第一章 · 物质与意识' },
    marginalia: [
      { tag: '采分警示', ref: '2025秋辨析', text: '答意识能动作用，切记补上“必须通过实践”和“以尊重客观规律为前提”这两句定海神针。' }
    ]
  },
  {
    id: 'motion-rest',
    term: '运动与静止',
    en: 'Motion & Rest',
    domain: '唯物论与辩证法',
    category: '唯物论',
    breadcrumb: '第一章 › 物质存在方式',
    textbookRef: '教材 P.28–30',
    oneLiner: '运动是物质的根本属性和存在方式，是绝对的、无条件的；静止是物质运动在一定条件下的稳定状态，是相对的、有条件的。',
    keyPoints: [
      '物质和运动不可分割：设想无运动的物质导致形而上学；设想无物质的运动导致唯心主义',
      '静止的两种情形：空间位置暂时不变、事物的根本性质暂时不变',
      '动中有静、静中有动：夸大绝对运动否认相对静止导致相对主义诡辩论；夸大相对静止否认绝对运动导致形而上学不变论'
    ],
    relations: { parent: ['matter'], related: ['time-space', 'connection-development'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s1', label: '第一章 · 物质存在方式' },
    marginalia: [
      { tag: '大白话', text: '“人不能两次踏进同一条河流”讲绝对运动，“人一次也不能踏进同一条河流”就滑向了否认相对静止的诡辩论。' }
    ]
  },
  {
    id: 'time-space',
    term: '时间与空间',
    en: 'Time & Space',
    domain: '唯物论与辩证法',
    category: '唯物论',
    breadcrumb: '第一章 › 物质存在方式',
    textbookRef: '教材 P.30–31',
    oneLiner: '时间和空间是物质运动的存在形式：时间是物质运动的持续性、顺序性（一维性、不可逆），空间是物质运动的广延性、伸张性（三维性）。',
    keyPoints: [
      '时空与物质运动不可分离，具有客观性',
      '具体物质形态的时空是有限的，整个物质世界的时空是无限的',
      '方法论：一切以时间、地点、条件为转移'
    ],
    relations: { parent: ['matter'], related: ['motion-rest'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s1', label: '第一章 · 物质存在方式' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.31', text: '时间一维不可逆，空间三维可延展，二者同物质运动一样是客观的。' }
    ]
  },
  {
    id: 'world-material-unity',
    term: '世界的物质统一性',
    en: 'Material Unity of the World',
    domain: '唯物论与辩证法',
    category: '唯物论',
    breadcrumb: '第一章 › 唯物论基石',
    textbookRef: '教材 P.38–39',
    oneLiner: '世界是统一的，其统一性在于它的物质性：自然界是物质的，人类社会本质上也是物质的，人的意识统一于物质。',
    keyPoints: [
      '马克思主义哲学的基石，也是我们党一切从实际出发、实事求是的思想路线的哲学基础',
      '世界物质统一性是多样性的统一，而非单一僵化的同一'
    ],
    relations: { related: ['matter', 'consciousness', 'seeking-truth-from-facts', 'social-being'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s1', label: '第一章 · 物质与意识' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.38', text: '人类的实践活动把自然界与人类社会统一在物质基础之上。' }
    ]
  },
  {
    id: 'practice',
    term: '实践',
    en: 'Practice / Praxis',
    domain: '唯物论与辩证法',
    category: '实践观',
    breadcrumb: '第一章 / 第二章 › 实践观',
    textbookRef: '教材 P.31–33, P.70–79',
    oneLiner: '实践是人类能动地改造世界的社会性的物质活动，具有客观实在性、自觉能动性和社会历史性三个基本特征。',
    keyPoints: [
      '三大基本特征（口诀“客能社”）：客观实在性（直接现实性）、自觉能动性、社会历史性',
      '三要素基本结构：实践主体、实践客体、实践中介（工具手段与方法）',
      '三种基本类型：物质生产实践（最基本）、社会政治实践、科学文化实践（当代派生虚拟实践）',
      '地位：社会生活在本质上是实践的；实践观点是马克思主义认识论首要的和基本的观点'
    ],
    relations: { children: ['practice-basis-cognition', 'practice-criterion'], related: ['consciousness-activity', 'subjective-objective'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s2', label: '第一章 · 实践观基础' },
    marginalia: [
      { tag: '原典', ref: '《关于费尔巴哈的提纲》', text: '“全部社会生活在本质上是实践的。”“哲学家们只是用不同的方式解释世界，问题在于改变世界。”' }
    ]
  },
  {
    id: 'subjective-objective',
    term: '主观能动性与客观规律性',
    en: 'Subjective Initiative & Objective Laws',
    domain: '唯物论与辩证法',
    category: '唯物论',
    breadcrumb: '第一章 › 规律与能动性',
    textbookRef: '教材 P.37–38',
    oneLiner: '尊重客观规律是正确发挥主观能动性的前提；只有充分发挥主观能动性，才能正确认识和利用客观规律；实践是二者统一的基础。',
    keyPoints: [
      '规律是事物内部固有的、本质的、必然的、稳定的联系，具有客观性，不能被创造或消灭',
      '发挥主观能动性的条件：①从实际出发 ②通过实践 ③依赖一定物质条件和手段',
      '反对两种错误：忽视规律的唯意志论（盲目蛮干）vs 忽视能动性的宿命论（无所作为）'
    ],
    relations: { related: ['matter', 'consciousness-activity', 'practice', 'seeking-truth-from-facts'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s3', label: '第一章 · 主观能动性与客观规律性' },
    marginalia: [
      { tag: '采分警示', ref: '21秋/19春/18春', text: '高频简答/问答！必写三句话：尊重规律是前提、发挥能动性才能认识利用规律、实践是统一的基础。' }
    ]
  },
  {
    id: 'seeking-truth-from-facts',
    term: '实事求是',
    en: 'Seeking Truth from Facts',
    domain: '唯物论与辩证法',
    category: '方法论',
    breadcrumb: '第一章 / 第二章 › 思想路线',
    textbookRef: '教材 P.114–117',
    oneLiner: '一切从客观实际出发，认识和把握事物的内在规律（“是”），并按客观规律办事，是马克思主义中国化的精髓和党的思想路线的核心。',
    keyPoints: [
      '哲学依据：①世界的物质统一性（物质决定意识）②规律客观性与主观能动性辩证统一 ③实践是认识的基础与检验真理唯一标准 ④矛盾特殊性要求具体问题具体分析',
      '如何做到：深入调查研究、坚持实践第一、反对教条主义和经验主义'
    ],
    relations: { related: ['world-material-unity', 'subjective-objective', 'practice-basis-cognition'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s3', label: '第一章 · 实事求是哲学依据' },
    marginalia: [
      { tag: '采分警示', ref: '2023春材料题', text: '谈“实事求是的哲学依据”，把唯物论（物质统一性+规律）和认识论（实践第一）串起来答最满分。' }
    ]
  },
  {
    id: 'connection-development',
    term: '联系与发展',
    en: 'Universal Connection & Eternal Development',
    domain: '唯物论与辩证法',
    category: '辩证法总观点',
    breadcrumb: '第一章 › 唯物辩证法总特征',
    textbookRef: '教材 P.40–43',
    oneLiner: '普遍联系和永恒发展是唯物辩证法的两大总观点/总特征：联系具有客观性、普遍性、多样性、条件性；发展的实质是新事物的产生和旧事物的灭亡。',
    keyPoints: [
      '联系四特点：客观性、普遍性、多样性、条件性 → 要求用系统观念看问题（系统性、整体性、协同性）',
      '发展的实质：前进的、上升的运动，即新事物的产生和旧事物的灭亡（并非一切变化都是发展）'
    ],
    relations: { children: ['new-vs-old', 'dialectical-negation'], related: ['unity-of-opposites'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s4', label: '第一章 · 联系与发展' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.41', text: '辩证法总特征 = 联系＋发展；实质和核心 = 对立统一规律。二者不要写混。' }
    ]
  },
  {
    id: 'new-vs-old',
    term: '新事物与旧事物',
    en: 'The New vs. The Old',
    domain: '唯物论与辩证法',
    category: '发展观',
    breadcrumb: '第一章 › 发展的实质',
    textbookRef: '教材 P.42–43',
    oneLiner: '新事物是指合乎历史前进方向、具有远大前途的东西；旧事物是指丧失历史必然性、日趋灭亡的东西。新事物必然战胜旧事物。',
    keyPoints: [
      '判断标准：是否符合客观规律、是否具有强大生命力和远大前途，而非出现时间早晚或形式新奇',
      '新事物不可战胜的三原因：①适应新环境（新要素新结构新功能）②扬弃旧事物（吸收合理内核、抛弃腐朽）③社会领域符合人民群众根本利益'
    ],
    confusions: [
      { vs: '“新生事物”（时间上新出现的）', diff: '2023秋辨析经典陷阱！时间上新出现的事物（如新型电信诈骗、沉渣泛起的封建迷信）未必符合历史前进方向，不等于哲学意义上的“新事物”，因而不一定不可战胜。' }
    ],
    relations: { parent: ['connection-development'], related: ['dialectical-negation'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s4', label: '第一章 · 联系与发展' },
    marginalia: [
      { tag: '易混辨析', ref: '2023秋辨析', text: '审题紧盯一字之差：“新事物不可战胜”正确；“新出现的事物都是新事物/新生事物（按字面新出现）不可战胜”需辨析纠偏！' }
    ]
  },
  {
    id: 'dialectical-negation',
    term: '辩证否定（扬弃）',
    en: 'Dialectical Negation / Aufheben',
    domain: '唯物论与辩证法',
    category: '辩证法',
    breadcrumb: '第一章 › 否定之否定',
    textbookRef: '教材 P.49',
    oneLiner: '辩证否定是事物的自我否定，是事物发展和联系的环节，其实质是“扬弃”——既克服又保留，既批判又继承。',
    keyPoints: [
      '四要点：①事物的自我否定（内部矛盾推动）②发展的环节 ③联系的环节 ④实质是“扬弃”',
      '反对形而上学否定观（肯定一切或否定一切的“一刀切”）'
    ],
    relations: { parent: ['negation-of-negation'], related: ['new-vs-old'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s4', label: '第一章 · 联系与发展' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.49', text: '德文 Aufheben 同时包含“抛弃、保留、提升”三重含义，中文妙译为“扬弃”。' }
    ]
  },
  {
    id: 'unity-of-opposites',
    term: '对立统一规律',
    en: 'Law of the Unity of Opposites',
    domain: '唯物论与辩证法',
    category: '辩证法核心',
    breadcrumb: '第一章 › 唯物辩证法实质与核心',
    textbookRef: '教材 P.43–47',
    oneLiner: '对立统一规律（矛盾规律）是唯物辩证法的实质和核心，揭示了事物普遍联系的根本内容和变化发展的内在动力。',
    keyPoints: [
      '为何是实质与核心（三点必默写）：①揭示普遍联系的根本内容和变化发展的内在动力（回答“为什么会发展”）②是贯穿量变质变、否定之否定及诸范畴的中心线索与“钥匙”③提供了认识和改造世界的根本方法——矛盾分析法',
      '两大基本属性：矛盾的同一性与斗争性；精髓：矛盾的普遍性与特殊性的辩证关系'
    ],
    relations: {
      children: ['identity-struggle', 'universality-particularity', 'principal-contradiction', 'contradiction-analysis'],
      related: ['quantity-quality', 'negation-of-negation']
    },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s5', label: '第一章 · 对立统一规律' },
    marginalia: [
      { tag: '采分警示', ref: '24春/21春/17秋', text: '高频必背母题！三点“动力—钥匙—方法”记住即可一字不差默出。' }
    ]
  },
  {
    id: 'identity-struggle',
    term: '矛盾的同一性与斗争性',
    en: 'Identity & Struggle of Contradictions',
    domain: '唯物论与辩证法',
    category: '矛盾属性',
    breadcrumb: '第一章 › 对立统一规律',
    textbookRef: '教材 P.44–45',
    oneLiner: '同一性指矛盾双方相互依存、相互贯通并在一定条件下相互转化的趋势（有条件、相对）；斗争性指对立面相互排斥、相互分离的趋势（无条件、绝对）。',
    keyPoints: [
      '二者关系：相互联结、相辅相成，斗争性寓于同一性之中，没有同一性就没有斗争性，反之亦然',
      '同一性在发展中的作用：①提供事物存在和发展的前提 ②使双方吸取有利于自身的因素共同发展 ③规定事物转化的可能和方向',
      '斗争性在发展中的作用：推动力量对比变化导致量变，突破原有统一体实现质变',
      '方法论：在“对立中把握统一，在统一中把握对立”'
    ],
    relations: { parent: ['unity-of-opposites'], related: ['contradiction-analysis'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s5', label: '第一章 · 对立统一规律' },
    marginalia: [
      { tag: '采分警示', ref: '2016春简答', text: '千万别以为只有“斗争”推动发展！同一性同样通过提供依存前提、互鉴互补、规定转化方向推动事物发展。' }
    ]
  },
  {
    id: 'universality-particularity',
    term: '矛盾的普遍性与特殊性',
    en: 'Universality & Particularity of Contradictions',
    domain: '唯物论与辩证法',
    category: '矛盾精髓',
    breadcrumb: '第一章 › 对立统一规律',
    textbookRef: '教材 P.45–46',
    oneLiner: '矛盾普遍性（共性）指矛盾无处不在、无时不有；特殊性（个性）指不同事物及不同阶段矛盾各有特点。共性寓于个性之中，二者辩证统一是关于事物矛盾问题的精髓。',
    keyPoints: [
      '普遍性是无条件的、绝对的；特殊性是有条件的、相对的',
      '共性与个性的辩证关系：任何现实事物都是共性与个性的有机统一，共性寓于个性之中，没有离开个性的共性，也没有离开共性的个性',
      '重大意义：是马克思主义普遍真理同各国具体实际相结合（中国特色社会主义）的哲学基础；要求具体问题具体分析'
    ],
    confusions: [
      { vs: '唯物辩证法的实质与核心', diff: '2015春辨析陷阱！唯物辩证法的“实质和核心”是对立统一规律；而共性个性、绝对相对的道理是“关于事物矛盾问题的精髓”（毛泽东语），注意精确区分。' }
    ],
    relations: { parent: ['unity-of-opposites'], related: ['contradiction-analysis', 'social-formations'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s5', label: '第一章 · 对立统一规律' },
    marginalia: [
      { tag: '原典', ref: '毛泽东《矛盾论》', text: '“这一共性个性、绝对相对的道理，是关于事物矛盾的问题的精髓，不懂得它，就等于抛弃了辩证法。”' }
    ]
  },
  {
    id: 'principal-contradiction',
    term: '主要矛盾与矛盾的主要方面',
    en: 'Principal Contradiction & Principal Aspect',
    domain: '唯物论与辩证法',
    category: '矛盾不平衡性',
    breadcrumb: '第一章 › 对立统一规律',
    textbookRef: '教材 P.46–47',
    oneLiner: '复杂事物中起支配、决定作用的矛盾是主要矛盾；同一矛盾中处于支配地位、起主导作用的方面是矛盾的主要方面，事物的性质主要是由主要矛盾的主要方面决定的。',
    keyPoints: [
      '方法论：坚持“两点论”和“重点论”的统一',
      '两点论：既看主要矛盾也看次要矛盾，既看主要方面也看次要方面（防一点论）',
      '重点论：着重抓主要矛盾和矛盾主要方面（防均衡论）'
    ],
    relations: { parent: ['unity-of-opposites'], related: ['social-principal-contradiction', 'contradiction-analysis'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s5', label: '第一章 · 对立统一规律' },
    marginalia: [
      { tag: '大白话', text: '“抓中心工作、突破瓶颈”对应抓主要矛盾；“看主流与支流、评定事物性质”对应看矛盾的主要方面。' }
    ]
  },
  {
    id: 'contradiction-analysis',
    term: '矛盾分析法',
    en: 'Method of Contradiction Analysis',
    domain: '唯物论与辩证法',
    category: '根本方法',
    breadcrumb: '第一章 › 辩证法方法论',
    textbookRef: '教材 P.54–59',
    oneLiner: '居于唯物辩证法方法论体系核心地位的根本认识与实践方法，包括一分为二、具体问题具体分析、两点论与重点论统一、在对立中把握统一等。',
    keyPoints: [
      '核心灵魂：具体问题具体分析（马克思主义活的灵魂）',
      '辩证思维能力：辩证思维、历史思维、系统思维、战略思维、底线思维、创新思维'
    ],
    relations: { parent: ['unity-of-opposites'], related: ['identity-struggle', 'universality-particularity', 'principal-contradiction'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s5', label: '第一章 · 对立统一规律' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.56', text: '马克思在《人民报》创刊纪念会演说中揭示“机器带来效率却又带来贫困”，正是运用矛盾分析法洞察资本主义内在对抗的典范。' }
    ]
  },
  {
    id: 'quantity-quality',
    term: '量变质变规律',
    en: 'Law of Mutual Transformation of Quantity & Quality',
    domain: '唯物论与辩证法',
    category: '三大规律',
    breadcrumb: '第一章 › 质量互变',
    textbookRef: '教材 P.47–48',
    oneLiner: '揭示事物发展形式与状态的规律：量变是质变的必要准备，质变是量变的必然结果，量变和质变相互渗透并在新质基础上开始新的量变。',
    keyPoints: [
      '“度”是保持事物质的稳定性的数量界限 → 坚持适度原则',
      '方法论：注重日常积累，同时果断抓住时机促成质的飞跃'
    ],
    relations: { related: ['unity-of-opposites', 'negation-of-negation'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s4', label: '第一章 · 联系与发展' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.48', text: '底线思维、顶层设计与摸着石头过河都蕴含着对“度”与量变质变规律的把握。' }
    ]
  },
  {
    id: 'negation-of-negation',
    term: '否定之否定规律',
    en: 'Law of the Negation of the Negation',
    domain: '唯物论与辩证法',
    category: '三大规律',
    breadcrumb: '第一章 › 发展方向与道路',
    textbookRef: '教材 P.48–50',
    oneLiner: '揭示事物发展方向和道路的规律：事物经由“肯定—否定—否定之否定”两次否定、三个阶段，呈现前进性与曲折性相统一（波浪式前进、螺旋式上升）。',
    keyPoints: [
      '前途是光明的（前进性、上升性），道路是曲折的（曲折性、反复性）',
      '方法论：既对前途充满信心，又做好应对曲折困难的准备'
    ],
    relations: { children: ['dialectical-negation'], related: ['unity-of-opposites', 'quantity-quality'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s4', label: '第一章 · 联系与发展' },
    marginalia: [
      { tag: '大白话', text: '螺旋上升不是原地打转（循环论），也不是一条直线冲顶（直线论）。' }
    ]
  },
  {
    id: 'objective-subjective-dialectics',
    term: '客观辩证法与主观辩证法',
    en: 'Objective & Subjective Dialectics',
    domain: '唯物论与辩证法',
    category: '辩证法形态',
    breadcrumb: '第一章 › 唯物辩证法本质',
    textbookRef: '教材 P.54–55',
    oneLiner: '客观辩证法是客观事物自身运动的辩证法；主观辩证法是人类认识和思维运动的辩证法（概念辩证法）。主观辩证法是客观辩证法的反映。',
    keyPoints: [
      '二者在本质上是统一的，但在表现形式上不同：客观辩证法表现为外部必然性，主观辩证法表现为概念、判断、推理的逻辑运动',
      '关键辨析：主观辩证法 ≠ 唯心辩证法！只要它是对客观辩证法的正确反映，它就属于唯物辩证法'
    ],
    confusions: [
      { vs: '唯心辩证法', diff: '2013春辨析真题！“主观辩证法”指思维/概念层面的辩证法，当它立足于客观物质世界、反映客观辩证法时就是唯物的；唯心辩证法则是把精神/理念当成世界本原。' }
    ],
    relations: { related: ['matter', 'consciousness', 'unity-of-opposites'] },
    chapterRef: { chapterId: 'ch1', sectionId: 'ch1-s5', label: '第一章 · 唯物辩证法' },
    marginalia: [
      { tag: '易混辨析', ref: '2013春辨析', text: '“主观辩证法是唯心辩证法”——错误！混淆了“思维的辩证法”和“唯心主义立场”。' }
    ]
  },

  // ==================== 3. 认识论与真理观 (13) ====================
  {
    id: 'practice-basis-cognition',
    term: '实践是认识的基础',
    en: 'Practice as the Basis of Cognition',
    domain: '认识论与真理观',
    category: '认识论核心',
    breadcrumb: '第二章 › 实践决定认识',
    textbookRef: '教材 P.77–79',
    oneLiner: '实践在认识活动中起决定性作用，集中表现为四大方面：实践是认识的来源、是认识发展的动力、是认识的目的、是检验认识真理性的唯一标准。',
    keyPoints: [
      '口诀“来动目检”四点必默写',
      '①来源：一切真知归根到底来自实践（直接经验与间接经验统一于实践）',
      '②动力：实践提出新课题、提供认识手段工具、锻炼提高人的认识能力',
      '③目的：认识世界的最终目的是改造世界、指导实践',
      '④检验标准：唯一标准（由真理本性与实践直接现实性决定）'
    ],
    relations: { parent: ['practice'], children: ['practice-criterion'], related: ['dialectical-motion-cognition', 'two-leaps'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s1', label: '第二章 · 实践是认识的基础' },
    marginalia: [
      { tag: '采分警示', ref: '几乎每年必考', text: '认识论第一母题！只要材料题问“实践与认识关系”，务必完整默写“来动目检”四点 + 认识能动反作用 + 辩证运动规律。' }
    ]
  },
  {
    id: 'cognition-essence',
    term: '认识的本质',
    en: 'Essence of Cognition',
    domain: '认识论与真理观',
    category: '认识论',
    breadcrumb: '第二章 › 能动反映论',
    textbookRef: '教材 P.80–83',
    oneLiner: '认识的本质是主体在实践基础上对客体的能动反映，是反映性（摹写性）与创造性的辩证统一。',
    keyPoints: [
      '坚持唯物主义反映论：反对唯心主义先验论（认为认识先于经验）',
      '引入实践观点与辩证法：超越旧唯物主义直观被动的“照镜子”反映论',
      '两大特性：反映性（客观忠实）与创造性（抽象、理想化、预见）相统一'
    ],
    relations: { children: ['perceptual-rational', 'two-leaps'], related: ['practice-basis-cognition'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s2', label: '第二章 · 认识的本质与两次飞跃' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.82', text: '只讲反映性不讲创造性 → 旧唯物主义直观反映论；只讲创造性脱离反映 → 唯心主义。' }
    ]
  },
  {
    id: 'perceptual-rational',
    term: '感性认识与理性认识',
    en: 'Perceptual & Rational Cognition',
    domain: '认识论与真理观',
    category: '认识阶段',
    breadcrumb: '第二章 › 第一次飞跃',
    textbookRef: '教材 P.83–86',
    oneLiner: '感性认识是人们在实践基础上通过感觉器官获得的关于事物现象和外部联系的认识（感觉、知觉、表象）；理性认识是通过抽象思维把握事物本质和内在规律的认识（概念、判断、推理）。',
    keyPoints: [
      '感性认识：直接性、具体性，但停留于表面现象',
      '理性认识：间接性、抽象性，但深刻把握本质规律',
      '辩证统一：理性认识依赖于感性认识；感性认识有待于发展和深化为理性认识；二者相互渗透',
      '割裂二者导致“经验论”（唯感性）或“唯理论”（唯理性）'
    ],
    relations: { parent: ['cognition-essence'], related: ['two-leaps', 'non-rational-factors'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s2', label: '第二章 · 认识的本质与两次飞跃' },
    marginalia: [
      { tag: '原典', ref: '2012秋/2013秋真题', text: '古希腊赫拉克利特：“没有理性，眼睛是最坏的见证人”——形象揭示了停留于感性表象而缺乏理性抽象的局限。' }
    ]
  },
  {
    id: 'two-leaps',
    term: '认识过程的两次飞跃',
    en: 'Two Leaps in Cognition',
    domain: '认识论与真理观',
    category: '认识过程',
    breadcrumb: '第二章 › 认识运动',
    textbookRef: '教材 P.83–88',
    oneLiner: '一个完整认识过程经历两次质的飞跃：第一次是从实践到认识（感性认识上升到理性认识）；第二次是从认识到实践（理性认识回归指导实践），第二次飞跃更为重要。',
    keyPoints: [
      '第一次飞跃条件：①勇于实践、占有十分丰富和合乎实际的感性材料 ②运用科学思维方法进行“去粗取精、去伪存真、由此及彼、由表及里”的加工制作',
      '第二次飞跃为何更重要：①认识世界的目的是改造世界 ②只有回到实践中，认识的真理性才能得到检验和发展'
    ],
    relations: { parent: ['cognition-essence'], related: ['perceptual-rational', 'dialectical-motion-cognition'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s2', label: '第二章 · 两次飞跃' },
    marginalia: [
      { tag: '采分警示', text: '考题问“认识的最终目的是得到真理”——错误！认识的最终目的是指导实践、改造世界（第二次飞跃的根本意义）。' }
    ]
  },
  {
    id: 'non-rational-factors',
    term: '非理性因素',
    en: 'Non-Rational Factors in Cognition',
    domain: '认识论与真理观',
    category: '认识动力',
    breadcrumb: '第二章 › 认识过程',
    textbookRef: '教材 P.86–87',
    oneLiner: '主要指认识主体的情感、意志、动机、欲望、信念、直觉、灵感、想象等精神因素，在认识活动中具有激活、驱动、控制等重要作用。',
    keyPoints: [
      '非理性因素对认识既有积极作用（激发探索动力、坚定意志、触发灵感顿悟），也有消极可能（偏见、盲从干扰客观判断）',
      '必须坚持理性因素为主导，与非理性因素辩证互补'
    ],
    confusions: [
      { vs: '“非理性因素都是消极的”', diff: '2015秋辨析真题！该说法错误，忽略了情感、意志、灵感、信念等非理性因素对科学探索和真理追求的强大激活与驱动作用。' }
    ],
    relations: { related: ['perceptual-rational', 'cognition-essence'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s2', label: '第二章 · 认识的本质与两次飞跃' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.86', text: '列宁说：“没有人的感情，就从来没有也不可能有人对于真理的追求。”' }
    ]
  },
  {
    id: 'dialectical-motion-cognition',
    term: '实践与认识的辩证运动规律',
    en: 'Dialectical Motion of Practice & Cognition',
    domain: '认识论与真理观',
    category: '总规律',
    breadcrumb: '第二章 › 认识总规律',
    textbookRef: '教材 P.89–90',
    oneLiner: '“实践、认识、再实践、再认识”，循环往复以至无穷，每一循环的内容都比较地进到了高一级的程度——表现为波浪式前进、螺旋式上升的无限发展过程。',
    keyPoints: [
      '反复性：受客观事物暴露过程与主体认识条件限制，正确认识往往需经多次反复才能完成',
      '无限性：客观世界和实践永无止境，认识真理与理论创新也永无止境',
      '方法论：坚持主观与客观、理论与实践、知与行具体的历史的统一'
    ],
    relations: { related: ['practice-basis-cognition', 'two-leaps', 'truth-absolute-relative'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s3', label: '第二章 · 实践与认识的辩证运动' },
    marginalia: [
      { tag: '采分警示', text: '区分“实践是认识的基础”（侧重决定作用）与“辩证运动规律”（侧重反复循环与螺旋上升），材料题往往两条都要写！' }
    ]
  },
  {
    id: 'truth-objectivity',
    term: '真理的客观性与一元性',
    en: 'Objectivity & Singularity of Truth',
    domain: '认识论与真理观',
    category: '真理观',
    breadcrumb: '第二章 › 真理的本质',
    textbookRef: '教材 P.91–93',
    oneLiner: '真理是标志主观与客观相符合的哲学范畴，是对客观事物及其规律的正确反映。客观性是真理的本质属性，客观性决定了真理的一元性。',
    keyPoints: [
      '内容客观（不以人的意志为转移），形式主观（通过概念、理论等主观形式表达）',
      '检验真理的标准（实践）也是客观的',
      '真理的一元性：在同一条件下对特定认识客体的真理性认识只能有一个（真理面前人人平等，不因权威、多数人赞同或有用而改变）'
    ],
    relations: { children: ['truth-absolute-relative'], opposite: ['truth-vs-error'], related: ['practice-criterion'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s4', label: '第二章 · 真理观' },
    marginalia: [
      { tag: '易混辨析', text: '实用主义喊“有用即真理”，错在用主观效用取代客观符合——真理通常有用，但有用的谎言绝不是真理。' }
    ]
  },
  {
    id: 'truth-absolute-relative',
    term: '真理的绝对性与相对性',
    en: 'Absoluteness & Relativity of Truth',
    domain: '认识论与真理观',
    category: '真理观',
    breadcrumb: '第二章 › 真理二重属性',
    textbookRef: '教材 P.93–96',
    oneLiner: '任何真理都是绝对性和相对性的辩证统一，它们是同一个客观真理的两重属性，而非截然分开的两种真理。',
    keyPoints: [
      '绝对性：①任何真理都包含不依赖于人的客观内容、同谬误有原则界限 ②人类认识按本性能正确认识无限发展的物质世界，每前进一步都是对它的接近',
      '相对性：人在一定条件下对客观事物的正确认识在广度和深度上总是有限度、不完善的',
      '辩证统一：相互依存、相互包含（绝对性寓于相对性之中，相对性包含绝对性颗粒），真理永远处在由相对向绝对转化的发展过程中',
      '方法论：既坚持真理又发展真理，反对绝对主义（教条主义）和相对主义（诡辩论）'
    ],
    confusions: [
      { vs: '“有些真理是绝对的，有些真理是相对的”', diff: '2023春辨析原题！彻底错误——它把同一真理的两重属性割裂成了“两种不同真理”。正确表述：任何真理都既是绝对的，又是相对的。' }
    ],
    relations: { parent: ['truth-objectivity'], related: ['truth-vs-error', 'dialectical-motion-cognition'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s4', label: '第二章 · 真理的绝对性与相对性' },
    marginalia: [
      { tag: '采分警示', ref: '23春/18秋/16秋/13秋', text: '高频辨析/论述！牢记三组动词：相互依存、相互包含、由相对向绝对不断转化。' }
    ]
  },
  {
    id: 'truth-vs-error',
    term: '真理与谬误',
    en: 'Truth & Error',
    domain: '认识论与真理观',
    category: '真理观',
    breadcrumb: '第二章 › 真理与谬误',
    textbookRef: '教材 P.96–98',
    oneLiner: '真理是对客观事物及其规律的正确反映，谬误是歪曲反映；二者既对立又统一，在确定对象和范围内对立是绝对的，在一定条件下又相互转化。',
    keyPoints: [
      '对立性：在确定的对象和范围内，真理就是真理、谬误就是谬误，界限分明不容混淆',
      '统一性：相比较而存在、相斗争而发展；一定条件下相互转化（真理超出适用范围会变成谬误；谬误经批判总结可成为发现真理的先导）',
      '科学史启示：“失败是成功之母”“总结错误是发现真理的好办法”'
    ],
    relations: { opposite: ['truth-objectivity'], related: ['truth-absolute-relative', 'practice-criterion'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s5', label: '第二章 · 真理与谬误' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.97', text: '牛顿力学在宏观低速下是真理，一旦超出范围套用到微观高速领域就会转化为谬误——这就是真理的具体性。' }
    ]
  },
  {
    id: 'practice-criterion',
    term: '实践是检验真理的唯一标准',
    en: 'Practice as the Sole Criterion of Truth',
    domain: '认识论与真理观',
    category: '真理标准',
    breadcrumb: '第二章 › 真理检验标准',
    textbookRef: '教材 P.99–102',
    oneLiner: '这是由真理的本性（主观与客观相符合）和实践的特点（直接现实性）共同决定的；实践标准既是确定的（绝对），又是不确定的（相对）。',
    keyPoints: [
      '真理本性要求：检验主观是否符合客观，必须找到沟通主客观的“交汇点”，纯主观认识无法自我检验',
      '实践直接现实性（主要根据）：实践能把主观观念转化为客观现实结果，从而对照检验',
      '逻辑证明起重要补充作用，但绝不能取代实践标准',
      '辩证统一：确定性（绝对：唯一标准，最终必能裁决）+ 不确定性（相对：受具体历史条件局限，检验往往需多次反复）'
    ],
    relations: { parent: ['practice-basis-cognition'], related: ['logical-proof', 'truth-objectivity'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s1', label: '第二章 · 实践检验真理' },
    marginalia: [
      { tag: '采分警示', ref: '2021秋/2023秋', text: '答“为什么是唯一标准”，核心采分词是「真理的本性」和「实践的直接现实性」，缺一不可！' }
    ]
  },
  {
    id: 'logical-proof',
    term: '逻辑证明',
    en: 'Logical Proof',
    domain: '认识论与真理观',
    category: '真理标准',
    breadcrumb: '第二章 › 实践标准补充',
    textbookRef: '教材 P.100–101',
    oneLiner: '运用已知的正确概念、判断和逻辑规则进行严密推理以论证某一命题的过程，在检验真理中发挥重要补充作用，但不能取代实践成为根本标准。',
    keyPoints: [
      '重要补充作用：指导实践探索方向、筛选理论假说、在暂无法直接实验时先行推导验证',
      '根本局限：逻辑证明依赖的大前提和逻辑规则本身最终仍须经过实践检验，且停留在思维内部'
    ],
    relations: { related: ['practice-criterion', 'perceptual-rational'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s1', label: '第二章 · 实践检验真理' },
    marginalia: [
      { tag: '采分警示', ref: '2014春简答', text: '答逻辑证明要“两面说透”：先肯定其重要补充与先导价值，再点明它不能取代实践的唯一标准地位。' }
    ]
  },
  {
    id: 'truth-and-value',
    term: '真理与价值的辩证统一',
    en: 'Unity of Truth & Value',
    domain: '认识论与真理观',
    category: '价值论',
    breadcrumb: '第二章 › 真理与价值',
    textbookRef: '教材 P.102–109',
    oneLiner: '人们在实践中既遵循真理尺度（按客观规律办事），又遵循价值尺度（满足人的合理需要），二者在实践基础上辩证统一。',
    keyPoints: [
      '真理原则侧重客体性、统一性；价值原则侧重主体性、多样性',
      '实践是真理尺度与价值尺度统一的现实基础：以真理指导价值创造，以正确价值观引领真理探索（如科技向善）'
    ],
    relations: { related: ['truth-objectivity', 'practice', 'necessity-freedom'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s6', label: '第二章 · 真理、价值与自由' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.108', text: 'AI 治理与“科技向善”正是真理尺度（技术规律）与价值尺度（人民利益）统一的鲜活案例。' }
    ]
  },
  {
    id: 'necessity-freedom',
    term: '必然与自由',
    en: 'Necessity & Freedom',
    domain: '认识论与真理观',
    category: '认识目的',
    breadcrumb: '第二章 › 必然走向自由',
    textbookRef: '教材 P.111–113',
    oneLiner: '必然是客观规律性，自由是人在认识和利用必然（客观规律）的基础上表现出的自觉自主状态；认识世界和改造世界的过程就是从必然走向自由的过程。',
    keyPoints: [
      '自由不是摆脱规律的“随心所欲”，而是对必然的认识和对客观世界的改造',
      '自由是有条件的（认识条件 + 实践条件），具有历史性'
    ],
    relations: { related: ['subjective-objective', 'truth-and-value', 'free-comprehensive-development'] },
    chapterRef: { chapterId: 'ch2', sectionId: 'ch2-s6', label: '第二章 · 必然与自由' },
    marginalia: [
      { tag: '原典', ref: '恩格斯《反杜林论》', text: '“自由不在于幻想中摆脱自然规律而独立，而在于认识这些规律，从而能够有计划地使自然规律为一定的目的服务。”' }
    ]
  },

  // ==================== 4. 历史唯物主义 (12) ====================
  {
    id: 'social-being',
    term: '社会存在',
    en: 'Social Being',
    domain: '历史唯物主义',
    category: '唯物史观基石',
    breadcrumb: '第三章 › 社会存在与社会意识',
    textbookRef: '教材 P.124–128',
    oneLiner: '社会生活的物质方面，包括自然地理环境、人口因素和物质生产方式，其中物质生产方式是社会历史发展的决定力量。',
    keyPoints: [
      '三要素：自然地理环境（重要条件）+ 人口因素（重要条件）+ 物质生产方式（决定力量）',
      '社会存在决定社会意识：社会存在是社会意识内容的客观来源，随社会存在发展而变化'
    ],
    relations: { opposite: ['social-consciousness'], children: ['productive-forces', 'relations-of-production'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s1', label: '第三章 · 社会存在与社会意识' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.125', text: '社会存在与社会意识的关系问题是社会历史观的基本问题，划分唯物史观与唯心史观的唯一标准。' }
    ]
  },
  {
    id: 'social-consciousness',
    term: '社会意识及其相对独立性',
    en: 'Social Consciousness & Its Relative Independence',
    domain: '历史唯物主义',
    category: '唯物史观',
    breadcrumb: '第三章 › 社会存在与社会意识',
    textbookRef: '教材 P.128–132',
    oneLiner: '社会生活的精神方面，是社会存在的反映；社会意识在受社会存在决定的同时，具有显著的相对独立性。',
    keyPoints: [
      '相对独立性三大表现：①与社会存在发展的不完全同步性和不平衡性 ②社会意识内部各种形式相互影响并具有历史继承性 ③对社会存在具有能动的反作用（最突出表现：先进促进、落后阻碍）',
      '现实意义：高度重视思想文化建设、理论创新和哲学社会科学繁荣'
    ],
    relations: { opposite: ['social-being'], related: ['economic-base-superstructure'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s1', label: '第三章 · 社会存在与社会意识' },
    marginalia: [
      { tag: '采分警示', ref: '20秋/16春/15春', text: '答社会意识相对独立性，“不完全同步不平衡、历史继承与相互影响、能动反作用（最突出）”三点必全。' }
    ]
  },
  {
    id: 'productive-forces',
    term: '生产力',
    en: 'Productive Forces',
    domain: '历史唯物主义',
    category: '社会基本矛盾',
    breadcrumb: '第三章 › 生产力与生产关系',
    textbookRef: '教材 P.133–134',
    oneLiner: '人类在生产实践中形成的改造和影响自然以使其适合社会需要的物质力量，是社会发展的最终决定力量和衡量社会进步的根本尺度。',
    keyPoints: [
      '三个基本要素：劳动资料（特别是生产工具——衡量生产力发展水平的客观尺度）、劳动对象、劳动者（最活跃、主导要素）',
      '科学技术是第一生产力（渗透到生产力各要素中放大效能）',
      '新质生产力：以科技创新为主导、摆脱传统增长路径的先进生产力质态'
    ],
    relations: { parent: ['social-basic-contradictions'], opposite: ['relations-of-production'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s2', label: '第三章 · 社会基本矛盾' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.134', text: '劳动者是生产力中最活跃的因素，生产工具是区分不同经济时代的标志。' }
    ]
  },
  {
    id: 'relations-of-production',
    term: '生产关系',
    en: 'Relations of Production',
    domain: '历史唯物主义',
    category: '社会基本矛盾',
    breadcrumb: '第三章 › 生产力与生产关系',
    textbookRef: '教材 P.134–136',
    oneLiner: '人们在物质生产过程中形成的不以人的意志为转移的经济关系，包括生产资料所有制关系、生产中人与人的关系和产品分配关系，其中生产资料所有制是最基本的决定性方面。',
    keyPoints: [
      '三方面内容：生产资料所有制关系（基础与决定性）、人们在生产中的地位和相互关系、产品分配关系',
      '规律：生产力决定生产关系，生产关系对生产力具有能动反作用（适合则推动，不适合则阻碍）'
    ],
    relations: { parent: ['social-basic-contradictions'], opposite: ['productive-forces'], related: ['economic-base-superstructure'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s2', label: '第三章 · 社会基本矛盾' },
    marginalia: [
      { tag: '大白话', text: '区分一个社会是封建、资本主义还是社会主义，最核心就看“生产资料归谁所有”。' }
    ]
  },
  {
    id: 'economic-base-superstructure',
    term: '经济基础与上层建筑',
    en: 'Economic Base & Superstructure',
    domain: '历史唯物主义',
    category: '社会基本矛盾',
    breadcrumb: '第三章 › 经济基础与上层建筑',
    textbookRef: '教材 P.137–141',
    oneLiner: '经济基础是指由社会一定发展阶段的生产力所决定的生产关系的总和；上层建筑是建立在一定经济基础之上的意识形态（观念上层建筑）以及相应的制度、组织和设施（政治上层建筑）。',
    keyPoints: [
      '政治上层建筑居主导地位，国家政权是核心',
      '规律：经济基础决定上层建筑的产生、性质和变革；上层建筑反作用于经济基础（服务于适合生产力的经济基础则起进步作用，反之则起阻碍作用）',
      '辨析警示：即使在社会主义社会，上层建筑与经济基础也是“基本适应”而非“完全适应”，仍需通过改革不断完善'
    ],
    confusions: [
      { vs: '“社会主义上层建筑与经济基础完全适应”', diff: '2012秋辨析真题！错误。社会主义社会的基本矛盾依然是非对抗性的矛盾，呈现“又相适应又相矛盾”的状态，正因存在不适应环节才需要全面深化改革。' }
    ],
    relations: { parent: ['social-basic-contradictions'], related: ['relations-of-production', 'social-consciousness'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s2', label: '第三章 · 社会基本矛盾' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.139', text: '上层建筑反作用的性质，不取决于它是否服务于经济基础，而取决于它所服务的经济基础是否适合生产力发展！' }
    ]
  },
  {
    id: 'social-basic-contradictions',
    term: '社会基本矛盾',
    en: 'Basic Contradictions of Society',
    domain: '历史唯物主义',
    category: '根本动力',
    breadcrumb: '第三章 › 社会发展动力',
    textbookRef: '教材 P.152–156',
    oneLiner: '生产力与生产关系的矛盾、经济基础与上层建筑的矛盾，是贯穿人类社会始终的两对基本矛盾，是社会发展的根本动力。',
    keyPoints: [
      '两条基本规律：①生产关系一定要适合生产力状况 ②上层建筑一定要适合经济基础状况',
      '地位：社会发展的根本动力（生产力是最终决定力量）',
      '解决方式：阶级社会中通过阶级斗争/社会革命；同一社会形态内部通常通过改革解决'
    ],
    confusions: [
      { vs: '社会主要矛盾', diff: '2024春辨析原题！社会基本矛盾是理论层面贯穿一切社会形态的两对矛盾；社会主要矛盾是现实层面特定社会特定阶段占支配地位的具体矛盾（如我国新时代主要矛盾）。层次不同，不可等同！' }
    ],
    relations: {
      children: ['productive-forces', 'relations-of-production', 'economic-base-superstructure'],
      related: ['social-principal-contradiction', 'class-struggle-reform']
    },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s2', label: '第三章 · 社会基本矛盾' },
    marginalia: [
      { tag: '采分警示', ref: '24春/21春/15秋', text: '基本矛盾＝根本动力；阶级斗争＝阶级社会直接动力；改革＝社会主义发展重要动力；人民群众＝历史创造主体。切勿张冠李戴！' }
    ]
  },
  {
    id: 'social-principal-contradiction',
    term: '社会主要矛盾',
    en: 'Principal Contradiction of Society',
    domain: '历史唯物主义',
    category: '社会矛盾',
    breadcrumb: '第三章 › 基本矛盾 vs 主要矛盾',
    textbookRef: '教材 P.155',
    oneLiner: '处于支配地位、在特定社会历史阶段起主导和决定作用的具体矛盾，是社会基本矛盾在特定历史条件下的集中体现。',
    keyPoints: [
      '随经济社会发展阶段变化而转化（如新时代我国社会主要矛盾已转化为人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾）',
      '与社会基本矛盾是“现实具体体现”与“普遍本质贯穿”的关系，二者不能画等号'
    ],
    relations: { related: ['social-basic-contradictions', 'principal-contradiction'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s2', label: '第三章 · 社会基本矛盾' },
    marginalia: [
      { tag: '易混辨析', ref: '2024春辨析', text: '基本矛盾贯穿人类社会始终，主要矛盾随具体历史阶段变动。' }
    ]
  },
  {
    id: 'class-struggle-reform',
    term: '阶级斗争、社会革命与改革',
    en: 'Class Struggle, Social Revolution & Reform',
    domain: '历史唯物主义',
    category: '发展动力',
    breadcrumb: '第三章 › 动力系统',
    textbookRef: '教材 P.157–162',
    oneLiner: '阶级斗争是社会基本矛盾在阶级社会中的表现，是阶级社会发展的直接动力；社会革命是阶级斗争的最高形式；改革是在同一社会形态内对体制机制的自我完善和发展。',
    keyPoints: [
      '社会革命实现社会形态的根本质变（新制度取代旧制度）',
      '社会主义改革是社会主义制度的自我完善和发展（非对抗性矛盾的解决方式），全面深化改革是推进中国式现代化的根本动力'
    ],
    relations: { parent: ['social-basic-contradictions'], related: ['people-makers-of-history'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s2', label: '第三章 · 社会基本矛盾' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.161', text: '全面深化改革既不是改弦易辙，也不是修修补补，而是主动调整生产关系与上层建筑中不适应生产力的环节。' }
    ]
  },
  {
    id: 'social-formations',
    term: '社会形态更替的统一性与多样性',
    en: 'Unity & Diversity of Social Formation Succession',
    domain: '历史唯物主义',
    category: '历史规律',
    breadcrumb: '第三章 › 社会形态更替',
    textbookRef: '教材 P.145–149',
    oneLiner: '人类社会形态从低级向高级依次更替呈现客观必然性与一般规律（统一性），但不同民族国家在具体形式、路径甚至跨越阶段上呈现鲜明特殊性（多样性）。',
    keyPoints: [
      '统一性：五种社会形态依次演进的一般趋势不可逆转',
      '多样性：列宁《论我国的革命》指出，世界历史一般规律丝毫不排斥个别发展阶段在形式或顺序上的特殊性（如俄国十月革命、中国特色社会主义）',
      '前进性与曲折性统一；客观必然性与人们历史选择性统一'
    ],
    relations: { related: ['universality-particularity', 'socialism-long-term'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s2', label: '第三章 · 社会形态更替' },
    marginalia: [
      { tag: '采分警示', ref: '2018秋/2014春材料', text: '考列宁《论我国的革命》或马克思“不能跳过但可缩短分娩痛苦”引文，核心就是「统一性与多样性」「必然性与选择性」！' }
    ]
  },
  {
    id: 'people-makers-of-history',
    term: '人民群众是历史的创造者',
    en: 'The People Are the Makers of History',
    domain: '历史唯物主义',
    category: '历史主体',
    breadcrumb: '第三章 › 群众史观',
    textbookRef: '教材 P.169–175',
    oneLiner: '人民群众是社会历史的主体、是历史的创造者，在社会历史发展中起决定性作用，集中表现为创造物质财富、创造精神财富和作为社会变革的决定力量三个方面。',
    keyPoints: [
      '三方面必背（口诀“物质·精神·变革”）：①社会物质财富的创造者 ②社会精神财富的创造者（提供物质基础、实践源泉及直接创造）③社会变革的决定力量',
      '根本对立：群众史观（唯物史观，立足社会存在决定社会意识）vs 英雄史观（唯心史观，宣扬少数英雄决定历史）',
      '人民群众创造历史受一定社会历史条件制约（经济、政治、精神条件）'
    ],
    relations: { children: ['mass-view-line'], opposite: ['historical-figures'], related: ['social-being'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s3', label: '第三章 · 人民群众是历史的创造者' },
    marginalia: [
      { tag: '采分警示', ref: '24秋/23春/21秋/18春/17秋', text: '历史唯物主义最高频母题！答“江山就是人民”或“淮海战役小推车”时，“物质、精神、变革”三点＋群众路线必满分。' }
    ]
  },
  {
    id: 'mass-view-line',
    term: '群众观点与群众路线',
    en: 'Mass Viewpoint & Mass Line',
    domain: '历史唯物主义',
    category: '工作方法',
    breadcrumb: '第三章 › 群众史观方法论',
    textbookRef: '教材 P.174–175',
    oneLiner: '无产阶级政党基于唯物史观确立的根本立场和根本工作方法：群众路线即“一切为了群众，一切依靠群众，从群众中来，到群众中去”。',
    keyPoints: [
      '群众观点四内容：坚信人民群众自己解放自己、全心全意为人民服务、一切向人民群众负责、虚心向人民群众学习',
      '群众路线：党的生命线和根本工作路线，也是“以人民为中心”发展思想的哲学与方法论落脚点'
    ],
    relations: { parent: ['people-makers-of-history'], related: ['practice-basis-cognition'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s3', label: '第三章 · 群众观点与群众路线' },
    marginalia: [
      { tag: '教材精注', ref: '2019春材料题', text: '问“党根据人民主体原理发展出的根本工作方法是什么”——即「群众路线」！' }
    ]
  },
  {
    id: 'historical-figures',
    term: '历史人物与杰出人物',
    en: 'Historical Figures & Great Individuals',
    domain: '历史唯物主义',
    category: '个人作用',
    breadcrumb: '第三章 › 个人在历史中的作用',
    textbookRef: '教材 P.175–179',
    oneLiner: '历史人物是在社会发展中起显著促进或阻碍作用的个人；杰出人物是反映时代要求、推动历史前进的先进代表。历史人物能加速或延缓历史进程，但不能改变历史发展基本方向。',
    keyPoints: [
      '必然性与偶然性统一：时势造英雄（社会需要呼唤杰出人物具有必然性），但具体由谁来担当具有偶然性',
      '评价历史人物的两条科学方法：历史分析方法（放入当时历史条件）与阶级分析方法'
    ],
    relations: { opposite: ['people-makers-of-history'], related: ['social-basic-contradictions'] },
    chapterRef: { chapterId: 'ch3', sectionId: 'ch3-s3', label: '第三章 · 历史人物作用' },
    marginalia: [
      { tag: '教材精注', ref: '21秋/16春材料题', text: '唯物史观反对英雄史观，但不否认杰出人物的重大推动作用；要辩证看到杰出人物离不开人民群众与时代土壤。' }
    ]
  },

  // ==================== 5. 劳动价值论 (12) ====================
  {
    id: 'commodity',
    term: '商品与商品二因素',
    en: 'Commodity & Its Two Factors',
    domain: '劳动价值论',
    category: '商品细胞',
    breadcrumb: '第四章 › 劳动价值论起点',
    textbookRef: '教材 P.183–185',
    oneLiner: '商品是用来交换的、能满足人某种需要的劳动产品，具有使用价值和价值两个因素（二因素），是使用价值和价值的矛盾统一体。',
    keyPoints: [
      '必须同时满足“劳动产品”和“用于交换”两个条件',
      '统一性：使用价值是价值的物质承担者，价值寓于使用价值之中',
      '对立性：二者不可兼得——生产者必须让渡使用价值才能实现价值，消费者必须支付价值才能获得使用价值'
    ],
    relations: { children: ['use-value', 'value', 'exchange-value'], related: ['dual-character-labor', 'private-social-labor'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s1', label: '第四章 · 商品二因素与劳动二重性' },
    marginalia: [
      { tag: '采分警示', ref: '24春/21秋/18秋/15秋/08春', text: '政经第一逻辑链起点：商品二因素 ← 劳动二重性 ← 私人劳动与社会劳动的矛盾。' }
    ]
  },
  {
    id: 'use-value',
    term: '使用价值',
    en: 'Use Value',
    domain: '劳动价值论',
    category: '商品二因素',
    breadcrumb: '第四章 › 商品二因素',
    textbookRef: '教材 P.184',
    oneLiner: '商品能满足人们某种需要的有用性，反映人与自然之间的物质关系，是商品的自然属性，构成社会财富的物质内容。',
    keyPoints: [
      '由具体劳动创造（自然物质和具体劳动共同构成使用价值的源泉）',
      '是交换价值的物质承担者，没有使用价值的物品不能成为商品'
    ],
    relations: { parent: ['commodity'], opposite: ['value'], related: ['dual-character-labor'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s1', label: '第四章 · 商品二因素' },
    marginalia: [
      { tag: '大白话', text: '阳光和空气很有用（有使用价值），但不是劳动产品也不拿来交换，所以不是商品、没有价值。' }
    ]
  },
  {
    id: 'value',
    term: '价值',
    en: 'Value',
    domain: '劳动价值论',
    category: '商品二因素',
    breadcrumb: '第四章 › 商品二因素',
    textbookRef: '教材 P.184–185',
    oneLiner: '凝结在商品中的无差别的一般人类劳动（即人类脑力和体力的耗费），是商品特有的社会属性，本质上体现商品生产者之间互相交换劳动的社会关系。',
    keyPoints: [
      '由抽象劳动形成，是商品经济特有的历史范畴',
      '价值的唯一源泉是人类活劳动（抽象劳动），机器、自然资源与AI本身不创造价值'
    ],
    relations: { parent: ['commodity'], opposite: ['use-value'], related: ['exchange-value', 'socially-necessary-labor-time'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s1', label: '第四章 · 商品二因素' },
    marginalia: [
      { tag: '采分警示', text: '定义必须包含限定词「无差别的」「一般人类劳动」和「社会属性」。' }
    ]
  },
  {
    id: 'exchange-value',
    term: '交换价值',
    en: 'Exchange Value',
    domain: '劳动价值论',
    category: '商品二因素',
    breadcrumb: '第四章 › 价值表现形式',
    textbookRef: '教材 P.184–185',
    oneLiner: '表现为一种使用价值同另一种使用价值相交换的量的关系或比例；价值是交换价值的基础，交换价值是价值的表现形式。',
    keyPoints: [
      '价值是内在的、本质的；交换价值是外在的、现象的',
      '货币产生后，商品的价值用货币表现出来就是价格'
    ],
    relations: { parent: ['commodity'], related: ['value', 'money'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s1', label: '第四章 · 商品二因素' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.185', text: '决定两种不同商品按何种比例交换的共同东西，只能是它们包含的“无差别的人类劳动”（价值）。' }
    ]
  },
  {
    id: 'dual-character-labor',
    term: '劳动二重性',
    en: 'Dual Character of Labor',
    domain: '劳动价值论',
    category: '政经枢纽',
    breadcrumb: '第四章 › 理解政治经济学的枢纽',
    textbookRef: '教材 P.185–186',
    oneLiner: '生产商品的同一劳动具有具体劳动和抽象劳动两重属性：具体劳动创造使用价值（反映人与自然关系），抽象劳动形成价值（反映社会关系）。马克思称之为“理解政治经济学的枢纽”。',
    keyPoints: [
      '不是“两种独立的劳动”或“两次劳动”，而是同一劳动过程不可分割的两个方面',
      '为什么是枢纽：①科学论证劳动价值论 ②区分不变资本与可变资本（具体劳动转移旧价值、抽象劳动创造新价值）③揭示剩余价值的真正源泉，打通从商品论到剩余价值论的桥梁'
    ],
    confusions: [
      { vs: '“具体劳动和抽象劳动是两种劳动”', diff: '2016秋辨析原题！精准抓错：不是“两种劳动”或“先后两次劳动”，而是生产商品的“同一劳动的两个方面”。' }
    ],
    relations: { related: ['commodity', 'private-social-labor', 'constant-variable-capital', 'surplus-value'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s1', label: '第四章 · 劳动二重性' },
    marginalia: [
      { tag: '采分警示', ref: '16秋辨析/15春论述/14秋简答', text: '劳动二重性直接把第四章前半（商品价值）与后半（不变/可变资本与剩余价值）连为一体！' }
    ]
  },
  {
    id: 'socially-necessary-labor-time',
    term: '社会必要劳动时间',
    en: 'Socially Necessary Labor Time',
    domain: '劳动价值论',
    category: '价值量',
    breadcrumb: '第四章 › 价值量决定',
    textbookRef: '教材 P.186–187',
    oneLiner: '在现有的社会正常的生产条件下，在社会平均的劳动熟练程度和劳动强度下制造某种使用价值所需要的劳动时间，决定商品的价值量。',
    keyPoints: [
      '决定商品价值量的是“社会必要劳动时间”，而非生产者耗费的“个别劳动时间”',
      '单位商品价值量与社会必要劳动时间成正比，与部门劳动生产率成反比'
    ],
    confusions: [
      { vs: '个别劳动时间', diff: '2025春辨析原题！“劳动时间越长，商品价值量越高”错误——如果懒人磨洋工耗费两倍时间，并不能让商品多卖一倍价钱，决定价值量的是社会平均标准。' }
    ],
    relations: { related: ['value', 'labor-productivity', 'simple-complex-labor', 'law-of-value'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s2', label: '第四章 · 价值量及其决定' },
    marginalia: [
      { tag: '采分警示', ref: '2025春辨析', text: '写定义千万别漏掉「社会正常生产条件」「社会平均熟练程度和强度」两大限定语！' }
    ]
  },
  {
    id: 'labor-productivity',
    term: '劳动生产率',
    en: 'Labor Productivity',
    domain: '劳动价值论',
    category: '价值量',
    breadcrumb: '第四章 › 价值量变化规律',
    textbookRef: '教材 P.187',
    oneLiner: '劳动者生产使用价值的效率，通常以单位时间内生产的产品数量或生产单位产品所耗费的劳动时间来衡量。',
    keyPoints: [
      '五大影响因素（25秋材料题原问）：①劳动者的平均熟练程度 ②科学技术的发展水平及其在工艺上应用的程度 ③生产过程的社会结合 ④生产资料的规模和效能 ⑤自然条件',
      '与商品价值量的关系：部门劳动生产率提高 → 单位商品价值量下降（成反比），但同一劳动时间内创造的价值总量不变',
      '个别企业率先提高劳动生产率 → 个别价值低于社会价值 → 获得超额剩余价值'
    ],
    relations: { related: ['socially-necessary-labor-time', 'relative-surplus-value', 'excess-surplus-value'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s2', label: '第四章 · 价值量与劳动生产率' },
    marginalia: [
      { tag: '采分警示', ref: '2025秋材料题(2)', text: '务必分清“部门/社会劳动生产率”（降单位价值、总价值不变）与“个别企业劳动生产率”（降个别价值、总价值增加、获超额利润）。' }
    ]
  },
  {
    id: 'simple-complex-labor',
    term: '简单劳动与复杂劳动',
    en: 'Simple & Complex Labor',
    domain: '劳动价值论',
    category: '价值量',
    breadcrumb: '第四章 › 价值量尺度',
    textbookRef: '教材 P.187–188',
    oneLiner: '简单劳动是不需要经过专门训练就能胜任的一般劳动；复杂劳动是需要经过专门培养训练、具有一定文化知识和技术专长的劳动。商品价值量以简单劳动为尺度计量，少量复杂劳动等于多量简单劳动。',
    keyPoints: [
      '折算比例不是人为拍脑袋定，而是在商品交换的社会过程中自发形成的',
      '意义：解释为何高技能/高研发劳动在同等时间内创造更多价值，为当今重视教育培训、科技创新与按复杂程度合理拉开劳动报酬提供理论依据'
    ],
    relations: { related: ['socially-necessary-labor-time', 'value'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s2', label: '第四章 · 价值量及其决定' },
    marginalia: [
      { tag: '教材精注', ref: '2020秋简答', text: '复杂劳动是“倍加的简单劳动”，这完美回应了“科研人员与普通工人劳动时间相同为何创造价值不同”的疑问。' }
    ]
  },
  {
    id: 'money',
    term: '货币的本质与职能',
    en: 'Essence & Functions of Money',
    domain: '劳动价值论',
    category: '货币理论',
    breadcrumb: '第四章 › 货币本质',
    textbookRef: '教材 P.188–189',
    oneLiner: '货币是在长期交换过程中形成的固定充当一般等价物的商品，本质上体现商品交换者之间的社会关系。',
    keyPoints: [
      '价值形式四阶段：简单偶然 → 总和扩大 → 一般价值形式 → 货币形式',
      '五大职能（口诀“价流贮支世”）：价值尺度（观念货币）、流通手段（现实货币，前二者最基本）、贮藏手段、支付手段、世界货币',
      '名言辨析：“金银天然不是货币，但货币天然是金银”——正确！前者指货币是社会历史产物，后者指金银自然属性最适合作货币材料'
    ],
    confusions: [
      { vs: '“金银天然是货币，货币不天然是金银”', diff: '2024秋辨析陷阱！把马克思原话因果彻底说反了——金银原本只是自然界贵金属，是被人类交换历史选定才成为货币的。' }
    ],
    relations: { related: ['exchange-value', 'general-formula-capital', 'commodity-fetishism'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s3', label: '第四章 · 货币本质与职能' },
    marginalia: [
      { tag: '采分警示', ref: '24秋/23秋/22春/13春', text: '虚拟货币/纸币材料题要紧扣：纸币是金属货币的价值符号，发行量必须以流通中实际需要的金属货币量为限。' }
    ]
  },
  {
    id: 'law-of-value',
    term: '价值规律',
    en: 'Law of Value',
    domain: '劳动价值论',
    category: '基本规律',
    breadcrumb: '第四章 › 价值规律',
    textbookRef: '教材 P.189–191',
    oneLiner: '商品经济的基本经济规律：商品的价值量由生产商品的社会必要劳动时间决定，商品交换以价值量为基础，按照等价交换的原则进行。',
    keyPoints: [
      '表现形式：商品价格围绕价值自发上下波动（自由竞争）→ 围绕生产价格波动（平均利润形成后）→ 围绕垄断价格波动（垄断阶段，但总价值规律未失效）',
      '三大积极作用：①自发调节生产资料和劳动力在社会各部门的分配 ②自发刺激社会生产力发展 ③自发调节社会收入分配',
      '三大消极后果：①社会资源浪费 ②一定程度上阻碍技术进步（垄断技术封锁）③导致收入两极分化'
    ],
    relations: { related: ['socially-necessary-labor-time', 'monopoly-price', 'general-formula-capital'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s4', label: '第四章 · 价值规律' },
    marginalia: [
      { tag: '易混辨析', ref: '14秋曲别针/14春辨析', text: '价格背离价值、垄断价格或偶发“曲别针换别墅”都不意味着价值规律失效；长期来看社会总价格仍等于总价值。' }
    ]
  },
  {
    id: 'private-social-labor',
    term: '私人劳动与社会劳动的矛盾',
    en: 'Contradiction Between Private & Social Labor',
    domain: '劳动价值论',
    category: '商品经济基本矛盾',
    breadcrumb: '第四章 › 私有制商品经济基本矛盾',
    textbookRef: '教材 P.191–193',
    oneLiner: '以私有制为基础的商品经济的基本矛盾：生产资料私有制决定了生产者的劳动是私人劳动，而社会分工又决定了其劳动必须成为社会总劳动的一部分即社会劳动。',
    keyPoints: [
      '为何是基本矛盾：①决定商品经济的本质及发展过程 ②是商品经济其他一切矛盾（使用价值与价值、具体劳动与抽象劳动）的基础 ③决定商品生产者的命运（卖得出去才能转化成功）',
      '历史演化：在资本主义条件下进一步发展为生产社会化与生产资料资本主义私人占有之间的基本矛盾'
    ],
    confusions: [
      { vs: '“劳动二重性的矛盾是私有制商品经济的基本矛盾”', diff: '2024春辨析原题！错误！基本矛盾是“私人劳动与社会劳动的矛盾”，商品二因素和劳动二重性的矛盾归根到底都源于私人劳动与社会劳动的矛盾。' }
    ],
    relations: { related: ['commodity', 'dual-character-labor', 'capitalist-basic-contradiction'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s1', label: '第四章 · 三对矛盾逻辑链' },
    marginalia: [
      { tag: '采分警示', ref: '24春/21秋/18秋/08春', text: '牢记因果链：商品二因素矛盾 ← 劳动二重性矛盾 ← 私人劳动与社会劳动的矛盾（最根本）。' }
    ]
  },
  {
    id: 'commodity-fetishism',
    term: '商品拜物教',
    en: 'Commodity Fetishism',
    domain: '劳动价值论',
    category: '拜物教批判',
    breadcrumb: '第四章 › 私有制商品经济',
    textbookRef: '教材 P.192–193',
    oneLiner: '在私有制商品经济中，人与人之间的社会关系被物与物之间的交换关系所掩盖，人们仿佛觉得商品自身天然具有支配人的神秘魔力，这种颠倒的社会意识现象即商品拜物教。',
    keyPoints: [
      '产生根源：私人劳动与社会劳动的矛盾，使生产者之间的社会联系只能通过商品交换这种“物物关系”间接表现出来',
      '延伸形态：货币拜物教、资本拜物教（将金钱、资本本身神化）'
    ],
    relations: { related: ['private-social-labor', 'money'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s1', label: '第四章 · 商品经济基本矛盾' },
    marginalia: [
      { tag: '教材精注', ref: '2021春简答', text: '打破商品拜物教的钥匙，就是揭示商品价值背后凝结的“人与人的社会劳动关系”。' }
    ]
  },

  // ==================== 6. 资本与剩余价值 (16) ====================
  {
    id: 'labor-power-commodity',
    term: '劳动力商品',
    en: 'Labor Power as a Commodity',
    domain: '资本与剩余价值',
    category: '货币转化为资本',
    breadcrumb: '第四章 › 劳动力成为商品',
    textbookRef: '教材 P.204–206',
    oneLiner: '劳动力是人的劳动能力（体力和脑力总和）。劳动力成为商品是货币转化为资本的前提条件，是解决资本总公式矛盾的根本钥匙。',
    keyPoints: [
      '成为商品的两大基本条件：①劳动者在法律上是自由人，能自由支配出卖劳动力 ②劳动者丧失生产资料和生活资料来源，不得不出卖劳动力为生',
      '劳动力商品的价值（三部分）：①维持劳动者本人生存的生活资料价值 ②维持劳动者家属生存的生活资料价值 ③劳动者接受教育和训练的费用（包含历史和道德因素）',
      '劳动力商品的使用价值（特殊性核心）：它是价值的源泉，在消费（劳动）过程中能创造出大于自身价值的新价值（即剩余价值）'
    ],
    relations: { related: ['general-formula-capital', 'surplus-value', 'capitalist-wages'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s5', label: '第四章 · 劳动力成为商品' },
    marginalia: [
      { tag: '采分警示', ref: '2025秋材料题(1)/08春', text: '千万分清“劳动力”（劳动能力，是商品）与“劳动”（劳动力的使用，不是商品）！' }
    ]
  },
  {
    id: 'general-formula-capital',
    term: '资本总公式的矛盾',
    en: 'Contradiction of the General Formula of Capital',
    domain: '资本与剩余价值',
    category: '剩余价值起源',
    breadcrumb: '第四章 › G—W—G\' 矛盾',
    textbookRef: '教材 P.205–206',
    oneLiner: '资本总公式 G—W—G\'（G\'=G+ΔG）体现的价值增殖，与价值规律要求的等价交换之间的表面矛盾：剩余价值既不能在流通中产生，又不能离开流通而产生。',
    keyPoints: [
      '两难困境：在流通中，等价交换不增殖，不等价交换只是价值转移、社会总价值不变；离开流通，孤立生产者也无法使货币增殖',
      '解决条件：货币所有者必须在流通领域按等价交换买到一种特殊商品——劳动力商品，然后在生产领域消费它，创造出大于自身价值的剩余价值',
      '经典结论：剩余价值的产生既以流通为条件（买劳动力、卖产品），又不在流通中产生（而在生产过程中创造）'
    ],
    relations: { related: ['labor-power-commodity', 'law-of-value', 'surplus-value'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s5', label: '第四章 · 资本总公式矛盾' },
    marginalia: [
      { tag: '采分警示', ref: '24春/23秋/20秋/17秋/15春', text: '政经超高频母题！答“既在流通中又不在流通中产生”时，务必讲清“流通是条件，生产是源泉”。' }
    ]
  },
  {
    id: 'surplus-value',
    term: '剩余价值',
    en: 'Surplus Value / Mehrwert (m)',
    domain: '资本与剩余价值',
    category: '政经核心',
    breadcrumb: '第四章 › 剩余价值论',
    textbookRef: '教材 P.206–215',
    oneLiner: '雇佣工人所创造的、被资本家无偿占有的超过劳动力价值以上的那部分价值，体现着资本家与雇佣工人之间剥削与被剥削的关系。',
    keyPoints: [
      '唯一源泉：雇佣工人的剩余劳动（活劳动），绝非不变资本、机器或人工智能创造',
      '生产剩余价值是资本主义生产方式的绝对规律',
      '两种基本生产方法：绝对剩余价值生产与相对剩余价值生产'
    ],
    relations: {
      children: ['absolute-surplus-value', 'relative-surplus-value', 'excess-surplus-value', 'rate-of-surplus-value'],
      related: ['constant-variable-capital', 'rate-of-profit', 'capital-accumulation']
    },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s6', label: '第四章 · 剩余价值生产' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.208', text: '剩余价值学说是马克思经济理论的基石，直接揭穿了资本主义“自由平等契约”背后的无偿占有秘密。' }
    ]
  },
  {
    id: 'capitalist-production-process',
    term: '资本主义生产过程的二重性',
    en: 'Dual Nature of Capitalist Production',
    domain: '资本与剩余价值',
    category: '生产过程',
    breadcrumb: '第四章 › 价值增殖过程',
    textbookRef: '教材 P.206–208',
    oneLiner: '资本主义生产过程是劳动过程和价值增殖过程的统一；所谓价值增殖过程，就是超过劳动力价值补偿这一定点而延长了的价值形成过程。',
    keyPoints: [
      '工人工作日分为两部分：必要劳动时间（再生产劳动力价值 v）+ 剩余劳动时间（无偿生产剩余价值 m）',
      '如果劳动只持续到补偿劳动力价值那一点就停止，那只是“价值形成过程”；只有延长超过该定点，才是“价值增殖过程”'
    ],
    confusions: [
      { vs: '“劳动过程与价值形成过程的统一”', diff: '2014秋辨析原题！错误/不准确。一般商品生产是劳动过程与价值形成过程的统一；而资本主义生产的本质特征是劳动过程与「价值增殖过程」的统一！' }
    ],
    relations: { related: ['surplus-value', 'dual-character-labor', 'constant-variable-capital'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s6', label: '第四章 · 生产过程二重性' },
    marginalia: [
      { tag: '易混辨析', ref: '2014秋辨析', text: '一词之差定胜负：把“价值形成过程”改成“价值增殖过程”！' }
    ]
  },
  {
    id: 'constant-variable-capital',
    term: '不变资本与可变资本',
    en: 'Constant Capital (c) & Variable Capital (v)',
    domain: '资本与剩余价值',
    category: '资本划分',
    breadcrumb: '第四章 › c 与 v 划分',
    textbookRef: '教材 P.208–209',
    oneLiner: '根据资本在剩余价值生产中所起的不同作用，把资本划分为以生产资料形态存在、只转移自身价值而不增殖的不变资本（c），和用于购买劳动力、能创造出大于自身价值的新价值的可变资本（v）。',
    keyPoints: [
      '划分依据：资本不同部分在剩余价值生产中所起的不同作用（而非实物形态或周转速度）',
      '不变资本（c）：厂房、机器、原材料、AI算力与算法系统 → 具体劳动将其价值转移到新产品，价值量不变',
      '可变资本（v）：用于购买劳动力的资本 → 抽象劳动再生产其价值并创造剩余价值 m',
      '两大意义（必默写）：①进一步揭示了剩余价值的唯一源泉是雇佣工人的剩余劳动 ②为确定资本家对工人的剥削程度提供了科学依据（m\' = m/v）'
    ],
    relations: { related: ['surplus-value', 'dual-character-labor', 'rate-of-surplus-value', 'organic-composition-capital'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s6', label: '第四章 · 不变资本与可变资本' },
    marginalia: [
      { tag: '采分警示', ref: '24秋/24春/21秋/17秋/08春', text: '五大高频母题之一！划分依据和两点意义务必逐字默写。' }
    ]
  },
  {
    id: 'absolute-surplus-value',
    term: '绝对剩余价值',
    en: 'Absolute Surplus Value',
    domain: '资本与剩余价值',
    category: '剩余价值生产',
    breadcrumb: '第四章 › 两种基本方法',
    textbookRef: '教材 P.210',
    oneLiner: '在必要劳动时间不变的条件下，由于延长工作日的长度或提高劳动强度而生产的剩余价值。',
    keyPoints: [
      '手段：绝对延长工作日长度（加班加点）或提高劳动强度（单位时间耗费更多劳动）',
      '地位：是资本主义生产的一般基础，也是相对剩余价值生产的起点',
      '局限：受劳动者生理极限、道德限度和工人阶级反抗斗争制约'
    ],
    relations: { parent: ['surplus-value'], opposite: ['relative-surplus-value'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s6', label: '第四章 · 两种生产方法' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.210', text: '提高劳动强度等同于变相延长工作日，因此也归入绝对剩余价值生产范畴。' }
    ]
  },
  {
    id: 'relative-surplus-value',
    term: '相对剩余价值',
    en: 'Relative Surplus Value',
    domain: '资本与剩余价值',
    category: '剩余价值生产',
    breadcrumb: '第四章 › 两种基本方法',
    textbookRef: '教材 P.210–211',
    oneLiner: '在工作日长度不变的条件下，通过缩短必要劳动时间而相对延长剩余劳动时间所生产的剩余价值。',
    keyPoints: [
      '核心机制：全社会劳动生产率提高 → 消费资料价值下降 → 劳动力价值下降 → 必要劳动时间缩短 → 剩余劳动时间相对延长',
      '实现路径：是各个个别资本家竞相追逐“超额剩余价值”的客观社会结果',
      '当代地位：在科技高度发达的当代资本主义中，相对剩余价值生产已成为最主要方式'
    ],
    confusions: [
      { vs: '超额剩余价值', diff: '2025秋 & 2008春辨析重灾区！单个资本家改进技术的主观动机是追求「超额剩余价值」（个别、暂时、主观）；「相对剩余价值」是全社会普及后产生的「普遍、长期、客观结果」！' }
    ],
    relations: { parent: ['surplus-value'], opposite: ['absolute-surplus-value'], related: ['excess-surplus-value', 'labor-productivity'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s6', label: '第四章 · 相对 vs 超额剩余价值' },
    marginalia: [
      { tag: '采分警示', ref: '2025秋辨析/08春辨析', text: '一句定乾坤：动机是超额剩余价值（个别·主观），后果是相对剩余价值（普遍·客观）。' }
    ]
  },
  {
    id: 'excess-surplus-value',
    term: '超额剩余价值',
    en: 'Extra / Excess Surplus Value',
    domain: '资本与剩余价值',
    category: '剩余价值生产',
    breadcrumb: '第四章 › 技术创新动机',
    textbookRef: '教材 P.211',
    oneLiner: '企业由于率先提高个别劳动生产率，使其商品的个别价值低于社会价值，仍按社会价值出售而多获得的那部分差额剩余价值。',
    keyPoints: [
      '是单个资本家改进技术、改善管理的直接主观动机',
      '具有暂时性：一旦先进技术在全行业普及，社会价值下降，超额剩余价值随之消失，但全社会普遍获得了相对剩余价值'
    ],
    relations: { parent: ['surplus-value'], related: ['relative-surplus-value', 'labor-productivity'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s6', label: '第四章 · 相对 vs 超额剩余价值' },
    marginalia: [
      { tag: '大白话', text: '超额剩余价值像“先发红利”，人人都会之后红利没了，但全社会物价变低让老板付给工人的必要劳动时间变短了（相对剩余价值）。' }
    ]
  },
  {
    id: 'rate-of-surplus-value',
    term: '剩余价值率 (m\')',
    en: 'Rate of Surplus Value (m\' = m / v)',
    domain: '资本与剩余价值',
    category: '核心计算',
    breadcrumb: '第四章 › 剥削程度指标',
    textbookRef: '教材 P.209',
    oneLiner: '剩余价值与可变资本的比率（m\' = m / v = 剩余劳动时间 / 必要劳动时间），准确反映资本家对雇佣工人的剥削程度。',
    keyPoints: [
      '分母只能是可变资本 v，直接暴露剩余价值来源于可变资本（活劳动）',
      '等价形式：m\' = m/v = 剩余劳动/必要劳动 = 剩余劳动时间/必要劳动时间'
    ],
    relations: { parent: ['surplus-value'], opposite: ['rate-of-profit'], related: ['constant-variable-capital'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s7', label: '第四章 · 计算公式' },
    marginalia: [
      { tag: '采分警示', text: '计算题中若给了工作日与必要劳动时间，先算剩余劳动时间，再用 m = v × (剩余时间/必要时间) 秒解！' }
    ]
  },
  {
    id: 'rate-of-profit',
    term: '利润与利润率 (p\')',
    en: 'Profit & Rate of Profit (p\' = m / (c+v))',
    domain: '资本与剩余价值',
    category: '核心计算',
    breadcrumb: '第四章 › 掩盖剥削形式',
    textbookRef: '教材 P.219–221',
    oneLiner: '当剩余价值被看作全部预付资本的产物时，就转化为利润；利润与全部预付资本的比率叫利润率（p\' = m / (c+v)）。利润和剩余价值在量上相等，但在质上不同。',
    keyPoints: [
      '量相同、质不同：数量上 p = m；本质上剩余价值揭示剥削源泉（来自 v），利润把剩余价值伪装成全部预付资本（c+v）的产物，掩盖了剥削',
      '因 c + v > v，故 p\' 恒小于 m\'，从数值上进一步“稀释”和掩盖了真实剥削程度',
      '部门间竞争形成平均利润率，价值转化为生产价格（成本价格 + 平均利润）'
    ],
    relations: { opposite: ['rate-of-surplus-value'], related: ['surplus-value', 'monopoly-price'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s7', label: '第四章 · 计算公式与利润率' },
    marginalia: [
      { tag: '采分警示', ref: '2023春辨析/2024秋计算', text: '“利润和剩余价值量一样，质不同”——正确！分母差一个 c，直接把剥削藏起来了。' }
    ]
  },
  {
    id: 'capital-accumulation',
    term: '资本积累',
    en: 'Capital Accumulation',
    domain: '资本与剩余价值',
    category: '再生产与趋势',
    breadcrumb: '第四章 › 资本积累',
    textbookRef: '教材 P.212–215',
    oneLiner: '把剩余价值转化为资本，即剩余价值的资本化。资本积累是资本主义扩大再生产的源泉，其实质是资本家不断利用无偿占有的剩余价值来扩大资本规模，进一步加强对工人的剥削和统治。',
    keyPoints: [
      '源泉：剩余价值',
      '一般规律（三大后果）：①资本有机构成不断提高 ②形成相对过剩人口（失业）③导致社会财富两极分化（一极是财富积累，一极是贫困积累）',
      '历史趋势：社会化生产与私人占有矛盾不断激化，敲响资本主义私有制的丧钟，必然被社会主义取代'
    ],
    relations: { children: ['organic-composition-capital', 'relative-surplus-population'], related: ['surplus-value', 'two-inevitabilities'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s8', label: '第四章 · 资本积累' },
    marginalia: [
      { tag: '采分警示', ref: '21春/19春/13秋/12秋', text: '问资本积累必答四块：定义（剩余价值资本化）→ 本质 → 一般规律（有机构成、相对过剩人口、两极分化）→ 历史趋势。' }
    ]
  },
  {
    id: 'organic-composition-capital',
    term: '资本有机构成 (c:v)',
    en: 'Organic Composition of Capital',
    domain: '资本与剩余价值',
    category: '资本积累',
    breadcrumb: '第四章 › 有机构成提高',
    textbookRef: '教材 P.213–214',
    oneLiner: '由资本的技术构成决定并反映技术构成变化的资本价值构成，叫做资本的有机构成，通常用不变资本与可变资本的比率 c : v 表示。',
    keyPoints: [
      '三层概念：技术构成（生产资料与劳动力数量比）→ 价值构成（c:v）→ 有机构成（由技术构成决定并反映其变化的 c:v）',
      '趋势：随资本积累与科技进步（含AI与自动化），每个工人推动的生产资料骤增，c 比重上升、v 相对下降，资本有机构成不断提高',
      '直接后果：资本对劳动力需求相对减少，形成相对过剩人口（结构性失业）'
    ],
    relations: { parent: ['capital-accumulation'], related: ['constant-variable-capital', 'relative-surplus-population', 'ai-unmanned-factory'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s8', label: '第四章 · 资本积累与有机构成' },
    marginalia: [
      { tag: '采分警示', ref: '23秋AI题/18春问答', text: 'AI 普及 → 每个工人操作更多算力设备 → c 升 v 相对降 → c:v 提高 → 失业与两极分化加剧！这是近年热点标准链条。' }
    ]
  },
  {
    id: 'relative-surplus-population',
    term: '相对过剩人口',
    en: 'Relative Surplus Population',
    domain: '资本与剩余价值',
    category: '资本积累',
    breadcrumb: '第四章 › 资本主义失业根源',
    textbookRef: '教材 P.214',
    oneLiner: '劳动力供给超过了资本对它的需求而形成的过剩人口（失业大军），是资本积累和资本有机构成提高的必然产物，也是资本主义生产方式存在和发展的必要条件（产业后备军）。',
    keyPoints: [
      '“相对”的含义：不是相对于社会绝对生产能力过剩，而是相对于资本增殖对可变资本的有限需求而言过剩',
      '失业根源：不是人口增长太快（批判马尔萨斯），而是资本主义制度下的资本积累与资本有机构成提高'
    ],
    relations: { parent: ['capital-accumulation'], related: ['organic-composition-capital'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s8', label: '第四章 · 资本积累' },
    marginalia: [
      { tag: '教材精注', ref: '2016春简答', text: '资本主义社会失业的根本原因在于资本积累推动资本有机构成不断提高。' }
    ]
  },
  {
    id: 'capitalist-wages',
    term: '资本主义工资的本质',
    en: 'Essence of Capitalist Wages',
    domain: '资本与剩余价值',
    category: '分配与剥削',
    breadcrumb: '第四章 › 工资的本质',
    textbookRef: '教材 P.218–219',
    oneLiner: '资本主义工资在现象上表现为“劳动的价值或价格”，但在本质上是“劳动力的价值或价格”的转化形式。',
    keyPoints: [
      '掩盖剥削：把只补偿必要劳动的劳动力价值伪装成“全部劳动的报酬”，抹煞了必要劳动与剩余劳动的界限',
      '高工资 ≠ 低剥削：如果劳动生产率大幅提升，即使名义/实际工资上涨，只要剩余价值增长更快，剥削率 m\' 反而可能更高！'
    ],
    relations: { related: ['labor-power-commodity', 'surplus-value', 'rate-of-surplus-value'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s9', label: '第四章 · 工资的本质' },
    marginalia: [
      { tag: '采分警示', ref: '2018秋材料题', text: '问“工人工资越高是否说明剥削越少？”——不是！剥削程度看相对比率 m\' = m/v，而不单看 v 的绝对额。' }
    ]
  },
  {
    id: 'social-total-capital',
    term: '社会总资本再生产',
    en: 'Reproduction of Social Total Capital',
    domain: '资本与剩余价值',
    category: '资本循环',
    breadcrumb: '第四章 › 社会再生产核心问题',
    textbookRef: '教材 P.217–218',
    oneLiner: '社会总资本再生产的核心问题是社会总产品的实现问题，即社会总产品的价值补偿和实物补偿问题，要求两大部类（生产资料与消费资料）之间保持一定比例关系。',
    keyPoints: [
      '两大部类：第Ⅰ部类（生产生产资料）与第Ⅱ部类（生产消费资料）',
      '两个补偿：价值补偿（商品卖得出去收回货币）＋ 实物补偿（买得到所需生产资料和消费资料）',
      '现实意义：说明国民经济必须保持比例协调与供需平衡（关联我国供给侧结构性改革）'
    ],
    relations: { related: ['capitalist-basic-contradiction', 'capital-accumulation'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s10', label: '第四章 · 社会再生产与危机' },
    marginalia: [
      { tag: '教材精注', ref: '2016秋材料题', text: '列宁强调“不仅是价值补偿，而且是实物补偿”，这正是理解供给结构失衡与危机的重要理论钥匙。' }
    ]
  },
  {
    id: 'capitalist-basic-contradiction',
    term: '资本主义基本矛盾与经济危机',
    en: 'Basic Contradiction & Economic Crisis',
    domain: '资本与剩余价值',
    category: '制度危机',
    breadcrumb: '第四章 › 基本矛盾与危机',
    textbookRef: '教材 P.222–224',
    oneLiner: '资本主义基本矛盾是生产社会化和生产资料资本主义私人占有之间的矛盾；经济危机的本质特征是生产相对过剩，其根本原因正是资本主义的基本矛盾。',
    keyPoints: [
      '基本矛盾两大具体表现：①生产无限扩大趋势同劳动人民有支付能力的需求相对缩小之间的矛盾 ②单个企业内部生产的有组织性同整个社会生产的无政府状态之间的矛盾',
      '经济危机本质：生产“相对过剩”（相对于有支付能力的需求而言，并非绝对超过人民实际生活需要）',
      '周期性四阶段：危机（决定性阶段）—萧条—复苏—高涨'
    ],
    confusions: [
      { vs: '“经济危机根源于有效需求不足”', diff: '2008春辨析真题！凯恩斯的“有效需求不足”只看到了表面现象，没有触及根源——经济危机的根本原因是资本主义基本矛盾！' }
    ],
    relations: { related: ['private-social-labor', 'capital-accumulation', 'two-inevitabilities'] },
    chapterRef: { chapterId: 'ch4', sectionId: 'ch4-s10', label: '第四章 · 基本矛盾与经济危机' },
    marginalia: [
      { tag: '采分警示', ref: '18秋/12秋/08春', text: '只要资本主义制度存在，经济危机就只能被延缓或转移，而不可能从根本上消除。' }
    ]
  },

  // ==================== 7. 垄断与当代资本主义 (9) ====================
  {
    id: 'monopoly',
    term: '垄断与垄断竞争',
    en: 'Monopoly & Monopolistic Competition',
    domain: '垄断与当代资本主义',
    category: '垄断资本主义',
    breadcrumb: '第五章 › 从自由竞争到垄断',
    textbookRef: '教材 P.237–241',
    oneLiner: '垄断是指少数资本主义大企业为了获得高额利润，通过相互协议或联合，对一个或几个部门商品的生产、销售和价格进行操纵和控制。垄断是在自由竞争中形成的，但垄断不能消除竞争。',
    keyPoints: [
      '垄断产生三原因：①生产集中发展到相当高程度 ②企业规模巨大形成进入壁垒 ③大企业为避免两败俱伤而达成联合妥协',
      '垄断不能消灭竞争的三原因：①没有消除产生竞争的经济条件（私有制与商品经济）②垄断必须通过竞争来维持 ③社会生产复杂多样，任何垄断组织无法包揽一切',
      '垄断竞争新特点：目的为高额垄断利润；手段含经济与非经济（政治/技术封锁）；范围扩展至全球，更激烈、更复杂、更具破坏性'
    ],
    relations: { children: ['monopoly-price', 'finance-capital', 'state-monopoly-capitalism'], related: ['economic-globalization'] },
    chapterRef: { chapterId: 'ch5', sectionId: 'ch5-s1', label: '第五章 · 垄断资本主义' },
    marginalia: [
      { tag: '采分警示', ref: '2018秋问答/18春材料', text: '垄断是从自由竞争中成长起来的，与竞争并存，使竞争进入更残酷的新阶段。' }
    ]
  },
  {
    id: 'monopoly-price',
    term: '垄断价格与垄断利润',
    en: 'Monopoly Price & Monopoly Profit',
    domain: '垄断与当代资本主义',
    category: '垄断资本主义',
    breadcrumb: '第五章 › 垄断价格与价值规律',
    textbookRef: '教材 P.241–242',
    oneLiner: '垄断价格是垄断组织在销售或购买商品时凭借垄断地位规定的旨在保证高额垄断利润的市场价格（垄断价格 = 成本价格 + 平均利润 + 垄断利润），分垄断高价和垄断低价。',
    keyPoints: [
      '核心辨析：垄断价格的产生「没有否定价值规律」，而是价值规律在垄断阶段作用的新表现形式',
      '三大依据：①垄断价格不能完全脱离商品价值 ②垄断价格没有增加也没有减少社会商品价值总量，全社会商品价格总额依然等于价值总额 ③垄断利润仍来自国内外劳动者创造的价值和剩余价值'
    ],
    confusions: [
      { vs: '“垄断阶段价格围绕生产价格波动 / 违背价值规律”', diff: '2014春/2013秋/2012秋连续三年辨析题！①垄断阶段价格围绕「垄断价格」而非仅「生产价格」波动；②垄断价格并未违背价值规律，社会总价格仍等于总价值！' }
    ],
    relations: { parent: ['monopoly'], related: ['law-of-value', 'rate-of-profit'] },
    chapterRef: { chapterId: 'ch5', sectionId: 'ch5-s1', label: '第五章 · 垄断价格' },
    marginalia: [
      { tag: '易混辨析', ref: '14春/13秋/12秋', text: '价值规律表现形式三阶段：自由竞争（围绕价值）→ 平均利润形成后（围绕生产价格）→ 垄断阶段（围绕垄断价格）。' }
    ]
  },
  {
    id: 'finance-capital',
    term: '金融资本与金融寡头',
    en: 'Finance Capital & Financial Oligarchy',
    domain: '垄断与当代资本主义',
    category: '金融垄断',
    breadcrumb: '第五章 › 金融资本',
    textbookRef: '教材 P.242–243',
    oneLiner: '金融资本是由工业垄断资本和银行垄断资本融合在一起而形成的一种垄断资本；操纵国民经济命脉并在实际上控制国家政权的少数垄断资本家或集团即金融寡头。',
    keyPoints: [
      '融合途径：金融联系、资本参与、人事参与（双向融合，绝非“银行单方面支配工业”）',
      '金融寡头统治方式：经济上主要通过“参与制”（层层控股），政治上主要通过同政府的“个人联合”（旋转门/代理人），还控制教育新闻等社会文化领域'
    ],
    confusions: [
      { vs: '“金融资本是银行支配、工业家使用的资本”', diff: '2023春 & 2015秋辨析原题！错误/不准确（这是希法亭的片面定义）。列宁指出金融资本是工业垄断资本与银行垄断资本「相互融合」的产物，而非银行单方支配工业。' }
    ],
    relations: { parent: ['monopoly'], related: ['state-monopoly-capitalism', 'hollowing-financialization'] },
    chapterRef: { chapterId: 'ch5', sectionId: 'ch5-s2', label: '第五章 · 金融资本与金融寡头' },
    marginalia: [
      { tag: '采分警示', ref: '23春/21秋/15秋/08春', text: '记住两个专有名词：经济统治靠「参与制」，政治控制靠「个人联合」！' }
    ]
  },
  {
    id: 'state-monopoly-capitalism',
    term: '国家垄断资本主义',
    en: 'State Monopoly Capitalism',
    domain: '垄断与当代资本主义',
    category: '垄断发展',
    breadcrumb: '第五章 › 国家垄断',
    textbookRef: '教材 P.243–246',
    oneLiner: '国家政权和私人垄断资本融合在一起的垄断资本主义，是垄断资本主义生产关系在自身范围内的部分质变。',
    keyPoints: [
      '形成原因：科技进步和生产社会化程度提高的产物，是资本主义基本矛盾进一步尖锐化的必然结果',
      '五种主要形式：①国家所有并直接经营企业 ②国家与私人共有/合营 ③国家通过采购、补贴、福利参与再生产 ④宏观调节（财政与货币政策）⑤微观规制（反托拉斯、市场监管等）',
      '实质：本质是资产阶级国家力量同垄断组织力量的结合，更有利于维护资本主义制度，没有改变垄断资本主义性质、没有消除基本矛盾'
    ],
    relations: { parent: ['monopoly'], related: ['finance-capital', 'contemporary-capitalism-changes'] },
    chapterRef: { chapterId: 'ch5', sectionId: 'ch5-s3', label: '第五章 · 国家垄断资本主义' },
    marginalia: [
      { tag: '教材精注', ref: '2019春材料题', text: '美国农业补贴、收购危困企业、挥舞关税大棒、动用行政令制裁科技企业，均是国家垄断资本主义的典型表现。' }
    ]
  },
  {
    id: 'economic-globalization',
    term: '经济全球化',
    en: 'Economic Globalization',
    domain: '垄断与当代资本主义',
    category: '全球扩展',
    breadcrumb: '第五章 › 经济全球化',
    textbookRef: '教材 P.252–256',
    oneLiner: '在生产不断发展、科技加速进步、社会分工和国际分工不断深化条件下，世界各国经济联系日益紧密、相互依存度不断加深的客观历史进程。',
    keyPoints: [
      '三大动因：①科学技术的进步和生产力的发展 ②跨国公司的发展 ③各国经济体制的变革与国际经济组织推动',
      '三大表现：生产全球化、贸易全球化、金融全球化',
      '双重影响：积极（优化全球资源配置、促进各国技术交流与经济增长）；消极（发达国家主导下南北贫富差距拉大、经济主权与金融风险传导、生态与文化冲击）'
    ],
    relations: { related: ['monopoly', 'hollowing-financialization'] },
    chapterRef: { chapterId: 'ch5', sectionId: 'ch5-s4', label: '第五章 · 经济全球化与新变化' },
    marginalia: [
      { tag: '教材精注', ref: '13春/08春', text: '经济全球化是一把“双刃剑”，问题不在于全球化本身，而在于由资本主义资本逻辑主导的不公正国际秩序。' }
    ]
  },
  {
    id: 'contemporary-capitalism-changes',
    term: '当代资本主义新变化及其实质',
    en: 'New Changes in Contemporary Capitalism & Their Essence',
    domain: '垄断与当代资本主义',
    category: '当代特征',
    breadcrumb: '第五章 › 二战后新变化',
    textbookRef: '教材 P.257–269',
    oneLiner: '二战后资本主义在生产资料所有制（法人资本/员工持股）、劳资分配关系、社会阶层结构（白领/中产）、经济调节机制及科技产业上发生诸多新变化，但本质上仍是资本主义制度框架内的自我调节。',
    keyPoints: [
      '实质三句话（必背）：①从根本上是人类社会发展一般规律和资本主义经济规律作用的结果，是生产关系为适应生产力发展的自我调节 ②是在资本主义制度基本框架内的变化，并未改变资本主义生产关系的根本性质 ③没有改变资本主义剥削本质，没有克服资本主义基本矛盾',
      '辨析热点：“员工持股”或高福利并不能把工人变成资本家，决定权仍牢牢掌握在大垄断资本手中'
    ],
    relations: { children: ['hollowing-financialization', 'ai-unmanned-factory'], related: ['state-monopoly-capitalism', 'two-inevitabilities'] },
    chapterRef: { chapterId: 'ch5', sectionId: 'ch5-s4', label: '第五章 · 当代资本主义新变化' },
    marginalia: [
      { tag: '采分警示', ref: '20秋员工持股/13秋克罗斯兰', text: '遇到任何“资本主义已变质/不再剥削”的论调，直接亮出“实质三句话”精准驳斥！' }
    ]
  },
  {
    id: 'hollowing-financialization',
    term: '产业空心化与经济金融化',
    en: 'Industrial Hollowing-Out & Financialization',
    domain: '垄断与当代资本主义',
    category: '23版教材新热点',
    breadcrumb: '第五章 › 大变局下新特征',
    textbookRef: '教材 P.264–269',
    oneLiner: '当代发达资本主义国家因资本逐利本性与产业外迁，大量资本脱离实体制造流向虚拟金融投机，引发制造业萎缩（产业空心化）和金融资本过度膨胀（经济金融化）。',
    keyPoints: [
      '三大成因：①资本逐利本性（金融投机比实体制造来钱更快，“脱实向虚”）②垄断资本全球扩张与产业转移 ③金融自由化与金融创新推动金融泡沫膨胀',
      '严重后果：实体经济衰弱、贫富两极分化加剧、系统性金融危机频发、社会撕裂与政治极化'
    ],
    relations: { parent: ['contemporary-capitalism-changes'], related: ['finance-capital', 'capital-traffic-light'] },
    chapterRef: { chapterId: 'ch5', sectionId: 'ch5-s4', label: '第五章 · 产业空心化与金融化' },
    marginalia: [
      { tag: '采分警示', ref: '2025春材料题', text: '2023版教材新增重点，2025春已考！务必与我国“为资本设置红绿灯、防止脱实向虚”结合记忆。' }
    ]
  },
  {
    id: 'ai-unmanned-factory',
    term: '人工智能 / 无人工厂与剩余价值',
    en: 'AI, Unmanned Factories & Surplus Value',
    domain: '垄断与当代资本主义',
    category: '近年必考热点',
    breadcrumb: '第四章 / 第五章 › 科技与剩余价值',
    textbookRef: '教材 P.194, P.211, P.265',
    oneLiner: '人工智能、机器人与“无人工厂”本质上是更先进的生产资料（不变资本/物化劳动），绝没有改变剩余价值的来源——剩余价值的唯一源泉依然是雇佣工人的剩余劳动（含研发、设计、运维及全产业链活劳动）。',
    keyPoints: [
      '来源不变：AI/机器人只把自身价值转移到产品中，不创造新价值；所谓“无人”只是车间直接操作工减少，背后凝结大量软件算法、硬件制造与运维人员的复杂活劳动',
      '资本有机构成 c:v 大幅提高 → 相对过剩人口（结构性失业）与两极分化加剧',
      '剩余价值率提高：率先使用AI者获超额剩余价值，普及后全社会获相对剩余价值',
      '历史启示：科技进步在资本主义下加剧基本矛盾；在社会主义下应服务人民、实现“劳动报酬提高和劳动生产率提高同步”'
    ],
    relations: { related: ['constant-variable-capital', 'surplus-value', 'organic-composition-capital', 'consciousness'] },
    chapterRef: { chapterId: 'ch5', sectionId: 'ch5-s4', label: '第五章 · AI热点专题' },
    marginalia: [
      { tag: '采分警示', ref: '25秋/23秋/23春/19春/15秋', text: '近三年几乎年年必考的超级热点！切忌写出“AI/机器也能创造价值”这一原则性错误！' }
    ]
  },
  {
    id: 'capital-traffic-light',
    term: '为资本设置“红绿灯”',
    en: 'Setting "Traffic Lights" for Capital',
    domain: '垄断与当代资本主义',
    category: '中国实践启示',
    breadcrumb: '第五章 › 社会主义市场经济规范资本',
    textbookRef: '教材 P.266–269（延伸实践）',
    oneLiner: '在社会主义市场经济条件下，既依法保护和支持资本作为重要生产要素的积极作用（开绿灯），又依法加强监管、防止资本无序扩张与“脱实向虚”（亮红灯）。',
    keyPoints: [
      '“绿灯”：发挥资本集聚要素、推动科技创新、促进实体经济发展和就业的积极效能',
      '“红灯”：反垄断、防野蛮生长、防经济金融化与系统性风险，引导资本服务实体经济与共同富裕'
    ],
    relations: { related: ['hollowing-financialization', 'contemporary-capitalism-changes'] },
    chapterRef: { chapterId: 'ch5', sectionId: 'ch5-s4', label: '第五章 · 为资本设红绿灯' },
    marginalia: [
      { tag: '教材精注', ref: '2025春材料题', text: '绝佳的政经材料题“第四步升华”语料！展现社会主义驾驭资本而非被资本驾驭的制度优势。' }
    ]
  },

  // ==================== 8. 科学社会主义与共产主义 (5) ====================
  {
    id: 'two-foundations',
    term: '科学社会主义两大理论基石',
    en: 'Two Theoretical Cornerstones of Scientific Socialism',
    domain: '科学社会主义',
    category: '科社基石',
    breadcrumb: '第六章 › 从空想到科学',
    textbookRef: '教材 P.281',
    oneLiner: '唯物史观和剩余价值学说是马克思一生最伟大的两大发现，正是这两大理论基石使社会主义从空想变为科学。',
    keyPoints: [
      '唯物史观：揭示了人类社会发展的一般规律与人民群众的历史主体地位',
      '剩余价值学说：揭示了资本主义生产方式的特殊运动规律与无产阶级受剥削的秘密'
    ],
    relations: { related: ['marxism', 'utopian-socialism', 'surplus-value', 'social-basic-contradictions'] },
    chapterRef: { chapterId: 'ch67', sectionId: 'ch67-s1', label: '第六、七章 · 科社速览' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.281', text: '恩格斯在《在马克思墓前的讲话》中高度赞誉这两大发现。' }
    ]
  },
  {
    id: 'two-inevitabilities',
    term: '“两个必然”与“两个决不会”',
    en: '"Two Inevitabilities" & "Two Nevers"',
    domain: '科学社会主义',
    category: '历史趋势',
    breadcrumb: '第五章 / 第七章 › 必然性与长期性',
    textbookRef: '教材 P.273–277, P.337–342',
    oneLiner: '“两个必然”（资产阶级灭亡和无产阶级胜利同样不可避免）揭示资本主义灭亡的客观必然性；“两个决不会”（生产力未充分发挥前社会形态决不灭亡、物质条件未成熟前新生产关系决不出现）揭示这种必然性实现的时间与条件，二者辩证统一。',
    keyPoints: [
      '“两个必然”讲根本趋势、客观必然性（《共产党宣言》）',
      '“两个决不会”讲现实条件、历史长期性（《〈政治经济学批判〉序言》）',
      '辩证统一：不可偏废！只讲“两个必然”易犯急躁冒进；只讲“两个决不会”易丧失信念'
    ],
    confusions: [
      { vs: '“两个必然比两个决不会更重要”', diff: '2012秋辨析原题！错误。二者有着内在联系，是客观必然性与实现历史条件的辩证统一，不能割裂并简单比较谁更重要。' }
    ],
    relations: { related: ['capitalist-basic-contradiction', 'socialism-long-term', 'communist-manifesto'] },
    chapterRef: { chapterId: 'ch5', sectionId: 'ch5-s5', label: '第五章 · 历史地位与趋势' },
    marginalia: [
      { tag: '采分警示', ref: '21春/12秋/08春', text: '材料题升华神器！既解释资本主义为何还能存续自我调节，又坚定社会主义必然胜利的历史自信。' }
    ]
  },
  {
    id: 'socialism-long-term',
    term: '经济文化相对落后国家建设社会主义的长期性',
    en: 'Long-Term Nature of Building Socialism in Underdeveloped Countries',
    domain: '科学社会主义',
    category: '实践探索',
    breadcrumb: '第六章 › 社会主义实践探索',
    textbookRef: '教材 P.308–310',
    oneLiner: '社会主义首先在经济文化相对落后国家取得胜利符合历史辩证法，但因其生产力基础薄弱、外部环境复杂，建设和完善社会主义必然是一个长期而艰巨的历史过程。',
    keyPoints: [
      '四大原因：①生产力发展状况的制约（需经历漫长现代化进程）②经济基础和上层建筑发展状况的制约 ③国际环境的严峻挑战（长期与发达资本主义共存竞争）④马克思主义执政党对社会主义发展道路和建设规律的认识需要一个长期探索过程'
    ],
    relations: { related: ['two-inevitabilities', 'social-formations'] },
    chapterRef: { chapterId: 'ch67', sectionId: 'ch67-s1', label: '第六、七章 · 科社速览' },
    marginalia: [
      { tag: '教材精注', ref: '2008春论述/21春材料', text: '认清长期性，才能深刻理解我国处于并将长期处于社会主义初级阶段的国情判断。' }
    ]
  },
  {
    id: 'communism-features',
    term: '共产主义社会基本特征',
    en: 'Basic Features of Communist Society',
    domain: '科学社会主义',
    category: '崇高理想',
    breadcrumb: '第七章 › 展望未来社会',
    textbookRef: '教材 P.328–336',
    oneLiner: '共产主义社会是人类最美好的社会形态，具有物质财富极大丰富与按需分配、社会关系高度和谐与精神境界极大提高、实现每个人自由而全面发展三大基本特征。',
    keyPoints: [
      '①物质财富极大丰富，消费资料“各尽所能、按需分配”',
      '②社会关系高度和谐，人们精神境界极大提高（阶级、国家、三大差别消亡）',
      '③实现每个人自由而全面的发展，人类从必然王国向自由王国飞跃'
    ],
    relations: { children: ['free-comprehensive-development'], related: ['necessity-freedom'] },
    chapterRef: { chapterId: 'ch67', sectionId: 'ch67-s1', label: '第六、七章 · 共产主义速览' },
    marginalia: [
      { tag: '教材精注', ref: '教材 P.324', text: '马克思预见未来社会只揭示一般方向，绝不搞繁琐的细节蓝图设计。' }
    ]
  },
  {
    id: 'free-comprehensive-development',
    term: '每个人自由而全面的发展',
    en: 'Free and Comprehensive Development of Every Individual',
    domain: '科学社会主义',
    category: '价值归宿',
    breadcrumb: '导论 / 第七章 › 最高价值目标',
    textbookRef: '教材 P.333–336',
    oneLiner: '马克思主义的最高价值追求和共产主义社会的根本特征：人彻底摆脱自然奴役、社会压迫和旧式分工束缚，实现体力和智力、个性和才能的充分自由发展。',
    keyPoints: [
      '劳动不再仅仅是谋生手段，而成为生活的第一需要',
      '自由发展以高度发达的社会生产力和全体人的共同解放为前提'
    ],
    relations: { parent: ['communism-features'], related: ['marxism', 'necessity-freedom', 'communist-manifesto'] },
    chapterRef: { chapterId: 'ch67', sectionId: 'ch67-s1', label: '第六、七章 · 共产主义速览' },
    marginalia: [
      { tag: '原典', text: '材料题谈“AI时代青年成长”或“共同富裕”的终极收尾金句：始终指向“促进人的自由而全面发展”。' }
    ]
  }
];
