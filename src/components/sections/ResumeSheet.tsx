'use client';

import { Fragment } from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Printer } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

export function ResumeSheet() {
  // Display projects in exact PDF order on /resume
  const pdfOrderSlugs = [
    'python-dpi-packet-analyzer',
    'resumeparser-ai',
    'ai-vectordb-rag-system',
    'candidate-ai-representative',
  ];
  const pdfProjects = pdfOrderSlugs
    .map((slug) => PORTFOLIO.projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="min-h-screen bg-[#F4F5F7] py-10 text-[#111111] print:bg-white print:py-0">
      <div className="mx-auto mb-6 flex w-full max-w-[850px] flex-wrap items-center justify-between gap-3 px-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#111111]/75 transition-colors hover:text-[#7C3AED]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
          <span>Back to portfolio</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <a
            href={PORTFOLIO.identity.resumeUrl}
            download={PORTFOLIO.identity.resumeDownloadName}
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.7} />
            <span>Download PDF</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#7C3AED]"
          >
            <Printer className="h-3.5 w-3.5" strokeWidth={1.7} />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Exact 1-page A4 reproduction of the latest attached PDF */}
      <article
        aria-label="Mrinmoy Kumar Maity Résumé"
        className="mx-auto w-full max-w-[820px] rounded-xl border border-black/10 bg-white px-8 py-9 shadow-[0_18px_60px_rgba(12,0,46,0.08)] sm:px-11 sm:py-10 print:max-w-none print:rounded-none print:border-0 print:px-0 print:py-0 print:shadow-none"
      >
        <header className="text-center">
          <h1 className="text-[1.95rem] font-bold tracking-[-0.02em] text-[#111111] print:text-[18pt]">
            {PORTFOLIO.identity.name}
          </h1>
          <p className="mt-0.5 text-[0.95rem] font-semibold text-[#1f3b4d] print:text-[10pt]">
            {PORTFOLIO.identity.resumeTitleLine}
          </p>
          <p className="mt-1 text-[0.8rem] text-[#333333] print:text-[8.2pt]">
            {PORTFOLIO.identity.location}, {PORTFOLIO.identity.phone},{' '}
            <a href={`mailto:${PORTFOLIO.identity.email}`} className="underline">
              {PORTFOLIO.identity.email}
            </a>
          </p>
          <p className="mt-0.5 text-[0.78rem] text-[#333333] print:text-[8pt]">
            LinkedIn:{' '}
            <a
              href={PORTFOLIO.identity.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              {PORTFOLIO.identity.linkedinUrl}
            </a>
            , GitHub:{' '}
            <a
              href={PORTFOLIO.identity.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              {PORTFOLIO.identity.githubUrl}
            </a>
          </p>
        </header>

        <section className="mt-4 print:mt-3">
          <h2 className="border-b border-[#1f3b4d] pb-0.5 text-[0.82rem] font-bold uppercase tracking-[0.04em] text-[#1f3b4d] print:text-[8.8pt]">
            Skills
          </h2>
          <div className="mt-1.5 space-y-0.5 text-[0.79rem] leading-[1.38] text-[#222222] print:text-[7.7pt] print:leading-[1.3]">
            {PORTFOLIO.resumeOriginalSkillRows.map((row) => (
              <p key={row.category}>
                <strong className="font-semibold text-[#111111]">{row.category}:</strong>{' '}
                {row.items}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-3.5 print:mt-2.5">
          <h2 className="border-b border-[#1f3b4d] pb-0.5 text-[0.82rem] font-bold uppercase tracking-[0.04em] text-[#1f3b4d] print:text-[8.8pt]">
            Education
          </h2>
          <div className="mt-1.5 space-y-0.5 text-[0.8rem] leading-[1.38] text-[#222222] print:text-[7.7pt]">
            {PORTFOLIO.education.map((edu) => (
              <p key={edu.degree}>
                <strong className="font-semibold text-[#111111]">{edu.degree}</strong>,{' '}
                {edu.institution}, {edu.location}, {edu.period.replace('November', 'Nov')}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-3.5 print:mt-2.5">
          <h2 className="border-b border-[#1f3b4d] pb-0.5 text-[0.82rem] font-bold uppercase tracking-[0.04em] text-[#1f3b4d] print:text-[8.8pt]">
            Experience
          </h2>
          <div className="mt-1.5 text-[0.8rem] leading-[1.38] text-[#222222] print:text-[7.7pt]">
            <p className="font-semibold text-[#111111]">{PORTFOLIO.experience.role}</p>
            <p className="italic text-[#333333]">
              {PORTFOLIO.experience.organization} ({PORTFOLIO.experience.association}), Jun 2026 – Jul 2026
            </p>
            <ul className="mt-0.5 list-disc pl-4">
              <li>{PORTFOLIO.experience.detail}</li>
            </ul>
          </div>
        </section>

        <section className="mt-3.5 print:mt-2.5">
          <h2 className="border-b border-[#1f3b4d] pb-0.5 text-[0.82rem] font-bold uppercase tracking-[0.04em] text-[#1f3b4d] print:text-[8.8pt]">
            Projects
          </h2>
          <div className="mt-1.5 space-y-2.5 print:space-y-1.5">
            {pdfProjects.map((project) => (
              <div key={project.slug} className="break-inside-avoid">
                <p className="text-[0.81rem] font-semibold text-[#111111] print:text-[7.9pt]">
                  {project.title.replace(' (Own AI)', '').replace(' — ', ', ')}
                </p>
                <p className="text-[0.76rem] italic text-[#333333] print:text-[7.3pt]">
                  {project.period.replace('Aug 2026 – Sep 2026', 'Aug 2026 – Sep 2026')}
                  {project.liveUrl ? (
                    <Fragment>
                      , Live demo:{' '}
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="underline">
                        {project.liveUrl}
                      </a>
                    </Fragment>
                  ) : null}
                  , GitHub:{' '}
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="underline">
                    {project.githubUrl}
                  </a>
                </p>
                <ul className="mt-0.5 list-disc space-y-0.5 pl-4 text-[0.77rem] leading-[1.35] text-[#222222] print:text-[7.35pt] print:leading-[1.27]">
                  {project.resumeBullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-3.5 print:mt-2.5">
          <h2 className="border-b border-[#1f3b4d] pb-0.5 text-[0.82rem] font-bold uppercase tracking-[0.04em] text-[#1f3b4d] print:text-[8.8pt]">
            Certifications
          </h2>
          <p className="mt-1.5 text-[0.77rem] leading-[1.4] text-[#222222] print:text-[7.4pt] print:leading-[1.3]">
            {PORTFOLIO.certifications
              .map((c) => `${c.title}, ${c.issuer}, ${c.date}`)
              .join('. ')}
            .
          </p>
        </section>
      </article>
    </div>
  );
}
