import { getJobBySlug } from "@/data/jobs";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JobApplicationForm } from "@/components/careers/JobApplicationForm";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  const title = job ? `Apply: ${job.title}` : "Job Application";
  return buildMetadata({
    title,
    description: `Submit your job application to Agile Invent.`,
    path: `/careers/apply/${slug}`,
  });
}

export default async function ApplyForJobPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  const positionTitle = job ? job.title : slug.replace(/-/g, " ");

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Careers", href: "/careers" },
            { label: `Apply: ${positionTitle}` },
          ]}
        />

        <div className="mb-8">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-2">
            Candidate Application
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F7F9FC]">
            Apply for {positionTitle}
          </h1>
          <p className="mt-2 text-sm text-[#9BA6B8]">
            Complete the form below and attach your resume in PDF, DOC, or DOCX format.
          </p>
        </div>

        <JobApplicationForm positionTitle={positionTitle} slug={slug} />
      </div>
    </div>
  );
}
