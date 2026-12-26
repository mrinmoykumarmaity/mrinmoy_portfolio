'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

function useKolkataTime(): string {
  const [time, setTime] = useState('');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const update = () => {
      setTime(`${formatter.format(new Date()).toUpperCase()} IST`);
    };

    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const [copied, setCopied] = useState(false);
  const istTime = useKolkataTime();

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.identity.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PORTFOLIO.identity.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-[#0B0B0B] text-[#F5F5F5]"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 pt-28 pb-10 sm:px-10 sm:pt-24 sm:pb-12 lg:px-14">
        {/* Main Contact Section */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-[0.72rem] font-normal uppercase tracking-[0.16em] text-[#A1A1A1]">
              Get in touch
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-light tracking-[-0.035em] text-[#F5F5F5]"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.25rem)', lineHeight: 1.05 }}
            >
              Let&apos;s work together.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[40ch] text-[0.98rem] font-light leading-[1.6] text-[#A1A1A1] sm:text-[1.02rem]">
              I&apos;m currently looking for opportunities in AI engineering and Python backend development.
            </p>
          </div>
        </div>

        {/* Primary interactive email */}
        <div className="mt-12 flex flex-wrap items-center gap-4 sm:mt-14 sm:gap-5">
          <a
            href={`mailto:${PORTFOLIO.identity.email}`}
            className="group relative inline-flex max-w-full items-center gap-2 font-light tracking-[-0.025em] text-[#F5F5F5] transition-colors duration-[250ms] hover:text-white"
            style={{ fontSize: 'clamp(1.25rem, 3.2vw, 2.5rem)', lineHeight: 1.2 }}
          >
            <span className="break-all sm:break-normal">{PORTFOLIO.identity.email}</span>
            <ArrowUpRight
              className="h-[0.72em] w-[0.72em] shrink-0 text-[#A1A1A1] transition-all duration-[250ms] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#F5F5F5]"
              strokeWidth={1.35}
              aria-hidden="true"
            />
            <span
              className="absolute right-0 -bottom-1 left-0 h-px origin-right scale-x-0 bg-[#F5F5F5] transition-transform duration-[250ms] ease-out group-hover:origin-left group-hover:scale-x-100"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
            title={copied ? 'Copied' : 'Copy email'}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#F5F5F5]/15 text-[#A1A1A1] transition-colors duration-[250ms] hover:border-[#F5F5F5]/45 hover:text-[#F5F5F5]"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[#F5F5F5]" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>

          <span role="status" aria-live="polite" className="text-xs font-normal text-[#A1A1A1]">
            {copied ? 'Copied' : ''}
          </span>
        </div>

        {/* Footer Navigation */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#F5F5F5]/12 pt-8 sm:mt-20 sm:grid-cols-3 sm:items-start sm:gap-6">
          {/* Left: Identity */}
          <div>
            <p className="text-[0.92rem] font-normal text-[#F5F5F5]">
              {PORTFOLIO.identity.name}
            </p>
            <p className="mt-1 text-[0.84rem] font-light text-[#A1A1A1]">
              AI/ML Engineer
            </p>
          </div>

          {/* Center: Links */}
          <nav
            aria-label="Footer links"
            className="flex flex-col gap-2.5 text-[0.88rem] font-normal text-[#A1A1A1] sm:items-center"
          >
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-2">
              <a
                href={PORTFOLIO.identity.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-1 transition-colors duration-[250ms] hover:text-[#F5F5F5]"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-[250ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
              <a
                href={PORTFOLIO.identity.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-1 transition-colors duration-[250ms] hover:text-[#F5F5F5]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-[250ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
              <a
                href={PORTFOLIO.identity.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-1 transition-colors duration-[250ms] hover:text-[#F5F5F5]"
              >
                <span>Resume</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-[250ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </div>
          </nav>

          {/* Right: Location, Live IST, Back to top */}
          <div className="flex flex-col gap-1.5 text-[0.84rem] font-light text-[#A1A1A1] sm:items-end">
            <p className="text-[#F5F5F5]">Kolkata, India</p>
            <p className="font-mono text-[0.76rem] tabular-nums text-[#A1A1A1]">
              {istTime || '\u00A0'}
            </p>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="group mt-1.5 inline-flex w-fit cursor-pointer items-center gap-1 font-normal text-[#A1A1A1] transition-colors duration-[250ms] hover:text-[#F5F5F5]"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-[250ms] group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-10 border-t border-[#F5F5F5]/10 pt-6 text-[0.78rem] font-light text-[#A1A1A1]">
          © 2026 {PORTFOLIO.identity.name}
        </div>
      </div>
    </footer>
  );
}
