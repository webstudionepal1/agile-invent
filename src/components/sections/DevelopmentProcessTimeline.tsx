"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const processPhases = [
  {
    step: "01",
    title: "Discovery",
    description:
      "Deep-dive into business goals, user workflows, technical constraints, and integration dependencies.",
  },
  {
    step: "02",
    title: "Strategy",
    description:
      "Define system architecture, data models, protocol choices, and milestone roadmaps.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "Craft UX flows, interactive prototypes, and accessible component design systems.",
  },
  {
    step: "04",
    title: "Development",
    description:
      "Sprint-based full-stack, telecom, or AI engineering with clean code reviews.",
  },
  {
    step: "05",
    title: "Testing",
    description:
      "Automated unit/integration tests, load benchmarking, and security verification.",
  },
  {
    step: "06",
    title: "Deployment",
    description:
      "Containerized zero-downtime rollouts with CI/CD, TLS, and live observability.",
  },
  {
    step: "07",
    title: "Continuous Improvement",
    description:
      "Telemetry-driven optimization, feature iteration, and long-term engineering support.",
  },
];

export function DevelopmentProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const cards = el.querySelectorAll("[data-process-card]");

    const ctx = gsap.context(() => {
      gsap.from(cards, {
        opacity: 0,
        y: 26,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {processPhases.map((phase, idx) => (
        <div
          key={phase.step}
          data-process-card
          className={`surface-card rounded-2xl p-6 flex flex-col justify-between ${
            idx === processPhases.length - 1 ? "md:col-span-2 lg:col-span-2" : ""
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-500/12 text-[#60A5FA] border border-blue-500/20">
                STEP {phase.step}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
            </div>
            <h3 className="text-lg font-bold text-[#F7F9FC] mb-2">
              {phase.title}
            </h3>
            <p className="text-sm text-[#9BA6B8] leading-relaxed">
              {phase.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
