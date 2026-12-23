import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TechLogoGrid } from "@/components/sections/TechLogoGrid";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Technologies — Frontend, Backend, AI, Data, Cloud & Telecom",
  description:
    "Built with technologies that power modern software: React, Next.js, TypeScript, Python, Node.js, PyTorch, TensorFlow, PostgreSQL, Redis, AWS, Docker, Kubernetes, and SMPP.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Breadcrumbs items={[{ label: "Technologies" }]} />

        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
            Technology Ecosystem
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
            Built with Technologies That Power Modern Software.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
            We work with modern development frameworks, programming languages, databases, AI platforms and cloud technologies to engineer solutions suited to different business requirements.
          </p>
        </div>

        <TechLogoGrid showRoleDetails />
      </div>

      <FinalCtaSection />
    </div>
  );
}
