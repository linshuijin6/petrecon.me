/**
 * Route Parity Management for Bilingual Support.
 *
 * Current Stage A Scope:
 * - Active: '/' <-> '/zh'
 * - Target Planned: all subpage routes
 *
 * Rule: Counterparts that are not yet active MUST NOT be linked or silently redirected.
 */

// Full bilingual parity active route pairs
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

// Target planned pairs for Stage B
export const TARGET_PLANNED_PAIRS: Record<string, string> = {
  '/': '/zh',
  '/research': '/zh/research',
  '/research/mri-to-pet': '/zh/research/mri-to-pet',
  '/research/duss-pet': '/zh/research/duss-pet',
  '/infrastructure': '/zh/infrastructure',
  '/publications': '/zh/publications',
  '/agents': '/zh/agents',
  '/agents/repository-reconnaissance': '/zh/agents/repository-reconnaissance',
  '/agents/re-handoff': '/zh/agents/re-handoff',
  '/agents/research-dev': '/zh/agents/research-dev',
  '/agents/cluster-task-orchestrator': '/zh/agents/cluster-task-orchestrator',
  '/404': '/zh/404',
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

  if (currentLocale === 'en') {
    const counterpart = ACTIVE_PAIRS[normalized];
    if (counterpart) {
      return {
        currentPath: normalized,
        targetPath: counterpart,
        hasCounterpart: true,
        targetLocale,
      };
    }
    return {
      currentPath: normalized,
      targetPath: '',
      hasCounterpart: false,
      targetLocale,
    };
  } else {
    // Current is Chinese
    const counterpart = ACTIVE_PAIRS[normalized];
    if (counterpart) {
      return {
        currentPath: normalized,
        targetPath: counterpart,
        hasCounterpart: true,
        targetLocale,
      };
    }
    return {
      currentPath: normalized,
      targetPath: '',
      hasCounterpart: false,
      targetLocale,
    };
  }
}
