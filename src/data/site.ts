export const profile = {
  name: 'Shuijin Lin',
  nameZh: '林水锦',
  role: 'Ph.D. Student in Biomedical Engineering',
  institution: "Xi'an Jiaotong University",
  lab: 'IMED Institute / LADDER Lab',
  email: 'shuijinlin@stu.xjtu.edu.cn',
  github: 'https://github.com/linshuijin6',
  githubLabel: 'github.com/linshuijin6',
};

export const evidence = [
  { value: 'IEEE TRPMS', label: 'First-author journal paper' },
  { value: '5-Fold + OOF', label: 'Reproducible evaluation' },
  { value: '4', label: 'Production Agent / Skill specs' },
  { value: '2 nodes · 11 GPUs', label: 'Research cluster orchestration' },
];

export const evidenceRail = [
  { label: 'First-Author Journal', value: 'IEEE TRPMS', meta: '2026 · First Author · Open Source' },
  { label: 'Evaluation Protocol', value: '5-Fold CV + OOF', meta: 'Out-of-fold validation protocol' },
  { label: 'Open Research', value: 'DuSS-PET', meta: 'Unpaired self-supervised' },
  { label: 'Compute Layer', value: '2 Nodes · 11 GPUs', meta: 'Research cluster orchestration' },
];

export const researchProjects = [
  {
    slug: 'mri-to-pet',
    title: 'MRI → PET Multimodal Generation',
    eyebrow: 'Current Ph.D. Research',
    visual: 'mri2pet',
    summary: 'Multimodal MRI-to-PET synthesis with representation alignment, clinical/biomarker conditioning, rigorous cross-validation and OOF evaluation.',
    tags: ['Multimodal Learning', 'CLIP Alignment', 'Foundation Model', 'PEFT', '5-Fold CV', 'OOF'],
    bullets: [
      'Modeling MRI, PET and clinical / biomarker information in a unified multimodal framework.',
      'Exploring CLIP-style representation alignment, foundation-model fine-tuning and parameter-efficient adaptation.',
      'Using fixed 5-fold cross-validation with fold-level training, inference, evaluation and OOF aggregation.',
      'Running controlled ablations such as Full, Shuffle and Zero-input settings with stage-wise scientific QC.'
    ]
  },
  {
    slug: 'duss-pet',
    title: 'DuSS-PET',
    eyebrow: 'First-author Publication · Open Source',
    visual: 'duss',
    summary: 'Self-supervised low-dose PET reconstruction using pseudo-dual-domain consistency without paired data, with a public implementation.',
    tags: ['Low-dose PET', 'Self-supervised', 'Pseudo-Dual-Domain', 'Swin Transformer', 'PyTorch', 'Open Source'],
    bullets: [
      'Led research question formulation, method development, experiments and manuscript preparation as first author.',
      'Implemented training, inference and quantitative evaluation in PyTorch.',
      'Reproduced multiple comparison methods and adapted them to a consistent data and evaluation protocol.',
      'Released the research code publicly for external inspection and further reproducibility.'
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/linshuijin6/DuSS-PET' },
      { label: 'DOI', href: 'https://doi.org/10.1109/TRPMS.2026.3696317' }
    ]
  }
];

export const skills = [
  {
    slug: 'repository-reconnaissance',
    name: 'repository-reconnaissance',
    type: 'Skill',
    tier: '01',
    tierName: 'Context Recon',
    layer: 'Context Traversal & Invariants',
    summary: 'Evidence-grounded repository reconnaissance before implementation, with explicit confidence states for scientific claims.',
    problem: 'Complex biomedical repositories require broad end-to-end tracing without letting exploration silently become implementation.',
    workflow: ['Task / scientific question', 'End-to-end repository trace', 'Evidence + scientific invariants', 'CONFIRMED / INFERRED / UNRESOLVED', 'Recon report'],
    principles: ['No code modification', 'Evidence before claims', 'Scientific invariant discovery', 'Current repository state first'],
    proof: 'Production Skill in replicaLT'
  },
  {
    slug: 're-handoff',
    name: 're-handoff',
    type: 'Skill',
    tier: '02',
    tierName: 'Verification Gate',
    layer: 'Ground Truth Checkpoint',
    summary: 'Repository-grounded verification gate between reconnaissance and implementation, including report-drift detection.',
    problem: 'A reconnaissance report is navigation evidence, not ground truth. Critical claims must be verified against the current repository before implementation.',
    workflow: ['Recon report', 'Targeted repository verification', 'Drift / discrepancy gate', 'Implementation plan', 'Implement', 'Validate'],
    principles: ['Repository as ground truth', 'Baseline preservation', 'Minimal modification', 'Scientific correctness', 'Traceability'],
    proof: 'Production Skill in replicaLT'
  },
  {
    slug: 'research-dev',
    name: 'research-dev',
    type: 'Agent',
    tier: '03',
    tierName: 'Execution Agent',
    layer: 'Scoped Code Modification',
    summary: 'Primary research-software implementation agent with explicit scientific guardrails and constrained tool permissions.',
    problem: 'Research code needs implementation velocity without allowing generic refactors, dangerous shell actions, or experiment-definition drift.',
    workflow: ['Understand current code/config', 'Plan', 'Implement minimal change', 'Minimal falsification checks', 'Report'],
    principles: ['Scientific baselines protected', 'Read-only shell by default', 'Dangerous commands denied', 'No unrelated refactors', 'Implementation ≠ scientific result'],
    proof: 'Kiro Agent specification'
  },
  {
    slug: 'cluster-task-orchestrator',
    name: 'cluster-task-orchestrator',
    type: 'Skill / Infrastructure',
    tier: '04',
    tierName: 'Cluster Orchestration',
    layer: 'Multi-Node Hardware Routing',
    summary: 'GPU-aware multi-node orchestration with VRAM routing, reservation handoff, PID identity checks and completion QC.',
    problem: 'Shared research GPUs need safe dispatch, observable task ownership and reproducible scheduling without requiring training code to hard-code cluster topology.',
    workflow: ['Dashboard / state', 'GPU eligibility + VRAM route', 'Reservation verification', 'Handoff', 'Worker / task', 'PID + status + QC'],
    principles: ['48GB training / 24GB inference routing', 'Strict exclusivity checks', 'Operator-authorized launch', 'PID identity validation', 'Scientific protocol unchanged'],
    proof: 'Production Skill + private dashboard'
  }
];

export const workflow = [
  {
    name: 'Gemini',
    role: 'Context Traversal',
    phase: 'Reconnaissance',
    actor: 'Gemini',
    note: 'Broad repository traversal & invariant discovery',
    kind: 'model',
    output: 'Evidence-grounded recon report',
    detailTitle: 'Explore broadly before implementation',
    detail: 'Gemini spends the large context budget on repository traversal, documentation, experiment history and cross-file dependency tracing. It does not own the implementation decision.',
    artifact: 'Repository Reconnaissance Report',
    signals: ['Repository map', 'Execution / data flow', 'Scientific invariants', 'CONFIRMED / INFERRED / UNRESOLVED']
  },
  {
    name: 're-handoff',
    role: 'Ground Truth Check',
    phase: 'Verification Gate',
    actor: 're-handoff',
    note: 'Verify critical claims against implementation ground truth',
    kind: 'gate',
    output: 'Verified plan + drift report',
    detailTitle: 'Treat the handoff as navigation evidence, not authority',
    detail: 'Critical claims from reconnaissance are checked against the live repository. The repository serves as the implementation ground truth for code and configuration; any discrepancy or report drift is surfaced before code modification.',
    artifact: 'Verified implementation plan',
    signals: ['Targeted repository verification', 'Report-drift detection', 'Baseline preservation', 'Stop on unresolved scientific ambiguity']
  },
  {
    name: 'Codex',
    role: 'Scoped Implementation',
    phase: 'Implementation',
    actor: 'Codex',
    note: 'Repository-level code changes within verified boundaries',
    kind: 'model',
    output: 'Minimal implementation',
    detailTitle: 'Implement against verified repository state',
    detail: 'Codex handles the main cross-file implementation after the task, invariants and affected paths have been verified. Changes stay local to the requested scientific or engineering intent.',
    artifact: 'Repository patch / implementation',
    signals: ['Cross-file changes', 'Reuse local conventions', 'Minimal scope', 'No unrelated refactor']
  },
  {
    name: 'Claude',
    role: 'Precision Refinement',
    phase: 'Refinement',
    actor: 'Claude',
    note: 'Fine-grained debugging & local semantic adjustment',
    kind: 'model',
    output: 'Targeted corrections',
    detailTitle: 'Fine-grained reasoning where precision matters',
    detail: 'Claude is used for localized debugging, semantic edge cases and requirement-level refinements after the main implementation exists, rather than re-owning the entire repository change.',
    artifact: 'Targeted refinement',
    signals: ['Bug localization', 'Local semantic checks', 'Small corrective edits', 'Requirement-level refinement']
  },
  {
    name: 'Human QC + Git',
    role: 'Human Review & Audit',
    phase: 'Human Review',
    actor: 'Human + Git',
    note: 'Stage-wise review, tests, checkpoints and Git traceability',
    kind: 'human',
    output: 'Auditable checkpoint state',
    detailTitle: 'Keep implementation decisions human-auditable',
    detail: 'Generated code is not treated as correct just because it executes. Implementation changes, data splits, and checkpoints are reviewed stage by stage before experiment launch, with Git maintaining full commit traceability.',
    artifact: 'Reviewed + traceable checkpoint',
    signals: ['Human-in-the-loop review', 'Targeted tests', 'Git traceability', 'Implementation ≠ scientific result']
  }
];

export const clusterStates = ['HOLDING', 'PREWARMING', 'HANDOFF_OUT', 'TASK_OWNED', 'HANDOFF_BACK', 'HOLDING'];
