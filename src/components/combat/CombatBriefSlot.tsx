// ─── CombatBriefSlot ──────────────────────────────────────────────────────────
// Posto della scheda compatta degli scontri fra CPU: sulla mappa su schermo
// grande, nella fascia sotto la mappa (MapDock) sui telefoni. La scheda la
// disegna CombatModal con un portale; qui il contenitore si registra in uiStore.

import { memo, useLayoutEffect, useRef } from 'react';
import { useUIStore } from '../../store/uiStore';

export const CombatBriefSlot = memo(function CombatBriefSlot() {
  const ref = useRef<HTMLDivElement>(null);
  // effetto di layout: quando si passa da telefono a schermo grande React pulisce
  // lo slot che sparisce prima di registrare quello nuovo
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ui = useUIStore.getState();
    ui.setBriefSlot(el);
    return () => { if (useUIStore.getState().briefSlot === el) useUIStore.getState().setBriefSlot(null); };
  }, []);
  return <div ref={ref} className="brief-slot" />;
});
