// ─── AttackPanel ──────────────────────────────────────────────────────────────
// Pannello ancorato in basso sulla mappa mentre un territorio d'attacco è
// selezionato: quanti dadi, un lancio o "fino alla conquista", soglia di arresto.
// Le scelte sono preferenze persistite (uiStore.attackPrefs): il click sul
// bersaglio attacca subito con queste impostazioni, salvo "Chiedi ogni volta".
// `compact`: versione per la fascia sotto la mappa sui telefoni (MapDock):
// dadi e modo su una riga, il resto in un menu che si apre a richiesta.
// Per ogni bersaglio possibile la probabilità di conquista con le scelte
// attuali (engine/odds.ts, esatta): si legge prima di toccare, perché il
// tocco sul bersaglio attacca subito.

import { memo, useMemo, useState } from 'react';
import { useGameStore } from '../../store/gameStore';
import { useUIStore } from '../../store/uiStore';
import { attackOdds, isEffect, maxAttackDice, orderFromPrefs, validateAttack, type AttackOdds } from '../../engine';
import { TERRITORY_DEFINITIONS } from '../../data';
import { SegmentedControl, type SegmentOption } from '../common/SegmentedControl';
import { TroopStepper } from '../common/TroopStepper';
import type { AttackMode, AttackPreferences, GameState, Player, TerritoryId } from '../../types';
import { useLocalTurn } from '../../online/useControl';

type DiceChoice = AttackPreferences['dice'];

const MODE_OPTIONS: ReadonlyArray<SegmentOption<AttackMode>> = [
  { value: 'single', label: 'Un lancio' },
  { value: 'blitz',  label: 'Fino alla conquista' },
];
const MODE_OPTIONS_SHORT: ReadonlyArray<SegmentOption<AttackMode>> = [
  { value: 'single', label: '1 lancio' },
  { value: 'blitz',  label: 'A oltranza' },
];

interface TargetOdds {
  readonly id: TerritoryId;
  readonly name: string;
  readonly odds: AttackOdds;
}

/** Bersagli attaccabili da `fromId` con le probabilità dell'ordine che partirebbe col tocco. */
function targetsWithOdds(game: GameState, me: Player, fromId: TerritoryId, prefs: AttackPreferences): TargetOdds[] {
  const from = game.territories[fromId];
  const out: TargetOdds[] = [];
  for (const toId of TERRITORY_DEFINITIONS[fromId].connections) {
    const to = game.territories[toId];
    if (!validateAttack(fromId, toId, from, to, me.id, game.activeEffects, game.round).valid) continue;
    const defender = to.ownerId ? game.players.find(p => p.id === to.ownerId) ?? null : null;
    const lossless = game.activeEffects.some(
      e => isEffect(e, 'RAPPRESAGLIA_TARGET') && e.playerId === me.id && e.territoryId === toId,
    );
    const odds = attackOdds(orderFromPrefs(prefs, fromId, toId, from.troops, me.factionId), {
      fromTroops: from.troops,
      toTroops: to.troops,
      attackerFaction: me.factionId,
      defenderFaction: defender?.factionId ?? null,
      barricade: !!defender?.barricades[toId],
      lossless,
    });
    out.push({ id: toId, name: TERRITORY_DEFINITIONS[toId].name, odds });
  }
  const ratio = (o: AttackOdds) => o.defenderLosses / Math.max(0.01, o.attackerLosses);
  return out.sort((a, b) => b.odds.conquer - a.odds.conquer || ratio(b.odds) - ratio(a.odds));
}

/** Percentuale; i casi quasi certi non diventano mai «100%» o «0%» per arrotondamento. */
const pct = (p: number) => (p >= 1 ? '100%' : p >= 0.995 ? '>99%' : p > 0 && p < 0.005 ? '<1%' : `${Math.round(p * 100)}%`);
const tier = (p: number) => (p >= 0.7 ? 'good' : p >= 0.4 ? 'even' : 'bad');
const oneDecimal = (n: number) => n.toLocaleString('it-IT', { maximumFractionDigits: 1, minimumFractionDigits: 1 });

/** Un lancio che non può conquistare: conta lo scambio (perdite loro / tue). */
const tradeTier = (o: AttackOdds) => {
  const ratio = o.defenderLosses / Math.max(0.01, o.attackerLosses);
  return ratio >= 1.2 ? 'good' : ratio >= 0.8 ? 'even' : 'bad';
};

const OddsChips = memo(function OddsChips({ targets, selected }: { readonly targets: readonly TargetOdds[]; readonly selected: TerritoryId | null }) {
  if (targets.length === 0) return null;
  return (
    <ul className="odds" aria-label="Esito atteso per bersaglio">
      {targets.map(t => {
        const trade = t.odds.conquer === 0;
        const cls = `odds__chip odds__chip--${trade ? tradeTier(t.odds) : tier(t.odds.conquer)}${t.id === selected ? ' is-selected' : ''}`;
        return (
          <li
            key={t.id}
            className={cls}
            aria-label={trade
              ? `${t.name}: non si conquista con un lancio; perdite medie tue ${oneDecimal(t.odds.attackerLosses)}, loro ${oneDecimal(t.odds.defenderLosses)}`
              : `${t.name}: conquista ${pct(t.odds.conquer)}`}
          >
            <span className="odds__name">{t.name}</span>
            {trade
              ? <strong className="odds__pct">−{oneDecimal(t.odds.attackerLosses)} / −{oneDecimal(t.odds.defenderLosses)}</strong>
              : <strong className="odds__pct">{pct(t.odds.conquer)}</strong>}
          </li>
        );
      })}
    </ul>
  );
});

interface AttackPanelProps {
  /** Versione compatta per la fascia sotto la mappa (telefoni). */
  readonly compact?: boolean;
}

export const AttackPanel = memo(function AttackPanel({ compact = false }: AttackPanelProps) {
  const game        = useGameStore(s => s.game);
  const attackTerritory = useGameStore(s => s.attackTerritory);
  const fromId      = useUIStore(s => s.attackFromId);
  const toId        = useUIStore(s => s.attackToId);
  const prefs       = useUIStore(s => s.attackPrefs);
  const setPrefs    = useUIStore(s => s.setAttackPrefs);
  const setAttackTo = useUIStore(s => s.setAttackTo);
  const [moreOpen, setMoreOpen] = useState(false);

  const me = game ? game.players[game.currentPlayerIndex] ?? null : null;
  const localTurn = useLocalTurn();
  const troops = fromId && game ? game.territories[fromId].troops : 0;

  // Il massimo dipende anche dal bersaglio (dado extra dei Colletti Bianchi)
  const maxDice = useMemo(() => {
    if (!fromId || !me) return 0;
    const target = toId ?? TERRITORY_DEFINITIONS[fromId].connections[0];
    return target ? maxAttackDice(troops, me.factionId, fromId, target) : 0;
  }, [fromId, toId, me, troops]);

  const diceOptions = useMemo<ReadonlyArray<SegmentOption<DiceChoice>>>(() => {
    const opts: SegmentOption<DiceChoice>[] = [];
    for (let n = 1; n < maxDice; n++) {
      if (n <= 3) opts.push({ value: n as 1 | 2 | 3, label: String(n) });
    }
    opts.push({ value: 'max', label: `Max (${maxDice})` });
    return opts;
  }, [maxDice]);

  const freeTargets = game && me
    ? game.activeEffects.filter(e => e.type === 'RAPPRESAGLIA_TARGET' && e.playerId === me.id)
    : [];

  const targets = useMemo(
    () => (game && me && fromId && game.phase === 'ATTACK' ? targetsWithOdds(game, me, fromId, prefs) : []),
    [game, me, fromId, prefs],
  );
  const chosen = toId ? targets.find(t => t.id === toId) ?? null : null;
  const chosenDetail = chosen && (
    <p className="attackpanel__odds">
      Conquista <strong className={`odds__pct--${tier(chosen.odds.conquer)}`}>{pct(chosen.odds.conquer)}</strong>
      {' · perdite medie: tu '}{oneDecimal(chosen.odds.attackerLosses)}{', difesa '}{oneDecimal(chosen.odds.defenderLosses)}
    </p>
  );

  if (!game || !me || !localTurn || game.phase !== 'ATTACK' || !fromId) return null;
  if (game.pendingAttack || game.pendingOccupation || maxDice < 1) return null;

  const from = TERRITORY_DEFINITIONS[fromId].name;
  // un valore salvato più alto del massimo attuale si legge come "Max"
  const shownDice: DiceChoice = prefs.dice !== 'max' && prefs.dice >= maxDice ? 'max' : prefs.dice;

  const launch = () => {
    if (!toId) return;
    attackTerritory(orderFromPrefs(prefs, fromId, toId, troops, me.factionId));
    setAttackTo(null);
  };

  const reprisal = freeTargets.find(e => e.type === 'RAPPRESAGLIA_TARGET');

  const blitzRow = prefs.mode === 'blitz' && (
    <div className="attackpanel__row">
      <span className="attackpanel__label">Fermati a</span>
      <TroopStepper value={Math.min(prefs.stopAt, Math.max(2, troops))} max={Math.max(2, troops)} onChange={stopAt => setPrefs({ stopAt: Math.max(2, stopAt) })} />
      <span className="attackpanel__note">truppe rimaste</span>
    </div>
  );
  const confirmCheck = (
    <label className="attackpanel__check">
      <input type="checkbox" checked={prefs.confirmEachAttack} onChange={e => setPrefs({ confirmEachAttack: e.target.checked })} />
      Chiedi conferma ogni volta
    </label>
  );

  if (compact) {
    return (
      <section className="attackpanel attackpanel--compact" aria-label={`Attacco da ${from}`}>
        <div className="attackpanel__row">
          <SegmentedControl options={diceOptions} value={shownDice} onChange={dice => setPrefs({ dice })} ariaLabel="Dadi d'attacco" size="sm" stretch />
          <SegmentedControl options={MODE_OPTIONS_SHORT} value={prefs.mode} onChange={mode => setPrefs({ mode })} ariaLabel="Modalità d'attacco" size="sm" stretch />
          <button
            type="button"
            className={`btn btn--ghost btn--sm attackpanel__more${moreOpen ? ' is-open' : ''}`}
            onClick={() => setMoreOpen(o => !o)}
            aria-expanded={moreOpen}
            aria-label="Altre opzioni d'attacco"
          >
            ⚙
          </button>
        </div>
        <div className="attackpanel__row">
          {prefs.confirmEachAttack && toId ? (
            <button type="button" className="btn btn--sodium btn--sm attackpanel__go" onClick={launch}>
              Attacca {TERRITORY_DEFINITIONS[toId].name}
            </button>
          ) : targets.length > 0 ? (
            <OddsChips targets={targets} selected={toId} />
          ) : (
            <span className="attackpanel__note">
              {reprisal ? `Rappresaglia su ${TERRITORY_DEFINITIONS[reprisal.territoryId].name}: primo lancio senza perdite. ` : ''}
              Da <strong>{from}</strong> ({troops}): tocca un bersaglio rosso.
            </span>
          )}
        </div>
        {moreOpen && (
          <div className="attackpanel__pop">
            {reprisal && <p className="attackpanel__note">Rappresaglia su {TERRITORY_DEFINITIONS[reprisal.territoryId].name}: primo lancio senza perdite.</p>}
            {chosenDetail}
            {blitzRow}
            {confirmCheck}
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="attackpanel" aria-label={`Attacco da ${from}`}>
      {freeTargets.map(e => e.type === 'RAPPRESAGLIA_TARGET' && (
        <p key={e.territoryId} className="attackpanel__reprisal">
          Rappresaglia: il primo lancio su {TERRITORY_DEFINITIONS[e.territoryId].name} è senza perdite per te.
        </p>
      ))}
      <div className="attackpanel__row">
        <span className="attackpanel__label">Dadi</span>
        <SegmentedControl options={diceOptions} value={shownDice} onChange={dice => setPrefs({ dice })} ariaLabel="Dadi d'attacco" size="sm" />
      </div>
      <div className="attackpanel__row">
        <span className="attackpanel__label">Modo</span>
        <SegmentedControl options={MODE_OPTIONS} value={prefs.mode} onChange={mode => setPrefs({ mode })} ariaLabel="Modalità d'attacco" size="sm" />
      </div>
      {blitzRow}
      {targets.length > 0 && (
        <div className="attackpanel__row attackpanel__row--odds">
          <span className="attackpanel__label">Esito</span>
          <OddsChips targets={targets} selected={toId} />
        </div>
      )}
      {chosenDetail}
      {confirmCheck}
      {prefs.confirmEachAttack && (
        <button type="button" className="btn btn--sodium" onClick={launch} disabled={!toId}>
          {toId ? `Attacca ${TERRITORY_DEFINITIONS[toId].name}` : 'Scegli un bersaglio'}
        </button>
      )}
    </section>
  );
});
