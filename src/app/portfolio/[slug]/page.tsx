import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="pt-28 pb-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Portfolio", href: "/portfolio" },
            { label: project.title },
          ]}
        />

        <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#22D3EE]">
          {project.category}
        </span>
        <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#F7F9FC]">
          {project.title}
        </h1>
        <p className="mt-4 text-lg text-[#9BA6B8]">{project.overview}</p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="surface-card rounded-2xl p-6">
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">Challenge</h2>
            <p className="text-sm text-[#9BA6B8] leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="surface-card rounded-2xl p-6">
            <h2 className="text-lg font-bold text-[#F7F9FC] mb-2">Solution</h2>
            <p className="text-sm text-[#9BA6B8] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-6 surface-card rounded-2xl p-6">
          <h2 className="text-lg font-bold text-[#F7F9FC] mb-3">Architecture</h2>
          <ul className="space-y-2 text-sm text-[#9BA6B8]">
            {project.architecture.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6 surface-card rounded-2xl p-6">
          <h2 className="text-lg font-bold text-[#F7F9FC] mb-3">Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-3 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[#F7F9FC]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 surface-card rounded-2xl p-6">
          <h2 className="text-lg font-bold text-[#F7F9FC] mb-3">Results</h2>
          <ul className="space-y-2 text-sm text-[#9BA6B8]">
            {project.results.map((res) => (
              <li key={res}>• {res}</li>
            ))}
          </ul>
        </div>
      </div>

      <FinalCtaSection />
    </div>
  );
}
