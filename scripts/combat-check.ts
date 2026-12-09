// Verifica del motore di combattimento con RNG deterministico.
// Uso: npm run combat
import { resolveAttackOrder, maxAttackDice, hasTruce, validateAttack, reachableFriendly, attackOdds, rollOutcomes } from '../src/engine';
import type { Rng } from '../src/engine';
import type { AttackOrder, TerritoryId, TerritoryState, ActiveEffect, FactionId, CombatView } from '../src/types';
import { SHAKE_MAX, TRAUMA_DECAY, addTrauma, decayTrauma, impactDuck, impactFeel, shakeAt } from '../src/components/combat/arenaFeel';
import { TERRITORY_DEFINITIONS } from '../src/data';

function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let failures = 0;
function check(cond: boolean, msg: string): void {
  if (!cond) { failures++; console.error('FAIL:', msg); }
}

const fromId = Object.keys(TERRITORY_DEFINITIONS)[0] as TerritoryId;
const toId = TERRITORY_DEFINITIONS[fromId].connections[0]!;

for (let seed = 1; seed <= 300; seed++) {
  const rng = mulberry32(seed);
  const fromTroops = 2 + Math.floor(rng() * 14);
  const toTroops = 1 + Math.floor(rng() * 10);
  const mode = seed % 2 ? 'blitz' : 'single';
  const stopAt = 2 + Math.floor(rng() * 3);
  const dice = 1 + Math.floor(rng() * 3);
  const order: AttackOrder = { fromId, toId, dice, mode, stopAt };
  const r = resolveAttackOrder(order, {
    fromTroops, toTroops, attackerFaction: 'ORDINE', defenderFaction: 'STRADA', barricade: seed % 5 === 0,
  }, rng);

  const sumA = r.rounds.reduce((n, x) => n + x.attackerLosses, 0);
  const sumD = r.rounds.reduce((n, x) => n + x.defenderLosses, 0);
  check(sumA === r.attackerLosses && sumD === r.defenderLosses, `seed ${seed}: perdite incoerenti`);
  check(fromTroops - r.attackerLosses >= 1, `seed ${seed}: la fonte scende sotto 1`);
  check(r.rounds.length >= 1 && (mode === 'blitz' || r.rounds.length === 1), `seed ${seed}: numero di lanci errato`);
  check(r.conquered === (r.defenderLosses >= toTroops), `seed ${seed}: conquista incoerente`);
  for (const rd of r.rounds) {
    check(rd.attacker.length <= maxAttackDice(fromTroops, 'ORDINE', fromId, toId), `seed ${seed}: troppi dadi`);
  }
  if (mode === 'blitz' && !r.conquered && r.rounds.length < 60) {
    check(fromTroops - r.attackerLosses <= stopAt, `seed ${seed}: blitz fermato prima della soglia`);
  }
}

// Tregua: bloccata finché valida, poi scade
const effects: ActiveEffect[] = [{ type: 'TRUCE', player1: 'a', player2: 'b', untilTurn: 3 }];
check(hasTruce(effects, 'a', 'b', 3) && hasTruce(effects, 'b', 'a', 2), 'tregua non riconosciuta');
check(!hasTruce(effects, 'a', 'b', 4) && !hasTruce(effects, 'a', 'c', 1), 'tregua scaduta o fra altri giocatori');
const st = (ownerId: string): TerritoryState => ({ ownerId, troops: 3 }) as TerritoryState;
check(!validateAttack(fromId, toId, st('a'), st('b'), 'a', effects, 3).valid, 'attacco in tregua consentito');

// Spostamento: a catena raggiunge almeno quanto 'adjacent'; senza territori propri non raggiunge nulla
{
  const ids = Object.keys(TERRITORY_DEFINITIONS) as TerritoryId[];
  const allMine = Object.fromEntries(ids.map(id => [id, { ownerId: 'p', troops: 2 }])) as unknown as Record<TerritoryId, TerritoryState>;
  const adj = reachableFriendly({ territories: allMine, movementRule: 'adjacent' }, fromId, 'p');
  const chain = reachableFriendly({ territories: allMine, movementRule: 'chain' }, fromId, 'p');
  check(adj.size === TERRITORY_DEFINITIONS[fromId].connections.length, 'adjacent: vicini attesi');
  check(chain.size === ids.length - 1, 'chain: tutta la mappa connessa attesa');
  check(reachableFriendly({ territories: allMine, movementRule: 'chain' }, fromId, 'q').size === 0, 'chain: nulla per un altro giocatore');
}

// Probabilità (engine/odds.ts): valori classici e confronto con la simulazione
{
  const near = (a: number, b: number, tol: number) => Math.abs(a - b) <= tol;
  // 3 contro 2, un lancio: 2890 / 2611 / 2275 su 7776 combinazioni
  const o = rollOutcomes(3, 2, 0);
  const p = (la: number, ld: number) => o.find(([a, d]) => a === la && d === ld)?.[2] ?? 0;
  check(near(p(0, 2), 2890 / 7776, 1e-12), '3v2: attacco vince entrambi');
  check(near(p(1, 1), 2611 / 7776, 1e-12), '3v2: uno a testa');
  check(near(p(2, 0), 2275 / 7776, 1e-12), '3v2: difesa vince entrambi');
  check(near(o.reduce((n, x) => n + x[2], 0), 1, 1e-12), 'somma delle probabilità = 1');

  interface Case { from: TerritoryId; to: TerritoryId; f: number; t: number; dice: number; mode: 'single' | 'blitz'; stopAt: number; att: FactionId; def: FactionId | null; barricade: boolean }
  const cases: Case[] = [
    { from: fromId, to: toId, f: 10, t: 4, dice: 3, mode: 'blitz', stopAt: 2, att: 'ORDINE', def: 'MANO_NERA', barricade: false },
    { from: fromId, to: toId, f: 6, t: 6, dice: 3, mode: 'blitz', stopAt: 3, att: 'ORDINE', def: 'MANO_NERA', barricade: true },
    { from: fromId, to: toId, f: 4, t: 1, dice: 3, mode: 'single', stopAt: 2, att: 'ORDINE', def: null, barricade: false },
    { from: 'CS4', to: 'SE1', f: 9, t: 5, dice: 3, mode: 'blitz', stopAt: 2, att: 'ORDINE', def: 'STRADA', barricade: true },
    { from: 'CS1', to: 'CS2', f: 12, t: 7, dice: 4, mode: 'blitz', stopAt: 2, att: 'BIANCHI', def: 'MANO_NERA', barricade: false },
    { from: fromId, to: toId, f: 3, t: 2, dice: 2, mode: 'single', stopAt: 2, att: 'STRADA', def: 'ORDINE', barricade: false },
  ];
  const N = 20000;
  for (const [i, c] of cases.entries()) {
    const order: AttackOrder = { fromId: c.from, toId: c.to, dice: c.dice, mode: c.mode, stopAt: c.stopAt };
    const ctx = { fromTroops: c.f, toTroops: c.t, attackerFaction: c.att, defenderFaction: c.def, barricade: c.barricade };
    const exact = attackOdds(order, ctx);
    const rng = mulberry32(1000 + i);
    let won = 0, la = 0, ld = 0;
    for (let k = 0; k < N; k++) {
      const r = resolveAttackOrder(order, ctx, rng);
      if (r.conquered) won++;
      la += r.attackerLosses;
      ld += r.defenderLosses;
    }
    const tag = `odds #${i} (${c.mode} ${c.f}v${c.t})`;
    check(near(won / N, exact.conquer, 0.015), `${tag}: conquista ${(won / N).toFixed(3)} vs ${exact.conquer.toFixed(3)}`);
    check(near(la / N, exact.attackerLosses, 0.08), `${tag}: perdite attacco ${(la / N).toFixed(2)} vs ${exact.attackerLosses.toFixed(2)}`);
    check(near(ld / N, exact.defenderLosses, 0.08), `${tag}: perdite difesa ${(ld / N).toFixed(2)} vs ${exact.defenderLosses.toFixed(2)}`);
  }
  // Rappresaglia: un lancio senza perdite per l'attaccante
  const free = attackOdds({ fromId, toId, dice: 3, mode: 'blitz', stopAt: 2 },
    { fromTroops: 8, toTroops: 2, attackerFaction: 'ORDINE', defenderFaction: null, barricade: false, lossless: true });
  check(free.attackerLosses === 0 && near(free.conquer, 2890 / 7776, 1e-12), 'rappresaglia: un lancio senza perdite');
}

// ── Peso dell'impatto nell'arena (scossa a trauma e hit-stop) ────────────────
{
  const side = (fallen: boolean[]) => ({ fallen }) as unknown as CombatView['attacker'];
  const view = (conquered: boolean, a: boolean[], d: boolean[]) =>
    ({ conquered, attacker: side(a), defender: side(d) }) as unknown as CombatView;
  const light = impactFeel(view(false, [true], []), false);
  const heavy = impactFeel(view(false, [true, true], [true]), false);
  const conquest = impactFeel(view(true, [], [true, true, true]), false);
  check(light.trauma < heavy.trauma && heavy.trauma < conquest.trauma, 'feel: più cadute e la conquista pesano di più');
  check(conquest.stopSeconds <= 0.15 && light.stopSeconds > 0, 'feel: hit-stop presente e sotto 0,15 s');
  const still = impactFeel(view(true, [], [true]), true);
  check(still.trauma === 0 && still.stopSeconds === 0, 'feel: niente scossa né hit-stop con «riduci movimento»');
  const duckLight = impactDuck(view(false, [true], []));
  const duckWin = impactDuck(view(true, [], [true, true, true]));
  check(duckLight.amount > 0 && duckWin.amount > duckLight.amount && duckWin.amount < 1, 'feel: la musica si abbassa di più alla conquista, mai a zero');
  check(duckWin.seconds <= 0.35, 'feel: musica abbassata per poco');
  // due colpi a 30 ms: il trauma si somma ma non supera 1, e torna a 0 entro 1/decay s
  let tr = addTrauma(addTrauma(0, conquest.trauma), conquest.trauma);
  check(tr === 1, 'feel: il trauma si satura a 1');
  for (let t = 0; t < 1 / TRAUMA_DECAY + 1e-9; t += 1 / 60) tr = decayTrauma(tr, 1 / 60);
  check(tr === 0, 'feel: il trauma torna a 0 entro 1/decay secondi');
  const rest = shakeAt(0, 1.234);
  check(rest.x === 0 && rest.y === 0 && rest.roll === 0, 'feel: senza trauma la camera è a riposo');
  const s = shakeAt(1, 0.37);
  check(Math.abs(s.x) <= SHAKE_MAX.x && Math.abs(s.y) <= SHAKE_MAX.y && Math.abs(s.roll) <= SHAKE_MAX.roll, 'feel: scossa nei limiti');
  const off = shakeAt(1, 0.37, 0);
  check(off.x === 0 && off.y === 0 && off.roll === 0, 'feel: con «Scossa» a 0 la camera resta ferma');
  const half = shakeAt(1, 0.37, 0.5);
  check(Math.abs(half.x - s.x * 0.5) < 1e-12 && Math.abs(half.roll - s.roll * 0.5) < 1e-12, 'feel: la scossa scala con la preferenza');
}

if (failures > 0) { console.error(`${failures} controlli falliti`); process.exit(1); }
console.log('combat-check: ok');
