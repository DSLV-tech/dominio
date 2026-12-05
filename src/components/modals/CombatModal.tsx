// ─── CombatModal ──────────────────────────────────────────────────────────────
// Regia dello scontro. Una sola CombatSequence per partita, nascosta tra un
// attacco e l'altro; per ogni attacco risolto (pendingAttack):
//  - mette in scena l'arena 3D (dadi lanciati, carica, cadute) — caricata a
//    richiesta e scaricata in anticipo all'avvio della partita;
//  - ripiega sui dadi 2D se WebGL manca o la scena 3D va in errore;
//  - mostra in HTML ciò che deve restare leggibile: chi attacca chi, i valori
//    dei dadi, le perdite, l'esito; pulsanti Salta / Continua.
// La fase corrente viene pubblicata in uiStore.combatStage: la CPU aspetta
// l'esito prima di proseguire.

import { lazy, memo, Suspense, useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useGameStore } from '../../store/gameStore';
import { useUIStore } from '../../store/uiStore';
import { CPU_DELAY_FACTOR, useSettingsStore } from '../../store/settingsStore';
import { FACTION_DEFINITIONS, TERRITORY_DEFINITIONS, TERRITORY_LORE } from '../../data';
import { COMBAT_STAGES, prefersReducedMotion } from '../../data/combatTimeline';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { FactionEmblem } from '../common/FactionEmblem';
import { cssVars } from '../common/cssVars';
import { hasWebGL } from '../common/webgl';
import { CombatDice2D } from '../combat/CombatDice2D';
import { buildCombatView } from '../combat/combatView';
import type { CombatSideView, CombatStage, CombatView, GameState, PendingAttack } from '../../types';
import { useDrivesCurrent } from '../../online/useControl';

const CombatArena3D = lazy(() => import('../combat/CombatArena3D'));

const stageIndex = (s: CombatStage): number => COMBAT_STAGES.indexOf(s);

// ── Sotto-componenti ─────────────────────────────────────────────────────────

const SideHeader = memo(function SideHeader({ side, territory, align }: {
  readonly side: CombatSideView; readonly territory: string; readonly align: 'start' | 'end';
}) {
  const color = side.faction ? FACTION_DEFINITIONS[side.faction].textColor : 'var(--muted)';
  return (
    <div className={`combat__side combat__side--${align}`} style={cssVars({ '--side': color })}>
      <FactionEmblem faction={side.faction} size={44} />
      <div className="combat__side-text">
        <span className="combat__role">{side.side === 'attacker' ? 'Attacca' : 'Difende'}</span>
        <strong className="combat__name">{side.name}</strong>
        <span className="combat__terr">{territory}</span>
      </div>
    </div>
  );
});

const DiceTally = memo(function DiceTally({ side, visible }: { readonly side: CombatSideView; readonly visible: boolean }) {
  return (
    <ol className={`tally tally--${side.side}`} data-visible={visible} aria-label={`Dadi ${side.side === 'attacker' ? 'attacco' : 'difesa'}`}>
      {side.dice.map((d, i) => {
        const v = side.verdicts[i];
        return (
          <li key={i} className={`tally__die${v === true ? ' is-won' : v === false ? ' is-lost' : ''}`}>
            <span className="sr-only">{v === true ? 'vinto' : v === false ? 'perso' : 'non confrontato'}: </span>{d}
          </li>
        );
      })}
    </ol>
  );
});

function ArenaLoading() {
  return (
    <div className="combat__loading" role="status">
      <span className="spinner" aria-hidden="true" />
      La piazza si prepara…
    </div>
  );
}

/** Riepilogo dell'attacco automatico: la scena anima solo l'ultimo lancio. */
const BlitzSummary = memo(function BlitzSummary({ attack, visible }: { readonly attack: PendingAttack; readonly visible: boolean }) {
  const total = attack.attackerLosses + attack.defenderLosses;
  const attShare = total > 0 ? Math.round((attack.defenderLosses / total) * 100) : 50;
  return (
    <div className="blitz" data-visible={visible} aria-live="polite">
      <span>
        <strong>{attack.rounds.length}</strong> lanci · perdite totali: attacco −{attack.attackerLosses}, difesa −{attack.defenderLosses}
      </span>
      <div className="blitz__bar" aria-hidden="true">
        <i className="is-att" style={{ width: `${attShare}%` }} />
        <i className="is-def" style={{ width: `${100 - attShare}%` }} />
      </div>
    </div>
  );
});

/**
 * Scontro fra CPU in breve: chi attacca chi, dadi 2D, esito. Sta sulla mappa
 * (o nella fascia del telefono) e non la copre: il turno della CPU si segue
 * sulla città invece che dentro un dialogo a tutto schermo.
 */
const CombatBrief = memo(function CombatBrief({ attack, view, serial, skipToken, done, onStage }: {
  readonly attack: PendingAttack; readonly view: CombatView; readonly serial: number;
  readonly skipToken: number; readonly done: boolean; readonly onStage: (st: CombatStage) => void;
}) {
  const fromName = TERRITORY_DEFINITIONS[attack.fromId].name;
  const toName = TERRITORY_DEFINITIONS[attack.toId].name;
  const blitz = attack.mode === 'blitz' && attack.rounds.length > 1 ? ` in ${attack.rounds.length} lanci` : '';
  return (
    <div key={serial} className="brief" role="status" aria-label={`Scontro: ${fromName} contro ${toName}`}>
      <div className="brief__head">
        <span className="brief__side"><FactionEmblem faction={view.attacker.faction} size={20} /><span>{fromName}</span></span>
        <span className="brief__vs" aria-hidden="true">⚔</span>
        <span className="brief__side brief__side--def"><span>{toName}</span><FactionEmblem faction={view.defender.faction} size={20} /></span>
      </div>
      <div className="brief__dice">
        <CombatDice2D view={view} skipToken={skipToken} onStage={onStage} />
      </div>
      <p className={`brief__result ${attack.conquered ? 'is-win' : 'is-hold'}`} data-visible={done}>
        {done ? (attack.conquered ? `Conquista: ${toName}` : `${toName} resiste`) : '\u00a0'}
        {done && <span className="brief__losses">{` · perdite ${attack.attackerLosses}–${attack.defenderLosses}${blitz}`}</span>}
      </p>
    </div>
  );
});

// ── Sequenza ─────────────────────────────────────────────────────────────────
// Un solo dialogo per tutta la partita: tra un attacco e l'altro si nasconde
// invece di smontarsi, così l'arena 3D tiene il suo contesto WebGL e il nuovo
// scontro parte subito invece di mostrare un riquadro vuoto. Lo stato del
// singolo attacco (vista, fase, «Salta») riparte da capo a ogni pendingAttack.

function seedOf(a: PendingAttack): number {
  return [...a.rolls.attacker, ...a.rolls.defender].reduce((h, d) => (h * 31 + d) >>> 0, a.fromId.charCodeAt(0) * 977 + a.toId.charCodeAt(2));
}

interface SequenceState {
  readonly attack: PendingAttack;
  readonly view: CombatView;
  readonly seed: number;
  readonly stage: CombatStage;
  readonly skipToken: number;
  /** L'arena ha già disegnato la nuova scena: ora si può mostrare il dialogo. */
  readonly ready: boolean;
  /** Scontro fra CPU in breve sulla mappa invece che nell'arena. */
  readonly brief: boolean;
  /** Cresce a ogni attacco: chiave delle animazioni d'ingresso. */
  readonly serial: number;
}

/**
 * Arena o scheda compatta: la CPU che attacca un'altra CPU (o i neutrali) va
 * in breve, a meno che l'utente non voglia sempre l'arena; quando a difendere
 * c'è una persona lo scontro resta a tutto schermo.
 */
function isBrief(game: GameState, attack: PendingAttack): boolean {
  const attacker = game.players[game.currentPlayerIndex];
  if (!attacker?.isAI || useSettingsStore.getState().cpuArena) return false;
  const defender = attack.defenderId ? game.players.find(p => p.id === attack.defenderId) : null;
  return !defender || defender.isAI;
}

/** Ripiego se l'arena non segnala il primo fotogramma (primo caricamento dei modelli). */
const REVEAL_FALLBACK_MS = 300;

interface CombatSequenceProps {
  readonly game: GameState;
  /** null tra un attacco e l'altro: il dialogo resta montato ma nascosto. */
  readonly attack: PendingAttack | null;
  readonly onContinue: () => void;
}

function CombatSequence({ game, attack, onContinue }: CombatSequenceProps) {
  const [seq, setSeq] = useState<SequenceState | null>(null);
  // nuovo attacco → vista congelata ora (lo stato di gioco può cambiare sotto)
  const [use3D, setUse3D] = useState(() => hasWebGL());
  if (attack && seq?.attack !== attack) {
    // in 3D il dialogo resta nascosto finché l'arena non ha disegnato la nuova
    // scena: niente riquadro vuoto che poi «scatta» sull'immagine
    const brief = isBrief(game, attack);
    const cpuSpeed = 1 / CPU_DELAY_FACTOR[useSettingsStore.getState().cpuSpeed];
    setSeq({
      attack, view: buildCombatView(game, attack, prefersReducedMotion(), cpuSpeed), seed: seedOf(attack),
      stage: 'intro', skipToken: 0, ready: brief || !use3D, brief, serial: (seq?.serial ?? 0) + 1,
    });
  }
  const briefSlot = useUIStore(s => s.briefSlot);
  const setCombatStage = useUIStore(s => s.setCombatStage);
  const current = game.players[game.currentPlayerIndex];
  const isAI = current?.isAI ?? false;
  // online: lo scontro di un altro dispositivo si guarda, lo chiude chi attacca
  const drives = useDrivesCurrent();
  const remoteName = !drives && current && !current.isAI ? current.name : null;

  // pending: c'è un attacco in corso (la CPU ne aspetta l'esito); open: il dialogo si vede
  const pending = attack !== null && seq?.attack === attack;
  // senza slot montato (non dovrebbe succedere) si ripiega sul dialogo: le fasi devono avanzare
  const brief = pending && seq.brief && briefSlot !== null;
  const open = pending && seq.ready && !seq.brief;
  const stage = pending ? seq.stage : null;

  const markReady = useCallback(() => setSeq(prev => (prev && !prev.ready ? { ...prev, ready: true } : prev)), []);
  useEffect(() => {
    if (!pending || brief || open) return;
    const t = setTimeout(markReady, REVEAL_FALLBACK_MS);
    return () => clearTimeout(t);
  }, [pending, brief, open, markReady]);

  const onStage = useCallback((st: CombatStage) => {
    setSeq(prev => (prev && stageIndex(st) > stageIndex(prev.stage) ? { ...prev, stage: st } : prev));
  }, []);

  useEffect(() => { setCombatStage(stage); }, [stage, setCombatStage]);
  useEffect(() => () => setCombatStage(null), [setCombatStage]);

  // arena 3D a schermo: la plancia sotto si ferma (una sola scena da disegnare)
  const setArenaOpen = useUIStore(s => s.setArenaOpen);
  useEffect(() => {
    setArenaOpen(open && use3D);
    return () => setArenaOpen(false);
  }, [open, use3D, setArenaOpen]);

  const done = stage === 'result';
  const skip = useCallback(() => setSeq(prev => (prev ? { ...prev, skipToken: prev.skipToken + 1 } : prev)), []);

  useEffect(() => {
    if (!open && !brief) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !done) skip();
      if ((e.key === 'Enter' || e.key === ' ') && done && drives) { e.preventDefault(); onContinue(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, brief, done, drives, skip, onContinue]);

  if (!seq) return null;
  const { view } = seq;
  const shown = seq.attack;
  const fromName = TERRITORY_DEFINITIONS[shown.fromId].name;
  const toName = TERRITORY_DEFINITIONS[shown.toId].name;
  const showTally = stage !== null && stageIndex(stage) >= stageIndex('compare');

  return (
    <>
    {brief && briefSlot && createPortal(
      <CombatBrief attack={shown} view={view} serial={seq.serial} skipToken={seq.skipToken} done={done} onStage={onStage} />,
      briefSlot,
    )}
    <div className="combat" role="dialog" aria-modal="true" aria-labelledby="combat-title" hidden={!open}>
      <div className="combat__card">
        <h2 id="combat-title" className="sr-only">Scontro: {fromName} contro {toName}</h2>
        <header className="combat__head">
          <SideHeader side={view.attacker} territory={fromName} align="start" />
          <span className="combat__vs" aria-hidden="true">⚔</span>
          <SideHeader side={view.defender} territory={toName} align="end" />
        </header>
        <p className="combat__lore">{TERRITORY_LORE[shown.toId].line}</p>

        <div className="combat__stage">
          {use3D ? (
            <ErrorBoundary name="scontro 3D → dadi 2D" fallback={() => null} onError={() => setUse3D(false)}>
              <Suspense fallback={<ArenaLoading />}>
                <CombatArena3D view={view} seed={seq.seed} skipToken={seq.skipToken} onStage={onStage} active={pending && !brief} onReady={markReady} />
              </Suspense>
            </ErrorBoundary>
          ) : (
            open && <CombatDice2D key={seq.serial} view={view} skipToken={seq.skipToken} onStage={onStage} />
          )}
          {use3D && (
            <div className="combat__tallies">
              <DiceTally side={view.attacker} visible={showTally} />
              <DiceTally side={view.defender} visible={showTally} />
            </div>
          )}
          {(isAI || remoteName) && <span className="combat__cpu">{remoteName ? `Turno di ${remoteName}` : 'Turno CPU'}</span>}
        </div>

        {shown.mode === 'blitz' && shown.rounds.length > 1 && (
          <BlitzSummary attack={shown} visible={done} />
        )}

        <div className="combat__outcome" data-visible={done} aria-live="polite">
          <div className="combat__losses">
            <span className={view.attacker.fallen.some(Boolean) ? 'is-loss' : 'is-ok'}>
              {shown.attackerLosses > 0 ? `${view.attacker.name}: −${shown.attackerLosses}` : `${view.attacker.name}: nessuna perdita`}
            </span>
            <span className={shown.defenderLosses > 0 ? 'is-loss' : 'is-ok'}>
              {shown.defenderLosses > 0 ? `${view.defender.name}: −${shown.defenderLosses}` : `${view.defender.name}: nessuna perdita`}
            </span>
          </div>
          {done && (
            <p className={`combat__banner ${shown.conquered ? 'is-win' : 'is-hold'}`}>
              {shown.conquered ? `Conquista: ${toName}!` : `${toName} resiste!`}
            </p>
          )}
        </div>

        <div className="combat__actions">
          {!done && (
            <button type="button" className="btn btn--ghost" onClick={skip}>
              Salta <kbd>Esc</kbd>
            </button>
          )}
          {drives ? (
            <button type="button" className="btn btn--sodium" onClick={onContinue} disabled={!done} autoFocus={done}>
              Continua
            </button>
          ) : (
            done && <span className="combat__wait" role="status">Aspetta {current?.name ?? 'l\'avversario'}…</span>
          )}
        </div>
      </div>
    </div>
    </>
  );
}

// ── Modale ───────────────────────────────────────────────────────────────────

export const CombatModal = memo(function CombatModal() {
  const game = useGameStore(s => s.game);
  const confirmAttack = useGameStore(s => s.confirmAttack);

  // scarica in anticipo arena e modelli, così il primo scontro parte subito
  useEffect(() => {
    if (!hasWebGL()) return;
    void import('../combat/useCombatModels').then(m => m.preloadCombatModels()).catch(() => undefined);
    void import('../combat/CombatArena3D').catch(() => undefined);
  }, []);

  if (!game) return null;
  // una sequenza per partita: si rimonta solo con una partita nuova
  return <CombatSequence key={game.id} game={game} attack={game.pendingAttack ?? null} onContinue={confirmAttack} />;
});
