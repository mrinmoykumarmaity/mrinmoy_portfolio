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

export function Navbar({ tone = 'dark' }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overLight, setOverLight] = useState(tone === 'light');
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();

  useEffect(() => {
    const checkSurface = () => {
      const sheet = document.querySelector('.white-transition-sheet');
      if (!sheet) {
        setOverLight(tone === 'light');
        return;
      }
      const rect = sheet.getBoundingClientRect();
      const probeY = 40;
      setOverLight(rect.top <= probeY && rect.bottom >= probeY);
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

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-transparent">
        <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <div className="pointer-events-auto">
            <BrandMonogram tone={overLight ? 'dark' : 'light'} />
          </div>

          <div className="pointer-events-auto flex items-center gap-3 sm:gap-4">
            <MagneticButton strength={0.2}>
              <Link
                href="/#contact"
                onClick={handleContactClick}
                className={`inline-flex items-center rounded-full border px-4 py-2 text-[0.82rem] font-normal tracking-[-0.01em] transition-colors duration-300 sm:px-5 sm:py-2.5 ${
                  overLight
                    ? 'border-black/20 bg-white/90 text-[#111111] hover:border-black/55 hover:bg-white'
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
                overLight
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
