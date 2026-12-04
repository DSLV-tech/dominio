# Dominio — note per Claude

Gioco web di strategia territoriale tipo Risiko ambientato a Castelmora (città immaginaria).
Stack: React 19 + TypeScript strict, Zustand, Vite, three.js (@react-three/fiber) per la vista 3D.
Modelli 3D generati da Blender (`blender/`): città/monumenti da `build_dominio.py` + `export_gltf.py`;
truppe, bandiere, dadi e arena da `build_pezzi.py` → `./scripts/models.sh`. Gli stemmi (`public/ui/stemma_*.png`, usati sia nella UI sia nell'arena tramite `combat/ArenaEmblem`) e lo sfondo del titolo sono illustrazioni Gemini (fondo magenta scontornato con ffmpeg). Dopo ogni export comprimere con `./scripts/compress-models.sh` (Draco + weld, stessa quantizzazione di Blender; `models.sh` lo fa già). Game design completo in `../GDD_Dominio.md`.

## Parti da qui: grafo Graphify
Prima di esplorare i file, leggi `graphify-out/GRAPH_REPORT.md` (nodi centrali, comunità, struttura).
Per domande mirate usa il grafo invece di rileggere tutto:
- `graphify query "domanda"` · `graphify explain "useGameStore"` · `graphify path "A" "B"`
Dopo modifiche al codice aggiorna il grafo: `./scripts/graph.sh` (nessuna API key necessaria).

## Architettura
- `src/engine/` regole pure (combattimento, rinforzi, vittoria, eventi, CPU, `narrative.ts`)
- `src/store/` Zustand: `gameStore` (stato di gioco), `uiStore` (selezioni, schede, toast), `storyStore` (Gazzetta, interludi)
- `src/hooks/` `useAIPlayer` (turni CPU, in pausa durante gli interludi), `useStoryDirector` (gameStore → motore narrativo → Gazzetta), `useTerritoryInteraction` (click condivisi 2D/3D)
- `src/components/` `hud/` (PhaseBar, Sidebar a schede, PlayerPanel, GuidePanel), `story/` (Prologo, ActInterlude, ChroniclePanel, TerritoryInfoCard), `board3d/`, `map/` (2D SVG), `modals/`, `setup/`
- `src/audio/` audio sintetizzato con Web Audio (nessun file): `engine.ts` (singleton `audio.play('clash')`, `audio.setMood('combat')`), `sfx.ts` (catalogo effetti), `music.ts` (colonna sonora generativa a strati). Preferenze in `store/audioStore.ts` (localStorage); `hooks/useGameAudio.ts` collega gameStore → suoni e sblocca l'AudioContext al primo gesto.
- `src/components/combat/` scontro: `CombatArena3D` (piazza 3D, dadi che atterrano sulla faccia decisa dalle regole, carica, cadute, scintille), `CombatDice2D` (riserva senza WebGL), `combatView.ts` (PendingAttack → vista), scaletta in `src/data/combatTimeline.ts`. La fase corrente va in `uiStore.combatStage`: la CPU aspetta l'esito prima di proseguire.
- `src/components/cards/` mano di carte: `TerritoryCardView` (insegna SVG per grado: bronzo/argento/oro), `EventCardView` (dispaccio), `SetBonusBar`, `useCardTilt` (tilt 3D via custom properties, niente re-render), metadati in `cardMeta.ts`; stili in `src/styles/cards.css`.
- Animazioni mappa 3D: volo d'ingresso in `CameraRig`, sollevamento hover + `ConquestPulse` in `Territory3D`, colori che sfumano in `HexBase`, archi animati in `ConnectionArcs`, braci e bagliore in `BoardEnvironment`. Tutte rispettano `prefersReducedMotion()` (`components/common/motion.ts`).
- Vita della città (`board3d/ambient/`, puramente decorativa, con ErrorBoundary propria): `Traffic` (auto in InstancedMesh sulle strade di `src/data/traffic.json`), `Boats` (rotte in `src/data/ambient.ts`), `Lighthouse`, `Gulls`. Le strade sono cotte in `citta.glb`: se cambia la mappa in Blender rigenera i tracciati con `npm run traffic`.
- Mappa 2D (`components/map/`): geometria in `layout2d.ts` (cornici delle zone ricavate da `svgPosition`, strade curve calcolate attorno ai territori); `svgBounds` delle zone serve solo a `board3d/ZoneOutline`.
- Cornice "DOMINIO" della plancia: `useBoardModels.prepareModel` rende opachi i fianchi della vasca del mare e abbassa il filetto d'oro (niente riflesso/sfarfallio sul bordo).
- Profondità UI: token `--bevel`, `--sunken`, `--shadow-s/m`, `--surface-1/2/3` in `src/index.css`; usarli invece di fondi piatti.
- Stili: CSS globale con token in `src/index.css`; componenti in `src/styles/ui.css` e `src/styles/story.css`. Niente colori sparsi: usare le variabili (`--ink-*`, `--sodium`, `--paper`, `--phase-*`).

## Attacco
`gameStore.attackTerritory(order: AttackOrder)`: dadi scelti, modalità `single`/`blitz` (`engine/combat.ts → resolveAttackOrder`).
Preferenze in `uiStore.attackPrefs` (localStorage `dominio.attack`), pannello `hud/AttackPanel`. Il pannello mostra per ogni bersaglio la probabilità esatta di conquista con le scelte attuali (`engine/odds.ts → attackOdds`, stesse regole di `combat.ts`: bonus di difesa condiviso in `defenseBonus`; verificata contro Monte Carlo in `npm run combat`); con un lancio che non può conquistare mostra lo scambio atteso (perdite tue / loro). Dopo una conquista umana
`pendingOccupation` + `occupy(n)` (`modals/OccupyDialog`). La tregua è verificata in `validateAttack`. Rappresaglia: `RAPPRESAGLIA_READY` → `RAPPRESAGLIA_TARGET` (primo lancio senza perdite). Spostamento: `GameState.movementRule` (`adjacent`/`chain`, scelto in lobby), `engine/movement.ts`.

## Eventi, CPU, grafica, guida
- Barricata (Ordine Civico): regole in `engine/barricade.ts` (costo 1, una per turno nello spostamento, una per quartiere, +1 ai dadi di difesa in `combat.ts`, +1 rinforzo ciascuna in `reinforcements.ts`); posti migliori in `barricadeSpots` (CPU `ai.ts → aiChooseBarricade` prende il primo, la mappa segna i primi due con una transenna tratteggiata via `useTerritoryInteraction.barricadeHints`); pulsante in `hud/PhaseBar`, suggerimento in `phaseMeta.phaseHint`; segno sulla mappa con `common/BarricadeIcon` (2D `TerritoryNode`, 3D `TerritoryBadge`). Bilanciamento verificato con `npm run simulate -- 600 4`.
- Bilanciamento fazioni (~25% di vittorie ciascuna a 4 CPU): `reinforcements.ts → factionBonus` (Racket solo col Porto completo; Roccaforte +1 a Bianchi/Ordine con ≥2 territori di casa) e Radicamento della Strada in `combat.ts` (Suburbia Est + PN4). I risultati di `simulate` sono per fazione e posto: sommare per fazione, servono migliaia di partite (±1%).
- Eventi con bersaglio: `engine/events.ts → getEventTargets`, `uiStore.eventTargeting`, `cards/EventTargetBar`; la CPU gioca via `ai.ts → aiChooseEvent`; Gazzetta: `GameState.lastEvent` → beat `EVENT`.
- Turno CPU: `store/settingsStore` (velocità, camera), `uiStore.cameraFocus/traces/turnRecap`, `engine/recap.ts`, `hud/TurnRecap`.
- Possesso: `engine/reinforcements.ts → controlledZones`, `board3d/OwnershipDecal`, `board3d/ZoneOutline`.
- Cielo: `data/sky.ts` + `BoardEnvironment` (SkyDirector); valori condivisi per frame in `board3d/skyRuntime.ts`. Qualità: `board3d/graphics.ts` (`useGraphicsBudget`).
- Mobile: `hud/BottomSheet` sotto i 768 px o con telefono in orizzontale (`hooks/useIsNarrow`, stessa condizione in `styles/mobile.css`). `styles/mobile.css` (importato per ultimo) tiene la partita a schermo intero senza scroll di pagina, compatta topbar/barra del turno e i pannelli sulla mappa, scontro su due colonne in orizzontale, carta 2D con zoom (`map/useMapZoom`: si apre intera, pizzico/trascina/doppio tocco su zona vuota, pulsanti + − e «tutta la città»; tocco su una targa = selezione, il click dopo un trascinamento è annullato). La camera 3D (`board3d/cameraView.ts`, usata da `CameraRig`) nei pannelli verticali gira di 90° (porto in basso), guarda il centro dei territori e si allontana quanto basta a inquadrarli con le targhe; in orizzontale (pannello molto largo) conta anche l'altezza; si reinquadra quando cambia la distanza necessaria (rotazione del telefono). Le targhe dei quartieri in 3D si piazzano da sole (`board3d/zoneLabels.ts → useLabelPlacements`): gettoni e bordi delle zone proiettati con la camera d'inquadratura (`framingCamera`), si provano tutti i posti (bordo sopra/sotto la zona sullo schermo, a metà o spostato di un terzo) e si sceglie la combinazione dentro il riquadro con meno sovrapposizioni; le larghezze delle targhe sono misurate da `attack.css` (se cambia il carattere, ritararle). Nei nomi della mappa 2D il colore è inline (`TerritoryNode`, Safari iOS). `board3d.css` arriva dopo `mobile.css` (chunk a richiesta): per sovrascriverlo serve più specificità (`.stage .b3d-root`). Sui telefoni i riquadri che su desktop galleggiano sulla mappa (scheda territorio, pannello d'attacco compatto, carte evento, riepilogo CPU, guida, suggerimento di fase) stanno in `hud/MapDock`, fascia ad altezza fissa sotto la mappa (a destra in orizzontale) che mostra un riquadro alla volta: non coprono mai i territori e la mappa non si sposta. Schermi bassi (telefono in orizzontale): blocco in fondo a `mobile.css` che compatta prologo, interludi, prima pagina finale, lobby e mette il cassetto su due colonne. Lobby sul telefono (`setup/SetupScreen`, `useIsNarrow` → `.lobby--compact`): tutta in uno schermo senza scorrere; righe giocatore compatte (`PlayerRow`), un solo `FactionPicker` e un solo `Dossier` per la riga selezionata; il dossier mostra fazione e abilità e apre il resto a richiesta, ed è l'unica parte che scorre se manca spazio. Toccare la fazione di un altro giocatore la scambia (`applyPatch`).
- PWA: `public/manifest.webmanifest`, icone in `public/icons/` (sorgente `public/favicon.svg`), service worker `public/sw.js` (`VERSION` la scrive la build: hash del contenuto, plugin `swVersion` in `vite.config.ts`), registrazione e prompt d'installazione in `src/pwa/install.ts`, invito in lobby `setup/InstallHint`. Il service worker è attivo solo nella build (`npm run build && npm run preview`).
- Guida del primo turno: `store/tutorialStore`, `data/coach.ts`, `hud/CoachMark`.
- Salvataggio della partita locale: `store/savedGame.ts` (localStorage `dominio.partita`, `VERSION` da alzare se `GameState` cambia forma) scritto da `hooks/useAutosave` (ritardo 400 ms + subito su `pagehide`/scheda nascosta; mai online; cancellato a fine partita o con «Abbandona»). «Continua» nel titolo → `continueSavedGame` ripristina prima la Gazzetta (`storyStore.restore`) e poi il gioco: `useStoryDirector` riconosce la partita ripresa (`storyStore.gameId`) e non la riracconta. Memoria anti-ripetizione (`seen`) e numerazione articoli (`nextSerial`) stanno in `storyStore`.

## Online (`src/online/`)
Partita con amici via link. Una stanza = un documento (`rooms/{CODICE}` su Firestore) con posti (`seats`: host/friend/cpu, posto i = `game.players[i]`), `members` e lo stato completo in JSON (`state`, `version`).
- Sincronizzazione in `onlineStore.ts`: **scrive chi ha il turno**. Il dispositivo che fa agire il giocatore di turno (l'umano seduto lì; per le CPU chi ha creato la stanza) esegue il motore e i dadi e scrive `{game, reinforcementBudget}` con versione crescente (modifiche raggruppate ogni 400 ms); gli altri applicano ogni versione nuova al gameStore e guardano. Il motore non deve diventare deterministico.
- Chi agisce: `control.ts` (funzioni pure) + `useControl.ts` (hook). L'interfaccia usa `useLocalTurn()` al posto di `!player.isAI`; la mano di carte mostra `useViewerId()`; `useAIPlayer` gira solo se `useAutopilot()` (CPU, o umano assente, mosso da questo dispositivo); nello scontro di un altro dispositivo niente «Continua» (`useDrivesCurrent`).
- Presenza: ogni dispositivo batte ogni 15 s (`transport.touch` → `seen[uid]`, ora del server su Firebase) e subito quando torna in primo piano. Le CPU le muove `cpuDriver` (all'inizio chi ha creato la stanza): se tace da più di 75 s (`STALE_MS`, misurato rispetto al battito più recente, non all'orologio locale) il primo membro presente le prende (`shouldClaimCpu` → `transport.claimCpu`) e le tiene, niente ritorno automatico. Un umano assente da più di 2 minuti (`AWAY_MS`) gioca col pilota automatico da chi muove le CPU finché non torna; nel pannello fazioni compare «fuori linea». Se una scrittura viene rifiutata e non tocca più a noi, vale lo stato della stanza.
- Trasporti (`types.ts → RoomTransport`): `firebaseTransport` (Auth anonima + Firestore, SDK caricato a richiesta) se `.env.local` è configurato; `localTransport` (localStorage + BroadcastChannel tra schede) in sviluppo senza configurazione o con `?rete=locale`.
- Schermate: lobby → «Online» (`SetupScreen.handleOnline`: gli altri umani diventano posti per amici; se non ce ne sono, il giocatore 2) → `online/RoomScreen` (codice, link, posti) ; invito `?stanza=CODICE` → `online/JoinScreen`. Rientro automatico dopo una ricarica (localStorage `dominio.online`).
- Firebase: `firebase.json` (hosting di `dist/` + regole), `firestore.rules`, `.env.example`. Prima volta `./scripts/firebase-setup.sh` (progetto, app web, `.env.local`, Firestore, accesso anonimo, pubblicazione); poi `npm run deploy`.

## Storia: "La Notte Lunga di Castelmora"
Apertura: `story/TitleScreen` (sfondo Gemini in due misure: `public/ui/titolo.{avif,jpg}` 1376 px e `titolo-2k.*` 2752 px per schermi ≥1440 px o ad alta densità, scelta in `story.css → .title__art` e stessa condizione nel precaricamento di `index.html`; stemmi; `storyStore.titleDone`; sopra l'immagine il loop `public/ui/titolo.mp4`, 7,5 s muto, fatto con Google Flow usando `titolo-2k.jpg` sia come primo sia come ultimo fotogramma e giunzione sfumata con ffmpeg, componente `TitleLoop`; non parte se l'utente vuole meno animazioni o ha attivo il risparmio dati; `sw.js` non mette in cache gli `.mp4`) → prologo → lobby; «Salta il racconto» va dritto in lobby.
Illustrazioni (Gemini, stesso stile del titolo, AVIF + JPEG): scene in `public/ui/racconto/` (`prologo-1…3`, `atto-1…4`, 1376×768, campo `image` di `StoryPage`/`StoryAct`) e ritratti dei capi in `public/ui/personaggi/` (320×320, `FactionLore.portrait`, nel dossier della lobby). Componente `story/StoryArt`: spazio riservato, dissolvenza a caricamento, sparisce se il file manca; nascoste sugli schermi bassi (`mobile.css`).
Contenuti in `src/data/story.ts`: prologo (3 pagine), 4 atti per turno (1, 3, 5, 7) con indizi sul mistero
dell'incendio, dossier delle fazioni (leader, motto, movente, segreto, forme grammaticali), riga di racconto
per ogni territorio, 12 epiloghi (fazione × condizione di vittoria).
`engine/narrative.ts`: `detectStoryBeats(prev, next)` → `filterNewsworthy` (anti-ripetizione) → `beatToDispatch`.

## Bilanciamento, controlli, ripieghi
- Numeri regolabili delle regole in `src/data/balance.ts` (`BALANCE`); prove senza toccare il motore: `npm run simulate -- 2000 4 --set racket=2`.
- `npm run check`: tipi, lint, combattimento (con probabilità), simulazione, narrativa; lo esegue `.github/workflows/check.yml` a ogni push.
- `ErrorBoundary` con `name`: in sviluppo ogni ripiego compare come avviso rosso in basso a sinistra (`common/devFallbacks.ts`).
- Fazione riconoscibile senza colori: `common/FactionGlyph` (palazzo, mano, fulmine, stella) sulle targhe 2D (`TerritoryNode`) e sui gettoni 3D (`TerritoryBadge`). Stemmi dell'interfaccia in AVIF con PNG di riserva (`EMBLEM_AVIF_URLS`, `FactionEmblem` con `<picture>`); l'arena 3D usa i PNG.

## Comandi
- `npm run dev` · `npm run build` · `npm run lint`
- `npm run simulate -- 20 4` partite CPU vs CPU (verifica che finiscano)
- `npm run story -- 30 3` verifica narrativa (articoli generati, grammatica, epiloghi)
- `npm run combat` verifica deterministica del motore di combattimento (blitz, tregua) e delle probabilità
- `npm run check` tutti i controlli insieme (come la CI)
- `npm run test:layout` layout sui telefoni con Playwright (`e2e/layout.spec.ts`, 6 dimensioni, senza WebGL); la CI lo esegue dopo la build
- `npm run traffic` rigenera i tracciati delle auto da `citta.glb` (dopo modifiche alla mappa in Blender)
- `npm run deploy` ricompila e pubblica su Firebase Hosting (dopo `./scripts/firebase-setup.sh`)
- Prova online senza Firebase: `npm run dev`, due schede su `http://localhost:5173/?rete=locale`, «Online» nella prima e link d'invito nella seconda
- `npm run test:online` chi ha creato la stanza esce a metà turno e la partita continua (Playwright, trasporto locale, orologio finto)
- `npm run rules` prova le regole di `firestore.rules` sugli emulatori di Auth e Firestore (progetto demo, serve Java); dopo averle cambiate pubblicarle con `npm run deploy`

## Preferenze
Rispondere in italiano. Modifiche mirate e incrementali, niente rifacimenti totali.
