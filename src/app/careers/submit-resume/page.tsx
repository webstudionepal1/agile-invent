import { Mail } from "lucide-react";
import { careersConfig } from "@/config/careers";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GeneralResumeForm } from "@/components/careers/GeneralResumeForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Submit Your Resume — Agile Invent Careers",
  description:
    "Don't see a suitable opening? Share your resume and profile with Agile Invent's recruitment team for future opportunities.",
  path: "/careers/submit-resume",
});

export default async function SubmitResumePage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const { interest } = await searchParams;

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Careers", href: "/careers" },
            { label: "Submit Your Resume" },
          ]}
        />

        <div className="mb-8">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-2">
            Talent Network
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F7F9FC]">
            Submit Your Resume
          </h1>
          <p className="mt-3 text-base text-[#9BA6B8]">
            Don&apos;t see a suitable opening? Share your profile with us for future opportunities.
          </p>
          <p className="mt-2 text-sm text-[#9BA6B8]">
            Direct recruitment enquiries:{" "}
            <a
              href={careersConfig.recruitmentMailto}
              className="inline-flex items-center gap-1.5 text-[#60A5FA] hover:underline font-medium"
            >
              <Mail className="w-3.5 h-3.5" />
              {careersConfig.recruitmentEmail}
            </a>
          </p>
        </div>

        <GeneralResumeForm defaultInterest={interest || "Full-time / General"} />
      </div>
    </div>
  );
}
