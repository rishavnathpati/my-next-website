import { ImageResponse } from 'next/og';
import { site } from '@/lib/data/site';

export const size = { width: 96, height: 96 };
export const contentType = 'image/png';

// The browser tab icon: the first letter of the name, in the site's ink and paper colors.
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
          borderRadius: 18,
          background: '#161614',
          color: '#f4f3ef',
          fontSize: 66,
        }}
      >
        {site.name[0]}
      </div>
    ),
    size,
  );
}
