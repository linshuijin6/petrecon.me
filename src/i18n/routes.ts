/**
 * Bilingual route pairs. Only pages that exist in both languages are listed;
 * a page without a counterpart shows no language toggle and no hreflang links.
 */
const ACTIVE_PAIRS: Record<string, string> = {
  '/': '/zh',
  '/zh': '/',
  '/research': '/zh/research',
  '/zh/research': '/research',
  '/research/mri-to-pet': '/zh/research/mri-to-pet',
  '/zh/research/mri-to-pet': '/research/mri-to-pet',
  '/research/duss-pet': '/zh/research/duss-pet',
  '/zh/research/duss-pet': '/research/duss-pet',
  '/publications': '/zh/publications',
  '/zh/publications': '/publications',
  '/agents': '/zh/agents',
  '/zh/agents': '/agents',
  '/agents/repository-reconnaissance': '/zh/agents/repository-reconnaissance',
  '/zh/agents/repository-reconnaissance': '/agents/repository-reconnaissance',
  '/agents/re-handoff': '/zh/agents/re-handoff',
  '/zh/agents/re-handoff': '/agents/re-handoff',
  '/agents/research-dev': '/zh/agents/research-dev',
  '/zh/agents/research-dev': '/agents/research-dev',
  '/agents/cluster-task-orchestrator': '/zh/agents/cluster-task-orchestrator',
  '/zh/agents/cluster-task-orchestrator': '/agents/cluster-task-orchestrator',
  '/infrastructure': '/zh/infrastructure',
  '/zh/infrastructure': '/infrastructure',
};

export interface RouteResolution {
  currentPath: string;
  targetPath: string;
  hasCounterpart: boolean;
  targetLocale: 'en' | 'zh';
}

export function resolveAlternateRoute(pathname: string, currentLocale: 'en' | 'zh'): RouteResolution {
  const normalized = pathname.replace(/\/$/, '') || '/';
  const targetLocale = currentLocale === 'en' ? 'zh' : 'en';
  const counterpart = ACTIVE_PAIRS[normalized];

  return {
    currentPath: normalized,
    targetPath: counterpart ?? '',
    hasCounterpart: Boolean(counterpart),
    targetLocale,
  };
}
