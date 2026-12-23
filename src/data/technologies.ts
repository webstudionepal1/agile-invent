import type { TechnologyCategory } from "@/types";

export const technologiesData: TechnologyCategory[] = [
  {
    id: "frontend",
    name: "Frontend Engineering",
    division: "Web & Product Interfaces",
    description: "Type-safe, accessible, and responsive user interfaces.",
    items: [
      {
        name: "React",
        role: "Component-driven UI architecture",
        logoSrc: "/images/logos/technologies/react.svg",
      },
      {
        name: "Next.js",
        role: "App Router, SSR, SEO & edge performance",
        logoSrc: "/images/logos/technologies/nextjs.svg",
      },
      {
        name: "Vue.js",
        role: "Lightweight reactive web interfaces",
        logoSrc: "/images/logos/technologies/vuejs.svg",
      },
      {
        name: "TypeScript",
        role: "End-to-end static type safety",
        logoSrc: "/images/logos/technologies/typescript.svg",
      },
      {
        name: "JavaScript",
        role: "Modern ES2024+ web runtime",
        logoSrc: "/images/logos/technologies/javascript.svg",
      },
      {
        name: "HTML5",
        role: "Semantic accessible document markup",
        logoSrc: "/images/logos/technologies/html5.svg",
      },
      {
        name: "CSS3",
        role: "Responsive layout & modern styling",
        logoSrc: "/images/logos/technologies/css3.svg",
      },
      {
        name: "Tailwind CSS",
        role: "Design-token utility styling",
        logoSrc: "/images/logos/technologies/tailwindcss.svg",
      },
    ],
  },
  {
    id: "backend",
    name: "Backend Engineering",
    division: "APIs & Distributed Services",
    description: "High-concurrency APIs, microservices, and event-driven workers.",
    items: [
      {
        name: "Python",
        role: "AI pipelines, data & backend services",
        logoSrc: "/images/logos/technologies/python.svg",
      },
      {
        name: "Node.js",
        role: "Non-blocking APIs & real-time services",
        logoSrc: "/images/logos/technologies/nodejs.svg",
      },
      {
        name: "Express.js",
        role: "Lean REST API & webhook services",
        logoSrc: "/images/logos/technologies/expressjs.svg",
      },
      {
        name: "FastAPI",
        role: "High-speed Python & ML inference APIs",
        logoSrc: "/images/logos/technologies/fastapi.svg",
      },
      {
        name: "Flask",
        role: "Lightweight Python microservices",
        logoSrc: "/images/logos/technologies/flask.svg",
      },
    ],
  },
  {
    id: "ai",
    name: "AI & Machine Learning",
    division: "Generative AI & Intelligent Systems",
    description: "Predictive modeling, LLM integrations, RAG, and agentic workflows.",
    items: [
      {
        name: "PyTorch",
        role: "Deep learning & custom model training",
        logoSrc: "/images/logos/technologies/pytorch.svg",
      },
      {
        name: "TensorFlow",
        role: "Production ML pipelines & inference",
        logoSrc: "/images/logos/technologies/tensorflow.svg",
      },
      {
        name: "OpenAI",
        role: "LLM reasoning & structured tool calling",
        logoSrc: "/images/logos/technologies/openai.svg",
      },
      {
        name: "LangChain",
        role: "Agentic workflows & RAG orchestration",
        logoSrc: "/images/logos/technologies/langchain.svg",
      },
      {
        name: "Hugging Face",
        role: "Open-weights models & embeddings",
        logoSrc: "/images/logos/technologies/huggingface.svg",
      },
    ],
  },
  {
    id: "databases",
    name: "Databases & Data",
    division: "Data & Persistence",
    description: "Transactional integrity, caching, and analytical warehousing.",
    items: [
      {
        name: "PostgreSQL",
        role: "Primary relational & ACID data store",
        logoSrc: "/images/logos/technologies/postgresql.svg",
      },
      {
        name: "MongoDB",
        role: "Flexible document & catalog schemas",
        logoSrc: "/images/logos/technologies/mongodb.svg",
      },
      {
        name: "MySQL",
        role: "Reliable transactional web storage",
        logoSrc: "/images/logos/technologies/mysql.svg",
      },
      {
        name: "Redis",
        role: "Sub-ms caching, queues & rate limiting",
        logoSrc: "/images/logos/technologies/redis.svg",
      },
      {
        name: "Snowflake",
        role: "Cloud data warehousing & BI analytics",
        logoSrc: "/images/logos/technologies/snowflake.svg",
      },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & Infrastructure",
    division: "DevOps & Reliability",
    description: "Automated, containerized, and observable cloud deployments.",
    items: [
      {
        name: "Amazon Web Services",
        role: "Scalable compute, storage & managed DBs",
        logoSrc: "/images/logos/technologies/aws.svg",
      },
      {
        name: "Docker",
        role: "Reproducible containerized workloads",
        logoSrc: "/images/logos/technologies/docker.svg",
      },
      {
        name: "Kubernetes",
        role: "Cluster orchestration & auto-scaling",
        logoSrc: "/images/logos/technologies/kubernetes.svg",
      },
      {
        name: "Nginx",
        role: "High-performance reverse proxy & TLS",
        logoSrc: "/images/logos/technologies/nginx.svg",
      },
      {
        name: "Linux",
        role: "Hardened production server environments",
        logoSrc: "/images/logos/technologies/linux.svg",
      },
      {
        name: "GitHub Actions",
        role: "Automated CI/CD build & test pipelines",
        logoSrc: "/images/logos/technologies/githubactions.svg",
      },
    ],
  },
  {
    id: "telecom",
    name: "Communication Technology",
    division: "Telecom & Messaging Protocols",
    description: "Carrier-grade messaging and programmable voice protocols.",
    items: [
      {
        name: "SMPP",
        role: "SMPP v3.4/5.0 client & server binds",
        iconName: "Cable",
      },
      {
        name: "A2P SMS",
        role: "Priority OTP & transactional messaging",
        iconName: "Send",
      },
      {
        name: "SMS APIs",
        role: "Low-latency REST & DLR webhooks",
        iconName: "MessageSquareCode",
      },
      {
        name: "Voice APIs",
        role: "SIP trunking, IVR & call orchestration",
        iconName: "PhoneCall",
      },
    ],
  },
];
