import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = '소예키즈 - AI 기반 유치원 예술교육 플랫폼';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const [bold, extraBold] = await Promise.all([
    readFile(
      join(
        process.cwd(),
        'node_modules/pretendard/dist/public/static/alternative/Pretendard-Bold.ttf',
      ),
    ),
    readFile(
      join(
        process.cwd(),
        'node_modules/pretendard/dist/public/static/alternative/Pretendard-ExtraBold.ttf',
      ),
    ),
  ]);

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
          background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 55%, #1e3a8a 100%)',
          color: '#ffffff',
          fontFamily: 'Pretendard',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              display: 'flex',
              width: 76,
              height: 76,
              borderRadius: 22,
              background: 'rgba(255,255,255,0.16)',
            }}
          />
          <div style={{ display: 'flex', fontSize: 64, fontWeight: 800 }}>소예키즈</div>
        </div>

        <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, marginTop: 32, opacity: 0.95 }}>
          AI 기반 유치원 예술교육 플랫폼
        </div>

        <div style={{ display: 'flex', fontSize: 24, marginTop: 16, opacity: 0.75, fontWeight: 700 }}>
          놀이 · 예술 · AI 성장 리포트
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 44 }}>
          {['밸런스팩', '아트케어팩', '스마트 아트&플레이'].map((label) => (
            <div
              key={label}
              style={{
                display: 'flex',
                padding: '10px 20px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.14)',
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Pretendard', data: bold, weight: 700, style: 'normal' },
        { name: 'Pretendard', data: extraBold, weight: 800, style: 'normal' },
      ],
    },
  );
}
