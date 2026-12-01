// ─── savedGame ────────────────────────────────────────────────────────────────
// Partita locale salvata in localStorage ('dominio.partita'): stato di gioco,
// budget dei rinforzi e Gazzetta. La scrive hooks/useAutosave; la schermata del
// titolo la offre con «Continua». Le partite online non passano di qui: hanno
// già il loro rientro (online/onlineStore, 'dominio.online').
//
// VERSION va alzata quando GameState cambia forma in modo incompatibile: i
// salvataggi vecchi vengono scartati invece di rompere la partita.

import type { GameState } from '../types';
import { useGameStore } from './gameStore';
import { useStoryStore, type StorySnapshot } from './storyStore';

const STORAGE_KEY = 'dominio.partita';
const VERSION = 1;

export interface SavedGame {
  readonly v: number;
  readonly savedAt: number;
  readonly game: GameState;
  readonly reinforcementBudget: number;
  readonly story: StorySnapshot;
}

function isSavedGame(x: unknown): x is SavedGame {
  if (!x || typeof x !== 'object') return false;
  const s = x as Partial<SavedGame>;
  const g = s.game as Partial<GameState> | undefined;
  return s.v === VERSION
    && typeof s.reinforcementBudget === 'number'
    && !!g && typeof g.id === 'string' && typeof g.round === 'number'
    && Array.isArray(g.players) && g.players.length > 0
    && !!g.territories && typeof g.territories === 'object'
    && !g.winner
    && !!s.story && Array.isArray(s.story.dispatches) && Array.isArray(s.story.seen);
}

/** Il salvataggio valido, se c'è; uno illeggibile o di un'altra versione viene scartato. */
export function loadSavedGame(): SavedGame | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (isSavedGame(parsed)) return parsed;
    localStorage.removeItem(STORAGE_KEY);
  } catch { /* storage non disponibile o JSON rotto */ }
  return null;
}

export function writeSavedGame(game: GameState, reinforcementBudget: number): void {
  const s = useStoryStore.getState();
  const saved: SavedGame = {
    v: VERSION,
    savedAt: Date.now(),
    game,
    reinforcementBudget,
    story: { gameId: game.id, dispatches: s.dispatches, seen: s.seen, nextSerial: s.nextSerial },
  };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch { /* storage pieno o negato */ }
}

export function clearSavedGame(): void {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* niente da fare */ }
}

/** Riprende la partita salvata. Prima la Gazzetta, poi il gioco: il narratore
 *  (useStoryDirector) riconosce così la partita ripresa e non la riracconta. */
export function continueSavedGame(saved: SavedGame): void {
  const story = useStoryStore.getState();
  story.restore(saved.story);
  story.finishPrologue();
  story.leaveTitle();
  useGameStore.setState({ game: saved.game, reinforcementBudget: saved.reinforcementBudget });
}
