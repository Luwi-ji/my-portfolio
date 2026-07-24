export interface Certification {
  title: string;
  issuer: string;
  date: string;
  link: string;
  badgeImage?: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  github?: string;
}

export interface SkillCategory {
  label: string;
  skills: { name: string; level: number }[];
}

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}
