"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BrainCircuit, Sparkles, Database, Bot, Activity } from "lucide-react";

const aiLayers = [
  {
    icon: Sparkles,
    label: "Generative AI & LLM Integration",
    detail: "OpenAI & Hugging Face • Structured outputs & streaming UI",
    accent: "text-[#A78BFA]",
  },
  {
    icon: Database,
    label: "RAG & Semantic Vector Search",
    detail: "Hybrid retrieval with RBAC filtering & grounded citations",
    accent: "text-[#22D3EE]",
  },
  {
    icon: Bot,
    label: "Agentic Workflows & Automation",
    detail: "LangChain tool-calling agents & document processing",
    accent: "text-[#60A5FA]",
  },
  {
    icon: Activity,
    label: "Predictive ML & Anomaly Detection",
    detail: "PyTorch & TensorFlow • Real-time operational scoring",
    accent: "text-[#A78BFA]",
  },
];

export function AiEngineeringPanel() {
  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border-violet-500/20">
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <BrainCircuit className="w-5 h-5 text-[#A78BFA]" aria-hidden="true" />
          <span className="text-sm font-bold text-[#F7F9FC]">
            AI &amp; Intelligent Systems Stack
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#DDD6FE] px-2.5 py-1 rounded-full glass border-violet-500/25">
          LLMs • RAG • ML
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 aspect-[21/9] mb-5">
        <Image
          src="/images/services/ai-engineering.jpg"
          alt="High-density compute hardware supporting AI and machine learning workloads"
          fill
          sizes="(max-width: 1024px) 100vw, 48vw"
          className="object-cover"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080B14]/80 via-[#080B14]/20 to-transparent"
        />
      </div>

      <div className="space-y-3">
        {aiLayers.map((layer, idx) => {
          const Icon = layer.icon;
          return (
            <motion.div
              key={layer.label}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-xl border border-white/10 bg-[#0B111E]/90 px-4 py-3 flex items-center gap-3.5"
            >
              <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                <Icon className={`w-4 h-4 ${layer.accent}`} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#F7F9FC]">
                  {layer.label}
                </div>
                <div className="text-xs text-[#9BA6B8] truncate">
                  {layer.detail}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
