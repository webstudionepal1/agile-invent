import Link from "next/link";
import { ArrowRight, Mail, GraduationCap, Sparkles, Code2, Cpu, Radio } from "lucide-react";
import { careersConfig } from "@/config/careers";
import { getApprovedJobs } from "@/data/jobs";
import { getApprovedInternships } from "@/data/internships";
import { recruitmentFaqs } from "@/data/faqs";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JobListingsSection } from "@/components/careers/JobListingsSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Careers at Agile Invent — Engineering, Telecom & AI",
  description: careersConfig.description,
  path: "/careers",
});

export default function CareersPage() {
  const approvedJobs = getApprovedJobs();
  const approvedInternships = getApprovedInternships();

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 space-y-20">
        {/* A. CAREERS HERO */}
        <section>
          <Breadcrumbs items={[{ label: "Careers" }]} />

          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#121A30] via-[#0D1322] to-[#17122B] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE]">
                Careers at Agile Invent
              </span>
              <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight leading-tight">
                {careersConfig.headline}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
                {careersConfig.description}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href="#open-positions"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-all"
                >
                  Explore Open Positions
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/careers/submit-resume"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-[#F7F9FC] transition-colors"
                >
                  Submit Your Resume
                </Link>
              </div>
            </div>

            {/* Custom Engineering Culture SVG / Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#0A0F1C] p-6 space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#9BA6B8]">
                  <span>AGILE INVENT LABS</span>
                  <span className="text-[#22D3EE]">DELHI • INDIA</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-blue-500/25 bg-blue-500/10 p-4 text-center">
                    <Code2 className="w-5 h-5 text-[#60A5FA] mx-auto mb-2" />
                    <span className="text-xs font-semibold text-[#F7F9FC]">Software</span>
                  </div>
                  <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/10 p-4 text-center">
                    <Radio className="w-5 h-5 text-[#22D3EE] mx-auto mb-2" />
                    <span className="text-xs font-semibold text-[#F7F9FC]">Telecom</span>
                  </div>
                  <div className="rounded-xl border border-violet-500/25 bg-violet-500/10 p-4 text-center">
                    <Cpu className="w-5 h-5 text-[#A78BFA] mx-auto mb-2" />
                    <span className="text-xs font-semibold text-[#F7F9FC]">AI Systems</span>
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#111726] p-4 text-xs text-[#9BA6B8] leading-relaxed">
                  Recruitment inquiries:{" "}
                  <a
                    href={careersConfig.recruitmentMailto}
                    className="text-[#60A5FA] font-semibold hover:underline"
                  >
                    {careersConfig.recruitmentEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* B. WHY WORK WITH US */}
        <section>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-2">
              Workplace Principles
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
              Why Work With Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {careersConfig.workplacePrinciples.map((item, idx) => (
              <div
                key={item.title}
                className={`surface-card rounded-2xl p-6 ${
                  idx === careersConfig.workplacePrinciples.length - 1
                    ? "sm:col-span-2 lg:col-span-2"
                    : ""
                }`}
              >
                <Sparkles className="w-5 h-5 text-[#22D3EE] mb-3" />
                <h3 className="text-base font-bold text-[#F7F9FC] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9BA6B8] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* C. POTENTIAL ROLE CATEGORIES */}
        <section>
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-2">
              Disciplines &amp; Talent Areas
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
              Career Categories
            </h2>
            <p className="mt-2 text-sm text-[#9BA6B8]">
              These represent the core engineering, telecom, design, and marketing disciplines we hire across as project needs grow. Active vacancies are published separately below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {careersConfig.roleCategories.map((cat) => (
              <div key={cat.department} className="surface-card rounded-2xl p-6">
                <h3 className="text-lg font-bold text-[#F7F9FC] mb-4">
                  {cat.department}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.roles.map((role) => (
                    <span
                      key={role}
                      className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-[#CBD5E1]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* D. CURRENT JOB OPENINGS */}
        <section id="open-positions" className="scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-2">
              Current Opportunities
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
              Current Job Openings
            </h2>
          </div>

          <JobListingsSection jobs={approvedJobs} />
        </section>

        {/* H. INTERNSHIP OPPORTUNITIES */}
        <section>
          <div className="surface-card rounded-3xl p-8 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] mb-2">
                  <GraduationCap className="w-4 h-4" />
                  Internship Program
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F7F9FC]">
                  Internship Opportunities
                </h2>
                <p className="mt-3 text-sm text-[#9BA6B8] leading-relaxed">
                  Potential internship tracks include {careersConfig.internshipCategories.join(", ")}.
                </p>
              </div>

              {approvedInternships.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                  {approvedInternships.map((intern) => (
                    <div
                      key={intern.slug}
                      className="rounded-xl border border-white/10 bg-[#0B101C] p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <span className="text-xs font-mono text-[#22D3EE]">
                          {intern.department}
                        </span>
                        <h3 className="text-base font-bold text-[#F7F9FC] mt-1">
                          {intern.title}
                        </h3>
                        <p className="text-xs text-[#9BA6B8] mt-1">
                          {intern.duration} • {intern.workArrangement} • {intern.location}
                        </p>
                        <p className="text-xs text-[#9BA6B8] mt-2 leading-relaxed">
                          {intern.shortDescription}
                        </p>
                      </div>
                      <Link
                        href={`/careers/apply/${intern.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white w-fit"
                      >
                        Apply for Internship
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-[#0B101C] p-6 max-w-md w-full">
                  <h3 className="text-lg font-bold text-[#F7F9FC]">
                    No Current Internship Opportunities
                  </h3>
                  <p className="mt-2 text-sm text-[#9BA6B8]">
                    We don&apos;t have active internship slots open right now, but students and freshers can submit general internship interest for upcoming cohorts.
                  </p>
                  <Link
                    href="/careers/submit-resume?interest=Internship%20Interest"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-[#22D3EE]"
                  >
                    Submit Internship Interest
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* I. RECRUITMENT FAQS */}
        <section>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-2">
              Candidate Guide
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
              Recruitment FAQs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recruitmentFaqs.map((faq) => (
              <div key={faq.question} className="surface-card rounded-2xl p-6">
                <h3 className="text-base font-bold text-[#F7F9FC]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm text-[#9BA6B8] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* J. CAREERS CONTACT CTA */}
        <section className="rounded-3xl border border-white/15 bg-gradient-to-r from-[#121C34] to-[#16132C] p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold text-[#F7F9FC]">
            Your Next Opportunity Could Start Here.
          </h2>
          <p className="mt-3 text-base text-[#9BA6B8] max-w-2xl mx-auto">
            Have questions about working with Agile Invent? Our recruitment team is available to hear from talented professionals.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={careersConfig.recruitmentMailto}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white"
            >
              <Mail className="w-4 h-4" />
              {careersConfig.recruitmentEmail}
            </a>
            <Link
              href="/careers/submit-resume"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-[#F7F9FC]"
            >
              Submit Your Resume
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
