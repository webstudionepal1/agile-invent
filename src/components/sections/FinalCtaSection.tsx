import Link from "next/link";
import { ArrowUpRight, MessageSquare, Mail } from "lucide-react";
import { companyConfig } from "@/config/company";

interface FinalCtaSectionProps {
  headline?: string;
  description?: string;
}

export function FinalCtaSection({
  headline = "Let's Discuss What We Can Build Together.",
  description = "Have an idea, an existing system to improve or a technical challenge to solve? Connect with Agile Invent to discuss your requirements and explore a practical engineering approach.",
}: FinalCtaSectionProps) {
  return (
    <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-10 xl:px-14">
      <div className="max-w-[1680px] mx-auto">
        <div className="relative overflow-hidden rounded-3xl glass-panel p-8 sm:p-12 lg:p-16 text-center">
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-blue-500/20 blur-[110px] pointer-events-none"
          />
          <div className="relative z-10 max-w-3xl mx-auto">
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#22D3EE] mb-4">
              Start a Conversation
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F7F9FC] tracking-tight">
              {headline}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#9BA6B8] leading-relaxed">
              {description}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold bg-[#3B82F6] hover:bg-[#2563EB] text-white transition-all shadow-[0_0_30px_rgba(59,130,246,0.35)]"
              >
                Start a Conversation
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact#inquiry-form"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold glass-button text-[#F7F9FC]"
              >
                <MessageSquare className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                Talk to Our Team
              </Link>
            </div>
            {companyConfig.emails.generalContact && (
              <p className="mt-5 text-xs sm:text-sm text-[#9BA6B8]">
                Or email us directly at{" "}
                <a
                  href={`mailto:${companyConfig.emails.generalContact}`}
                  className="inline-flex items-center gap-1.5 text-[#60A5FA] hover:text-[#22D3EE] font-medium underline underline-offset-4"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  {companyConfig.emails.generalContact}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
