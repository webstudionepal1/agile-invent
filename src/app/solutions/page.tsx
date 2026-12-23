import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutionsData } from "@/data/solutions";
import { solutionPhotos } from "@/data/solutionPhotos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Solutions — Enterprise, CPaaS, A2P Messaging & AI Platforms",
  description:
    "Explore architected platform solutions by Agile Invent across enterprise software, CPaaS, A2P SMS, SMS switching, voice, SaaS, and AI automation.",
  path: "/solutions",
});

export default function SolutionsOverviewPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Breadcrumbs items={[{ label: "Solutions" }]} />

        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
            Platform Blueprints
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
            Production-Ready Platform Solutions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
            Each solution combines our proven reference architectures, security controls, and domain integrations—tailored to your business requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutionsData.map((sol) => (
            <Link
              key={sol.slug}
              href={`/solutions/${sol.slug}`}
              className="group surface-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                {solutionPhotos[sol.slug] && (
                  <div className="relative overflow-hidden rounded-xl border border-white/10 aspect-[16/9] mb-4">
                    <Image
                      src={solutionPhotos[sol.slug].src}
                      alt={solutionPhotos[sol.slug].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080B14]/70 via-transparent to-transparent"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#22D3EE]">
                    {sol.division.replace("-", " ")}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#6C788E] group-hover:text-[#F7F9FC] transition-colors" />
                </div>
                <h2 className="text-xl font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                  {sol.title}
                </h2>
                <p className="mt-2 text-sm text-[#9BA6B8] leading-relaxed">
                  {sol.summary}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                {sol.capabilities.slice(0, 2).map((cap) => (
                  <span
                    key={cap}
                    className="text-[11px] px-2.5 py-1 rounded bg-white/[0.04] text-[#9BA6B8]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>

      <FinalCtaSection />
    </div>
  );
}
