export interface ProjectLink {
  label: string;
  href: string;
  github?: boolean;
  primary?: boolean;
}

export interface Project {
  id: number;
  title: string;
  kind: string;
  summary: string;
  highlights: string[];
  figures: { value: string; label: string }[];
  stack: string[];
  /** Screenshot path in /public. Leave undefined to show the placeholder frame */
  image?: string;
  /** Intrinsic pixel size of the screenshot, so it can show uncropped */
  imageSize?: { width: number; height: number };
  /** Address shown in the preview frame's top bar */
  previewUrl: string;
  links: ProjectLink[];
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export type SectionId = "hero" | "about" | "skills" | "projects" | "experience" | "contact";
