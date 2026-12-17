import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted-foreground)] mb-2">
        {label}
      </h3>
      <p className="text-[15px] font-medium text-[var(--foreground)] leading-snug">
        {value}
      </p>
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen relative" style={{ background: "var(--background)" }}>
      {/* Back button */}
      <div className="absolute top-4 left-4 md:top-10 md:left-10 z-20">
        <Link
          href="/#projects"
          className="group btn btn-quiet btn-sm backdrop-blur-md"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back
        </Link>
      </div>

      {/* Header */}
      <div className="relative">
        <div className="relative z-10 max-w-5xl mx-auto w-full px-4 md:px-10 pt-28 pb-10 md:pt-36 md:pb-14">
          <div
            className="w-fit rounded-2xl p-3 text-white mb-7 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.35)]"
            style={{ background: project.tint }}
          >
            {project.icon}
          </div>
          <h1 className="display-2 text-[var(--foreground)] mb-5">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[var(--muted-foreground)] max-w-3xl leading-relaxed">
            {project.blurb}
          </p>
          <div className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((t) => (
              <span
                key={t}
                className="pill !text-[12px] !py-1 !px-2.5"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-4 md:px-10 pb-12 md:pb-20">
        <div className="panel p-6 sm:p-10 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-20">
          {/* Sidebar */}
          <div className="md:col-span-4 space-y-8 h-fit md:sticky md:top-10">
            {project.role && <Meta label="Role" value={project.role} />}
            {project.timeframe && <Meta label="Type" value={project.timeframe} />}
            <Meta label="Stack" value={project.tags.join(", ")} />
            <div className="flex flex-col gap-2 pt-2">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm w-fit"
                >
                  <Github className="w-4 h-4" /> View code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-quiet btn-sm w-fit"
                >
                  <ExternalLink className="w-4 h-4" /> Live demo
                </a>
              )}
            </div>
          </div>

          {/* Story */}
          <div className="md:col-span-8 text-[var(--foreground)]">{project.content}</div>
        </div>
        </div>
      </main>

      {/* Footer CTA */}
      <footer>
        <div className="max-w-3xl mx-auto px-5 md:px-10 py-16 md:py-24 text-center">
          <h2 className="display-2 mb-7 text-[var(--foreground)]">
            Want to see more?
          </h2>
          <Link
            href="/#contact"
            className="btn btn-primary"
          >
            Get in touch
          </Link>
        </div>
      </footer>
    </div>
  );
}
