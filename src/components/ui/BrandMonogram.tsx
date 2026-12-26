import Link from 'next/link';

interface BrandMonogramProps {
  tone?: 'light' | 'dark';
}

export function BrandMonogram({ tone = 'light' }: BrandMonogramProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-1 text-[1.45rem] font-normal leading-none tracking-[-0.08em] transition-opacity hover:opacity-80 ${
        tone === 'light' ? 'text-white' : 'text-[#111111]'
      }`}
      aria-label="Mrinmoy Kumar Maity — Home"
    >
      <span>mm</span>
      <span
        className="mt-2 inline-block h-[7px] w-[7px] rounded-full bg-gradient-brand"
        aria-hidden="true"
      />
    </Link>
  );
}
