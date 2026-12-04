// ─── Chi agisce da questo dispositivo ─────────────────────────────────────────
// Offline (stesso telefono) questo dispositivo fa tutto: gli umani con le mani,
// le CPU con useAIPlayer. Online ogni posto ha un "padrone": l'amico seduto lì,
// e per le CPU chi ha creato la stanza, finché non smette di rispondere: allora
// le prende il primo membro presente (shouldClaimCpu). Un umano assente da più
// di AWAY_MS gioca col pilota automatico (la CPU, da chi muove le CPU) finché
// non torna: la partita non si ferma mai al turno di chi è uscito.
// Funzioni pure: gli hook che le
// collegano agli store sono in useControl.ts. L'interfaccia usa useLocalTurn()
// al posto di `!player.isAI` per decidere se mostrare i comandi.

import { FACTION_LORE } from '../data';
import type { GameState, Player, PlayerId } from '../types';
import type { RoomDoc } from './types';

export interface OnlineSeat {
  readonly room: RoomDoc;
  readonly uid: string;
}

// ─── Presenza ─────────────────────────────────────────────────────────────────

/** Ogni quanto un dispositivo nella stanza manda il suo battito. */
export const HEARTBEAT_MS = 15_000;
/**
 * Chi resta indietro di più rispetto al battito più recente è considerato
 * uscito. Largo apposta: una scheda in background riceve i timer al più una
 * volta al minuto e non deve perdere le CPU per questo.
 */
export const STALE_MS = 75_000;
/** Dopo quanto il turno di un umano assente lo gioca la CPU (più largo: telefono bloccato un attimo). */
export const AWAY_MS = 120_000;

/**
 * Membri presenti. Si confronta ogni battito con il più recente della stanza,
 * non con l'orologio di questo dispositivo: tutti arrivano alla stessa risposta
 * dallo stesso documento. Senza battiti (stanza vecchia) sono tutti presenti.
 */
export function presentMembers(room: RoomDoc, staleMs = STALE_MS): ReadonlySet<string> {
  const times = Object.values(room.seen);
  if (times.length === 0) return new Set(room.members);
  const latest = Math.max(...times);
  return new Set(room.members.filter(uid => (room.seen[uid] ?? -Infinity) >= latest - staleMs));
}

/** Chi muove le CPU: scritto nella stanza, all'inizio chi l'ha creata. */
export function cpuDriverUid(room: RoomDoc): string {
  return room.cpuDriver ?? room.hostUid;
}

/**
 * Questo dispositivo deve prendere le CPU? Sì se chi le muove ha smesso di
 * battere e noi siamo il primo presente in ordine di posto (chi ha creato la
 * stanza, poi gli amici). Il passaggio si scrive nella stanza e non torna
 * indietro da solo: niente CPU che rimbalzano a metà turno.
 */
export function shouldClaimCpu(room: RoomDoc, uid: string): boolean {
  if (room.status !== 'playing') return false;   // anche senza CPU: c'è il pilota automatico
  const present = presentMembers(room);
  if (present.has(cpuDriverUid(room))) return false;
  const order = [room.hostUid, ...room.seats.flatMap(s => (s.kind === 'friend' && s.uid ? [s.uid] : []))];
  return order.find(u => present.has(u)) === uid;
}

/** Posti umani il cui dispositivo non risponde da più di AWAY_MS: li gioca la CPU. */
export function absentSeats(room: RoomDoc): ReadonlySet<number> {
  const present = presentMembers(room, AWAY_MS);
  const out = new Set<number>();
  room.seats.forEach((s, i) => { if (s.kind !== 'cpu' && s.uid && !present.has(s.uid)) out.add(i); });
  return out;
}

/** uid del dispositivo che fa agire il giocatore all'indice dato (null = posto vuoto). */
export function controllerUid(room: RoomDoc, index: number): string | null {
  const seat = room.seats[index];
  if (!seat) return null;
  return seat.kind === 'cpu' || absentSeats(room).has(index) ? cpuDriverUid(room) : seat.uid;
}

/** Questo dispositivo fa agire il giocatore `index` (a mano o come CPU)? */
export function drivesIndex(online: OnlineSeat | null, index: number): boolean {
  return online ? controllerUid(online.room, index) === online.uid : true;
}

/** Tocca a un umano che gioca da questo dispositivo: si mostrano i comandi. */
export function isLocalTurn(game: GameState, online: OnlineSeat | null): boolean {
  const current = game.players[game.currentPlayerIndex];
  if (!current || current.isAI) return false;
  if (online && absentSeats(online.room).has(game.currentPlayerIndex)) return false;   // pilota automatico
  return drivesIndex(online, game.currentPlayerIndex);
}

/** Il giocatore di turno lo muove la CPU da questo dispositivo (CPU vera o umano assente)? */
export function autopilotHere(game: GameState, online: OnlineSeat | null): boolean {
  const current = game.players[game.currentPlayerIndex];
  if (!current || !runsAI(online)) return false;
  return current.isAI || (online !== null && absentSeats(online.room).has(game.currentPlayerIndex));
}

/** Le CPU girano solo su un dispositivo: offline qui, online su quello di cpuDriverUid. */
export function runsAI(online: OnlineSeat | null): boolean {
  return online ? online.uid === cpuDriverUid(online.room) : true;
}

/** Di chi è la mano di carte da mostrare: online la propria, offline di chi è di turno. */
export function viewerId(game: GameState, online: OnlineSeat | null): PlayerId | null {
  if (!online) return game.players[game.currentPlayerIndex]?.id ?? null;
  const seat = online.room.seats.findIndex(s => s.uid === online.uid);
  return seat >= 0 ? game.players[seat]?.id ?? null : null;
}

/** Testo d'attesa quando non tocca a questo dispositivo. */
export function waitingLabel(player: Player): string {
  return player.isAI ? `${FACTION_LORE[player.factionId].leader} sta muovendo` : `${player.name} sta giocando`;
}
