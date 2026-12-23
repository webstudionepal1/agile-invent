"use client";

import { ArrowUp } from "lucide-react";

export function BackToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.04] text-[#F7F9FC] hover:bg-white/[0.08] transition-colors"
    >
      <span>Top</span>
      <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
    </button>
  );
}
