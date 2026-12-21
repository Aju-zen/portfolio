import { PORTFOLIO_DATA, type PersonalProject } from './portfolio';

export type ComparisonVisualKey =
  | 'fittracker'
  | 'jobconnect'
  | 'phishguard'
  | 'showalert'
  | 'sneha'
  | 'gym';

export interface ComparisonProject {
  id: string;
  indexLabel: string;
  kind: 'personal' | 'commercial';
  kindLabel: string;
  shortTitle: string;
  title: string;
  category: string;
  description: string;
  features: readonly string[];
  technologies: readonly string[];
  visualKey: ComparisonVisualKey;
  screenshotPath?: string;
  galleryImages?: readonly string[];
  galleryLabel?: string;
  liveUrl?: string;
  githubUrl?: string;
  contributionText: string;
  statusNote: string;
}

export function getComparisonProjects(): ComparisonProject[] {
  const personalSource: readonly PersonalProject[] = PORTFOLIO_DATA.personalProjects;

  return personalSource.map((project, idx) => ({
    id: project.id,
    indexLabel: `0${idx + 1}`,
    kind: 'personal',
    kindLabel: 'Personal Project',
    shortTitle: project.shortTitle,
    title: project.title,
    category: project.category,
    description: project.description,
    features: project.features,
    technologies: project.technologies,
    visualKey: project.visualKey,
    screenshotPath: project.screenshotPath,
    liveUrl: project.liveUrl,
    githubUrl: project.githubUrl,
    contributionText:
      'Solo end-to-end build covering architecture, interface design, and implementation.',
    statusNote: project.statusNote,
  }));
}
