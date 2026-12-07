import { ImageResponse } from 'next/og';

export const alt = 'Rajavel KS, Technical Lead, AI Platforms on Google Cloud';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '0 110px',
          backgroundColor: '#fbf9f6',
          color: '#1f2328',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 56,
            top: 56,
            bottom: 56,
            width: 10,
            display: 'flex',
            backgroundColor: '#0f766e',
            borderRadius: 5,
          }}
        />
        <div style={{ display: 'flex', fontSize: 34, color: '#5f6368' }}>Hello, I&apos;m</div>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, marginTop: 8 }}>Rajavel KS</div>
        <div style={{ display: 'flex', fontSize: 36, color: '#0f766e', marginTop: 20 }}>
          Technical Lead, AI Platforms on Google Cloud
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#5f6368', marginTop: 18 }}>
          Safe, affordable, trustworthy AI in production
        </div>
      </div>
    ),
    { ...size }
  );
}
