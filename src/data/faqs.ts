import type { FaqItem } from "@/types";
import { companyConfig } from "@/config/company";

export const recruitmentFaqs: FaqItem[] = [
  {
    question: "How can I apply for a job at Agile Invent?",
    answer:
      "When active vacancies are listed on our Careers page, click 'View Details' or 'Apply Now' on the relevant role to submit your application and resume. If no active openings match your profile, you can submit your resume through our General Resume Submission page.",
  },
  {
    question: "Can I apply without an active job opening?",
    answer:
      "Yes. We welcome profiles from talented engineers, designers, telecom specialists, and marketers year-round. Use our Submit Your Resume page (/careers/submit-resume) to share your background for future opportunities.",
  },
  {
    question: "Can freshers apply?",
    answer:
      "Yes, freshers and early-career graduates can submit their profiles for entry-level roles or internship consideration when opportunities open, or share their portfolio and resume for our recruitment team to review.",
  },
  {
    question: "Do you offer internships?",
    answer:
      "We publish confirmed internship openings in the Internship Opportunities section on our Careers page. When no active internships are open, you can still register general internship interest through our submission form.",
  },
  {
    question: "Can I apply remotely?",
    answer:
      "Work arrangement (On-site at our Rohini, Delhi office, Hybrid, or Remote) is specified per approved job posting. You can also indicate your location and arrangement preference when submitting a general profile.",
  },
  {
    question: "What file formats are accepted for resumes?",
    answer:
      "Our application forms accept PDF (.pdf) and Microsoft Word (.doc, .docx) files up to 5 MB in size.",
  },
  {
    question: "How can I contact the recruitment team?",
    answer: `You can reach our recruitment team directly at ${companyConfig.emails.careers} for career and hiring-related enquiries.`,
  },
  {
    question: "Can I update an existing application?",
    answer: `If you need to share an updated resume or additional portfolio links after submitting, please email ${companyConfig.emails.careers} with your full name and the role you applied for.`,
  },
  {
    question: "What happens after applying?",
    answer:
      "Once a backend-connected submission is received, our recruitment team reviews your resume and portfolio against active or upcoming requirements and reaches out directly if there is a strong fit.",
  },
  {
    question: "Can I apply for multiple positions?",
    answer:
      "Yes, if your skills genuinely align with more than one open role, you may apply to each relevant position or submit a general profile highlighting your primary areas of expertise.",
  },
];
