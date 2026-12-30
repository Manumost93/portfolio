import type { CSSProperties, MouseEvent, ReactNode } from 'react';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

function trackMouse(e: MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
}

/** Tarjeta con un resplandor que sigue al ratón, sin volver a renderizar React. */
export default function GlowCard({ children, className = '', glowColor = '148,163,184' }: GlowCardProps) {
  return (
    <div
      onMouseMove={trackMouse}
      className={`glow-card relative overflow-hidden ${className}`}
      style={{ '--glow': glowColor } as CSSProperties}
    >
      <div className="relative h-full">{children}</div>
    </div>
  );
}
