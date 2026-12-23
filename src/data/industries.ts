import type { IndustryItem } from "@/types";

export const industriesData: IndustryItem[] = [
  {
    slug: "telecom",
    title: "Telecommunications",
    shortTitle: "Telecom",
    tagline: "Carrier-grade messaging, switching, and CPaaS platforms built for high throughput.",
    summary:
      "We engineer SMPP gateways, SMS switching hubs, CPaaS platforms, and voice routing systems for telecom operators and aggregators.",
    challenges: [
      "Managing bursty A2P traffic across multiple upstream suppliers without latency spikes",
      "Enforcing regional regulatory compliance and sender ID rules in real time",
      "Tracking per-route delivery quality and margin leakage across thousands of prefixes",
    ],
    softwareRequirements: [
      "High-concurrency SMPP v3.4/5.0 & HTTP APIs",
      "Automated LCR, quality routing, and circuit-breaker failover",
      "Real-time CDR generation, wallet billing, and DLR analytics",
    ],
    proposedSolutions: [
      {
        title: "Custom CPaaS & Reseller Platforms",
        description: "Multi-tenant messaging and voice portals with developer APIs and billing.",
      },
      {
        title: "Intelligent SMS Switching Core",
        description: "Prefix-based routing, TPS throttling, and automatic supplier failover.",
      },
    ],
    useCases: [
      "Wholesale A2P SMS hub and aggregator switching",
      "Enterprise SMS & Voice API gateway",
      "AI-assisted anomaly detection on carrier routes",
    ],
    recommendedServices: ["cpaas-development", "sms-switching-development", "smpp-development", "voice-platform-development"],
  },
  {
    slug: "fintech",
    title: "Fintech",
    shortTitle: "Fintech",
    tagline: "Secure, auditable financial software and instant transactional communication pipelines.",
    summary:
      "From back-office reconciliation consoles to ultra-reliable OTP and alert delivery, we build dependable fintech infrastructure.",
    challenges: [
      "Strict security, audit logging, and data integrity expectations",
      "Zero tolerance for delayed OTPs or missed transaction alerts",
      "Integrating with multiple payment, KYC, and banking APIs",
    ],
    softwareRequirements: [
      "ACID-compliant transaction ledgers and immutable audit logs",
      "Priority-lane A2P OTP delivery with carrier failover",
      "Role-based access control and encrypted data flows",
    ],
    proposedSolutions: [
      {
        title: "Financial Operations & Portals",
        description: "Custom onboarding, reconciliation, and compliance dashboards.",
      },
      {
        title: "High-Reliability OTP & Alert Hub",
        description: "Multi-route A2P messaging ensuring sub-second verification delivery.",
      },
    ],
    useCases: [
      "Digital lending & KYC workflow portals",
      "Transaction alert & 2FA messaging hubs",
      "Anomaly detection for suspicious activity",
    ],
    recommendedServices: ["custom-software-development", "a2p-messaging-development", "ai-ml-development"],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    shortTitle: "Healthcare",
    tagline: "Patient-centric digital portals, mobile apps, and automated appointment communication.",
    summary:
      "We build intuitive healthcare web and mobile applications paired with automated SMS and voice patient reminders.",
    challenges: [
      "Fragmented scheduling and patient record workflows",
      "High appointment no-show rates without automated reminders",
      "Need for accessible, mobile-friendly interfaces for diverse patients",
    ],
    softwareRequirements: [
      "Role-scoped patient, doctor, and clinic portals",
      "Automated SMS/voice appointment confirmations and follow-ups",
      "Encrypted document handling and audit trails",
    ],
    proposedSolutions: [
      {
        title: "Clinic & Telehealth Platforms",
        description: "Appointment scheduling, digital prescriptions, and patient portals.",
      },
      {
        title: "Patient Communication Automation",
        description: "Multilingual SMS and IVR reminder workflows.",
      },
    ],
    useCases: [
      "Teleconsultation web & mobile apps",
      "Diagnostic lab report portals with instant SMS alerts",
      "AI-assisted internal clinical knowledge search",
    ],
    recommendedServices: ["mobile-app-development", "web-development", "voice-platform-development"],
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    shortTitle: "E-commerce",
    tagline: "Fast storefronts, omnichannel inventory sync, and automated customer messaging.",
    summary:
      "Engineering sub-second digital storefronts, custom checkout flows, and order lifecycle notifications.",
    challenges: [
      "Slow mobile storefronts hurting conversion and ad ROI",
      "Inventory sync delays across warehouses and sales channels",
      "Cart abandonment and lack of real-time order status updates",
    ],
    softwareRequirements: [
      "Edge-cached Next.js storefronts with instant search",
      "Payment gateway, shipping, and ERP integrations",
      "Automated order, dispatch, and promotional SMS/voice alerts",
    ],
    proposedSolutions: [
      {
        title: "Headless Commerce Platforms",
        description: "Custom storefronts and B2B wholesale ordering portals.",
      },
      {
        title: "Order & Engagement Messaging",
        description: "Real-time COD verification, shipping updates, and campaigns.",
      },
    ],
    useCases: [
      "D2C brand storefronts and mobile shopping apps",
      "B2B distributor ordering portals",
      "AI product discovery and support assistants",
    ],
    recommendedServices: ["ecommerce-development", "mobile-app-development", "digital-marketing"],
  },
  {
    slug: "education",
    title: "Education & EdTech",
    shortTitle: "Education",
    tagline: "Interactive learning platforms, campus management portals, and instant parent communication.",
    summary:
      "Scalable LMS platforms, student portals, and automated institutional messaging systems.",
    challenges: [
      "Peak concurrency spikes during exams, admissions, and result announcements",
      "Keeping parents and students informed reliably across mobile and SMS",
      "Managing multi-campus administrative workflows",
    ],
    softwareRequirements: [
      "Auto-scaling web and mobile learning portals",
      "Bulk & transactional SMS for attendance, fees, and notices",
      "AI-powered study assistants and content search",
    ],
    proposedSolutions: [
      {
        title: "Custom LMS & Campus Portals",
        description: "Course delivery, assessments, and administrative dashboards.",
      },
      {
        title: "Campus Alert & Broadcast Systems",
        description: "Reliable SMS and voice broadcasts for institutions.",
      },
    ],
    useCases: [
      "Online coaching & assessment platforms",
      "University admissions & fee portals",
      "RAG-based course material assistants",
    ],
    recommendedServices: ["web-development", "mobile-app-development", "sms-software-development"],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    shortTitle: "Real Estate",
    tagline: "Property discovery platforms, CRM workflows, and privacy-preserving lead communication.",
    summary:
      "High-performance property portals, broker apps, and masked voice/SMS lead routing.",
    challenges: [
      "Slow, media-heavy property listings hurting mobile bounce rates",
      "Lead leakage when inquiries aren't routed to agents immediately",
      "Protecting buyer and agent phone privacy during initial calls",
    ],
    softwareRequirements: [
      "Fast, SEO-optimized property search with map & filter UX",
      "Instant CRM lead capture with SMS/voice triggers",
      "Number masking and call tracking for sales teams",
    ],
    proposedSolutions: [
      {
        title: "Property Portals & Agent Apps",
        description: "Interactive listings, virtual tour embeds, and lead CRMs.",
      },
      {
        title: "Masked Voice & Instant Alerts",
        description: "Connect buyers and agents securely with call analytics.",
      },
    ],
    useCases: [
      "Developer project showcase & booking portals",
      "Broker lead management mobile apps",
      "Automated site-visit SMS & voice reminders",
    ],
    recommendedServices: ["web-development", "voice-platform-development", "digital-marketing"],
  },
  {
    slug: "logistics",
    title: "Logistics & Supply Chain",
    shortTitle: "Logistics",
    tagline: "Real-time dispatch software, driver mobile apps, and automated delivery notifications.",
    summary:
      "Connect warehouses, fleets, and customers with custom tracking software and masked communication.",
    challenges: [
      "Poor visibility into last-mile delivery status and exceptions",
      "Offline dead zones disrupting driver mobile apps",
      "Coordinating calls between drivers and customers without exposing personal numbers",
    ],
    softwareRequirements: [
      "Offline-capable driver apps with proof-of-delivery capture",
      "Live dispatch consoles and route status webhooks",
      "Automated SMS delivery alerts and masked voice calling",
    ],
    proposedSolutions: [
      {
        title: "Fleet & Dispatch Platforms",
        description: "Real-time shipment tracking, manifests, and billing portals.",
      },
      {
        title: "Last-Mile Communication Layer",
        description: "OTP delivery verification and masked driver-customer calls.",
      },
    ],
    useCases: [
      "Last-mile courier tracking & POD apps",
      "Warehouse inventory & dispatch automation",
      "Predictive ETA and delay alerting",
    ],
    recommendedServices: ["custom-software-development", "mobile-app-development", "voice-platform-development"],
  },
  {
    slug: "saas",
    title: "SaaS & Technology",
    shortTitle: "SaaS",
    tagline: "Multi-tenant product engineering, embedded AI copilots, and developer-first APIs.",
    summary:
      "We partner with SaaS founders and product teams to architect, build, and scale cloud software.",
    challenges: [
      "Balancing rapid feature shipping with clean multi-tenant architecture",
      "Integrating AI workflows without compromising tenant data isolation",
      "Scaling engineering capacity quickly with vetted specialists",
    ],
    softwareRequirements: [
      "Clean multi-tenant schemas, RBAC, and billing hooks",
      "High-speed React/Next.js product interfaces",
      "Embedded AI assistants and automated notification pipelines",
    ],
    proposedSolutions: [
      {
        title: "Full-Lifecycle SaaS Engineering",
        description: "From MVP architecture to enterprise SSO and scale.",
      },
      {
        title: "Embedded AI & Messaging",
        description: "Add RAG copilots and transactional SMS/email natively.",
      },
    ],
    useCases: [
      "B2B workflow and analytics SaaS platforms",
      "API-first developer tools and dashboards",
      "Dedicated engineering pods for product roadmaps",
    ],
    recommendedServices: ["saas-development", "generative-ai-development", "dedicated-developer-hiring"],
  },
  {
    slug: "enterprise",
    title: "Enterprise Organizations",
    shortTitle: "Enterprise",
    tagline: "Legacy modernization, internal platforms, and secure AI knowledge systems.",
    summary:
      "Empowering large organizations with cohesive software, cloud automation, and intelligent internal tools.",
    challenges: [
      "Data trapped across legacy databases and departmental spreadsheets",
      "Strict security, governance, and uptime expectations",
      "Slow internal knowledge discovery across thousands of documents",
    ],
    softwareRequirements: [
      "SSO-integrated internal web and mobile platforms",
      "Incremental legacy-to-cloud migration",
      "Permission-aware RAG knowledge assistants",
    ],
    proposedSolutions: [
      {
        title: "Enterprise Application Modernization",
        description: "Modular cloud systems replacing brittle legacy tools.",
      },
      {
        title: "Private Enterprise AI Assistants",
        description: "Search SOPs, policies, and reports with grounded citations.",
      },
    ],
    useCases: [
      "Internal operations & approval portals",
      "Cloud & DevOps standardization",
      "Enterprise AI document & support automation",
    ],
    recommendedServices: ["enterprise-software-development", "cloud-devops", "generative-ai-development"],
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return industriesData.find((i) => i.slug === slug);
}
