// ─── useBoardGame ─────────────────────────────────────────────────────────────
// Lo stato di gioco come va disegnato su mappa e pannelli: durante uno scontro
// i territori restano quelli di prima dell'attacco finché i dadi non arrivano
// all'esito (`uiStore.combatStage === 'result'`), così la conquista non si
// vede sulla mappa prima del lancio.

import { useMemo } from 'react';
import { useGameStore } from '../store/gameStore';
import { useUIStore } from '../store/uiStore';
import { territoriesBeforeAttack } from '../components/combat/combatView';
import type { GameState } from '../types';

export function useBoardGame(): GameState | null {
  const game = useGameStore(s => s.game);
  const revealed = useUIStore(s => s.combatStage === 'result');
  return useMemo(() => {
    const attack = game?.pendingAttack;
    if (!game || !attack || revealed) return game;
    return { ...game, territories: territoriesBeforeAttack(game.territories, attack) };
  }, [game, revealed]);
}
