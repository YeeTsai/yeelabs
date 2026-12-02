// Inline SVG so the mark follows the palette CSS variables in globals.css.
// Concept: a hard-edged "Y" with an accent block below it — the epsilon point / terminal cursor.
export default function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="YEE Labs logo" className={className}>
      <path d="M18 14 H40 L60 42 L80 14 H102 L71 58 V84 H49 V58 Z" fill="var(--foreground)" />
      <rect x="49" y="92" width="22" height="22" fill="var(--neon-cyan)" />
    </svg>
  );
}
