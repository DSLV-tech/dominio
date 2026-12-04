/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
// (il codice dentro page.evaluate gira nel browser)
// ─── Layout sui telefoni ──────────────────────────────────────────────────────
// Percorre le schermate chiave (titolo, lobby, interludio, rinforzi, attacco, cassetto,
// scontro, spostamento) su 6 dimensioni e misura il DOM: comandi fuori dallo
// schermo, testi tagliati, pagina che scorre dove non deve, ripieghi degli
// ErrorBoundary. Ogni schermata deve dare una lista di problemi vuota.

import { expect, test, type Page } from '@playwright/test';

const SIZES = [
  { name: '320×568', width: 320, height: 568 },
  { name: '375×667', width: 375, height: 667 },
  { name: '375×812', width: 375, height: 812 },
  { name: '667×375', width: 667, height: 375 },
  { name: '812×375', width: 812, height: 375 },
  { name: '768×1024', width: 768, height: 1024 },
] as const;

/** Problemi di layout visibili ora. `fixedPage`: la pagina non deve scorrere nemmeno in verticale. */
async function layoutProblems(page: Page, fixedPage: boolean): Promise<string[]> {
  return page.evaluate((fixed) => {
    const W = innerWidth, H = innerHeight;
    const out: string[] = [];
    const desc = (el: Element) => {
      const text = (el.getAttribute('aria-label') ?? el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40);
      return `<${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''}> «${text}»`;
    };
    const visible = (el: Element) => {
      const s = getComputedStyle(el), r = el.getBoundingClientRect();
      return s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0.05 && r.width > 1 && r.height > 1;   // 1×1 = solo lettori di schermo
    };
    const scrollParent = (el: Element) => {
      for (let p = el.parentElement; p; p = p.parentElement) {
        const s = getComputedStyle(p);
        if (/(auto|scroll)/.test(s.overflowY + s.overflowX) && (p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1)) return p;
      }
      return null;
    };

    if (document.documentElement.scrollWidth > W + 1) out.push(`la pagina scorre in orizzontale (${document.documentElement.scrollWidth} px)`);
    if (fixed && document.documentElement.scrollHeight > H + 1) out.push(`la pagina scorre in verticale (${document.documentElement.scrollHeight} px)`);
    if (document.getElementById('dev-fallbacks')) out.push(`ripiego: ${document.getElementById('dev-fallbacks')!.textContent}`);

    // comandi e titoli dentro lo schermo (in un contenitore che scorre basta l'orizzontale)
    for (const el of document.querySelectorAll('button, a[href], [role="button"], input, select, h1, h2, h3')) {
      if (!visible(el) || el.closest('svg') || el.closest('.b3d-root')) continue;
      const r = el.getBoundingClientRect();
      const inScroller = !!scrollParent(el);
      if (r.left < -1 || r.right > W + 1 || (!inScroller && (r.top < -1 || r.bottom > H + 1))) {
        out.push(`fuori schermo: ${desc(el)} [${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}×${Math.round(r.height)}]`);
      }
    }

    // testi tagliati senza puntini
    for (const el of document.querySelectorAll('body *')) {
      if (!visible(el) || el.closest('svg')) continue;
      const s = getComputedStyle(el);
      if (![s.overflowX, s.overflow].some(v => v === 'hidden' || v === 'clip') || s.textOverflow === 'ellipsis') continue;
      // si misura il testo vero (non scrollWidth: riflessi e pseudo-elementi decorativi sporgono apposta)
      const box = el.getBoundingClientRect();
      const clipped = [...el.childNodes].some(n => {
        if (n.nodeType !== Node.TEXT_NODE || !n.textContent!.trim()) return false;
        const range = document.createRange();
        range.selectNodeContents(n);
        return [...range.getClientRects()].some(r => r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1);
      });
      if (clipped) out.push(`testo tagliato: ${desc(el)}`);
    }
    return [...new Set(out)];
  }, fixedPage);
}

async function expectClean(page: Page, screen: string, fixedPage = false) {
  await page.waitForTimeout(450);   // animazioni d'ingresso
  expect(await layoutProblems(page, fixedPage), screen).toEqual([]);
}

/** Targhe 2D che si vedono nel riquadro della carta (sui telefoni è ingrandita). */
async function visibleNodes(page: Page, selector: string): Promise<number[]> {
  return page.locator(selector).evaluateAll(nodes => {
    const svg = document.querySelector('.map2d__svg')!.getBoundingClientRect();
    return nodes.flatMap((n, i) => {
      const r = n.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      return cx > svg.left + 10 && cx < svg.right - 10 && cy > svg.top + 10 && cy < svg.bottom - 10 ? [i] : [];
    });
  });
}

/** Clicca la targa visibile che `pick` sceglie fra le etichette (default la prima). */
async function clickNode(page: Page, selector: string, pick: (labels: string[]) => number = () => 0): Promise<boolean> {
  const idx = await visibleNodes(page, selector);
  if (!idx.length) return false;
  const all = page.locator(selector);
  const labels = await Promise.all(idx.map(i => all.nth(i).getAttribute('aria-label').then(l => l ?? '')));
  await all.nth(idx[pick(labels)]!).click();
  return true;
}

const troopsOf = (label: string) => Number(label.match(/(\d+) truppe/)?.[1] ?? 0);
const MINE = 'g.tnode[aria-label*=", Bianchi, "]';

for (const size of SIZES) {
  test(`layout ${size.name}`, async ({ browser }) => {
    const touch = size.width < 1000;
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      isMobile: touch, hasTouch: touch, deviceScaleFactor: 2,
    });
    // carta 2D, niente guida del primo turno, audio spento
    await context.addInitScript(() => {
      localStorage.setItem('dominio.mapMode', '2D');
      localStorage.setItem('dominio.tutorial', JSON.stringify({ seen: [], enabled: false }));
      localStorage.setItem('dominio.audio', JSON.stringify({ muted: true, music: 0, sfx: 0 }));
    });
    const page = await context.newPage();
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));

    await page.goto('/');
    await expect(page.getByRole('button', { name: /Salta il racconto/ })).toBeVisible();
    await expectClean(page, 'titolo');

    await page.getByRole('button', { name: /Salta il racconto/ }).click();
    await expect(page.getByRole('button', { name: /Inizia la partita/i })).toBeVisible();
    await expectClean(page, 'lobby');

    await page.getByRole('button', { name: /Inizia la partita/i }).click();
    // interludio del primo atto, con la sua illustrazione
    await expectClean(page, 'interludio', true);
    await page.getByRole('button', { name: /Scendi in strada/ }).click();
    await expect(page.getByRole('button', { name: /All'attacco/ })).toBeVisible();
    await expectClean(page, 'rinforzi', true);

    // tutti i rinforzi su un territorio, poi all'attacco
    const toAttack = page.getByRole('button', { name: /All'attacco/ });
    for (let i = 0; i < 20 && !(await toAttack.isEnabled()); i++) {
      expect(await clickNode(page, MINE), 'un territorio proprio in vista').toBe(true);
    }
    await toAttack.click();
    await expect(page.getByRole('button', { name: /Basta attacchi/ })).toBeVisible();
    await expectClean(page, 'attacco', true);

    // un attacco: dal territorio con più truppe verso un bersaglio possibile
    await clickNode(page, MINE, labels => labels.reduce((b, l, i) => (troopsOf(l) > troopsOf(labels[b]!) ? i : b), 0));
    if (await clickNode(page, 'g.tnode--attackable')) {
      // sui telefoni il tocco sul bersaglio lancia subito lo scontro
      const combat = page.locator('.combat[role="dialog"]');
      if (await combat.isVisible({ timeout: 1500 }).catch(() => false)) {
        await expectClean(page, 'scontro', true);
        await combat.getByRole('button', { name: /Salta/ }).click({ timeout: 2000 }).catch(() => undefined);
        await combat.locator('.btn--sodium').click();
        await expect(combat).toBeHidden();
        const occupy = page.locator('.occupy[role="dialog"]');
        if (await occupy.isVisible({ timeout: 800 }).catch(() => false)) {
          await expectClean(page, 'occupazione', true);
          await occupy.getByRole('button', { name: 'Occupa' }).click();
        }
      } else {
        await expectClean(page, 'attacco con bersaglio', true);
      }
    }

    // cassetto (solo dove c'è)
    const drawer = page.getByRole('button', { name: /Apri il pannello/i });
    if (await drawer.isVisible().catch(() => false)) {
      await drawer.click();
      await expectClean(page, 'cassetto aperto', true);
      // metà → pieno → chiuso
      const handle = page.locator('.sheet__handle');
      await handle.click();
      await expectClean(page, 'cassetto pieno', true);
      await handle.click();
      await expect(handle).toHaveAttribute('aria-expanded', 'false');
    }

    await page.getByRole('button', { name: /Basta attacchi/ }).click();
    await expectClean(page, 'spostamento', true);

    expect(errors, 'errori JavaScript').toEqual([]);
    await context.close();
  });
}
