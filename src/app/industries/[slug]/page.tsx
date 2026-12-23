import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, CheckCircle2, ArrowUpRight } from "lucide-react";
import { industriesData, getIndustryBySlug } from "@/data/industries";
import { getServiceBySlug } from "@/data/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

const industryPhotos: Record<string, { src: string; alt: string }> = {
  telecom: {
    src: "/images/services/telecom-fiber.jpg",
    alt: "Telecommunications switching hardware and fiber-optic patch cabling",
  },
  saas: {
    src: "/images/services/custom-software.jpg",
    alt: "Software engineering workstation for SaaS product development",
  },
  enterprise: {
    src: "/images/services/cloud-datacenter.jpg",
    alt: "Enterprise server infrastructure and cloud data center hardware",
  },
};

export function generateStaticParams() {
  return industriesData.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) return {};
  return buildMetadata({
    title: `${ind.title} Software & Technology Solutions`,
    description: ind.summary,
    path: `/industries/${ind.slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  const services = ind.recommendedServices
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Industries", href: "/industries" },
            { label: ind.title },
          ]}
        />

        <div className="rounded-3xl border border-white/10 bg-[#101626] p-8 sm:p-12 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={industryPhotos[ind.slug] ? "lg:col-span-7" : "lg:col-span-12"}>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE]">
              Industry Focus
            </span>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#F7F9FC]">
              {ind.title}
            </h1>
            <p className="mt-3 text-lg text-[#60A5FA] font-medium max-w-3xl">
              {ind.tagline}
            </p>
            <p className="mt-4 text-base text-[#9BA6B8] leading-relaxed max-w-3xl">
              {ind.summary}
            </p>
          </div>
          {industryPhotos[ind.slug] && (
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 aspect-[16/10]">
                <Image
                  src={industryPhotos[ind.slug].src}
                  alt={industryPhotos[ind.slug].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="surface-card rounded-2xl p-7">
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-4">
              Industry Challenges
            </h2>
            <ul className="space-y-3">
              {ind.challenges.map((ch) => (
                <li key={ch} className="flex items-start gap-3 text-sm text-[#9BA6B8]">
                  <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card rounded-2xl p-7">
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-4">
              Software Requirements
            </h2>
            <ul className="space-y-3">
              {ind.softwareRequirements.map((req) => (
                <li key={req} className="flex items-start gap-3 text-sm text-[#9BA6B8]">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#F7F9FC] mb-6">
            Proposed Solutions &amp; Use Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            {ind.proposedSolutions.map((ps) => (
              <div key={ps.title} className="surface-card rounded-2xl p-6">
                <h3 className="text-lg font-bold text-[#F7F9FC] mb-2">
                  {ps.title}
                </h3>
                <p className="text-sm text-[#9BA6B8]">{ps.description}</p>
              </div>
            ))}
          </div>
          <div className="surface-card rounded-2xl p-6">
            <h3 className="text-base font-bold text-[#F7F9FC] mb-3">
              Key Use Cases
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ind.useCases.map((uc) => (
                <div
                  key={uc}
                  className="rounded-xl border border-white/10 bg-[#0E1422] p-4 text-sm text-[#9BA6B8]"
                >
                  {uc}
                </div>
              ))}
            </div>
          </div>
        </section>

        {services.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#F7F9FC] mb-5">
              Recommended Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {services.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="group surface-card rounded-2xl p-6 block"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#F7F9FC] group-hover:text-[#60A5FA]">
                      {srv.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#6C788E]" />
                  </div>
                  <p className="mt-2 text-sm text-[#9BA6B8] line-clamp-2">
                    {srv.summary}
                  </p>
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
