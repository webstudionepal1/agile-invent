import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Calendar, ArrowLeft, Share2 } from "lucide-react";
import { insightsData, getInsightBySlug } from "@/data/insights";
import { companyConfig } from "@/config/company";
import { formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return insightsData.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/insights/${article.slug}`,
    type: "article",
    keywords: article.tags,
  });
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const related = insightsData
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const shareUrl = encodeURIComponent(
    `${companyConfig.officialWebsite}/insights/${article.slug}`
  );
  const shareTitle = encodeURIComponent(article.title);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    publisher: {
      "@type": "Organization",
      name: companyConfig.name,
      url: companyConfig.officialWebsite,
    },
  };

  return (
    <div className="pt-28 pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Insights", href: "/insights" },
            { label: article.title },
          ]}
        />

        <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#22D3EE]">
          {article.category}
        </span>
        <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold text-[#F7F9FC] tracking-tight leading-tight">
          {article.title}
        </h1>
        <p className="mt-4 text-lg text-[#9BA6B8] leading-relaxed">
          {article.excerpt}
        </p>

        <div className="mt-6 pb-6 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#9BA6B8]">
          <div className="flex flex-wrap items-center gap-4">
            {article.author && (
              <span className="font-semibold text-[#F7F9FC]">
                {article.author.name} • {article.author.role}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(article.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {article.readingTime}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Share2 className="w-3.5 h-3.5 text-[#60A5FA]" />
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7F9FC]"
            >
              LinkedIn
            </a>
            <span>•</span>
            <a
              href={`https://x.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F7F9FC]"
            >
              X
            </a>
          </div>
        </div>

        <div className="mt-10 space-y-8">
          {article.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="text-2xl font-bold text-[#F7F9FC] mb-3">
                {sec.heading}
              </h2>
              <div className="space-y-4 text-base text-[#CBD5E1] leading-relaxed">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {sec.bullets && (
                <ul className="mt-4 space-y-2 text-sm text-[#9BA6B8] list-disc pl-5">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.05] text-[#9BA6B8]"
              >
                #{tag}
              </span>
            ))}
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#60A5FA] hover:text-[#22D3EE]"
          >
            <ArrowLeft className="w-4 h-4" />
            All Insights
          </Link>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-bold text-[#F7F9FC] mb-5">
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/insights/${rel.slug}`}
                  className="surface-card rounded-2xl p-5 block"
                >
                  <span className="text-[11px] font-mono text-[#22D3EE]">
                    {rel.category}
                  </span>
                  <h3 className="text-base font-bold text-[#F7F9FC] mt-1.5 line-clamp-2">
                    {rel.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>

      <FinalCtaSection />
    </div>
  );
}
