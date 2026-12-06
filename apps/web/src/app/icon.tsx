import { ImageResponse } from 'next/og';
import { brand } from '@/brand.config';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

/** Favicon: a Midnight square with a white "R" and the logo's shoreline tail. */
export default function Icon() {
  return new ImageResponse(<Mark size={64} />, size);
}

export function Mark({ size: side }: { size: number }) {
  const { colors, identity } = brand;
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: side * 0.04,
        background: colors.accent,
        color: colors.onAccent,
        fontSize: side * 0.6,
        fontFamily: 'Georgia, serif',
        lineHeight: 1,
      }}
    >
      <span style={{ marginTop: side * 0.04 }}>R</span>
      <svg
        width={side * 0.62}
        height={side * 0.1}
        viewBox={identity.logoLine.viewBox}
        fill="none"
        stroke={colors.onAccent}
        strokeWidth={1.6}
      >
        <path d={identity.logoLine.path} />
      </svg>
    </div>
  );
}
