import type { ImageMetadata } from "astro";

import { projectDetails } from "@data/projects/details";

import type { PackageId } from "@data/services/packages";
import type {
  PortfolioSection,
  ProjectType,
} from "@data/projects/projectDetails";

export type { PortfolioSection, ProjectType };

export interface CompletedProject {
  slug: string;
  title: string;
  summary: string;
  category: string;

  packageId: PackageId;

  section: PortfolioSection;
  type: ProjectType;

  role: string;
  employer?: string;
  client?: string;
  attribution: string;

  year: number;
  technologies: string[];

  image: ImageMetadata;
  imageAlt: string;

  featured?: boolean;
}

export const completedProjects: CompletedProject[] = projectDetails.map(
  (project) => ({
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    category: project.category,

    packageId: project.packageId,

    section: project.section,
    type: project.type,

    role: project.role,
    employer: project.employer,
    client: project.client,
    attribution: project.attribution,

    year: project.year,
    technologies: project.tags,

    image: project.cardImage,
    imageAlt: project.cardImageAlt,

    featured: project.featured,
  }),
);

const featuredBusinessOrder = [
  "quality-landscape-and-leisure",
  "southard-homes",
  "monarch-media",
];

export const featuredCompletedProjects = featuredBusinessOrder.flatMap((slug) => {
  const project = completedProjects.find((item) => item.slug === slug);
  return project ? [project] : [];
});

export const professionalProjects = completedProjects.filter(
  (project) => project.section === "professional" && project.type === "employment",
);

export const independentWebsiteProjects = completedProjects.filter(
  (project) => project.section === "professional" && project.type !== "employment",
);

export const engineeringProjects = completedProjects.filter(
  (project) => project.section === "engineering",
);

export function getCompletedProject(
  slug: string,
): CompletedProject | undefined {
  return completedProjects.find((project) => project.slug === slug);
}
