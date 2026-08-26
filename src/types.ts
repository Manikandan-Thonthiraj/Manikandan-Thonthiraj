export interface Project {
  id: string;
  name: string;
  repoName: string;
  description: string;
  longDescription: string;
  tech: string[];
  githubUrl: string;
  npmPackage?: string;
  category: 'library' | 'wrapper' | 'guide';
  stars?: number;
  forks?: number;
  features: string[];
  codeSnippet?: string;
}

export interface TechItem {
  name: string;
  category: 'frontend' | 'backend' | 'tools';
  badgeColor: string;
  logo: string;
  level: string;
  experience: string;
  description: string;
}

export interface TipTrickItem {
  id: string;
  title: string;
  category: 'Angular' | 'TypeScript' | 'RxJS' | 'Performance';
  summary: string;
  codeSnippet: string;
  explanation: string;
  tags: string[];
}

export interface ProfileData {
  name: string;
  title: string;
  location: string;
  currentCompany: string;
  pronouns: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  bio: string[];
}
