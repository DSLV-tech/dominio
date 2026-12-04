# Graph Report - dominio-game  (2026-12-04)

## Corpus Check
- 178 files · ~86,659 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1276 nodes · 3223 edges · 81 communities (62 shown, 19 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.54)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fa1eaa41`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- narrative.ts
- Dominio — migliorie proposte
- types/index.ts
- CameraRig.tsx
- gameStore.ts
- zoneLabels.ts
- compilerOptions
- compilerOptions
- package.json
- devDependencies
- cardMeta.ts
- dependencies
- scripts
- React + TypeScript + Vite
- types.ts
- tsconfig.json
- graph.sh
- SetupScreen.tsx
- GameMap.tsx
- data/index.ts
- control.ts
- constants.ts
- Traffic.tsx
- App.tsx
- arenaLayout.ts
- CombatArena3D.tsx
- CombatModal.tsx
- traffic.ts
- GameBoard3D.tsx
- PlayerPanel.tsx
- reinforcements.ts
- install.ts
- ErrorBoundary.tsx
- Sidebar.tsx
- localTransport.ts
- Lighthouse.tsx
- engine.ts
- CombatSquad.tsx
- useGameStore
- AttackPanel.tsx
- @eslint/js
- PhaseBar.tsx
- ai.ts
- engine/index.ts
- BoardEnvironment.tsx
- AudioControls.tsx
- useStageCursorSide.ts
- storyStore.ts
- CombatDice2D.tsx
- Dominio — note per Claude
- CityLife.tsx
- firebaseTransport.ts
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- onlineStore.ts
- simulate.ts
- Boats.tsx
- RoomScreen.tsx
- events.ts
- EventTargetDialog.tsx
- eslint-plugin-react-hooks
- compress-models.sh
- CombatClockRef
- RoomTransport
- data/ambient.ts
- globals
- layout.spec.ts
- rules-check.ts
- Gulls.tsx
- @types/three
- online.spec.ts
- barricade.ts
- @playwright/test
- @types/node
- typescript
- vite
- @vitejs/plugin-react

## God Nodes (most connected - your core abstractions)
1. `TerritoryId` - 75 edges
2. `useGameStore` - 44 edges
3. `GameState` - 39 edges
4. `FactionId` - 39 edges
5. `PlayerId` - 32 edges
6. `TERRITORY_DEFINITIONS` - 26 edges
7. `FACTION_DEFINITIONS` - 22 edges
8. `useUIStore` - 22 edges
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

## Communities (81 total, 19 thin omitted)

### Community 0 - "narrative.ts"
Cohesion: 0.16
Nodes (20): actForRound(), EVENT_ARTICLES, STORY_ACTS, actNumber(), beatToDispatch(), capitalize(), detectStoryBeats(), factionOf() (+12 more)

### Community 1 - "Dominio — migliorie proposte"
Cohesion: 0.13
Nodes (14): 10. Test automatici del layout sui telefoni — medio, M, 11. Online: la partita non si ferma se esce chi ha creato la stanza — medio, L, 12. Rifiniture — basso, S, 1. Salvataggio automatico della partita e «Continua» — alto, M, 2. Probabilità di vittoria nel pannello d'attacco — alto, M, 3. Colori delle fazioni leggibili per i daltonici — alto, S, 4. Parametri di bilanciamento in un modulo — alto, S, 5. Lint a zero e controlli a ogni push — medio, S (+6 more)

### Community 2 - "types/index.ts"
Cohesion: 0.06
Nodes (78): Case, ConnectionArcsProps, FlowingArc, FlowingArcProps, Territory3DProps, ZoneOutlineProps, FactionEmblemProps, Props (+70 more)

### Community 3 - "CameraRig.tsx"
Cohesion: 0.12
Nodes (18): CameraRig, IntroState, SavedView, UP, cameraView, CITY_CENTER, fitDistance(), OFFSET_LENGTH (+10 more)

### Community 4 - "gameStore.ts"
Cohesion: 0.29
Nodes (8): AIAttackDecision, AIEventDecision, EventCardContext, GameStore, EventTargeting, EventCardId, AttackOrder, GameConfig

### Community 5 - "zoneLabels.ts"
Cohesion: 0.06
Nodes (38): framingCamera(), HtmlPortalContext, StableHtml(), StableHtmlProps, BADGE_OFFSET, Box, clearance(), inside() (+30 more)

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

### Community 10 - "cardMeta.ts"
Cohesion: 0.13
Nodes (20): CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet(), INSTANT_EVENTS, SetEvaluation, SYMBOL_META (+12 more)

### Community 11 - "dependencies"
Cohesion: 0.13
Nodes (15): firebase, dependencies, firebase, react, react-dom, @react-three/drei, @react-three/fiber, three (+7 more)

### Community 12 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, check, combat, deploy, dev, lint, preview (+6 more)

### Community 13 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + TypeScript + Vite

### Community 14 - "types.ts"
Cohesion: 0.27
Nodes (11): FACTIONS, isRecord(), KINDS, parseRoom(), parseSeat(), parseSeen(), parseSyncedState(), RoomErrorCode (+3 more)

### Community 17 - "SetupScreen.tsx"
Cohesion: 0.10
Nodes (28): JoinScreen(), applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName(), Dossier (+20 more)

### Community 18 - "GameMap.tsx"
Cohesion: 0.05
Nodes (48): TerritoryBadge, TerritoryBadgeProps, Z_IDLE, Z_NAMED, BarricadeGlyph, BarricadeIcon, FactionGlyph, FactionGlyphProps (+40 more)

### Community 19 - "data/index.ts"
Cohesion: 0.10
Nodes (32): FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId(), lowerGoldTrim(), prepareModel(), ShadowFlags, splitSeaSides(), useBoardModels() (+24 more)

### Community 20 - "control.ts"
Cohesion: 0.38
Nodes (9): absentSeats(), autopilotHere(), AWAY_MS, controllerUid(), cpuDriverUid(), presentMembers(), runsAI(), shouldClaimCpu() (+1 more)

### Community 21 - "constants.ts"
Cohesion: 0.11
Nodes (22): ConquestPulse, ConquestPulseProps, BACKGROUND_COLOR, FIGURE_ARC, FIGURE_RING, HEX_RADIUS, HEX_SKIRT_DEPTH, HEX_TOP_RADIUS (+14 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.15
Nodes (15): mulberry32(), pick(), Rng, smoothstep(), buildRoadNetwork(), pointAt(), RoadEntry, RoadNetwork (+7 more)

### Community 23 - "App.tsx"
Cohesion: 0.09
Nodes (22): AppCrash(), GameBoard3D, MAP_MODES, MAP_MODES_SHORT, ConfirmDialog(), ConfirmDialogProps, AttackPanel, CoachMark (+14 more)

### Community 24 - "arenaLayout.ts"
Cohesion: 0.19
Nodes (14): collectMaterials(), CombatClock, DIE_COLUMN_X, DIE_SIZE, dieRestPosition(), dieRowZ(), FIGURE_SCALE, figureHome() (+6 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.12
Nodes (13): CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), CombatArena3D, LOOK, runs, BOUNCES (+5 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.15
Nodes (16): buildCombatView(), diceVerdicts(), BlitzSummary, CombatArena3D, CombatModal, CombatSequence(), DiceTally, seedOf() (+8 more)

### Community 27 - "traffic.ts"
Cohesion: 0.09
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.18
Nodes (13): loadBoard3D(), src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, GameBoard3D(), budgetFor(), HIGH (+5 more)

### Community 29 - "PlayerPanel.tsx"
Cohesion: 0.14
Nodes (18): App(), CSSVarName, cssVars(), FactionEmblem, PlayerPanel, PlayerRow, PlayerRowProps, PlayerStats (+10 more)

### Community 30 - "reinforcements.ts"
Cohesion: 0.48
Nodes (6): baseReinforcements(), calculateReinforcements(), factionBonus(), scioperoPenalty(), setCashBonus(), zoneBonus()

### Community 31 - "install.ts"
Cohesion: 0.18
Nodes (13): InstallHint, src_index, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners (+5 more)

### Community 32 - "ErrorBoundary.tsx"
Cohesion: 0.28
Nodes (4): reportFallback(), ErrorBoundary, ErrorBoundaryProps, ErrorBoundaryState

### Community 33 - "Sidebar.tsx"
Cohesion: 0.21
Nodes (9): BottomSheet, LABEL, NEXT, SheetLevel, LogPanel, Sidebar, subscribe(), useIsNarrow() (+1 more)

### Community 34 - "localTransport.ts"
Cohesion: 0.25
Nodes (7): getChannel(), localListeners, localTransport, read(), RoomMessage, write(), RoomError

### Community 35 - "Lighthouse.tsx"
Cohesion: 0.40
Nodes (3): Lighthouse, LighthouseProps, skyRuntime

### Community 36 - "engine.ts"
Cohesion: 0.05
Nodes (45): audio, AudioContextCtor, AudioEngine, getAudioContextCtor(), Graph, isIOS(), isRunning(), makeSilentWavUrl() (+37 more)

### Community 37 - "CombatSquad.tsx"
Cohesion: 0.13
Nodes (16): BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, CombatSquad, Figure, NEUTRAL_TINT (+8 more)

### Community 38 - "useGameStore"
Cohesion: 0.14
Nodes (25): GameScreen(), BoardScene(), TERRITORY_IDS, ZONE_IDS, ConnectionArcs, CardHand, CardHandPanel, EMPTY_HAND (+17 more)

### Community 40 - "AttackPanel.tsx"
Cohesion: 0.11
Nodes (18): effects, fromId, AttackPanelProps, DiceChoice, MODE_OPTIONS, MODE_OPTIONS_SHORT, OddsChips, TargetOdds (+10 more)

### Community 42 - "PhaseBar.tsx"
Cohesion: 0.14
Nodes (15): TroopStepper, TroopStepperProps, BarricadeButton, PhaseBar, PhaseStepper, TurnIdentity, canStillBarricade(), PHASE_INDEX (+7 more)

### Community 43 - "ai.ts"
Cohesion: 0.17
Nodes (24): chronicle, GAMES, kinds, lastChronicle, perGame, PLAYERS, seen, aiChooseAttack() (+16 more)

### Community 44 - "engine/index.ts"
Cohesion: 0.14
Nodes (26): AIAction, AIMovementDecision, AITurnPlan, AttackOrderContext, AttackValidationResult, CombatRoll, defenseBonus(), MAX_BLITZ_ROUNDS (+18 more)

### Community 45 - "BoardEnvironment.tsx"
Cohesion: 0.14
Nodes (11): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, OwnershipDecal, OwnershipDecalProps, setGlowLevel() (+3 more)

### Community 47 - "AudioControls.tsx"
Cohesion: 0.14
Nodes (17): SegmentedControl, SegmentedControlProps, SegmentOption, AudioControls, QUALITY_OPTIONS, SPEED_OPTIONS, VolumeSlider, VolumeSliderProps (+9 more)

### Community 48 - "useStageCursorSide.ts"
Cohesion: 0.39
Nodes (7): getServerSnapshot(), getSnapshot(), listeners, onPointerMove(), StageSide, subscribe(), useStageCursorSide()

### Community 49 - "storyStore.ts"
Cohesion: 0.15
Nodes (15): CONDITION_LABELS, VictoryModal, ActInterlude, ChroniclePanel, DispatchItem, TONE_LABEL, PrologueScreen(), StoryArt (+7 more)

### Community 50 - "CombatDice2D.tsx"
Cohesion: 0.27
Nodes (9): CombatArena3DProps, AnimatedDie, AnimatedDieProps, CombatDice2D, CombatDice2DProps, SequenceState, CombatStage, CombatView (+1 more)

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.18
Nodes (10): Architettura, Attacco, Bilanciamento, controlli, ripieghi, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify (+2 more)

### Community 52 - "CityLife.tsx"
Cohesion: 0.29
Nodes (6): CityLife, CityLifeContent, CityLifeProps, Traffic, BOAT_ROUTES, GULL_FLOCKS

### Community 53 - "firebaseTransport.ts"
Cohesion: 0.22
Nodes (10): AuthModule, FirebaseConfig, firebaseTransport, FirestoreModule, isFirebaseConfigured(), load(), Loaded, readConfig() (+2 more)

### Community 60 - "onlineStore.ts"
Cohesion: 0.13
Nodes (11): clearInviteFromUrl(), CODE_LENGTH, LOCAL_PARAM, makeRoomCode(), normalizeRoomCode(), readInviteCode(), HEARTBEAT_MS, OnlineSeat (+3 more)

### Community 61 - "simulate.ts"
Cohesion: 0.20
Nodes (9): args, GAMES, PLAYERS, positional, results, rounds, Balance, overrideBalance() (+1 more)

### Community 62 - "Boats.tsx"
Cohesion: 0.22
Nodes (9): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, BoatKind (+1 more)

### Community 63 - "RoomScreen.tsx"
Cohesion: 0.24
Nodes (8): RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, inviteLink(), allSeatsTaken(), Seat

### Community 64 - "events.ts"
Cohesion: 0.31
Nodes (9): addEffect(), canPlayEventCard(), drawEventCards(), drawTerritoryCards(), EventCardResult, NO_TERRITORIES, removeCardFromHand(), resolveEventCard() (+1 more)

### Community 66 - "EventTargetDialog.tsx"
Cohesion: 0.28
Nodes (6): EventTargetBar, INSTRUCTION, CardPicker, CardPickerProps, PlayerPicker, PlayerPickerProps

### Community 69 - "CombatClockRef"
Cohesion: 0.21
Nodes (12): ArenaEmblem(), ArenaEmblemProps, CombatClockRef, Vec3Tuple, ClockDriverProps, DieThrow, SceneProps, CombatDieProps (+4 more)

### Community 73 - "data/ambient.ts"
Cohesion: 0.54
Nodes (7): getTrafficData(), isFiniteNumber(), isRecord(), parseTraffic(), toRoad(), toVec3(), src_data_traffic

### Community 75 - "layout.spec.ts"
Cohesion: 0.38
Nodes (5): clickNode(), expectClean(), layoutProblems(), SIZES, visibleNodes()

### Community 78 - "Gulls.tsx"
Cohesion: 0.40
Nodes (5): Gulls, GullSpec, GullsProps, WING, GullFlock

### Community 85 - "barricade.ts"
Cohesion: 0.67
Nodes (5): barricadeBlocker(), barricadeCost(), barricadeSpots(), buildBarricade(), dropBarricade()

## Knowledge Gaps
- **348 isolated node(s):** `SIZES`, `RoomSnapshot`, `SHORT`, `name`, `private` (+343 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `types/index.ts` to `events.ts`, `narrative.ts`, `gameStore.ts`, `zoneLabels.ts`, `useGameStore`, `AttackPanel.tsx`, `ai.ts`, `engine/index.ts`, `GameMap.tsx`, `data/index.ts`, `constants.ts`, `Traffic.tsx`, `barricade.ts`, `traffic.ts`, `PlayerPanel.tsx`, `reinforcements.ts`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `FactionId` connect `types/index.ts` to `narrative.ts`, `CombatClockRef`, `useGameStore`, `AttackPanel.tsx`, `engine/index.ts`, `types.ts`, `SetupScreen.tsx`, `GameMap.tsx`, `data/index.ts`, `constants.ts`, `CombatModal.tsx`, `onlineStore.ts`, `PlayerPanel.tsx`, `RoomScreen.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `SIZES`, `RoomSnapshot`, `SHORT` to the rest of the system?**
  _348 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dominio — migliorie proposte` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.061855670103092786 - nodes in this community are weakly interconnected._
- **Should `CameraRig.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11688311688311688 - nodes in this community are weakly interconnected._
- **Should `zoneLabels.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06280193236714976 - nodes in this community are weakly interconnected._