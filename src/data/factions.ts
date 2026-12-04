// ─── Faction Definitions ──────────────────────────────────────────────────────

import type { FactionDefinition, FactionId } from '../types';

export const FACTION_DEFINITIONS: Record<FactionId, FactionDefinition> = {
  BIANCHI: {
    id: 'BIANCHI',
    name: 'I Colletti Bianchi',
    shortName: 'Bianchi',
    color: '#1987cd',
    bgColor: '#023353',
    textColor: '#bce0fe',
    startingZone: 'CS',
    abilityName: 'Lobbying',
    abilityDescription:
      'Quando attacchi un territorio adiacente al Centro Storico, tiri 1 dado extra (max 4 dadi). Finché tieni almeno un territorio del Centro Storico, +1 rinforzo.',
  },
  MANO_NERA: {
    id: 'MANO_NERA',
    name: 'La Mano Nera',
    shortName: 'Mano Nera',
    color: '#cd5f62',
    bgColor: '#501e20',
    textColor: '#fecdcb',
    startingZone: 'PV',
    abilityName: 'Racket',
    abilityDescription:
      'Il pizzo: ogni volta che incassi un set di carte, +1 truppa se controlli tutto il Porto Vecchio.',
  },
  STRADA: {
    id: 'STRADA',
    name: 'I Figli della Strada',
    shortName: 'Strada',
    color: '#f79559',
    bgColor: '#4d2305',
    textColor: '#fcd0b7',
    startingZone: 'SE',
    abilityName: 'Radicamento',
    abilityDescription:
      '+1 a tutti i tiri difensivi nella Suburbia Est e al Raccordo Nord (massimo dado = 6).',
  },
  ORDINE: {
    id: 'ORDINE',
    name: "L'Ordine Civico",
    shortName: 'Ordine',
    color: '#40dab2',
    bgColor: '#033a2c',
    textColor: '#b3e8d5',
    startingZone: 'CR',
    abilityName: 'Barricata',
    abilityDescription:
      'Una volta per turno, nello spostamento: converti 1 truppa in una Barricata (+1 ai dadi di difesa su quel territorio, una per quartiere, cade se lo perdi). Ogni barricata in piedi porta +1 rinforzo. Finché tieni almeno un territorio delle Colline, +1 rinforzo.',
  },
};

export const ALL_FACTION_IDS: readonly FactionId[] = [
  'BIANCHI',
  'MANO_NERA',
  'STRADA',
  'ORDINE',
];
