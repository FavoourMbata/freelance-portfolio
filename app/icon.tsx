import { ImageResponse } from 'next/og'

export const size = {
  width: 32,
  height: 32,
}

export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#09090b',
          borderRadius: 8,
          border: '1px solid rgba(139, 92, 246, 0.5)',
          color: '#f5f3f7',
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        F<span style={{ color: '#a78bfa' }}>.</span>
      </div>
    ),
    { ...size }
  )
}
