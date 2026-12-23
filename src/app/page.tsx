import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Radio,
  Code2,
  ShieldCheck,
  Layers,
  Workflow,
  BrainCircuit,
} from "lucide-react";
import { companyConfig } from "@/config/company";
import { servicesConfig } from "@/config/services";
import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { ThreeHeroCanvas } from "@/components/graphics/ThreeHeroCanvas";
import { AboutEngineeringVisual } from "@/components/graphics/AboutEngineeringVisual";
import { TelecomArchitectureDiagram } from "@/components/graphics/TelecomArchitectureDiagram";
import { AiEngineeringPanel } from "@/components/graphics/AiEngineeringPanel";
import { CloudEngineeringVisual } from "@/components/graphics/CloudEngineeringVisual";
import { PortfolioConceptMockups } from "@/components/graphics/PortfolioConceptMockups";
import { TechLogoGrid } from "@/components/sections/TechLogoGrid";
import { DevelopmentProcessTimeline } from "@/components/sections/DevelopmentProcessTimeline";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Reveal } from "@/components/animations/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${companyConfig.name} — Software, AI, Cloud & Telecom Engineering`,
  description: companyConfig.heroDescription,
  path: "/",
});

const aboutPrinciples = [
  "Understand the business before building the technology.",
  "Choose technologies based on actual requirements.",
  "Build scalable and maintainable software.",
  "Prioritize security and reliability.",
  "Focus on practical business outcomes.",
  "Support continuous improvement.",
];

const whyPoints = [
  {
    title: "Business-First Thinking",
    description:
      "We focus on understanding business requirements before recommending technology.",
    icon: Workflow,
  },
  {
    title: "Engineering-Led Development",
    description:
      "We consider architecture, maintainability, performance and scalability throughout development.",
    icon: Code2,
  },
  {
    title: "Modern Technology",
    description:
      "We use relevant modern frameworks, cloud platforms and development tools.",
    icon: Cpu,
  },
  {
    title: "Connected Solutions",
    description:
      "We bring applications, APIs, databases and external services together through thoughtful integration.",
    icon: Layers,
  },
  {
    title: "Practical AI Adoption",
    description:
      "We focus on useful AI applications that address identifiable business needs.",
    icon: BrainCircuit,
  },
  {
    title: "Long-Term Maintainability",
    description:
      "We aim to build solutions that can evolve alongside changing business requirements.",
    icon: ShieldCheck,
  },
];

const homeIndustries = [
  {
    slug: "fintech",
    title: "Financial Technology",
    description:
      "Digital applications, payment integrations, financial workflows and business platforms.",
  },
  {
    slug: "telecom",
    title: "Telecommunications",
    description:
      "Messaging infrastructure, SMS integration, communication APIs and telecom software systems.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    description:
      "Digital applications, workflow systems and connected healthcare technology.",
  },
  {
    slug: "education",
    title: "Education",
    description:
      "Learning platforms, administration systems and digital education applications.",
  },
  {
    slug: "ecommerce",
    title: "E-commerce and Retail",
    description:
      "Online commerce applications, business automation and customer-facing platforms.",
  },
  {
    slug: "enterprise",
    title: "Enterprise and SaaS",
    description:
      "Enterprise dashboards, SaaS platforms, workflow applications and integrated business systems.",
  },
  {
    slug: "logistics",
    title: "Logistics and Operations",
    description:
      "Operational platforms, process automation, tracking applications and system integration.",
  },
];

const cloudCapabilities = [
  "AWS cloud infrastructure & architecture",
  "Docker containerization & Kubernetes orchestration",
  "CI/CD implementation with GitHub Actions",
  "Nginx reverse proxy & TLS configuration",
  "Infrastructure monitoring & resource optimization",
  "Cloud migration & deployment automation",
];

const telecomCapabilities = [
  "SMS gateway & switching platform software",
  "A2P messaging infrastructure & OTP routing",
  "SMPP protocol integration & supplier connectivity",
  "Voice communication & SIP API integration",
  "Messaging reporting, DLR pipelines & monitoring",
  "Communication platform administration portals",
];

const aiCapabilitiesList = [
  "Generative AI applications",
  "Large Language Model integration",
  "Retrieval-Augmented Generation (RAG)",
  "AI agents & workflow automation",
  "Semantic search & vector databases",
  "Machine learning & document processing",
];

export default function HomePage() {
  const bentoServices = servicesConfig.homeBentoOrder
    .map((slug) => servicesData.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-28 pb-20 px-4 sm:px-6 lg:px-10 xl:px-14 bg-tech-grid">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.12),transparent_55%)] pointer-events-none"
        />
        <ThreeHeroCanvas />

        <div className="relative z-10 max-w-[1680px] mx-auto w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass border-blue-500/30 text-xs font-mono uppercase tracking-[0.18em] text-[#60A5FA] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
              Software • Cloud • AI • Telecom Engineering
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F7F9FC] leading-[1.08]">
              {companyConfig.tagline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#9BA6B8] leading-relaxed max-w-2xl">
              {companyConfig.heroDescription}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-all shadow-[0_0_32px_rgba(59,130,246,0.35)]"
              >
                Discuss Your Project
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold glass-button text-[#F7F9FC]"
              >
                Explore Our Expertise
                <ArrowRight className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Three Primary Business Divisions */}
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4">
            {companyConfig.divisions.map((div) => (
              <div
                key={div.id}
                className="glass-card glass-hover rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={
                      div.accent === "cyan"
                        ? "text-xs font-mono uppercase tracking-[0.18em] text-[#22D3EE]"
                        : div.accent === "violet"
                        ? "text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA]"
                        : "text-xs font-mono uppercase tracking-[0.18em] text-[#60A5FA]"
                    }
                  >
                    {div.code}
                  </span>
                  {div.accent === "cyan" ? (
                    <Radio className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                  ) : div.accent === "violet" ? (
                    <Cpu className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
                  ) : (
                    <Code2 className="w-4 h-4 text-[#60A5FA]" aria-hidden="true" />
                  )}
                </div>
                <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">
                  {div.title}
                </h2>
                <p className="text-sm text-[#9BA6B8] leading-relaxed">
                  {div.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT AGILE INVENT */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-white/[0.06] bg-[#0B0F1B]">
        <div className="max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
              About Agile Invent
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC] leading-tight">
              Technology Engineering Focused on Real Business Needs.
            </h2>
            <p className="mt-5 text-base text-[#9BA6B8] leading-relaxed">
              {companyConfig.description}
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#9BA6B8] leading-relaxed">
              From custom applications and enterprise platforms to AI-powered systems, cloud environments and communication solutions, our focus is on building technology that addresses real business challenges.
            </p>
            <ul className="mt-6 space-y-2.5">
              {aboutPrinciples.map((principle) => (
                <li key={principle} className="flex items-center gap-2.5 text-sm text-[#CBD5E1]">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0" aria-hidden="true" />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass-button text-[#F7F9FC]"
              >
                About Agile Invent
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/our-approach"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#60A5FA] hover:text-[#22D3EE] transition-colors"
              >
                Our Engineering Approach
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <AboutEngineeringVisual />
          </Reveal>
        </div>
      </section>

      {/* 3. CORE SERVICES */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-white/[0.06]">
        <div className="max-w-[1680px] mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
                Engineering Services
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
                Capabilities Built Around Business Outcomes
              </h2>
              <p className="mt-3 text-[#9BA6B8]">
                Custom software, web and mobile applications, APIs, cloud infrastructure, AI systems, and communication engineering.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-[#22D3EE] shrink-0"
            >
              View All 21 Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bentoServices.map((service) => {
              const isWide = service.bentoSpan === "wide";
              const accentClass =
                service.accentColor === "cyan"
                  ? "text-[#22D3EE] bg-cyan-500/12 border-cyan-500/25"
                  : service.accentColor === "violet"
                  ? "text-[#A78BFA] bg-violet-500/12 border-violet-500/25"
                  : "text-[#60A5FA] bg-blue-500/12 border-blue-500/25";

              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={`group glass-card glass-hover rounded-2xl p-6 flex flex-col justify-between ${
                    isWide ? "sm:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform ${accentClass}`}
                      >
                        <ServiceIcon name={service.iconName} className="w-5 h-5" />
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#6C788E] group-hover:text-[#F7F9FC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm text-[#9BA6B8] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {service.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] text-[#9BA6B8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span className="text-xs font-medium text-[#60A5FA] shrink-0">
                      Explore →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TELECOM & COMMUNICATION ENGINEERING */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-white/[0.06] bg-[#0A0F1C]">
        <div className="max-w-[1680px] mx-auto">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
                Telecom &amp; Communication Engineering
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
                Engineering Communication Infrastructure for Connected Businesses.
              </h2>
              <p className="mt-4 text-base text-[#9BA6B8] leading-relaxed">
                We develop and integrate technology solutions for business messaging, communication workflows and telecom software—including SMS gateways, SMPP connectivity, routing systems and communication APIs.
              </p>
            </div>
            <Link
              href="/services/cpaas-development"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] hover:text-[#60A5FA] shrink-0"
            >
              Explore Telecom Engineering
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <TelecomArchitectureDiagram />

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {telecomCapabilities.map((cap) => (
              <div
                key={cap}
                className="flex items-center gap-2.5 rounded-xl glass px-4 py-3 text-sm text-[#F7F9FC]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] shrink-0" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. AI & GENERATIVE AI ENGINEERING */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-white/[0.06]">
        <div className="max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal delay={0.05} className="lg:col-span-6 order-2 lg:order-1">
            <AiEngineeringPanel />
          </Reveal>

          <Reveal className="lg:col-span-6 order-1 lg:order-2">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA] mb-3">
              AI &amp; Generative AI Engineering
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
              Practical AI Solutions for Intelligent Business Operations.
            </h2>
            <p className="mt-4 text-base text-[#9BA6B8] leading-relaxed">
              We help businesses implement artificial intelligence through intelligent applications, LLM integrations, RAG pipelines and automation workflows—focused on meaningful business use cases.
            </p>
            <ul className="mt-6 space-y-2.5">
              {aiCapabilitiesList.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[#CBD5E1]">
                  <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/services/ai-ml-development"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass-button text-[#F7F9FC]"
              >
                Explore AI &amp; ML
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services/generative-ai-development"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#A78BFA] hover:text-[#22D3EE] transition-colors"
              >
                Generative AI &amp; RAG
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. CLOUD & DEVOPS ENGINEERING */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-white/[0.06] bg-[#0B0F1B]">
        <div className="max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
              Cloud &amp; DevOps Engineering
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
              Reliable Infrastructure for Modern Digital Products.
            </h2>
            <p className="mt-4 text-base text-[#9BA6B8] leading-relaxed">
              We engineer cloud-based environments and deployment workflows that help applications run reliably, scale efficiently and remain manageable as business requirements evolve.
            </p>
            <ul className="mt-6 space-y-2.5">
              {cloudCapabilities.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[#CBD5E1]">
                  <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Link
                href="/services/cloud-devops"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass-button text-[#F7F9FC]"
              >
                Explore Cloud &amp; DevOps
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <CloudEngineeringVisual />
          </Reveal>
        </div>
      </section>

      {/* 7. TECHNOLOGY ECOSYSTEM (AUTHENTIC OFFICIAL SVG LOGOS) */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-white/[0.06]">
        <div className="max-w-[1680px] mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
                Technology Ecosystem
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
                Built with Technologies That Power Modern Software.
              </h2>
              <p className="mt-3 text-[#9BA6B8]">
                We work with modern development frameworks, programming languages, databases, AI platforms and cloud technologies to engineer solutions suited to different business requirements.
              </p>
            </div>
            <Link
              href="/technologies"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-[#22D3EE] shrink-0"
            >
              View Full Technology Stack
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <TechLogoGrid />
        </div>
      </section>

      {/* 8. INDUSTRIES WE SERVE */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-white/[0.06] bg-[#0B0F1B]">
        <div className="max-w-[1680px] mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
                Industries We Serve
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
                Domain-Aligned Software &amp; Infrastructure
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-[#22D3EE]"
            >
              Explore All Industries
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {homeIndustries.map((ind, idx) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className={`group surface-card rounded-2xl p-6 flex flex-col justify-between ${
                  idx === homeIndustries.length - 1 ? "sm:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div>
                  <h3 className="text-lg font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                    {ind.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#9BA6B8] leading-relaxed">
                    {ind.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE]">
                  Explore Industry
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. HOW WE WORK / ENGINEERING PROCESS */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-white/[0.06]">
        <div className="max-w-[1680px] mx-auto">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
              How We Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
              A Structured Approach to Engineering Better Solutions.
            </h2>
            <p className="mt-3 text-[#9BA6B8]">
              From initial discovery and architecture planning to testing, deployment, and continuous improvement.
            </p>
          </Reveal>

          <DevelopmentProcessTimeline />
        </div>
      </section>

      {/* 10. WHY CHOOSE AGILE INVENT */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-white/[0.06] bg-[#0B0F1B]">
        <div className="max-w-[1680px] mx-auto">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
              Why Choose Agile Invent
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
              An Engineering Partner Focused on Your Business.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyPoints.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="surface-card rounded-2xl p-6">
                  <Icon className="w-5 h-5 text-[#60A5FA] mb-4" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-[#F7F9FC] mb-2">
                    {point.title}
                  </h3>
                  <p className="text-sm text-[#9BA6B8] leading-relaxed">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. PORTFOLIO & ILLUSTRATIVE CONCEPTS */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 border-t border-white/[0.06]">
        <div className="max-w-[1680px] mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
                Portfolio &amp; Architecture Concepts
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
                {projectsData.length > 0
                  ? "Approved Client Case Studies"
                  : "Illustrative Software & Platform Concepts"}
              </h2>
              <p className="mt-2 text-sm text-[#9BA6B8] max-w-2xl">
                {projectsData.length > 0
                  ? "Client-approved software and communication engineering engagements."
                  : "Representative architectural concepts across our core engineering domains. Approved client case studies are shared privately upon request."}
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-[#22D3EE]"
            >
              Visit Portfolio
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          {projectsData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectsData.map((project) => (
                <Link
                  key={project.slug}
                  href={`/portfolio/${project.slug}`}
                  className="surface-card rounded-2xl p-6 block"
                >
                  <span className="text-xs font-mono text-[#22D3EE]">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-[#F7F9FC] mt-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#9BA6B8] mt-2">{project.summary}</p>
                </Link>
              ))}
            </div>
          ) : (
            <PortfolioConceptMockups />
          )}
        </div>
      </section>

      {/* 12. FINAL CTA */}
      <FinalCtaSection />
    </div>
  );
}
