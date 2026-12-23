import Link from "next/link";
import { companyConfig } from "@/config/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: `Cookie Policy for ${companyConfig.name}.`,
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Cookie Policy" }]} />

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F7F9FC] mb-4">
          Cookie Policy
        </h1>
        <p className="text-xs font-mono text-[#22D3EE] mb-8">
          Draft template — subject to formal legal review and company approval prior to publication.
        </p>

        <div className="surface-card rounded-2xl p-7 sm:p-9 space-y-6 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files stored by your browser to support essential site functionality, remember preferences, and optionally measure performance.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">2. Categories Used</h2>
            <p>
              We classify cookies into Essential (required for navigation and security), Analytics (optional performance measurement), and Preferences (remembering user settings).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">3. Managing Preferences</h2>
            <p>
              You can update your cookie consent settings at any time on our{" "}
              <Link href="/cookie-preferences" className="text-[#60A5FA] underline">
                Cookie Preferences
              </Link>{" "}
              page.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
