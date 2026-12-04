# Dominio — migliorie proposte

Raccolte giocando, misurando la UI su 9 dimensioni di schermo (da 320 a 1440 px) e
leggendo il codice. Ordinate per valore. Ogni voce dice **perché**, **dove** e
quanto lavoro chiede (S = poche ore, M = una giornata, L = più giorni).

| # | Miglioria | Valore | Lavoro |
|---|-----------|--------|--------|
| 1 | ~~Salvataggio automatico e «Continua»~~ — fatto | alto | M |
| 2 | ~~Probabilità di vittoria nel pannello d'attacco~~ — fatto | alto | M |
| 3 | Colori delle fazioni leggibili per i daltonici — ✓ fatto | alto | S |
| 4 | ~~Parametri di bilanciamento in un modulo~~ — fatto | alto | S |
| 5 | ~~Lint a zero e controlli automatici a ogni push~~ — fatto | medio | S |
| 6 | ~~Zoom della carta: inquadrare selezione e bersagli~~ — fatto | medio | S |
| 7 | ~~Immagini più leggere e più nitide~~ — fatto | medio | S |
| 8 | ~~Versione del service worker generata dalla build~~ — fatto | medio | S |
| 9 | ~~Ripieghi silenziosi visibili in sviluppo~~ — fatto | medio | S |
| 10 | ~~Test automatici del layout sui telefoni~~ — fatto | medio | M |
| 11 | ~~Online: la partita non si ferma se esce chi ha creato la stanza~~ — fatto | medio | L |
| 12 | ~~Rifiniture (barricata, 320 px, targhe 3D, titolo)~~ — fatto | basso | S |

---

## 1. Salvataggio automatico della partita e «Continua» — alto, M

> **Fatto**: `store/savedGame.ts` + `hooks/useAutosave.ts`, pulsante «Continua» nel titolo.

**Perché.** Una partita locale vive solo in memoria (`gameStore` non ha `persist`).
Basta una ricarica, un crash o il telefono che chiude la scheda in background per
perdere un'ora di gioco. L'online invece rientra già da solo (`dominio.online`).
In sviluppo, poi, ogni ricarica a caldo del motore azzera la partita aperta.

**Come.** Middleware `persist` di Zustand su `gameStore` (solo `game` e
`reinforcementBudget`, con un numero di versione per scartare i salvataggi
incompatibili) e su `storyStore` (Gazzetta, atti già visti). Nella schermata del
titolo un pulsante **«Continua — notte N»** se c'è un salvataggio. Si cancella a fine
partita e con «Abbandona».

## 2. Probabilità di vittoria nel pannello d'attacco — alto, M

> **Fatto**: `engine/odds.ts` (esatto, verificato in `npm run combat`), chip per bersaglio in `hud/AttackPanel`.

**Perché.** Oggi il giocatore sceglie dadi e modalità a sensazione. Un indicatore
tipo «conquista 72% · perdite attese 2,1» rende le decisioni leggibili, aiuta chi
impara e mostra davvero l'effetto delle abilità (Lobbying, Radicamento, Barricata).
È anche uno strumento utile per il lavoro sul bilanciamento.

**Come.** Funzione pura `engine/odds.ts` che calcola la distribuzione esatta degli
esiti (programmazione dinamica sugli stati truppe-attacco × truppe-difesa) usando
le stesse regole di `combat.ts`, compresi i bonus di fazione e la barricata. Test
in `npm run combat` confrontando con una simulazione Monte Carlo. Mostrata in
`hud/AttackPanel` accanto a «1 lancio / A oltranza».

## 3. Colori delle fazioni leggibili per i daltonici — alto, S

> **Fatto**: simbolo della fazione (palazzo, mano, fulmine, stella) sulle targhe 2D e sui gettoni 3D (`common/FactionGlyph`) e nuova tavolozza a croma uguale (OKLCH C 0,14), tinte legate agli stemmi e distinte soprattutto per luminosità: Bianchi `#1987cd`, Mano Nera `#cd5f62`, Strada `#f79559`, Ordine `#40dab2` (`data/factions.ts` con sfondi e testi ricavati dalla stessa tinta, `blender/build_dominio.py`, `truppe.glb` rigenerato). Scelta con ricerca esaustiva: ΔE2000 minimo fra fazioni da 15,7/6,9/12,2/2,6 (normale/deuteranopia/protanopia/tritanopia) a 23,7/16,6/16,8/13,1; contrasto ≥ 4,6:1 sui pannelli; Strada lontana dall'accento `--sodium`.

**Perché.** La Mano Nera è rossa (`#cd4a4a`) e l'Ordine Civico è verde (`#4acd4a`):
è la coppia che chi ha deuteranopia o protanopia (circa 1 uomo su 12) distingue
peggio. Sulla mappa 2D e sulle pedine 3D la fazione si riconosce soprattutto dal
colore.

**Come.** Spostare il verde verso il blu-verde e il rosso verso l'arancio-rosso
mantenendo l'atmosfera (verificare con un simulatore di daltonismo). In più, un
segno non cromatico: un piccolo stemma o un motivo sul bordo delle targhe 2D e
sulla base delle pedine.

## 4. Parametri di bilanciamento in un modulo — alto, S

> **Fatto**: `src/data/balance.ts`; `npm run simulate -- N P --set chiave=valore`.

**Perché.** Durante le prove di bilanciamento il motore ha letto `process.env.K_*`.
In Node (simulazioni) funziona, ma nel browser `process` non esiste e la partita non
partiva più. Il motore gira in entrambi i posti, quindi non deve dipendere da
variabili d'ambiente.

**Come.** `src/data/balance.ts` con le costanti regolabili (bonus di quartiere,
Racket, Lobbying, Barricata…). `scripts/simulate.ts` le può sovrascrivere da riga
di comando (`--racket 3`) prima di lanciare le partite. Il motore importa sempre e
solo `balance.ts`.

## 5. Lint a zero e controlli a ogni push — medio, S

> **Fatto**: lint pulito (altra sessione), `npm run check` e `.github/workflows/check.yml` (attivo dopo il push).

**Perché.** `npm run lint` ha 4 errori vecchi (`BoardEnvironment.tsx` ×2: valore
modificato in un hook; `OwnershipDecal.tsx`: argomento di `useMemo`;
`scripts/story-check.ts`: variabile inutilizzata). Finché il lint non è pulito, gli
errori nuovi si confondono con i vecchi.

**Come.** Correggere i 4 errori. Poi una GitHub Action che a ogni push esegue
`tsc -b`, `lint`, `npm run combat`, `npm run simulate -- 50 4` e `npm run story -- 10 3`.
Avrebbe fermato il caso `process.env` del punto 4 prima del browser.

## 6. Zoom della carta: inquadrare selezione e bersagli — medio, S

> **Fatto**: `useMapZoom.focus`, chiamato da `GameMap` alla scelta del territorio d'attacco o spostamento. Corretto anche un tocco «mangiato» dopo un trascinamento senza click.

**Perché.** Con la carta ingrandita, dopo aver scelto un territorio i bersagli
possono stare fuori dallo schermo e vanno cercati trascinando.

**Come.** In `map/useMapZoom` una funzione `focus(ids)`: quando si seleziona un
territorio ed è attivo lo zoom, la vista scorre in modo morbido per includere il
territorio e i suoi bersagli (rispettando `prefersReducedMotion`). Da provare su un
telefono vero: finora il pizzico è stato verificato con eventi pointer simulati.

## 7. Immagini più leggere e più nitide — medio, S

> **Fatto in parte**: stemmi AVIF ~7 KB (prima 93 KB) e titolo AVIF 51 KB (prima 194 KB), con riserve PNG/JPEG; sfondo del titolo precaricato in `index.html` (solo AVIF, chi non lo legge salta). **Titolo 2K fatto**: nuova versione Gemini a 2752×1536 (`titolo-2k.avif` 99 KB / `.jpg` 510 KB) sugli schermi ≥1440 px o ad alta densità, 1376 px (AVIF 57 KB) altrove; precaricamento con la stessa condizione. Velo e ombre del testo rinforzati: l'incendio nuovo è più luminoso.

**Perché.**
- I 4 stemmi PNG pesano circa 93 KB ciascuno (372 KB in tutto) e compaiono in
  quasi ogni schermata. In WebP scenderebbero a circa 15–25 KB l'uno.
- `titolo.jpg` è largo 1376 px: sugli schermi oltre 1440 px viene ingrandito e si
  sgrana.

**Come.** Esportare gli stemmi in WebP (fondo trasparente) con PNG di riserva.
Rigenerare lo sfondo del titolo a 2K con Gemini e servirlo in AVIF/WebP con
`image-set()`. Il precaricamento del titolo andrebbe in `index.html`.

## 8. Versione del service worker generata dalla build — medio, S

> **Fatto**: plugin `swVersion` in `vite.config.ts`.

**Perché.** Oggi per svuotare le cache bisogna ricordarsi di cambiare a mano
`VERSION` in `public/sw.js`. Se ci si dimentica, chi ha installato la PWA continua a
vedere stemmi e file vecchi.

**Come.** Un piccolo plugin Vite (o uno script dopo la build) che scrive in `sw.js`
l'hash della build come `VERSION`.

## 9. Ripieghi silenziosi visibili in sviluppo — medio, S

> **Fatto**: `ErrorBoundary name=…` + `common/devFallbacks.ts`.

**Perché.** L'arena 3D dello scontro andava in errore dal secondo scontro in poi
(«Modello mancante: Arena») e l'`ErrorBoundary` ripiegava sui dadi 2D senza dire
niente. Il bug è rimasto nascosto a lungo proprio perché il ripiego funzionava bene.

**Come.** In sviluppo (`import.meta.env.DEV`) ogni ripiego (scontro 2D, scena 3D,
vita della città) mostra un avviso visibile, oltre al log in console. In
produzione resta silenzioso.

## 10. Test automatici del layout sui telefoni — medio, M

> **Fatto**: `npm run test:layout` (Playwright, `e2e/layout.spec.ts`) su 320×568, 375×667, 375×812, 667×375, 812×375, 768×1024: titolo, lobby, rinforzi, attacco, scontro, occupazione, cassetto a metà e pieno, spostamento. Segnala comandi fuori schermo, testi tagliati (misurati sui rettangoli del testo, non su `scrollWidth`), pagina che scorre, ripieghi e errori JavaScript. Gira senza WebGL (carta e dadi 2D). Anche in CI dopo la build.

**Perché.** I problemi di layout trovati finora (testi tagliati, intestazione dello
scontro fuori schermo, scheda sopra il cassetto) sono emersi solo misurando a mano.
Ricompaiono facilmente a ogni modifica del CSS.

**Come.** Playwright con 6 dimensioni (320×568, 375×667, 375×812, 667×375,
812×375, 768×1024) e le schermate chiave (titolo, lobby, rinforzi, attacco,
spostamento, scontro, occupazione, cassetto aperto). Lo script di misura usato
durante il controllo responsive (elementi fuori dallo schermo, testi tagliati,
riquadri sovrapposti) diventa l'asserzione: deve restituire una lista vuota.

## 11. Online: la partita non si ferma se esce chi ha creato la stanza — medio, L

> **Fatto**: battito di presenza ogni 15 s (`seen` nella stanza, ora del server); chi muove le CPU è scritto nella stanza (`cpuDriver`) e passa al primo membro presente se tace da 75 s, senza tornare indietro da solo (niente rimbalzi con le schede in background). Anche il turno di un umano assente da 2 minuti lo gioca la CPU finché non torna («fuori linea» nel pannello). Scontri e occupazioni lasciati a metà vengono chiusi da chi subentra. Prove: `npm run test:online` (due schede, chi ha creato la stanza esce a metà del suo turno, la partita arriva al secondo giro) e `npm run rules` (16 operazioni sull'emulatore Firestore). **Da fare**: pubblicare le nuove regole con `npm run deploy`.

**Perché.** I turni delle CPU li esegue il dispositivo di chi ha creato la stanza.
Se quella persona chiude l'app, la partita si ferma al primo turno di una CPU.

**Come.** Passare il ruolo di «chi muove le CPU» al primo membro ancora connesso
(presenza su Firestore con un battito ogni N secondi). Va pensato insieme alla
regola «scrive chi ha il turno» di `onlineStore.ts`.

## 12. Rifiniture — basso, S

> **Fatto**: barricata consigliata (transenna tratteggiata sui due posti migliori, 2D e 3D, stesso punteggio della CPU in `engine/barricade.ts → barricadeSpots`); carta 2D che sui pannelli dove una targa sarebbe sotto i 40 px si apre a ×1,4 sul Centro Storico; atmosfera musicale `prelude` (solo accordi e basso) per titolo, prologo e lobby. Targhe dei quartieri in 3D piazzate da sole (`board3d/zoneLabels.ts`) al posto della tabella `PORTRAIT_EDGE`: proiezione con la camera d'inquadratura, tutte le combinazioni di bordo e spostamento, prima dentro il riquadro poi meno sovrapposizioni. Sovrapposizioni con gettoni e targhe (modello, verificato al pixel contro il DOM): 298×248 da 9 (+1 fuori) a 5; 343×470 da 3 a 1; 368×500 da 2 a 0; desktop invariato (0).

- **Barricata**: oggi il pulsante avvisa se il territorio non confina con
  avversari. Si potrebbero anche evidenziare, nella fase di spostamento
  dell'Ordine, i territori di fronte dove conviene alzarla.
- **Schermi 320×568**: anche con lo zoom la carta parte piccola. Sui pannelli molto
  bassi si potrebbe aprirla già un po' ingrandita (circa ×1,4) sul Centro Storico.
- **Targhe dei quartieri in 3D (telefono in verticale)**: la scelta del bordo est o
  ovest è una piccola tabella fissa (`PORTRAIT_EDGE` in `board3d/ZoneOutline.tsx`).
  Se la città cambia in Blender va ricontrollata; in futuro, posizionamento
  automatico che eviti le sovrapposizioni.
- **Titolo**: musica d'atmosfera dopo il primo tocco, e il pulsante «Continua» del
  punto 1.

## Fuori elenco: illustrazioni del racconto e ritratti — fatto

Sette scene Gemini (tre pagine del prologo, quattro atti) e i ritratti dei quattro capi fazione nel dossier della lobby, nello stile dello sfondo del titolo (`story/StoryArt`, `public/ui/racconto/`, `public/ui/personaggi/`). Scene 45–85 KB in AVIF, ritratti 6–14 KB. Il test del layout misura anche l'interludio su 6 schermi.
