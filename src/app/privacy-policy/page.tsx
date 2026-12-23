import { companyConfig } from "@/config/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${companyConfig.name}.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Privacy Policy" }]} />

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F7F9FC] mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-[#22D3EE] mb-8">
          Draft template — subject to formal legal review and company approval prior to publication.
        </p>

        <div className="surface-card rounded-2xl p-7 sm:p-9 space-y-6 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">1. Overview</h2>
            <p>
              {companyConfig.name} respects your privacy and is committed to protecting personal information shared through our website ({companyConfig.officialWebsite}), project inquiry forms, and recruitment channels.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">2. Information We Collect</h2>
            <p>
              When you submit a contact inquiry or career application, we may collect your name, email address, phone number, company details, project requirements, and uploaded resume/CV files strictly for responding to your request or evaluating recruitment fit.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">3. How We Use Information</h2>
            <p>
              Information is used solely to communicate regarding requested services, evaluate job or internship applications, maintain website security, and comply with applicable legal obligations.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">4. Contact</h2>
            <p>
              For general and privacy inquiries, contact{" "}
              <a href={`mailto:${companyConfig.emails.generalContact}`} className="text-[#60A5FA] underline">
                {companyConfig.emails.generalContact}
              </a>
              . For recruitment privacy inquiries, contact{" "}
              <a href={`mailto:${companyConfig.emails.careers}`} className="text-[#60A5FA] underline">
                {companyConfig.emails.careers}
              </a>
              . Office address: {companyConfig.address.full} Phone: {companyConfig.phone.display}.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
