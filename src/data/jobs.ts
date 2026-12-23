import type { JobPosting } from "@/types";

/**
 * Approved active job vacancies.
 * IMPORTANT: Only add positions here when an actual vacancy has been approved.
 * When empty, the Careers portal renders the "No Current Job Openings" state
 * and routes candidates to General Resume Submission (/careers/submit-resume).
 */
export const jobsData: JobPosting[] = [];

export function getApprovedJobs(): JobPosting[] {
  return jobsData.filter((job) => job.isApprovedOpen);
}

export function getJobBySlug(slug: string): JobPosting | undefined {
  return jobsData.find((job) => job.slug === slug && job.isApprovedOpen);
}
