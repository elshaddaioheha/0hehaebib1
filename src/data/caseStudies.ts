import { projects } from "./portfolioData";
import type { ProjectCaseStudy, ProjectItem } from "../types";

export type CaseStudyProject = ProjectItem & { caseStudy: ProjectCaseStudy };

export const caseStudyProjects = projects.filter(
  (project): project is CaseStudyProject => Boolean(project.caseStudy),
);

export const caseStudyPath = (slug: string) => `/works/${slug}`;

export function findCaseStudy(path: string) {
  const pathname = path.split("?")[0].replace(/\/+$/, "");
  return caseStudyProjects.find((project) => caseStudyPath(project.caseStudy.slug) === pathname);
}
