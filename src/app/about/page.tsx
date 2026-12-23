import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight, Compass, Target, Shield, Cpu } from "lucide-react";
import { companyConfig } from "@/config/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Agile Invent — Software, Telecom & AI Engineering",
  description:
    "Learn about Agile Invent's mission, vision, engineering philosophy, and three core technology divisions in Rohini, Delhi, India.",
  path: "/about",
});

const coreValues = [
  {
    title: "Architecture-First Precision",
    description:
      "We design data models, security boundaries, and protocol contracts carefully before writing production code.",
    icon: Cpu,
  },
  {
    title: "Transparent Partnership",
    description:
      "Clear communication, realistic timelines, and honest technical trade-offs at every milestone.",
    icon: Compass,
  },
  {
    title: "Security & Reliability",
    description:
      "Input validation, access isolation, and graceful failure handling built into every layer.",
    icon: Shield,
  },
  {
    title: "Outcome Orientation",
    description:
      "Technology exists to solve real business bottlenecks, accelerate workflows, and enable scale.",
    icon: Target,
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Breadcrumbs items={[{ label: "About Us" }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
              About {companyConfig.name}
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
              Technology Engineering Focused on Real Business Needs.
            </h1>
            <p className="mt-4 text-lg text-[#22D3EE] font-medium">
              {companyConfig.supportingHeadline}
            </p>
            <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
              {companyConfig.description}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0C1220] aspect-[16/10]">
              <Image
                src="/images/about/engineering-workspace.jpg"
                alt="Software engineering workstation displaying application source code"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
                priority
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080B14]/70 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          <div className="surface-card rounded-2xl p-8">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#60A5FA]">
              Our Mission
            </span>
            <h2 className="text-2xl font-bold text-[#F7F9FC] mt-2 mb-3">
              Turn Ambitious Ideas Into Dependable Systems
            </h2>
            <p className="text-sm sm:text-base text-[#9BA6B8] leading-relaxed">
              To empower startups, growing businesses, and enterprises with thoughtfully architected software, resilient communication platforms, and practical AI systems that stand up to real-world scale.
            </p>
          </div>

          <div className="surface-card rounded-2xl p-8">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#22D3EE]">
              Our Vision
            </span>
            <h2 className="text-2xl font-bold text-[#F7F9FC] mt-2 mb-3">
              A Complete Technology Engineering Partner
            </h2>
            <p className="text-sm sm:text-base text-[#9BA6B8] leading-relaxed">
              To bridge digital product engineering, telecom messaging infrastructure, and intelligent automation—helping organizations build connected, future-ready platforms.
            </p>
          </div>
        </div>

        {/* Three Divisions */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F7F9FC] mb-6">
            Three Core Engineering Divisions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {companyConfig.divisions.map((div) => (
              <div key={div.id} className="surface-card rounded-2xl p-6">
                <span className="text-xs font-mono text-[#22D3EE]">{div.code}</span>
                <h3 className="text-lg font-bold text-[#F7F9FC] mt-1 mb-2">
                  {div.title}
                </h3>
                <p className="text-sm text-[#9BA6B8] leading-relaxed">
                  {div.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F7F9FC] mb-6">
            Engineering Philosophy &amp; Core Values
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="surface-card rounded-2xl p-6">
                  <Icon className="w-5 h-5 text-[#60A5FA] mb-3" />
                  <h3 className="text-base font-bold text-[#F7F9FC] mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#9BA6B8] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Office Location & Links */}
        <section className="surface-card rounded-2xl p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#22D3EE]">
              Office Location
            </span>
            <h2 className="text-2xl font-bold text-[#F7F9FC]">
              {companyConfig.name} — New Delhi, India
            </h2>
            <div className="flex items-start gap-2.5 text-sm text-[#9BA6B8]">
              <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
              <address className="not-italic">{companyConfig.address.full}</address>
            </div>
            <div className="flex flex-wrap gap-6 pt-1 text-sm">
              <a
                href={companyConfig.phone.href}
                className="inline-flex items-center gap-2 text-[#F7F9FC] hover:text-[#60A5FA]"
              >
                <Phone className="w-4 h-4 text-[#22D3EE]" />
                {companyConfig.phone.display}
              </a>
              {companyConfig.emails.generalContact && (
                <a
                  href={`mailto:${companyConfig.emails.generalContact}`}
                  className="inline-flex items-center gap-2 text-[#F7F9FC] hover:text-[#60A5FA]"
                >
                  <Mail className="w-4 h-4 text-[#60A5FA]" />
                  {companyConfig.emails.generalContact}
                </a>
              )}
              <a
                href={`mailto:${companyConfig.emails.careers}`}
                className="inline-flex items-center gap-2 text-[#F7F9FC] hover:text-[#60A5FA]"
              >
                <Mail className="w-4 h-4 text-[#A78BFA]" />
                {companyConfig.emails.careers} (Careers)
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/our-approach"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-[#F7F9FC]"
            >
              Our Approach
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white"
            >
              Explore Careers
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </div>

      <FinalCtaSection />
    </div>
  );
}
