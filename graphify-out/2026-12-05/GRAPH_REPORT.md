# Graph Report - dominio-game  (2026-12-05)

## Corpus Check
- 180 files · ~88,372 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1289 nodes · 3259 edges · 77 communities (58 shown, 19 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.54)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `18a4e24b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout2d.ts
- Dominio — migliorie proposte
- TerritoryId
- CameraRig.tsx
- types/index.ts
- zoneLabels.ts
- compilerOptions
- compilerOptions
- package.json
- devDependencies
- CardHandPanel.tsx
- dependencies
- scripts
- React + TypeScript + Vite
- CoachMark.tsx
- tsconfig.json
- graph.sh
- SetupScreen.tsx
- GameMap.tsx
- narrative.ts
- useBoardModels.ts
- constants.ts
- Traffic.tsx
- App.tsx
- CombatSquad.tsx
- CombatArena3D.tsx
- CombatModal.tsx
- traffic.ts
- GameBoard3D.tsx
- storyStore.ts
- setup.ts
- data/story.ts
- PhaseBar.tsx
- firebaseTransport.ts
- TerritoryBadge.tsx
- TerritoryNode.tsx
- engine.ts
- CombatDie.tsx
- useControl.ts
- gameStore.ts
- AttackPanel.tsx
- FactionId
- data/index.ts
- prefersReducedMotion
- engine/index.ts
- BoardEnvironment.tsx
- BoardScene.tsx
- RoomScreen.tsx
- useStageCursorSide.ts
- game.ts
- CombatDice2D.tsx
- Dominio — note per Claude
- RoomTransport
- types.ts
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- TroopFigures.tsx
- types/cards.ts
- onlineStore.ts
- @eslint/js
- eslint-plugin-react-hooks
- compress-models.sh
- CombatClockRef
- globals
- layout.spec.ts
- rules-check.ts
- @types/three
- online.spec.ts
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
7. `useUIStore` - 25 edges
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

## Communities (77 total, 19 thin omitted)

### Community 0 - "layout2d.ts"
Cohesion: 0.18
Nodes (15): ConnectionLines, LineTone, Props, BENDS, CONNECTION_ROUTES, ConnectionRoute, hitsOtherNode(), inside() (+7 more)

### Community 1 - "Dominio — migliorie proposte"
Cohesion: 0.13
Nodes (14): 10. Test automatici del layout sui telefoni — medio, M, 11. Online: la partita non si ferma se esce chi ha creato la stanza — medio, L, 12. Rifiniture — basso, S, 1. Salvataggio automatico della partita e «Continua» — alto, M, 2. Probabilità di vittoria nel pannello d'attacco — alto, M, 3. Colori delle fazioni leggibili per i daltonici — alto, S, 4. Parametri di bilanciamento in un modulo — alto, S, 5. Lint a zero e controlli a ogni push — medio, S (+6 more)

### Community 2 - "TerritoryId"
Cohesion: 0.16
Nodes (22): PlayerPickerProps, AIEventDecision, EventCardContext, MovementState, TerritoryInteraction, GameStore, ActiveModal, DEFAULT_ATTACK_PREFS (+14 more)

### Community 3 - "CameraRig.tsx"
Cohesion: 0.12
Nodes (17): CameraRig, IntroState, SavedView, UP, cameraView, CITY_CENTER, fitDistance(), OFFSET_LENGTH (+9 more)

### Community 4 - "types/index.ts"
Cohesion: 0.18
Nodes (18): ConnectionArcs, ConnectionArcsProps, FlowingArc, FlowingArcProps, RoadPath, TrafficData, BoardModels, GraphicsBudget (+10 more)

### Community 5 - "zoneLabels.ts"
Cohesion: 0.18
Nodes (16): framingCamera(), isPortraitView(), BADGE_OFFSET, Box, clearance(), inside(), LABEL, LABEL_LIFT (+8 more)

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
Cohesion: 0.10
Nodes (25): CardHand, EMPTY_HAND, CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet(), INSTANT_EVENTS (+17 more)

### Community 11 - "dependencies"
Cohesion: 0.13
Nodes (15): firebase, dependencies, firebase, react, react-dom, @react-three/drei, @react-three/fiber, three (+7 more)

### Community 12 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, check, combat, deploy, dev, lint, preview (+6 more)

### Community 13 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + TypeScript + Vite

### Community 14 - "CoachMark.tsx"
Cohesion: 0.24
Nodes (9): CoachMark, COACH_STEPS, CoachContext, CoachStep, COACH_STEP_IDS, CoachStepId, Persisted, TutorialStore (+1 more)

### Community 17 - "SetupScreen.tsx"
Cohesion: 0.07
Nodes (39): JoinScreen(), InstallHint, applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName() (+31 more)

### Community 18 - "GameMap.tsx"
Cohesion: 0.12
Nodes (17): Backdrop, Cartouche, Legend, MapDefs, WAVE_PATHS, ZoneHeader, ZonePanel, ZonePanelProps (+9 more)

### Community 19 - "narrative.ts"
Cohesion: 0.16
Nodes (20): actForRound(), EVENT_ARTICLES, STORY_ACTS, actNumber(), beatToDispatch(), capitalize(), detectStoryBeats(), factionOf() (+12 more)

### Community 20 - "useBoardModels.ts"
Cohesion: 0.16
Nodes (17): FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId(), lowerGoldTrim(), prepareModel(), ShadowFlags, splitSeaSides(), useBoardModels() (+9 more)

### Community 21 - "constants.ts"
Cohesion: 0.15
Nodes (17): ConquestPulse, ConquestPulseProps, BACKGROUND_COLOR, HEX_RADIUS, HEX_SKIRT_DEPTH, HEX_TOP_RADIUS, NEUTRAL_COLOR, PAVING_COLOR (+9 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.05
Nodes (45): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, CityLife (+37 more)

### Community 23 - "App.tsx"
Cohesion: 0.08
Nodes (31): App(), GameBoard3D, loadBoard3D(), MAP_MODES, MAP_MODES_SHORT, EventTargetBar, CombatBriefSlot, ConfirmDialog() (+23 more)

### Community 24 - "CombatSquad.tsx"
Cohesion: 0.15
Nodes (18): collectMaterials(), CombatClock, DIE_COLUMN_X, dieRestPosition(), dieRowZ(), FIGURE_SCALE, figureHome(), figureTarget() (+10 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.12
Nodes (12): ArenaScene(), CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), CombatArena3D, LightsProps, LOOK (+4 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.13
Nodes (19): buildCombatView(), diceVerdicts(), BlitzSummary, CombatArena3D, CombatBrief, CombatModal, CombatSequence(), DiceTally (+11 more)

### Community 27 - "traffic.ts"
Cohesion: 0.09
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.06
Nodes (34): AppCrash(), src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, GameBoard3D(), budgetFor(), HIGH (+26 more)

### Community 29 - "storyStore.ts"
Cohesion: 0.17
Nodes (18): ActInterlude, PrologueScreen(), StoryArt, StoryArtProps, TitleScreen(), PROLOGUE, useAutosave(), clearSavedGame() (+10 more)

### Community 30 - "setup.ts"
Cohesion: 0.22
Nodes (12): PlayerRowProps, EVENT_CARDS, EVENT_CARDS_2P, SYMBOL_ASSIGNMENT, TERRITORY_CARDS, assignTerritories(), createInitialGameState(), distributeInitialTroops() (+4 more)

### Community 31 - "data/story.ts"
Cohesion: 0.22
Nodes (11): EventActor, EventArticle, ZoneId, FactionDefinition, DispatchTone, Epilogues, FactionGrammar, FactionLore (+3 more)

### Community 32 - "PhaseBar.tsx"
Cohesion: 0.21
Nodes (11): BarricadeButton, FastForward, PhaseBar, PhaseStepper, TurnIdentity, canStillBarricade(), PHASE_INDEX, phaseHint() (+3 more)

### Community 33 - "firebaseTransport.ts"
Cohesion: 0.22
Nodes (10): AuthModule, FirebaseConfig, firebaseTransport, FirestoreModule, isFirebaseConfigured(), load(), Loaded, readConfig() (+2 more)

### Community 34 - "TerritoryBadge.tsx"
Cohesion: 0.23
Nodes (9): TerritoryBadge, TerritoryBadgeProps, TroopDeltaChip(), Z_IDLE, Z_NAMED, formatDelta(), TROOP_DELTA_MS, TroopDelta (+1 more)

### Community 35 - "TerritoryNode.tsx"
Cohesion: 0.20
Nodes (9): BarricadeGlyph, BarricadeIcon, NODE_H, FactionMark, NodeVariant, Props, TerritoryNode, VARIANT_TEXT (+1 more)

### Community 36 - "engine.ts"
Cohesion: 0.06
Nodes (39): audio, AudioContextCtor, AudioEngine, getAudioContextCtor(), Graph, isIOS(), isRunning(), makeSilentWavUrl() (+31 more)

### Community 37 - "CombatDie.tsx"
Cohesion: 0.15
Nodes (14): DIE_SIZE, BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, bounceHeight(), BOUNCES (+6 more)

### Community 38 - "useControl.ts"
Cohesion: 0.21
Nodes (19): absentSeats(), autopilotHere(), AWAY_MS, controllerUid(), cpuDriverUid(), drivesIndex(), isLocalTurn(), presentMembers() (+11 more)

### Community 39 - "gameStore.ts"
Cohesion: 0.17
Nodes (16): GameScreen(), BoardScene(), INSTRUCTION, CardPicker, PlayerPicker, GameMap(), OccupyBody(), OccupyDialog (+8 more)

### Community 40 - "AttackPanel.tsx"
Cohesion: 0.07
Nodes (22): CardHandPanel, SegmentedControl, SegmentedControlProps, SegmentOption, TroopStepper, TroopStepperProps, AttackPanelProps, DiceChoice (+14 more)

### Community 41 - "FactionId"
Cohesion: 0.18
Nodes (11): Case, CombatModels, FactionEmblemProps, FactionGlyph, FactionGlyphProps, GLYPHS, DossierProps, FactionPickerProps (+3 more)

### Community 42 - "data/index.ts"
Cohesion: 0.10
Nodes (23): SYMBOL_META, CSSVarName, cssVars(), FactionEmblem, PlayerPanel, PlayerRow, PlayerStats, TurnRecap (+15 more)

### Community 43 - "prefersReducedMotion"
Cohesion: 0.24
Nodes (6): OwnershipDecal, OwnershipDecalProps, CardTiltHandlers, useCardTilt(), prefersReducedMotion(), useMapZoom()

### Community 44 - "engine/index.ts"
Cohesion: 0.05
Nodes (89): effects, fromId, args, GAMES, PLAYERS, positional, results, rounds (+81 more)

### Community 45 - "BoardEnvironment.tsx"
Cohesion: 0.20
Nodes (9): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, setGlowLevel(), damp(), SKY_STATES (+1 more)

### Community 46 - "BoardScene.tsx"
Cohesion: 0.20
Nodes (13): TERRITORY_IDS, ZONE_IDS, LabelPlacement, LABEL_Z, roundedRect(), useZoneGeometry(), ZoneGeometry, ZoneLabel (+5 more)

### Community 47 - "RoomScreen.tsx"
Cohesion: 0.24
Nodes (8): RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, inviteLink(), allSeatsTaken(), Seat

### Community 48 - "useStageCursorSide.ts"
Cohesion: 0.39
Nodes (7): getServerSnapshot(), getSnapshot(), listeners, onPointerMove(), StageSide, subscribe(), useStageCursorSide()

### Community 49 - "game.ts"
Cohesion: 0.36
Nodes (7): CombatSequenceProps, AttackMode, CombatRoundLog, CombatSideView, PendingOccupation, PendingAttack, PlayerCount

### Community 50 - "CombatDice2D.tsx"
Cohesion: 0.20
Nodes (12): ClockDriverProps, CombatArena3DProps, SceneProps, AnimatedDie, AnimatedDieProps, CombatDice2D, CombatDice2DProps, CombatDieProps (+4 more)

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.18
Nodes (10): Architettura, Attacco, Bilanciamento, controlli, ripieghi, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify (+2 more)

### Community 53 - "types.ts"
Cohesion: 0.15
Nodes (18): getChannel(), localListeners, localTransport, read(), RoomMessage, write(), FACTIONS, isRecord() (+10 more)

### Community 58 - "TroopFigures.tsx"
Cohesion: 0.25
Nodes (6): FIGURE_ARC, FIGURE_RING, MAX_FIGURES, Placement, TroopFigures, TroopFiguresProps

### Community 59 - "types/cards.ts"
Cohesion: 0.25
Nodes (7): CardPickerProps, ActiveEffect, Card, CardSet, CashSetResult, EventTargetKind, SetBonus

### Community 60 - "onlineStore.ts"
Cohesion: 0.13
Nodes (13): clearInviteFromUrl(), CODE_LENGTH, LOCAL_PARAM, makeRoomCode(), normalizeRoomCode(), readInviteCode(), HEARTBEAT_MS, OnlineSeat (+5 more)

### Community 69 - "CombatClockRef"
Cohesion: 0.23
Nodes (10): ArenaEmblem(), ArenaEmblemProps, CombatClockRef, Vec3Tuple, DieThrow, CombatSquadProps, FigureProps, ImpactBurst (+2 more)

### Community 75 - "layout.spec.ts"
Cohesion: 0.38
Nodes (5): clickNode(), expectClean(), layoutProblems(), SIZES, visibleNodes()

## Knowledge Gaps
- **353 isolated node(s):** `SIZES`, `RoomSnapshot`, `SHORT`, `name`, `private` (+348 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `TerritoryId` to `layout2d.ts`, `types/index.ts`, `zoneLabels.ts`, `CardHandPanel.tsx`, `narrative.ts`, `useBoardModels.ts`, `constants.ts`, `Traffic.tsx`, `traffic.ts`, `setup.ts`, `data/story.ts`, `TerritoryBadge.tsx`, `gameStore.ts`, `AttackPanel.tsx`, `FactionId`, `data/index.ts`, `engine/index.ts`, `BoardScene.tsx`, `game.ts`, `types/cards.ts`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `FactionId` connect `FactionId` to `TerritoryBadge.tsx`, `TerritoryNode.tsx`, `types/index.ts`, `CombatClockRef`, `data/index.ts`, `engine/index.ts`, `BoardScene.tsx`, `RoomScreen.tsx`, `SetupScreen.tsx`, `game.ts`, `narrative.ts`, `useBoardModels.ts`, `constants.ts`, `types.ts`, `CombatModal.tsx`, `onlineStore.ts`, `storyStore.ts`, `data/story.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **What connects `SIZES`, `RoomSnapshot`, `SHORT` to the rest of the system?**
  _353 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dominio — migliorie proposte` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `CameraRig.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._