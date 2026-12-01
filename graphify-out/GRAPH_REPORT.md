# Graph Report - dominio-game  (2026-12-01)

## Corpus Check
- 163 files · ~71,424 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1146 nodes · 2919 edges · 69 communities (52 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.52)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `714e7837`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- CoachMark.tsx
- useOnlineStore
- types/index.ts
- CameraRig.tsx
- MusicDirector
- constants.ts
- compilerOptions
- compilerOptions
- package.json
- devDependencies
- CardHandPanel.tsx
- dependencies
- scripts
- React + TypeScript + Vite
- onlineStore.ts
- tsconfig.json
- graph.sh
- SetupScreen.tsx
- GameMap.tsx
- data/index.ts
- engine.ts
- Territory3D.tsx
- Traffic.tsx
- App.tsx
- CombatSquad.tsx
- CombatArena3D.tsx
- CombatModal.tsx
- traffic.ts
- GameBoard3D.tsx
- VictoryModal.tsx
- engine/index.ts
- install.ts
- AudioControls.tsx
- Sidebar.tsx
- sfx.ts
- music.ts
- AudioEngine
- CombatDie.tsx
- ArenaEmblem.tsx
- useGameAudio.ts
- AttackPanel.tsx
- @eslint/js
- PhaseBar.tsx
- TERRITORY_DEFINITIONS
- BoardEnvironment.tsx
- settingsStore.ts
- useStageCursorSide.ts
- StableHtml.tsx
- CombatDice2D.tsx
- Dominio — note per Claude
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- useGameStore
- useControl.ts
- RoomScreen.tsx
- FACTION_DEFINITIONS
- eslint-plugin-react-hooks
- compress-models.sh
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
3. `GameState` - 36 edges
4. `FactionId` - 32 edges
5. `PlayerId` - 32 edges
6. `TERRITORY_DEFINITIONS` - 26 edges
7. `FACTION_DEFINITIONS` - 22 edges
8. `compilerOptions` - 21 edges
9. `useUIStore` - 20 edges
10. `useStoryStore` - 18 edges

## Surprising Connections (you probably didn't know these)
- `RoadOut` --references--> `TerritoryId`  [EXTRACTED]
  scripts/traffic.ts → src/types/map.ts
- `phaseOf()` --references--> `TerritoryId`  [EXTRACTED]
  src/components/board3d/Territory3D.tsx → src/types/map.ts
- `TerritoryBadgeProps` --references--> `TerritoryId`  [EXTRACTED]
  src/components/board3d/TerritoryBadge.tsx → src/types/map.ts
- `RoadTrack` --references--> `TerritoryId`  [EXTRACTED]
  src/components/board3d/ambient/roadNetwork.ts → src/types/map.ts
- `EventCardViewProps` --references--> `EventCard`  [EXTRACTED]
  src/components/cards/EventCardView.tsx → src/types/cards.ts

## Import Cycles
- None detected.

## Communities (69 total, 17 thin omitted)

### Community 0 - "CoachMark.tsx"
Cohesion: 0.27
Nodes (8): COACH_STEPS, CoachContext, CoachStep, COACH_STEP_IDS, CoachStepId, Persisted, TutorialStore, useTutorialStore

### Community 1 - "useOnlineStore"
Cohesion: 0.48
Nodes (5): JoinScreen(), useOnlineStore, DEFAULT_ONLINE_NAME, loadPlayerName(), savePlayerName()

### Community 2 - "types/index.ts"
Cohesion: 0.07
Nodes (70): ConnectionArcs, ConnectionArcsProps, FlowingArc, FlowingArcProps, Territory3DProps, LABEL_Z, roundedRect(), useZoneGeometry() (+62 more)

### Community 3 - "CameraRig.tsx"
Cohesion: 0.12
Nodes (14): CameraRig, CameraView, CITY_CENTER, fitDistance(), IntroState, OFFSET_LENGTH, PORTRAIT_TARGET, SavedView (+6 more)

### Community 5 - "constants.ts"
Cohesion: 0.19
Nodes (11): BACKGROUND_COLOR, FIGURE_ARC, FIGURE_RING, HEX_SKIRT_DEPTH, HEX_TOP_RADIUS, MAX_FIGURES, PAVING_COLOR, HexBase (+3 more)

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
Nodes (19): draco3dgltf, eslint, eslint-plugin-react-refresh, @gltf-transform/core, devDependencies, draco3dgltf, eslint, eslint-plugin-react-refresh (+11 more)

### Community 10 - "CardHandPanel.tsx"
Cohesion: 0.10
Nodes (24): CardHand, EMPTY_HAND, CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet(), INSTANT_EVENTS (+16 more)

### Community 11 - "dependencies"
Cohesion: 0.13
Nodes (15): firebase, dependencies, firebase, react, react-dom, @react-three/drei, @react-three/fiber, three (+7 more)

### Community 12 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, combat, deploy, dev, lint, preview, simulate (+2 more)

### Community 13 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + TypeScript + Vite

### Community 14 - "onlineStore.ts"
Cohesion: 0.05
Nodes (40): clearInviteFromUrl(), CODE_LENGTH, LOCAL_PARAM, makeRoomCode(), normalizeRoomCode(), readInviteCode(), OnlineSeat, AuthModule (+32 more)

### Community 17 - "SetupScreen.tsx"
Cohesion: 0.11
Nodes (22): applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName(), Dossier, DraftChange (+14 more)

### Community 18 - "GameMap.tsx"
Cohesion: 0.07
Nodes (36): BarricadeGlyph, BarricadeIcon, ConnectionLines, LineTone, Props, Backdrop, Cartouche, Legend (+28 more)

### Community 19 - "data/index.ts"
Cohesion: 0.05
Nodes (63): FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId(), lowerGoldTrim(), prepareModel(), ShadowFlags, splitSeaSides(), useBoardModels() (+55 more)

### Community 20 - "engine.ts"
Cohesion: 0.20
Nodes (11): audio, AudioContextCtor, getAudioContextCtor(), Graph, isIOS(), makeSilentWavUrl(), NavigatorWithSession, perceptual() (+3 more)

### Community 21 - "Territory3D.tsx"
Cohesion: 0.13
Nodes (14): ConquestPulse, ConquestPulseProps, HEX_RADIUS, NEUTRAL_COLOR, VARIANT_RING, phaseOf(), Territory3D, TerritoryBadge (+6 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.06
Nodes (48): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, CityLife (+40 more)

### Community 23 - "App.tsx"
Cohesion: 0.10
Nodes (18): App(), AppCrash(), GameBoard3D, loadBoard3D(), MAP_MODES, MAP_MODES_SHORT, ConfirmDialog(), ConfirmDialogProps (+10 more)

### Community 24 - "CombatSquad.tsx"
Cohesion: 0.16
Nodes (19): collectMaterials(), CombatClock, CombatClockRef, DIE_COLUMN_X, dieRestPosition(), dieRowZ(), FIGURE_SCALE, figureHome() (+11 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.15
Nodes (12): CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), CombatArena3D, LOOK, CombatSquad, seeded() (+4 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.12
Nodes (19): buildCombatView(), diceVerdicts(), hasWebGL(), attackKeys, BlitzSummary, CombatArena3D, CombatModal, CombatSequence() (+11 more)

### Community 27 - "traffic.ts"
Cohesion: 0.10
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.16
Nodes (15): src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, CAMERA_FOV, CAMERA_OFFSET, CAMERA_TARGET, GameBoard3D() (+7 more)

### Community 29 - "VictoryModal.tsx"
Cohesion: 0.18
Nodes (14): CONDITION_LABELS, VictoryModal, ChroniclePanel, DispatchItem, TONE_LABEL, PrologueScreen(), CHRONICLER, EPILOGUES (+6 more)

### Community 30 - "engine/index.ts"
Cohesion: 0.06
Nodes (75): effects, fromId, GAMES, PLAYERS, results, rounds, chronicle, GAMES (+67 more)

### Community 31 - "install.ts"
Cohesion: 0.23
Nodes (11): InstallHint, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners, notify() (+3 more)

### Community 32 - "AudioControls.tsx"
Cohesion: 0.15
Nodes (11): AudioControls, QUALITY_OPTIONS, SPEED_OPTIONS, VolumeSlider, VolumeSliderProps, AudioStore, clamp01(), DEFAULTS (+3 more)

### Community 33 - "Sidebar.tsx"
Cohesion: 0.14
Nodes (13): CardHandPanel, SegmentedControl, SegmentedControlProps, SegmentOption, BottomSheet, LABEL, NEXT, SheetLevel (+5 more)

### Community 34 - "sfx.ts"
Cohesion: 0.24
Nodes (9): bell(), brass(), midi(), NoiseSpec, playSfx(), SFX, SfxFn, tone() (+1 more)

### Community 35 - "music.ts"
Cohesion: 0.33
Nodes (5): Layer, LAYERS, MIX, PROGRESSION, VICTORY_PAD

### Community 36 - "AudioEngine"
Cohesion: 0.23
Nodes (6): AudioEngine, isRunning(), TimedSfx, MusicMood, SfxName, SfxOptions

### Community 37 - "CombatDie.tsx"
Cohesion: 0.14
Nodes (15): DIE_SIZE, BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, bounceHeight(), BOUNCES (+7 more)

### Community 38 - "ArenaEmblem.tsx"
Cohesion: 0.40
Nodes (5): ArenaEmblem(), ArenaEmblemProps, Vec3Tuple, DieThrow, EMBLEM_URLS

### Community 39 - "useGameAudio.ts"
Cohesion: 0.60
Nodes (5): eliminatedCount(), moodFor(), sfxForTransition(), totalTroops(), useGameAudio()

### Community 40 - "AttackPanel.tsx"
Cohesion: 0.20
Nodes (9): TroopStepper, TroopStepperProps, AttackPanel, AttackPanelProps, DiceChoice, MODE_OPTIONS, MODE_OPTIONS_SHORT, OccupyBody() (+1 more)

### Community 42 - "PhaseBar.tsx"
Cohesion: 0.20
Nodes (12): BarricadeButton, PhaseBar, PhaseStepper, TurnIdentity, canStillBarricade(), PHASE_INDEX, phaseHint(), PhaseMeta (+4 more)

### Community 43 - "TERRITORY_DEFINITIONS"
Cohesion: 0.13
Nodes (15): EventTargetBar, INSTRUCTION, CardPicker, CardPickerProps, PlayerPicker, PlayerPickerProps, CoachMark, MapDock (+7 more)

### Community 45 - "BoardEnvironment.tsx"
Cohesion: 0.14
Nodes (12): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, OwnershipDecal, OwnershipDecalProps, setGlowLevel() (+4 more)

### Community 47 - "settingsStore.ts"
Cohesion: 0.36
Nodes (9): CPU_DELAY_FACTOR, DEFAULTS, QUALITIES, read(), Settings, SettingsStore, SPEEDS, GraphicsQuality (+1 more)

### Community 48 - "useStageCursorSide.ts"
Cohesion: 0.39
Nodes (7): getServerSnapshot(), getSnapshot(), listeners, onPointerMove(), StageSide, subscribe(), useStageCursorSide()

### Community 49 - "StableHtml.tsx"
Cohesion: 0.50
Nodes (3): HtmlPortalContext, StableHtml(), StableHtmlProps

### Community 50 - "CombatDice2D.tsx"
Cohesion: 0.19
Nodes (12): ClockDriverProps, CombatArena3DProps, SceneProps, AnimatedDie, AnimatedDieProps, CombatDice2D, CombatDice2DProps, CombatDieProps (+4 more)

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.20
Nodes (9): Architettura, Attacco, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify, Preferenze (+1 more)

### Community 59 - "useGameStore"
Cohesion: 0.24
Nodes (15): GameScreen(), BoardScene(), TERRITORY_IDS, ZONE_IDS, GameMap(), orderFromPrefs(), reachableFriendly(), controlledZones() (+7 more)

### Community 60 - "useControl.ts"
Cohesion: 0.28
Nodes (12): ActInterlude, controllerUid(), drivesIndex(), isLocalTurn(), runsAI(), viewerId(), waitingLabel(), useDrivesCurrent() (+4 more)

### Community 63 - "RoomScreen.tsx"
Cohesion: 0.24
Nodes (8): RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, inviteLink(), allSeatsTaken(), Seat

### Community 65 - "FACTION_DEFINITIONS"
Cohesion: 0.25
Nodes (9): CSSVarName, cssVars(), FactionEmblem, PlayerPanel, PlayerRow, PlayerRowProps, PlayerStats, TitleScreen() (+1 more)

## Knowledge Gaps
- **302 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+297 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `types/index.ts` to `FACTION_DEFINITIONS`, `traffic.ts`, `CardHandPanel.tsx`, `GameMap.tsx`, `data/index.ts`, `Territory3D.tsx`, `Traffic.tsx`, `useGameStore`, `engine/index.ts`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Why does `MusicMood` connect `AudioEngine` to `types/index.ts`, `music.ts`, `MusicDirector`, `useGameAudio.ts`, `engine.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Why does `MusicDirector` connect `MusicDirector` to `music.ts`, `engine.ts`, `AudioEngine`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _302 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06609195402298851 - nodes in this community are weakly interconnected._
- **Should `CameraRig.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._