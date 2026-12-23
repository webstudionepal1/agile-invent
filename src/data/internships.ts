import type { InternshipPosting } from "@/types";

/**
 * Approved active internship opportunities.
 */
export const internshipsData: InternshipPosting[] = [
  {
    slug: "software-engineering-intern",
    title: "Software Engineering Intern (Web / Mobile)",
    department: "Software Engineering",
    duration: "3–6 months",
    location: "Rohini, Delhi, India",
    workArrangement: "On-site",
    datePosted: "2026-12-23",
    shortDescription:
      "Hands-on on-site internship working alongside engineers on React, Next.js, Node.js, and React Native projects.",
    description:
      "Join Agile Invent in Rohini, Delhi for a structured, hands-on Software Engineering Internship. You will work directly with our engineering team on real-world web and mobile modules, learning clean code practices, API integration, and production workflows.",
    learningOutcomes: [
      "Build production-quality UI components with React, Next.js, and TypeScript",
      "Integrate REST APIs and understand backend/database workflows with Node.js",
      "Participate in Git pull requests, debugging, and agile sprint reviews",
    ],
    requiredSkills: [
      "Foundational knowledge of HTML, CSS, JavaScript, and React or React Native",
      "Basic understanding of Git and REST APIs",
      "Strong eagerness to learn and work on-site in Rohini, Delhi",
    ],
    isApprovedOpen: true,
  },
];

export function getApprovedInternships(): InternshipPosting[] {
  return internshipsData.filter((item) => item.isApprovedOpen);
}
