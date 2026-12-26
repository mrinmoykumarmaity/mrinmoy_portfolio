'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandMonogram } from '../ui/BrandMonogram';
import { MagneticButton } from '../ui/MagneticButton';
import { NavigationOverlay } from './NavigationOverlay';
import { useSmoothScroll } from '../providers/SmoothScrollProvider';

interface NavbarProps {
  tone?: 'dark' | 'light';
}

type SurfaceMode = 'hero' | 'light' | 'footer';

export function Navbar({ tone = 'dark' }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [surface, setSurface] = useState<SurfaceMode>(tone === 'light' ? 'light' : 'hero');
  const [scrolled, setScrolled] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();

  useEffect(() => {
    const checkSurface = () => {
      setScrolled(window.scrollY > 36);
      const sheet = document.querySelector('.white-transition-sheet');
      const footer = document.querySelector('footer#contact');
      const probeY = 40;

      if (footer) {
        const fr = footer.getBoundingClientRect();
        if (fr.top <= probeY) {
          setSurface('footer');
          return;
        }
      }
      if (sheet) {
        const sr = sheet.getBoundingClientRect();
        if (sr.top <= probeY && sr.bottom >= probeY) {
          setSurface('light');
          return;
        }
      }
      setSurface(tone === 'light' ? 'light' : 'hero');
    };

    checkSurface();
    window.addEventListener('scroll', checkSurface, { passive: true });
    window.addEventListener('resize', checkSurface, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkSurface);
      window.removeEventListener('resize', checkSurface);
    };
  }, [tone, pathname]);

  function handleContactClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname === '/') {
      event.preventDefault();
      scrollTo('#contact');
    }
  }

  const isLight = surface === 'light';
  const headerBackdrop =
    surface === 'light'
      ? 'bg-white/90 backdrop-blur-md border-b border-black/[0.06]'
      : surface === 'footer'
        ? 'bg-[#0B0B0B]/90 backdrop-blur-md border-b border-white/[0.06]'
        : scrolled
          ? 'bg-[#0C002E]/70 backdrop-blur-md border-b border-white/[0.06]'
          : 'bg-transparent';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${headerBackdrop}`}
      >
        <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-4 sm:px-10 lg:px-14">
          <BrandMonogram tone={isLight ? 'dark' : 'light'} />

          <div className="flex items-center gap-2.5 sm:gap-4">
            <MagneticButton strength={0.2}>
              <Link
                href="/#contact"
                onClick={handleContactClick}
                className={`inline-flex items-center rounded-full border px-3.5 py-2 text-[0.8rem] font-normal tracking-[-0.01em] transition-colors duration-300 sm:px-5 sm:py-2.5 sm:text-[0.82rem] ${
                  isLight
                    ? 'border-black/20 text-[#111111] hover:border-black/55 hover:bg-black/5'
                    : 'border-white/25 text-white hover:border-white/60 hover:bg-white/10'
                }`}
              >
                Get in Touch
              </Link>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="site-navigation-overlay"
              aria-label="Open navigation menu"
              className={`group flex h-10 w-10 flex-col items-center justify-center gap-[6px] rounded-full transition-colors duration-300 ${
                isLight
                  ? 'text-[#111111] hover:bg-black/5'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <span className="block h-[1.5px] w-6 bg-current transition-transform duration-300 group-hover:translate-x-[2px]" />
              <span className="block h-[1.5px] w-6 bg-current transition-transform duration-300 group-hover:-translate-x-[2px]" />
            </button>
          </div>
        </div>
      </header>

      <NavigationOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
