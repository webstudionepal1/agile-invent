export type DivisionId =
  | "digital-engineering"
  | "telecom-engineering"
  | "ai-systems";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  division: DivisionId;
  tagline: string;
  summary: string;
  intro: string;
  iconName: string;
  accentColor: "blue" | "violet" | "cyan";
  featuredOnHome?: boolean;
  bentoSpan?: "wide" | "tall" | "normal";
  challenges: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  features: string[];
  techStack: string[];
  architectureSteps: {
    label: string;
    detail: string;
  }[];
  useCases: {
    industry: string;
    scenario: string;
  }[];
  processSteps: {
    phase: string;
    description: string;
  }[];
  relatedSlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface SolutionItem {
  slug: string;
  title: string;
  division: DivisionId;
  tagline: string;
  summary: string;
  overview: string;
  architectureNodes: {
    step: string;
    title: string;
    description: string;
  }[];
  capabilities: string[];
  integrations: string[];
  scalabilityAndSecurity: {
    title: string;
    detail: string;
  }[];
  businessApplications: string[];
  relatedServiceSlugs: string[];
}

export interface IndustryItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  challenges: string[];
  softwareRequirements: string[];
  proposedSolutions: {
    title: string;
    description: string;
  }[];
  useCases: string[];
  recommendedServices: string[];
}

export interface TechnologyCategory {
  id: string;
  name: string;
  division: string;
  description: string;
  items: {
    name: string;
    role: string;
    logoSrc?: string;
    iconName?: string;
  }[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  division: DivisionId;
  summary: string;
  overview: string;
  challenge: string;
  solution: string;
  architecture: string[];
  technologies: string[];
  results: string[];
  screenshots?: {
    src: string;
    alt: string;
    caption?: string;
  }[];
}

export interface JobPosting {
  slug: string;
  title: string;
  department: string;
  employmentType: "Full-time" | "Part-time" | "Contract";
  experience: string;
  location: string;
  workArrangement: "On-site" | "Hybrid" | "Remote";
  datePosted: string;
  applicationDeadline?: string;
  shortDescription: string;
  description: string;
  responsibilities: string[];
  requiredSkills: string[];
  preferredQualifications: string[];
  educationRequirements?: string;
  benefits?: string[];
  isApprovedOpen: boolean;
}

export interface InternshipPosting {
  slug: string;
  title: string;
  department: string;
  duration: string;
  location: string;
  workArrangement: "On-site" | "Hybrid" | "Remote";
  datePosted: string;
  applicationDeadline?: string;
  shortDescription: string;
  description: string;
  learningOutcomes: string[];
  requiredSkills: string[];
  isApprovedOpen: boolean;
}

export interface InsightArticle {
  slug: string;
  title: string;
  category:
    | "Software Development"
    | "Artificial Intelligence"
    | "CPaaS & Telecom"
    | "A2P Messaging"
    | "SMS Switching"
    | "Cloud Engineering"
    | "SaaS Development"
    | "Digital Transformation";
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  featured?: boolean;
  author?: {
    name: string;
    role: string;
  };
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  tags: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
