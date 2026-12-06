<p align="center">
  <img src="./assets/readme/hero.webp" width="100%" alt="Dominio, La Notte Lunga di Castelmora: gioco di strategia territoriale per 2–4 giocatori con quattro fazioni in una città che brucia">
</p>

<p align="center">
  <a href="https://dominio-tau.vercel.app"><b>Gioca nel browser →</b></a>
  &nbsp;·&nbsp; React 19 · three.js · TypeScript &nbsp;·&nbsp; si installa come app (PWA)
</p>

<p align="center">
  <img src="./assets/readme/citta.webp" width="100%" alt="Primo piano della città 3D: truppe sui piedistalli dei territori del Centro Storico, case dai tetti rossi e la sopraelevata">
</p>

**Dominio** è un gioco di conquista a turni ambientato a Castelmora, città immaginaria rimasta senza sindaco dopo un incendio. Quattro fazioni si spartiscono venti territori divisi in cinque quartieri, con i dadi, le carte e qualche colpo basso. Intanto la Gazzetta racconta la partita notte dopo notte e, atto dopo atto, chiarisce chi ha appiccato il fuoco.

<p align="center">
  <img src="./assets/readme/vetrina.webp" width="100%" alt="Schermate del gioco: plancia 3D con la Gazzetta, mano di carte territorio ed evento, arena dello scontro con i dadi, mappa 2D dei quartieri">
</p>

## Cosa c'è dentro

- **Città 3D o mappa 2D.** La città è modellata in Blender, con traffico, barche, gabbiani e un cielo che cambia nel corso della notte. La mappa 2D tiene le stesse regole senza bisogno di WebGL.
- **Scontri nell'arena.** I dadi atterrano sulla faccia decisa dalle regole e le squadre caricano. Prima di attaccare, il pannello mostra la probabilità esatta di conquista.
- **Carte.** Le carte territorio si incassano a set per avere rinforzi. Le carte evento (proteste, blackout, tregue, retate) si giocano sui rivali.
- **Una storia che segue la partita.** Ci sono un prologo, quattro atti con gli indizi sull'incendio, gli articoli della Gazzetta scritti a partire dalle mosse vere e dodici epiloghi, uno per ogni coppia fazione e vittoria.
- **Avversari CPU** che rinforzano, attaccano, occupano e giocano le carte. I loro turni si possono seguire con calma o mandare avanti veloce.
- **Online con gli amici** grazie a un link d'invito. Se qualcuno si disconnette, la partita continua: il suo posto passa al pilota automatico finché non rientra.
- **Telefono e tablet**, in verticale e in orizzontale, con la partita salvata in automatico.

<p align="center">
  <img src="./assets/readme/personaggi.webp" width="100%" alt="Le quattro fazioni e i loro capi: Ettore Malaspina dei Colletti Bianchi, Rosaria Calò della Mano Nera, Nico Ruggine Ferraris dei Figli della Strada, Adele Ventura dell'Ordine Civico">
</p>

| Fazione | Abilità | Base |
| --- | --- | --- |
| **I Colletti Bianchi** | *Lobbying*: un dado in più contro i territori vicini al Centro Storico | Centro Storico |
| **La Mano Nera** | *Racket*: una truppa in più a ogni set di carte incassato, se tiene tutto il Porto | Porto Vecchio |
| **I Figli della Strada** | *Radicamento*: +1 ai dadi di difesa nella Suburbia Est e al Raccordo Nord | Suburbia Est |
| **L'Ordine Civico** | *Barricata*: trasforma una truppa in una barricata (+1 in difesa, +1 rinforzo) | Colline Residenziali |

Le fazioni sono bilanciate con migliaia di partite simulate fra CPU, in cui ciascuna vince circa un quarto delle volte.

## Come si gioca

<p align="center">
  <img src="./assets/readme/turno.svg" width="100%" alt="Il turno ha tre fasi: rinforzi, attacco e spostamento. Si vince in tre modi: dominio totale, controllo politico o eliminazione">
</p>

Ogni turno ha tre fasi:

1. **Rinforzi**: ricevi una truppa ogni tre territori (almeno tre), più il bonus dei quartieri che tieni interi e i set di carte che incassi.
2. **Attacco**: attacchi con fino a tre dadi contro due, con un solo lancio o fino alla conquista.
3. **Spostamento**: muovi le truppe verso un territorio vicino oppure lungo una catena di territori tuoi (si sceglie nella lobby).

Per vincere puoi prendere **tutti i 20 territori**, oppure tenere **3 quartieri interi e Piazza Grande per 2 turni di fila**, oppure restare **l'ultima fazione in strada**.

## Avvio

```bash
npm install
```

```bash
npm run dev
```

Il gioco si apre su `http://localhost:5173`. Per provare la partita online senza Firebase, apri due schede su `http://localhost:5173/?rete=locale`, premi «Online» nella prima e incolla il link d'invito nella seconda.

<details>
<summary><b>Altri comandi</b></summary>

| Comando | A cosa serve |
| --- | --- |
| `npm run build` | build di produzione, con il service worker |
| `npm run check` | tipi, lint, motore di combattimento, simulazione e narrativa (lo stesso controllo della CI) |
| `npm run simulate -- 2000 4` | partite CPU contro CPU con i risultati per fazione; `--set racket=2` per provare valori diversi |
| `npm run combat` | verifica deterministica dei dadi e delle probabilità |
| `npm run story -- 30 3` | articoli generati, grammatica ed epiloghi |
| `npm run test:layout` | layout su sei misure di telefono e tablet (Playwright) |
| `npm run test:online` | chi ha creato la stanza esce a metà turno e la partita continua |
| `npm run deploy` | pubblicazione su Firebase Hosting (dopo `./scripts/firebase-setup.sh`) |

</details>

<details>
<summary><b>Come è fatto</b></summary>

```text
src/engine/      regole pure: combattimento, rinforzi, vittoria, eventi, CPU, narrativa
src/store/       stato con Zustand: partita, interfaccia, Gazzetta
src/components/  plancia 3D, mappa 2D, arena, carte, racconto, HUD
src/audio/       effetti e musica sintetizzati con Web Audio, senza file audio
src/online/      stanze su Firestore: scrive solo il dispositivo di chi ha il turno
blender/         script che generano città, truppe, dadi e arena
```

I numeri delle regole stanno in `src/data/balance.ts`, i testi del racconto in `src/data/story.ts`.

</details>
