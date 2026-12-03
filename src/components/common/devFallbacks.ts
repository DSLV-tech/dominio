// ─── devFallbacks ─────────────────────────────────────────────────────────────
// Solo in sviluppo: quando un ErrorBoundary ripiega (scontro 2D al posto del
// 3D, plancia di riserva, vita della città spenta…) compare un avviso fisso in
// basso a sinistra, finché non lo si tocca. I ripieghi funzionano così bene
// che un bug può restare nascosto a lungo (l'arena 3D che dal secondo scontro
// passava ai dadi 2D): qui si vede subito. In produzione non fa nulla.
// DOM puro, senza React: deve funzionare anche se l'errore è nel rendering.

const BOX_ID = 'dev-fallbacks';

export function reportFallback(name: string, error: Error): void {
  if (!import.meta.env.DEV || typeof document === 'undefined') return;
  let box = document.getElementById(BOX_ID);
  if (!box) {
    box = document.createElement('div');
    box.id = BOX_ID;
    box.setAttribute('role', 'status');
    box.title = 'Solo in sviluppo · tocca per chiudere';
    Object.assign(box.style, {
      position: 'fixed', left: '8px', bottom: '8px', zIndex: '99999', maxWidth: 'min(420px, calc(100vw - 16px))',
      display: 'grid', gap: '4px', padding: '8px 10px', borderRadius: '8px', cursor: 'pointer',
      background: 'rgba(60, 10, 10, 0.94)', border: '1px solid #ef5a4c', color: '#ffd9d4',
      font: '12px/1.35 ui-monospace, Menlo, monospace', boxShadow: '0 6px 20px rgba(0,0,0,0.5)',
    });
    box.addEventListener('click', () => box?.remove());
    document.body.appendChild(box);
  }
  const line = document.createElement('div');
  line.textContent = `⚠ ripiego «${name}»: ${error.message}`;
  box.appendChild(line);
}
