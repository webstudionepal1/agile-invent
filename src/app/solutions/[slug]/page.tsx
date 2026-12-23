import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { solutionsData, getSolutionBySlug } from "@/data/solutions";
import { solutionPhotos } from "@/data/solutionPhotos";
import { getServiceBySlug } from "@/data/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return solutionsData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) return {};
  return buildMetadata({
    title: sol.title,
    description: sol.summary,
    path: `/solutions/${sol.slug}`,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) notFound();

  const relatedServices = sol.relatedServiceSlugs
    .map((s) => getServiceBySlug(s))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Breadcrumbs
          items={[
            { label: "Solutions", href: "/solutions" },
            { label: sol.title },
          ]}
        />

        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#10182C] to-[#0D121F] p-8 sm:p-12 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className={solutionPhotos[sol.slug] ? "lg:col-span-7" : "lg:col-span-12"}>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE]">
              Platform Solution
            </span>
            <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
              {sol.title}
            </h1>
            <p className="mt-3 text-lg text-[#60A5FA] font-medium max-w-3xl">
              {sol.tagline}
            </p>
            <p className="mt-4 text-base text-[#9BA6B8] leading-relaxed max-w-3xl">
              {sol.overview}
            </p>
            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-all"
              >
                Request Solution Architecture
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {solutionPhotos[sol.slug] && (
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0A0F1C] aspect-[16/10]">
                <Image
                  src={solutionPhotos[sol.slug].src}
                  alt={solutionPhotos[sol.slug].alt}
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

        {/* Architecture */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#F7F9FC] mb-6">
            System Architecture
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {sol.architectureNodes.map((node) => (
              <div key={node.step} className="surface-card rounded-2xl p-6">
                <span className="font-mono text-xs text-[#22D3EE]">
                  STAGE {node.step}
                </span>
                <h3 className="text-lg font-bold text-[#F7F9FC] mt-1 mb-2">
                  {node.title}
                </h3>
                <p className="text-sm text-[#9BA6B8] leading-relaxed">
                  {node.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities & Integrations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <div className="surface-card rounded-2xl p-7">
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-4">
              Core Capabilities
            </h2>
            <ul className="space-y-3">
              {sol.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-3 text-sm text-[#9BA6B8]">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card rounded-2xl p-7">
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-4">
              Integrations &amp; Business Applications
            </h2>
            <div className="flex flex-wrap gap-2 mb-6">
              {sol.integrations.map((intg) => (
                <span
                  key={intg}
                  className="text-xs px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-[#E2E8F0]"
                >
                  {intg}
                </span>
              ))}
            </div>
            <h3 className="text-sm font-semibold text-[#F7F9FC] mb-2">
              Common Applications
            </h3>
            <ul className="space-y-2 text-sm text-[#9BA6B8]">
              {sol.businessApplications.map((app) => (
                <li key={app}>• {app}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Scalability & Security */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#F7F9FC] mb-6">
            Scalability &amp; Security
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {sol.scalabilityAndSecurity.map((item) => (
              <div key={item.title} className="surface-card rounded-2xl p-6">
                <ShieldCheck className="w-5 h-5 text-[#60A5FA] mb-3" />
                <h3 className="text-base font-bold text-[#F7F9FC] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9BA6B8] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-[#F7F9FC] mb-5">
              Supporting Engineering Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedServices.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="surface-card rounded-2xl p-6 block hover:border-blue-500/40"
                >
                  <h3 className="text-base font-bold text-[#F7F9FC]">
                    {srv.title}
                  </h3>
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
