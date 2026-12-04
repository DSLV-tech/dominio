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
import { MAP_H, MAP_W, NODE_H, NODE_W, ZONE_FRAMES } from './layout2d';
import { prefersReducedMotion } from '../common/motion';

const MAX_ZOOM = 4;
const DRAG_PX = 8;
const DOUBLE_TAP_MS = 320;
const DOUBLE_TAP_ZOOM = 2.2;
/** Pannelli piccoli (telefoni da 320 px): se a carta intera una targa è più
 *  stretta di così, la carta si apre già ingrandita sul Centro Storico. */
const SMALL_NODE_PX = 40;
const OPEN_ZOOM = 1.4;

interface View { cx: number; cy: number; k: number }
interface Point { x: number; y: number }

export interface MapZoomControls {
  readonly zoomBy: (factor: number) => void;
  readonly reset: () => void;
  /** Se la carta è ingrandita, porta in vista questi punti (centri delle targhe). */
  readonly focus: (points: ReadonlyArray<{ readonly x: number; readonly y: number }>) => void;
}

const FOCUS_MS = 280;
const FOCUS_PAD = 16;

const FULL: View = { cx: MAP_W / 2, cy: MAP_H / 2, k: 1 };

export function useMapZoom(
  svgRef: RefObject<SVGSVGElement | null>,
  enabled: boolean,
  onGestureEnd?: () => void,
): MapZoomControls {
  const view = useRef<View>({ ...FULL });
  const apply = useRef<() => void>(() => undefined);
  const anim = useRef(0);
  const opened = useRef(false);   // prima inquadratura già decisa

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
      if (!opened.current) {
        opened.current = true;
        if (NODE_W / unitsPerPx(svg, 1) < SMALL_NODE_PX) {
          const cs = ZONE_FRAMES.CS;
          if (cs) view.current = { cx: cs.x + cs.width / 2, cy: cs.y + cs.height / 2, k: OPEN_ZOOM };
        }
      }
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
      cancelAnimationFrame(anim.current);   // il dito vince sull'inquadratura automatica
      const p = local(e);
      pointers.set(e.pointerId, p);
      if (pointers.size === 1) {
        // gesto nuovo: un trascinamento precedente senza click (sul touch capita
        // spesso) non deve mangiare questo tocco
        start = p; moved = false; suppressClick = false;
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

  const focus = useCallback((points: ReadonlyArray<{ readonly x: number; readonly y: number }>) => {
    const svg = svgRef.current;
    const from = view.current;
    if (!enabled || !svg || points.length === 0 || from.k <= 1.01 || !svg.clientWidth) return;
    // riquadro delle targhe, con un margine
    const xs = points.map(p => p.x), ys = points.map(p => p.y);
    const x0 = Math.min(...xs) - NODE_W / 2 - FOCUS_PAD, x1 = Math.max(...xs) + NODE_W / 2 + FOCUS_PAD;
    const y0 = Math.min(...ys) - NODE_H / 2 - FOCUS_PAD, y1 = Math.max(...ys) + NODE_H / 2 + FOCUS_PAD;
    const u = unitsPerPx(svg, from.k);
    const vw = svg.clientWidth * u, vh = svg.clientHeight * u;
    const inView = x0 >= from.cx - vw / 2 && x1 <= from.cx + vw / 2 && y0 >= from.cy - vh / 2 && y1 <= from.cy + vh / 2;
    if (inView) return;
    // zoom massimo che contiene il riquadro (mai più vicino di adesso)
    const fitK = Math.max(MAP_W / svg.clientWidth, MAP_H / svg.clientHeight)
      / Math.max((x1 - x0) / svg.clientWidth, (y1 - y0) / svg.clientHeight);
    const to: View = { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, k: Math.max(1, Math.min(from.k, fitK)) };

    cancelAnimationFrame(anim.current);
    if (prefersReducedMotion()) {
      view.current = to; apply.current(); onGestureEnd?.();
      return;
    }
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / FOCUS_MS);
      const e = 1 - (1 - t) ** 3;
      view.current = { cx: from.cx + (to.cx - from.cx) * e, cy: from.cy + (to.cy - from.cy) * e, k: from.k + (to.k - from.k) * e };
      apply.current();
      if (t < 1) anim.current = requestAnimationFrame(step);
      else onGestureEnd?.();
    };
    anim.current = requestAnimationFrame(step);
  }, [svgRef, enabled, onGestureEnd]);

  useEffect(() => () => cancelAnimationFrame(anim.current), []);

  return { zoomBy, reset, focus };
}
