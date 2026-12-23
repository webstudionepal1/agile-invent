import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Approach — Architecture-First Engineering",
  description:
    "Discover how Agile Invent approaches client collaboration, business analysis, architecture-first engineering, QA, security, and long-term support.",
  path: "/our-approach",
});

const pillars = [
  {
    code: "01",
    title: "Client Collaboration",
    description:
      "We work as an embedded engineering partner—aligning weekly on priorities, staging demos, and measurable milestones.",
  },
  {
    code: "02",
    title: "Business Analysis",
    description:
      "Before proposing technology, we map your operational bottlenecks, user personas, and revenue or efficiency drivers.",
  },
  {
    code: "03",
    title: "Architecture-First Engineering",
    description:
      "Clean domain boundaries, normalized schemas, and resilient queue/API contracts prevent costly rewrites later.",
  },
  {
    code: "04",
    title: "Agile Development",
    description:
      "Iterative sprints with continuous integration, pull-request reviews, and early stakeholder feedback.",
  },
  {
    code: "05",
    title: "Quality Assurance",
    description:
      "Automated unit and integration testing, edge-case validation, and load benchmarking for high-concurrency systems.",
  },
  {
    code: "06",
    title: "Security-First Practices",
    description:
      "Strict input validation, least-privilege access, encrypted secrets, and OWASP-conscious engineering.",
  },
  {
    code: "07",
    title: "Long-Term Support",
    description:
      "Post-launch observability, dependency maintenance, and ongoing feature evolution as your business grows.",
  },
];

export default function OurApproachPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Breadcrumbs
          items={[
            { label: "Company", href: "/about" },
            { label: "Our Approach" },
          ]}
        />

        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
            Engineering Methodology
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
            Our Engineering Approach
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
            Great software is the result of disciplined thinking, clear communication, and pragmatic execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {pillars.map((p, idx) => (
            <div
              key={p.code}
              className={`surface-card rounded-2xl p-6 ${
                idx === pillars.length - 1 ? "md:col-span-2 lg:col-span-3" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs text-[#60A5FA]">
                  PILLAR {p.code}
                </span>
                <CheckCircle2 className="w-4 h-4 text-[#22D3EE]" />
              </div>
              <h2 className="text-xl font-bold text-[#F7F9FC] mb-2">
                {p.title}
              </h2>
              <p className="text-sm text-[#9BA6B8] leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/our-process"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white"
          >
            See Our 7-Step Process
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-[#F7F9FC]"
          >
            Explore Services
          </Link>
        </div>
      </div>

      <FinalCtaSection />
    </div>
  );
}
