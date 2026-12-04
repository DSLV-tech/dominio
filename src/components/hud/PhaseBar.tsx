// ─── PhaseBar ─────────────────────────────────────────────────────────────────
// Barra del turno: chi gioca, a che punto del turno siamo (stepper a 3 fasi),
// cosa fare adesso e i controlli della fase. Sotto-componenti atomici:
// TurnIdentity · PhaseStepper · TroopStepper · PhaseHint.

import { memo } from 'react';
import { useGameStore } from '../../store/gameStore';
import { useSettingsStore } from '../../store/settingsStore';
import { useUIStore } from '../../store/uiStore';
import { BALANCE, FACTION_DEFINITIONS, FACTION_LORE, TERRITORY_DEFINITIONS } from '../../data';
import { barricadeBlocker } from '../../engine';
import type { GamePhase, Player } from '../../types';
import { PHASES, PHASE_INDEX, canStillBarricade, phaseHint } from './phaseMeta';
import { cssVars } from '../common/cssVars';
import { FactionEmblem } from '../common/FactionEmblem';
import { TroopStepper } from '../common/TroopStepper';
import { useLocalTurn } from '../../online/useControl';
import { BarricadeIcon } from '../common/BarricadeIcon';
import { waitingLabel } from '../../online/control';

// ─── Sotto-componenti ─────────────────────────────────────────────────────────

const TurnIdentity = memo(function TurnIdentity({ player, round }: { player: Player; round: number }) {
  const faction = FACTION_DEFINITIONS[player.factionId];
  return (
    <div className="turn-id" style={cssVars({ '--faction': faction.color })}>
      <span className="turn-id__emblem" aria-hidden="true">
        <FactionEmblem faction={player.factionId} size={30} />
      </span>
      <div className="turn-id__text">
        <span className="turn-id__night">Notte {round}</span>
        <span className="turn-id__name">{player.name}{player.isAI && <span className="tag">CPU</span>}</span>
        <span className="turn-id__leader">{FACTION_LORE[player.factionId].leader} · {faction.shortName}</span>
      </div>
    </div>
  );
});

const PhaseStepper = memo(function PhaseStepper({ phase }: { phase: GamePhase }) {
  const active = PHASE_INDEX[phase];
  return (
    <ol className="stepper" aria-label="Fasi del turno">
      {PHASES.map(([key, meta], i) => (
        <li
          key={key}
          className={`stepper__step${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
          style={cssVars({ '--step': meta.token })}
          aria-current={i === active ? 'step' : undefined}
        >
          <span className="stepper__num">{i < active ? '✓' : i + 1}</span>
          <span className="stepper__label">{meta.label}</span>
        </li>
      ))}
    </ol>
  );
});

// Barricata dell'Ordine Civico: agisce sul territorio scelto per lo spostamento.
const BarricadeButton = memo(function BarricadeButton() {
  const target  = useUIStore(s => s.moveFromId);
  const blocker = useGameStore(s => {
    const g = s.game;
    if (!g) return 'Partita non in corso.';
    const me = g.players[g.currentPlayerIndex]!;
    return target ? barricadeBlocker(g, me.id, target) : 'Scegli prima un tuo territorio.';
  });
  // lontano dal fronte la barricata si può alzare, ma non difende niente
  const sheltered = useGameStore(s => {
    const g = s.game;
    if (!g || !target) return false;
    const me = g.players[g.currentPlayerIndex]!.id;
    return TERRITORY_DEFINITIONS[target].connections.every(n => g.territories[n].ownerId === me);
  });
  const build      = useGameStore(s => s.buildBarricade);
  const setMoveFrom = useUIStore(s => s.setMoveFrom);
  const name = target ? TERRITORY_DEFINITIONS[target].name : null;
  const cost = BALANCE.barricadeCost;
  const label = name
    ? `Alza una barricata a ${name}: −${cost} ${cost === 1 ? 'truppa' : 'truppe'}, +${BALANCE.barricadeDefense} ai dadi in difesa`
      + (sheltered ? '. Attenzione: nessun avversario confina, qui non difende niente' : '')
    : 'Barricata: scegli prima un tuo territorio';
  return (
    <button
      type="button"
      className={`btn btn--ghost btn--barricade${sheltered && !blocker ? ' is-sheltered' : ''}`}
      disabled={!!blocker}
      title={blocker ?? label}
      aria-label={blocker ? `Barricata non disponibile: ${blocker}` : label}
      onClick={() => { if (target) { build(target); setMoveFrom(null); } }}
    >
      <BarricadeIcon className="btn--barricade__icon" />
      <span className="btn--barricade__label">Barricata</span>
      <span>−{cost}</span>
    </button>
  );
});

/** Avanti veloce nel turno della CPU: alterna veloce / normale (stessa impostazione del menu). */
const FastForward = memo(function FastForward() {
  const speed = useSettingsStore(s => s.cpuSpeed);
  const setSpeed = useSettingsStore(s => s.setCpuSpeed);
  const fast = speed === 'fast';
  return (
    <button
      type="button"
      className={`btn btn--ghost btn--sm ffwd${fast ? ' is-on' : ''}`}
      onClick={() => setSpeed(fast ? 'normal' : 'fast')}
      aria-pressed={fast}
      title={fast ? 'Torna alla velocità normale' : 'Turno della CPU più veloce'}
    >
      <span aria-hidden="true">⏩</span> Veloce
    </button>
  );
});

// ─── PhaseBar ─────────────────────────────────────────────────────────────────

export const PhaseBar = memo(function PhaseBar() {
  const phase               = useGameStore(s => s.game?.phase);
  const round               = useGameStore(s => s.game?.round ?? 1);
  const current             = useGameStore(s => (s.game ? s.game.players[s.game.currentPlayerIndex] ?? null : null));
  const localTurn           = useLocalTurn();
  const confirmReinforcements = useGameStore(s => s.confirmReinforcements);
  const endAttackPhase      = useGameStore(s => s.endAttackPhase);
  const endMovementPhase    = useGameStore(s => s.endMovementPhase);
  const reinforcementBudget = useGameStore(s => s.reinforcementBudget);
  const barricadeReady      = useGameStore(s => canStillBarricade(s.game));

  const stagingTroops    = useUIStore(s => s.stagingTroops);
  const setStagingTroops = useUIStore(s => s.setStagingTroops);
  const setAttackFrom    = useUIStore(s => s.setAttackFrom);
  const setMoveFrom      = useUIStore(s => s.setMoveFrom);

  if (!phase || !current) return null;

  const meta = PHASES[PHASE_INDEX[phase]]?.[1];
  // comandi solo a chi gioca da questo dispositivo (online: non durante il turno dell'amico)
  const human = localTurn;
  const hint = phaseHint(phase, barricadeReady);

  function handleNextPhase() {
    if (phase === 'REINFORCEMENT') confirmReinforcements();
    else if (phase === 'ATTACK')   { setAttackFrom(null); endAttackPhase(); }
    else if (phase === 'MOVEMENT') { setMoveFrom(null); endMovementPhase(); }
  }

  return (
    <section className="turnbar" style={cssVars({ '--phase': meta?.token ?? 'var(--muted)' })} aria-label="Turno corrente">
      {/* bagliore che attraversa la barra a ogni cambio di fase o di giocatore */}
      <span key={`${current.id}-${phase}`} className="turnbar__sweep" aria-hidden="true" />
      <TurnIdentity player={current} round={round} />
      <PhaseStepper phase={phase} />

      <div className="turnbar__controls">
        {!human ? (
          <>
            <span className="cpu-thinking" role="status">
              {waitingLabel(current)}
              <span className="cpu-thinking__dots" aria-hidden="true"><i /><i /><i /></span>
            </span>
            {current.isAI && <FastForward />}
          </>
        ) : (
          <>
            {phase === 'REINFORCEMENT' && (
              <>
                <span className="budget"><strong>{reinforcementBudget}</strong> da piazzare</span>
                <TroopStepper value={Math.min(stagingTroops, Math.max(1, reinforcementBudget))} max={Math.max(1, reinforcementBudget)} onChange={setStagingTroops} />
                <button
                  type="button"
                  className={`btn btn--phase${reinforcementBudget === 0 ? ' btn--ready' : ''}`}
                  onClick={handleNextPhase}
                  disabled={reinforcementBudget > 0}
                >
                  All'attacco<span className="btn__arrow" aria-hidden="true"> →</span>
                </button>
              </>
            )}
            {phase === 'ATTACK' && (
              <button type="button" className="btn btn--phase" onClick={handleNextPhase}>Basta attacchi<span className="btn__arrow" aria-hidden="true"> →</span></button>
            )}
            {phase === 'MOVEMENT' && (
              <>
                <TroopStepper value={stagingTroops} onChange={setStagingTroops} />
                {barricadeReady && <BarricadeButton />}
                <button type="button" className="btn btn--phase" onClick={handleNextPhase}>Chiudi la notte<span className="btn__arrow" aria-hidden="true"> →</span></button>
              </>
            )}
          </>
        )}
      </div>

      {human && hint && <p className="turnbar__hint">{hint}</p>}
    </section>
  );
});
