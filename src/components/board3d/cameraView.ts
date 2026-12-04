// ─── Inquadratura della camera ───────────────────────────────────────────────
// Funzioni pure usate da CameraRig (dove e quanto lontano mettere la camera)
// e dalle targhe dei quartieri (dove cade sullo schermo ogni punto della città).

import { PerspectiveCamera, Vector3 } from 'three';
import { CAMERA_FOV, CAMERA_OFFSET, CAMERA_REF_ASPECT, CAMERA_TARGET, isPortraitView } from './constants';

export const OFFSET_LENGTH = Math.hypot(...CAMERA_OFFSET);

/** Ingombro dei territori (board3d.json: x −12…13.9, z −9.5…9.85) più il
 *  margine per gettoni e targhe delle zone: mezza estensione su x (lato
 *  lungo) e su z. In verticale si inquadrano i quartieri, non il mare. */
const CITY_HALF_X = 15;
const CITY_HALF_Z = 15;
const FIT_MARGIN = 1.04;

/** Pannello verticale (telefono): la camera gira di 90° attorno alla città,
 *  così il lato lungo della plancia corre lungo il lato lungo dello schermo
 *  e il porto sta in primo piano in basso. */
const PORTRAIT_YAW = -Math.PI / 2;
/** Centro dei territori (board3d.json). */
const CITY_CENTER: readonly [number, number, number] = [0.95, 0, 0.18];
/** In verticale la camera guarda il centro dei territori, spostato verso nord
 *  perché le targhe delle zone sporgono su quel lato. */
const PORTRAIT_TARGET: readonly [number, number, number] = [0.95, 0, -2.4];
/** Oltre questo aspect (telefono in orizzontale) conta anche l'altezza: la
 *  città deve entrare in verticale in un pannello basso e largo. */
const WIDE_ASPECT = 2.2;

export interface CameraView {
  /** Moltiplicatore dell'offset camera. */
  readonly fit: number;
  /** Rotazione attorno all'asse verticale (radianti). */
  readonly yaw: number;
  /** Punto guardato. */
  readonly target: readonly [number, number, number];
}

/** Distanza minima perché un ingombro (mezza larghezza sullo schermo, mezza
 *  profondità lungo lo sguardo) entri nel campo orizzontale e verticale. */
function fitDistance(halfAcross: number, halfAlong: number, aspect: number): number {
  const tanHalfV = Math.tan((CAMERA_FOV * Math.PI) / 360);
  const [ox, oy, oz] = CAMERA_OFFSET;
  const tilt = Math.atan2(Math.hypot(ox, oz), oy);          // inclinazione dalla verticale
  const near = halfAlong * Math.sin(tilt);                  // il bordo vicino si avvicina alla camera
  const across = halfAcross / (tanHalfV * aspect) + near;
  const along = (halfAlong * Math.cos(tilt)) / tanHalfV + near;
  return Math.max(across, along) * FIT_MARGIN;
}

/** Inquadratura per la forma del pannello: sui pannelli larghi la proporzione
 *  di sempre; su quelli verticali camera ruotata e distanza che fa entrare
 *  tutta la città. */
export function cameraView(aspect: number): CameraView {
  if (!Number.isFinite(aspect) || aspect <= 0) return { fit: 1, yaw: 0, target: CAMERA_TARGET };
  const linear = Math.max(1, CAMERA_REF_ASPECT / aspect);
  if (aspect >= WIDE_ASPECT) {
    const fit = Math.max(linear, fitDistance(CITY_HALF_X, CITY_HALF_Z, aspect) / OFFSET_LENGTH);
    return { fit, yaw: 0, target: CITY_CENTER };
  }
  if (!isPortraitView(aspect)) return { fit: linear, yaw: 0, target: CAMERA_TARGET };
  // ruotata: in orizzontale sullo schermo va l'asse z, lungo lo sguardo l'asse x
  return { fit: fitDistance(CITY_HALF_Z, CITY_HALF_X, aspect) / OFFSET_LENGTH, yaw: PORTRAIT_YAW, target: PORTRAIT_TARGET };
}

/** La camera dell'inquadratura di gioco (dove CameraRig la posa a volo finito). */
export function framingCamera(width: number, height: number): PerspectiveCamera {
  const aspect = width / Math.max(1, height);
  const { fit, yaw, target } = cameraView(aspect);
  const [ox, oy, oz] = CAMERA_OFFSET;
  const cam = new PerspectiveCamera(CAMERA_FOV, aspect, 0.1, 500);
  const offset = new Vector3(ox * fit, oy * fit, oz * fit).applyAxisAngle(new Vector3(0, 1, 0), yaw);
  cam.position.set(target[0], target[1], target[2]).add(offset);
  cam.lookAt(target[0], target[1], target[2]);
  cam.updateMatrixWorld();
  return cam;
}
