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
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#000000',
          backgroundImage: 'linear-gradient(180deg, #000000 0%, #000000 50%, #0b2a55 100%)',
          color: '#f5f5f7',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 56,
            top: 56,
            right: 56,
            bottom: 56,
            display: 'flex',
            border: '2px solid rgba(41,151,255,0.45)',
            borderRadius: 36,
          }}
        />
        <div style={{ display: 'flex', fontSize: 34, color: '#a1a1a6' }}>Hi, I&apos;m</div>
        <div style={{ display: 'flex', fontSize: 76, fontWeight: 700, marginTop: 12 }}>Rajavel KS</div>
        <div style={{ display: 'flex', fontSize: 32, color: '#a1a1a6', marginTop: 24 }}>
          Technical Lead, AI Platforms on Google Cloud
        </div>
      </div>
    ),
    { ...size }
  );
}
