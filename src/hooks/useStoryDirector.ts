// ─── useStoryDirector ─────────────────────────────────────────────────────────
// "Regista" della narrazione: ascolta ogni cambio di stato del gameStore,
// chiede al motore narrativo cosa è successo e pubblica gli articoli.
// Usa subscribe (fuori dal ciclo di render) → zero re-render di App.
//
// Il callback di subscribe gira in modo sincrono dentro set(): l'interludio
// è già aperto quando useAIPlayer reagisce al nuovo turno, così la CPU aspetta.
// Memoria anti-ripetizione e numerazione degli articoli stanno in storyStore,
// così si salvano con la partita: una partita ripresa (store/savedGame) trova
// la sua Gazzetta già al suo posto e non rigenera aperture né interludi.

import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { useStoryStore } from '../store/storyStore';
import { detectStoryBeats, filterNewsworthy, beatToDispatch } from '../engine';
import type { Dispatch } from '../types';

export function useStoryDirector(): void {
  useEffect(() => {
    const unsubscribe = useGameStore.subscribe((state, prevState) => {
      const next = state.game;
      const prev = prevState.game;
      if (next === prev) return;

      const story = useStoryStore.getState();
      if (!next) { story.reset(); return; }
      // partita ripresa da un salvataggio: la Gazzetta è già stata ripristinata
      if (!prev && story.gameId === next.id) return;
      if (!prev || prev.id !== next.id) story.beginGame(next.id);

      const seenBefore = useStoryStore.getState().seen;
      const selection = filterNewsworthy(detectStoryBeats(prev, next), new Set(seenBefore), next.round);
      if (selection.seen.size !== seenBefore.length) story.remember([...selection.seen]);
      if (selection.beats.length === 0) return;

      let serial = useStoryStore.getState().nextSerial;
      const dispatches: Dispatch[] = [];
      for (const beat of selection.beats) {
        dispatches.push(beatToDispatch(beat, next.round, serial++));
        if (beat.kind === 'ACT') story.openInterlude(beat.act);
      }
      story.publish(dispatches);
    });
    return unsubscribe;
  }, []);
}
