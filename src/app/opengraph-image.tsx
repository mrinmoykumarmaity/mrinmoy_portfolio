import { ImageResponse } from 'next/og';
import { PORTFOLIO } from '@/data/portfolio';

export const alt = `${PORTFOLIO.identity.name} — ${PORTFOLIO.identity.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#0C002E',
          backgroundImage:
            'radial-gradient(circle at 82% 24%, rgba(146,0,255,0.42), transparent 46%), radial-gradient(circle at 18% 82%, rgba(239,0,140,0.3), transparent 48%)',
          color: '#FFFFFF',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 22,
            letterSpacing: '0.06em',
            color: 'rgba(255,255,255,0.75)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 34, fontWeight: 600, color: '#FFFFFF', letterSpacing: '-0.06em' }}>
              mm
            </span>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: 'linear-gradient(90deg, #FF1744, #EF008C, #9200FF)',
              }}
            />
          </div>
          <span>mrinmoyai.vercel.app</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', fontSize: 26, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.02em' }}>
            {`${PORTFOLIO.identity.name} · ${PORTFOLIO.identity.role}`}
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 70,
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: '-0.035em',
            }}
          >
            <span>{PORTFOLIO.identity.heroLineOne}</span>
            <span
              style={{
                background: 'linear-gradient(90deg, #FF1744 0%, #EF008C 50%, #9200FF 100%)',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {PORTFOLIO.identity.heroLineTwo}
            </span>
          </div>
          <div style={{ fontSize: 24, color: 'rgba(255,255,255,0.68)', marginTop: 8 }}>
            {PORTFOLIO.identity.specialization}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.16)',
            paddingTop: 24,
            fontSize: 20,
            color: 'rgba(255,255,255,0.65)',
          }}
        >
          <span>BharatCares AI Intern · BCA 2027</span>
          <span>{PORTFOLIO.identity.location}</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
