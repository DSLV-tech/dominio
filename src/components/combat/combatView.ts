// ─── combatView ───────────────────────────────────────────────────────────────
// Traduce l'attacco risolto (PendingAttack) nella vista da mettere in scena.
// Pura: stessa entrata → stessa uscita, nessun accesso agli store.

import { AI_COMBAT_SPEED, REDUCED_MOTION_SPEED } from '../../data/combatTimeline';
import type { CombatView, DieVerdict, FactionId, GameState, PendingAttack } from '../../types';

export function diceVerdicts(mine: readonly number[], theirs: readonly number[], isDefender: boolean): DieVerdict[] {
  const pairs = Math.min(mine.length, theirs.length);
  return mine.map((d, i) => {
    if (i >= pairs) return null;
    const other = theirs[i] ?? 0;
    return isDefender ? d >= other : d > other; // la difesa vince i pareggi
  });
}

/** `cpuSpeedFactor`: accelera gli scontri della CPU con la velocità scelta (1 = normale). */
export function buildCombatView(game: GameState, attack: PendingAttack, reducedMotion: boolean, cpuSpeedFactor = 1): CombatView {
  const attacker = game.players[game.currentPlayerIndex];
  // A conquista avvenuta il territorio è già passato all'attaccante: il
  // difensore originale è annotato nell'attacco stesso.
  const defenderId = attack.defenderId !== undefined ? attack.defenderId : game.territories[attack.toId].ownerId;
  const defender = defenderId ? game.players.find(p => p.id === defenderId) ?? null : null;

  const { attacker: aDice, defender: dDice } = attack.rolls;
  const aVerdicts = diceVerdicts(aDice, dDice, false);
  const dVerdicts = diceVerdicts(dDice, aDice, true);
  const speed = reducedMotion ? REDUCED_MOTION_SPEED : attacker?.isAI ? AI_COMBAT_SPEED * cpuSpeedFactor : 1;

  return {
    attacker: {
      side: 'attacker',
      faction: attacker?.factionId ?? null,
      name: attacker?.name ?? 'Attaccante',
      dice: aDice,
      verdicts: aVerdicts,
      figures: aDice.length,
      fallen: aVerdicts.map(v => v === false),
      losses: attack.attackerLosses,
    },
    defender: {
      side: 'defender',
      faction: defender?.factionId ?? null,
      name: defender?.name ?? 'Neutrali',
      dice: dDice,
      verdicts: dVerdicts,
      figures: dDice.length,
      // a territorio conquistato cade tutta la guarnigione
      fallen: dVerdicts.map(v => attack.conquered || v === false),
      losses: attack.defenderLosses,
    },
    conquered: attack.conquered,
    speed,
  };
}

export function factionLabel(f: FactionId | null): string {
  return f ?? 'NEUTRO';
}

/**
 * Territori com'erano prima dell'attacco, ricavati dall'esito: lo stato di
 * gioco cambia appena i dadi sono decisi, ma la mappa deve mostrarlo solo
 * quando lo scontro arriva all'esito. A conquista avvenuta i difensori sono
 * caduti tutti (`defenderLosses`) e le truppe entrate (CPU comprese le extra)
 * vengono tutte dalla fonte.
 */
export function territoriesBeforeAttack(territories: GameState['territories'], attack: PendingAttack): GameState['territories'] {
  const from = territories[attack.fromId];
  const to = territories[attack.toId];
  return {
    ...territories,
    [attack.fromId]: {
      ...from,
      troops: from.troops + attack.attackerLosses + (attack.conquered ? to.troops : 0),
    },
    [attack.toId]: attack.conquered
      ? { ...to, ownerId: attack.defenderId ?? null, troops: attack.defenderLosses }
      : { ...to, troops: to.troops + attack.defenderLosses },
  };
}
