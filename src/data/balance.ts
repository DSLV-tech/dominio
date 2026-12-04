// ─── Balance ──────────────────────────────────────────────────────────────────
// I numeri regolabili delle regole in un posto solo. Il motore li legge al
// momento di ogni calcolo; scripts/simulate.ts li può sovrascrivere da riga di
// comando (`--set racket=2`) per provare un bilanciamento senza toccare il
// motore e senza variabili d'ambiente (il motore gira anche nel browser).
// I bonus dei quartieri stanno con i quartieri (territories.ts → troopBonus).
//
// Valori attuali tarati con `npm run simulate` (4 CPU, 12.000 partite dopo la
// nuova occupazione della CPU: ogni fazione fra il 24% e il 26,5% di vittorie).

export interface Balance {
  /** Rinforzi minimi per turno. */
  minReinforcements: number;
  /** Un rinforzo ogni N territori. */
  territoriesPerReinforcement: number;
  /** Mano Nera, Racket: truppe in più a ogni scambio di carte, tenendo tutto il Porto Vecchio. */
  racket: number;
  /** Bianchi e Ordine, Roccaforte: rinforzi in più finché tengono il quartiere d'origine… */
  stronghold: number;
  /** …cioè almeno questi territori del quartiere d'origine. */
  strongholdMinTerritories: number;
  /** Ordine, Presidio: rinforzi per ogni barricata in piedi. */
  barricadeReinforcement: number;
  /** Ordine: truppe spese per alzare una barricata. */
  barricadeCost: number;
  /** Punti aggiunti ai dadi di difesa da una barricata. */
  barricadeDefense: number;
  /** Strada, Radicamento: punti aggiunti ai dadi di difesa in Suburbia Est e al Raccordo Nord. */
  streetDefense: number;
  /** Bianchi, Lobbying: dadi d'attacco massimi vicino al Centro Storico (altrimenti 3). */
  lobbyingMaxDice: number;
}

export const BALANCE: Balance = {
  minReinforcements: 3,
  territoriesPerReinforcement: 3,
  racket: 1,
  stronghold: 1,
  strongholdMinTerritories: 1,
  barricadeReinforcement: 1,
  barricadeCost: 1,
  barricadeDefense: 1,
  streetDefense: 1,
  lobbyingMaxDice: 4,
};

/** Solo per gli script di prova: cambia i valori per il resto del processo. */
export function overrideBalance(patch: Partial<Balance>): void {
  Object.assign(BALANCE, patch);
}
