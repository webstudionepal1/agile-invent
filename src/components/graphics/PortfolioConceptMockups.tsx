import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const conceptDemos = [
  {
    category: "Enterprise Dashboards",
    title: "Multi-Department Operations & Analytics Console",
    problem: "Fragmented operational reporting across regional teams and manual spreadsheet reconciliations.",
    solution: "Role-scoped Next.js dashboard with real-time KPI views, approval workflows, and audit logs.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    href: "/solutions/enterprise-software",
    accent: "#3B82F6",
  },
  {
    category: "Telecom Platforms",
    title: "CPaaS & Multi-Supplier SMS Switching Interface",
    problem: "Managing upstream SMPP binds, OTP priority queues, and delivery receipt reconciliation at scale.",
    solution: "Unified telecom control plane with prefix routing, failover rules, and live DLR telemetry.",
    technologies: ["Node.js", "SMPP", "Redis", "PostgreSQL"],
    href: "/solutions/sms-switching",
    accent: "#22D3EE",
  },
  {
    category: "AI-Powered Applications",
    title: "Permission-Aware Enterprise RAG Knowledge Assistant",
    problem: "Employees spending excessive time searching unstructured SOPs, technical docs, and policies.",
    solution: "Hybrid vector + keyword retrieval with source citations and role-filtered document indexing.",
    technologies: ["Python", "FastAPI", "LangChain", "OpenAI"],
    href: "/solutions/ai-automation",
    accent: "#8B5CF6",
  },
  {
    category: "SaaS Platforms",
    title: "Multi-Tenant B2B Subscription & Metering Portal",
    problem: "Launching a scalable cloud product with clean tenant isolation, seat limits, and API keys.",
    solution: "Modular SaaS foundation with organization RBAC, usage metering, and developer webhooks.",
    technologies: ["React", "Next.js", "PostgreSQL", "AWS"],
    href: "/solutions/saas-platform",
    accent: "#3B82F6",
  },
  {
    category: "Business Automation Systems",
    title: "API-Driven Workflow & Notification Orchestrator",
    problem: "Manual handoffs between CRM, billing, and customer notification channels causing delays.",
    solution: "Event-driven integration bus automating triggers, webhooks, and transactional SMS/email alerts.",
    technologies: ["Python", "Node.js", "Redis", "Docker"],
    href: "/services/custom-software-development",
    accent: "#22D3EE",
  },
  {
    category: "Web Applications",
    title: "High-Performance Customer & Partner Web Portal",
    problem: "Legacy portals with slow load times and inconsistent mobile experiences.",
    solution: "Server-rendered web platform optimized for Core Web Vitals, accessibility, and clean UX.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Nginx"],
    href: "/services/web-development",
    accent: "#8B5CF6",
  },
];

export function PortfolioConceptMockups() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {conceptDemos.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className="group glass-card glass-hover rounded-2xl p-6 flex flex-col justify-between"
        >
          <div>
            {/* Mini UI Mockup Header */}
            <div className="rounded-xl border border-white/10 bg-[#0A101C] p-3.5 mb-5">
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                  <span className="w-2 h-2 rounded-full bg-white/20" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#9BA6B8]">
                  Illustrative Concept
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2 h-10 rounded-lg bg-white/[0.04] border border-white/[0.06] p-2 flex flex-col justify-center gap-1">
                  <div
                    className="h-1.5 w-3/4 rounded-full"
                    style={{ backgroundColor: item.accent, opacity: 0.7 }}
                  />
                  <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
                </div>
                <div className="h-10 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.accent, opacity: 0.85 }}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#22D3EE]">
                {item.category}
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#6C788E] group-hover:text-[#F7F9FC]" />
            </div>

            <h3 className="text-lg font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
              {item.title}
            </h3>

            <p className="mt-2 text-xs text-[#9BA6B8] leading-relaxed">
              <strong className="text-[#CBD5E1]">Challenge:</strong> {item.problem}
            </p>
            <p className="mt-1.5 text-xs text-[#9BA6B8] leading-relaxed">
              <strong className="text-[#CBD5E1]">Architecture:</strong> {item.solution}
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
            {item.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#9BA6B8]"
              >
                {tech}
              </span>
            ))}
          </div>
        </Link>
      ))}
    </div>
  );
}
