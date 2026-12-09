// ─── CasualtyPop ──────────────────────────────────────────────────────────────
// «−2» sopra il punto d'impatto di ogni schieramento che perde figure: compare
// all'urto con un piccolo rimbalzo, sale un poco e sfuma quando arriva l'esito.
// Nessuno stato React: useFrame scrive lo stile dell'elemento dentro <Html>
// leggendo l'orologio dello scontro (quindi rispetta anche l'hit-stop).

import { memo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { COMBAT_MS } from '../../data/combatTimeline';
import type { CombatSide } from '../../types';
import { sideSign, type CombatClockRef } from './arenaLayout';

const POP_MS = 240;
const FADE_FROM = COMBAT_MS.result - COMBAT_MS.impact;
const FADE_MS = 350;

/** easeOutBack: supera 1 e torna, il «pop». */
function backOut(t: number): number {
  const c = 1.70158;
  const u = t - 1;
  return 1 + (c + 1) * u * u * u + c * u * u;
}

interface CasualtyPopProps {
  readonly side: CombatSide;
  readonly losses: number;
  readonly clockRef: CombatClockRef;
  readonly still: boolean;
}

export const CasualtyPop = memo(function CasualtyPop({ side, losses, clockRef, still }: CasualtyPopProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    const age = clockRef.current.ms - COMBAT_MS.impact;
    if (age < 0) { el.style.opacity = '0'; return; }
    const fade = Math.min(1, Math.max(0, (age - FADE_FROM) / FADE_MS));
    el.style.opacity = String(1 - fade);
    if (still) { el.style.transform = 'none'; return; }
    const scale = 0.4 + 0.6 * backOut(Math.min(1, age / POP_MS));
    const rise = -18 * Math.min(1, age / (FADE_FROM + FADE_MS));
    el.style.transform = `translateY(${rise.toFixed(1)}px) scale(${scale.toFixed(3)})`;
  });

  return (
    <Html position={[sideSign(side) * 0.75, 1.15, 0]} center zIndexRange={[5, 0]} pointerEvents="none">
      <span ref={ref} className="arena-pop" style={{ opacity: 0 }} aria-hidden="true">−{losses}</span>
    </Html>
  );
});
