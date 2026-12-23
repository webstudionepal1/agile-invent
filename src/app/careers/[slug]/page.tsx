import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import { getJobBySlug, getApprovedJobs } from "@/data/jobs";
import { companyConfig } from "@/config/company";
import { formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) return {};
  return buildMetadata({
    title: `${job.title} — Careers`,
    description: job.shortDescription,
    path: `/careers/${job.slug}`,
  });
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = getJobBySlug(slug);
  if (!job) notFound();

  const related = getApprovedJobs()
    .filter((j) => j.slug !== job.slug)
    .slice(0, 3);

  const jobPostingSchema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.datePosted,
    validThrough: job.applicationDeadline,
    employmentType: job.employmentType.toUpperCase().replace("-", "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: companyConfig.name,
      sameAs: companyConfig.officialWebsite,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: "IN",
      },
    },
  };

  return (
    <div className="pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Careers", href: "/careers" },
            { label: job.title },
          ]}
        />

        <div className="surface-card rounded-3xl p-8 sm:p-10 mb-10">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#22D3EE]">
            {job.department}
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#F7F9FC]">
            {job.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-4 text-xs sm:text-sm text-[#9BA6B8]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#60A5FA]" />
              {job.location} ({job.workArrangement})
            </span>
            <span>{job.employmentType}</span>
            <span>Experience: {job.experience}</span>
            {job.applicationDeadline && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#22D3EE]" />
                Deadline: {formatDate(job.applicationDeadline)}
              </span>
            )}
          </div>

          <div className="mt-6">
            <Link
              href={`/careers/apply/${job.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white"
            >
              Apply Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="space-y-8 surface-card rounded-2xl p-7 sm:p-9 text-sm sm:text-base text-[#CBD5E1]">
          <section>
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-2">Role Overview</h2>
            <p className="leading-relaxed">{job.description}</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-2">Responsibilities</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[#9BA6B8]">
              {job.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-2">Required Skills</h2>
            <ul className="list-disc pl-5 space-y-1.5 text-[#9BA6B8]">
              {job.requiredSkills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>

          {job.preferredQualifications.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#F7F9FC] mb-2">
                Preferred Qualifications
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[#9BA6B8]">
                {job.preferredQualifications.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </section>
          )}

          {job.educationRequirements && (
            <section>
              <h2 className="text-xl font-bold text-[#F7F9FC] mb-2">Education</h2>
              <p className="text-[#9BA6B8]">{job.educationRequirements}</p>
            </section>
          )}

          {job.benefits && job.benefits.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#F7F9FC] mb-2">Benefits</h2>
              <ul className="list-disc pl-5 space-y-1.5 text-[#9BA6B8]">
                {job.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-4">
              Related Open Positions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/careers/${rel.slug}`}
                  className="surface-card rounded-2xl p-5 block"
                >
                  <span className="text-xs font-mono text-[#22D3EE]">
                    {rel.department}
                  </span>
                  <h3 className="text-base font-bold text-[#F7F9FC] mt-1">
                    {rel.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
