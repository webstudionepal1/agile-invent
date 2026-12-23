"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Bot,
  Database,
  Cpu,
  Activity,
  ShieldAlert,
} from "lucide-react";

const aiModules = [
  {
    icon: Sparkles,
    title: "Generative AI & RAG",
    detail: "Hybrid vector + keyword retrieval with verifiable inline citations.",
  },
  {
    icon: Bot,
    title: "Agentic AI Workflows",
    detail: "Tool-calling agents that query APIs and execute multi-step tasks.",
  },
  {
    icon: Database,
    title: "Vector Search",
    detail: "Permission-scoped semantic indexing across enterprise documents.",
  },
  {
    icon: Cpu,
    title: "Machine Learning",
    detail: "Custom PyTorch & TensorFlow models for classification and scoring.",
  },
  {
    icon: Activity,
    title: "Predictive Analytics",
    detail: "Demand forecasting, churn signals, and operational intelligence.",
  },
  {
    icon: ShieldAlert,
    title: "Anomaly Detection",
    detail: "Real-time pattern monitoring for telecom routes and transactions.",
  },
];

export function AiSystemsDiagram() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {aiModules.map((mod, idx) => {
        const Icon = mod.icon;
        return (
          <motion.div
            key={mod.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="group glass-card glass-hover rounded-xl border-violet-500/20 p-5 hover:border-violet-400/50"
          >
            <div className="w-10 h-10 rounded-lg glass bg-violet-500/15 border-violet-500/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Icon className="w-5 h-5 text-[#A78BFA]" aria-hidden="true" />
            </div>
            <h3 className="text-base font-bold text-[#F7F9FC] mb-1.5">
              {mod.title}
            </h3>
            <p className="text-sm text-[#9BA6B8] leading-relaxed">
              {mod.detail}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
