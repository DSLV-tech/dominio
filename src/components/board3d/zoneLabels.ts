// ─── Targhe dei quartieri: il posto con più spazio ───────────────────────────
// La targa di un quartiere sta su un suo bordo, sopra o sotto la zona sullo
// schermo: bordo nord o sud, oppure est o ovest quando sul telefono in
// verticale la camera gira di 90° (CameraRig), a metà o spostata verso un capo.
// Qui si sceglie il posto con più spazio libero, misurato in pixel sullo schermo: gettoni e bordi si
// proiettano con la camera dell'inquadratura di gioco (cameraView.ts), la
// targa deve restare nel riquadro e lontana da gettoni e targhe già piazzate.
// Se la città cambia in Blender la scelta segue da sola, senza tabelle.

import { useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { Vector3, type PerspectiveCamera } from 'three';
import { ZONE_DEFINITIONS } from '../../data';
import type { BoardMeta, TerritoryId, ZoneId } from '../../types';
import { framingCamera } from './cameraView';
import { isPortraitView } from './constants';

export type LabelEdge = 'north' | 'south' | 'east' | 'west';

/** Altezza sopra il terreno della targa (come il contorno della zona). */
export const LABEL_LIFT = 0.08;
/** Targa in pixel (attack.css): normale 11 px col bonus, compatta 9 px senza
 *  bonus (telefono in verticale). Larghezza media per lettera misurata nel browser. */
const LABEL = {
  normal:  { h: 20, char: 6.9, pad: 20, extra: 5 },   // extra: « · +N»
  compact: { h: 16, char: 5.2, pad: 14, extra: 0 },
} as const;
/** Gettone con le truppe: posizione rispetto al territorio (TerritoryBadge) e raggio in pixel. */
const BADGE_OFFSET: readonly [number, number, number] = [0, 0.55, 0.95];
const BADGE_R_PX = 17;
/** Margine dai bordi del riquadro, in pixel. */
const FRAME_PAD = 4;

interface Box { readonly x: number; readonly y: number; readonly hw: number; readonly hh: number }

/** Distanza libera fra due rettangoli (negativa se si sovrappongono). */
function clearance(a: Box, b: Box): number {
  return Math.max(Math.abs(a.x - b.x) - a.hw - b.hw, Math.abs(a.y - b.y) - a.hh - b.hh);
}

/** Quanto la targa resta dentro il riquadro (negativo se ne esce). */
function inside(b: Box, width: number, height: number): number {
  return Math.min(b.x - b.hw, width - b.x - b.hw, b.y - b.hh, height - b.y - b.hh) - FRAME_PAD;
}

/** Dove sta la targa: su quale bordo e quanto spostata lungo di esso (−1…1 = da un capo all'altro). */
export interface LabelPlacement { readonly edge: LabelEdge; readonly slide: number }

/** Spostamenti provati lungo il bordo: a metà, poi un terzo verso un capo o l'altro. */
const SLIDES = [0, -0.35, 0.35] as const;

/** Punto della targa sul bordo di una zona, in unità del mondo. */
export function zoneEdgePoint(zoneId: ZoneId, meta: BoardMeta, { edge, slide }: LabelPlacement): readonly [number, number, number] {
  const zone = ZONE_DEFINITIONS[zoneId];
  const { x, y, width, height } = zone.svgBounds;
  const u = meta.unitPerSvgPx;
  const cx = (x + width / 2 - meta.svgOrigin[0]) * u;
  const cz = (y + height / 2 - meta.svgOrigin[1]) * u;
  const hw = (width * u) / 2, hd = (height * u) / 2;
  const yy = Math.max(...zone.territories.map(t => meta.territories[t as TerritoryId].y)) + LABEL_LIFT;
  switch (edge) {
    case 'north': return [cx + slide * hw, yy, cz - hd];
    case 'south': return [cx + slide * hw, yy, cz + hd];
    case 'east': return [cx + hw, yy, cz + slide * hd];
    case 'west': return [cx - hw, yy, cz + slide * hd];
  }
}

/** a viene prima di b confrontando le voci in ordine (la prima diversa decide). */
function lexLess(a: readonly number[], b: readonly number[]): boolean {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i]! < b[i]!;
  return false;
}

function toScreen(cam: PerspectiveCamera, p: readonly [number, number, number], width: number, height: number) {
  const v = new Vector3(p[0], p[1], p[2]).project(cam);
  return { x: (v.x + 1) / 2 * width, y: (1 - v.y) / 2 * height };
}

export interface LabelLayout {
  /** Riquadro della scena 3D in pixel. */
  readonly width: number;
  readonly height: number;
  /** Targhe compatte (attack.css, telefono in verticale). */
  readonly compact: boolean;
  /** Camera ruotata di 90° (pannello verticale): bordi est/ovest invece di nord/sud. */
  readonly rotated: boolean;
}

/**
 * Posto della targa di ogni quartiere. Candidati: i due bordi che sullo schermo
 * stanno sopra e sotto la zona, a metà o spostati verso un capo. Le
 * combinazioni sono poche (6^5) e si provano tutte: prima le targhe dentro il
 * riquadro, poi meno sovrapposizioni con gettoni e altre targhe, poi meno
 * spostamenti dal posto di sempre (metà del bordo nord, o est con la camera
 * ruotata), poi più spazio libero.
 */
export function labelPlacements(meta: BoardMeta, { width, height, compact, rotated }: LabelLayout): Readonly<Record<ZoneId, LabelPlacement>> {
  const cam = framingCamera(width, height);
  const size = compact ? LABEL.compact : LABEL.normal;
  const badges: Box[] = (Object.keys(meta.territories) as TerritoryId[]).map(id => {
    const a = meta.territories[id];
    const s = toScreen(cam, [a.x + BADGE_OFFSET[0], a.y + BADGE_OFFSET[1], a.z + BADGE_OFFSET[2]], width, height);
    return { x: s.x, y: s.y, hw: BADGE_R_PX, hh: BADGE_R_PX };
  });
  const edges: readonly LabelEdge[] = rotated ? ['east', 'west'] : ['north', 'south'];
  const options: LabelPlacement[] = edges.flatMap(edge => SLIDES.map(slide => ({ edge, slide })));
  /** Quanto un posto si allontana da quello di sempre (bordo e spostamento). */
  const moves = (p: LabelPlacement) => (p.edge === edges[0] ? 0 : 1) + (p.slide === 0 ? 0 : 1);
  const zones = Object.keys(ZONE_DEFINITIONS) as ZoneId[];
  const boxes = zones.map(zoneId => options.map(p => {
    const s = toScreen(cam, zoneEdgePoint(zoneId, meta, p), width, height);
    const w = (ZONE_DEFINITIONS[zoneId].name.length + size.extra) * size.char + size.pad;
    return { x: s.x, y: s.y, hw: w / 2, hh: size.h / 2 };
  }));

  // tutto ciò che non dipende dalla combinazione si calcola una volta: per ogni
  // posto fuori riquadro, gettoni toccati, spazio dai gettoni; per ogni coppia
  // di posti di zone diverse, lo spazio fra le due targhe
  const single = boxes.map(opts => opts.map((b, k) => {
    let hits = 0, free = Infinity;
    for (const o of badges) { const c = clearance(b, o); if (c < 0) hits++; free = Math.min(free, c); }
    return { out: Math.max(0, -inside(b, width, height)), hits, free, moved: moves(options[k]!) };
  }));
  const pairGap = zones.map((_, i) => zones.map((__, j) =>
    j <= i ? [] : boxes[i]!.map(a => boxes[j]!.map(b => clearance(a, b)))));

  const n = zones.length, m = options.length;
  const pick = new Array<number>(n).fill(0);
  let bestPick = [...pick];
  let best: readonly number[] | null = null;
  for (let code = 0; code < m ** n; code++) {
    for (let i = 0, r = code; i < n; i++, r = Math.floor(r / m)) pick[i] = r % m;
    let out = 0, hits = 0, free = Infinity, moved = 0;   // out: pixel fuori dal riquadro
    for (let i = 0; i < n; i++) {
      const s1 = single[i]![pick[i]!]!;
      out += s1.out; hits += s1.hits; moved += s1.moved; free = Math.min(free, s1.free);
      for (let j = i + 1; j < n; j++) {
        const c = pairGap[i]![j]![pick[i]!]![pick[j]!]!;
        if (c < 0) hits++;
        free = Math.min(free, c);
      }
    }
    const key = [Math.round(out), hits, moved, -free];
    if (!best || lexLess(key, best)) { best = key; bestPick = [...pick]; }
  }
  return Object.fromEntries(zones.map((z, i) => [z, options[bestPick[i]!]!])) as Record<ZoneId, LabelPlacement>;
}

/**
 * Posto di ogni targa per la misura attuale della scena: si calcola una volta
 * per tutte le targhe e solo quando il pannello cambia misura. Targhe compatte
 * come in attack.css (telefono in verticale).
 */
export function useLabelPlacements(meta: BoardMeta): Readonly<Record<ZoneId, LabelPlacement>> {
  const width = useThree(s => s.size.width);
  const height = useThree(s => s.size.height);
  return useMemo(() => labelPlacements(meta, {
    width, height,
    rotated: isPortraitView(width / Math.max(1, height)),
    compact: window.matchMedia('(max-width: 768px) and (orientation: portrait)').matches,
  }), [meta, width, height]);
}
