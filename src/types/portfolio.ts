export interface Profile {
  name: string;
  role: string;
  intro: string;
  location: string;
  email: string;
  githubUrl: string;
  blogUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  highlights: string[];
  repoUrl: string;
  demoUrl?: string;
  period: string;
}

export interface Resume {
  label: string;
  fileUrl: string;
}

export interface PortfolioData {
  profile: Profile;
  skillGroups: SkillGroup[];
  projects: Project[];
  resume: Resume;
}

