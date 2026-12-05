// ─── PlinthRim ────────────────────────────────────────────────────────────────
// Bordo nel colore di fazione sui piedistalli dell'arena (ottagoni di pietra in
// arena.glb, build_pezzi.py: raggio 0,86, rz = π/8): un filo ottagonale sul
// bordo superiore e un alone tenue (additivo) sul selciato. Materiali non
// illuminati: costano come due quadrati, nessuna luce, e tengono riconoscibili gli
// schieramenti anche in qualità bassa, dove le luci di fazione non ci sono.

import { memo } from 'react';
import { AdditiveBlending, RingGeometry } from 'three';
import { PLINTH_TOP, PLINTH_X, sideSign } from './arenaLayout';
import type { CombatSide } from '../../types';

const SEGMENTS = 8;
const START = Math.PI / 8;   // stessi spigoli dell'ottagono di Blender
// condivise fra i due lati e fra gli scontri (la scena si rimonta a ogni attacco):
// dispose={null} sulle mesh, così R3F non le libera allo smontaggio
const RIM = new RingGeometry(0.8, 0.875, SEGMENTS, 1, START).rotateX(-Math.PI / 2);
const HALO = new RingGeometry(0.87, 1.12, SEGMENTS, 1, START).rotateX(-Math.PI / 2);

interface PlinthRimProps {
  readonly side: CombatSide;
  readonly color: string;
}

export const PlinthRim = memo(function PlinthRim({ side, color }: PlinthRimProps) {
  return (
    <group position={[sideSign(side) * PLINTH_X, 0, 0]}>
      <mesh geometry={RIM} dispose={null} position-y={PLINTH_TOP + 0.003} renderOrder={1}>
        {/* colore pieno: in additivo sulla pietra chiara virerebbe al bianco */}
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh geometry={HALO} dispose={null} position-y={0.012} renderOrder={1}>
        <meshBasicMaterial color={color} transparent opacity={0.28} blending={AdditiveBlending}
          depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  );
});
