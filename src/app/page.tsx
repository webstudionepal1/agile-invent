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
  Headphones,
  Sparkles,
} from "lucide-react";
import { companyConfig } from "@/config/company";
import { servicesConfig } from "@/config/services";
import { servicesData } from "@/data/services";
import { industriesData } from "@/data/industries";
import { technologiesData } from "@/data/technologies";
import { projectsData } from "@/data/projects";
import { ThreeHeroCanvas } from "@/components/graphics/ThreeHeroCanvas";
import { TelecomArchitectureDiagram } from "@/components/graphics/TelecomArchitectureDiagram";
import { AiSystemsDiagram } from "@/components/graphics/AiSystemsDiagram";
import { DevelopmentProcessTimeline } from "@/components/sections/DevelopmentProcessTimeline";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Reveal } from "@/components/animations/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: `${companyConfig.name} — ${companyConfig.tagline}`,
  description: companyConfig.description,
  path: "/",
});

const whyPoints = [
  {
    title: "Engineering Expertise",
    description:
      "Deep full-stack, cloud, AI, and telecom protocol mastery under one engineering roof.",
    icon: Code2,
  },
  {
    title: "Custom Solutions",
    description:
      "Software architected around your business rules rather than rigid off-the-shelf templates.",
    icon: Layers,
  },
  {
    title: "Modern Technology",
    description:
      "Production-proven stacks across Next.js, TypeScript, Python, SMPP, SIP, and vector AI.",
    icon: Cpu,
  },
  {
    title: "Transparent Communication",
    description:
      "Clear sprint milestones, architecture visibility, and direct engineering collaboration.",
    icon: Workflow,
  },
  {
    title: "Quality Assurance",
    description:
      "Automated testing, code reviews, load verification, and security-first implementation.",
    icon: ShieldCheck,
  },
  {
    title: "Flexible Engagement",
    description:
      "Fixed-scope product builds, dedicated developer pods, or long-term technical retainers.",
    icon: Sparkles,
  },
  {
    title: "Ongoing Support",
    description:
      "Post-launch monitoring, performance tuning, and continuous roadmap evolution.",
    icon: Headphones,
  },
];

const telecomCapabilities = [
  "CPaaS platform engineering",
  "SMS API development",
  "A2P messaging",
  "OTP delivery systems",
  "Bulk SMS platforms",
  "SMPP client/server development",
  "SMS gateway development",
  "Intelligent SMS routing",
  "Multi-supplier switching",
  "Voice APIs & IVR systems",
  "SIP integration",
  "Delivery reports & queue processing",
];

const aiCapabilitiesList = [
  "Generative AI",
  "AI agents",
  "Agentic AI workflows",
  "RAG (Retrieval-Augmented Generation)",
  "Vector search",
  "Machine learning",
  "Predictive analytics",
  "Anomaly detection",
  "Intelligent automation",
  "Enterprise AI assistants",
];

export default function HomePage() {
  const bentoServices = servicesConfig.homeBentoOrder
    .map((slug) => servicesData.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-tech-grid">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.14),transparent_55%)] pointer-events-none"
        />
        <ThreeHeroCanvas />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass border-blue-500/30 text-xs font-mono uppercase tracking-[0.18em] text-[#60A5FA] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
              Digital • Telecom • AI Engineering
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#F7F9FC] leading-[1.06]">
              {companyConfig.tagline}
            </h1>

            <p className="mt-4 text-lg sm:text-xl font-medium text-[#22D3EE]">
              {companyConfig.supportingHeadline}
            </p>

            <p className="mt-5 text-base sm:text-lg text-[#9BA6B8] leading-relaxed max-w-2xl">
              {companyConfig.heroDescription}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-all shadow-[0_0_32px_rgba(59,130,246,0.4)]"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold glass-button text-[#F7F9FC]"
              >
                Explore Our Capabilities
                <ArrowRight className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
              </Link>
            </div>

            {/* Subtle floating glass architecture telemetry pills */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {[
                "Next.js & TypeScript",
                "CPaaS • SMPP • A2P",
                "RAG & Agentic AI",
              ].map((pill) => (
                <span
                  key={pill}
                  className="glass px-3 py-1 rounded-lg text-[11px] font-mono text-[#CBD5E1]"
                >
                  {pill}
                </span>
              ))}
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

      {/* 2. COMPANY INTRODUCTION */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0B0F1B]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
              About Agile Invent
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7F9FC] leading-tight">
              Your Technology Partner for What&apos;s Next.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
              {companyConfig.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-[#F7F9FC] transition-colors"
              >
                Explore Our Company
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

          <Reveal delay={0.1} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Business-Focused Engineering",
                desc: "Every architecture decision maps directly to operational efficiency and product growth.",
              },
              {
                title: "Custom Technology Solutions",
                desc: "Tailored software, APIs, and communication platforms built around your exact domain.",
              },
              {
                title: "Scalable Architectures",
                desc: "Modular systems, priority queues, and cloud infrastructure engineered to grow cleanly.",
              },
              {
                title: "Long-Term Partnerships",
                desc: "Modern development practices, clean documentation, and dependable post-launch continuity.",
              },
            ].map((item) => (
              <div key={item.title} className="surface-card rounded-2xl p-5">
                <CheckCircle2 className="w-5 h-5 text-[#22D3EE] mb-3" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#F7F9FC] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9BA6B8] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW BENTO GRID */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
                Capabilities & Services
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
                Full-Spectrum Engineering Services
              </h2>
              <p className="mt-3 text-[#9BA6B8]">
                From custom enterprise software and high-throughput CPaaS messaging to applied AI systems.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-[#22D3EE] shrink-0"
            >
              View All 21 Service Pages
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

                  <div className="mt-5 pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {service.techStack.slice(0, 3).map((tech) => (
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
        </div>
      </section>

      {/* 4. COMMUNICATION TECHNOLOGY SECTION */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-3xl mb-10">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
              Division 02 — Telecom & Communication Engineering
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7F9FC]">
              Powering the Future of Business Communication.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
              We engineer carrier-grade CPaaS cores, SMPP gateways, intelligent multi-supplier SMS switches, and programmable voice infrastructure built for sub-second delivery.
            </p>
          </Reveal>

          <TelecomArchitectureDiagram />

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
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

      {/* 5. AI & INTELLIGENT SYSTEMS SECTION */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA] mb-3">
                Division 03 — AI & Intelligent Systems
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7F9FC]">
                Intelligence Built Into Every Possibility.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
                From permission-aware enterprise RAG and agentic workflows to predictive machine learning and real-time anomaly detection.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
              {aiCapabilitiesList.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1.5 rounded-full border border-violet-500/25 bg-violet-500/10 text-[#DDD6FE]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <AiSystemsDiagram />
        </div>
      </section>

      {/* 6. INDUSTRIES SECTION */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0B0F1B]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
                Industries
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
                Domain-Specific Engineering Across Sectors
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {industriesData.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group surface-card rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                    {ind.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs text-[#9BA6B8] leading-relaxed line-clamp-3">
                    {ind.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE]">
                  View Solutions
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
            <Link
              href="/industries"
              className="group surface-card rounded-2xl p-5 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                  Media & Digital
                </h3>
                <p className="mt-2 text-xs text-[#9BA6B8] leading-relaxed">
                  High-traffic publishing portals, streaming integrations, and audience engagement systems.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#22D3EE]">
                Explore Sectors
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. DEVELOPMENT PROCESS TIMELINE */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
              Delivery Lifecycle
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
              Our Structured Development Process
            </h2>
            <p className="mt-3 text-[#9BA6B8]">
              From initial discovery to production deployment and continuous improvement.
            </p>
          </Reveal>

          <DevelopmentProcessTimeline />
        </div>
      </section>

      {/* 8. TECHNOLOGY ECOSYSTEM */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0B0F1B]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-3">
                Technology Ecosystem
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
                Modern Stacks Across Every Layer
              </h2>
            </div>
            <Link
              href="/technologies"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-[#22D3EE]"
            >
              View Full Technology Stack
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {technologiesData.map((cat) => (
              <div key={cat.id} className="surface-card rounded-2xl p-6">
                <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#60A5FA] mb-1">
                  {cat.division}
                </div>
                <h3 className="text-lg font-bold text-[#F7F9FC] mb-2">
                  {cat.name}
                </h3>
                <p className="text-xs text-[#9BA6B8] mb-4">{cat.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((tech) => (
                    <span
                      key={tech.name}
                      className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[#F7F9FC]"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PORTFOLIO (APPROVED PROJECTS ONLY) */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
                Portfolio
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
                Selected Engineering Work
              </h2>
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
            <div className="surface-card rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#22D3EE]">
                  Client Confidentiality & Approved Case Studies
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F7F9FC] mt-2">
                  Request Relevant Architecture Walkthroughs
                </h3>
                <p className="text-sm sm:text-base text-[#9BA6B8] mt-2 leading-relaxed">
                  We publish only client-approved case studies publicly. Our engineering team can walk you through relevant software, CPaaS, and AI architectures privately during a discovery call.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-[#F7F9FC] shrink-0 transition-colors"
              >
                Request a Walkthrough
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 10. WHY AGILE INVENT */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-[#0B0F1B]">
        <div className="max-w-7xl mx-auto">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA] mb-3">
              Why Agile Invent
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F7F9FC]">
              Built on Engineering Rigor and Partnership
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyPoints.map((point) => {
              const Icon = point.icon;
              return (
                <div key={point.title} className="surface-card rounded-2xl p-6">
                  <Icon className="w-5 h-5 text-[#60A5FA] mb-4" aria-hidden="true" />
                  <h3 className="text-base font-bold text-[#F7F9FC] mb-2">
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

      {/* 11. FINAL CTA */}
      <FinalCtaSection />
    </div>
  );
}
