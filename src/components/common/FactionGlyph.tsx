// ─── FactionGlyph ─────────────────────────────────────────────────────────────
// Simbolo della fazione ridotto all'osso (palazzo, mano, fulmine, stella), da
// usare dentro un <svg> dove lo stemma illustrato sarebbe troppo piccolo: si
// riconosce dalla forma anche senza distinguere i colori. Disegnato in un
// riquadro 16×16 centrato sull'origine; il colore lo dà `fill` (currentColor).

import { memo } from 'react';
import type { FactionId } from '../../types';

const GLYPHS: Record<FactionId, string> = {
  // palazzo a colonne: frontone, tre colonne, gradino
  BIANCHI: 'M0 -7 L7 -3 H-7 Z M-6 -2 H-3.6 V4 H-6 Z M-1.2 -2 H1.2 V4 H-1.2 Z M3.6 -2 H6 V4 H3.6 Z M-7 5 H7 V7 H-7 Z',
  // mano aperta: quattro dita, pollice, palmo
  MANO_NERA: 'M-4.5 -5 a1.2 1.2 0 0 1 2.4 0 V-1 H-1.4 V-6.5 a1.2 1.2 0 0 1 2.4 0 V-1 H1.4 V-6 a1.2 1.2 0 0 1 2.4 0 V-1 H4 V-4 a1.2 1.2 0 0 1 2.4 0 V2.5 Q6.4 7 1.5 7 H-1 Q-3.5 7 -4.7 5 L-7.3 0.6 a1.2 1.2 0 0 1 2 -1.3 L-4.5 0.8 Z',
  // fulmine
  STRADA: 'M1.5 -7.5 L-5 1 H-0.5 L-2 7.5 L5 -1.5 H0.6 Z',
  // stella a cinque punte
  ORDINE: 'M0 -7.5 L2.2 -2.4 L7.4 -2.3 L3.4 1.1 L4.7 6.3 L0 3.4 L-4.7 6.3 L-3.4 1.1 L-7.4 -2.3 L-2.2 -2.4 Z',
};

interface FactionGlyphProps {
  readonly faction: FactionId;
  /** Lato in unità dell'SVG che lo contiene (16 = grandezza naturale). */
  readonly size?: number;
  readonly className?: string;
}

export const FactionGlyph = memo(function FactionGlyph({ faction, size = 16, className }: FactionGlyphProps) {
  return <path className={className} d={GLYPHS[faction]} transform={`scale(${size / 16})`} />;
});
