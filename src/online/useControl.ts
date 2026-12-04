// ─── Hook di controllo ────────────────────────────────────────────────────────
// Collegano le regole pure di control.ts a gameStore e onlineStore.

import { useMemo } from 'react';
import { useGameStore } from '../store/gameStore';
import type { PlayerId } from '../types';
import { absentSeats, autopilotHere, drivesIndex, isLocalTurn, viewerId, type OnlineSeat } from './control';
import { useOnlineStore } from './onlineStore';

export function useOnlineSeat(): OnlineSeat | null {
  const room = useOnlineStore(s => s.room);
  const uid = useOnlineStore(s => s.uid);
  return useMemo(() => (room && uid ? { room, uid } : null), [room, uid]);
}

export function useLocalTurn(): boolean {
  const online = useOnlineSeat();
  return useGameStore(s => (s.game ? isLocalTurn(s.game, online) : false));
}

/** Il giocatore di turno lo muove la CPU da questo dispositivo (useAIPlayer)? */
export function useAutopilot(): boolean {
  const online = useOnlineSeat();
  return useGameStore(s => (s.game ? autopilotHere(s.game, online) : false));
}

export function useViewerId(): PlayerId | null {
  const online = useOnlineSeat();
  return useGameStore(s => (s.game ? viewerId(s.game, online) : null));
}

const NONE: ReadonlySet<number> = new Set();

/** Online: indici dei giocatori umani il cui dispositivo non risponde. */
export function useAbsentSeats(): ReadonlySet<number> {
  const room = useOnlineStore(s => s.room);
  return useMemo(() => (room ? absentSeats(room) : NONE), [room]);
}

/** Questo dispositivo fa agire il giocatore di turno (a mano o come CPU)? */
export function useDrivesCurrent(): boolean {
  const online = useOnlineSeat();
  return useGameStore(s => (s.game ? drivesIndex(online, s.game.currentPlayerIndex) : false));
}
