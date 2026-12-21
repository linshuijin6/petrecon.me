import {
  profileFacts,
  researchProjectFacts,
  skillFacts,
  workflowFacts,
  clusterNodes,
  clusterStates,
  publicationFacts,
} from './site';
import { enCopy } from './locales/en';
import { zhCopy } from './locales/zh';

export function getLocaleCopy(locale: 'en' | 'zh' = 'en') {
  return locale === 'zh' ? zhCopy : enCopy;
}

export function getProfile(locale: 'en' | 'zh' = 'en') {
  const copy = getLocaleCopy(locale);
  return {
    ...profileFacts,
    ...copy.profile,
  };
}

export function getResearchProjects(locale: 'en' | 'zh' = 'en') {
  const copy = getLocaleCopy(locale);
  return researchProjectFacts.map((fact) => {
    const pCopy = copy.researchProjects[fact.slug as keyof typeof copy.researchProjects];
    return {
      ...fact,
      ...pCopy,
    };
  });
}

export function getSkills(locale: 'en' | 'zh' = 'en') {
  const copy = getLocaleCopy(locale);
  return skillFacts.map((fact) => {
    const sCopy = copy.skills[fact.slug as keyof typeof copy.skills];
    return {
      ...fact,
      ...sCopy,
    };
  });
}

export function getWorkflow(locale: 'en' | 'zh' = 'en') {
  const copy = getLocaleCopy(locale);
  return workflowFacts.map((fact, index) => ({
    ...fact,
    ...copy.workflow[index],
  }));
}

export function getHomePageData(locale: 'en' | 'zh' = 'en') {
  const copy = getLocaleCopy(locale);
  return {
    locale,
    profile: getProfile(locale),
    researchProjects: getResearchProjects(locale),
    skills: getSkills(locale),
    workflow: getWorkflow(locale),
    home: copy.home,
    infra: copy.infra,
    workflowComponent: copy.workflowComponent,
    nav: copy.nav,
    footer: copy.footer,
    clusterNodes,
  };
}

export function getPublications(locale: 'en' | 'zh' = 'en') {
  const copy = getLocaleCopy(locale).publications;
  return {
    copy,
    items: publicationFacts.map((fact) => ({
      ...fact,
      ...copy.items[fact.id as keyof typeof copy.items],
    })),
  };
}

export { clusterStates, clusterNodes, publicationFacts };
