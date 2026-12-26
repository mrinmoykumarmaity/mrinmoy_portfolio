import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { PORTFOLIO } from '@/data/portfolio';

const geist = Geist({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-geist',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mrinmoyai.vercel.app'),
  alternates: {
    canonical: '/',
  },
  title: `${PORTFOLIO.identity.name} — ${PORTFOLIO.identity.role} | Generative AI & Python`,
  description:
    'Portfolio of Mrinmoy Kumar Maity, a Junior AI/ML Engineer specializing in Generative AI, Python, AI Agents, RAG systems, FastAPI/Flask APIs, and networking tools.',
  keywords: [
    'Mrinmoy Kumar Maity',
    'Junior AI/ML Engineer',
    'Generative AI',
    'Python Developer',
    'AI Agents',
    'RAG',
    'FastAPI',
    'Flask',
    'LangChain',
    'LangGraph',
    'Kolkata',
  ],
  authors: [{ name: PORTFOLIO.identity.name, url: PORTFOLIO.identity.githubUrl }],
  openGraph: {
    title: `${PORTFOLIO.identity.name} — ${PORTFOLIO.identity.role}`,
    description:
      'I build intelligent systems with Python and AI. Explore Candidate AI Representative (Own AI), Local VectorDB RAG, ResumeParser AI, and Python DPI Packet Analyzer.',
    url: 'https://mrinmoyai.vercel.app',
    type: 'website',
    locale: 'en_IN',
    siteName: PORTFOLIO.identity.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PORTFOLIO.identity.name} — ${PORTFOLIO.identity.role}`,
    description:
      'Generative AI, Python, AI Agents, RAG pipelines, and backend engineering from Kolkata, West Bengal, India.',
  },
};

export const viewport: Viewport = {
  themeColor: '#0C002E',
  width: 'device-width',
  initialScale: 1,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PORTFOLIO.identity.name,
  jobTitle: PORTFOLIO.identity.role,
  description: `${PORTFOLIO.identity.role} specializing in ${PORTFOLIO.identity.specialization}.`,
  email: `mailto:${PORTFOLIO.identity.email}`,
  telephone: PORTFOLIO.identity.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kolkata',
    addressRegion: 'West Bengal',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Kharagpur College',
  },
  sameAs: [PORTFOLIO.identity.githubUrl, PORTFOLIO.identity.linkedinUrl],
  knowsAbout: PORTFOLIO.skillGroups.flatMap((g) => g.items),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased bg-[#0C002E] text-white overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
