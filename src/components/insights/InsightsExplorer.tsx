"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { Search, Clock, ArrowUpRight } from "lucide-react";
import { insightsData, insightCategories } from "@/data/insights";
import { formatDate, cn } from "@/lib/utils";

export function InsightsExplorer() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const featured = insightsData.filter((a) => a.featured);

  const filtered = useMemo(() => {
    return insightsData.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <div className="space-y-12">
      {/* Featured */}
      {featured.length > 0 && selectedCategory === "All" && !query && (
        <section>
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-[#22D3EE] mb-4">
            Featured Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}`}
                className="group surface-card rounded-2xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono text-[#22D3EE]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#9BA6B8]">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readingTime}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#9BA6B8] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#9BA6B8]">
                  <span>{formatDate(article.publishedAt)}</span>
                  <span className="inline-flex items-center gap-1 text-[#60A5FA] font-semibold">
                    Read Article
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Search & Filters */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-[#9BA6B8] absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, topics, or technologies..."
            aria-label="Search insights"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm placeholder:text-[#6C788E]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", ...insightCategories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors",
                selectedCategory === cat
                  ? "bg-[#3B82F6] border-[#3B82F6] text-white"
                  : "glass-button text-[#9BA6B8] hover:text-[#F7F9FC]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Article Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group surface-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono text-[#60A5FA]">
                    {article.category}
                  </span>
                  <span className="text-[11px] text-[#9BA6B8]">
                    {article.readingTime}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#F7F9FC] group-hover:text-[#60A5FA] transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm text-[#9BA6B8] line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#9BA6B8]">
                <span>{formatDate(article.publishedAt)}</span>
                <span className="text-[#22D3EE] font-medium">Read →</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="surface-card rounded-2xl p-10 text-center">
          <p className="text-base font-semibold text-[#F7F9FC]">
            No articles match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-4 px-4 py-2 rounded-lg text-xs font-semibold bg-white/[0.06] text-[#F7F9FC] hover:bg-white/[0.12]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
