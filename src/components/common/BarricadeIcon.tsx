// ─── BarricadeIcon ────────────────────────────────────────────────────────────
// Transenna a strisce: segna i territori con una Barricata dell'Ordine Civico.
// `BarricadeGlyph` va dentro un <svg> (mappa 2D); `BarricadeIcon` è l'icona
// HTML autonoma (gettone della mappa 3D). Coordinate centrate su 0,0, ±6.

import { memo } from 'react';

export const BarricadeGlyph = memo(function BarricadeGlyph() {
  return (
    <g className="barricade-glyph">
      <path className="barricade-glyph__legs" d="M -4 1 V 5 M 4 1 V 5 M -5.5 5 H -2.5 M 2.5 5 H 5.5" />
      <rect className="barricade-glyph__bar" x={-6} y={-3.5} width={12} height={4.5} rx={1} />
      <path className="barricade-glyph__stripes" d="M -3.5 -3.5 L -5.5 1 M 0 -3.5 L -2 1 M 3.5 -3.5 L 1.5 1 M 6 -2.5 L 5 1" />
    </g>
  );
});

export const BarricadeIcon = memo(function BarricadeIcon({ className }: { readonly className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="-8 -8 16 16" width="100%" height="100%">
        <BarricadeGlyph />
      </svg>
    </span>
  );
});
