// ─── TitleScreen ──────────────────────────────────────────────────────────────
// Prima schermata del gioco: titolo su Castelmora in fiamme (public/ui/titolo.jpg),
// stemmi delle quattro fazioni. Porta al prologo
// (Invio / «Nuova partita») o direttamente alla lobby («Salta il racconto»).
// Il primo click qui sblocca anche l'audio (useAudioUnlock).

import { useCallback, useEffect } from 'react';
import { ALL_FACTION_IDS, FACTION_DEFINITIONS } from '../../data';
import { useStoryStore } from '../../store/storyStore';
import { FactionEmblem } from '../common/FactionEmblem';
import { cssVars } from '../common/cssVars';

const ART_URL = `${import.meta.env.BASE_URL}ui/titolo.jpg`;

export function TitleScreen() {
  const leaveTitle     = useStoryStore(s => s.leaveTitle);
  const finishPrologue = useStoryStore(s => s.finishPrologue);

  const start = useCallback(() => leaveTitle(), [leaveTitle]);
  const skip  = useCallback(() => { finishPrologue(); leaveTitle(); }, [finishPrologue, leaveTitle]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Invio sui pulsanti lo gestisce già il pulsante stesso
      if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) start();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [start]);

  return (
    <main className="title">
      {/* Castelmora in fiamme (illustrazione generata con Gemini) */}
      <div className="title__art" style={{ backgroundImage: `url(${ART_URL})` }} aria-hidden="true" />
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
          <button type="button" className="btn btn--sodium title__start" onClick={start} autoFocus>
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
