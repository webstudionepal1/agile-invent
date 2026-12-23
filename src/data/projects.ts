import type { ProjectItem } from "@/types";

/**
 * Approved public portfolio case studies.
 * IMPORTANT: Only publish real, client-approved case studies here.
 * Do not invent customer names, logos, or business results.
 */
export const projectsData: ProjectItem[] = [];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((p) => p.slug === slug);
}
