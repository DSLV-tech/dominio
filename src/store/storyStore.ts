// ─── Story Store (Zustand) ────────────────────────────────────────────────────
// Stato narrativo separato dal gioco: articoli della Gazzetta, interludio
// d'atto aperto, avanzamento del prologo. Separato da gameStore perché la
// storia non deve mai influenzare le regole, solo la presentazione.
//
// Scelta: Zustand (già nel progetto) invece di Context → i componenti si
// abbonano solo alla fetta che leggono (es. il badge "non letti").

import { create } from 'zustand';
import type { Dispatch, StoryAct } from '../types';

const MAX_DISPATCHES = 60;

/** Parte della storia che si salva con la partita. */
export interface StorySnapshot {
  readonly gameId: string;
  readonly dispatches: readonly Dispatch[];
  readonly seen: readonly string[];
  readonly nextSerial: number;
}

interface StoryStore {
  /** Schermata del titolo superata in questa sessione. */
  titleDone: boolean;
  leaveTitle: () => void;

  /** Prologo visto in questa sessione: si passa direttamente alla lobby. */
  prologueDone: boolean;
  finishPrologue: () => void;
  replayPrologue: () => void;

  /** Partita a cui appartiene la Gazzetta (riconosce una partita ripresa). */
  gameId: string | null;
  /** Memoria anti-ripetizione del motore narrativo (filterNewsworthy). */
  seen: readonly string[];
  /** Prossimo numero d'articolo: non riparte da 0 dopo una ricarica (id unici). */
  nextSerial: number;
  beginGame: (gameId: string) => void;
  remember: (seen: readonly string[]) => void;
  /** Ripristina la Gazzetta di una partita salvata (vedi store/savedGame). */
  restore: (snapshot: StorySnapshot) => void;

  /** Articoli, dal più recente. */
  dispatches: readonly Dispatch[];
  unread: number;
  publish: (items: readonly Dispatch[]) => void;
  markRead: () => void;

  /** Atto mostrato a tutto schermo. Mentre è aperto la CPU aspetta. */
  interlude: StoryAct | null;
  openInterlude: (act: StoryAct) => void;
  closeInterlude: () => void;

  reset: () => void;
}

export const useStoryStore = create<StoryStore>((set) => ({
  titleDone: false,
  leaveTitle: () => set({ titleDone: true }),

  prologueDone: false,
  finishPrologue: () => set({ prologueDone: true }),
  replayPrologue: () => set({ prologueDone: false }),

  gameId: null,
  seen: [],
  nextSerial: 0,
  beginGame: (gameId) => set({ gameId, seen: [], dispatches: [], unread: 0, interlude: null }),
  remember: (seen) => set({ seen }),
  restore: ({ gameId, dispatches, seen, nextSerial }) => set(s => ({
    gameId, dispatches, seen, nextSerial: Math.max(s.nextSerial, nextSerial), unread: 0, interlude: null,
  })),

  dispatches: [],
  unread: 0,
  publish: (items) => {
    if (items.length === 0) return;
    set(s => ({
      // dentro un lotto l'ordine è già narrativo (es. apertura prima dell'atto)
      dispatches: [...items, ...s.dispatches].slice(0, MAX_DISPATCHES),
      unread: s.unread + items.length,
      nextSerial: s.nextSerial + items.length,
    }));
  },
  markRead: () => set({ unread: 0 }),

  interlude: null,
  openInterlude: (act) => set({ interlude: act }),
  closeInterlude: () => set({ interlude: null }),

  reset: () => set({ gameId: null, seen: [], dispatches: [], unread: 0, interlude: null }),
}));
