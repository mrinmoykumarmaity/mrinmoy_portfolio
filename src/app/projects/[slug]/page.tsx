import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, Info } from 'lucide-react';
import { getProjectBySlug, PORTFOLIO } from '@/data/portfolio';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProjectVisual } from '@/components/sections/ProjectVisual';
import { ProjectArchitectureDiagram } from '@/components/sections/ProjectArchitectureDiagram';
import { ProjectScreenshotGallery } from '@/components/sections/ProjectScreenshotGallery';

export function generateStaticParams() {
  return PORTFOLIO.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} — ${PORTFOLIO.identity.name}`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — ${PORTFOLIO.identity.name}`,
      description: project.summary,
      url: `https://mrinmoyai.vercel.app/projects/${project.slug}`,
      type: 'article',
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PORTFOLIO.projects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    PORTFOLIO.projects[(currentIndex + 1) % PORTFOLIO.projects.length];

  return (
    <div className="min-h-screen bg-[#0C002E] text-white">
      <Navbar />

      <main>
        <section className="relative overflow-hidden bg-[#0C002E] pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 75% 20%, rgba(146, 0, 255, 0.24), transparent 46%), radial-gradient(circle at 18% 82%, rgba(239, 0, 140, 0.16), transparent 48%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
            <Link
              href="/#projects"
              className="link-underline group mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-white/65 hover:text-white"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>Back to projects</span>
            </Link>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#EF008C]">
                  {project.number} · {project.category} · {project.period}
                </p>
                <h1 className="mt-4 text-[clamp(2.2rem,5vw,4.4rem)] font-light leading-[1.04] tracking-[-0.038em] text-white">
                  {project.title}
                </h1>
                <p className="mt-5 max-w-[62ch] text-[1.06rem] font-light leading-[1.68] text-white/75 sm:text-[1.18rem]">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-normal text-white transition-colors hover:border-white/60 hover:bg-white/10"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-brand inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-normal text-white transition-opacity hover:opacity-90"
                  >
                    <span>Live Project</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {project.liveIsTemporary && project.liveAvailabilityNote ? (
              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-[0.82rem] leading-[1.55] text-white/75">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#EF008C]" strokeWidth={1.7} aria-hidden="true" />
                <p>
                  <strong className="font-medium text-white">Temporary demo notice:</strong>{' '}
                  {project.liveAvailabilityNote}
                </p>
              </div>
            ) : null}

            <div className="mt-10 aspect-[16/8.2] max-h-[540px] overflow-hidden rounded-3xl border border-white/12">
              <ProjectVisual project={project} />
            </div>
          </div>
        </section>

        <section className="white-transition-sheet rounded-t-[40px] rounded-b-[40px] bg-white py-20 text-[#111111] sm:py-28">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
            {project.verifiedMetrics && project.verifiedMetrics.length > 0 ? (
              <div className="mb-16 border-b border-black/12 pb-12">
                <p className="mb-6 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#111111]/48">
                  Verified metrics (synthetic evaluation &amp; repository test suite)
                </p>
                <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                  {project.verifiedMetrics.map((metric) => (
                    <div key={metric.label} className="border-t border-black/10 pt-4">
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#111111]/48">
                        {metric.label}
                      </p>
                      <p className="mt-1.5 text-[clamp(1.55rem,2.6vw,2.2rem)] font-light tracking-[-0.03em] text-[#111111] tabular-nums">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-[0.78rem] leading-[1.45] text-[#111111]/60">
                        {metric.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mb-16 grid grid-cols-1 gap-6 border-b border-black/12 pb-12 sm:grid-cols-3">
                {project.highlights.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#111111]/45">
                      {metric.label}
                    </p>
                    <p className="mt-2 text-[clamp(1.6rem,3vw,2.4rem)] font-light tracking-[-0.03em] text-[#111111]">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="space-y-12 lg:col-span-7">
                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#9200FF]">
                    01 · Problem
                  </h2>
                  <p className="mt-3 max-w-[62ch] text-[1.06rem] font-light leading-[1.72] text-[#111111]/80">
                    {project.problem}
                  </p>
                </div>

                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#9200FF]">
                    02 · Solution
                  </h2>
                  <p className="mt-3 max-w-[62ch] text-[1.06rem] font-light leading-[1.72] text-[#111111]/80">
                    {project.solution}
                  </p>
                </div>

                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#9200FF]">
                    03 · Technical Architecture
                  </h2>
                  <ProjectArchitectureDiagram visualKey={project.visualKey} />
                  <ul className="mt-5 space-y-3 border-t border-black/12 pt-4">
                    {project.architecture.map((line) => (
                      <li
                        key={line}
                        className="flex gap-3 border-b border-black/[0.08] pb-3 text-[0.98rem] font-normal leading-[1.6] text-[#111111]/78"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EF008C]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#9200FF]">
                    04 · Verification &amp; Test Results
                  </h2>
                  <ul className="mt-4 space-y-3 border-t border-black/12 pt-4">
                    {project.resumeBullets.map((line) => (
                      <li
                        key={line}
                        className="flex gap-3 border-b border-black/[0.08] pb-3 text-[0.98rem] font-normal leading-[1.6] text-[#111111]/78"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9200FF]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="space-y-10 lg:col-span-5 lg:pl-8">
                <div className="border-t border-black/12 pt-5">
                  <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#111111]/45">
                    Key capabilities
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[0.94rem] font-normal leading-[1.58] text-[#111111]/78">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-black/12 pt-5">
                  <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#111111]/45">
                    Technology stack
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-black/12 bg-[#F8F8F8] px-3.5 py-1.5 font-mono text-xs text-[#111111]/78"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-black/12 pt-5">
                  <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#111111]/45">
                    My contribution
                  </h3>
                  <p className="mt-3 text-[0.96rem] font-normal leading-[1.65] text-[#111111]/75">
                    {project.contribution}
                  </p>
                </div>

                <div className="border-t border-black/12 pt-5">
                  <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#111111]/45">
                    Source &amp; Verification
                  </h3>
                  <p className="mt-3 text-[0.86rem] font-normal leading-[1.6] text-[#111111]/60">
                    {project.verificationNote}
                  </p>
                </div>
              </aside>
            </div>

            {project.gallery && project.gallery.length > 0 ? (
              <ProjectScreenshotGallery
                screenshots={project.gallery}
                projectTitle={project.title}
              />
            ) : null}

            <div className="mt-24 border-t border-black/12 pt-12">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[#111111]/45">
                Next project
              </p>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group mt-3 flex items-center justify-between gap-4"
              >
                <span className="text-[clamp(1.75rem,3.6vw,3.1rem)] font-light tracking-[-0.035em] text-[#111111] transition-colors group-hover:text-[#9200FF]">
                  {nextProject.title}
                </span>
                <ArrowUpRight
                  className="h-8 w-8 text-[#111111]/45 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#EF008C]"
                  strokeWidth={1.3}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
