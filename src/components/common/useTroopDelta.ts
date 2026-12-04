// ─── useTroopDelta ────────────────────────────────────────────────────────────
// «+3» / «−2» accanto al numero di truppe quando cambia: rinforzi, spostamenti
// e perdite si leggono sulla mappa, anche nel turno della CPU. I cambi
// ravvicinati si sommano (rinforzi piazzati uno alla volta: +1, +2, +3).
// Un cambio di proprietario (conquista) non è una variazione: si riparte da zero.

import { useEffect, useState } from 'react';

/** Quanto resta a schermo l'ultima variazione (ms); deve combaciare con l'animazione CSS. */
export const TROOP_DELTA_MS = 1600;

export interface TroopDelta {
  readonly amount: number;
  /** Cambia a ogni variazione: chiave per far ripartire l'animazione. */
  readonly key: number;
}

export function useTroopDelta(troops: number, owner: string | null): TroopDelta | null {
  const [prev, setPrev] = useState({ troops, owner });
  const [delta, setDelta] = useState<TroopDelta | null>(null);

  if (prev.troops !== troops || prev.owner !== owner) {
    setPrev({ troops, owner });
    if (prev.owner !== owner) setDelta(null);
    else {
      const amount = (delta?.amount ?? 0) + troops - prev.troops;
      setDelta(amount === 0 ? null : { amount, key: (delta?.key ?? 0) + 1 });
    }
  }

  useEffect(() => {
    if (!delta) return;
    const t = setTimeout(() => setDelta(null), TROOP_DELTA_MS);
    return () => clearTimeout(t);
  }, [delta]);

  return delta;
}

export function formatDelta(amount: number): string {
  return amount > 0 ? `+${amount}` : `−${-amount}`;
}
