export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  category: 'web' | 'ml' | 'data' | 'other';
  githubUrl: string;
  liveUrl?: string;
  image: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  bullets: string[];
  type: 'internship' | 'job' | 'workshop' | 'other';
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  grade: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialUrl?: string;
  date: string;
  grade?: string;
  image?: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; percentage: number; level: string }[];
}

export interface StatCard {
  label: string;
  value: number;
  suffix?: string;
  iconName: string;
}
