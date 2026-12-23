import { companyConfig } from "@/config/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions for using ${companyConfig.name}'s website.`,
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F7F9FC] mb-4">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs font-mono text-[#22D3EE] mb-8">
          Draft template — subject to formal legal review and company approval prior to publication.
        </p>

        <div className="surface-card rounded-2xl p-7 sm:p-9 space-y-6 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing {companyConfig.officialWebsite}, you agree to comply with these Terms &amp; Conditions and applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">2. Intellectual Property</h2>
            <p>
              All website content, architecture descriptions, original graphics, and trademarks displayed on this site belong to {companyConfig.name} unless otherwise stated.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">3. Engagement Scope</h2>
            <p>
              Information on this website is provided for informational purposes. Specific software development, CPaaS, or AI deliverables are governed exclusively by signed statements of work and service agreements.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">4. Contact</h2>
            <p>
              {companyConfig.name} • {companyConfig.address.full} • {companyConfig.phone.display}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
