import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { industriesData } from "@/data/industries";
import { industryPhotos } from "@/data/industryPhotos";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industries — Telecom, Fintech, Healthcare, SaaS & Enterprise",
  description:
    "Explore how Agile Invent engineers custom software, messaging platforms, and AI systems for diverse industries.",
  path: "/industries",
});

export default function IndustriesOverviewPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Breadcrumbs items={[{ label: "Industries" }]} />

        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
            Industry Expertise
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
            Engineering Built for Sector Realities
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
            Every sector has unique throughput, compliance, and customer-experience demands. Explore our domain-specific architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {industriesData.map((ind) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group surface-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                {industryPhotos[ind.slug] && (
                  <div className="relative overflow-hidden rounded-xl border border-white/10 aspect-[16/9] mb-4">
                    <Image
                      src={industryPhotos[ind.slug].src}
                      alt={industryPhotos[ind.slug].alt}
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
                  <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#22D3EE]">
                    {ind.shortTitle}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#6C788E] group-hover:text-[#F7F9FC]" />
                </div>
                <h2 className="text-xl font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                  {ind.title}
                </h2>
                <p className="mt-2 text-sm text-[#9BA6B8] leading-relaxed">
                  {ind.summary}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/[0.06] text-xs font-medium text-[#60A5FA]">
                View Challenges &amp; Solutions →
              </div>
            </Link>
          ))}
        </div>
      </div>

      <FinalCtaSection />
    </div>
  );
}
