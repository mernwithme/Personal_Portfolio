export type Theme = 'light' | 'dark';

export interface SkillGroup {
  id: string;
  category: string;
  summary: string;
  items: string[];
}

export type PreviewVariant = 'localmate' | 'expenseiq' | 'eventify';

export interface FeaturedProject {
  id: string;
  index: string;
  name: string;
  category: string;
  problem: string;
  whyItMatters: string;
  workflow: string;
  stack: string[];
  features: string[];
  contribution: string;
  frontendArch: string;
  backendArch: string;
  apiEndpoints: string[];
  databaseModels: string[];
  authAndSecurity: string;
  challengesSolved: string[];
  testing: string;
  previewVariant: PreviewVariant;
  githubUrl: string;
  liveUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  location: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  focus: string;
}

export interface CodingProfileItem {
  title: string;
  platform: string;
  description: string;
  topics: string[];
  url: string;
}
