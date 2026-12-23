import type { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    division: "digital-engineering",
    tagline: "Purpose-built software systems engineered around your exact business logic.",
    summary:
      "End-to-end architecture, engineering, and modernization of bespoke software tailored to complex operational workflows.",
    intro:
      "Off-the-shelf tools force businesses to adapt to rigid templates. Agile Invent engineers custom software platforms designed around your domain rules, security boundaries, and long-term scalability goals.",
    iconName: "Code2",
    accentColor: "blue",
    featuredOnHome: true,
    bentoSpan: "wide",
    challenges: [
      "Disconnected legacy tools creating manual data silos and operational bottlenecks",
      "Inflexible SaaS subscriptions that cannot model specialized business workflows",
      "Performance degradation as transaction volume and user concurrency grow",
    ],
    capabilities: [
      {
        title: "Domain-Driven System Architecture",
        description:
          "Modular backend and frontend boundaries built for maintainability and clean evolution.",
      },
      {
        title: "API & Legacy System Integration",
        description:
          "Reliable synchronization with existing ERPs, payment gateways, and third-party services.",
      },
      {
        title: "Role-Based Access & Auditability",
        description:
          "Granular permissions, encrypted data flows, and traceable operational logs.",
      },
    ],
    features: [
      "Clean modular TypeScript & Python codebases",
      "Automated test suites and CI/CD pipelines",
      "High-availability database modeling",
      "Comprehensive technical documentation",
    ],
    techStack: ["TypeScript", "Next.js", "Node.js", "Python", "PostgreSQL", "Redis", "Docker", "AWS"],
    architectureSteps: [
      { label: "Client Interfaces", detail: "Web portals, admin consoles & mobile apps" },
      { label: "API & Auth Layer", detail: "REST/GraphQL gateways with RBAC" },
      { label: "Domain Services", detail: "Modular business logic & event workers" },
      { label: "Data & Observability", detail: "ACID storage, caching & telemetry" },
    ],
    useCases: [
      {
        industry: "Logistics & Operations",
        scenario: "Custom dispatch, fleet tracking, and automated invoicing portals.",
      },
      {
        industry: "Enterprise",
        scenario: "Internal workflow automation replacing spreadsheet-driven approvals.",
      },
    ],
    processSteps: [
      { phase: "Discovery", description: "Map domain entities, bottlenecks, and integration points." },
      { phase: "Architecture", description: "Define data models, API contracts, and security boundaries." },
      { phase: "Iterative Delivery", description: "Sprint-based engineering with continuous staging previews." },
      { phase: "Hardening & Launch", description: "Load testing, security review, and production rollout." },
    ],
    relatedSlugs: ["enterprise-software-development", "saas-development", "cloud-devops"],
    faqs: [
      {
        question: "Do we retain full source code ownership?",
        answer:
          "Yes. Custom software engagements are structured so your organization owns the repository, architecture documentation, and intellectual property upon delivery terms.",
      },
      {
        question: "Can you integrate with our existing ERP or accounting tools?",
        answer:
          "Yes. We design resilient API adapters and webhook pipelines to synchronize with existing enterprise systems.",
      },
    ],
  },
  {
    slug: "web-development",
    title: "Web & Web Application Development",
    shortTitle: "Web Development",
    division: "digital-engineering",
    tagline: "Fast, accessible, and conversion-ready web platforms engineered with modern React and Next.js.",
    summary:
      "Corporate websites, interactive portals, and complex browser-based web applications built for speed and SEO.",
    intro:
      "Your web presence and browser applications are often the primary touchpoint for customers and partners. We engineer responsive, Core Web Vitals-optimized web platforms and rich interactive dashboards.",
    iconName: "Globe",
    accentColor: "blue",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Slow page loads hurting search rankings and user engagement",
      "Fragile frontends that break across mobile and desktop viewports",
      "Complex state-heavy dashboards feeling sluggish under real-time data",
    ],
    capabilities: [
      {
        title: "Next.js App Router Engineering",
        description: "Server-rendered performance combined with rich interactive client islands.",
      },
      {
        title: "Real-Time Web Dashboards",
        description: "WebSocket-powered operational consoles with responsive data visualization.",
      },
      {
        title: "Technical SEO & Accessibility",
        description: "Semantic markup, structured schema, and WCAG-conscious contrast and keyboard flows.",
      },
    ],
    features: [
      "Server Components for minimal client JavaScript",
      "Responsive mobile-first layouts",
      "Structured metadata and XML sitemaps",
      "Headless CMS & API integration readiness",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js"],
    architectureSteps: [
      { label: "Edge & CDN", detail: "Global caching & asset optimization" },
      { label: "SSR / App Router", detail: "Streaming HTML & metadata generation" },
      { label: "Interactive UI", detail: "Accessible React components & state" },
      { label: "Backend APIs", detail: "Secure data fetching & mutations" },
    ],
    useCases: [
      {
        industry: "B2B SaaS",
        scenario: "Customer-facing marketing sites paired with multi-tenant web consoles.",
      },
      {
        industry: "Fintech",
        scenario: "Real-time analytics portals with role-scoped reporting.",
      },
    ],
    processSteps: [
      { phase: "UX & IA", description: "Information architecture and responsive wireframing." },
      { phase: "Design System", description: "Reusable component tokens and typography scale." },
      { phase: "Frontend & API", description: "Type-safe Next.js implementation and integrations." },
      { phase: "Vitals Audit", description: "Lighthouse, accessibility, and cross-browser verification." },
    ],
    relatedSlugs: ["ui-ux-design", "saas-development", "ecommerce-development"],
    faqs: [
      {
        question: "Do you build both marketing websites and complex web applications?",
        answer:
          "Yes. We build high-converting corporate web platforms as well as data-intensive web applications and admin portals.",
      },
      {
        question: "How do you handle SEO for single-page or React-based sites?",
        answer:
          "We use Next.js server rendering and static generation so search engines receive complete semantic HTML, canonical URLs, and structured JSON-LD.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    division: "digital-engineering",
    tagline: "Native and cross-platform mobile apps built for reliability, offline resilience, and fluid UX.",
    summary:
      "iOS, Android, React Native, and Flutter applications engineered for consumer products and field operations.",
    intro:
      "Mobile experiences demand responsive gestures, low battery overhead, and dependable sync even on unstable networks. We craft native and cross-platform mobile applications backed by resilient APIs.",
    iconName: "Smartphone",
    accentColor: "blue",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Maintaining feature parity across iOS and Android without doubling engineering cost",
      "Handling intermittent connectivity in field or logistics environments",
      "Slow startup times and janky list scrolling on mid-range devices",
    ],
    capabilities: [
      {
        title: "Cross-Platform Excellence",
        description: "React Native and Flutter codebases with native module bridges where needed.",
      },
      {
        title: "Native iOS & Android",
        description: "Swift and Kotlin development for hardware-intensive or OS-deep workflows.",
      },
      {
        title: "Push, Auth & Offline Sync",
        description: "Biometric auth, local encrypted storage, and background notification pipelines.",
      },
    ],
    features: [
      "60fps gesture-driven navigation",
      "Secure token storage & certificate pinning readiness",
      "Push notifications & deep linking",
      "App Store & Play Store release readiness",
    ],
    techStack: ["React Native", "Flutter", "Swift", "Kotlin", "TypeScript", "REST / GraphQL"],
    architectureSteps: [
      { label: "Mobile Client", detail: "Native / React Native / Flutter UI" },
      { label: "Local Store", detail: "Offline-first cache & sync queue" },
      { label: "API Gateway", detail: "Authenticated mobile BFF endpoints" },
      { label: "Push & Telemetry", detail: "FCM/APNs delivery & crash diagnostics" },
    ],
    useCases: [
      {
        industry: "Healthcare",
        scenario: "Patient appointment, teleconsultation, and prescription tracking apps.",
      },
      {
        industry: "Logistics",
        scenario: "Driver proof-of-delivery apps with offline barcode scanning.",
      },
    ],
    processSteps: [
      { phase: "Product Flow", description: "Mobile-first user journeys and gesture prototyping." },
      { phase: "Core Build", description: "Component library, state management, and API sync." },
      { phase: "Device QA", description: "Testing across screen sizes, OS versions, and network states." },
      { phase: "Store Launch", description: "Build signing, store metadata, and release monitoring." },
    ],
    relatedSlugs: ["ui-ux-design", "custom-software-development", "cloud-devops"],
    faqs: [
      {
        question: "Should we choose React Native/Flutter or native Swift/Kotlin?",
        answer:
          "We recommend cross-platform (React Native or Flutter) when you want faster unified delivery across iOS and Android, and native Swift/Kotlin when deep OS hardware integration is critical.",
      },
    ],
  },
  {
    slug: "enterprise-software-development",
    title: "Enterprise Software Development",
    shortTitle: "Enterprise Software",
    division: "digital-engineering",
    tagline: "Mission-critical enterprise platforms engineered for security, auditability, and multi-department scale.",
    summary:
      "Robust internal systems, ERP/CRM extensions, and multi-region platforms built for operational continuity.",
    intro:
      "Enterprise organizations require software that integrates cleanly with existing identity providers, enforces strict compliance boundaries, and handles thousands of concurrent internal and external users.",
    iconName: "Building2",
    accentColor: "blue",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Fragmented legacy databases across regional or departmental units",
      "Strict access control, SSO, and audit logging requirements",
      "High risk of downtime during incremental system modernization",
    ],
    capabilities: [
      {
        title: "Enterprise Identity & Governance",
        description: "SSO/SAML/OAuth2 readiness, fine-grained RBAC, and immutable audit trails.",
      },
      {
        title: "Workflow & Approval Engines",
        description: "Configurable multi-stage approvals, SLA alerts, and reporting pipelines.",
      },
      {
        title: "Legacy Modernization",
        description: "Strangler-fig migration from monolithic systems to modular services.",
      },
    ],
    features: [
      "High-availability database clustering",
      "Automated reporting & export pipelines",
      "API-first interoperability",
      "Comprehensive role & tenant isolation",
    ],
    techStack: ["TypeScript", "NestJS", "Python", "PostgreSQL", "Docker", "Kubernetes", "AWS"],
    architectureSteps: [
      { label: "Identity Layer", detail: "SSO, MFA & directory synchronization" },
      { label: "Core Services", detail: "Modular domain APIs & workflow engine" },
      { label: "Integration Bus", detail: "Event queues & ERP/CRM connectors" },
      { label: "Audit & BI", detail: "Immutable logs & executive analytics" },
    ],
    useCases: [
      {
        industry: "Enterprise",
        scenario: "Centralized procurement, vendor onboarding, and compliance tracking.",
      },
      {
        industry: "Fintech",
        scenario: "Internal operations and reconciliation back-office consoles.",
      },
    ],
    processSteps: [
      { phase: "Systems Audit", description: "Evaluate existing infrastructure and compliance needs." },
      { phase: "Blueprint", description: "Design target architecture and phased migration plan." },
      { phase: "Engineering", description: "Build core modules with automated integration tests." },
      { phase: "Rollout & Training", description: "Staged deployment, documentation, and handover." },
    ],
    relatedSlugs: ["custom-software-development", "cloud-devops", "ai-ml-development"],
    faqs: [
      {
        question: "Can you modernize an existing legacy system without halting daily operations?",
        answer:
          "Yes. We use incremental migration patterns that run new modules alongside legacy components until cutover is verified.",
      },
    ],
  },
  {
    slug: "saas-development",
    title: "SaaS Platform Development",
    shortTitle: "SaaS Development",
    division: "digital-engineering",
    tagline: "Multi-tenant cloud software engineered from initial MVP to enterprise-grade subscription scale.",
    summary:
      "Tenant isolation, subscription billing, usage metering, and self-serve onboarding built into every layer.",
    intro:
      "Building a SaaS product requires more than features—it demands clean multi-tenancy, predictable billing hooks, tenant-level configuration, and observability so your product team can iterate rapidly.",
    iconName: "Layers",
    accentColor: "blue",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Data leakage risks from poorly isolated multi-tenant schemas",
      "Complex subscription tiers, seat limits, and usage-based metering",
      "Slow onboarding flows that stall trial-to-paid conversion",
    ],
    capabilities: [
      {
        title: "Multi-Tenant Architecture",
        description: "Row-level or schema-isolated tenancy with organization-scoped RBAC.",
      },
      {
        title: "Billing & Metering Readiness",
        description: "Plan entitlements, webhook synchronization, and usage tracking.",
      },
      {
        title: "Developer & Admin Portals",
        description: "API key management, webhooks, and tenant audit dashboards.",
      },
    ],
    features: [
      "Organization & team invitation flows",
      "Feature flags & plan entitlement checks",
      "Analytics & health telemetry",
      "Scalable background job processing",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Redis", "AWS"],
    architectureSteps: [
      { label: "Tenant Portal", detail: "Self-serve onboarding & workspace UI" },
      { label: "Entitlement Gate", detail: "Plan limits, RBAC & API key auth" },
      { label: "Async Workers", detail: "Webhooks, exports & metered jobs" },
      { label: "Isolated Storage", detail: "Tenant-scoped PostgreSQL & object store" },
    ],
    useCases: [
      {
        industry: "SaaS",
        scenario: "B2B analytics, workflow automation, and vertical SaaS platforms.",
      },
      {
        industry: "Telecommunications",
        scenario: "White-label reseller and tenant portals for messaging platforms.",
      },
    ],
    processSteps: [
      { phase: "MVP Scoping", description: "Prioritize core value loop and tenant model." },
      { phase: "Foundation", description: "Auth, tenancy, billing hooks, and design system." },
      { phase: "Feature Sprints", description: "Iterative product modules with telemetry." },
      { phase: "Scale Readiness", description: "Caching, queue tuning, and monitoring." },
    ],
    relatedSlugs: ["web-development", "cpaas-development", "cloud-devops"],
    faqs: [
      {
        question: "Can you build both the SaaS MVP and scale it post-launch?",
        answer:
          "Yes. We architect MVPs with clean multi-tenant foundations so you don't have to rewrite the platform as enterprise customers onboard.",
      },
    ],
  },
  {
    slug: "cpaas-development",
    title: "CPaaS Platform Development",
    shortTitle: "CPaaS Development",
    division: "telecom-engineering",
    tagline: "Programmable communication platforms uniting SMS, voice, and messaging APIs under one resilient core.",
    summary:
      "End-to-end CPaaS engineering with developer APIs, tenant billing, carrier routing, and real-time delivery analytics.",
    intro:
      "Communications Platform as a Service (CPaaS) products demand ultra-low latency APIs, fault-tolerant message queuing, and real-time carrier orchestration. Agile Invent engineers custom CPaaS platforms for aggregators, telecom operators, and SaaS providers.",
    iconName: "Radio",
    accentColor: "cyan",
    featuredOnHome: true,
    bentoSpan: "wide",
    challenges: [
      "Handling bursty traffic spikes without dropping API requests or delaying OTPs",
      "Managing multiple upstream telecom carriers with varying protocols and SLAs",
      "Providing accurate real-time billing, balance deduction, and delivery reports",
    ],
    capabilities: [
      {
        title: "Unified Developer APIs & SDKs",
        description: "High-throughput REST and WebSocket APIs with API key auth, rate limiting, and webhook callbacks.",
      },
      {
        title: "Multi-Tenant Reseller Hierarchy",
        description: "Admin, reseller, and enterprise sub-account portals with custom pricing and sender ID controls.",
      },
      {
        title: "Omnichannel Routing Core",
        description: "Orchestrate SMS, voice, and verification channels with fallback rules.",
      },
    ],
    features: [
      "High-concurrency API gateway",
      "Real-time wallet & credit deduction engine",
      "Webhook & DLR callback delivery",
      "Comprehensive carrier & traffic analytics",
    ],
    techStack: ["Node.js", "Python", "SMPP", "SIP", "Redis", "PostgreSQL", "Kafka / RabbitMQ", "Docker"],
    architectureSteps: [
      { label: "Customer App / SDK", detail: "REST API & SMPP client ingestion" },
      { label: "API Gateway & Auth", detail: "Rate limits, DLT/compliance & billing check" },
      { label: "Message Queue", detail: "Priority lanes for OTP vs. promotional" },
      { label: "Routing & Carriers", detail: "Multi-supplier switching & DLR ingestion" },
    ],
    useCases: [
      {
        industry: "Telecommunications",
        scenario: "Launching a branded CPaaS offering for enterprise and developer customers.",
      },
      {
        industry: "Fintech",
        scenario: "In-house communication hub for high-reliability OTP and transaction alerts.",
      },
    ],
    processSteps: [
      { phase: "Protocol & Flow", description: "Define channels, throughput targets, and billing rules." },
      { phase: "Core Engine", description: "Build API gateway, queues, and carrier connectors." },
      { phase: "Portals & Docs", description: "Enterprise dashboard, reseller controls, and API docs." },
      { phase: "Load & Failover", description: "Simulate burst TPS and carrier failover scenarios." },
    ],
    relatedSlugs: ["a2p-messaging-development", "sms-switching-development", "voice-platform-development"],
    faqs: [
      {
        question: "Can our CPaaS platform support both HTTP APIs and SMPP binds?",
        answer:
          "Yes. We architect unified ingestion layers that accept both REST/HTTP requests and persistent SMPP v3.4/5.0 connections into the same routing core.",
      },
    ],
  },
  {
    slug: "sms-software-development",
    title: "SMS Software Development",
    shortTitle: "SMS Software",
    division: "telecom-engineering",
    tagline: "Carrier-grade SMS applications for bulk campaigns, transactional alerts, and enterprise messaging.",
    summary:
      "Complete SMS web portals, campaign schedulers, template management, and delivery reporting systems.",
    intro:
      "Modern SMS software must balance intuitive campaign management for business users with rock-solid throughput, unicode/long-SMS segmentation, and accurate delivery tracking underneath.",
    iconName: "MessageSquareCode",
    accentColor: "cyan",
    featuredOnHome: false,
    challenges: [
      "Slow contact list uploads and segmentation for large campaigns",
      "Inaccurate GSM-7 / UCS-2 character counting causing billing mismatches",
      "Delayed or missing delivery report (DLR) reconciliation",
    ],
    capabilities: [
      {
        title: "Campaign & Contact Management",
        description: "Fast CSV/API list ingestion, dynamic personalization, and scheduled dispatch.",
      },
      {
        title: "Encoding & Segmentation Engine",
        description: "Accurate GSM-7 and Unicode multipart calculation before queue submission.",
      },
      {
        title: "Live DLR & Analytics",
        description: "Real-time status tracking, error code categorization, and exportable logs.",
      },
    ],
    features: [
      "Sender ID & template approval workflows",
      "HTTP API & webhook integration",
      "Multi-currency or credit-based billing",
      "Suppression & opt-out list handling",
    ],
    techStack: ["Next.js", "Node.js", "Python", "PostgreSQL", "Redis", "SMPP", "HTTP APIs"],
    architectureSteps: [
      { label: "Web & API Portal", detail: "Campaign builder & developer REST endpoints" },
      { label: "Validation & Billing", detail: "Encoding check, opt-out filter & credit hold" },
      { label: "Dispatch Workers", detail: "Chunked batching & rate-controlled sending" },
      { label: "DLR Pipeline", detail: "Async status updates & campaign reports" },
    ],
    useCases: [
      {
        industry: "E-commerce",
        scenario: "Order confirmation, shipping updates, and promotional SMS campaigns.",
      },
      {
        industry: "Education",
        scenario: "Attendance alerts, fee reminders, and campus announcements.",
      },
    ],
    processSteps: [
      { phase: "Requirements", description: "Define user roles, billing model, and regional compliance." },
      { phase: "Core Backend", description: "Queueing, encoding, and carrier connector integration." },
      { phase: "Portal UI", description: "Campaign dashboard, contact groups, and DLR analytics." },
      { phase: "Verification", description: "Throughput benchmarking and edge-case testing." },
    ],
    relatedSlugs: ["a2p-messaging-development", "sms-gateway-development", "cpaas-development"],
    faqs: [
      {
        question: "Does the SMS software support reseller and white-label sub-accounts?",
        answer:
          "Yes. We can build multi-tier admin, reseller, and client accounts with custom branding and margin controls.",
      },
    ],
  },
  {
    slug: "a2p-messaging-development",
    title: "A2P Messaging Development",
    shortTitle: "A2P Messaging",
    division: "telecom-engineering",
    tagline: "High-reliability Application-to-Person messaging engineered for OTPs, alerts, and global scale.",
    summary:
      "Low-latency A2P messaging engines with priority OTP lanes, compliance filtering, and intelligent fallback.",
    intro:
      "Application-to-Person (A2P) messaging powers critical user journeys—two-factor authentication, banking alerts, and logistics notifications. Even a few seconds of delay breaks user trust. We engineer A2P platforms built for speed and observability.",
    iconName: "Send",
    accentColor: "cyan",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Promotional bulk traffic starving time-sensitive OTP traffic in shared queues",
      "Carrier-level filtering or regional compliance rejections",
      "Lack of visibility into per-route latency and delivery success rates",
    ],
    capabilities: [
      {
        title: "Priority Queue Isolation",
        description: "Dedicated high-priority lanes for OTP and transactional alerts.",
      },
      {
        title: "Compliance & Template Filtering",
        description: "Configurable content rules, sender ID validation, and rate throttling.",
      },
      {
        title: "Conversion & Latency Telemetry",
        description: "Track submit-to-delivery times across routes and regions.",
      },
    ],
    features: [
      "Sub-second API ingestion",
      "Automatic retry & secondary route fallback",
      "DLT / regional template matching readiness",
      "Real-time anomaly alerts on DLR drops",
    ],
    techStack: ["Node.js", "Python", "Redis", "PostgreSQL", "SMPP", "WebSockets", "AWS"],
    architectureSteps: [
      { label: "App Trigger", detail: "OTP / transactional API call" },
      { label: "Priority Classifier", detail: "Separate OTP lane from bulk traffic" },
      { label: "Smart Route Selector", detail: "Pick lowest-latency healthy supplier" },
      { label: "DLR & Fallback", detail: "Verify delivery or reroute on failure" },
    ],
    useCases: [
      {
        industry: "Fintech",
        scenario: "Instant transaction alerts and 2FA OTP delivery with backup routes.",
      },
      {
        industry: "SaaS",
        scenario: "Automated account verification and security notification pipelines.",
      },
    ],
    processSteps: [
      { phase: "Traffic Profiling", description: "Analyze OTP vs. transactional volume and SLAs." },
      { phase: "Queue Design", description: "Implement isolated priority queues and workers." },
      { phase: "Routing & DLR", description: "Connect upstream carriers and real-time monitoring." },
      { phase: "Stress Testing", description: "Validate burst handling and failover latency." },
    ],
    relatedSlugs: ["cpaas-development", "sms-switching-development", "sms-gateway-development"],
    faqs: [
      {
        question: "How do you prevent bulk campaigns from slowing down OTPs?",
        answer:
          "We isolate traffic into separate priority queues with dedicated worker pools and reserved carrier TPS capacity.",
      },
    ],
  },
  {
    slug: "sms-gateway-development",
    title: "SMS Gateway Development",
    shortTitle: "SMS Gateway",
    division: "telecom-engineering",
    tagline: "Resilient SMS gateways bridging HTTP/REST applications with carrier SMPP connections.",
    summary:
      "Protocol translation, connection pooling, TPS throttling, and persistent queue processing for telecom gateways.",
    intro:
      "An SMS gateway sits at the heart of telecom messaging—translating between modern web APIs and carrier-grade SMPP binds while managing throughput limits, retries, and delivery receipts.",
    iconName: "ServerCog",
    accentColor: "cyan",
    featuredOnHome: false,
    challenges: [
      "Dropped SMPP sessions causing silent message loss",
      "Exceeding carrier TPS limits and triggering throttling errors",
      "Correlating asynchronous submit_sm_resp and deliver_sm receipts at scale",
    ],
    capabilities: [
      {
        title: "Protocol Translation",
        description: "Seamless bridging between HTTP/REST, JSON, and SMPP v3.4 / v5.0.",
      },
      {
        title: "TPS & Windowing Control",
        description: "Per-bind rate limiting, enquire_link heartbeats, and automatic reconnects.",
      },
      {
        title: "Durable Queueing",
        description: "Zero-message-loss persistence during upstream maintenance windows.",
      },
    ],
    features: [
      "Multi-bind connection management",
      "Real-time DLR correlation & webhook push",
      "Configurable retry policies on temporary errors",
      "Live bind health & throughput dashboard",
    ],
    techStack: ["Node.js", "Python", "SMPP", "Redis", "PostgreSQL", "Docker", "Nginx"],
    architectureSteps: [
      { label: "Ingestion", detail: "HTTP API & SMPP server endpoints" },
      { label: "Normalization", detail: "Encoding, MSISDN formatting & ID assignment" },
      { label: "Bind Pool", detail: "Throttled SMPP client binds with heartbeats" },
      { label: "DLR Correlator", detail: "Match carrier message IDs to client webhooks" },
    ],
    useCases: [
      {
        industry: "Telecommunications",
        scenario: "Core messaging gateway for aggregators and regional operators.",
      },
      {
        industry: "Enterprise",
        scenario: "Private internal SMS gateway unifying multiple carrier contracts.",
      },
    ],
    processSteps: [
      { phase: "Spec Review", description: "Review carrier SMPP specs, TLV fields, and TPS limits." },
      { phase: "Gateway Core", description: "Build connection pooler, throttler, and DLR matcher." },
      { phase: "Monitoring", description: "Expose Prometheus/telemetry metrics and bind alerts." },
      { phase: "Carrier Testing", description: "Interoperability testing against live/simulator SMSCs." },
    ],
    relatedSlugs: ["smpp-development", "sms-switching-development", "cpaas-development"],
    faqs: [
      {
        question: "Can the gateway handle custom SMPP TLV parameters?",
        answer:
          "Yes. Our SMPP implementations support custom optional TLVs required by regional regulators and specific carriers.",
      },
    ],
  },
  {
    slug: "sms-switching-development",
    title: "SMS Switching & Routing Platforms",
    shortTitle: "SMS Switching",
    division: "telecom-engineering",
    tagline: "Intelligent multi-supplier SMS switching with least-cost routing, quality scoring, and automatic failover.",
    summary:
      "Dynamic routing engines that optimize cost, delivery rate, and latency across multiple upstream SMS suppliers.",
    intro:
      "For aggregators and high-volume messaging businesses, static routing leaves money and delivery quality on the table. We engineer intelligent SMS switching platforms that route every message based on live rules, cost tables, and supplier health.",
    iconName: "GitBranch",
    accentColor: "cyan",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Manual route changes when a carrier degrades or raises rates",
      "Inability to split traffic by prefix, country, sender ID, or message type",
      "Margin leakage from unmonitored supplier rate changes",
    ],
    capabilities: [
      {
        title: "Dynamic Routing Rules",
        description: "Route by MCC/MNC, country prefix, traffic type, customer tier, or LCR.",
      },
      {
        title: "Automated Failover & Circuit Breakers",
        description: "Detect bind drops or DLR degradation and shift traffic in real time.",
      },
      {
        title: "Margin & Rate Management",
        description: "Import supplier rate cards and enforce floor-margin protection.",
      },
    ],
    features: [
      "Weighted & percentage traffic splitting",
      "Prefix / HLR / MNP lookup integration readiness",
      "Per-supplier TPS & daily cap enforcement",
      "Real-time profit & delivery analytics",
    ],
    techStack: ["Node.js", "Python", "SMPP", "Redis", "PostgreSQL", "Docker", "Kubernetes"],
    architectureSteps: [
      { label: "Customer Traffic", detail: "SMPP & HTTP ingestion per account" },
      { label: "Rule & LCR Engine", detail: "Prefix match, margin check & priority" },
      { label: "Health Monitor", detail: "Circuit breaker & live DLR scoring" },
      { label: "Supplier Binds", detail: "Multi-vendor SMPP/HTTP dispatch" },
    ],
    useCases: [
      {
        industry: "Telecommunications",
        scenario: "Wholesale SMS hub managing dozens of upstream and downstream partners.",
      },
    ],
    processSteps: [
      { phase: "Routing Matrix", description: "Define LCR, quality weights, and failover logic." },
      { phase: "Switch Core", description: "High-speed in-memory prefix lookup and route selection." },
      { phase: "Billing & Rates", description: "CDR generation, rate tables, and margin reports." },
      { phase: "Simulation", description: "Failover drills and high-TPS load verification." },
    ],
    relatedSlugs: ["smpp-development", "sms-gateway-development", "cpaas-development"],
    faqs: [
      {
        question: "How fast is the routing decision per message?",
        answer:
          "By caching prefix tables and supplier health states in Redis/in-memory structures, route selection executes in single-digit milliseconds.",
      },
    ],
  },
  {
    slug: "smpp-development",
    title: "SMPP Client & Server Development",
    shortTitle: "SMPP Development",
    division: "telecom-engineering",
    tagline: "High-throughput SMPP v3.4 and v5.0 client/server engineering for telecom hubs and SMSCs.",
    summary:
      "Custom SMPP servers for downstream clients and resilient SMPP client pools for upstream carrier connectivity.",
    intro:
      "Protocol-level SMPP engineering requires deep familiarity with PDU framing, sliding window flow control, enquire_link keepalives, and character encoding nuances. Agile Invent builds production-hardened SMPP servers and clients.",
    iconName: "Cable",
    accentColor: "cyan",
    featuredOnHome: false,
    challenges: [
      "PDU parsing bugs or memory leaks under sustained high-TPS loads",
      "Improper windowing causing ESME_RTHROTTLED errors",
      "Complex concatenation (UDH vs. SAR TLVs) for long messages",
    ],
    capabilities: [
      {
        title: "SMPP Server (SMSC-facing)",
        description: "Accept bind_transmitter, bind_receiver, and bind_transceiver connections from enterprise clients.",
      },
      {
        title: "SMPP Client Pools",
        description: "Managed multi-bind connections to upstream carriers with auto-reconnect and backoff.",
      },
      {
        title: "PDU & Encoding Precision",
        description: "Full support for GSM-7, Latin-1, UCS-2, UDH headers, and custom TLVs.",
      },
    ],
    features: [
      "SMPP v3.4 & v5.0 protocol support",
      "Sliding window & async PDU tracking",
      "Per-account bind limits & IP allowlisting",
      "Detailed PDU-level diagnostics & logging",
    ],
    techStack: ["Node.js", "Python", "SMPP", "Redis", "PostgreSQL", "Linux / Docker"],
    architectureSteps: [
      { label: "TCP / TLS Socket", detail: "Persistent binary PDU stream" },
      { label: "Session Manager", detail: "Bind auth, IP whitelist & keepalives" },
      { label: "Window & Throttle", detail: "In-flight PDU tracking & TPS control" },
      { label: "Queue Bridge", detail: "Async handoff to routing & DLR engine" },
    ],
    useCases: [
      {
        industry: "Telecommunications",
        scenario: "Enabling enterprise customers to connect directly via SMPP binds.",
      },
    ],
    processSteps: [
      { phase: "Protocol Spec", description: "Confirm SMPP version, TLS needs, and TLV requirements." },
      { phase: "Core Build", description: "Implement PDU codec, session state, and windowing." },
      { phase: "Simulator QA", description: "Test against SMPP simulators under packet loss & bursts." },
      { phase: "Deployment", description: "Containerized rollout with connection metrics." },
    ],
    relatedSlugs: ["sms-gateway-development", "sms-switching-development", "cpaas-development"],
    faqs: [
      {
        question: "Do you support TLS-encrypted SMPP (SMPP over TLS)?",
        answer:
          "Yes. We configure TLS termination and certificate validation for secure SMPP binds.",
      },
    ],
  },
  {
    slug: "voice-platform-development",
    title: "Voice Platform Development",
    shortTitle: "Voice Platforms",
    division: "telecom-engineering",
    tagline: "Programmable voice APIs, interactive IVR systems, and SIP-integrated communication platforms.",
    summary:
      "Cloud voice routing, call masking, IVR builders, and SIP trunk integrations built for clarity and scale.",
    intro:
      "Voice remains essential for high-trust customer interactions, verification calls, and contact center workflows. Agile Invent develops programmable voice platforms combining SIP infrastructure with modern web control planes.",
    iconName: "PhoneCall",
    accentColor: "cyan",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Rigid hardware PBXs that cannot integrate with modern CRMs or AI workflows",
      "Lack of real-time call state webhooks and recording management",
      "Poor call routing visibility across distributed SIP trunks",
    ],
    capabilities: [
      {
        title: "Programmable Voice APIs",
        description: "Trigger outbound calls, voice OTPs, and call bridges via REST APIs.",
      },
      {
        title: "Dynamic IVR Workflows",
        description: "Multi-level DTMF menus, text-to-speech, and CRM-driven call routing.",
      },
      {
        title: "SIP Trunk & Call Analytics",
        description: "Call detail records (CDRs), recording storage, and real-time call status events.",
      },
    ],
    features: [
      "Number masking & click-to-call",
      "Webhook events for ringing, answered, and hangup",
      "Encrypted call recording playback",
      "AI voice agent integration readiness",
    ],
    techStack: ["SIP", "WebSockets", "Node.js", "Python", "PostgreSQL", "Redis", "AWS"],
    architectureSteps: [
      { label: "Voice API / Portal", detail: "Call triggers & IVR flow builder" },
      { label: "Call Control", detail: "State machine & DTMF/webhook handler" },
      { label: "SIP Media Core", detail: "Trunk routing, bridging & recording" },
      { label: "CDR & Analytics", detail: "Duration billing & quality logs" },
    ],
    useCases: [
      {
        industry: "Logistics",
        scenario: "Driver-customer number masking for privacy-preserving delivery calls.",
      },
      {
        industry: "Healthcare",
        scenario: "Automated appointment reminder calls with DTMF confirmation.",
      },
    ],
    processSteps: [
      { phase: "Call Flow Design", description: "Map SIP trunks, IVR trees, and CRM webhooks." },
      { phase: "Control Plane", description: "Build APIs, call state handlers, and CDR billing." },
      { phase: "Media Testing", description: "Verify audio codecs, DTMF, and failover trunks." },
      { phase: "Launch", description: "Deploy with real-time call monitoring." },
    ],
    relatedSlugs: ["cpaas-development", "generative-ai-development", "custom-software-development"],
    faqs: [
      {
        question: "Can voice platforms connect to AI voice or transcription services?",
        answer:
          "Yes. Our voice control planes can stream audio or post-call recordings to transcription and AI agent pipelines.",
      },
    ],
  },
  {
    slug: "ai-ml-development",
    title: "AI & Machine Learning Development",
    shortTitle: "AI & Machine Learning",
    division: "ai-systems",
    tagline: "Applied machine learning, predictive analytics, and intelligent automation built for measurable impact.",
    summary:
      "Production ML pipelines for forecasting, anomaly detection, classification, and operational automation.",
    intro:
      "AI creates value when it is integrated cleanly into real business workflows—not isolated in notebooks. Agile Invent builds end-to-end machine learning systems with clean data pipelines, model evaluation, and production APIs.",
    iconName: "BrainCircuit",
    accentColor: "violet",
    featuredOnHome: true,
    bentoSpan: "wide",
    challenges: [
      "Models that perform well in experiments but fail in production due to data drift",
      "Unstructured operational data sitting unused across databases and logs",
      "Lack of clear evaluation metrics tied to business outcomes",
    ],
    capabilities: [
      {
        title: "Predictive Analytics & Forecasting",
        description: "Demand forecasting, churn prediction, and resource optimization models.",
      },
      {
        title: "Anomaly & Fraud Detection",
        description: "Real-time scoring pipelines for telecom traffic spikes, transactions, and system health.",
      },
      {
        title: "MLOps & Model Serving",
        description: "Containerized inference APIs, automated retraining hooks, and drift monitoring.",
      },
    ],
    features: [
      "Feature engineering & data validation",
      "Low-latency FastAPI inference endpoints",
      "Explainability & confidence scoring",
      "Human-in-the-loop review workflows",
    ],
    techStack: ["Python", "PyTorch", "TensorFlow", "FastAPI", "PostgreSQL", "Docker", "AWS"],
    architectureSteps: [
      { label: "Data Ingestion", detail: "Clean pipelines from DBs, events & logs" },
      { label: "Feature & Train", detail: "Reproducible training & benchmark eval" },
      { label: "Inference API", detail: "FastAPI / containerized model serving" },
      { label: "Feedback Loop", detail: "Drift tracking & human review" },
    ],
    useCases: [
      {
        industry: "Telecommunications",
        scenario: "Detecting abnormal A2P SMS traffic patterns and route degradation.",
      },
      {
        industry: "E-commerce",
        scenario: "Personalized product ranking and inventory demand forecasting.",
      },
    ],
    processSteps: [
      { phase: "Data Audit", description: "Assess data quality, volume, and target KPIs." },
      { phase: "Baseline Model", description: "Establish measurable benchmarks quickly." },
      { phase: "Productionize", description: "Wrap in resilient APIs with monitoring." },
      { phase: "Iterate", description: "Refine accuracy using live production feedback." },
    ],
    relatedSlugs: ["generative-ai-development", "custom-software-development", "cloud-devops"],
    faqs: [
      {
        question: "Do we need massive datasets to start with AI/ML?",
        answer:
          "Not always. During our data audit, we assess whether classical ML, transfer learning, or foundation models best fit your available data.",
      },
    ],
  },
  {
    slug: "generative-ai-development",
    title: "Generative AI & Agentic Systems",
    shortTitle: "Generative AI",
    division: "ai-systems",
    tagline: "Enterprise RAG, AI agents, and agentic workflows engineered with guardrails and citation accuracy.",
    summary:
      "Private knowledge assistants, vector search pipelines, and tool-using AI agents integrated into your software.",
    intro:
      "Generative AI transforms how teams search knowledge, automate support, and execute multi-step operations. We build production GenAI applications featuring Retrieval-Augmented Generation (RAG), vector databases, and strict guardrails.",
    iconName: "Sparkles",
    accentColor: "violet",
    featuredOnHome: false,
    challenges: [
      "LLM hallucinations undermining user trust in enterprise answers",
      "Sensitive company documents needing strict access-controlled retrieval",
      "Unpredictable latency and token costs without caching or routing",
    ],
    capabilities: [
      {
        title: "Enterprise RAG & Vector Search",
        description: "Chunking, hybrid semantic/keyword search, and grounded citations from your docs.",
      },
      {
        title: "Agentic AI Workflows",
        description: "Tool-calling agents that query APIs, draft actions, and escalate to humans.",
      },
      {
        title: "Guardrails & Evaluation",
        description: "Prompt injection defense, PII redaction, and automated accuracy benchmarks.",
      },
    ],
    features: [
      "Hybrid vector + metadata filtering",
      "Streaming responses & source citations",
      "Multi-provider LLM abstraction",
      "Audit logs for every agent action",
    ],
    techStack: ["Python", "LangChain", "FastAPI", "Vector Databases", "TypeScript", "Next.js"],
    architectureSteps: [
      { label: "Knowledge Sync", detail: "Document ingestion, chunking & embeddings" },
      { label: "Hybrid Retrieval", detail: "Vector + RBAC permission filtering" },
      { label: "Agent Orchestrator", detail: "Reasoning, tool calls & guardrails" },
      { label: "Streaming UI", detail: "Interactive chat/workflow with citations" },
    ],
    useCases: [
      {
        industry: "Enterprise",
        scenario: "Internal policy, SOP, and technical documentation assistant.",
      },
      {
        industry: "SaaS",
        scenario: "Embedded AI copilot helping users query data and automate tasks.",
      },
    ],
    processSteps: [
      { phase: "Use-Case Design", description: "Define agent boundaries, tools, and safety rules." },
      { phase: "RAG Pipeline", description: "Index documents and tune retrieval relevance." },
      { phase: "Agent & UI", description: "Build tool integrations and streaming frontend." },
      { phase: "Eval & Guardrails", description: "Test accuracy, latency, and edge-case prompts." },
    ],
    relatedSlugs: ["ai-ml-development", "saas-development", "enterprise-software-development"],
    faqs: [
      {
        question: "How do you prevent the AI from leaking restricted documents?",
        answer:
          "We enforce user-level permission metadata filtering inside the vector retrieval step so the model only sees chunks the user is authorized to access.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps Engineering",
    shortTitle: "Cloud & DevOps",
    division: "digital-engineering",
    tagline: "Automated infrastructure, containerized deployments, and observable cloud environments.",
    summary:
      "AWS architecture, Docker/Kubernetes orchestration, CI/CD pipelines, and security hardening.",
    intro:
      "Great software needs dependable infrastructure. Agile Invent designs cloud environments that deploy cleanly, scale predictably under load, and surface actionable telemetry before issues impact users.",
    iconName: "CloudCog",
    accentColor: "blue",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Manual server deployments causing configuration drift and downtime",
      "Uncontrolled cloud spend from oversized or idle resources",
      "Slow incident diagnosis due to missing logs and metrics",
    ],
    capabilities: [
      {
        title: "Containerization & Orchestration",
        description: "Production Docker images, Kubernetes clusters, and zero-downtime rollouts.",
      },
      {
        title: "CI/CD Automation",
        description: "Automated build, lint, test, and staged deployment pipelines.",
      },
      {
        title: "Observability & Hardening",
        description: "Centralized logs, uptime alerts, TLS automation, and least-privilege IAM.",
      },
    ],
    features: [
      "Infrastructure as Code readiness",
      "Auto-scaling compute & managed databases",
      "Automated backup & disaster recovery drills",
      "Nginx reverse proxy & edge security",
    ],
    techStack: ["AWS", "Docker", "Kubernetes", "Nginx", "Linux", "GitHub Actions"],
    architectureSteps: [
      { label: "Git & CI/CD", detail: "Automated tests & container builds" },
      { label: "Edge & Ingress", detail: "Load balancers, WAF & TLS termination" },
      { label: "Compute Cluster", detail: "Auto-scaling containers & workers" },
      { label: "Telemetry", detail: "Metrics, logs, alerts & backups" },
    ],
    useCases: [
      {
        industry: "SaaS",
        scenario: "Multi-environment staging and production pipelines with zero-downtime deploys.",
      },
      {
        industry: "Telecommunications",
        scenario: "High-availability clustered gateways across availability zones.",
      },
    ],
    processSteps: [
      { phase: "Infra Audit", description: "Review workloads, bottlenecks, and cloud costs." },
      { phase: "IaC & Containers", description: "Containerize services and codify cloud resources." },
      { phase: "CI/CD & Monitoring", description: "Automate pipelines and alerting thresholds." },
      { phase: "Handover", description: "Runbooks, access controls, and team training." },
    ],
    relatedSlugs: ["enterprise-software-development", "cpaas-development", "custom-software-development"],
    faqs: [
      {
        question: "Can you optimize our existing AWS infrastructure?",
        answer:
          "Yes. We audit compute sizing, database queries, caching, and network egress to improve reliability and reduce waste.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    division: "digital-engineering",
    tagline: "High-converting digital storefronts, custom checkout flows, and omnichannel inventory platforms.",
    summary:
      "Fast, mobile-first commerce experiences integrated with payment gateways, logistics, and ERP systems.",
    intro:
      "Modern e-commerce demands instant page transitions, frictionless checkout, and real-time inventory accuracy. We engineer custom storefronts and headless commerce architectures built to convert.",
    iconName: "ShoppingBag",
    accentColor: "blue",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Sluggish theme-based stores hurting mobile conversion rates",
      "Inventory mismatches between online storefronts and warehouses",
      "Complex B2B pricing tiers or custom product configurators",
    ],
    capabilities: [
      {
        title: "Headless & Custom Storefronts",
        description: "Sub-second Next.js storefronts with rich search and filtering.",
      },
      {
        title: "Payments & Logistics Integration",
        description: "Multi-gateway checkout, shipping rate APIs, and order tracking.",
      },
      {
        title: "B2B & Marketplace Workflows",
        description: "Tiered wholesale pricing, multi-vendor catalogs, and GST/invoice automation.",
      },
    ],
    features: [
      "Mobile-optimized cart & checkout",
      "Real-time stock & order status sync",
      "SEO-structured product & category pages",
      "Analytics & conversion event tracking",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Redis"],
    architectureSteps: [
      { label: "Storefront", detail: "Edge-cached catalog & instant search" },
      { label: "Cart & Checkout", detail: "Tax, promo & payment orchestration" },
      { label: "Order Engine", detail: "Fulfillment, notifications & invoices" },
      { label: "ERP / WMS Sync", detail: "Real-time inventory reconciliation" },
    ],
    useCases: [
      {
        industry: "E-commerce",
        scenario: "D2C brand storefronts and B2B wholesale ordering portals.",
      },
    ],
    processSteps: [
      { phase: "Commerce UX", description: "Catalog taxonomy, search, and checkout optimization." },
      { phase: "Storefront Build", description: "High-speed frontend and product management." },
      { phase: "Integrations", description: "Payments, shipping, and SMS/email notifications." },
      { phase: "Launch QA", description: "Checkout edge cases and load testing." },
    ],
    relatedSlugs: ["web-development", "ui-ux-design", "digital-marketing"],
    faqs: [
      {
        question: "Can you integrate SMS and WhatsApp order alerts into our store?",
        answer:
          "Yes. Leveraging our communication engineering expertise, we integrate automated order and OTP notifications cleanly.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    division: "digital-engineering",
    tagline: "Human-centered product interfaces, scalable design systems, and intuitive user journeys.",
    summary:
      "Research-informed wireframes, interactive prototypes, and production-ready design systems for web and mobile.",
    intro:
      "Exceptional engineering shines brightest when paired with clear, intuitive design. Our UI/UX team crafts interfaces that reduce cognitive load, clarify complex workflows, and establish a distinctive visual identity.",
    iconName: "Palette",
    accentColor: "violet",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Complex enterprise or telecom dashboards overwhelming new users",
      "Inconsistent UI patterns across web and mobile products",
      "Low conversion due to unclear navigation or form friction",
    ],
    capabilities: [
      {
        title: "Product Discovery & UX Flows",
        description: "Information architecture, user journeys, and low/high-fidelity wireframing.",
      },
      {
        title: "Design Systems & Tokens",
        description: "Reusable component libraries with spacing, color, and typography tokens.",
      },
      {
        title: "Interactive Prototyping",
        description: "Clickable prototypes for stakeholder alignment and usability validation.",
      },
    ],
    features: [
      "WCAG-conscious contrast and typography",
      "Responsive desktop, tablet, and mobile specs",
      "Developer-ready component handoff",
      "Micro-interaction and motion guidelines",
    ],
    techStack: ["Figma", "Design Tokens", "Tailwind CSS", "Framer Motion", "Accessibility"],
    architectureSteps: [
      { label: "User Research", detail: "Task analysis & friction mapping" },
      { label: "Wireframes", detail: "Structural layouts & user flows" },
      { label: "Visual System", detail: "Tokens, components & states" },
      { label: "Dev Handoff", detail: "Specs, prototypes & QA review" },
    ],
    useCases: [
      {
        industry: "SaaS",
        scenario: "Redesigning multi-step onboarding and analytics dashboards.",
      },
    ],
    processSteps: [
      { phase: "Audit", description: "Evaluate current UX friction and user goals." },
      { phase: "Structure", description: "Create IA and interactive wireframes." },
      { phase: "Visual Craft", description: "Apply brand identity and component library." },
      { phase: "Handoff", description: "Collaborate with engineers during implementation." },
    ],
    relatedSlugs: ["web-development", "mobile-app-development", "graphic-design"],
    faqs: [
      {
        question: "Do you deliver a full design system that our engineers can reuse?",
        answer:
          "Yes. Every UI/UX engagement includes organized component states and semantic design tokens ready for Tailwind CSS or native apps.",
      },
    ],
  },
  {
    slug: "graphic-design",
    title: "Graphic Design & Branding",
    shortTitle: "Graphic Design & Branding",
    division: "digital-engineering",
    tagline: "Cohesive brand identities, visual systems, and digital assets that command authority.",
    summary:
      "Brand identity systems, technical illustrations, product visuals, and marketing collateral.",
    intro:
      "A strong technology company needs a visual language that communicates precision and trust. We craft brand identities, custom iconography, architectural diagrams, and digital marketing visuals.",
    iconName: "PenTool",
    accentColor: "violet",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Generic templates making an innovative tech company look indistinguishable",
      "Inconsistent visual collateral across web, decks, and social channels",
      "Complex technical products that are hard to explain visually",
    ],
    capabilities: [
      {
        title: "Brand Identity Systems",
        description: "Logo marks, color palettes, typography pairings, and usage guidelines.",
      },
      {
        title: "Technical & Product Illustration",
        description: "Custom vector diagrams and isometric visuals explaining software systems.",
      },
      {
        title: "Marketing & Pitch Collateral",
        description: "Executive decks, social templates, and launch campaign graphics.",
      },
    ],
    features: [
      "Scalable SVG & print-ready source files",
      "Dark and light surface brand variations",
      "Comprehensive brand style guide",
      "Consistent iconography systems",
    ],
    techStack: ["Illustrator", "Figma", "SVG Systems", "Motion Graphics"],
    architectureSteps: [
      { label: "Brand Discovery", detail: "Positioning, tone & audience mapping" },
      { label: "Concepting", detail: "Logo marks & visual direction" },
      { label: "Systematize", detail: "Typography, color & grid rules" },
      { label: "Asset Kit", detail: "Web, social & deck deliverables" },
    ],
    useCases: [
      {
        industry: "Enterprise",
        scenario: "Rebranding a B2B technology suite for international markets.",
      },
    ],
    processSteps: [
      { phase: "Positioning", description: "Align visual identity with business strategy." },
      { phase: "Exploration", description: "Present distinct visual directions." },
      { phase: "Refinement", description: "Polish typography, geometry, and contrast." },
      { phase: "Guidelines", description: "Deliver organized brand kit and templates." },
    ],
    relatedSlugs: ["ui-ux-design", "digital-marketing", "web-development"],
    faqs: [
      {
        question: "Do we receive editable vector source files?",
        answer:
          "Yes, all brand marks and illustrations are delivered in scalable vector formats alongside web-optimized exports.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & SEO",
    shortTitle: "Digital Marketing & SEO",
    division: "digital-engineering",
    tagline: "Data-driven search visibility, content strategy, and performance marketing for technology brands.",
    summary:
      "Technical SEO, organic content growth, paid acquisition, and conversion-focused digital campaigns.",
    intro:
      "Building great software is half the journey—reaching the right decision-makers is the other half. We combine technical SEO mastery with targeted digital campaigns to drive qualified pipeline.",
    iconName: "TrendingUp",
    accentColor: "blue",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Low organic visibility for high-intent B2B and software keywords",
      "Paid ad spend without clear landing-page conversion tracking",
      "Technical crawl issues holding back otherwise strong content",
    ],
    capabilities: [
      {
        title: "Technical & On-Page SEO",
        description: "Site architecture, schema markup, Core Web Vitals, and search intent mapping.",
      },
      {
        title: "Content & Authority Growth",
        description: "Technical articles, solution landing pages, and organic distribution.",
      },
      {
        title: "Performance Campaigns",
        description: "Targeted search and social campaigns with transparent attribution.",
      },
    ],
    features: [
      "Structured schema & sitemap optimization",
      "Keyword & competitor gap research",
      "Conversion rate optimization (CRO)",
      "Clear monthly reporting",
    ],
    techStack: ["Technical SEO", "Schema.org", "Analytics", "Search Console", "CRO"],
    architectureSteps: [
      { label: "Audit & Research", detail: "Crawl health & high-intent keywords" },
      { label: "On-Site Tuning", detail: "Metadata, speed & internal linking" },
      { label: "Content & Ads", detail: "Targeted landing pages & campaigns" },
      { label: "Attribution", detail: "Conversion tracking & iteration" },
    ],
    useCases: [
      {
        industry: "SaaS",
        scenario: "Building organic search pipelines for B2B software categories.",
      },
    ],
    processSteps: [
      { phase: "Audit", description: "Technical crawl, analytics, and funnel baseline." },
      { phase: "Strategy", description: "Prioritize high-ROI search and campaign channels." },
      { phase: "Execution", description: "Content, technical fixes, and ad optimization." },
      { phase: "Reporting", description: "Measure qualified leads and iterate." },
    ],
    relatedSlugs: ["web-development", "ecommerce-development", "graphic-design"],
    faqs: [
      {
        question: "How does your engineering background improve SEO?",
        answer:
          "Because our developers and SEO specialists work together, we implement clean SSR, schema markup, and fast page loads directly in code.",
      },
    ],
  },
  {
    slug: "blockchain-development",
    title: "Blockchain Development",
    shortTitle: "Blockchain",
    division: "digital-engineering",
    tagline: "Secure smart contracts, decentralized applications, and verifiable ledger integrations.",
    summary:
      "Smart contract engineering, Web3 wallet integrations, and auditable distributed ledger solutions.",
    intro:
      "When business workflows require cryptographic verifiability, programmable settlement, or decentralized asset ownership, we engineer clean smart contracts and intuitive Web3 interfaces.",
    iconName: "Blocks",
    accentColor: "violet",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Smart contract vulnerabilities leading to irreversible security risks",
      "Clunky Web3 onboarding deterring mainstream users",
      "Indexing on-chain events reliably into fast web dashboards",
    ],
    capabilities: [
      {
        title: "Smart Contract Engineering",
        description: "Gas-conscious, thoroughly tested Solidity contracts with strict access controls.",
      },
      {
        title: "dApp & Wallet Integration",
        description: "Clean Next.js frontends connected to Web3 wallets and RPC providers.",
      },
      {
        title: "Off-Chain Indexing",
        description: "Event listeners and APIs for responsive transaction history and analytics.",
      },
    ],
    features: [
      "Comprehensive unit & fuzz testing",
      "Role-based & multi-sig governance patterns",
      "Event indexing into PostgreSQL",
      "Clean transaction status UX",
    ],
    techStack: ["Solidity", "TypeScript", "Next.js", "Ethers / Viem", "PostgreSQL"],
    architectureSteps: [
      { label: "dApp Frontend", detail: "Wallet connect & transaction signing" },
      { label: "Smart Contracts", detail: "On-chain state & settlement rules" },
      { label: "Event Indexer", detail: "Sync block events to fast DBs" },
      { label: "API Layer", detail: "Unified query & analytics endpoints" },
    ],
    useCases: [
      {
        industry: "Fintech",
        scenario: "Verifiable settlement and tokenized asset tracking portals.",
      },
    ],
    processSteps: [
      { phase: "Specification", description: "Define on-chain vs. off-chain boundaries." },
      { phase: "Contract Dev", description: "Implement contracts with extensive test suites." },
      { phase: "dApp & Indexer", description: "Build user interface and event synchronization." },
      { phase: "Security Review", description: "Pre-audit hardening and testnet verification." },
    ],
    relatedSlugs: ["custom-software-development", "web-development", "cloud-devops"],
    faqs: [
      {
        question: "Do you help decide what should live on-chain versus off-chain?",
        answer:
          "Yes. Keeping heavy data off-chain while anchoring proofs or settlement on-chain keeps gas costs low and UX fast.",
      },
    ],
  },
  {
    slug: "dedicated-developer-hiring",
    title: "Dedicated Developer Hiring",
    shortTitle: "Dedicated Developers",
    division: "digital-engineering",
    tagline: "Extend your engineering capacity with vetted full-stack, mobile, AI, and telecom developers.",
    summary:
      "Flexible dedicated engineering talent integrated directly into your workflows, sprints, and repositories.",
    intro:
      "Scaling an internal engineering team takes months of recruiting. Agile Invent provides dedicated developers and cross-functional pods who work aligned with your time zones, tools, and delivery standards.",
    iconName: "Users",
    accentColor: "blue",
    featuredOnHome: true,
    bentoSpan: "normal",
    challenges: [
      "Long hiring cycles delaying critical product milestones",
      "Freelancers disappearing mid-project without documentation",
      "Need for specialized skills like SMPP, Next.js, or RAG pipelines",
    ],
    capabilities: [
      {
        title: "Full-Stack & Mobile Engineers",
        description: "React, Next.js, Node.js, Python, React Native, and Flutter specialists.",
      },
      {
        title: "Telecom & AI Specialists",
        description: "Rare engineering talent experienced in CPaaS, SMPP, SIP, and LLM systems.",
      },
      {
        title: "Seamless Team Integration",
        description: "Daily standups, Git PR reviews, and transparent sprint tracking.",
      },
    ],
    features: [
      "Flexible monthly engagement models",
      "Direct communication with engineers",
      "Code quality & security standards",
      "Easy scaling up or down as roadmaps evolve",
    ],
    techStack: ["React", "Next.js", "Node.js", "Python", "React Native", "SMPP", "AWS"],
    architectureSteps: [
      { label: "Skill Alignment", detail: "Match stack, domain & seniority needs" },
      { label: "Onboarding", detail: "Repo access, tooling & sprint cadence" },
      { label: "Execution", detail: "Daily collaboration & PR delivery" },
      { label: "Continuity", detail: "Ongoing support & knowledge retention" },
    ],
    useCases: [
      {
        industry: "SaaS",
        scenario: "Adding frontend and backend capacity to ship a major release on schedule.",
      },
    ],
    processSteps: [
      { phase: "Requirement Call", description: "Clarify tech stack, timezone, and team structure." },
      { phase: "Candidate Match", description: "Review profiles and conduct technical interviews." },
      { phase: "Kickoff", description: "Integrate into your Slack, Jira, and Git workflows." },
      { phase: "Ongoing Review", description: "Regular delivery and satisfaction check-ins." },
    ],
    relatedSlugs: ["custom-software-development", "saas-development", "cpaas-development"],
    faqs: [
      {
        question: "Can dedicated developers work directly in our GitHub and Jira?",
        answer:
          "Yes. Dedicated engineers integrate directly into your existing repositories, issue trackers, and communication channels.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
