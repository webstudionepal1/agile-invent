"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Code2, Layers, ShieldCheck, Cpu } from "lucide-react";

const engineeringPillars = [
  {
    icon: Code2,
    label: "Business-First Architecture",
    detail: "Domain modeling & API contracts aligned to real workflows",
    accent: "text-[#60A5FA]",
  },
  {
    icon: Layers,
    label: "Scalable & Maintainable Code",
    detail: "Modular TypeScript, Python & clean service boundaries",
    accent: "text-[#22D3EE]",
  },
  {
    icon: ShieldCheck,
    label: "Security & Reliability",
    detail: "RBAC isolation, validation & resilient error handling",
    accent: "text-[#A78BFA]",
  },
  {
    icon: Cpu,
    label: "Continuous Improvement",
    detail: "Telemetry, automated testing & long-term evolution",
    accent: "text-[#22D3EE]",
  },
];

export function AboutEngineeringVisual() {
  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border-blue-500/20">
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <Code2 className="w-5 h-5 text-[#60A5FA]" aria-hidden="true" />
          <span className="text-sm font-bold text-[#F7F9FC]">
            Engineering Discipline &amp; Standards
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#22D3EE] px-2.5 py-1 rounded-full glass">
          Build • Scale • Maintain
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 aspect-[21/9] mb-5">
        <Image
          src="/images/about/engineering-workspace.jpg"
          alt="Software engineering workstation displaying application source code"
          fill
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover"
          priority
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080B14]/80 via-[#080B14]/20 to-transparent"
        />
      </div>

      <div className="space-y-3">
        {engineeringPillars.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-xl border border-white/10 bg-[#0B111E]/90 px-4 py-3 flex items-center gap-3.5"
            >
              <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                <Icon className={`w-4 h-4 ${item.accent}`} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#F7F9FC]">
                  {item.label}
                </div>
                <div className="text-xs text-[#9BA6B8] truncate">
                  {item.detail}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
