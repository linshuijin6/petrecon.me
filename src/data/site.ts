// Facts-only data: DOIs, URLs, slugs, identifiers, technical constants, display topology
// Principles: Facts have one Single Source of Truth (SSOT). No prose in site.ts.

export const profileFacts = {
  name: 'Shuijin Lin',
  nameZh: '林水锦',
  email: 'shuijinlin@stu.xjtu.edu.cn',
  github: 'https://github.com/linshuijin6',
  githubLabel: 'github.com/linshuijin6',
  scholar: 'https://scholar.google.com/citations?user=VOShhokAAAAJ',
};

export const evidenceFacts = [
  { value: 'IEEE TRPMS' },
  { value: '5-Fold + OOF' },
  { value: '4' },
  { value: '2 nodes · 11 GPUs' },
];

export const evidenceRailFacts = [
  { value: 'IEEE TRPMS' },
  { value: '5-Fold CV + OOF' },
  { value: 'DuSS-PET' },
  { value: '2 Nodes · 11 GPUs' },
];

export const researchProjectFacts = [
  {
    slug: 'mri-to-pet',
    visual: 'mri2pet',
    tags: ['Multimodal Learning', 'CLIP Alignment', 'Foundation Model', 'PEFT', '5-Fold CV', 'OOF'],
  },
  {
    slug: 'duss-pet',
    visual: 'duss',
    tags: ['Low-dose PET', 'Self-supervised', 'Pseudo-Dual-Domain', 'Swin Transformer', 'PyTorch', 'Open Source'],
    links: [
      { label: 'GitHub', href: 'https://github.com/linshuijin6/DuSS-PET' },
      { label: 'DOI', href: 'https://doi.org/10.1109/TRPMS.2026.3696317' }
    ]
  }
];

export const skillFacts = [
  {
    slug: 'repository-reconnaissance',
    name: 'repository-reconnaissance',
    type: 'Skill',
    tier: '01',
  },
  {
    slug: 're-handoff',
    name: 're-handoff',
    type: 'Skill',
    tier: '02',
  },
  {
    slug: 'research-dev',
    name: 'research-dev',
    type: 'Agent',
    tier: '03',
  },
  {
    slug: 'cluster-task-orchestrator',
    name: 'cluster-task-orchestrator',
    type: 'Skill / Infrastructure',
    tier: '04',
  }
];

export const workflowFacts = [
  {
    name: 'Gemini',
    actor: 'Gemini',
    kind: 'model' as const,
  },
  {
    name: 're-handoff',
    actor: 're-handoff',
    kind: 'gate' as const,
  },
  {
    name: 'Codex',
    actor: 'Codex',
    kind: 'model' as const,
  },
  {
    name: 'Claude',
    actor: 'Claude',
    kind: 'model' as const,
  },
  {
    name: 'Human QC + Git',
    actor: 'Human + Git',
    kind: 'human' as const,
  }
];

// Public display topology for demonstrating cluster-task-orchestrator capabilities (Node A / Node B / 11 GPUs)
export const clusterNodes = [
  { name: 'Node A', tier: '24 GB tier', gpus: [72, 18, 0, 91, 6] },
  { name: 'Node B', tier: '48 GB tier', gpus: [96, 63, 87, 22, 94, 42] },
];

export const clusterStates = ['HOLDING', 'PREWARMING', 'HANDOFF_OUT', 'TASK_OWNED', 'HANDOFF_BACK', 'HOLDING'];

// Language-neutral publication facts
export const publicationFacts = [
  {
    id: 'duss-pet',
    year: '2026',
    title: 'DuSS-PET: Self-Supervised Low-Dose PET Reconstruction Using Pseudo-Dual-Domain Consistency Without Paired Data',
    authors: [
      { name: 'Shuijin Lin', isMe: true },
      { name: 'Yuzhu He', isMe: false },
      { name: 'Yongbo Wang', isMe: false },
      { name: 'Jianhua Ma', isMe: false },
      { name: 'Fan Wan', isMe: false },
    ],
    venue: 'IEEE Transactions on Radiation and Plasma Medical Sciences',
    venueDetails: 'Early Access, 2026. DOI: 10.1109/TRPMS.2026.3696317.',
    venueType: 'journal' as const,
    doi: '10.1109/TRPMS.2026.3696317',
    doiUrl: 'https://doi.org/10.1109/TRPMS.2026.3696317',
    githubUrl: 'https://github.com/linshuijin6/DuSS-PET',
    projectSlug: 'duss-pet',
    keywords: [
      'Positron emission tomography',
      'Modeling',
      'Image denoising',
      'Noise measurement',
    ],
  },
  {
    id: 'direct-plus',
    year: '2026',
    title: 'Precision Synthesis of Multi-Tracer PET via VLM-Modulated Rectified Flow for Stratifying Mild Cognitive Impairment',
    authors: [
      { name: 'Shuijin Lin', isMe: true, equal: true },
      { name: 'Shaozhen Yan', isMe: false, equal: true },
      { name: 'Tuo Liu', isMe: false, equal: true },
      { name: 'Haifeng Wang', isMe: false },
      { name: 'Chunfeng Lian', isMe: false },
      { name: 'Jie Lu', isMe: false },
      { name: 'Jianhua Ma', isMe: false },
      { name: 'Lin Xie', isMe: false, corresponding: true },
    ],
    venue: 'arXiv:2604.11176 [cs.CV]',
    venueDetails: 'v3, 2026.',
    venueType: 'preprint' as const,
    arxivId: '2604.11176',
    arxivUrl: 'https://arxiv.org/abs/2604.11176',
    doiUrl: 'https://doi.org/10.48550/arXiv.2604.11176',
    githubUrl: 'https://github.com/ladderlab-xjtu/DIReCT-PLUS',
    keywords: [
      'Controllable Cross-Modal Synthesis',
      'Domain-Knowledge Encoding',
      'PET Imaging',
      'Alzheimer’s Disease',
    ],
  },
];
