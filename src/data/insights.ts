import type { InsightArticle } from "@/types";

export const insightCategories = [
  "Software Development",
  "Artificial Intelligence",
  "CPaaS & Telecom",
  "A2P Messaging",
  "SMS Switching",
  "Cloud Engineering",
  "SaaS Development",
  "Digital Transformation",
] as const;

export const insightsData: InsightArticle[] = [
  {
    slug: "architecting-high-throughput-a2p-sms-switching-engines",
    title: "Architecting High-Throughput A2P SMS Switching & Failover Engines",
    category: "SMS Switching",
    excerpt:
      "How priority queue isolation, in-memory prefix routing, and circuit breakers keep OTP delivery fast even when upstream carriers degrade.",
    publishedAt: "2026-11-18",
    readingTime: "6 min read",
    featured: true,
    author: {
      name: "Agile Invent Engineering",
      role: "Telecom & Communication Division",
    },
    tags: ["SMPP", "A2P Messaging", "SMS Switching", "Redis"],
    sections: [
      {
        heading: "Why Shared Queues Break OTP Delivery",
        paragraphs: [
          "One of the most common failure modes in messaging platforms happens when promotional bulk campaigns and time-sensitive OTPs share the same FIFO queue. A 500,000-message marketing batch can easily stall verification codes for minutes.",
          "Separating ingestion into isolated priority lanes—OTP/Transactional versus Bulk—ensures verification traffic always claims dedicated worker capacity and reserved carrier TPS.",
        ],
      },
      {
        heading: "Millisecond Routing with In-Memory Prefix Tables",
        paragraphs: [
          "Querying a relational database for every message to resolve MCC/MNC prefix rates and supplier weights introduces unnecessary latency. Instead, switching engines hydrate prefix trees and supplier rate cards into Redis or process memory.",
        ],
        bullets: [
          "Evaluate prefix, sender ID rules, and floor margins in under 5ms",
          "Enforce per-bind sliding window limits to avoid ESME_RTHROTTLED errors",
          "Correlate asynchronous deliver_sm receipts back to client webhooks",
        ],
      },
      {
        heading: "Automated Circuit Breakers",
        paragraphs: [
          "When an upstream SMSC experiences packet loss or elevated DLR failure rates, manual intervention is too slow. Sliding-window health checks automatically trip a circuit breaker and shift traffic to healthy backup suppliers.",
        ],
      },
    ],
  },
  {
    slug: "designing-production-rag-systems-with-permission-filtering",
    title: "Designing Production Enterprise RAG Systems with Permission Filtering",
    category: "Artificial Intelligence",
    excerpt:
      "Moving beyond naive vector search: hybrid retrieval, metadata access control, and citation-grounded responses for enterprise teams.",
    publishedAt: "2026-11-04",
    readingTime: "5 min read",
    featured: true,
    author: {
      name: "Agile Invent Engineering",
      role: "AI & Intelligent Systems Division",
    },
    tags: ["RAG", "Vector Search", "Agentic AI", "Security"],
    sections: [
      {
        heading: "The Security Gap in Naive RAG",
        paragraphs: [
          "Indexing all company documents into a single vector collection without access metadata creates an immediate security risk: an employee might retrieve excerpts from HR or finance files they are not authorized to view.",
          "Production enterprise RAG enforces role and department permissions at the vector query layer—before chunks ever reach the language model context window.",
        ],
      },
      {
        heading: "Hybrid Semantic + Lexical Retrieval",
        paragraphs: [
          "Pure vector embeddings often struggle with exact SKU codes, error identifiers, or legal clause numbers. Combining dense vector similarity with BM25 keyword matching yields significantly higher precision.",
        ],
        bullets: [
          "Chunk documents along semantic section boundaries rather than arbitrary character counts",
          "Attach source URI, section title, and timestamp metadata to every chunk",
          "Require verifiable inline citations in the generated response",
        ],
      },
    ],
  },
  {
    slug: "cpaas-platform-engineering-rest-to-smpp-bridge",
    title: "Inside a Modern CPaaS Core: Bridging Developer REST APIs to Carrier SMPP",
    category: "CPaaS & Telecom",
    excerpt:
      "A practical look at protocol translation, wallet reservation, and asynchronous webhook delivery in programmable communication platforms.",
    publishedAt: "2026-10-21",
    readingTime: "7 min read",
    author: {
      name: "Agile Invent Engineering",
      role: "Telecom & Communication Division",
    },
    tags: ["CPaaS", "SMPP", "Webhooks", "Node.js"],
    sections: [
      {
        heading: "Two Worlds, One Core",
        paragraphs: [
          "Application developers expect clean JSON REST APIs, predictable HTTP status codes, and webhook callbacks. Upstream telecom carriers, however, operate over persistent binary SMPP v3.4/5.0 TCP sessions with strict windowing and enquire_link heartbeats.",
          "A resilient CPaaS platform decouples API ingestion from carrier transmission using durable message queues and atomic billing checks.",
        ],
      },
      {
        heading: "Handling Encoding & Multipart Concatenation",
        paragraphs: [
          "Accurately calculating GSM-7 versus UCS-2 segments before accepting a request prevents unexpected billing discrepancies and garbled Unicode characters on handsets.",
        ],
      },
    ],
  },
  {
    slug: "multi-tenant-saas-architecture-patterns-nextjs-postgresql",
    title: "Multi-Tenant SaaS Architecture Patterns with Next.js and PostgreSQL",
    category: "SaaS Development",
    excerpt:
      "Balancing tenant data isolation, developer ergonomics, and predictable scaling when building B2B SaaS platforms.",
    publishedAt: "2026-10-08",
    readingTime: "5 min read",
    author: {
      name: "Agile Invent Engineering",
      role: "Digital Engineering Division",
    },
    tags: ["SaaS", "Next.js", "PostgreSQL", "TypeScript"],
    sections: [
      {
        heading: "Choosing the Right Isolation Model",
        paragraphs: [
          "Shared-schema multi-tenancy with strict tenant_id scoping and PostgreSQL Row-Level Security (RLS) offers the best balance of operational simplicity and strong isolation for most B2B SaaS products.",
        ],
      },
      {
        heading: "Entitlements & Metering from Day One",
        paragraphs: [
          "Modeling plan limits, seat counts, and API quotas in a dedicated entitlement service keeps authorization checks clean and prevents billing logic from scattering across UI components.",
        ],
      },
    ],
  },
  {
    slug: "zero-downtime-cloud-deployments-docker-kubernetes",
    title: "Zero-Downtime Deployments & Observability for High-Concurrency Services",
    category: "Cloud Engineering",
    excerpt:
      "Graceful shutdowns, health probes, and structured telemetry practices that keep production APIs resilient during releases.",
    publishedAt: "2026-09-25",
    readingTime: "4 min read",
    author: {
      name: "Agile Invent Engineering",
      role: "Cloud & DevOps Practice",
    },
    tags: ["Docker", "Kubernetes", "AWS", "DevOps"],
    sections: [
      {
        heading: "Graceful Draining Matters",
        paragraphs: [
          "Killing a container abruptly drops in-flight HTTP requests and severs active SMPP or WebSocket connections. Implementing SIGTERM handlers that stop accepting new work while draining active jobs eliminates deployment-induced errors.",
        ],
      },
    ],
  },
  {
    slug: "pragmatic-legacy-modernization-strangler-fig-pattern",
    title: "Pragmatic Legacy Modernization Using the Strangler Fig Pattern",
    category: "Digital Transformation",
    excerpt:
      "How enterprises replace brittle monolithic software incrementally without halting daily operations or risking a big-bang rewrite.",
    publishedAt: "2026-09-12",
    readingTime: "5 min read",
    author: {
      name: "Agile Invent Engineering",
      role: "Digital Engineering Division",
    },
    tags: ["Enterprise", "Architecture", "Modernization"],
    sections: [
      {
        heading: "Why Big-Bang Rewrites Stall",
        paragraphs: [
          "Attempting to freeze business features for 18 months while rebuilding an entire enterprise system rarely succeeds. By placing an API gateway in front of legacy modules and migrating one bounded domain at a time, teams deliver value continuously.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightsData.find((a) => a.slug === slug);
}
