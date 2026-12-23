import { companyConfig } from "./company";

export const careersConfig = {
  headline: "Build What's Next. Build Your Career With Agile Invent.",
  description:
    "Join a team that turns challenging ideas into meaningful technology. At Agile Invent, explore opportunities to work on modern software, digital products, AI-powered solutions, and advanced communication technologies.",
  recruitmentEmail: companyConfig.emails.careers,
  recruitmentMailto: `mailto:${companyConfig.emails.careers}`,
  /**
   * Backend integration endpoints for recruitment & resume uploads.
   * Resume files must NEVER be stored in public directories; connect to an
   * approved secure storage service (e.g. S3/GCS signed upload or backend API).
   */
  applicationEndpoint:
    process.env.NEXT_PUBLIC_CAREERS_APPLY_ENDPOINT || "/api/careers/apply",
  resumeUploadEndpoint: process.env.NEXT_PUBLIC_CAREERS_UPLOAD_ENDPOINT || "",
  generalResumeEndpoint:
    process.env.NEXT_PUBLIC_CAREERS_GENERAL_ENDPOINT || "/api/careers/apply",
  acceptedResumeExtensions: [".pdf", ".doc", ".docx"],
  acceptedResumeMimeTypes: [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
  maxResumeSizeMb: 5,
  maxResumeSizeBytes: 5 * 1024 * 1024,
  workplacePrinciples: [
    {
      title: "Challenging Technology Projects",
      description:
        "Work on real-world software systems, high-throughput messaging architectures, and applied AI platforms.",
    },
    {
      title: "Continuous Learning",
      description:
        "Stay sharp through structured engineering reviews, architecture discussions, and evolving technical stacks.",
    },
    {
      title: "Collaborative Engineering",
      description:
        "Partner closely across product, design, backend, telecom, and AI disciplines with clear ownership.",
    },
    {
      title: "Professional Development",
      description:
        "Build depth across system design, clean code practices, security-first delivery, and technical communication.",
    },
    {
      title: "Creative Problem Solving",
      description:
        "Tackle ambiguous business and infrastructure challenges with first-principles engineering thinking.",
    },
    {
      title: "Modern Technology Exposure",
      description:
        "Gain hands-on experience with TypeScript, Next.js, distributed queues, SMPP/SIP protocols, and LLM workflows.",
    },
    {
      title: "Growth Opportunities",
      description:
        "Grow alongside a technology-focused organization where strong engineering execution is valued.",
    },
  ],
  roleCategories: [
    {
      department: "Software Engineering",
      roles: [
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "React Developer",
        "Next.js Developer",
        "Node.js Developer",
        "Python Developer",
        "PHP Developer",
        "Mobile Application Developer",
        "React Native Developer",
        "Android Developer",
        "iOS Developer",
      ],
    },
    {
      department: "AI & Data",
      roles: [
        "AI Engineer",
        "Machine Learning Engineer",
        "Generative AI Developer",
        "Data Engineer",
      ],
    },
    {
      department: "Telecom Engineering",
      roles: [
        "SMPP Developer",
        "SMS Gateway Developer",
        "Telecom Software Engineer",
        "Voice Platform Developer",
      ],
    },
    {
      department: "Design",
      roles: [
        "UI/UX Designer",
        "Graphic Designer",
        "Motion Graphics Designer",
      ],
    },
    {
      department: "Marketing",
      roles: [
        "Digital Marketing Executive",
        "SEO Specialist",
        "Content Writer",
        "Social Media Manager",
      ],
    },
    {
      department: "Other",
      roles: [
        "Business Development Executive",
        "Project Manager",
        "QA Engineer",
        "DevOps Engineer",
      ],
    },
  ],
  internshipCategories: [
    "Web Development Intern",
    "Frontend Development Intern",
    "Backend Development Intern",
    "Python Development Intern",
    "AI/ML Intern",
    "UI/UX Design Intern",
    "Digital Marketing Intern",
    "Graphic Design Intern",
  ],
} as const;
