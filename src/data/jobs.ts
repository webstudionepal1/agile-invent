import type { JobPosting } from "@/types";

/**
 * Approved active job vacancies.
 */
export const jobsData: JobPosting[] = [
  {
    slug: "react-native-developer",
    title: "React Native Developer",
    department: "Software Engineering",
    employmentType: "Full-time",
    experience: "1–3 years",
    location: "Rohini, Delhi, India",
    workArrangement: "On-site",
    datePosted: "2026-12-23",
    shortDescription:
      "Build and maintain cross-platform iOS and Android mobile applications using React Native, TypeScript, and modern REST/WebSocket APIs.",
    description:
      "We are looking for a React Native Developer with 1–3 years of hands-on experience to join our on-site engineering team in Rohini, Delhi. You will architect, build, and optimize cross-platform mobile applications for client and internal product initiatives, working closely with backend, UI/UX, and QA engineers.",
    responsibilities: [
      "Develop clean, maintainable cross-platform mobile applications for iOS and Android using React Native and TypeScript.",
      "Integrate RESTful APIs, WebSockets, push notifications (FCM/APNs), and secure local storage.",
      "Collaborate with UI/UX designers to implement responsive layouts, smooth navigation, and 60fps interactions.",
      "Diagnose and resolve platform-specific bugs, memory leaks, and performance bottlenecks across Android and iOS builds.",
      "Prepare and manage release builds for Google Play Store and Apple App Store.",
    ],
    requiredSkills: [
      "1–3 years of professional experience in React Native mobile application development",
      "Strong proficiency in JavaScript (ES6+) and TypeScript",
      "Experience with React Navigation, state management (Redux Toolkit / Zustand / React Query), and hooks",
      "Hands-on experience integrating REST APIs, authentication flows, and third-party native SDKs",
      "Familiarity with Android Studio, Xcode, Gradle, and mobile build/signing workflows",
    ],
    preferredQualifications: [
      "Experience with native Android (Kotlin/Java) or iOS (Swift) modules",
      "Understanding of offline-first data caching and background sync",
      "Experience with Git workflows, code reviews, and CI/CD mobile pipelines",
    ],
    educationRequirements:
      "Bachelor's degree in Computer Science, Engineering, or equivalent practical software development experience.",
    isApprovedOpen: true,
  },
  {
    slug: "mern-stack-developer",
    title: "MERN Stack Developer",
    department: "Software Engineering",
    employmentType: "Full-time",
    experience: "1–3 years",
    location: "Rohini, Delhi, India",
    workArrangement: "On-site",
    datePosted: "2026-12-23",
    shortDescription:
      "Engineer full-stack web applications, scalable REST APIs, and database architectures using MongoDB, Express.js, React, and Node.js.",
    description:
      "We are seeking a MERN Stack Developer with 1–3 years of experience to join our on-site engineering team in Rohini, Delhi. You will work end-to-end across React/Next.js frontends, Node.js/Express.js backend services, and MongoDB/PostgreSQL data layers to deliver reliable web applications and enterprise platforms.",
    responsibilities: [
      "Design and develop responsive frontend interfaces using React, Next.js, TypeScript, and Tailwind CSS.",
      "Build modular, secure backend services and RESTful APIs using Node.js and Express.js.",
      "Model schemas, indexes, and aggregation pipelines in MongoDB (and relational databases where required).",
      "Implement role-based authentication, authorization, input validation, and structured error handling.",
      "Collaborate in sprint planning, code reviews, and production deployment workflows.",
    ],
    requiredSkills: [
      "1–3 years of hands-on full-stack experience with MongoDB, Express.js, React, and Node.js",
      "Strong command of JavaScript/TypeScript across both frontend and backend",
      "Experience designing REST APIs, JWT/session authentication, and middleware",
      "Proficiency with Git, debugging tools, and responsive CSS/Tailwind CSS",
      "Understanding of database indexing, query optimization, and security best practices",
    ],
    preferredQualifications: [
      "Experience with Next.js App Router and server-side rendering",
      "Familiarity with Redis caching, message queues, or Docker containers",
      "Exposure to AWS or Linux server deployment workflows",
    ],
    educationRequirements:
      "Bachelor's degree in Computer Science, IT, or equivalent demonstrated project experience.",
    isApprovedOpen: true,
  },
];

export function getApprovedJobs(): JobPosting[] {
  return jobsData.filter((job) => job.isApprovedOpen);
}

export function getJobBySlug(slug: string): JobPosting | undefined {
  return jobsData.find((job) => job.slug === slug && job.isApprovedOpen);
}
