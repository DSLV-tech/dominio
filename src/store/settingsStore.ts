// ─── Settings Store (Zustand) ─────────────────────────────────────────────────
// Preferenze di gioco dell'utente persistite in localStorage ('dominio.settings'):
// velocità dei turni CPU, camera che li segue, scontri fra CPU in arena o compatti,
// intensità della scossa della camera nell'arena. Come audioStore: nessun
// legame con lo stato della partita.

import { create } from 'zustand';
import type { CpuSpeed, GraphicsQuality } from '../types';

const STORAGE_KEY = 'dominio.settings';

export interface Settings {
  readonly cpuSpeed: CpuSpeed;
  /** La camera segue le azioni della CPU. */
  readonly followCpu: boolean;
  /** Scontri fra CPU nell'arena 3D; altrimenti scheda compatta sulla mappa. */
  readonly cpuArena: boolean;
  /** Qualità grafica 3D; 'auto' scende da sola se gli FPS calano. */
  readonly quality: GraphicsQuality;
  /** Scossa della camera all'impatto nell'arena, 0…1 (0 = nessuna). */
  readonly shake: number;
}

const DEFAULTS: Settings = { cpuSpeed: 'normal', followCpu: true, cpuArena: false, quality: 'auto', shake: 1 };
const QUALITIES: readonly GraphicsQuality[] = ['auto', 'high', 'low'];
const SPEEDS: readonly CpuSpeed[] = ['cinematic', 'normal', 'fast'];

function read(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    const v = JSON.parse(raw) as Partial<Record<keyof Settings, unknown>>;
    return {
      cpuSpeed: SPEEDS.find(s => s === v.cpuSpeed) ?? DEFAULTS.cpuSpeed,
      followCpu: typeof v.followCpu === 'boolean' ? v.followCpu : DEFAULTS.followCpu,
      cpuArena: typeof v.cpuArena === 'boolean' ? v.cpuArena : DEFAULTS.cpuArena,
      quality: QUALITIES.find(q => q === v.quality) ?? DEFAULTS.quality,
      shake: typeof v.shake === 'number' && Number.isFinite(v.shake) ? Math.min(1, Math.max(0, v.shake)) : DEFAULTS.shake,
    };
  } catch {
    return DEFAULTS;
  }
}

interface SettingsStore extends Settings {
  setCpuSpeed: (speed: CpuSpeed) => void;
  setFollowCpu: (follow: boolean) => void;
  setCpuArena: (arena: boolean) => void;
  setQuality: (quality: GraphicsQuality) => void;
  setShake: (shake: number) => void;
  /** Non persistito: il monitor delle prestazioni ha rilevato FPS bassi in questa sessione. */
  degraded: boolean;
  setDegraded: (degraded: boolean) => void;
}

export const useSettingsStore = create<SettingsStore>()(set => ({
  ...read(),
  setCpuSpeed: cpuSpeed => set({ cpuSpeed }),
  setFollowCpu: followCpu => set({ followCpu }),
  setCpuArena: cpuArena => set({ cpuArena }),
  setQuality: quality => set({ quality }),
  setShake: shake => set({ shake: Math.min(1, Math.max(0, shake)) }),
  degraded: false,
  setDegraded: degraded => set({ degraded }),
}));

useSettingsStore.subscribe(s => {
  const next: Settings = { cpuSpeed: s.cpuSpeed, followCpu: s.followCpu, cpuArena: s.cpuArena, quality: s.quality, shake: s.shake };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* storage non disponibile */ }
});

/** Moltiplicatore dei ritardi CPU per velocità. */
export const CPU_DELAY_FACTOR: Readonly<Record<CpuSpeed, number>> = { cinematic: 1.7, normal: 1, fast: 0.45 };
