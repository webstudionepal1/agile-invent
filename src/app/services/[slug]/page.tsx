import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, AlertTriangle } from "lucide-react";
import { servicesData, getServiceBySlug } from "@/data/services";
import { servicesConfig } from "@/config/services";
import { companyConfig } from "@/config/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

const servicePhotos: Record<string, { src: string; alt: string }> = {
  "custom-software-development": {
    src: "/images/services/custom-software.jpg",
    alt: "Software engineering workstation with code editor and reference monitor",
  },
  "web-development": {
    src: "/images/services/web-development.jpg",
    alt: "Web application source code on a high-resolution developer display",
  },
  "mobile-app-development": {
    src: "/images/services/mobile-app.jpg",
    alt: "Modern smartphone displaying mobile application interfaces",
  },
  "ai-ml-development": {
    src: "/images/services/ai-engineering.jpg",
    alt: "High-density compute hardware and processor architecture for AI workloads",
  },
  "generative-ai-development": {
    src: "/images/services/ai-engineering.jpg",
    alt: "Compute hardware supporting generative AI and machine learning models",
  },
  "cloud-devops": {
    src: "/images/services/cloud-datacenter.jpg",
    alt: "Enterprise data center server racks and cloud infrastructure hardware",
  },
  "cpaas-development": {
    src: "/images/services/telecom-fiber.jpg",
    alt: "Telecom network patch panel and high-speed communication cabling",
  },
  "sms-software-development": {
    src: "/images/services/telecom-fiber.jpg",
    alt: "Network switching hardware for enterprise SMS software platforms",
  },
  "a2p-messaging-development": {
    src: "/images/services/telecom-fiber.jpg",
    alt: "Carrier network connectivity hardware for A2P messaging pipelines",
  },
  "sms-gateway-development": {
    src: "/images/services/telecom-fiber.jpg",
    alt: "Telecom gateway network switches and structured cabling",
  },
  "sms-switching-development": {
    src: "/images/services/telecom-fiber.jpg",
    alt: "High-throughput network routing hardware for SMS switching",
  },
  "smpp-development": {
    src: "/images/services/telecom-fiber.jpg",
    alt: "Dedicated network links supporting SMPP protocol connectivity",
  },
  "voice-platform-development": {
    src: "/images/services/telecom-fiber.jpg",
    alt: "Telecom infrastructure supporting SIP and voice communication systems",
  },
};

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    keywords: [service.title, ...service.techStack],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = service.relatedSlugs
    .map((rSlug) => getServiceBySlug(rSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: {
      "@type": "Organization",
      name: companyConfig.name,
      url: companyConfig.officialWebsite,
    },
  };

  return (
    <div className="pt-28 pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
        />

        {/* Hero */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#121A2E] via-[#0D1322] to-[#111526] p-8 sm:p-12 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={servicePhotos[service.slug] ? "lg:col-span-7" : "lg:col-span-12"}>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/30 text-[#60A5FA] flex items-center justify-center">
                <ServiceIcon name={service.iconName} className="w-5 h-5" />
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#22D3EE]">
                {servicesConfig.divisionLabels[service.division]}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight max-w-4xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-[#60A5FA] font-medium max-w-3xl">
              {service.tagline}
            </p>
            <p className="mt-4 text-base text-[#9BA6B8] leading-relaxed max-w-3xl">
              {service.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-all"
              >
                Discuss Your Project
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold glass-button text-[#F7F9FC] transition-colors"
              >
                Explore Platform Solutions
              </Link>
            </div>
          </div>

          {servicePhotos[service.slug] && (
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0A0F1C] aspect-[16/10]">
                <Image
                  src={servicePhotos[service.slug].src}
                  alt={servicePhotos[service.slug].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080B14]/65 via-transparent to-transparent"
                />
              </div>
            </div>
          )}
        </div>

        {/* Business Challenges & Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="surface-card rounded-2xl p-7">
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-4">
              Business Challenges We Solve
            </h2>
            <ul className="space-y-3.5">
              {service.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-3 text-sm text-[#9BA6B8]">
                  <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card rounded-2xl p-7">
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-4">
              Key Engineering Features
            </h2>
            <ul className="space-y-3.5">
              {service.features.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-sm text-[#9BA6B8]">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Detailed Capabilities */}
        <section className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F7F9FC] mb-6">
            Detailed Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {service.capabilities.map((cap) => (
              <div key={cap.title} className="surface-card rounded-2xl p-6">
                <h3 className="text-lg font-bold text-[#F7F9FC] mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-[#9BA6B8] leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture Workflow Illustration */}
        <section className="mb-12 rounded-2xl border border-white/10 bg-[#0D1322] p-7 sm:p-9">
          <h2 className="text-2xl font-bold text-[#F7F9FC] mb-2">
            Reference Architecture Flow
          </h2>
          <p className="text-sm text-[#9BA6B8] mb-6">
            Typical system layering we design for {service.shortTitle.toLowerCase()} engagements.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.architectureSteps.map((step, i) => (
              <div
                key={step.label}
                className="rounded-xl border border-white/10 bg-[#131A29] p-5"
              >
                <span className="font-mono text-xs text-[#22D3EE]">
                  LAYER 0{i + 1}
                </span>
                <h3 className="text-base font-bold text-[#F7F9FC] mt-1">
                  {step.label}
                </h3>
                <p className="text-xs text-[#9BA6B8] mt-1.5 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack & Use Cases */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          <div className="lg:col-span-5 surface-card rounded-2xl p-7">
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-4">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[#E2E8F0]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 surface-card rounded-2xl p-7">
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-4">
              Industry Use Cases
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.useCases.map((uc) => (
                <div
                  key={uc.industry}
                  className="rounded-xl border border-white/10 bg-[#0F1524] p-4"
                >
                  <div className="text-xs font-mono text-[#60A5FA] mb-1">
                    {uc.industry}
                  </div>
                  <p className="text-sm text-[#9BA6B8]">{uc.scenario}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Development Process */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#F7F9FC] mb-6">
            Delivery Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {service.processSteps.map((ps, idx) => (
              <div key={ps.phase} className="surface-card rounded-2xl p-5">
                <span className="font-mono text-xs text-[#60A5FA]">
                  PHASE 0{idx + 1}
                </span>
                <h3 className="text-base font-bold text-[#F7F9FC] mt-1 mb-1.5">
                  {ps.phase}
                </h3>
                <p className="text-sm text-[#9BA6B8]">{ps.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        {service.faqs.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-[#F7F9FC] mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq) => (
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
        )}

        {/* Related Services */}
        {related.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#F7F9FC] mb-6">
              Related Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group surface-card rounded-2xl p-6 block"
                >
                  <h3 className="text-base font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                    {rel.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#9BA6B8] line-clamp-2">
                    {rel.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#22D3EE]">
                    Explore Service
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      <FinalCtaSection />
    </div>
  );
}
