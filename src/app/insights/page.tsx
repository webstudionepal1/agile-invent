import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InsightsExplorer } from "@/components/insights/InsightsExplorer";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Insights & Engineering Blog",
  description:
    "Technical articles on software architecture, CPaaS, A2P messaging, SMS switching, enterprise RAG, AI agents, and cloud engineering.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Breadcrumbs items={[{ label: "Insights" }]} />

        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
            Engineering Perspectives
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
            Insights &amp; Technical Articles
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
            Architectural notes, protocol deep-dives, and practical engineering lessons from our software, telecom, and AI teams.
          </p>
        </div>

        <InsightsExplorer />
      </div>

      <FinalCtaSection />
    </div>
  );
}
