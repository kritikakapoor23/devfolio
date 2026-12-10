export interface Experience {
  role: string;
  type: string;          // "Internship": should this be a plain string?
  company: string;
  location: string;
  dates: string;         // "Jul 2026 – Nov 2026"
  bullets: Bullet[];
  tags: string[];
}

// One bullet = a list of text pieces, some bold.
// This stores "Built a <b>LangGraph + Gemini</b> pipeline..." as plain data.
export type Bullet = Segment[];

export interface Segment {
  text: string;
  bold?: boolean;
}

export interface Project {
  name: string;
  tagline: string;
  status: string;        // "In progress" | "Shipped"
  dates: string;
  bullets: Bullet[];
  tags: string[];
  repoUrl?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface Publication {
  title: string;
  venue: string;
  summary: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  dates: string;
}

export interface CommunityItem {
  org: string;
  summary: string;
}
