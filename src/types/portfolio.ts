export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: readonly string[];
  liveUrl: string;
  repositoryUrl: string;
  accent: "mint" | "violet" | "peach";
}

export interface Skill {
  name: string;
  category: string;
  symbol: string;
  color: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactFormData, string>>;

export type ContactStatus = "idle" | "draft-ready";
