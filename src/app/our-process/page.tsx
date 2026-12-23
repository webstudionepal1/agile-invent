import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DevelopmentProcessTimeline } from "@/components/sections/DevelopmentProcessTimeline";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Process — Discovery to Continuous Improvement",
  description:
    "Explore Agile Invent's 7-phase software delivery lifecycle: Discovery, Strategy, Design, Development, Testing, Deployment, and Continuous Improvement.",
  path: "/our-process",
});

export default function OurProcessPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Breadcrumbs
          items={[
            { label: "Company", href: "/about" },
            { label: "Our Process" },
          ]}
        />

        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
            Delivery Lifecycle
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
            A Structured Approach to Engineering Better Solutions.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
            A structured, transparent 7-step lifecycle designed to reduce delivery risk and maintain engineering velocity.
          </p>
        </div>

        <DevelopmentProcessTimeline />
      </div>

      <FinalCtaSection />
    </div>
  );
}
