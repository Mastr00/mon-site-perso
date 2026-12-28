import { ImageResponse } from '@vercel/og';

export const config = {
  runtime: 'edge',
};

const NAVY = '#10214f';
const CREAM = '#fff3dc';
const WIRES = ['#ffd324', '#ee2f45', '#17a35a'];

export default function handler(req) {
  try {
    const { searchParams } = new URL(req.url);
    const title = searchParams.get('title')?.slice(0, 100) || 'Mehdi Mamdouh';
    const subtitle =
      searchParams.get('subtitle')?.slice(0, 120) ||
      'Élève ingénieur en électronique et systèmes embarqués à Polytech Nice Sophia';

    return new ImageResponse(
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          backgroundColor: NAVY,
          color: CREAM,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: '56px 72px 0' }}>
          <svg width="116" height="100" viewBox="0 0 72 62">
            <path
              d="M10 52V11L36 37L62 11V52"
              fill="none"
              stroke={CREAM}
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="10" cy="11" r="6.5" fill={NAVY} stroke="#ff8b3d" strokeWidth="5" />
            <circle cx="62" cy="11" r="6.5" fill={NAVY} stroke="#ff8b3d" strokeWidth="5" />
            <circle cx="36" cy="37" r="6.5" fill={NAVY} stroke="#ff8b3d" strokeWidth="5" />
          </svg>
          <div
            style={{
              marginTop: 36,
              fontSize: title.length > 45 ? 60 : 76,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            {title}
          </div>
          <div style={{ marginTop: 22, fontSize: 32, lineHeight: 1.35 }}>{subtitle}</div>
        </div>
        <svg width="1200" height="92" viewBox="0 -12 1200 92">
          {WIRES.map((color, i) => (
            <path
              key={color}
              d={`M-5 ${30 + i * 16}C250 ${-6 + i * 28} 420 ${90 - i * 20} 640 ${30 + i * 14}S1000 ${12 + i * 26} 1205 ${26 + i * 16}`}
              fill="none"
              stroke={color}
              strokeWidth="7"
            />
          ))}
        </svg>
        <div
          style={{
            display: 'flex',
            padding: '20px 72px 24px',
            backgroundColor: '#ff8b3d',
            color: NAVY,
            fontSize: 30,
            fontWeight: 700,
          }}
        >
          mmsa.app
        </div>
      </div>,
      {
        width: 1200,
        height: 630,
      }
    );
  } catch {
    return new Response('Failed to generate OG image', { status: 500 });
  }
}
