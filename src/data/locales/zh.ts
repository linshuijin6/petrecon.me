export const zhCopy = {
  profile: {
    role: '生物医学工程博士研究生',
    institution: '西安交通大学',
    lab: 'IMED Research Institute / LADDER Lab',
  },
  nav: {
    research: '研究',
    systems: '科研系统',
    infrastructure: '计算平台',
    publications: '科研成果',
  },
  footer: {
    nameDisplay: '林水锦 · Shuijin Lin',
  },
  evidenceRail: [
    { label: '第一作者论文', meta: '2026 · 第一作者 · 开源代码' },
    { label: '评测方案', meta: '样本外验证协议 (OOF)' },
    { label: '开源科研项目', meta: '无配对自监督重构' },
    { label: '计算平台', meta: '科研集群调度编排' },
  ],
  evidence: [
    { label: '第一作者期刊论文' },
    { label: '严格可复现评估' },
    { label: '生产级 Agent / Skill 规范' },
    { label: '科研集群调度编排' },
  ],
  researchProjects: {
    'mri-to-pet': {
      title: 'MRI → PET 多模态生成',
      eyebrow: '核心博士课题',
      summary: '结合表征对齐、临床信息与生物标志物条件控制的多模态 MRI 到 PET 合成，采用严格交叉验证与 OOF 综合评测。',
      bullets: [
        '在统一多模态框架中对 MRI、PET 与临床/生物标志物信息进行联合建模。',
        '探索 CLIP 范式表征对齐、基座模型微调与参数高效自适应（PEFT）。',
        '采用严格固定五折交叉验证，贯穿折级训练、推理、评估与 OOF 预测聚合。',
        '开展完整、置乱与零输入对照消融实验，配合阶段性科研质量核查。'
      ],
      currentLabel: '当前课题',
      currentSub: '多模态影像合成',
      coreLabel: '核心方法',
      coreVal: '多模态表征对齐',
      coreSub: 'CLIP 范式 · PEFT 适配',
      evalLabel: '严谨评测',
      evalSub: '严格患者级划分',
      exploreLink: '查看项目详情与实验协议 →',
    },
    'duss-pet': {
      title: 'DuSS-PET',
      eyebrow: '第一作者论文 · 开源代码',
      summary: '基于伪双域一致性的无配对自监督低剂量 PET 图像重构，提供完整开源实现。',
      bullets: [
        '作为第一作者主导科学问题提出、算法方法设计、实验验证与论文撰写。',
        '基于 PyTorch 完成训练、推理与定量评测全流程工程化实现。',
        '复现多种主流对比方法，并在统一的数据集与评测协议下完成对齐验证。',
        '公开发布科研代码仓库，供同行查验并促进可复现研究。'
      ],
      exploreLink: '查看项目详情 →',
    }
  },
  skills: {
    'repository-reconnaissance': {
      tierName: '仓库探查',
      layer: '上下文遍历与不变量挖掘',
      summary: '在代码修改前执行基于证据的代码库探查，对科研断言保持显式置信度状态。',
      problem: '复杂的医学影像与科研代码库需要充分的端到端全局探查，且必须严格防止“探查过程不知不觉变成代码修改”。',
      workflow: ['科研任务 / 科学问题', '端到端代码库追踪', '证据 + 科研不变量', 'CONFIRMED / INFERRED / UNRESOLVED', '探查报告'],
      principles: ['严禁修改代码', '论据先于结论', '挖掘科研不变量', '以当前代码库真实状态为准'],
      proof: 'replicaLT 生产级 Skill'
    },
    're-handoff': {
      tierName: '真值核验',
      layer: '代码库实现真值检查点',
      summary: '位于探查与实现之间的代码库真值核验门，具备报告漂移检测机制。',
      problem: '探查报告只是导航参考，并非真值依据。在正式编写代码前，必须对照实际代码库核验所有关键断言。',
      workflow: ['探查报告', '定向代码库核验', '漂移 / 歧义阻断门', '实施方案', '编码实现', '验证'],
      principles: ['代码库作为实现真值', '严格保护实验基准', '最小化修改原则', '科学逻辑正确性', '全流程可追溯'],
      proof: 'replicaLT 生产级 Skill'
    },
    'research-dev': {
      tierName: '研发执行',
      layer: '局部受控代码修改',
      summary: '主力科研软件研发智能体，具备明确科研安全护栏与受限工具权限。',
      problem: '科研代码修改需要保持迭代效率，但严禁盲目大范围重构、危险终端命令以及实验协议的隐性漂移。',
      workflow: ['理解现有代码/配置', '制定方案', '实施最小化修改', '定向证伪自检', '汇报'],
      principles: ['保护科研对照基准', '终端默认只读权限', '拦截危险破坏性指令', '禁止无关工程重构', '代码实现 ≠ 科学结论'],
      proof: 'Kiro 智能体规范'
    },
    'cluster-task-orchestrator': {
      tierName: '集群调度',
      layer: '多节点硬件路由与任务编排',
      summary: '支持显存感知路由、资源预留衔接、PID 身份校验与完成状态检查的 GPU 多节点调度。',
      problem: '共享科研 GPU 需要安全的任务分发、透明的任务归属追踪与可复现的调度机制，无需在训练代码中硬编码集群拓扑。',
      workflow: ['看板 / 状态', 'GPU 准入 + 显存路由', '预留验证', '衔接分发', 'Worker / 任务', 'PID + 状态 + 质检'],
      principles: ['48GB 训练 / 24GB 推理分流', '严格独占性互斥校验', '操作者授权启动任务', 'PID 身份验证绑定', '严禁变动科学实验协议'],
      proof: '生产级 Skill · GPU 调度编排'
    }
  },
  workflow: [
    {
      role: '上下文遍历',
      phase: '仓库探查',
      note: '全局代码库遍历与科研不变量挖掘',
      output: '基于证据的代码库探查报告',
      detailTitle: '在修改代码前进行充分的全局探查',
      detail: 'Gemini 利用长上下文优势进行跨文件依赖追踪、实验历史梳理与代码库探查，不直接决定代码修改方案。',
      artifact: '代码库探查报告',
      signals: ['代码库拓扑', '执行与数据流', '科研不变量', 'CONFIRMED / INFERRED / UNRESOLVED']
    },
    {
      role: '实现真值核查',
      phase: '真值核验',
      note: '对照代码库实现真值核验关键断言',
      output: '已核验方案与漂移报告',
      detailTitle: '将探查报告视作导航参考，而非权威依据',
      detail: '探查报告中的关键断言必须对照实际代码库逐一核验。代码库是代码与配置的实现真值；在修改代码前，所有分歧与认知漂移必须暴露并解决。',
      artifact: '已核验实施方案',
      signals: ['定向代码库核验', '报告漂移检测', '保护实验基准', '遇未决科学歧义立即阻断']
    },
    {
      role: '受控范围实现',
      phase: '受控实现',
      note: '在核验边界内执行代码修改',
      output: '最小化代码实现',
      detailTitle: '基于核验后的代码库状态编写代码',
      detail: '在科研任务、不变量及影响路径核验完成后由 Codex 执行跨文件实现，严格控制代码范围，防止引入无关重构。',
      artifact: '代码补丁 / 实现',
      signals: ['跨文件代码变更', '沿用已有工程规范', '最小修改范围', '严禁无关重构']
    },
    {
      role: '高精调优修正',
      phase: '精细修正',
      note: '局部精细调试与语义边界修正',
      output: '定向微调修正',
      detailTitle: '在需要高精度的边界场景中精细推理',
      detail: '在主力实现完成后，使用 Claude 针对边界用例、细微语义及局部逻辑进行针对性调试与修整，而非推翻整个架构。',
      artifact: '局部修正结果',
      signals: ['缺陷定位', '局部语义校验', '微量纠错提交', '需求级对齐调优']
    },
    {
      role: '人工复核与审计',
      phase: '人工审查',
      note: '阶段性审查、单元测试、检查点与 Git 全流程溯源',
      output: '可审计检查点状态',
      detailTitle: '保证科研实现决策具备完全的人工可审计性',
      detail: 'AI 生成的代码不会仅因能够运行就被认定为正确。在正式实验启动前，代码变动、数据划分和模型检查点均需经过分阶段人工核验，由 Git 保持完整的版本可溯源性。',
      artifact: '已审阅且可溯源的检查点',
      signals: ['人在回路审查 (Human-in-the-loop)', '定向测试验证', 'Git 全程可溯源', '代码实现 ≠ 科学结论']
    }
  ],
  home: {
    hero: {
      eyebrow: '林水锦 · Shuijin Lin',
      titlePart1: '生物医学 AI',
      titleAccent: '× 科研工程',
      lede: '生物医学工程博士研究生，专注于 PET/MRI 多模态学习与 AI 辅助科研工程——贯穿科学实验、多智能体工作流与科研计算平台。',
      meta: '西安交通大学 · IMED Research Institute / LADDER Lab',
      exploreBtn: '浏览研究方向',
      systemBtn: '科研系统',
    },
    flagship: {
      eyebrow: '核心博士课题',
      status: '在研推进中',
      lead: '从科学问题到可复现实验——将多模态生成与低剂量重构构建为可验证、可测试的科研系统，而非履历上的静态条目。',
    },
    protocol: {
      eyebrow: '科学严谨性',
      title: '评测与质控框架',
      lead: '生成表征不基于随机置乱进行评估。在数据、权重与折叠设置中落实科研规范。',
      badge1: '5-Fold CV',
      text1: '在所有训练折与测试折之间严格实行病患级划分。',
      badge2: 'OOF 聚合',
      text2: '汇总跨所有测试折的样本外预测（Out-of-fold）结果，真实反映泛化能力。',
      badge3: '受控消融实验',
      text3: '采用完整、置乱与零输入对照测试进行因果检验。',
      link: '查看完整科研方法与规范 →',
    },
    sections: {
      workflow: {
        eyebrow: '科研控制流',
        title: '分阶段科研软件研发流程',
        intro: '通过显式真值核验门严格隔离仓库探查、代码实现与人工审查——在修改代码前，对照代码库实现真值核实关键断言。',
      },
      stack: {
        eyebrow: '科研工程技术栈',
        title: '面向科研软件研发的工程化组件',
        intro: '涵盖上下文探查、真值核验、受控代码修改与多节点硬件调度的四个专业化模块。',
      },
      infra: {
        eyebrow: '计算平台',
        title: '多节点 GPU 调度与编排',
        intro: '面向科研计算任务的多节点 GPU 调度体系，支持显存感知路由、资源预留衔接、负载状态追踪、节点筛选与 GPU 级检查。',
      },
      output: {
        eyebrow: '代表性科研成果',
        title: '同行评审论文与合作预印本',
        intro: '上述计算平台与研发工作流旨在支撑可验证的严谨科研；代表性成果结论可追溯至正式发表的学术论文与可查验的开源代码。',
      },
    },
    outputs: {
      duss: {
        badgeType: '第一作者论文',
        badgeVenue: 'IEEE TRPMS · 2026',
        badgeStatus: '开源代码',
        title: 'DuSS-PET: Self-Supervised Low-Dose PET Reconstruction Using Pseudo-Dual-Domain Consistency Without Paired Data',
        authors: '<strong>Shuijin Lin</strong>; Yuzhu He; Yongbo Wang; Jianhua Ma; Fan Wan.',
        venueCitation: '<em>IEEE Transactions on Radiation and Plasma Medical Sciences</em>, Early Access, 2026 · DOI: 10.1109/TRPMS.2026.3696317',
        summary: '在无配对训练数据条件下，利用伪双域一致性实现自监督低剂量 PET 图像重构，经临床数据验证，并公开发布基于 PyTorch 的开源实现。',
        linkDoi: '论文 / DOI ↗',
        linkCode: '开源代码 ↗',
        linkOverview: '项目技术详情 →',
      },
      direct: {
        badgeType: '合作预印本',
        badgeVenue: 'arXiv:2604.11176 [cs.CV] · 2026',
        title: 'Precision Synthesis of Multi-Tracer PET via VLM-Modulated Rectified Flow for Stratifying Mild Cognitive Impairment',
        authors: 'Tuo Liu; <strong>Shuijin Lin</strong>; Shaozhen Yan; Haifeng Wang; Jie Lu; Jianhua Ma; Chunfeng Lian.',
        summary: '采用视觉语言模型（VLM）调控的 Rectified Flow 算法，用于轻度认知障碍分层中的可控多示踪剂跨模态 PET 影像合成。',
        linkArxiv: 'arXiv ↗',
        linkCode: '项目代码 ↗',
      },
      exploreAll: '查看全部论文与预印本 →',
    },
    closing: {
      kicker: '科研交流与代码',
      tagline: '开放代码、可检查的工作流与可复现的研究实践。',
      emailBtn: '邮件联系',
      githubBtn: 'GitHub 主页 ↗',
    }
  },
  infra: {
    statusBadge: '集群状态 · 5s 刷新',
    bannerNote: '支持显存感知路由、资源预留衔接与负载状态追踪。',
    refreshBtn: '刷新',
    lastRefreshLabel: '最近刷新',
    kpiGpuScale: 'GPU 规模',
    kpiCardsUnit: '张 GPU',
    kpiNodeSpec: '2 个节点 · 24 / 48 GB 规格',
    kpiTotalVram: '总显存使用率',
    kpiGpuStatus: 'GPU 状态',
    kpiBusyText: 'busy',
    kpiManagedText: 'managed',
    kpiReadyText: 'ready',
    kpiAggregateState: '集群聚合状态',
    kpiSchedulableNow: '当前可调度',
    kpiSchedulableUnit: '张 GPU',
    kpiEligibilityRecomputed: '刷新时动态重算调度资格',
    filterAllNodes: '全部节点',
    autoRefreshIn: '秒后自动刷新',
    avgUtilization: '平均负载',
    utilization: '使用率',
    ownerSchedulable: '可调度',
    ownerProtected: '受保护高负载',
    ownerManaged: '托管任务',
    ownerLight: '低负载运行',
    selectedGpu: '当前选中 GPU',
    interpretationLabel: '调度判定解释',
    notSchedulable: '不可调度',
    potentiallySchedulable: '具备调度可行性',
    noActiveProcess: '无活跃计算进程',
    noActiveProcessCard: '当前卡上无活跃计算进程。',
    demonstrationNote: '公开展示采用匿名示例节点。',
    exploreLink: '查看完整计算平台介绍 →',
    explain: {
      ready: '当前无活跃计算任务，处于立即可调度状态。',
      busy: '显存使用率高且可用余量低：系统对该卡施加调度保护，禁止分配新任务。',
      managed: '活跃托管任务运行中。系统保持任务可观测性，但不将其视为可用空闲算力。',
      light: '仅存在轻量计算负载。系统将根据任务类型、剩余显存及预留检查判定是否允许调度。',
      moderate: '存在中等计算负载。调度器可见该卡，但仍需进一步核验调度准入条件。',
    }
  },
  workflowComponent: {
    upstreamKicker: '上游起点',
    upstreamTitle: '科研需求与代码库上下文',
    upstreamSub: '科研实验需求 + 实际代码库实现真值',
    guideTag: '控制流管线',
    artifactKicker: '产物',
    badges: {
      gate: '核验检查点',
      human: '人工审查',
      model: '受控委托'
    },
    footnote: [
      'Copilot → 编辑器内辅助',
      'Kiro CLI → 边界可控的命令行智能体',
      'MCP → 上下文与实现真值接入',
      '人工审查 → 阶段检查点与 Git 审计'
    ]
  },
  stackComponent: {
    trackTitle: '科研工程技术栈',
    trackBadge: '4 个分工层级',
    specDoc: '规格文档 ↗',
    sectionRole: '组件职责与解决问题',
    sectionGuardrails: '运行不变量与安全护栏',
    sectionFlow: '运行机制与流程预览',
    footerLink: '深入查看组件架构、契约与运行约束 →',
  },
  researchPage: {
    indexTitle: '科研方向 · 林水锦',
    heroEyebrow: '科研课题',
    heroTitle: '生物医学 AI 研究课题',
    heroSummary: '将科学问题转化为模型、对照实验、评测协议与可复现代码。',
    selectedTitle: '代表性课题',
    selectedIntro: '最能体现科研过程与严谨工程实践的当前课题与已发表成果。',
    detail: {
      workTitle: '主要研究内容',
      sideEyebrow: '科研标准',
      sideTitle: '科学严谨性先于自动化',
      sideSummary: '训练、推理、OOF 预测聚合与统计分析均分阶段严格核验，杜绝黑盒化运行。',
    }
  },
  publications: {
    pageTitle: '科研成果与开源项目 · 林水锦',
    heroEyebrow: '科研成果',
    heroTitle: '论文、预印本与开源实现',
    heroSummary: '代表性同行评审论文、合作预印本及其可查验代码实现。',
    labels: {
      authors: '作者',
      journal: '期刊',
      preprint: '预印本',
      keywords: '关键词',
      paperDoi: '论文 / DOI ↗',
      openSourceCode: '开源代码 ↗',
      projectOverview: '项目技术详情 →',
      arxiv: 'arXiv ↗',
      arxivDoi: 'arXiv DOI ↗',
      projectCode: '项目代码 ↗',
    },
    items: {
      'duss-pet': {
        eyebrow: '第一作者论文 · IEEE Early Access · 开源代码',
      },
      'direct-plus': {
        eyebrow: '合作论文 · arXiv 预印本 · 多示踪剂 PET 合成',
      }
    }
  },
  agentsPage: {
    indexTitle: '科研系统与工程组件 · 林水锦',
    heroEyebrow: '科研工程系统',
    heroTitle: '科研智能体与工程组件',
    heroSummary: '围绕医学影像科研软件约束、大模型能力边界与科学实证要求构建的可复用角色定义与工程化工作流。',
    workflowSectionTitle: '多模型协同研发工作流',
    workflowSectionIntro: '将大范围上下文探查与代码修改严格解耦，通过结构化交接门禁实现端到端闭环。',
    skillsSectionTitle: '可复用工程化组件',
    skillsSectionIntro: '组件架构与设计原则完全公开；私有 Prompt 与未公开研究细节严格保密。',
    detail: {
      interactiveEyebrow: '交互式架构演示',
      interactiveTitle: '组件运行机制与决策逻辑',
      interactiveIntro: '点击或切换下方控件，查看组件的决策逻辑与安全护栏。演示仅展示公开契约与调度流转，不包含私有 Prompt、集群私密凭证或未公开实验细节。',
      problemEyebrow: '组件背景',
      problemTitle: '解决的科研工程痛点',
      contractEyebrow: '运行契约',
      contractTitle: '执行过程中的不变量与护栏',
      workflowEyebrow: '流程契约',
      workflowTitle: '组件在端到端流程中的分工',
      disclosureTitle: '公开披露边界',
      disclosureSummary: '本主页仅展示系统架构、角色边界、安全护栏与脱敏演示。严禁包含私密凭据、集群内部主机与网络标识、私有 Prompt、实时任务状态及未公开科研细节。',
    }
  },
  infraPage: {
    pageTitle: '计算平台 · 林水锦',
    heroEyebrow: '计算平台',
    heroTitle: '多节点 GPU 调度与编排',
    heroSummary: '面向科研计算任务的多节点 GPU 调度体系，支持显存感知路由、资源预留衔接、负载状态追踪、节点筛选与 GPU 级检查。',
    previewTitle: '公开展示视图',
    previewIntro: '基于展示配置呈现多节点硬件路由与任务编排体系，支持显存感知路由、任务状态追踪与 5 秒动态刷新机制。',
    capabilitiesEyebrow: '核心能力',
    capabilitiesTitle: '运行状态全景透视',
    capabilitiesList: [
      '节点与 GPU 实时状态探查',
      '可调度显存聚合评估',
      '训练任务与 PID 层级追踪',
      '显存感知路由与调度辅助',
      '面向科研私有计算环境的自动化调度',
      '状态追踪与 GPU 级检查',
    ],
    safetyEyebrow: '安全边界',
    safetyTitle: '架构公开，设施隔离',
    safetySummary: '公开展示采用匿名示例节点；不暴露私有集群的主机名、IP 地址、SSH 配置、认证凭证、内部文件路径与未公开数据存储位置。',
  }
};
