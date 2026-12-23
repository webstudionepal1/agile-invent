import type { TechnologyCategory } from "@/types";

export const technologiesData: TechnologyCategory[] = [
  {
    id: "frontend",
    name: "Frontend",
    division: "Digital Engineering",
    description: "Type-safe, accessible, and high-performance user interfaces.",
    items: [
      { name: "React", role: "Component-driven UI architecture" },
      { name: "Next.js", role: "App Router, SSR, SEO & edge performance" },
      { name: "Vue.js", role: "Lightweight reactive web interfaces" },
      { name: "TypeScript", role: "End-to-end static type safety" },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    division: "Digital & Telecom Engineering",
    description: "High-concurrency APIs, microservices, and event-driven workers.",
    items: [
      { name: "Node.js", role: "Non-blocking APIs & real-time services" },
      { name: "Python", role: "AI pipelines, data & backend services" },
      { name: "Express.js", role: "Lean REST API & webhook services" },
      { name: "FastAPI", role: "High-speed Python & ML inference APIs" },
      { name: "NestJS", role: "Structured enterprise TypeScript backends" },
    ],
  },
  {
    id: "mobile",
    name: "Mobile",
    division: "Digital Engineering",
    description: "Cross-platform and native mobile applications for iOS & Android.",
    items: [
      { name: "React Native", role: "Unified iOS & Android product apps" },
      { name: "Flutter", role: "High-FPS compiled cross-platform UI" },
      { name: "Swift", role: "Native iOS & Apple ecosystem apps" },
      { name: "Kotlin", role: "Native Android & hardware integrations" },
    ],
  },
  {
    id: "databases",
    name: "Databases",
    division: "Data & Persistence",
    description: "Transactional integrity, caching, and analytical warehousing.",
    items: [
      { name: "PostgreSQL", role: "Primary relational & ACID data store" },
      { name: "MySQL", role: "Reliable transactional web storage" },
      { name: "MongoDB", role: "Flexible document & catalog schemas" },
      { name: "Redis", role: "Sub-ms caching, queues & rate limiting" },
      { name: "Snowflake", role: "Cloud data warehousing & BI analytics" },
    ],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    division: "AI & Intelligent Systems",
    description: "Predictive modeling, embeddings, RAG, and agentic orchestration.",
    items: [
      { name: "PyTorch", role: "Deep learning & custom model training" },
      { name: "TensorFlow", role: "Production ML pipelines & inference" },
      { name: "LangChain", role: "Agentic workflows & tool orchestration" },
      { name: "Vector Databases", role: "Semantic search & enterprise RAG" },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    division: "Infrastructure & Reliability",
    description: "Automated, containerized, and observable cloud deployments.",
    items: [
      { name: "AWS", role: "Scalable compute, storage & managed DBs" },
      { name: "Docker", role: "Reproducible containerized workloads" },
      { name: "Kubernetes", role: "Cluster orchestration & auto-scaling" },
      { name: "Nginx", role: "High-performance reverse proxy & TLS" },
    ],
  },
  {
    id: "telecom",
    name: "Telecom Protocols",
    division: "Telecom & Communication Engineering",
    description: "Carrier-grade messaging and programmable voice protocols.",
    items: [
      { name: "SMPP", role: "SMPP v3.4/5.0 client & server binds" },
      { name: "SIP", role: "Voice trunking, IVR & call signaling" },
      { name: "HTTP APIs", role: "Low-latency REST & DLR webhooks" },
      { name: "WebSockets", role: "Real-time traffic & call state streams" },
    ],
  },
];
