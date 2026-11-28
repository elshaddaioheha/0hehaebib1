export type SocialLink = {
  label: string;
  href: string;
};

export type ExpertiseItem = {
  title: string;
  desc: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  desc: string;
  highlights?: string[];
};

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  intro: string;
  problem: string;
  approach: string;
  outcome: string;
  liveLabel?: string;
};

export type ProjectItem = {
  year: string;
  title: string;
  desc: string;
  featured?: boolean;
  link: string;
  repo?: string;
  techStack: string[];
  achievements: string[];
  media?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  demo?: string;
  category?: "backend" | "fullstack";
  caseStudy?: ProjectCaseStudy;
};

export type GalleryItem = {
  name: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};
