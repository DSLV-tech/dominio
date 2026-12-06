# Graph Report - dominio-game  (2026-12-06)

## Corpus Check
- 182 files · ~89,007 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1297 nodes · 3289 edges · 77 communities (57 shown, 20 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.54)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5108c5e1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout2d.ts
- Dominio — migliorie proposte
- MusicDirector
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
- data/index.ts
- constants.ts
- Traffic.tsx
- App.tsx
- arenaLayout.ts
- CombatArena3D.tsx
- CombatModal.tsx
- traffic.ts
- GameBoard3D.tsx
- storyStore.ts
- engine.ts
- BoardScene.tsx
- PhaseBar.tsx
- types.ts
- FactionId
- sfx.ts
- AudioEngine
- CombatDie.tsx
- useGameStore
- ZoneOutline.tsx
- AttackPanel.tsx
- ArenaEmblem.tsx
- RoomTransport
- TroopFigures.tsx
- engine/index.ts
- BoardEnvironment.tsx
- install.ts
- PlayerPanel.tsx
- useGameAudio.ts
- useStageCursorSide.ts
- CombatDice2D.tsx
- Dominio — note per Claude
- audioStore.ts
- firebaseTransport.ts
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- AudioControls.tsx
- music.ts
- onlineStore.ts
- @eslint/js
- eslint-plugin-react-hooks
- compress-models.sh
- CombatSquad.tsx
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

## Communities (77 total, 20 thin omitted)

### Community 0 - "layout2d.ts"
Cohesion: 0.16
Nodes (16): ConnectionLines, LineTone, Props, BENDS, CONNECTION_ROUTES, ConnectionRoute, hitsOtherNode(), inside() (+8 more)

### Community 1 - "Dominio — migliorie proposte"
Cohesion: 0.13
Nodes (14): 10. Test automatici del layout sui telefoni — medio, M, 11. Online: la partita non si ferma se esce chi ha creato la stanza — medio, L, 12. Rifiniture — basso, S, 1. Salvataggio automatico della partita e «Continua» — alto, M, 2. Probabilità di vittoria nel pannello d'attacco — alto, M, 3. Colori delle fazioni leggibili per i daltonici — alto, S, 4. Parametri di bilanciamento in un modulo — alto, S, 5. Lint a zero e controlli a ogni push — medio, S (+6 more)

### Community 3 - "CameraRig.tsx"
Cohesion: 0.12
Nodes (17): CameraRig, IntroState, SavedView, UP, cameraView, CITY_CENTER, fitDistance(), OFFSET_LENGTH (+9 more)

### Community 4 - "types/index.ts"
Cohesion: 0.06
Nodes (86): ConnectionArcs, ConnectionArcsProps, FlowingArc, FlowingArcProps, Territory3DProps, ZoneOutlineProps, ZONE_ORDER, Props (+78 more)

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
Nodes (29): AppCrash(), CardHand, EMPTY_HAND, CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet() (+21 more)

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
Cohesion: 0.09
Nodes (30): GameScreen(), JoinScreen(), applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName() (+22 more)

### Community 18 - "GameMap.tsx"
Cohesion: 0.11
Nodes (19): Backdrop, Cartouche, Legend, MapDefs, WAVE_PATHS, ZoneHeader, ZonePanel, ZonePanelProps (+11 more)

### Community 19 - "narrative.ts"
Cohesion: 0.16
Nodes (20): actForRound(), EVENT_ARTICLES, STORY_ACTS, actNumber(), beatToDispatch(), capitalize(), detectStoryBeats(), factionOf() (+12 more)

### Community 20 - "data/index.ts"
Cohesion: 0.08
Nodes (38): FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId(), lowerGoldTrim(), prepareModel(), ShadowFlags, splitSeaSides(), useBoardModels() (+30 more)

### Community 21 - "constants.ts"
Cohesion: 0.17
Nodes (15): ConquestPulse, ConquestPulseProps, BACKGROUND_COLOR, HEX_RADIUS, HEX_SKIRT_DEPTH, HEX_TOP_RADIUS, NEUTRAL_COLOR, PAVING_COLOR (+7 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.06
Nodes (44): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, CityLife (+36 more)

### Community 23 - "App.tsx"
Cohesion: 0.10
Nodes (22): GameBoard3D, MAP_MODES, MAP_MODES_SHORT, EventTargetBar, CombatBriefSlot, ConfirmDialog(), ConfirmDialogProps, AttackPanel (+14 more)

### Community 24 - "arenaLayout.ts"
Cohesion: 0.17
Nodes (16): CombatClock, DIE_COLUMN_X, DIE_SIZE, dieRestPosition(), dieRowZ(), FIGURE_SCALE, figureHome(), figureTarget() (+8 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.12
Nodes (12): CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), CombatArena3D, LightsProps, LOOK, runs (+4 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.13
Nodes (19): buildCombatView(), diceVerdicts(), BlitzSummary, CombatArena3D, CombatBrief, CombatModal, CombatSequence(), DiceTally (+11 more)

### Community 27 - "traffic.ts"
Cohesion: 0.09
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.20
Nodes (12): src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, GameBoard3D(), budgetFor(), HIGH, isConstrainedDevice() (+4 more)

### Community 29 - "storyStore.ts"
Cohesion: 0.12
Nodes (23): CONDITION_LABELS, VictoryModal, ActInterlude, ChroniclePanel, DispatchItem, TONE_LABEL, PrologueScreen(), StoryArt (+15 more)

### Community 30 - "engine.ts"
Cohesion: 0.20
Nodes (11): audio, AudioContextCtor, getAudioContextCtor(), Graph, isIOS(), makeSilentWavUrl(), NavigatorWithSession, perceptual() (+3 more)

### Community 31 - "BoardScene.tsx"
Cohesion: 0.33
Nodes (10): BoardScene(), TERRITORY_IDS, ZONE_IDS, territoriesBeforeAttack(), GameMap(), TerritoryInfoCardProps, controlledZones(), useBoardGame() (+2 more)

### Community 32 - "PhaseBar.tsx"
Cohesion: 0.17
Nodes (13): TroopStepper, TroopStepperProps, BarricadeButton, FastForward, PhaseBar, PhaseStepper, TurnIdentity, canStillBarricade() (+5 more)

### Community 33 - "types.ts"
Cohesion: 0.24
Nodes (12): read(), FACTIONS, isRecord(), KINDS, parseRoom(), parseSeat(), parseSeen(), parseSyncedState() (+4 more)

### Community 34 - "FactionId"
Cohesion: 0.08
Nodes (27): HtmlPortalContext, StableHtml(), StableHtmlProps, TerritoryBadge, TerritoryBadgeProps, TroopDeltaChip(), Z_IDLE, Z_NAMED (+19 more)

### Community 35 - "sfx.ts"
Cohesion: 0.24
Nodes (9): bell(), brass(), midi(), NoiseSpec, playSfx(), SFX, SfxFn, tone() (+1 more)

### Community 36 - "AudioEngine"
Cohesion: 0.23
Nodes (7): AudioEngine, isRunning(), TimedSfx, AudioSettings, MusicMood, SfxName, SfxOptions

### Community 37 - "CombatDie.tsx"
Cohesion: 0.15
Nodes (14): BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, bounceHeight(), BOUNCES, clamp01() (+6 more)

### Community 38 - "useGameStore"
Cohesion: 0.20
Nodes (21): OccupyBody(), absentSeats(), autopilotHere(), AWAY_MS, controllerUid(), cpuDriverUid(), drivesIndex(), HEARTBEAT_MS (+13 more)

### Community 39 - "ZoneOutline.tsx"
Cohesion: 0.24
Nodes (9): LABEL_LIFT, LabelPlacement, LABEL_Z, roundedRect(), useZoneGeometry(), ZoneGeometry, ZoneLabel, ZoneLabelProps (+1 more)

### Community 40 - "AttackPanel.tsx"
Cohesion: 0.09
Nodes (18): CardHandPanel, SegmentedControl, SegmentedControlProps, SegmentOption, AttackPanelProps, DiceChoice, MODE_OPTIONS, MODE_OPTIONS_SHORT (+10 more)

### Community 41 - "ArenaEmblem.tsx"
Cohesion: 0.50
Nodes (3): ArenaEmblem(), ArenaEmblemProps, EMBLEM_URLS

### Community 43 - "TroopFigures.tsx"
Cohesion: 0.25
Nodes (6): FIGURE_ARC, FIGURE_RING, MAX_FIGURES, Placement, TroopFigures, TroopFiguresProps

### Community 44 - "engine/index.ts"
Cohesion: 0.05
Nodes (89): Case, effects, fromId, args, GAMES, PLAYERS, positional, results (+81 more)

### Community 45 - "BoardEnvironment.tsx"
Cohesion: 0.14
Nodes (12): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, OwnershipDecal, OwnershipDecalProps, setGlowLevel() (+4 more)

### Community 46 - "install.ts"
Cohesion: 0.23
Nodes (11): InstallHint, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners, notify() (+3 more)

### Community 47 - "PlayerPanel.tsx"
Cohesion: 0.12
Nodes (19): CSSVarName, cssVars(), FactionEmblem, PlayerPanel, PlayerRow, PlayerRowProps, PlayerStats, RoomScreen() (+11 more)

### Community 48 - "useGameAudio.ts"
Cohesion: 0.24
Nodes (10): App(), loadBoard3D(), eliminatedCount(), moodFor(), sfxForTransition(), totalTroops(), useAudioUnlock(), useGameAudio() (+2 more)

### Community 49 - "useStageCursorSide.ts"
Cohesion: 0.39
Nodes (7): getServerSnapshot(), getSnapshot(), listeners, onPointerMove(), StageSide, subscribe(), useStageCursorSide()

### Community 50 - "CombatDice2D.tsx"
Cohesion: 0.24
Nodes (8): CombatArena3DProps, SceneProps, AnimatedDie, AnimatedDieProps, CombatDice2D, CombatDice2DProps, CombatView, DieVerdict

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.18
Nodes (10): Architettura, Attacco, Bilanciamento, controlli, ripieghi, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify (+2 more)

### Community 52 - "audioStore.ts"
Cohesion: 0.29
Nodes (5): AudioStore, clamp01(), DEFAULTS, readSettings(), useAudioStore

### Community 53 - "firebaseTransport.ts"
Cohesion: 0.13
Nodes (16): AuthModule, FirebaseConfig, firebaseTransport, FirestoreModule, isFirebaseConfigured(), load(), Loaded, readConfig() (+8 more)

### Community 58 - "AudioControls.tsx"
Cohesion: 0.18
Nodes (14): AudioControls, QUALITY_OPTIONS, SPEED_OPTIONS, VolumeSlider, VolumeSliderProps, CPU_DELAY_FACTOR, DEFAULTS, QUALITIES (+6 more)

### Community 59 - "music.ts"
Cohesion: 0.33
Nodes (5): Layer, LAYERS, MIX, PROGRESSION, VICTORY_PAD

### Community 60 - "onlineStore.ts"
Cohesion: 0.13
Nodes (12): clearInviteFromUrl(), CODE_LENGTH, LOCAL_PARAM, makeRoomCode(), normalizeRoomCode(), readInviteCode(), OnlineSeat, OnlinePhase (+4 more)

### Community 69 - "CombatSquad.tsx"
Cohesion: 0.18
Nodes (14): collectMaterials(), CombatClockRef, Vec3Tuple, ClockDriverProps, DieThrow, CombatDieProps, CombatSquad, CombatSquadProps (+6 more)

### Community 75 - "layout.spec.ts"
Cohesion: 0.38
Nodes (5): clickNode(), expectClean(), layoutProblems(), SIZES, visibleNodes()

## Knowledge Gaps
- **354 isolated node(s):** `SIZES`, `RoomSnapshot`, `SHORT`, `name`, `private` (+349 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `types/index.ts` to `layout2d.ts`, `FactionId`, `zoneLabels.ts`, `ZoneOutline.tsx`, `AttackPanel.tsx`, `engine/index.ts`, `PlayerPanel.tsx`, `narrative.ts`, `data/index.ts`, `constants.ts`, `Traffic.tsx`, `traffic.ts`, `BoardScene.tsx`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Why does `MusicDirector` connect `MusicDirector` to `music.ts`, `AudioEngine`, `engine.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Why does `MusicMood` connect `AudioEngine` to `MusicDirector`, `types/index.ts`, `useGameAudio.ts`, `music.ts`, `engine.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **What connects `SIZES`, `RoomSnapshot`, `SHORT` to the rest of the system?**
  _354 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dominio — migliorie proposte` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `CameraRig.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.055692055692055695 - nodes in this community are weakly interconnected._