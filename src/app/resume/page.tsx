import type { Metadata } from 'next';
import { ResumeSheet } from '@/components/sections/ResumeSheet';
import { PORTFOLIO } from '@/data/portfolio';

export const metadata: Metadata = {
  title: `Résumé — ${PORTFOLIO.identity.name}`,
  description: `${PORTFOLIO.identity.role} — ${PORTFOLIO.identity.specialization}.`,
  alternates: {
    canonical: '/resume',
  },
  openGraph: {
    title: `Résumé — ${PORTFOLIO.identity.name}`,
    description: `${PORTFOLIO.identity.role} — ${PORTFOLIO.identity.specialization}.`,
    url: 'https://mrinmoyai.vercel.app/resume',
    type: 'profile',
  },
};

export default function ResumePage() {
  return <ResumeSheet />;
}
