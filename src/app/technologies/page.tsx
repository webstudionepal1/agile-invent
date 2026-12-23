import { technologiesData } from "@/data/technologies";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Technologies — Frontend, Backend, Mobile, AI, Cloud & Telecom",
  description:
    "Explore the production technology stack Agile Invent uses across React, Next.js, Python, Node.js, PostgreSQL, PyTorch, AWS, Docker, SMPP, and SIP.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Technologies" }]} />

        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
            Technology Ecosystem
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
            Modern, Battle-Tested Engineering Stacks
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
            We choose technologies for long-term maintainability, performance, and protocol compatibility—not hype.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {technologiesData.map((category) => (
            <div key={category.id} className="surface-card rounded-2xl p-7">
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#60A5FA]">
                {category.division}
              </span>
              <h2 className="text-2xl font-bold text-[#F7F9FC] mt-1 mb-2">
                {category.name}
              </h2>
              <p className="text-sm text-[#9BA6B8] mb-5">
                {category.description}
              </p>

              <div className="space-y-3">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0E1422] px-4 py-3"
                  >
                    <span className="text-sm font-semibold text-[#F7F9FC]">
                      {item.name}
                    </span>
                    <span className="text-xs text-[#9BA6B8] text-right">
                      {item.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <FinalCtaSection />
    </div>
  );
}
