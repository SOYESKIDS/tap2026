import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default async function AppleIcon() {
  const extraBold = await readFile(
    join(
      process.cwd(),
      'node_modules/pretendard/dist/public/static/alternative/Pretendard-ExtraBold.ttf',
    ),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)',
          color: '#ffffff',
          fontFamily: 'Pretendard',
          fontWeight: 800,
          fontSize: 100,
        }}
      >
        소
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Pretendard', data: extraBold, weight: 800, style: 'normal' }],
    },
  );
}
