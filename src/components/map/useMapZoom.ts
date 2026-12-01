// ─── useMapZoom ───────────────────────────────────────────────────────────────
// Zoom e trascinamento della carta 2D sui telefoni: un dito trascina, due dita
// pizzicano, doppio tocco su una zona vuota ingrandisce (o torna alla città
// intera). Lo stato vive in un ref e si applica direttamente al viewBox: nessun
// re-render durante i gesti. Il riquadro visibile ha sempre la forma del
// pannello, quindi niente bande vuote a nessun livello di zoom.
//
// I tocchi restano tocchi: si diventa "trascinamento" solo oltre DRAG_PX, e il
// click che segue un trascinamento o un pizzico viene annullato (fase di
// cattura), così non si seleziona un territorio per sbaglio.

import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { MAP_H, MAP_W } from './layout2d';

const MAX_ZOOM = 4;
const DRAG_PX = 8;
const DOUBLE_TAP_MS = 320;
const DOUBLE_TAP_ZOOM = 2.2;

interface View { cx: number; cy: number; k: number }
interface Point { x: number; y: number }

export interface MapZoomControls {
  readonly zoomBy: (factor: number) => void;
  readonly reset: () => void;
}

const FULL: View = { cx: MAP_W / 2, cy: MAP_H / 2, k: 1 };

export function useMapZoom(
  svgRef: RefObject<SVGSVGElement | null>,
  enabled: boolean,
  onGestureEnd?: () => void,
): MapZoomControls {
  const view = useRef<View>({ ...FULL });
  const apply = useRef<() => void>(() => undefined);

  // unità SVG per pixel alla vista corrente (a k = 1 la carta entra tutta)
  const unitsPerPx = (svg: SVGSVGElement, k: number) =>
    Math.max(MAP_W / svg.clientWidth, MAP_H / svg.clientHeight) / k;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (!enabled) {
      svg.setAttribute('viewBox', `0 0 ${MAP_W} ${MAP_H}`);
      return;
    }

    const clampAndApply = () => {
      const w = svg.clientWidth, h = svg.clientHeight;
      if (!w || !h) return;
      const v = view.current;
      v.k = Math.min(MAX_ZOOM, Math.max(1, v.k));
      const u = unitsPerPx(svg, v.k);
      const vw = w * u, vh = h * u;
      // se il riquadro è più piccolo della carta il centro resta dentro i bordi
      v.cx = vw >= MAP_W ? MAP_W / 2 : Math.min(MAP_W - vw / 2, Math.max(vw / 2, v.cx));
      v.cy = vh >= MAP_H ? MAP_H / 2 : Math.min(MAP_H - vh / 2, Math.max(vh / 2, v.cy));
      svg.setAttribute('viewBox', `${v.cx - vw / 2} ${v.cy - vh / 2} ${vw} ${vh}`);
    };
    apply.current = clampAndApply;

    /** Zoom attorno a un punto dello schermo (px relativi all'SVG). */
    const zoomAt = (factor: number, px: number, py: number) => {
      const v = view.current;
      const before = unitsPerPx(svg, v.k);
      const k = Math.min(MAX_ZOOM, Math.max(1, v.k * factor));
      const after = unitsPerPx(svg, k);
      // il punto sotto le dita resta fermo
      const dx = px - svg.clientWidth / 2, dy = py - svg.clientHeight / 2;
      v.cx += dx * (before - after);
      v.cy += dy * (before - after);
      v.k = k;
      clampAndApply();
    };

    const pointers = new Map<number, Point>();
    let moved = false;          // il gesto in corso è un trascinamento/pizzico
    let suppressClick = false;  // annulla il click che chiude il gesto
    let start: Point | null = null;
    let downOnNode = false;     // il dito è sceso su una targa (lì il tocco seleziona)
    let pinchDist = 0;
    let lastTap = { t: 0, x: 0, y: 0 };

    const local = (e: PointerEvent): Point => {
      const r = svg.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const pair = () => [...pointers.values()] as [Point, Point];
    const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const p = local(e);
      pointers.set(e.pointerId, p);
      if (pointers.size === 1) {
        start = p; moved = false;
        downOnNode = e.target instanceof Element && !!e.target.closest('.tnode');
      }
      if (pointers.size === 2) { const [a, b] = pair(); pinchDist = dist(a, b); moved = true; }
    };

    const onMove = (e: PointerEvent) => {
      const prev = pointers.get(e.pointerId);
      if (!prev) return;
      const p = local(e);
      if (pointers.size === 1) {
        if (!moved && start && dist(p, start) < DRAG_PX) return;
        moved = true;
        const u = unitsPerPx(svg, view.current.k);
        view.current.cx -= (p.x - prev.x) * u;
        view.current.cy -= (p.y - prev.y) * u;
        pointers.set(e.pointerId, p);
        clampAndApply();
      } else if (pointers.size === 2) {
        pointers.set(e.pointerId, p);
        const [a, b] = pair();
        const d = dist(a, b);
        if (pinchDist > 0) zoomAt(d / pinchDist, (a.x + b.x) / 2, (a.y + b.y) / 2);
        pinchDist = d;
      }
    };

    const onUp = (e: PointerEvent) => {
      if (!pointers.has(e.pointerId)) return;
      const p = local(e);
      pointers.delete(e.pointerId);
      if (moved) {
        suppressClick = true;
        if (pointers.size === 0) { moved = false; onGestureEnd?.(); }
        else { const [rest] = [...pointers.values()]; start = rest ?? null; }
        return;
      }
      // tocco semplice: doppio tocco solo fuori dalle targhe (lì è selezione)
      const now = performance.now();
      if (downOnNode) { lastTap = { t: 0, x: 0, y: 0 }; return; }
      if ( now - lastTap.t < DOUBLE_TAP_MS && Math.hypot(p.x - lastTap.x, p.y - lastTap.y) < 30) {
        if (view.current.k > 1.05) { view.current = { ...FULL }; clampAndApply(); }
        else zoomAt(DOUBLE_TAP_ZOOM, p.x, p.y);
        lastTap = { t: 0, x: 0, y: 0 };
        onGestureEnd?.();
      } else {
        lastTap = { t: now, x: p.x, y: p.y };
      }
    };

    const onClickCapture = (e: MouseEvent) => {
      if (!suppressClick) return;
      suppressClick = false;
      e.stopPropagation();
      e.preventDefault();
    };

    svg.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    svg.addEventListener('click', onClickCapture, true);
    const ro = new ResizeObserver(clampAndApply);
    ro.observe(svg);
    clampAndApply();

    return () => {
      svg.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      svg.removeEventListener('click', onClickCapture, true);
      ro.disconnect();
      apply.current = () => undefined;
    };
  }, [svgRef, enabled, onGestureEnd]);

  const zoomBy = useCallback((factor: number) => {
    view.current.k *= factor;
    apply.current();
    onGestureEnd?.();
  }, [onGestureEnd]);

  const reset = useCallback(() => {
    view.current = { ...FULL };
    apply.current();
    onGestureEnd?.();
  }, [onGestureEnd]);

  return { zoomBy, reset };
}
