import type { InternshipPosting } from "@/types";

/**
 * Approved active internship opportunities.
 * IMPORTANT: Only publish confirmed internship opportunities here.
 * When empty, the Careers portal renders "No Current Internship Opportunities"
 * and allows general internship interest submissions.
 */
export const internshipsData: InternshipPosting[] = [];

export function getApprovedInternships(): InternshipPosting[] {
  return internshipsData.filter((item) => item.isApprovedOpen);
}
