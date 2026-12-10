import { ImageResponse } from 'next/og';
import { about } from '@/lib/data/about';
import { site } from '@/lib/data/site';

export const alt = `${site.name}: ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The link preview card, drawn from the same text as the home page.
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
          padding: 80,
          background: '#f4f3ef',
          color: '#161614',
        }}
      >
        <div style={{ fontSize: 34 }}>{site.name}</div>
        <div style={{ fontSize: 56, lineHeight: 1.2, letterSpacing: '-0.02em' }}>{about.headline}</div>
        <div style={{ fontSize: 28, color: '#5d5b56' }}>{site.focus}</div>
      </div>
    ),
    size,
  );
}
