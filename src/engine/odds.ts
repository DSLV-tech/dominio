// ─── Odds ─────────────────────────────────────────────────────────────────────
// Probabilità esatte di un ordine d'attacco, con le stesse regole di
// combat.ts (dadi massimi, bonus di difesa di Strada e Barricata, pareggi alla
// difesa, arresto del blitz). Niente simulazione: la distribuzione di un
// lancio si ottiene enumerando tutte le facce (al più 6^6 casi, in cache) e il
// blitz con una ricorsione con memoria sugli stati (truppe attacco, truppe
// difesa), che scendono sempre. Unica approssimazione: si ignora il tetto di
// sicurezza di MAX_BLITZ_ROUNDS lanci (irrilevante con le truppe di gioco).
// Verificata contro una simulazione Monte Carlo in scripts/combat-check.ts.

import type { AttackOrder } from '../types';
import { clampAttackDice, defenseBonus, type AttackOrderContext } from './combat';

export interface AttackOdds {
  /** Probabilità di conquistare il territorio con questo ordine. */
  readonly conquer: number;
  /** Truppe perse in media dall'attaccante. */
  readonly attackerLosses: number;
  /** Truppe perse in media dal difensore. */
  readonly defenderLosses: number;
}

/** Esito di un lancio: perdite (attacco, difesa) → probabilità. */
type RollOutcomes = ReadonlyArray<readonly [attackerLosses: number, defenderLosses: number, p: number]>;

const rollCache = new Map<string, RollOutcomes>();

/** Tutte le facce possibili di `n` dadi, ordinate dalla più alta. */
function faces(n: number): number[][] {
  let acc: number[][] = [[]];
  for (let i = 0; i < n; i++) {
    const next: number[][] = [];
    for (const f of acc) for (let d = 1; d <= 6; d++) next.push([...f, d]);
    acc = next;
  }
  return acc.map(f => f.sort((a, b) => b - a));
}

export function rollOutcomes(attackDice: number, defendDice: number, bonus: number): RollOutcomes {
  const key = `${attackDice}-${defendDice}-${bonus}`;
  const cached = rollCache.get(key);
  if (cached) return cached;
  const counts = new Map<string, number>();
  const att = faces(attackDice);
  const def = faces(defendDice).map(f => f.map(d => Math.min(6, d + bonus)).sort((a, b) => b - a));
  const comparisons = Math.min(attackDice, defendDice);
  for (const a of att) {
    for (const d of def) {
      let la = 0;
      for (let i = 0; i < comparisons; i++) if (a[i]! <= d[i]!) la++;   // pareggio alla difesa
      const k = `${la}-${comparisons - la}`;
      counts.set(k, (counts.get(k) ?? 0) + 1);
    }
  }
  const total = att.length * def.length;
  const out = [...counts].map(([k, c]) => {
    const [la, ld] = k.split('-').map(Number) as [number, number];
    return [la, ld, c / total] as const;
  });
  rollCache.set(key, out);
  return out;
}

export interface OddsContext extends AttackOrderContext {
  /** Rappresaglia: un solo lancio, senza perdite per l'attaccante. */
  readonly lossless?: boolean;
}

/** Probabilità di un ordine d'attacco con le truppe e i modificatori attuali. */
export function attackOdds(order: AttackOrder, ctx: OddsContext): AttackOdds {
  const bonus = defenseBonus(ctx.defenderFaction, order.toId, ctx.barricade);
  const diceFor = (f: number) => clampAttackDice(order.dice, f, ctx.attackerFaction, order.fromId, order.toId);
  const defendFor = (t: number) => Math.max(1, Math.min(2, t));

  if (order.mode === 'single' || ctx.lossless) {
    const dice = diceFor(ctx.fromTroops);
    if (dice < 1) return { conquer: 0, attackerLosses: 0, defenderLosses: 0 };
    let conquer = 0, ea = 0, ed = 0;
    for (const [la, ld, p] of rollOutcomes(dice, defendFor(ctx.toTroops), bonus)) {
      if (ld >= ctx.toTroops) conquer += p;
      ea += p * (ctx.lossless ? 0 : la);
      ed += p * ld;
    }
    return { conquer, attackerLosses: ea, defenderLosses: ed };
  }

  // Blitz: si ripete finché conquista o la fonte scende a stopAt (come resolveAttackOrder)
  const stopAt = Math.max(2, Math.floor(order.stopAt));
  const memo = new Map<number, AttackOdds>();
  const value = (f: number, t: number): AttackOdds => {
    const key = f * 1000 + t;
    const hit = memo.get(key);
    if (hit) return hit;
    const dice = diceFor(f);
    let conquer = 0, ea = 0, ed = 0;
    if (dice >= 1) {
      for (const [la, ld, p] of rollOutcomes(dice, defendFor(t), bonus)) {
        const f2 = f - la, t2 = t - ld;
        ea += p * la;
        ed += p * ld;
        if (t2 <= 0) { conquer += p; continue; }
        if (f2 <= stopAt) continue;
        const next = value(f2, t2);
        conquer += p * next.conquer;
        ea += p * next.attackerLosses;
        ed += p * next.defenderLosses;
      }
    }
    const result = { conquer, attackerLosses: ea, defenderLosses: ed };
    memo.set(key, result);
    return result;
  };
  return value(ctx.fromTroops, ctx.toTroops);
}
