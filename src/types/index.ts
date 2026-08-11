export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail';
}

export interface Skill {
  name: string;
  desc: string;
}

export interface SkillCategory {
  title: string;
  code: string;
  skills: Skill[];
}

export interface Project {
  number: string;
  name: string;
  tagline: string;
  description: string;
  tech: string[];
  features: string[];
  github: string;
  demo: string;
}

export interface TimelineEntry {
  year: string;
  title: string;
  location: string;
  description: string;
  type: 'work' | 'internship' | 'education' | 'achievement';
}

export interface Achievement {
  title: string;
  issuer: string;
  year: string;
  description: string;
  icon: string;
}
