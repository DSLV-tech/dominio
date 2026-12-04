// ─── Reinforcement Engine ─────────────────────────────────────────────────────

import type { GameState, PlayerId, TerritoryId, ZoneId } from '../types';
import { BALANCE, FACTION_DEFINITIONS, ZONE_DEFINITIONS } from '../data';

// ─── Base troops ──────────────────────────────────────────────────────────────

export function baseReinforcements(territoriesControlled: number): number {
  return Math.max(BALANCE.minReinforcements, Math.floor(territoriesControlled / BALANCE.territoriesPerReinforcement));
}

// ─── Controlled zones ─────────────────────────────────────────────────────────

/** Zone interamente in mano a un solo giocatore (fonte unica per UI e narrativa). */
export function controlledZones(
  state: Pick<GameState, 'territories'>,
): ReadonlyMap<ZoneId, PlayerId> {
  const result = new Map<ZoneId, PlayerId>();
  for (const zone of Object.values(ZONE_DEFINITIONS)) {
    const first = state.territories[zone.territories[0] as TerritoryId].ownerId;
    if (first && zone.territories.every(t => state.territories[t as TerritoryId].ownerId === first)) {
      result.set(zone.id, first);
    }
  }
  return result;
}

// ─── Zone bonus ───────────────────────────────────────────────────────────────

export function zoneBonus(
  playerId: PlayerId,
  state: GameState,
  suppressPV = false, // used during BLACKOUT effect
): number {
  let bonus = 0;

  for (const zone of Object.values(ZONE_DEFINITIONS)) {
    if (suppressPV && zone.eventCardBonus) continue; // PV check: PV is the zone with eventCardBonus
    if (zone.troopBonus === 0) continue;

    const fullyOwned = zone.territories.every(
      tid => state.territories[tid as TerritoryId].ownerId === playerId
    );
    if (fullyOwned) {
      bonus += zone.troopBonus;
    }
  }

  return bonus;
}

// ─── Faction-specific bonus ───────────────────────────────────────────────────

export function factionBonus(
  playerId: PlayerId,
  state: GameState,
): number {
  const player = state.players.find(p => p.id === playerId);
  if (!player) return 0;

  let bonus = 0;
  // Territori tenuti nel quartiere di partenza della fazione
  const home = ZONE_DEFINITIONS[FACTION_DEFINITIONS[player.factionId].startingZone];
  const homeHeld = home.territories.filter(
    tid => state.territories[tid as TerritoryId].ownerId === playerId
  ).length;

  // Valori in data/balance.ts. Il Porto è un angolo con tre ingressi e la
  // Mano Nera vince il 28% anche senza abilità; Centro e Colline sono esposti.

  if (player.factionId === 'BIANCHI' || player.factionId === 'ORDINE') {
    // Roccaforte: +1 finché tengono un territorio del quartiere d'origine (BALANCE)
    if (homeHeld >= BALANCE.strongholdMinTerritories) bonus += BALANCE.stronghold;
  }

  if (player.factionId === 'ORDINE') {
    // Presidio: ogni barricata in piedi tiene il quartiere e porta 1 rinforzo
    bonus += Object.keys(player.barricades).length * BALANCE.barricadeReinforcement;
  }

  return bonus;
}

/**
 * Mano Nera, Racket: il pizzo sugli scambi. A ogni set di carte incassato
 * prende truppe in più, se tiene tutto il Porto Vecchio.
 * Pesa poco nelle prime notti (niente carte) e cresce a metà partita: il
 * vantaggio della Mano Nera è già la posizione d'angolo del Porto.
 */
export function setCashBonus(playerId: PlayerId, state: GameState): number {
  const player = state.players.find(p => p.id === playerId);
  if (player?.factionId !== 'MANO_NERA') return 0;
  const home = ZONE_DEFINITIONS[FACTION_DEFINITIONS[player.factionId].startingZone];
  const holdsPort = home.territories.every(tid => state.territories[tid as TerritoryId].ownerId === playerId);
  return holdsPort ? BALANCE.racket : 0;
}

// ─── Sciopero penalty ─────────────────────────────────────────────────────────

export function scioperoPenalty(state: GameState, turn: number): boolean {
  return state.activeEffects.some(
    e => e.type === 'SCIOPERO' && (e as { untilTurn: number }).untilTurn >= turn
  );
}

// ─── Total reinforcements for a player ───────────────────────────────────────

export function calculateReinforcements(
  playerId: PlayerId,
  state: GameState,
): number {
  const owned = Object.values(state.territories).filter(
    t => t.ownerId === playerId
  ).length;

  const blackoutActive = state.activeEffects.some(
    e => e.type === 'NO_ZONE_BONUS_EXCEPT_PV' &&
      (e as { untilTurn: number }).untilTurn >= state.round
  );

  const base    = baseReinforcements(owned);
  const zone    = zoneBonus(playerId, state, blackoutActive);
  const faction = factionBonus(playerId, state);
  const scio    = scioperoPenalty(state, state.round) ? -1 : 0;

  return Math.max(1, base + zone + faction + scio);
}
