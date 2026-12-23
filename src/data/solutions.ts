import type { SolutionItem } from "@/types";

export const solutionsData: SolutionItem[] = [
  {
    slug: "enterprise-software",
    title: "Enterprise Software Solutions",
    division: "digital-engineering",
    tagline: "Unified operational platforms built for governance, multi-department workflows, and scale.",
    summary:
      "Replace fragmented spreadsheets and siloed tools with cohesive enterprise software tailored to your organization.",
    overview:
      "Enterprise teams need dependable systems that enforce access policies, automate approvals, and surface accurate executive reporting without slowing down daily operations.",
    architectureNodes: [
      { step: "01", title: "Identity & SSO", description: "SAML/OAuth2 authentication and granular RBAC." },
      { step: "02", title: "Workflow Core", description: "Configurable business rules and approval chains." },
      { step: "03", title: "Integration Hub", description: "Bi-directional sync with ERP, CRM, and billing." },
      { step: "04", title: "Audit & Analytics", description: "Immutable activity logs and live KPI dashboards." },
    ],
    capabilities: [
      "Multi-department role-based permissions",
      "Automated document & approval workflows",
      "Real-time operational reporting & exports",
      "High-availability database architecture",
    ],
    integrations: ["ERP Systems", "CRM Platforms", "SSO / Active Directory", "Payment & Tax APIs"],
    scalabilityAndSecurity: [
      { title: "Data Isolation", detail: "Strict tenant and department-level access boundaries." },
      { title: "Audit Readiness", detail: "Timestamped audit trails for sensitive state changes." },
      { title: "Horizontal Scale", detail: "Stateless API services behind load-balanced clusters." },
    ],
    businessApplications: [
      "Internal operations & resource management",
      "Vendor & procurement portals",
      "Compliance & incident tracking systems",
    ],
    relatedServiceSlugs: ["enterprise-software-development", "custom-software-development", "cloud-devops"],
  },
  {
    slug: "cpaas-platform",
    title: "CPaaS Platform Solution",
    division: "telecom-engineering",
    tagline: "Launch your own programmable communication platform with unified SMS, voice, and APIs.",
    summary:
      "A complete white-label-ready CPaaS blueprint with developer portals, tenant billing, and carrier routing.",
    overview:
      "Designed for telecom operators, messaging aggregators, and technology providers looking to offer programmable messaging and voice APIs to enterprise and developer customers.",
    architectureNodes: [
      { step: "01", title: "Developer & Tenant Portal", description: "API keys, webhooks, templates, and wallet top-ups." },
      { step: "02", title: "API & SMPP Ingestion", description: "High-concurrency REST endpoints and SMPP server binds." },
      { step: "03", title: "Queue & Billing Engine", description: "Priority lanes, credit checks, and rate-card metering." },
      { step: "04", title: "Carrier Switching", description: "Multi-supplier routing, failover, and DLR processing." },
    ],
    capabilities: [
      "Unified REST APIs & SMPP v3.4/5.0",
      "Multi-tier reseller & sub-account management",
      "Real-time wallet & prepaid/postpaid billing",
      "Live delivery analytics & webhook retries",
    ],
    integrations: ["Upstream SMSCs", "SIP Trunks", "Payment Gateways", "Webhook Consumers"],
    scalabilityAndSecurity: [
      { title: "Burst Resilience", detail: "Queue-backed ingestion absorbs traffic spikes gracefully." },
      { title: "API Security", detail: "Scoped API keys, IP allowlisting, and TLS encryption." },
      { title: "Tenant Isolation", detail: "Strict separation of balances, logs, and sender IDs." },
    ],
    businessApplications: [
      "Telecom aggregator CPaaS launch",
      "Enterprise internal communication hub",
      "SaaS-embedded messaging infrastructure",
    ],
    relatedServiceSlugs: ["cpaas-development", "sms-switching-development", "voice-platform-development"],
  },
  {
    slug: "a2p-messaging",
    title: "A2P Messaging Solution",
    division: "telecom-engineering",
    tagline: "Mission-critical OTP, verification, and transactional messaging engineered for sub-second speed.",
    summary:
      "Dedicated priority routing, compliance filtering, and fallback pipelines for Application-to-Person traffic.",
    overview:
      "A2P messaging powers user authentication, financial alerts, and operational notifications. Our solution separates time-sensitive OTP traffic from bulk campaigns and monitors route health continuously.",
    architectureNodes: [
      { step: "01", title: "App Trigger", description: "Low-latency REST call from web/mobile backend." },
      { step: "02", title: "Compliance & Template Check", description: "Sender ID and regional template validation." },
      { step: "03", title: "Priority OTP Queue", description: "Isolated fast-lane workers bypassing bulk queues." },
      { step: "04", title: "Smart Route & Fallback", description: "Primary carrier dispatch with automatic secondary failover." },
    ],
    capabilities: [
      "Dedicated OTP priority lanes",
      "Regional compliance & DLT template matching",
      "Automatic multi-channel or multi-carrier fallback",
      "Per-route latency & conversion tracking",
    ],
    integrations: ["Auth Systems", "Banking Cores", "E-commerce Engines", "Upstream Carriers"],
    scalabilityAndSecurity: [
      { title: "Low Latency", detail: "Optimized worker pools for sub-second queue handoff." },
      { title: "PII Protection", detail: "Configurable message body masking in logs." },
      { title: "High Availability", detail: "Active-active queue workers across nodes." },
    ],
    businessApplications: [
      "Two-factor authentication (2FA / OTP)",
      "Real-time banking & payment alerts",
      "Delivery & appointment confirmations",
    ],
    relatedServiceSlugs: ["a2p-messaging-development", "sms-gateway-development", "cpaas-development"],
  },
  {
    slug: "bulk-sms-platform",
    title: "Bulk SMS Platform Solution",
    division: "telecom-engineering",
    tagline: "High-volume campaign orchestration, contact segmentation, and real-time delivery reporting.",
    summary:
      "Enterprise-ready bulk SMS web platform and API suite built for high-throughput promotional and informational traffic.",
    overview:
      "Built for messaging providers and enterprises running large-scale customer outreach, featuring fast file imports, accurate multipart encoding, and live campaign analytics.",
    architectureNodes: [
      { step: "01", title: "Campaign Builder", description: "Audience segmentation, personalization, and scheduling." },
      { step: "02", title: "Encoding & Costing", description: "GSM-7/UCS-2 part calculation and credit reservation." },
      { step: "03", title: "Rate-Controlled Dispatch", description: "Smooth TPS pacing aligned with carrier limits." },
      { step: "04", title: "DLR Analytics", description: "Live delivered, pending, and failed breakdowns." },
    ],
    capabilities: [
      "Large CSV/XLSX contact list ingestion",
      "Dynamic merge fields & URL tracking readiness",
      "Scheduled & timezone-aware campaigns",
      "Opt-out & DND suppression filtering",
    ],
    integrations: ["CRM Contact Lists", "SMPP Gateways", "HTTP Aggregators", "Billing Systems"],
    scalabilityAndSecurity: [
      { title: "Chunked Processing", detail: "Stream millions of rows without blocking the web UI." },
      { title: "Credit Integrity", detail: "Atomic balance reservations prevent overspending." },
      { title: "Access Controls", detail: "Reseller and sub-user permission hierarchies." },
    ],
    businessApplications: [
      "Retail & e-commerce promotions",
      "Educational & institutional broadcasts",
      "Reseller SMS SaaS businesses",
    ],
    relatedServiceSlugs: ["sms-software-development", "sms-gateway-development", "cpaas-development"],
  },
  {
    slug: "sms-switching",
    title: "SMS Switching Solution",
    division: "telecom-engineering",
    tagline: "Intelligent least-cost routing, vendor scoring, and automated failover for wholesale SMS.",
    summary:
      "Carrier-grade SMS switching core built for aggregators managing multi-vendor routes and margins.",
    overview:
      "Maximize delivery rates and protect margins with an automated switching engine that evaluates prefix rates, supplier TPS capacity, and live DLR quality on every message.",
    architectureNodes: [
      { step: "01", title: "SMPP / HTTP Ingress", description: "Accept client binds with per-account TPS rules." },
      { step: "02", title: "Prefix & LCR Lookup", description: "In-memory MCC/MNC & number prefix matching." },
      { step: "03", title: "Quality & Failover", description: "Circuit breakers reroute around degraded vendors." },
      { step: "04", title: "CDR & Margin Engine", description: "Real-time buy/sell cost reconciliation." },
    ],
    capabilities: [
      "Least-Cost Routing (LCR) & quality-weighted routing",
      "Automated circuit breakers on DLR drops",
      "Supplier rate-card import & margin protection",
      "HLR / MNP lookup integration hooks",
    ],
    integrations: ["Upstream SMSCs", "Downstream ESMEs", "MNP/HLR APIs", "Billing & CDR Exports"],
    scalabilityAndSecurity: [
      { title: "In-Memory Speed", detail: "Redis-backed routing tables for millisecond decisions." },
      { title: "Bind Isolation", detail: "Per-customer and per-vendor connection pools." },
      { title: "Audit Logs", detail: "Full trace of route selection and fallback events." },
    ],
    businessApplications: [
      "Wholesale A2P SMS hubs",
      "Regional telecom aggregators",
      "Multi-carrier enterprise routing",
    ],
    relatedServiceSlugs: ["sms-switching-development", "smpp-development", "sms-gateway-development"],
  },
  {
    slug: "voice-communication",
    title: "Voice Communication Solution",
    division: "telecom-engineering",
    tagline: "Programmable voice, dynamic IVR, and SIP-connected call orchestration.",
    summary:
      "Modernize business telephony with cloud IVR, call masking, voice OTPs, and CRM-connected call workflows.",
    overview:
      "Bridge traditional SIP telecom trunks with modern web applications—enabling programmable call flows, automated voice notifications, and full call analytics.",
    architectureNodes: [
      { step: "01", title: "Voice API & Studio", description: "Trigger calls and design IVR trees." },
      { step: "02", title: "Call State Engine", description: "Handle DTMF input, transfers, and webhooks." },
      { step: "03", title: "SIP & Media Layer", description: "Trunk routing, bridging, and encrypted recording." },
      { step: "04", title: "CDR & Insights", description: "Call logs, duration billing, and quality metrics." },
    ],
    capabilities: [
      "Multi-level IVR & DTMF routing",
      "Privacy-preserving number masking",
      "Automated voice OTP & reminder calls",
      "Real-time call status webhooks",
    ],
    integrations: ["SIP Trunks", "CRM Systems", "AI Transcription", "Billing Engines"],
    scalabilityAndSecurity: [
      { title: "Trunk Redundancy", detail: "Automatic failover across SIP providers." },
      { title: "Encrypted Media", detail: "Secure recording storage with access-controlled URLs." },
      { title: "Low Jitter Control", detail: "Optimized signaling and media routing." },
    ],
    businessApplications: [
      "Logistics & ride-hailing number masking",
      "Customer support IVR & call routing",
      "Voice verification & alerts",
    ],
    relatedServiceSlugs: ["voice-platform-development", "cpaas-development", "generative-ai-development"],
  },
  {
    slug: "saas-platform",
    title: "SaaS Platform Solution",
    division: "digital-engineering",
    tagline: "End-to-end multi-tenant SaaS architecture designed for rapid iteration and enterprise readiness.",
    summary:
      "Launch subscription software with clean tenant isolation, metering, SSO readiness, and modern UX.",
    overview:
      "We help founders and enterprises turn domain expertise into scalable SaaS products—covering everything from multi-tenant database design to subscription lifecycle management.",
    architectureNodes: [
      { step: "01", title: "Web App & Marketing", description: "High-converting landing pages + workspace UI." },
      { step: "02", title: "Tenancy & Auth", description: "Organizations, roles, and SSO readiness." },
      { step: "03", title: "Billing & Metering", description: "Subscription tiers, seats, and usage events." },
      { step: "04", title: "Async & Telemetry", description: "Background jobs, webhooks, and product analytics." },
    ],
    capabilities: [
      "Multi-tenant data isolation",
      "Subscription & usage-based billing hooks",
      "Self-serve onboarding & team invites",
      "Public developer APIs & webhooks",
    ],
    integrations: ["Stripe / Razorpay", "Email & SMS APIs", "Analytics", "SSO Providers"],
    scalabilityAndSecurity: [
      { title: "Tenant Safety", detail: "Strict query scoping prevents cross-tenant leakage." },
      { title: "Modular Growth", detail: "Add new modules without monolithic rewrites." },
      { title: "Observability", detail: "Per-tenant usage and error diagnostics." },
    ],
    businessApplications: [
      "Vertical B2B SaaS products",
      "Developer & API-first platforms",
      "White-label partner portals",
    ],
    relatedServiceSlugs: ["saas-development", "web-development", "ui-ux-design"],
  },
  {
    slug: "ai-automation",
    title: "AI Automation Solution",
    division: "ai-systems",
    tagline: "Agentic workflows, enterprise RAG, and intelligent automation embedded in your operations.",
    summary:
      "Automate knowledge retrieval, ticket triage, document extraction, and multi-step business workflows.",
    overview:
      "Move beyond standalone chatbots. Our AI Automation solution connects foundation models and vector search directly to your internal APIs and databases with human-in-the-loop controls.",
    architectureNodes: [
      { step: "01", title: "Knowledge & Events", description: "Ingest documents, tickets, and operational feeds." },
      { step: "02", title: "Vector & Hybrid Search", description: "Retrieve grounded context with permission filters." },
      { step: "03", title: "Agentic Orchestration", description: "Execute tool calls, drafts, and validations." },
      { step: "04", title: "Human Review & Audit", description: "Approval checkpoints and full action logs." },
    ],
    capabilities: [
      "Citation-grounded RAG assistants",
      "Automated document parsing & classification",
      "Tool-calling workflow agents",
      "Anomaly detection & smart alerts",
    ],
    integrations: ["Internal REST APIs", "Document Stores", "Ticketing / CRM", "Vector DBs"],
    scalabilityAndSecurity: [
      { title: "Permission-Aware RAG", detail: "Users only retrieve authorized knowledge." },
      { title: "Guardrails", detail: "Schema-validated tool outputs and PII filtering." },
      { title: "Cost Control", detail: "Semantic caching and model tier routing." },
    ],
    businessApplications: [
      "Internal engineering & ops copilots",
      "Automated customer support triage",
      "Invoice & contract data extraction",
    ],
    relatedServiceSlugs: ["generative-ai-development", "ai-ml-development", "enterprise-software-development"],
  },
  {
    slug: "digital-transformation",
    title: "Digital Transformation Solution",
    division: "digital-engineering",
    tagline: "Modernize legacy systems, unify data silos, and migrate to resilient cloud architectures.",
    summary:
      "Structured modernization from monolithic, manual processes to modern cloud-native digital platforms.",
    overview:
      "Digital transformation succeeds when technology aligns with operational reality. We partner with organizations to audit legacy bottlenecks, modernize core software, and upskill workflows.",
    architectureNodes: [
      { step: "01", title: "Systems & Process Audit", description: "Identify manual friction and legacy risks." },
      { step: "02", title: "API & Data Unification", description: "Connect siloed tools into a clean data layer." },
      { step: "03", title: "Incremental Modernization", description: "Replace legacy modules with zero-downtime cutovers." },
      { step: "04", title: "Cloud & Automation", description: "Containerize workloads and automate reporting." },
    ],
    capabilities: [
      "Legacy monolith decomposition",
      "Cloud migration & DevOps automation",
      "Unified executive & operational portals",
      "Automated communication & AI workflows",
    ],
    integrations: ["Legacy Databases", "ERP / Accounting", "Cloud Providers", "Messaging APIs"],
    scalabilityAndSecurity: [
      { title: "Risk Mitigation", detail: "Phased rollouts with parallel validation." },
      { title: "Security Uplift", detail: "Modern auth, TLS, and encrypted storage." },
      { title: "Long-Term Support", detail: "Documentation and ongoing engineering partnership." },
    ],
    businessApplications: [
      "Replacing spreadsheet-based operations",
      "Modernizing desktop legacy software to web/cloud",
      "Unifying multi-branch business reporting",
    ],
    relatedServiceSlugs: ["enterprise-software-development", "cloud-devops", "custom-software-development"],
  },
];

export function getSolutionBySlug(slug: string): SolutionItem | undefined {
  return solutionsData.find((s) => s.slug === slug);
}
