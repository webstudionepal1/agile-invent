import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { servicePhotos } from "@/data/servicePhotos";
import { companyConfig } from "@/config/company";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services — Software, Telecom CPaaS & AI Engineering",
  description:
    "Explore Agile Invent's 21 specialized engineering services across Digital Engineering, Telecom & CPaaS Platforms, and AI & Intelligent Systems.",
  path: "/services",
});

export default function ServicesOverviewPage() {
  return (
    <div className="pt-28 pb-10">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Breadcrumbs items={[{ label: "Services" }]} />

        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
            Engineering Capabilities
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight">
            Specialized Software, Communication &amp; AI Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
            Every engagement is led by domain-focused engineers across our three core divisions—delivering maintainable codebases, resilient infrastructure, and measurable business outcomes.
          </p>
        </div>

        <div className="space-y-16">
          {companyConfig.divisions.map((division) => {
            const divServices = servicesData.filter(
              (s) => s.division === division.id
            );
            return (
              <section key={division.id}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#22D3EE]">
                      {division.code}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#F7F9FC] mt-1">
                      {division.title}
                    </h2>
                  </div>
                  <p className="text-sm text-[#9BA6B8] max-w-md">
                    {division.summary}
                  </p>
                </div>

                <div
                  className={
                    divServices.length === 2
                      ? "grid grid-cols-1 md:grid-cols-2 gap-5"
                      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                  }
                >
                  {divServices.map((service, idx) => {
                    const isLastOrphan3 =
                      divServices.length > 2 &&
                      divServices.length % 3 === 1 &&
                      idx === divServices.length - 1;
                    return (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className={`group surface-card rounded-2xl p-6 flex flex-col justify-between ${
                        isLastOrphan3 ? "md:col-span-2 lg:col-span-3" : ""
                      }`}
                    >
                      <div>
                        {servicePhotos[service.slug] && (
                          <div className="relative overflow-hidden rounded-xl border border-white/10 aspect-[16/9] mb-4">
                            <Image
                              src={servicePhotos[service.slug].src}
                              alt={servicePhotos[service.slug].alt}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-[#080B14]/70 via-transparent to-transparent"
                            />
                          </div>
                        )}
                        <div className="flex items-center justify-between mb-4">
                          <span className="w-10 h-10 rounded-xl bg-blue-500/12 border border-blue-500/25 text-[#60A5FA] flex items-center justify-center">
                            <ServiceIcon name={service.iconName} className="w-5 h-5" />
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-[#6C788E] group-hover:text-[#F7F9FC] transition-colors" />
                        </div>
                        <h3 className="text-lg font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm text-[#9BA6B8] leading-relaxed">
                          {service.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                        {service.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#9BA6B8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>

      <FinalCtaSection />
    </div>
  );
}
