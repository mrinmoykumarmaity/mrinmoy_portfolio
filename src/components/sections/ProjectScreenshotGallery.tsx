'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { ProjectScreenshot } from '@/data/portfolio';

interface ProjectScreenshotGalleryProps {
  screenshots: readonly ProjectScreenshot[];
  projectTitle: string;
}

export function ProjectScreenshotGallery({
  screenshots,
  projectTitle,
}: ProjectScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % screenshots.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + screenshots.length) % screenshots.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, screenshots.length]);

  const active = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <div className="mt-20 border-t border-black/12 pt-14">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-[#9200FF]">
            05 · Verified Screenshot Gallery
          </h2>
          <p className="mt-2 text-[clamp(1.45rem,2.6vw,2.1rem)] font-light tracking-[-0.03em] text-[#111111]">
            Actual captures from the GitHub repository.
          </p>
        </div>
        <p className="max-w-[40ch] font-mono text-[0.72rem] text-[#111111]/55">
          Synthetic data only · Click any screenshot to inspect full screen.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {screenshots.map((shot, idx) => (
          <figure key={shot.src} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-black/12 bg-[#F4F4F6] text-left transition-colors hover:border-[#7C3AED] focus-visible:outline-[#9200FF]"
              aria-label={`Open full screenshot: ${shot.title}`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                  shot.isPortrait ? 'object-contain bg-[#F6F6F9] p-2' : 'object-cover object-left-top'
                }`}
              />
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#111111]/85 px-2.5 py-1 font-mono text-[0.65rem] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-3 w-3" strokeWidth={1.7} aria-hidden="true" />
                <span>Inspect</span>
              </span>
            </button>
            <figcaption className="mt-3 flex-1">
              <p className="text-[0.9rem] font-medium tracking-[-0.01em] text-[#111111]">
                {shot.title}
              </p>
              <p className="mt-1 text-[0.8rem] leading-[1.52] text-[#111111]/64">
                {shot.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightweight accessible lightbox */}
      {active && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} screenshot: ${active.title}`}
          className="fixed inset-0 z-[80] flex flex-col bg-[#0B0B10]/94 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 pb-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium sm:text-base">{active.title}</p>
              <p className="truncate font-mono text-[0.72rem] text-white/60">
                {activeIndex + 1} / {screenshots.length} · Synthetic data only
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10"
              aria-label="Close screenshot preview"
            >
              <X className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>

          <div
            className="relative mx-auto flex min-h-0 w-full max-w-[1280px] flex-1 items-center justify-center overflow-auto rounded-xl border border-white/12 bg-[#12121A] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.src}
              alt={active.alt}
              className={
                active.isPortrait
                  ? 'h-auto max-h-none w-auto max-w-full rounded'
                  : 'max-h-[72vh] w-auto max-w-full rounded object-contain'
              }
            />
          </div>

          <div
            className="mx-auto mt-4 flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-3 text-white/80"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="max-w-[68ch] text-xs leading-relaxed sm:text-[0.82rem]">
              {active.caption}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + screenshots.length) % screenshots.length)
                }
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/25 px-3.5 py-1.5 text-xs text-white transition-colors hover:bg-white/10"
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % screenshots.length)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/25 px-3.5 py-1.5 text-xs text-white transition-colors hover:bg-white/10"
                aria-label="Next screenshot"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
