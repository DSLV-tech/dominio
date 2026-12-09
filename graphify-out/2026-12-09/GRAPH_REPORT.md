# Graph Report - dominio-game  (2026-12-09)

## Corpus Check
- 183 files · ~119,270 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1307 nodes · 3322 edges · 84 communities (64 shown, 20 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.54)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c68fbfda`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout2d.ts
- Dominio — migliorie proposte
- MusicDirector
- constants.ts
- types/index.ts
- zoneLabels.ts
- compilerOptions
- compilerOptions
- package.json
- devDependencies
- CardHandPanel.tsx
- dependencies
- scripts
- README.md
- engine/index.ts
- tsconfig.json
- graph.sh
- SetupScreen.tsx
- MapDock.tsx
- narrative.ts
- data/index.ts
- Territory3D.tsx
- Traffic.tsx
- App.tsx
- arenaLayout.ts
- CombatArena3D.tsx
- CombatModal.tsx
- traffic.ts
- GameBoard3D.tsx
- storyStore.ts
- engine.ts
- GameMap.tsx
- PhaseBar.tsx
- types.ts
- sfx.ts
- AudioEngine
- CombatDie.tsx
- useControl.ts
- ZoneOutline.tsx
- Sidebar.tsx
- EventTargetDialog.tsx
- RoomTransport
- TroopFigures.tsx
- useAIPlayer.ts
- install.ts
- PlayerPanel.tsx
- useStageCursorSide.ts
- CombatDice2D.tsx
- Dominio — note per Claude
- audioStore.ts
- firebaseTransport.ts
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- settingsStore.ts
- music.ts
- onlineStore.ts
- @eslint/js
- savedGame.ts
- AttackPanel.tsx
- combat-check.ts
- ai.ts
- eslint-plugin-react-hooks
- compress-models.sh
- RoomScreen.tsx
- gameStore.ts
- globals
- layout.spec.ts
- events.ts
- rules-check.ts
- @types/three
- JoinScreen.tsx
- reinforcements.ts
- online.spec.ts
- victory.ts
- @playwright/test
- @types/node
- typescript
- vite
- @vitejs/plugin-react
- barricade.ts

## God Nodes (most connected - your core abstractions)
1. `TerritoryId` - 75 edges
2. `useGameStore` - 41 edges
3. `GameState` - 40 edges
4. `FactionId` - 39 edges
5. `PlayerId` - 32 edges
6. `useUIStore` - 27 edges
7. `TERRITORY_DEFINITIONS` - 26 edges
8. `FACTION_DEFINITIONS` - 22 edges
9. `compilerOptions` - 21 edges
10. `useStoryStore` - 20 edges

## Surprising Connections (you probably didn't know these)
- `RoadOut` --references--> `TerritoryId`  [EXTRACTED]
  scripts/traffic.ts → src/types/map.ts
- `Case` --references--> `TerritoryId`  [EXTRACTED]
  scripts/combat-check.ts → src/types/map.ts
- `Case` --references--> `FactionId`  [EXTRACTED]
  scripts/combat-check.ts → src/types/player.ts
- `phaseOf()` --references--> `TerritoryId`  [EXTRACTED]
  src/components/board3d/Territory3D.tsx → src/types/map.ts
- `LighthouseProps` --references--> `Vec3`  [EXTRACTED]
  src/components/board3d/ambient/Lighthouse.tsx → src/types/board3d.ts

## Import Cycles
- None detected.

## Communities (84 total, 20 thin omitted)

### Community 0 - "layout2d.ts"
Cohesion: 0.05
Nodes (46): HtmlPortalContext, StableHtml(), StableHtmlProps, TerritoryBadge, TroopDeltaChip(), Z_IDLE, Z_NAMED, BarricadeGlyph (+38 more)

### Community 1 - "Dominio — migliorie proposte"
Cohesion: 0.13
Nodes (14): 10. Test automatici del layout sui telefoni — medio, M, 11. Online: la partita non si ferma se esce chi ha creato la stanza — medio, L, 12. Rifiniture — basso, S, 1. Salvataggio automatico della partita e «Continua» — alto, M, 2. Probabilità di vittoria nel pannello d'attacco — alto, M, 3. Colori delle fazioni leggibili per i daltonici — alto, S, 4. Parametri di bilanciamento in un modulo — alto, S, 5. Lint a zero e controlli a ogni push — medio, S (+6 more)

### Community 3 - "constants.ts"
Cohesion: 0.14
Nodes (18): CameraRig, IntroState, SavedView, UP, cameraView, CITY_CENTER, fitDistance(), OFFSET_LENGTH (+10 more)

### Community 4 - "types/index.ts"
Cohesion: 0.06
Nodes (84): Case, ConnectionArcsProps, FlowingArc, FlowingArcProps, Territory3DProps, TerritoryBadgeProps, ZoneOutlineProps, Props (+76 more)

### Community 5 - "zoneLabels.ts"
Cohesion: 0.19
Nodes (15): framingCamera(), isPortraitView(), BADGE_OFFSET, Box, clearance(), inside(), LABEL, LabelEdge (+7 more)

### Community 6 - "compilerOptions"
Cohesion: 0.07
Nodes (27): DOM, DOM.Iterable, src, vite/client, compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx (+19 more)

### Community 7 - "compilerOptions"
Cohesion: 0.08
Nodes (24): e2e, node, playwright.config.ts, vite.config.ts, compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib (+16 more)

### Community 8 - "package.json"
Cohesion: 0.40
Nodes (4): name, private, type, version

### Community 9 - "devDependencies"
Cohesion: 0.10
Nodes (21): draco3dgltf, eslint, eslint-plugin-react-refresh, @gltf-transform/core, @gltf-transform/extensions, devDependencies, draco3dgltf, eslint (+13 more)

### Community 10 - "CardHandPanel.tsx"
Cohesion: 0.08
Nodes (27): AppCrash(), CardHand, EMPTY_HAND, CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet() (+19 more)

### Community 11 - "dependencies"
Cohesion: 0.13
Nodes (15): firebase, dependencies, firebase, react, react-dom, @react-three/drei, @react-three/fiber, three (+7 more)

### Community 12 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, check, combat, deploy, dev, lint, preview (+6 more)

### Community 13 - "README.md"
Cohesion: 0.50
Nodes (3): Avvio, Come si gioca, Cosa c'è dentro

### Community 14 - "engine/index.ts"
Cohesion: 0.22
Nodes (20): AttackOrderContext, AttackValidationResult, clampAttackDice(), CombatRoll, defenseBonus(), MAX_BLITZ_ROUNDS, maxAttackDice(), maxDefendDice() (+12 more)

### Community 17 - "SetupScreen.tsx"
Cohesion: 0.10
Nodes (25): applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName(), Dossier, DossierProps (+17 more)

### Community 18 - "MapDock.tsx"
Cohesion: 0.28
Nodes (6): CombatBriefSlot, AttackPanel, CoachMark, MapDock, PhaseHint, waitingLabel()

### Community 19 - "narrative.ts"
Cohesion: 0.09
Nodes (31): GuidePanel, ZONE_ORDER, COACH_STEPS, CoachContext, CoachStep, actForRound(), EVENT_ARTICLES, STORY_ACTS (+23 more)

### Community 20 - "data/index.ts"
Cohesion: 0.07
Nodes (41): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId() (+33 more)

### Community 21 - "Territory3D.tsx"
Cohesion: 0.11
Nodes (18): ConquestPulse, ConquestPulseProps, HEX_RADIUS, HEX_SKIRT_DEPTH, HEX_TOP_RADIUS, NEUTRAL_COLOR, PAVING_COLOR, VARIANT_RING (+10 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.06
Nodes (44): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, CityLife (+36 more)

### Community 23 - "App.tsx"
Cohesion: 0.10
Nodes (24): App(), GameBoard3D, GameScreen(), loadBoard3D(), MAP_MODES, MAP_MODES_SHORT, ConfirmDialog(), ConfirmDialogProps (+16 more)

### Community 24 - "arenaLayout.ts"
Cohesion: 0.10
Nodes (29): ArenaEmblem(), ArenaEmblemProps, collectMaterials(), CombatClock, DIE_COLUMN_X, DIE_SIZE, dieRestPosition(), dieRowZ() (+21 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.12
Nodes (16): addTrauma(), impactFeel, CombatClockRef, CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), ClockDriverProps (+8 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.12
Nodes (21): buildCombatView(), diceVerdicts(), hasWebGL(), BlitzSummary, CombatArena3D, CombatBrief, CombatModal, CombatSequence() (+13 more)

### Community 27 - "traffic.ts"
Cohesion: 0.09
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.22
Nodes (11): src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, GameBoard3D(), budgetFor(), HIGH, isConstrainedDevice() (+3 more)

### Community 29 - "storyStore.ts"
Cohesion: 0.16
Nodes (13): CONDITION_LABELS, VictoryModal, ChroniclePanel, DispatchItem, TONE_LABEL, PrologueScreen(), StoryArt, StoryArtProps (+5 more)

### Community 30 - "engine.ts"
Cohesion: 0.20
Nodes (11): audio, AudioContextCtor, getAudioContextCtor(), Graph, isIOS(), makeSilentWavUrl(), NavigatorWithSession, perceptual() (+3 more)

### Community 31 - "GameMap.tsx"
Cohesion: 0.13
Nodes (21): BoardScene(), TERRITORY_IDS, ZONE_IDS, ConnectionArcs, territoriesBeforeAttack(), Backdrop, Cartouche, GameMap() (+13 more)

### Community 32 - "PhaseBar.tsx"
Cohesion: 0.17
Nodes (13): TroopStepper, TroopStepperProps, BarricadeButton, FastForward, PhaseBar, PhaseStepper, TurnIdentity, canStillBarricade() (+5 more)

### Community 33 - "types.ts"
Cohesion: 0.15
Nodes (18): getChannel(), localListeners, localTransport, read(), RoomMessage, write(), FACTIONS, isRecord() (+10 more)

### Community 35 - "sfx.ts"
Cohesion: 0.24
Nodes (9): bell(), brass(), midi(), NoiseSpec, playSfx(), SFX, SfxFn, tone() (+1 more)

### Community 36 - "AudioEngine"
Cohesion: 0.23
Nodes (6): AudioEngine, isRunning(), TimedSfx, MusicMood, SfxName, SfxOptions

### Community 37 - "CombatDie.tsx"
Cohesion: 0.15
Nodes (14): BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, bounceHeight(), BOUNCES, clamp01() (+6 more)

### Community 38 - "useControl.ts"
Cohesion: 0.21
Nodes (19): absentSeats(), autopilotHere(), AWAY_MS, controllerUid(), cpuDriverUid(), drivesIndex(), isLocalTurn(), presentMembers() (+11 more)

### Community 39 - "ZoneOutline.tsx"
Cohesion: 0.24
Nodes (9): LABEL_LIFT, LabelPlacement, LABEL_Z, roundedRect(), useZoneGeometry(), ZoneGeometry, ZoneLabel, ZoneLabelProps (+1 more)

### Community 40 - "Sidebar.tsx"
Cohesion: 0.14
Nodes (13): CardHandPanel, SegmentedControl, SegmentedControlProps, SegmentOption, BottomSheet, LABEL, NEXT, SheetLevel (+5 more)

### Community 41 - "EventTargetDialog.tsx"
Cohesion: 0.24
Nodes (7): EventTargetBar, INSTRUCTION, CardPicker, CardPickerProps, PlayerPicker, PlayerPickerProps, FACTION_LORE

### Community 43 - "TroopFigures.tsx"
Cohesion: 0.25
Nodes (6): FIGURE_ARC, FIGURE_RING, MAX_FIGURES, Placement, TroopFigures, TroopFiguresProps

### Community 44 - "useAIPlayer.ts"
Cohesion: 0.14
Nodes (21): args, GAMES, PLAYERS, positional, results, rounds, chronicle, GAMES (+13 more)

### Community 46 - "install.ts"
Cohesion: 0.23
Nodes (11): InstallHint, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners, notify() (+3 more)

### Community 47 - "PlayerPanel.tsx"
Cohesion: 0.18
Nodes (11): CSSVarName, cssVars(), FactionEmblem, FactionEmblemProps, PlayerPanel, PlayerRow, PlayerRowProps, PlayerStats (+3 more)

### Community 49 - "useStageCursorSide.ts"
Cohesion: 0.39
Nodes (7): getServerSnapshot(), getSnapshot(), listeners, onPointerMove(), StageSide, subscribe(), useStageCursorSide()

### Community 50 - "CombatDice2D.tsx"
Cohesion: 0.22
Nodes (11): CombatArena3DProps, SceneProps, AnimatedDie, AnimatedDieProps, CombatDice2D, CombatDice2DProps, CombatDieProps, SequenceState (+3 more)

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.18
Nodes (10): Architettura, Attacco, Bilanciamento, controlli, ripieghi, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify (+2 more)

### Community 52 - "audioStore.ts"
Cohesion: 0.32
Nodes (5): AudioStore, clamp01(), DEFAULTS, readSettings(), AudioSettings

### Community 53 - "firebaseTransport.ts"
Cohesion: 0.22
Nodes (10): AuthModule, FirebaseConfig, firebaseTransport, FirestoreModule, isFirebaseConfigured(), load(), Loaded, readConfig() (+2 more)

### Community 58 - "settingsStore.ts"
Cohesion: 0.18
Nodes (14): AudioControls, PercentSlider, PercentSliderProps, QUALITY_OPTIONS, SPEED_OPTIONS, useAudioStore, DEFAULTS, QUALITIES (+6 more)

### Community 59 - "music.ts"
Cohesion: 0.33
Nodes (5): Layer, LAYERS, MIX, PROGRESSION, VICTORY_PAD

### Community 60 - "onlineStore.ts"
Cohesion: 0.12
Nodes (14): clearInviteFromUrl(), CODE_LENGTH, LOCAL_PARAM, makeRoomCode(), normalizeRoomCode(), readInviteCode(), HEARTBEAT_MS, OnlineSeat (+6 more)

### Community 62 - "savedGame.ts"
Cohesion: 0.44
Nodes (7): useAutosave(), clearSavedGame(), isSavedGame(), loadSavedGame(), SavedGame, writeSavedGame(), StorySnapshot

### Community 63 - "AttackPanel.tsx"
Cohesion: 0.16
Nodes (11): AttackPanelProps, DiceChoice, MODE_OPTIONS, MODE_OPTIONS_SHORT, OddsChips, TargetOdds, targetsWithOdds(), hasTruce() (+3 more)

### Community 65 - "combat-check.ts"
Cohesion: 0.18
Nodes (10): effects, fromId, decayTrauma(), HIT_STOP_SLOW, REST, Shake, SHAKE_MAX, shakeAt() (+2 more)

### Community 66 - "ai.ts"
Cohesion: 0.26
Nodes (13): getSetBonus(), AIAction, aiChooseEvent(), aiChooseOccupation(), aiChooseReinforcement(), AIMovementDecision, AITurnPlan, attackTargetScore() (+5 more)

### Community 71 - "RoomScreen.tsx"
Cohesion: 0.24
Nodes (8): RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, inviteLink(), allSeatsTaken(), Seat

### Community 72 - "gameStore.ts"
Cohesion: 0.19
Nodes (11): TurnRecap, OccupyBody(), ActInterlude, FACTION_DEFINITIONS, TERRITORY_DEFINITIONS, reachableFriendly(), EMPTY, useTerritoryInteraction() (+3 more)

### Community 75 - "layout.spec.ts"
Cohesion: 0.38
Nodes (5): clickNode(), expectClean(), layoutProblems(), SIZES, visibleNodes()

### Community 76 - "events.ts"
Cohesion: 0.31
Nodes (9): addEffect(), canPlayEventCard(), drawEventCards(), drawTerritoryCards(), EventCardResult, NO_TERRITORIES, removeCardFromHand(), resolveEventCard() (+1 more)

### Community 82 - "JoinScreen.tsx"
Cohesion: 0.53
Nodes (4): JoinScreen(), DEFAULT_ONLINE_NAME, loadPlayerName(), savePlayerName()

### Community 83 - "reinforcements.ts"
Cohesion: 0.48
Nodes (6): baseReinforcements(), calculateReinforcements(), factionBonus(), scioperoPenalty(), setCashBonus(), zoneBonus()

### Community 85 - "victory.ts"
Cohesion: 0.43
Nodes (6): checkElimination(), checkPoliticalControl(), checkTotalDomination(), checkVictory(), getEliminatedPlayerIds(), updatePiazzaHold()

### Community 93 - "barricade.ts"
Cohesion: 0.67
Nodes (5): barricadeBlocker(), barricadeCost(), barricadeSpots(), buildBarricade(), dropBarricade()

## Knowledge Gaps
- **357 isolated node(s):** `SIZES`, `RoomSnapshot`, `SHORT`, `name`, `private` (+352 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `types/index.ts` to `layout2d.ts`, `zoneLabels.ts`, `engine/index.ts`, `narrative.ts`, `data/index.ts`, `Territory3D.tsx`, `Traffic.tsx`, `traffic.ts`, `GameMap.tsx`, `ZoneOutline.tsx`, `useAIPlayer.ts`, `PlayerPanel.tsx`, `AttackPanel.tsx`, `combat-check.ts`, `ai.ts`, `gameStore.ts`, `events.ts`, `reinforcements.ts`, `victory.ts`, `barricade.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Why does `ErrorBoundary` connect `CardHandPanel.tsx` to `CombatModal.tsx`, `GameBoard3D.tsx`, `Traffic.tsx`, `App.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **Why does `MusicDirector` connect `MusicDirector` to `music.ts`, `AudioEngine`, `engine.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **What connects `SIZES`, `RoomSnapshot`, `SHORT` to the rest of the system?**
  _357 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `layout2d.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05202661826981246 - nodes in this community are weakly interconnected._
- **Should `Dominio — migliorie proposte` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `constants.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._