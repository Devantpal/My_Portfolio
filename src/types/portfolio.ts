export type ProjectCategory =
  | 'ALL'
  | 'INFRASTRUCTURE'
  | 'CLOUD'
  | 'SECURITY'
  | 'NETWORKING'
  | 'IOT'
  | 'AUTOMATION'
  | 'AI';

export type ProjectBucket = Exclude<ProjectCategory, 'ALL'>;

export type ProjectStatus =
  | 'LIVE'
  | 'ACTIVE DEVELOPMENT'
  | 'IN DEVELOPMENT'
  | 'COMPLETED'
  | 'BETA'
  | 'EXPERIMENTAL';

export interface ProjectDownload {
  platform: string;
  format: string;
  url?: string;
  version: string;
  size: string;
  updated?: string;
  buildType: string;
  notes?: string;
  betaTesting?: ProjectDownload;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  layer: 'hardware' | 'edge' | 'cloud' | 'backend' | 'client' | 'security';
}

export interface ProjectExtraLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  categories: ProjectBucket[];
  description: string;
  technologies: string[];
  featured?: boolean;
  isMobileApp?: boolean;
  status: ProjectStatus;
  liveUrl?: string;
  githubUrl?: string;
  docsUrl?: string;
  extraLinks?: ProjectExtraLink[];
  download?: ProjectDownload;
  screenshots?: string[];
  architectureSummary?: string;
  architectureFlow?: ArchitectureNode[];
  features: string[];
  relationBadge?: string;
  details: {
    overview: string;
    problem?: string;
    solution?: string;
    security?: string[];
    development?: string[];
    challenges?: string[];
    result?: string;
  };
}

export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillGroup {
  id: string;
  category:
    | 'IT Operations'
    | 'Networking'
    | 'Cloud / AWS'
    | 'DevOps'
    | 'Security'
    | 'Programming';
  title: string;
  accent: 'cyan' | 'mint' | 'violet' | 'amber';
  summary: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  dates: string;
  location: string;
  highlights?: string[];
  bullets: string[];
}

export interface EducationItem {
  id: string;
  dates: string;
  degree: string;
  institution: string;
  focus?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  badge?: string;
  featured?: boolean;
  credentialUrl?: string;
  notes?: string;
}
