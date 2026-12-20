import type { CSSProperties } from 'react';

interface BrandLogoProps {
  className?: string;
  variant?: 'on-dark' | 'on-light';
}

export function BrandLogo({ className = 'h-10 w-auto', variant = 'on-dark' }: BrandLogoProps) {
  const styleVars =
    variant === 'on-dark'
      ? ({
          '--logo-primary': '#FFFFFF',
          '--logo-secondary': '#CBD5E1',
          '--logo-line': '#94A3B8',
        } as CSSProperties)
      : ({
          '--logo-primary': '#0D255B',
          '--logo-secondary': '#7A7A7A',
          '--logo-line': '#7A7A7A',
        } as CSSProperties);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1000 185"
      role="img"
      aria-label="Hocaoğulları Turizm"
      style={styleVars}
      className={className}
    >
      <text
        x="500"
        y="108"
        textAnchor="middle"
        style={{
          fontFamily: "var(--font-montserrat), 'Montserrat', 'Gotham', 'Segoe UI', Arial, sans-serif",
          fontWeight: 700,
          fontSize: '106px',
          letterSpacing: '3px',
          fill: 'var(--logo-primary, #FFFFFF)',
        }}
      >
        HOCAOĞULLARI
      </text>

      <line
        x1="12"
        y1="156"
        x2="295"
        y2="156"
        style={{
          stroke: 'var(--logo-line, #94A3B8)',
          strokeWidth: 3,
        }}
      />
      <line
        x1="705"
        y1="156"
        x2="988"
        y2="156"
        style={{
          stroke: 'var(--logo-line, #94A3B8)',
          strokeWidth: 3,
        }}
      />

      <text
        x="510"
        y="170"
        textAnchor="middle"
        style={{
          fontFamily: "var(--font-montserrat), 'Montserrat', 'Gotham', 'Segoe UI', Arial, sans-serif",
          fontWeight: 400,
          fontSize: '42px',
          letterSpacing: '20px',
          fill: 'var(--logo-secondary, #CBD5E1)',
        }}
      >
        TURİZM
      </text>
    </svg>
  );
}
