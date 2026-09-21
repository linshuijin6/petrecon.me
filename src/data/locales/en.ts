export const enCopy = {
  profile: {
    role: 'Ph.D. Student in Biomedical Engineering',
    institution: "Xi'an Jiaotong University",
    lab: 'IMED Institute / LADDER Lab',
  },
  nav: {
    research: 'Research',
    systems: 'Agents & Skills',
    infrastructure: 'Infrastructure',
    publications: 'Publications',
  },
  footer: {
    nameDisplay: 'Shuijin Lin · 林水锦',
  },
  evidenceRail: [
    { label: 'First-Author Journal', meta: '2026 · First Author · Open Source' },
    { label: 'Evaluation Protocol', meta: 'Out-of-fold validation protocol' },
    { label: 'Open Research', meta: 'Unpaired self-supervised' },
    { label: 'Compute Layer', meta: 'Research cluster orchestration' },
  ],
  evidence: [
    { label: 'First-author journal paper' },
    { label: 'Reproducible evaluation' },
    { label: 'Production Agent / Skill specs' },
    { label: 'Research cluster orchestration' },
  ],
  researchProjects: {
    'mri-to-pet': {
      title: 'MRI → PET Multimodal Generation',
      eyebrow: 'Current Ph.D. Research',
      summary: 'Multimodal MRI-to-PET synthesis with representation alignment, clinical/biomarker conditioning, rigorous cross-validation and OOF evaluation.',
      bullets: [
        'Modeling MRI, PET and clinical / biomarker information in a unified multimodal framework.',
        'Exploring CLIP-style representation alignment, foundation-model fine-tuning and parameter-efficient adaptation.',
        'Using fixed 5-fold cross-validation with fold-level training, inference, evaluation and OOF aggregation.',
        'Running controlled ablations such as Full, Shuffle and Zero-input settings with stage-wise scientific QC.'
      ],
      currentLabel: 'Current Research',
      currentSub: 'Multimodal synthesis',
      coreLabel: 'Core Method',
      coreVal: 'Representation Alignment',
      coreSub: 'CLIP-style · PEFT adaptation',
      evalLabel: 'Evaluation Rigor',
      evalSub: 'Patient-level split',
      exploreLink: 'Explore project specifications & protocol →',
    },
    'duss-pet': {
      title: 'DuSS-PET',
      eyebrow: 'First-author Publication · Open Source',
      summary: 'Self-supervised low-dose PET reconstruction using pseudo-dual-domain consistency without paired data, with a public implementation.',
      bullets: [
        'Led research question formulation, method development, experiments and manuscript preparation as first author.',
        'Implemented training, inference and quantitative evaluation in PyTorch.',
        'Reproduced multiple comparison methods and adapted them to a consistent data and evaluation protocol.',
        'Released the research code publicly for external inspection and further reproducibility.'
      ],
      exploreLink: 'Explore project →',
    }
  },
  skills: {
    'repository-reconnaissance': {
      tierName: 'Context Recon',
      layer: 'Context Traversal & Invariants',
      summary: 'Evidence-grounded repository reconnaissance before implementation, with explicit confidence states for scientific claims.',
      problem: 'Complex biomedical repositories require broad end-to-end tracing without letting exploration silently become implementation.',
      workflow: ['Task / scientific question', 'End-to-end repository trace', 'Evidence + scientific invariants', 'CONFIRMED / INFERRED / UNRESOLVED', 'Recon report'],
      principles: ['No code modification', 'Evidence before claims', 'Scientific invariant discovery', 'Current repository state first'],
      proof: 'Production Skill in replicaLT'
    },
    're-handoff': {
      tierName: 'Verification Gate',
      layer: 'Ground Truth Checkpoint',
      summary: 'Repository-grounded verification gate between reconnaissance and implementation, including report-drift detection.',
      problem: 'A reconnaissance report is navigation evidence, not ground truth. Critical claims must be verified against the current repository before implementation.',
      workflow: ['Recon report', 'Targeted repository verification', 'Drift / discrepancy gate', 'Implementation plan', 'Implement', 'Validate'],
      principles: ['Repository as ground truth', 'Baseline preservation', 'Minimal modification', 'Scientific correctness', 'Traceability'],
      proof: 'Production Skill in replicaLT'
    },
    'research-dev': {
      tierName: 'Execution Agent',
      layer: 'Scoped Code Modification',
      summary: 'Primary research-software implementation agent with explicit scientific guardrails and constrained tool permissions.',
      problem: 'Research code needs implementation velocity without allowing generic refactors, dangerous shell actions, or experiment-definition drift.',
      workflow: ['Understand current code/config', 'Plan', 'Implement minimal change', 'Minimal falsification checks', 'Report'],
      principles: ['Scientific baselines protected', 'Read-only shell by default', 'Dangerous commands denied', 'No unrelated refactors', 'Implementation ≠ scientific result'],
      proof: 'Kiro Agent specification'
    },
    'cluster-task-orchestrator': {
      tierName: 'Cluster Orchestration',
      layer: 'Multi-Node Hardware Routing',
      summary: 'GPU-aware multi-node orchestration with VRAM routing, reservation handoff, PID identity checks and completion QC.',
      problem: 'Shared research GPUs need safe dispatch, observable task ownership and reproducible scheduling without requiring training code to hard-code cluster topology.',
      workflow: ['Dashboard / state', 'GPU eligibility + VRAM route', 'Reservation verification', 'Handoff', 'Worker / task', 'PID + status + QC'],
      principles: ['48GB training / 24GB inference routing', 'Strict exclusivity checks', 'Operator-authorized launch', 'PID identity validation', 'Scientific protocol unchanged'],
      proof: 'Production-grade Skill · GPU scheduling & orchestration'
    }
  },
  workflow: [
    {
      role: 'Context Traversal',
      phase: 'Reconnaissance',
      note: 'Broad repository traversal & invariant discovery',
      output: 'Evidence-grounded recon report',
      detailTitle: 'Explore broadly before implementation',
      detail: 'Gemini spends the large context budget on repository traversal, documentation, experiment history and cross-file dependency tracing. It does not own the implementation decision.',
      artifact: 'Repository Reconnaissance Report',
      signals: ['Repository map', 'Execution / data flow', 'Scientific invariants', 'CONFIRMED / INFERRED / UNRESOLVED']
    },
    {
      role: 'Ground Truth Check',
      phase: 'Verification Gate',
      note: 'Verify critical claims against implementation ground truth',
      output: 'Verified plan + drift report',
      detailTitle: 'Treat the handoff as navigation evidence, not authority',
      detail: 'Critical claims from reconnaissance are checked against the live repository. The repository serves as the implementation ground truth for code and configuration; any discrepancy or report drift is surfaced before code modification.',
      artifact: 'Verified implementation plan',
      signals: ['Targeted repository verification', 'Report-drift detection', 'Baseline preservation', 'Stop on unresolved scientific ambiguity']
    },
    {
      role: 'Scoped Implementation',
      phase: 'Implementation',
      note: 'Repository-level code changes within verified boundaries',
      output: 'Minimal implementation',
      detailTitle: 'Implement against verified repository state',
      detail: 'Codex handles the main cross-file implementation after the task, invariants and affected paths have been verified. Changes stay local to the requested scientific or engineering intent.',
      artifact: 'Repository patch / implementation',
      signals: ['Cross-file changes', 'Reuse local conventions', 'Minimal scope', 'No unrelated refactor']
    },
    {
      role: 'Precision Refinement',
      phase: 'Refinement',
      note: 'Fine-grained debugging & local semantic adjustment',
      output: 'Targeted corrections',
      detailTitle: 'Fine-grained reasoning where precision matters',
      detail: 'Claude is used for localized debugging, semantic edge cases and requirement-level refinements after the main implementation exists, rather than re-owning the entire repository change.',
      artifact: 'Targeted refinement',
      signals: ['Bug localization', 'Local semantic checks', 'Small corrective edits', 'Requirement-level refinement']
    },
    {
      role: 'Human Review & Audit',
      phase: 'Human Review',
      note: 'Stage-wise review, tests, checkpoints and Git traceability',
      output: 'Auditable checkpoint state',
      detailTitle: 'Keep implementation decisions human-auditable',
      detail: 'Generated code is not treated as correct just because it executes. Implementation changes, data splits, and checkpoints are reviewed stage by stage before experiment launch, with Git maintaining full commit traceability.',
      artifact: 'Reviewed + traceable checkpoint',
      signals: ['Human-in-the-loop review', 'Targeted tests', 'Git traceability', 'Implementation ≠ scientific result']
    }
  ],
  home: {
    hero: {
      eyebrow: '林水锦 · Shuijin Lin',
      titlePart1: 'Biomedical AI',
      titleAccent: '× Research Engineering',
      lede: 'Ph.D. student working on PET/MRI, multimodal learning and AI-assisted research engineering — from scientific experiments to multi-agent workflows and research infrastructure.',
      meta: "Xi'an Jiaotong University · IMED Institute / LADDER Lab",
      exploreBtn: 'Explore Research',
      systemBtn: 'Research System',
    },
    flagship: {
      eyebrow: 'Flagship Ph.D. Research',
      status: 'In Active Investigation',
      lead: 'From scientific questions to reproducible experiments — framing multimodal generation and low-dose reconstruction as reproducible, testable scientific systems rather than static résumé bullets.',
    },
    protocol: {
      eyebrow: 'Scientific Rigor',
      title: 'Evaluation & QC Framework',
      lead: 'Generated representations are never evaluated on random shuffles. Research integrity is enforced across data, weights, and folds.',
      badge1: '5-Fold CV',
      text1: 'Fixed patient-level splits across all training and test folds.',
      badge2: 'OOF Aggregation',
      text2: 'Out-of-fold predictions gathered across all test partitions.',
      badge3: 'Controlled Ablations',
      text3: 'Full, Shuffle, and Zero-input testing for causal verification.',
      link: 'View all research methodology →',
    },
    sections: {
      workflow: {
        eyebrow: 'Scientific Control Flow',
        title: 'Stage-Separated Research Software Development',
        intro: 'An explicit verification gate separates reconnaissance, implementation, and human review — checking critical claims against implementation ground truth before code is modified.',
      },
      stack: {
        eyebrow: 'Research Engineering Stack',
        title: 'Production-grounded components for research software work',
        intro: 'Four specialized modules spanning context reconnaissance, ground-truth verification, scoped implementation, and multi-node hardware routing.',
      },
      infra: {
        eyebrow: 'Research Infrastructure',
        title: 'Multi-node GPU Scheduling & Orchestration',
        intro: 'A research computing workflow for VRAM-aware routing, reservation handoff, workload-state tracking, node filtering, and GPU-level inspection.',
      },
      output: {
        eyebrow: 'Selected Scientific Output',
        title: 'Peer-reviewed work and collaborative preprints',
        intro: 'The computing infrastructure and engineering workflows above support verifiable research. Claims connect back to published manuscripts and inspectable codebases.',
      },
    },
    outputs: {
      duss: {
        badgeType: 'First Author Journal',
        badgeVenue: 'IEEE TRPMS · 2026',
        badgeStatus: 'Open Source',
        title: 'DuSS-PET: Self-Supervised Low-Dose PET Reconstruction Using Pseudo-Dual-Domain Consistency Without Paired Data',
        authors: '<strong>Shuijin Lin</strong>; Yuzhu He; Yongbo Wang; Jianhua Ma; Fan Wan.',
        venueCitation: '<em>IEEE Transactions on Radiation and Plasma Medical Sciences</em>, Early Access, 2026 · DOI: 10.1109/TRPMS.2026.3696317',
        summary: 'Self-supervised low-dose PET reconstruction using pseudo-dual-domain consistency without paired training data, validated across clinical datasets and released as an open-source PyTorch implementation.',
        linkDoi: 'Paper / DOI ↗',
        linkCode: 'Open Source Code ↗',
        linkOverview: 'Project Specifications →',
      },
      direct: {
        badgeType: 'Co-Author Preprint',
        badgeVenue: 'arXiv:2604.11176 [cs.CV] · 2026',
        title: 'Precision Synthesis of Multi-Tracer PET via VLM-Modulated Rectified Flow for Stratifying Mild Cognitive Impairment',
        authors: 'Tuo Liu; <strong>Shuijin Lin</strong>; Shaozhen Yan; Haifeng Wang; Jie Lu; Jianhua Ma; Chunfeng Lian.',
        summary: 'VLM-modulated rectified flow for controllable multi-tracer cross-modal PET synthesis in mild cognitive impairment stratification.',
        linkArxiv: 'arXiv ↗',
        linkCode: 'Project Code ↗',
      },
      exploreAll: 'Explore all publications and preprints →',
    },
    closing: {
      kicker: 'Research Inquiries & Code',
      tagline: 'Public code, inspectable workflows, reproducible thinking.',
      emailBtn: 'Email Contact',
      githubBtn: 'GitHub Profile ↗',
    }
  },
  infra: {
    statusBadge: 'Cluster status · 5s refresh',
    bannerNote: 'VRAM-aware routing, reservation handoff and workload state tracking.',
    refreshBtn: 'Refresh',
    lastRefreshLabel: 'Last refresh',
    kpiGpuScale: 'GPU scale',
    kpiCardsUnit: 'cards',
    kpiNodeSpec: '2 nodes · 24 / 48 GB tiers',
    kpiTotalVram: 'Total VRAM usage',
    kpiGpuStatus: 'GPU status',
    kpiBusyText: 'busy',
    kpiManagedText: 'managed',
    kpiReadyText: 'ready',
    kpiAggregateState: 'Aggregate cluster state',
    kpiSchedulableNow: 'Schedulable now',
    kpiSchedulableUnit: 'cards',
    kpiEligibilityRecomputed: 'Eligibility recomputed on refresh',
    filterAllNodes: 'All nodes',
    autoRefreshIn: 'Auto-refresh in',
    avgUtilization: 'average utilization',
    utilization: 'Utilization',
    ownerSchedulable: 'schedulable',
    ownerProtected: 'protected workload',
    ownerManaged: 'managed task',
    ownerLight: 'light workload',
    selectedGpu: 'Selected GPU',
    interpretationLabel: 'Current interpretation',
    notSchedulable: 'not schedulable',
    potentiallySchedulable: 'potentially schedulable',
    noActiveProcess: 'no active compute process',
    noActiveProcessCard: 'No active compute process on this card.',
    demonstrationNote: 'Public demonstration with anonymized example nodes.',
    exploreLink: 'Explore infrastructure →',
    explain: {
      ready: 'No active compute activity. Card is immediately schedulable.',
      busy: 'High utilization and low free headroom: this card remains protected from new scheduling decisions.',
      managed: 'A managed workload is active. Task remains observable without exposing idle capacity.',
      light: 'Only a light workload is present. The card may remain eligible depending on task class, free VRAM and reservation checks.',
      moderate: 'Moderate activity is present. The card is visible to the scheduler, but additional eligibility checks are still required.',
    }
  },
  workflowComponent: {
    upstreamKicker: 'Upstream Origin',
    upstreamTitle: 'Research Intent & Codebase Context',
    upstreamSub: 'Scientific task requirements + live repository ground truth',
    guideTag: 'Control Flow Pipeline',
    artifactKicker: 'Artifact',
    badges: {
      gate: 'Checkpoint',
      human: 'Human Audit',
      model: 'Delegated'
    },
    footnote: [
      'Copilot → In-editor assistance',
      'Kiro CLI → Scoped CLI agents',
      'MCP → Context & ground truth',
      'Human Review → Stage-wise checkpoint & Git audit'
    ]
  },
  stackComponent: {
    trackTitle: 'Research Engineering Stack',
    trackBadge: '4 Specialized Layers',
    specDoc: 'Spec Doc ↗',
    sectionRole: 'Component Role & Problem',
    sectionGuardrails: 'Operational Invariants & Guardrails',
    sectionFlow: 'Mechanism & Flow Preview',
    footerLink: 'Explore component architecture, contracts & guardrails →',
  },
  researchPage: {
    indexTitle: 'Research · Shuijin Lin',
    heroEyebrow: 'Research',
    heroTitle: 'Biomedical AI projects',
    heroSummary: 'Research questions translated into models, controlled experiments, evaluation protocols and reproducible code.',
    selectedTitle: 'Selected projects',
    selectedIntro: 'Current and published work most representative of my research process.',
    detail: {
      workTitle: 'What I work on',
      sideEyebrow: 'Research standard',
      sideTitle: 'Scientific correctness before automation',
      sideSummary: 'Training, inference, OOF aggregation and statistical analysis are validated stage by stage instead of being treated as a black-box pipeline.',
    }
  },
  publications: {
    pageTitle: 'Publications & Open Source · Shuijin Lin',
    heroEyebrow: 'Publications & Open Source',
    heroTitle: 'Research outputs',
    heroSummary: 'Selected public work connecting scientific contributions with inspectable implementation.',
    labels: {
      authors: 'Authors',
      journal: 'Journal',
      preprint: 'Preprint',
      keywords: 'Keywords',
      paperDoi: 'Paper / DOI ↗',
      openSourceCode: 'Open source code ↗',
      projectOverview: 'Project overview',
      arxiv: 'arXiv ↗',
      arxivDoi: 'arXiv DOI ↗',
      projectCode: 'Project code ↗',
    },
    items: {
      'duss-pet': {
        eyebrow: 'First author · IEEE Early Access · Open Source',
      },
      'direct-plus': {
        eyebrow: 'Co-author · arXiv preprint · Multi-tracer PET synthesis',
      }
    }
  },
  agentsPage: {
    indexTitle: 'Agents & Skills · Shuijin Lin',
    heroEyebrow: 'AI Research Engineering',
    heroTitle: 'Agents & Skills',
    heroSummary: 'Reusable role definitions and workflows designed around research-software constraints, model strengths and scientific validation.',
    workflowSectionTitle: 'Multi-model workflow',
    workflowSectionIntro: 'Broad context gathering and code modification are deliberately separated, then joined through structured handoffs.',
    skillsSectionTitle: 'Reusable components',
    skillsSectionIntro: 'Architecture and rationale are public; private prompts and unpublished research details are not.',
    detail: {
      interactiveEyebrow: 'Interactive architecture',
      interactiveTitle: 'Explore how this component behaves',
      interactiveIntro: 'Hover, focus, or click the controls below. The demo exposes the decision logic and guardrails without revealing private prompts, live infrastructure, or unpublished experiment details.',
      problemEyebrow: 'Problem',
      problemTitle: 'Why this exists',
      contractEyebrow: 'Operational contract',
      contractTitle: 'What remains invariant',
      workflowEyebrow: 'Workflow contract',
      workflowTitle: 'What the component is responsible for',
      disclosureTitle: 'Public disclosure boundary',
      disclosureSummary: 'This portfolio presents architecture, role boundaries, guardrails, and sanitized demonstrations only. Credentials, internal infrastructure identifiers, private prompts, live task state, and unpublished scientific details are intentionally excluded.',
    }
  },
  infraPage: {
    pageTitle: 'Research Infrastructure · Shuijin Lin',
    heroEyebrow: 'Research Infrastructure',
    heroTitle: 'Multi-node GPU Scheduling & Orchestration',
    heroSummary: 'A research computing workflow for VRAM-aware routing, reservation handoff, workload-state tracking, node filtering, and GPU-level inspection.',
    previewTitle: 'Public display view',
    previewIntro: 'An interactive view of multi-node hardware routing and task orchestration with VRAM-aware routing, workload tracking, and dynamic 5-second refreshes.',
    capabilitiesEyebrow: 'Capabilities',
    capabilitiesTitle: 'Operational visibility',
    capabilitiesList: [
      'Node and GPU status discovery',
      'Schedulable VRAM aggregation',
      'Training task and PID hierarchy tracking',
      'VRAM-aware routing and scheduling assistance',
      'Automated scheduling for research compute workflows',
      'Workload-state tracking and GPU-level inspection',
    ],
    safetyEyebrow: 'Safety boundary',
    safetyTitle: 'Architecture public, infrastructure private',
    safetySummary: 'Public demonstration uses anonymized example nodes. Hostnames, IP addresses, SSH configuration, credentials, internal file paths, and unpublished dataset locations are not exposed.',
  }
};
