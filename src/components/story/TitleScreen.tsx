// ─── TitleScreen ──────────────────────────────────────────────────────────────
// Prima schermata del gioco: titolo su Castelmora in fiamme (public/ui/titolo*,
// scelta della misura e del formato in story.css → .title__art),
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
import { prefersReducedMotion } from '../common/motion';

// Loop animato dello sfondo (public/ui/titolo.mp4: Google Flow, frame iniziale e
// finale = titolo-2k.jpg, giunzione sfumata con ffmpeg). Sta sopra l'immagine
// fissa e compare solo quando parte davvero: se manca, non si avvia o l'utente
// chiede meno animazioni / meno dati, resta l'illustrazione.
const ANIMATED_ART = !prefersReducedMotion()
  && !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;

function TitleLoop() {
  const [playing, setPlaying] = useState(false);
  return (
    <video
      className={`title__video${playing ? ' is-playing' : ''}`}
      src="/ui/titolo.mp4"
      autoPlay muted loop playsInline preload="auto"
      disablePictureInPicture
      onPlaying={() => setPlaying(true)}
    />
  );
}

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
      <div className="title__art" aria-hidden="true">
        {ANIMATED_ART && <TitleLoop />}
      </div>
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
