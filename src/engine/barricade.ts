// ─── Barricata (abilità dell'Ordine Civico) ──────────────────────────────────
// Una volta per turno l'Ordine converte 1 truppa in una Barricata su un suo
// territorio: chi lo difende ha +1 ai dadi (combat.ts → resolveCombatRoll) e
// ogni barricata in piedi porta 1 rinforzo (reinforcements.ts → factionBonus).
// Massimo una Barricata per quartiere; sparisce quando il territorio cade.

import type { GameState, PlayerId, TerritoryId } from '../types';
import { BALANCE, TERRITORY_DEFINITIONS } from '../data';

/** Truppe spese per una barricata (data/balance.ts); getter perché le prove la possono cambiare. */
export const barricadeCost = (): number => BALANCE.barricadeCost;

/** Motivo per cui non si può costruire, oppure null se si può. */
export function barricadeBlocker(state: GameState, playerId: PlayerId, tid: TerritoryId): string | null {
  const player = state.players.find(p => p.id === playerId);
  if (!player || player.factionId !== 'ORDINE') return 'Solo l\'Ordine Civico alza barricate.';
  if (state.phase !== 'MOVEMENT') return 'Le barricate si alzano nella fase di spostamento.';
  if (state.barricadeBuiltThisTurn) return 'Hai già alzato una barricata in questo turno.';
  const territory = state.territories[tid];
  if (territory.ownerId !== playerId) return 'Il territorio non è tuo.';
  if (player.barricades[tid]) return 'C\'è già una barricata.';
  if (territory.troops < barricadeCost() + 1) return `Servono almeno ${barricadeCost() + 1} truppe.`;
  const zone = TERRITORY_DEFINITIONS[tid].zone;
  const zoneTaken = (Object.keys(player.barricades) as TerritoryId[])
    .some(b => TERRITORY_DEFINITIONS[b].zone === zone);
  if (zoneTaken) return 'In questo quartiere hai già una barricata.';
  return null;
}

export function buildBarricade(state: GameState, playerId: PlayerId, tid: TerritoryId): GameState {
  if (barricadeBlocker(state, playerId, tid)) return state;
  const territory = state.territories[tid];
  return {
    ...state,
    barricadeBuiltThisTurn: true,
    territories: { ...state.territories, [tid]: { ...territory, troops: territory.troops - barricadeCost() } },
    players: state.players.map(p =>
      p.id === playerId ? { ...p, barricades: { ...p.barricades, [tid]: 1 } } : p,
    ),
  };
}

/**
 * Dove conviene alzare una barricata, dal posto migliore: territori di fronte
 * dove si può costruire e restano almeno 2 truppe, pesati per le truppe nemiche
 * confinanti, gli snodi e il Palazzo del Potere. La usano la CPU (il primo) e
 * l'interfaccia (i suggerimenti sulla mappa).
 */
export function barricadeSpots(state: GameState, playerId: PlayerId): TerritoryId[] {
  const scored: Array<[TerritoryId, number]> = [];
  for (const tid of Object.keys(state.territories) as TerritoryId[]) {
    if (state.territories[tid].troops < barricadeCost() + 2) continue;
    if (barricadeBlocker(state, playerId, tid)) continue;
    const def = TERRITORY_DEFINITIONS[tid];
    const threat = def.connections
      .filter(nid => state.territories[nid].ownerId !== playerId)
      .reduce((sum, nid) => sum + state.territories[nid].troops, 0);
    if (threat === 0) continue; // lontano dal fronte non difende niente
    scored.push([tid, threat + (def.isBottleneck ? 4 : 0) + (tid === 'CS1' ? 6 : 0)]);
  }
  return scored.sort((a, b) => b[1] - a[1]).map(([tid]) => tid);
}

/** Toglie la barricata di chi perde il territorio (le barricate non passano di mano). */
export function dropBarricade(state: GameState, ownerId: PlayerId | null, tid: TerritoryId): GameState {
  const owner = ownerId ? state.players.find(p => p.id === ownerId) : null;
  if (!owner?.barricades[tid]) return state;
  return {
    ...state,
    players: state.players.map(p => {
      if (p.id !== ownerId) return p;
      const rest = { ...p.barricades };
      delete rest[tid];
      return { ...p, barricades: rest };
    }),
  };
}
