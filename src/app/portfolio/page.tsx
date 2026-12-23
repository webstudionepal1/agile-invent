import Link from "next/link";
import { ArrowUpRight, Layers, Radio, Cpu } from "lucide-react";
import { projectsData } from "@/data/projects";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Portfolio & Case Studies",
  description:
    "Explore approved engineering case studies and technical solution blueprints from Agile Invent.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Portfolio" }]} />

        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
            Selected Work
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
            Portfolio &amp; Case Studies
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
            We strictly publish only real, client-approved projects and verified outcomes.
          </p>
        </div>

        {projectsData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectsData.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group surface-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#22D3EE]">
                      {project.category}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#6C788E] group-hover:text-[#F7F9FC]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#F7F9FC] group-hover:text-[#60A5FA]">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#9BA6B8]">{project.summary}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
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
        ) : (
          <div className="space-y-8">
            <div className="surface-card rounded-2xl p-8 sm:p-10">
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#22D3EE]">
                Approved Case Studies Only
              </span>
              <h2 className="text-2xl font-bold text-[#F7F9FC] mt-2">
                Public Case Studies Pending Client Publication Approval
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#9BA6B8] max-w-2xl leading-relaxed">
                Many of our custom software, CPaaS, and enterprise AI engagements are delivered under strict confidentiality agreements. Rather than fabricating client names or placeholder metrics, we share relevant architecture walkthroughs privately upon request.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                >
                  Request a Private Walkthrough
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-[#F7F9FC]"
                >
                  View Solution Blueprints
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <Link href="/solutions/enterprise-software" className="surface-card rounded-2xl p-6 block">
                <Layers className="w-5 h-5 text-[#60A5FA] mb-3" />
                <h3 className="text-lg font-bold text-[#F7F9FC]">
                  Digital &amp; SaaS Architectures
                </h3>
                <p className="mt-2 text-sm text-[#9BA6B8]">
                  Explore how we structure multi-tenant SaaS and enterprise operational platforms.
                </p>
              </Link>
              <Link href="/solutions/cpaas-platform" className="surface-card rounded-2xl p-6 block">
                <Radio className="w-5 h-5 text-[#22D3EE] mb-3" />
                <h3 className="text-lg font-bold text-[#F7F9FC]">
                  CPaaS &amp; SMS Switching Cores
                </h3>
                <p className="mt-2 text-sm text-[#9BA6B8]">
                  Inspect our SMPP, A2P routing, and carrier failover blueprints.
                </p>
              </Link>
              <Link href="/solutions/ai-automation" className="surface-card rounded-2xl p-6 block">
                <Cpu className="w-5 h-5 text-[#A78BFA] mb-3" />
                <h3 className="text-lg font-bold text-[#F7F9FC]">
                  RAG &amp; Agentic AI Systems
                </h3>
                <p className="mt-2 text-sm text-[#9BA6B8]">
                  See how we deploy permission-aware enterprise AI assistants.
                </p>
              </Link>
            </div>
          </div>
        )}
      </div>

      <FinalCtaSection />
    </div>
  );
}
