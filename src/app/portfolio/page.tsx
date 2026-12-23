import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PortfolioConceptMockups } from "@/components/graphics/PortfolioConceptMockups";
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
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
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
                Approved Case Studies &amp; Illustrative Concepts
              </span>
              <h2 className="text-2xl font-bold text-[#F7F9FC] mt-2">
                Illustrative Architecture Concepts &amp; Private Walkthroughs
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#9BA6B8] max-w-2xl leading-relaxed">
                We strictly publish only client-approved deployments as case studies. Below are clearly labeled illustrative concepts demonstrating our engineering patterns—and our team can walk through relevant architectures privately on a discovery call.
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
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold glass-button text-[#F7F9FC]"
                >
                  View Solution Blueprints
                </Link>
              </div>
            </div>

            <PortfolioConceptMockups />
          </div>
        )}
      </div>

      <FinalCtaSection />
    </div>
  );
}
