'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { gsap } from 'gsap';
import { PORTFOLIO } from '@/data/portfolio';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';
import { BrandMonogram } from '../ui/BrandMonogram';

interface NavigationOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function NavigationOverlay({ open, onClose }: NavigationOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { lockScroll, scrollTo, prefersReducedMotion } = useSmoothScroll();
  const pathname = usePathname();

  useEffect(() => {
    lockScroll(open);
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      lockScroll(false);
      previouslyFocused?.focus();
    };
  }, [open, onClose, lockScroll]);

  useEffect(() => {
    if (!open || !overlayRef.current || prefersReducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'power3.out' },
      );
      gsap.fromTo(
        '.nav-overlay-item',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.045,
          ease: 'power3.out',
          delay: 0.08,
        },
      );
    }, overlayRef);
    return () => ctx.revert();
  }, [open, prefersReducedMotion]);

  if (!open) return null;

  function handleNavClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    const hash = href.split('#')[1];
    if (pathname === '/' && hash) {
      event.preventDefault();
      onClose();
      window.setTimeout(() => {
        scrollTo(`#${hash}`);
      }, 60);
    } else {
      onClose();
    }
  }

  return (
    <div
      ref={overlayRef}
      id="site-navigation-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#0C002E]/98 px-6 py-6 text-white backdrop-blur-xl sm:px-10 lg:px-14"
    >
      <div
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 80% 25%, rgba(146, 0, 255, 0.22), transparent 46%), radial-gradient(circle at 20% 80%, rgba(239, 0, 140, 0.16), transparent 48%)',
        }}
        aria-hidden="true"
      />

      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
        <div onClick={onClose}>
          <BrandMonogram tone="light" />
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 hover:bg-white/10"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <nav className="mx-auto my-auto w-full max-w-[1440px] py-8" aria-label="Primary menu">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {PORTFOLIO.navigation.map((item) => (
            <li key={item.number} className="nav-overlay-item">
              <Link
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="group flex items-center justify-between py-4 transition-colors sm:py-5"
              >
                <div className="flex items-baseline gap-6 sm:gap-10">
                  <span className="font-mono text-xs tracking-[0.14em] text-white/45 transition-colors group-hover:text-[#EF008C]">
                    {item.number}
                  </span>
                  <span
                    className="font-light tracking-[-0.03em] text-white/90 transition-transform duration-500 ease-out group-hover:translate-x-3 group-hover:text-white"
                    style={{ fontSize: 'clamp(1.75rem, 4.4vw, 3.6rem)', lineHeight: 1.08 }}
                  >
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight
                  className="h-6 w-6 text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#EF008C] sm:h-8 sm:w-8"
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 text-xs tracking-[0.06em] text-white/65 sm:flex-row sm:items-center sm:justify-between">
        <span>{PORTFOLIO.identity.location}</span>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={PORTFOLIO.identity.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hover:text-white"
          >
            GitHub
          </a>
          <a
            href={PORTFOLIO.identity.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PORTFOLIO.identity.email}`}
            className="link-underline hover:text-white"
          >
            {PORTFOLIO.identity.email}
          </a>
          <a
            href={PORTFOLIO.identity.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-white/90 hover:text-white"
          >
            View Resume
          </a>
          <a
            href={PORTFOLIO.identity.resumeUrl}
            download={PORTFOLIO.identity.resumeDownloadName}
            className="link-underline text-white/90 hover:text-white"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </div>
  );
}
