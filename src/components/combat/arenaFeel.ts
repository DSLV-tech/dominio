// ─── arenaFeel ────────────────────────────────────────────────────────────────
// «Peso» dell'impatto nell'arena: scossa della camera a trauma e hit-stop.
// Funzioni pure, nessun legame con three.js: le usano ClockDriver (che aggiunge
// trauma e congela l'orologio all'impatto) e CombatCamera (che lo trasforma in
// spostamento). Toccano solo camera e orologio, mai l'esito o le regole.
//
// Trauma 0…1: ogni colpo lo somma, cala col tempo VERO (anche durante
// l'hit-stop, così la camera non resta ferma fuori asse) e la scossa vale
// trauma², quindi gli scontri leggeri appena vibrano e le conquiste picchiano.

import type { CombatView } from '../../types';

/** Trauma perso per secondo reale. */
export const TRAUMA_DECAY = 1.6;
/** Spostamento massimo della camera (unità di scena) e rollio massimo (rad). */
export const SHAKE_MAX = { x: 0.16, y: 0.1, roll: 0.03 } as const;
/** Velocità dell'orologio durante l'hit-stop (frazione della normale). */
export const HIT_STOP_SLOW = 0.05;

export interface ImpactFeel {
  readonly trauma: number;
  /** Durata dell'hit-stop in secondi reali. */
  readonly stopSeconds: number;
}

/**
 * Livello dell'impatto: medio per uno scontro con poche cadute, forte per
 * molte cadute, massimo per la conquista. Con «riduci movimento» niente.
 */
export function impactFeel(view: CombatView, still: boolean): ImpactFeel {
  if (still) return { trauma: 0, stopSeconds: 0 };
  if (view.conquered) return { trauma: 0.9, stopSeconds: 0.13 };
  const fallers = view.attacker.fallen.filter(Boolean).length + view.defender.fallen.filter(Boolean).length;
  return {
    trauma: Math.min(0.7, 0.35 + 0.1 * fallers),
    stopSeconds: Math.min(0.1, 0.04 + 0.02 * fallers),
  };
}

/**
 * Quanto abbassare la musica all'impatto e per quanto (s). Non è movimento:
 * vale anche con «riduci movimento» e con la scossa a 0.
 */
export function impactDuck(view: CombatView): { readonly amount: number; readonly seconds: number } {
  const feel = impactFeel(view, false);
  return { amount: 0.35 + 0.4 * feel.trauma, seconds: 0.15 + feel.stopSeconds };
}

export function addTrauma(trauma: number, amount: number): number {
  return Math.min(1, Math.max(0, trauma + amount));
}

export function decayTrauma(trauma: number, realDt: number): number {
  return Math.max(0, trauma - TRAUMA_DECAY * realDt);
}

export interface Shake {
  readonly x: number;
  readonly y: number;
  readonly roll: number;
}

const REST: Shake = { x: 0, y: 0, roll: 0 };

/**
 * Seni sommati a frequenze non legate: scossa morbida, mai ronzio casuale.
 * `strength` è la preferenza del giocatore (0…1, impostazione «Scossa»).
 */
export function shakeAt(trauma: number, t: number, strength = 1): Shake {
  const k = trauma * trauma * Math.min(1, Math.max(0, strength));
  if (k <= 0) return REST;
  return {
    x: SHAKE_MAX.x * k * (0.6 * Math.sin(t * 51) + 0.4 * Math.sin(t * 89)),
    y: SHAKE_MAX.y * k * (0.6 * Math.sin(t * 69) + 0.4 * Math.sin(t * 37)),
    roll: SHAKE_MAX.roll * k * Math.sin(t * 33),
  };
}
