# Graph Report - dominio-game  (2026-11-30)

## Corpus Check
- 159 files · ~70,210 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1135 nodes · 2876 edges · 62 communities (47 shown, 15 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.52)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3e7f6592`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- CoachMark.tsx
- useOnlineStore
- types/index.ts
- constants.ts
- typescript
- data/index.ts
- compilerOptions
- compilerOptions
- package.json
- devDependencies
- CardHandPanel.tsx
- dependencies
- scripts
- React + TypeScript + Vite
- firebaseTransport.ts
- tsconfig.json
- graph.sh
- SetupScreen.tsx
- GameMap.tsx
- useBoardModels.ts
- Territory3D.tsx
- Traffic.tsx
- App.tsx
- arenaLayout.ts
- CombatArena3D.tsx
- CombatModal.tsx
- traffic.ts
- GameBoard3D.tsx
- engine/index.ts
- install.ts
- AudioControls.tsx
- Sidebar.tsx
- engine.ts
- CombatDie.tsx
- PhaseBar.tsx
- BoardEnvironment.tsx
- settingsStore.ts
- useStageCursorSide.ts
- TerritoryBadge.tsx
- CombatDice2D.tsx
- Dominio — note per Claude
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- onlineStore.ts
- BoardScene.tsx
- useGameStore
- types.ts
- CombatSquad.tsx
- RoomScreen.tsx
- FactionId
- @eslint/js
- globals
- @gltf-transform/extensions
- three-mesh-bvh
- @types/react
- @types/react-dom
- @types/three
- typescript-eslint

## God Nodes (most connected - your core abstractions)
1. `TerritoryId` - 71 edges
2. `useGameStore` - 41 edges
3. `GameState` - 35 edges
4. `PlayerId` - 32 edges
5. `FactionId` - 30 edges
6. `TERRITORY_DEFINITIONS` - 26 edges
7. `compilerOptions` - 21 edges
8. `FACTION_DEFINITIONS` - 20 edges
9. `useUIStore` - 20 edges
10. `compilerOptions` - 18 edges

## Surprising Connections (you probably didn't know these)
- `RoadOut` --references--> `TerritoryId`  [EXTRACTED]
  scripts/traffic.ts → src/types/map.ts
- `phaseOf()` --references--> `TerritoryId`  [EXTRACTED]
  src/components/board3d/Territory3D.tsx → src/types/map.ts
- `TerritoryBadgeProps` --references--> `TerritoryId`  [EXTRACTED]
  src/components/board3d/TerritoryBadge.tsx → src/types/map.ts
- `LighthouseProps` --references--> `Vec3`  [EXTRACTED]
  src/components/board3d/ambient/Lighthouse.tsx → src/types/board3d.ts
- `TrafficProps` --references--> `RoadPath`  [EXTRACTED]
  src/components/board3d/ambient/Traffic.tsx → src/types/ambient.ts

## Import Cycles
- None detected.

## Communities (62 total, 15 thin omitted)

### Community 0 - "CoachMark.tsx"
Cohesion: 0.18
Nodes (12): CoachMark, GuidePanel, ZONE_ORDER, COACH_STEPS, CoachContext, CoachStep, ZONE_LORE, COACH_STEP_IDS (+4 more)

### Community 1 - "useOnlineStore"
Cohesion: 0.48
Nodes (5): JoinScreen(), useOnlineStore, DEFAULT_ONLINE_NAME, loadPlayerName(), savePlayerName()

### Community 2 - "types/index.ts"
Cohesion: 0.06
Nodes (83): LABEL_Z, roundedRect(), useZoneGeometry(), ZoneGeometry, ZoneLabel, ZoneLabelProps, ZoneOutline, ZoneOutlineProps (+75 more)

### Community 3 - "constants.ts"
Cohesion: 0.10
Nodes (20): CameraView, CITY_CENTER, fitDistance(), IntroState, OFFSET_LENGTH, PORTRAIT_TARGET, SavedView, UP (+12 more)

### Community 5 - "data/index.ts"
Cohesion: 0.06
Nodes (56): INSTRUCTION, CardPicker, CardPickerProps, PlayerPicker, PlayerPickerProps, TurnRecap, CONDITION_LABELS, VictoryModal (+48 more)

### Community 6 - "compilerOptions"
Cohesion: 0.07
Nodes (27): DOM, DOM.Iterable, src, vite/client, compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, jsx (+19 more)

### Community 7 - "compilerOptions"
Cohesion: 0.09
Nodes (22): node, vite.config.ts, compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection (+14 more)

### Community 8 - "package.json"
Cohesion: 0.40
Nodes (4): name, private, type, version

### Community 9 - "devDependencies"
Cohesion: 0.11
Nodes (19): draco3dgltf, eslint, eslint-plugin-react-hooks, eslint-plugin-react-refresh, @gltf-transform/core, devDependencies, draco3dgltf, eslint (+11 more)

### Community 10 - "CardHandPanel.tsx"
Cohesion: 0.08
Nodes (27): AppCrash(), CardHand, EMPTY_HAND, CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet() (+19 more)

### Community 11 - "dependencies"
Cohesion: 0.13
Nodes (15): firebase, dependencies, firebase, react, react-dom, @react-three/drei, @react-three/fiber, three (+7 more)

### Community 12 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, combat, deploy, dev, lint, preview, simulate (+2 more)

### Community 13 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + TypeScript + Vite

### Community 14 - "firebaseTransport.ts"
Cohesion: 0.12
Nodes (12): AuthModule, FirebaseConfig, firebaseTransport, FirestoreModule, isFirebaseConfigured(), load(), Loaded, readConfig() (+4 more)

### Community 17 - "SetupScreen.tsx"
Cohesion: 0.11
Nodes (22): applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName(), Dossier, DraftChange (+14 more)

### Community 18 - "GameMap.tsx"
Cohesion: 0.08
Nodes (33): ConnectionLines, LineTone, Props, Backdrop, Cartouche, Legend, MapDefs, WAVE_PATHS (+25 more)

### Community 19 - "useBoardModels.ts"
Cohesion: 0.14
Nodes (21): FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId(), lowerGoldTrim(), prepareModel(), setGlowLevel(), ShadowFlags, splitSeaSides() (+13 more)

### Community 21 - "Territory3D.tsx"
Cohesion: 0.15
Nodes (10): ConquestPulse, ConquestPulseProps, HEX_RADIUS, NEUTRAL_COLOR, VARIANT_RING, OwnershipDecal, OwnershipDecalProps, phaseOf() (+2 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.06
Nodes (45): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, CityLife (+37 more)

### Community 23 - "App.tsx"
Cohesion: 0.11
Nodes (18): App(), GameBoard3D, loadBoard3D(), MAP_MODES, MAP_MODES_SHORT, ConfirmDialog(), ConfirmDialogProps, ActInterlude (+10 more)

### Community 24 - "arenaLayout.ts"
Cohesion: 0.23
Nodes (12): collectMaterials(), CombatClock, DIE_COLUMN_X, dieRestPosition(), dieRowZ(), figureHome(), figureTarget(), PLINTH_TOP (+4 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.15
Nodes (12): CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), CombatArena3D, LOOK, TimedSfx, seeded() (+4 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.13
Nodes (17): buildCombatView(), diceVerdicts(), attackKeys, BlitzSummary, CombatArena3D, CombatModal, CombatSequence(), DiceTally (+9 more)

### Community 27 - "traffic.ts"
Cohesion: 0.10
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.16
Nodes (15): src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, CAMERA_FOV, CAMERA_OFFSET, CAMERA_TARGET, GameBoard3D() (+7 more)

### Community 30 - "engine/index.ts"
Cohesion: 0.06
Nodes (70): effects, fromId, GAMES, PLAYERS, results, rounds, chronicle, GAMES (+62 more)

### Community 31 - "install.ts"
Cohesion: 0.23
Nodes (11): InstallHint, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners, notify() (+3 more)

### Community 32 - "AudioControls.tsx"
Cohesion: 0.20
Nodes (8): SegmentedControl, SegmentedControlProps, SegmentOption, AudioControls, QUALITY_OPTIONS, SPEED_OPTIONS, VolumeSlider, VolumeSliderProps

### Community 33 - "Sidebar.tsx"
Cohesion: 0.16
Nodes (12): GameScreen(), CardHandPanel, BottomSheet, LABEL, NEXT, SheetLevel, LogPanel, Sidebar (+4 more)

### Community 36 - "engine.ts"
Cohesion: 0.05
Nodes (43): audio, AudioContextCtor, AudioEngine, getAudioContextCtor(), Graph, isIOS(), isRunning(), makeSilentWavUrl() (+35 more)

### Community 37 - "CombatDie.tsx"
Cohesion: 0.15
Nodes (14): DIE_SIZE, BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, bounceHeight(), BOUNCES (+6 more)

### Community 42 - "PhaseBar.tsx"
Cohesion: 0.09
Nodes (23): EventTargetBar, TroopStepper, TroopStepperProps, AttackPanel, AttackPanelProps, DiceChoice, MODE_OPTIONS, MODE_OPTIONS_SHORT (+15 more)

### Community 45 - "BoardEnvironment.tsx"
Cohesion: 0.13
Nodes (16): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, HEX_SKIRT_DEPTH, HEX_TOP_RADIUS, PAVING_COLOR (+8 more)

### Community 47 - "settingsStore.ts"
Cohesion: 0.42
Nodes (8): DEFAULTS, QUALITIES, read(), Settings, SettingsStore, SPEEDS, GraphicsQuality, CpuSpeed

### Community 48 - "useStageCursorSide.ts"
Cohesion: 0.39
Nodes (7): getServerSnapshot(), getSnapshot(), listeners, onPointerMove(), StageSide, subscribe(), useStageCursorSide()

### Community 49 - "TerritoryBadge.tsx"
Cohesion: 0.22
Nodes (7): HtmlPortalContext, StableHtml(), StableHtmlProps, TerritoryBadge, TerritoryBadgeProps, Z_IDLE, Z_NAMED

### Community 50 - "CombatDice2D.tsx"
Cohesion: 0.21
Nodes (11): ClockDriverProps, CombatArena3DProps, SceneProps, AnimatedDie, AnimatedDieProps, CombatDice2D, CombatDice2DProps, CombatDieProps (+3 more)

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.20
Nodes (9): Architettura, Attacco, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify, Preferenze (+1 more)

### Community 58 - "onlineStore.ts"
Cohesion: 0.13
Nodes (12): clearInviteFromUrl(), CODE_LENGTH, LOCAL_PARAM, makeRoomCode(), normalizeRoomCode(), readInviteCode(), OnlineSeat, OnlinePhase (+4 more)

### Community 59 - "BoardScene.tsx"
Cohesion: 0.16
Nodes (19): BoardScene(), TERRITORY_IDS, ZONE_IDS, CameraRig, ConnectionArcs, ConnectionArcsProps, FlowingArc, FlowingArcProps (+11 more)

### Community 60 - "useGameStore"
Cohesion: 0.28
Nodes (13): OccupyBody(), OccupyDialog, controllerUid(), drivesIndex(), isLocalTurn(), runsAI(), viewerId(), useDrivesCurrent() (+5 more)

### Community 61 - "types.ts"
Cohesion: 0.16
Nodes (16): getChannel(), localListeners, read(), RoomMessage, write(), FACTIONS, isRecord(), KINDS (+8 more)

### Community 62 - "CombatSquad.tsx"
Cohesion: 0.23
Nodes (11): CombatClockRef, FIGURE_SCALE, Vec3Tuple, DieThrow, CombatSquad, CombatSquadProps, Figure, FigureProps (+3 more)

### Community 63 - "RoomScreen.tsx"
Cohesion: 0.24
Nodes (8): RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, inviteLink(), allSeatsTaken(), Seat

### Community 65 - "FactionId"
Cohesion: 0.25
Nodes (8): FactionEmblem, FactionEmblemProps, DossierProps, FactionPickerProps, PlayerDraft, EMBLEM_URLS, SeatDraft, FactionId

## Knowledge Gaps
- **301 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+296 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `types/index.ts` to `data/index.ts`, `traffic.ts`, `TerritoryBadge.tsx`, `GameMap.tsx`, `useBoardModels.ts`, `Territory3D.tsx`, `Traffic.tsx`, `BoardScene.tsx`, `engine/index.ts`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Why does `FactionId` connect `FactionId` to `types/index.ts`, `onlineStore.ts`, `data/index.ts`, `SetupScreen.tsx`, `useBoardModels.ts`, `Territory3D.tsx`, `CombatModal.tsx`, `BoardScene.tsx`, `types.ts`, `engine/index.ts`, `RoomScreen.tsx`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _301 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0564240790655885 - nodes in this community are weakly interconnected._
- **Should `constants.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10461538461538461 - nodes in this community are weakly interconnected._
- **Should `data/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05868544600938967 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._