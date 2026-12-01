// ─── useAutosave ──────────────────────────────────────────────────────────────
// Salva la partita locale a ogni cambio (con un piccolo ritardo che raggruppa
// le mosse) e subito quando la pagina va in background: sui telefoni è lì che
// il sistema chiude la scheda. Cancella il salvataggio quando la partita
// finisce o viene abbandonata. Le partite online non si salvano qui.

import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { useStoryStore } from '../store/storyStore';
import { useOnlineStore } from '../online/onlineStore';
import { clearSavedGame, loadSavedGame, writeSavedGame } from '../store/savedGame';

const DELAY_MS = 400;

export function useAutosave(): void {
  useEffect(() => {
    let timer = 0;

    const isOnline = () => {
      const o = useOnlineStore.getState();
      return o.room !== null || o.resuming;
    };

    const flush = () => {
      window.clearTimeout(timer);
      timer = 0;
      const { game, reinforcementBudget } = useGameStore.getState();
      if (!game || isOnline()) return;
      if (game.winner) { clearSavedGame(); return; }   // partita finita
      writeSavedGame(game, reinforcementBudget);
    };
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(flush, DELAY_MS);
    };

    const offGame = useGameStore.subscribe((state, prev) => {
      if (state.game === prev.game && state.reinforcementBudget === prev.reinforcementBudget) return;
      if (!state.game) {
        // abbandono: via il salvataggio, ma solo se è di quella partita
        // (uscire da una partita online non tocca il salvataggio locale)
        window.clearTimeout(timer);
        timer = 0;
        if (prev.game && loadSavedGame()?.game.id === prev.game.id) clearSavedGame();
        return;
      }
      schedule();
    });
    // la Gazzetta cambia dopo il gioco (articoli, memoria del narratore)
    const offStory = useStoryStore.subscribe((s, p) => {
      if (s.dispatches !== p.dispatches || s.seen !== p.seen) schedule();
    });

    const onHide = () => { if (document.visibilityState === 'hidden' && timer) flush(); };
    const onPageHide = () => { if (timer) flush(); };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', onPageHide);

    return () => {
      offGame();
      offStory();
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', onPageHide);
      if (timer) flush();
    };
  }, []);
}
