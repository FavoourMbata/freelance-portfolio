import { ImageResponse } from 'next/og'
import { SITE } from '@/lib/portfolio'

export const alt = `${SITE.brand} — ${SITE.role}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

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
          padding: 72,
          background:
            'radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.28), transparent 50%), #09090b',
          color: '#f5f3f7',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', fontSize: 32, fontWeight: 700, letterSpacing: -0.5 }}>
            {SITE.wordmark}
            <span style={{ color: '#8b5cf6' }}>.</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 20px',
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(255,255,255,0.04)',
              fontSize: 18,
              color: '#d4d4d8',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: '#4ade80',
              }}
            />
            {SITE.availability}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 940 }}>
          <div
            style={{
              fontSize: 20,
              letterSpacing: 6,
              textTransform: 'uppercase',
              color: '#a78bfa',
              fontWeight: 600,
            }}
          >
            {SITE.role}
          </div>
          <div
            style={{
              fontSize: 70,
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: -2,
            }}
          >
            {SITE.fullName}
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: '#a1a1aa',
            }}
          >
            {SITE.tagline}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: 28,
            fontSize: 22,
            color: '#a1a1aa',
          }}
        >
          <span>React · Next.js · TypeScript · Tailwind CSS</span>
          <span style={{ color: '#c4b5fd' }}>favourugombata.xyz</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
