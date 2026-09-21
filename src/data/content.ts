import {
  profileFacts,
  evidenceFacts,
  evidenceRailFacts,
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

export function getEvidenceRail(locale: 'en' | 'zh' = 'en') {
  const copy = getLocaleCopy(locale);
  return evidenceRailFacts.map((fact, index) => ({
    ...fact,
    ...copy.evidenceRail[index],
  }));
}

export function getEvidence(locale: 'en' | 'zh' = 'en') {
  const copy = getLocaleCopy(locale);
  return evidenceFacts.map((fact, index) => ({
    ...fact,
    ...copy.evidence[index],
  }));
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
    evidenceRail: getEvidenceRail(locale),
    researchProjects: getResearchProjects(locale),
    skills: getSkills(locale),
    workflow: getWorkflow(locale),
    home: copy.home,
    infra: copy.infra,
    workflowComponent: copy.workflowComponent,
    stackComponent: copy.stackComponent,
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

// Stage A/B1 Compatibility exports
export const profile = getProfile('en');
export const evidence = getEvidence('en');
export const evidenceRail = getEvidenceRail('en');
export const researchProjects = getResearchProjects('en');
export const skills = getSkills('en');
export const workflow = getWorkflow('en');
export const publications = getPublications('en');
export { clusterStates, clusterNodes, publicationFacts };
