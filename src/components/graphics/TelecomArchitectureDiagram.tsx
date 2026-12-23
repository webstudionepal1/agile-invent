"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Smartphone,
  ShieldCheck,
  Layers,
  GitBranch,
  Radio,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const pipelineNodes = [
  {
    id: "customer-app",
    step: "01",
    title: "Customer Application",
    subtitle: "HTTP / REST / SMPP",
    icon: Smartphone,
    detail:
      "Web apps, mobile backends, or enterprise ERPs trigger OTPs, alerts, or voice calls via REST APIs or persistent SMPP binds.",
    specs: ["JSON / SMPP v3.4 & 5.0", "Idempotent request IDs", "TLS encrypted"],
  },
  {
    id: "api-gateway",
    step: "02",
    title: "API Gateway",
    subtitle: "Auth & Compliance",
    icon: ShieldCheck,
    detail:
      "Validates API keys, enforces per-tenant rate limits, checks GSM-7/UCS-2 encoding, and reserves account credits atomically.",
    specs: ["Token & IP allowlisting", "Template / DLT validation", "TPS throttling"],
  },
  {
    id: "message-queue",
    step: "03",
    title: "Message Queue",
    subtitle: "Priority Lanes",
    icon: Layers,
    detail:
      "Separates time-critical OTP traffic from bulk promotional batches using isolated priority queues for predictable sub-second handoff.",
    specs: ["OTP fast-lane isolation", "Durable persistence", "Dead-letter recovery"],
  },
  {
    id: "routing-engine",
    step: "04",
    title: "Routing Engine",
    subtitle: "LCR & Failover",
    icon: GitBranch,
    detail:
      "Evaluates MCC/MNC prefix tables, supplier quality scores, margin rules, and live circuit breakers in milliseconds.",
    specs: ["Least-cost & quality routing", "Auto-failover", "Traffic splitting"],
  },
  {
    id: "supplier-connections",
    step: "05",
    title: "Supplier Connections",
    subtitle: "Multi-Carrier Binds",
    icon: Radio,
    detail:
      "Dispatches traffic across redundant upstream SMSCs, HTTP aggregators, and SIP voice trunks with sliding-window control.",
    specs: ["Multi-bind pooling", "enquire_link heartbeats", "SIP trunking"],
  },
  {
    id: "delivery-reports",
    step: "06",
    title: "Delivery Reports",
    subtitle: "DLR & Webhooks",
    icon: CheckCircle2,
    detail:
      "Correlates carrier receipts back to original message IDs, updates live analytics, and pushes signed webhooks to your app.",
    specs: ["Real-time DLR matching", "Webhook retry queue", "CDR & margin logs"],
  },
];

export function TelecomArchitectureDiagram() {
  const [selectedId, setSelectedId] = useState<string>("routing-engine");
  const activeNode =
    pipelineNodes.find((n) => n.id === selectedId) ?? pipelineNodes[0];

  return (
    <div className="relative overflow-hidden rounded-3xl glass-panel border-cyan-500/20 p-5 sm:p-8 shadow-[0_0_60px_rgba(6,182,212,0.1)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-cyan-500/12 blur-[90px]"
      />
      <div className="relative flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE]">
            Interactive Architecture Flow
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-[#F7F9FC] mt-1">
            CPaaS & A2P Messaging Pipeline
          </h3>
        </div>
        <span className="inline-flex items-center gap-2 text-xs text-[#E0F7FA] px-3.5 py-1.5 rounded-full glass border-cyan-400/25">
          <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-pulse" />
          Click any node to inspect
        </span>
      </div>

      {/* Pipeline Nodes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 relative">
        {pipelineNodes.map((node, index) => {
          const Icon = node.icon;
          const isSelected = node.id === selectedId;
          return (
            <div key={node.id} className="relative flex items-stretch">
              <button
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={cn(
                  "w-full text-left rounded-xl p-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]",
                  isSelected
                    ? "glass-card bg-cyan-500/15 border-cyan-400/60 shadow-[0_0_28px_rgba(6,182,212,0.22)] -translate-y-0.5"
                    : "glass-card hover:border-cyan-500/40"
                )}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] text-[#22D3EE] font-semibold">
                    {node.step}
                  </span>
                  <Icon
                    className={cn(
                      "w-4 h-4",
                      isSelected ? "text-[#22D3EE]" : "text-[#9BA6B8]"
                    )}
                    aria-hidden="true"
                  />
                </div>
                <div className="text-sm font-semibold text-[#F7F9FC] leading-snug">
                  {node.title}
                </div>
                <div className="text-[11px] text-[#9BA6B8] mt-1">
                  {node.subtitle}
                </div>
              </button>

              {index < pipelineNodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex items-center justify-center -mx-1.5 z-10 pointer-events-none"
                >
                  <motion.div
                    animate={{ x: [0, 3, 0], opacity: [0.45, 1, 0.45] }}
                    transition={{
                      duration: 1.6,
                      repeat: Infinity,
                      delay: index * 0.22,
                    }}
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#22D3EE]" />
                  </motion.div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Node Detail Panel */}
      <motion.div
        key={activeNode.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mt-6 rounded-xl glass p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] mb-1">
            <span>STAGE {activeNode.step}</span>
            <span>•</span>
            <span>{activeNode.subtitle}</span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-[#F7F9FC]">
            {activeNode.title}
          </h4>
          <p className="text-sm text-[#9BA6B8] mt-1 leading-relaxed">
            {activeNode.detail}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {activeNode.specs.map((spec) => (
            <span
              key={spec}
              className="text-xs px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-[#E0F7FA] font-medium"
            >
              {spec}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
