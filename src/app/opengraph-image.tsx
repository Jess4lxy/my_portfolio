import { ImageResponse } from 'next/og';

export const alt = 'Alexis Martínez — Full Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '96px',
          background: '#0a0a0a',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', color: '#4ade80', fontSize: 40, marginBottom: 28 }}>&lt;/&gt;</div>
        <div style={{ display: 'flex', color: '#ffffff', fontSize: 92, fontWeight: 600 }}>Alexis Martínez</div>
        <div style={{ display: 'flex', color: '#4ade80', fontSize: 44, marginTop: 20 }}>&lt; Full Stack Developer /&gt;</div>
        <div style={{ display: 'flex', color: '#9ca3af', fontSize: 30, marginTop: 40 }}>
          Mérida, México · Vue · Next.js · Node · .NET
        </div>
      </div>
    ),
    { ...size }
  );
}
