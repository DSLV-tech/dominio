/// <reference lib="dom" />
// ─── Online: la partita continua se esce chi ha creato la stanza ──────────────
// Due schede sul trasporto locale (?rete=locale): chi crea la stanza (A) e un
// amico (B), più una CPU. A esce durante il proprio turno; sull'orologio finto
// di B passano due minuti e mezzo: B deve prendere le CPU, giocare col pilota
// automatico il turno di A, poi il proprio turno torna a B, poi tocca alla CPU,
// poi di nuovo ad A (pilota automatico) e a B nel secondo giro.

import { expect, test, type Page } from '@playwright/test';

interface RoomSnapshot {
  readonly cpuDriver: string | null;
  readonly seats: ReadonlyArray<{ readonly uid: string | null; readonly factionId: string }>;
  readonly game: { readonly round: number; readonly currentPlayerIndex: number } | null;
}

async function roomOf(page: Page, code: string): Promise<RoomSnapshot> {
  return page.evaluate((key) => {
    const room = JSON.parse(localStorage.getItem(key) ?? 'null');
    const state = room?.state ? JSON.parse(room.state) : null;
    return { cpuDriver: room?.cpuDriver ?? null, seats: room?.seats ?? [], game: state?.game ?? null };
  }, `dominio.localroom.${code}`);
}

const SHORT: Record<string, string> = { BIANCHI: 'Bianchi', MANO_NERA: 'Mano Nera', STRADA: 'Strada', ORDINE: 'Ordine' };

/** Turno umano più breve possibile: rinforzi su un territorio, niente attacchi, fine notte. */
async function playQuickTurn(page: Page, faction: string) {
  const toAttack = page.getByRole('button', { name: /All'attacco/ });
  await expect(toAttack).toBeVisible();
  const mine = page.locator(`g.tnode[aria-label*=", ${SHORT[faction]}, "]`).first();
  for (let i = 0; i < 25 && !(await toAttack.isEnabled()); i++) await mine.click();
  await toAttack.click();
  await page.getByRole('button', { name: /Basta attacchi/ }).click();
  await page.getByRole('button', { name: /Chiudi la notte/ }).click();
}

test('la partita continua senza chi ha creato la stanza', async ({ browser }) => {
  test.setTimeout(180_000);
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await context.addInitScript(() => {
    localStorage.setItem('dominio.mapMode', '2D');
    localStorage.setItem('dominio.tutorial', JSON.stringify({ seen: [], enabled: false }));
    localStorage.setItem('dominio.audio', JSON.stringify({ muted: true, music: 0, sfx: 0 }));
    localStorage.setItem('dominio.settings', JSON.stringify({ cpuSpeed: 'fast' }));
  });

  // ── A crea la stanza: 3 giocatori → posto 1 amico, posto 2 CPU ───────────
  const a = await context.newPage();
  await a.goto('/?rete=locale');
  await a.getByRole('button', { name: /Salta il racconto/ }).click();
  await a.getByLabel('Numero di giocatori').getByText('3', { exact: true }).click();
  await a.getByRole('button', { name: /^Online/i }).click();
  const code = (await a.locator('.room__code').textContent())!.trim();
  expect(code).toMatch(/^[A-Z0-9]{4,}$/);

  // ── B entra col link ──────────────────────────────────────────────────────
  const b = await context.newPage();
  await b.clock.install();
  await b.goto(`/?rete=locale&stanza=${code}`);
  await b.getByPlaceholder('Come ti chiami?').fill('Bea');
  await b.getByRole('button', { name: /Entra nella stanza/ }).click();

  await a.getByRole('button', { name: /Inizia la partita/ }).click();
  // l'interludio dell'atto, dove compare
  for (const p of [a, b]) {
    const go = p.getByRole('button', { name: /Scendi in strada/ });
    if (await go.isVisible({ timeout: 3000 }).catch(() => false)) await go.click();
  }
  await expect(b.locator('g.tnode').first()).toBeVisible();

  const start = await roomOf(b, code);
  expect(start.game?.currentPlayerIndex).toBe(0);             // tocca ad A
  const uidA = start.seats[0]!.uid, uidB = start.seats[1]!.uid;
  expect(start.cpuDriver ?? uidA).toBe(uidA);

  // ── A esce a metà del suo turno; per B passano 2 minuti e mezzo ──────────
  await a.close();
  await b.clock.fastForward('02:30');
  await expect(b.getByText(/non risponde/)).toBeVisible({ timeout: 10_000 });
  await expect.poll(async () => (await roomOf(b, code)).cpuDriver, { timeout: 10_000 }).toBe(uidB);
  await expect(b.locator('.tag--away')).toHaveCount(1);       // A segnato «fuori linea»

  // il pilota automatico gioca il turno di A, poi tocca a B
  await expect.poll(async () => (await roomOf(b, code)).game?.currentPlayerIndex, { timeout: 60_000 }).toBe(1);
  await playQuickTurn(b, start.seats[1]!.factionId);

  // la CPU (posto 2), poi di nuovo A col pilota automatico, poi B al secondo giro
  await expect.poll(async () => {
    const g = (await roomOf(b, code)).game;
    return g ? `${g.round}:${g.currentPlayerIndex}` : null;
  }, { timeout: 90_000 }).toBe('2:1');

  await context.close();
});
