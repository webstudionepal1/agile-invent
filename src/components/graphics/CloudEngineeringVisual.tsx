"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Cloud, Container, GitCommit, Activity, Shield, Server } from "lucide-react";

const cloudLayers = [
  {
    icon: GitCommit,
    label: "CI/CD Pipeline",
    detail: "GitHub Actions • Automated Build, Lint & Test",
    accent: "text-[#60A5FA]",
  },
  {
    icon: Shield,
    label: "Edge & Ingress",
    detail: "Nginx Reverse Proxy • TLS Termination & WAF",
    accent: "text-[#22D3EE]",
  },
  {
    icon: Container,
    label: "Container Orchestration",
    detail: "Docker Workloads • Kubernetes Auto-Scaling Pods",
    accent: "text-[#60A5FA]",
  },
  {
    icon: Server,
    label: "Cloud Compute & Data",
    detail: "AWS VPC • Managed PostgreSQL, Redis & S3",
    accent: "text-[#A78BFA]",
  },
  {
    icon: Activity,
    label: "Observability & Alerts",
    detail: "Structured Logs, Health Probes & Resource Metrics",
    accent: "text-[#22D3EE]",
  },
];

export function CloudEngineeringVisual() {
  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border-blue-500/20">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <Cloud className="w-5 h-5 text-[#60A5FA]" aria-hidden="true" />
          <span className="text-sm font-bold text-[#F7F9FC]">
            Cloud &amp; DevOps Architecture Stack
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#22D3EE] px-2.5 py-1 rounded-full glass">
          AWS • Docker • K8s
        </span>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 aspect-[21/9] mb-5">
        <Image
          src="/images/services/cloud-datacenter.jpg"
          alt="Enterprise data center server racks and cloud infrastructure hardware"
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
        {cloudLayers.map((layer, idx) => {
          const Icon = layer.icon;
          return (
            <motion.div
              key={layer.label}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-xl border border-white/10 bg-[#0B111E]/90 px-4 py-3.5 flex items-center gap-3.5"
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
