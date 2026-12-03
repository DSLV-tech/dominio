// ─── TitleScreen ──────────────────────────────────────────────────────────────
// Prima schermata del gioco: titolo su Castelmora in fiamme (public/ui/titolo.jpg),
// stemmi delle quattro fazioni. Porta al prologo
// (Invio / «Nuova partita») o direttamente alla lobby («Salta il racconto»).
// Se c'è una partita salvata (store/savedGame) il pulsante principale è
// «Continua». Il primo click qui sblocca anche l'audio (useAudioUnlock).

import { useCallback, useEffect, useState } from 'react';
import { ALL_FACTION_IDS, FACTION_DEFINITIONS } from '../../data';
import { useStoryStore } from '../../store/storyStore';
import { continueSavedGame, loadSavedGame, type SavedGame } from '../../store/savedGame';
import { FactionEmblem } from '../common/FactionEmblem';
import { cssVars } from '../common/cssVars';

const ART_BASE = `${import.meta.env.BASE_URL}ui/titolo`;
// AVIF (~50 KB) dove c'è, JPEG (~190 KB) altrimenti: la prima dichiarazione è la riserva
const ART_STYLE = {
  backgroundImage: `image-set(url(${ART_BASE}.avif) type('image/avif'), url(${ART_BASE}.jpg) type('image/jpeg'))`,
} as const;

export function TitleScreen() {
  const leaveTitle     = useStoryStore(s => s.leaveTitle);
  const finishPrologue = useStoryStore(s => s.finishPrologue);

  const [saved] = useState<SavedGame | null>(loadSavedGame);

  const start = useCallback(() => leaveTitle(), [leaveTitle]);
  const skip  = useCallback(() => { finishPrologue(); leaveTitle(); }, [finishPrologue, leaveTitle]);
  const resume = useCallback(() => { if (saved) continueSavedGame(saved); }, [saved]);
  const primary = saved ? resume : start;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Invio sui pulsanti lo gestisce già il pulsante stesso
      if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) primary();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [primary]);

  // chi gioca su questo dispositivo: il primo umano (in hot-seat, il primo della lista)
  const me = saved?.game.players.find(p => !p.isAI);

  return (
    <main className="title">
      {/* Castelmora in fiamme (illustrazione generata con Gemini) */}
      <div className="title__art" style={ART_STYLE} aria-hidden="true" />
      <div className="title__fire" aria-hidden="true" />

      <div className="title__content">
        <p className="kicker title__kicker">Castelmora · una notte, quattro fazioni</p>
        <h1 className="brand-mark title__mark">DOMINIO</h1>
        <p className="title__sub">La Notte Lunga di Castelmora</p>

        <ul className="title__factions" aria-label="Le fazioni">
          {ALL_FACTION_IDS.map((id, i) => (
            <li key={id} className="title__faction" style={cssVars({ '--faction': FACTION_DEFINITIONS[id].color, '--i': String(i) })}>
              <FactionEmblem faction={id} size={56} />
              <span>{FACTION_DEFINITIONS[id].shortName}</span>
            </li>
          ))}
        </ul>

        <div className="title__actions">
          {saved && (
            <button type="button" className="btn btn--sodium title__start title__continue" onClick={resume} autoFocus>
              <span>Continua</span>
              <span className="title__continue-meta">
                Notte {saved.game.round}{me ? ` · ${FACTION_DEFINITIONS[me.factionId].shortName}` : ''}
              </span>
            </button>
          )}
          <button
            type="button"
            className={saved ? 'btn btn--ghost' : 'btn btn--sodium title__start'}
            onClick={start}
            autoFocus={!saved}
          >
            Nuova partita
          </button>
          <button type="button" className="btn btn--ghost" onClick={skip}>
            Salta il racconto
          </button>
        </div>
        <p className="title__hint" aria-hidden="true">premi Invio</p>
      </div>
    </main>
  );
}
