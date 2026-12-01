// ─── ArenaEmblem ──────────────────────────────────────────────────────────────
// Insegna della fazione dietro il proprio schieramento: lo stesso PNG degli
// stemmi dell'interfaccia (public/ui/stemma_*.png) su un piano, così 2D e 3D
// mostrano lo stesso disegno. `position` è la base dello scudo.

import { useTexture } from '@react-three/drei';
import { SRGBColorSpace } from 'three';
import { EMBLEM_URLS } from '../../data';
import type { FactionId } from '../../types';
import type { Vec3Tuple } from './arenaLayout';

/** Lato del piano: lo scudo occupa circa il 69% della larghezza del PNG. */
const SIZE = 0.9;
/** Margine trasparente sotto la punta dello scudo, in frazione del PNG. */
const BOTTOM_MARGIN = 21 / 256;

interface ArenaEmblemProps {
  readonly faction: FactionId;
  readonly position: Vec3Tuple;
}

export function ArenaEmblem({ faction, position }: ArenaEmblemProps) {
  const map = useTexture(EMBLEM_URLS[faction], t => { t.colorSpace = SRGBColorSpace; t.anisotropy = 4; });
  const [x, y, z] = position;
  return (
    <mesh position={[x, y + SIZE / 2 - BOTTOM_MARGIN * SIZE, z]} renderOrder={1}>
      <planeGeometry args={[SIZE, SIZE]} />
      <meshStandardMaterial map={map} transparent alphaTest={0.05} roughness={0.6} metalness={0} />
    </mesh>
  );
}
