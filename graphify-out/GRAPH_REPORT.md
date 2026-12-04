# Graph Report - dominio-game  (2026-12-01)

## Corpus Check
- 168 files · ~76,928 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1193 nodes · 3040 edges · 67 communities (50 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.54)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7a3bcb55`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- narrative.ts
- Dominio — migliorie proposte
- types/index.ts
- constants.ts
- MusicDirector
- HexBase.tsx
- compilerOptions
- compilerOptions
- package.json
- devDependencies
- CardHandPanel.tsx
- dependencies
- scripts
- React + TypeScript + Vite
- types.ts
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
- storyStore.ts
- engine/index.ts
- install.ts
- AudioControls.tsx
- Sidebar.tsx
- sfx.ts
- music.ts
- AudioEngine
- CombatDie.tsx
- combatTimeline.ts
- useGameAudio.ts
- AttackPanel.tsx
- @eslint/js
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
- gameStore.ts
- onlineStore.ts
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
1. `TerritoryId` - 74 edges
2. `useGameStore` - 43 edges
3. `GameState` - 39 edges
4. `FactionId` - 34 edges
5. `PlayerId` - 32 edges
6. `TERRITORY_DEFINITIONS` - 26 edges
7. `FACTION_DEFINITIONS` - 22 edges
8. `compilerOptions` - 21 edges
9. `useStoryStore` - 20 edges
10. `useUIStore` - 20 edges

## Surprising Connections (you probably didn't know these)
- `RoadOut` --references--> `TerritoryId`  [EXTRACTED]
  scripts/traffic.ts → src/types/map.ts
- `Case` --references--> `TerritoryId`  [EXTRACTED]
  scripts/combat-check.ts → src/types/map.ts
- `Case` --references--> `FactionId`  [EXTRACTED]
  scripts/combat-check.ts → src/types/player.ts
- `phaseOf()` --references--> `TerritoryId`  [EXTRACTED]
  src/components/board3d/Territory3D.tsx → src/types/map.ts
- `TerritoryBadgeProps` --references--> `TerritoryId`  [EXTRACTED]
  src/components/board3d/TerritoryBadge.tsx → src/types/map.ts

## Import Cycles
- None detected.

## Communities (67 total, 17 thin omitted)

### Community 0 - "narrative.ts"
Cohesion: 0.09
Nodes (32): GuidePanel, ZONE_ORDER, COACH_STEPS, CoachContext, CoachStep, actForRound(), EVENT_ARTICLES, STORY_ACTS (+24 more)

### Community 1 - "Dominio — migliorie proposte"
Cohesion: 0.14
Nodes (13): 10. Test automatici del layout sui telefoni — medio, M, 11. Online: la partita non si ferma se esce chi ha creato la stanza — medio, L, 12. Rifiniture — basso, S, 1. Salvataggio automatico della partita e «Continua» — alto, M, 2. Probabilità di vittoria nel pannello d'attacco — alto, M, 3. Colori delle fazioni leggibili per i daltonici — alto, S, 4. Parametri di bilanciamento in un modulo — alto, S, 5. Lint a zero e controlli a ogni push — medio, S (+5 more)

### Community 2 - "types/index.ts"
Cohesion: 0.06
Nodes (88): Case, TERRITORY_IDS, ZONE_IDS, CameraRig, ConnectionArcs, ConnectionArcsProps, FlowingArc, FlowingArcProps (+80 more)

### Community 3 - "constants.ts"
Cohesion: 0.14
Nodes (18): CameraView, CITY_CENTER, fitDistance(), IntroState, OFFSET_LENGTH, PORTRAIT_TARGET, SavedView, UP (+10 more)

### Community 5 - "HexBase.tsx"
Cohesion: 0.29
Nodes (6): HEX_SKIRT_DEPTH, HEX_TOP_RADIUS, PAVING_COLOR, HexBase, HexBaseProps, damp()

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
Cohesion: 0.09
Nodes (23): CardHand, EMPTY_HAND, CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet(), INSTANT_EVENTS (+15 more)

### Community 11 - "dependencies"
Cohesion: 0.13
Nodes (15): firebase, dependencies, firebase, react, react-dom, @react-three/drei, @react-three/fiber, three (+7 more)

### Community 12 - "scripts"
Cohesion: 0.20
Nodes (10): scripts, build, combat, deploy, dev, lint, preview, simulate (+2 more)

### Community 13 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the ESLint configuration, React Compiler, React + TypeScript + Vite

### Community 14 - "types.ts"
Cohesion: 0.05
Nodes (42): RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, clearInviteFromUrl(), CODE_LENGTH, inviteLink() (+34 more)

### Community 17 - "SetupScreen.tsx"
Cohesion: 0.09
Nodes (32): JoinScreen(), applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName(), Dossier (+24 more)

### Community 18 - "GameMap.tsx"
Cohesion: 0.06
Nodes (40): BarricadeGlyph, BarricadeIcon, ConnectionLines, LineTone, Props, Backdrop, Cartouche, Legend (+32 more)

### Community 19 - "data/index.ts"
Cohesion: 0.10
Nodes (33): FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId(), lowerGoldTrim(), prepareModel(), setGlowLevel(), ShadowFlags, splitSeaSides() (+25 more)

### Community 20 - "engine.ts"
Cohesion: 0.20
Nodes (11): audio, AudioContextCtor, getAudioContextCtor(), Graph, isIOS(), makeSilentWavUrl(), NavigatorWithSession, perceptual() (+3 more)

### Community 21 - "Territory3D.tsx"
Cohesion: 0.12
Nodes (15): ConquestPulse, ConquestPulseProps, FIGURE_ARC, FIGURE_RING, HEX_RADIUS, MAX_FIGURES, NEUTRAL_COLOR, VARIANT_RING (+7 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.06
Nodes (47): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, CityLife (+39 more)

### Community 23 - "App.tsx"
Cohesion: 0.10
Nodes (19): App(), AppCrash(), GameBoard3D, loadBoard3D(), MAP_MODES, MAP_MODES_SHORT, ConfirmDialog(), ConfirmDialogProps (+11 more)

### Community 24 - "CombatSquad.tsx"
Cohesion: 0.14
Nodes (21): collectMaterials(), CombatClock, CombatClockRef, DIE_COLUMN_X, dieRestPosition(), dieRowZ(), FIGURE_SCALE, figureHome() (+13 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.14
Nodes (14): ArenaEmblem(), ArenaEmblemProps, Vec3Tuple, CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), CombatArena3D (+6 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.17
Nodes (12): hasWebGL(), attackKeys, BlitzSummary, CombatArena3D, CombatModal, CombatSequence(), DiceTally, seedOf() (+4 more)

### Community 27 - "traffic.ts"
Cohesion: 0.10
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.22
Nodes (11): src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, GameBoard3D(), budgetFor(), HIGH, isConstrainedDevice() (+3 more)

### Community 29 - "storyStore.ts"
Cohesion: 0.14
Nodes (20): CONDITION_LABELS, VictoryModal, ChroniclePanel, DispatchItem, TONE_LABEL, PrologueScreen(), CHRONICLER, EPILOGUES (+12 more)

### Community 30 - "engine/index.ts"
Cohesion: 0.06
Nodes (82): effects, fromId, GAMES, PLAYERS, results, rounds, chronicle, GAMES (+74 more)

### Community 31 - "install.ts"
Cohesion: 0.23
Nodes (11): InstallHint, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners, notify() (+3 more)

### Community 32 - "AudioControls.tsx"
Cohesion: 0.15
Nodes (10): AudioControls, QUALITY_OPTIONS, SPEED_OPTIONS, VolumeSlider, VolumeSliderProps, AudioStore, clamp01(), DEFAULTS (+2 more)

### Community 33 - "Sidebar.tsx"
Cohesion: 0.16
Nodes (11): CardHandPanel, SegmentedControl, SegmentedControlProps, SegmentOption, BottomSheet, LABEL, NEXT, SheetLevel (+3 more)

### Community 34 - "sfx.ts"
Cohesion: 0.24
Nodes (9): bell(), brass(), midi(), NoiseSpec, playSfx(), SFX, SfxFn, tone() (+1 more)

### Community 35 - "music.ts"
Cohesion: 0.33
Nodes (5): Layer, LAYERS, MIX, PROGRESSION, VICTORY_PAD

### Community 36 - "AudioEngine"
Cohesion: 0.27
Nodes (5): AudioEngine, isRunning(), AudioSettings, MusicMood, SfxOptions

### Community 37 - "CombatDie.tsx"
Cohesion: 0.15
Nodes (14): DIE_SIZE, BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, bounceHeight(), BOUNCES (+6 more)

### Community 38 - "combatTimeline.ts"
Cohesion: 0.19
Nodes (10): buildCombatView(), diceVerdicts(), seeded(), ImpactBurst, ImpactBurstProps, AI_COMBAT_SPEED, AI_RESULT_HOLD_MS, COMBAT_MS (+2 more)

### Community 39 - "useGameAudio.ts"
Cohesion: 0.60
Nodes (5): eliminatedCount(), moodFor(), sfxForTransition(), totalTroops(), useGameAudio()

### Community 40 - "AttackPanel.tsx"
Cohesion: 0.13
Nodes (10): TroopStepper, TroopStepperProps, AttackPanelProps, DiceChoice, MODE_OPTIONS, MODE_OPTIONS_SHORT, OddsChips, TargetOdds (+2 more)

### Community 42 - "PhaseBar.tsx"
Cohesion: 0.13
Nodes (17): AttackPanel, CoachMark, MapDock, PhaseHint, BarricadeButton, PhaseBar, PhaseStepper, TurnIdentity (+9 more)

### Community 45 - "BoardEnvironment.tsx"
Cohesion: 0.13
Nodes (13): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, OwnershipDecal, OwnershipDecalProps, skyRuntime (+5 more)

### Community 47 - "settingsStore.ts"
Cohesion: 0.36
Nodes (9): CPU_DELAY_FACTOR, DEFAULTS, QUALITIES, read(), Settings, SettingsStore, SPEEDS, GraphicsQuality (+1 more)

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

### Community 59 - "gameStore.ts"
Cohesion: 0.20
Nodes (13): GameScreen(), BoardScene(), GameMap(), TerritoryInfoCard, TerritoryInfoCardProps, TERRITORY_LORE, reachableFriendly(), controlledZones() (+5 more)

### Community 60 - "onlineStore.ts"
Cohesion: 0.14
Nodes (16): controllerUid(), drivesIndex(), isLocalTurn(), OnlineSeat, runsAI(), viewerId(), OnlinePhase, OnlineStore (+8 more)

### Community 65 - "FACTION_DEFINITIONS"
Cohesion: 0.13
Nodes (17): EventTargetBar, INSTRUCTION, CardPicker, CardPickerProps, PlayerPicker, PlayerPickerProps, CSSVarName, cssVars() (+9 more)

## Knowledge Gaps
- **321 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+316 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `types/index.ts` to `narrative.ts`, `FACTION_DEFINITIONS`, `AttackPanel.tsx`, `gameStore.ts`, `TerritoryBadge.tsx`, `GameMap.tsx`, `data/index.ts`, `Territory3D.tsx`, `Traffic.tsx`, `traffic.ts`, `engine/index.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Why does `MusicDirector` connect `MusicDirector` to `music.ts`, `engine.ts`, `AudioEngine`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Why does `useGameStore` connect `gameStore.ts` to `narrative.ts`, `FACTION_DEFINITIONS`, `types/index.ts`, `Sidebar.tsx`, `useGameAudio.ts`, `AttackPanel.tsx`, `CardHandPanel.tsx`, `PhaseBar.tsx`, `BoardEnvironment.tsx`, `SetupScreen.tsx`, `GameMap.tsx`, `App.tsx`, `CombatModal.tsx`, `onlineStore.ts`, `storyStore.ts`, `engine/index.ts`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _321 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `narrative.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08502024291497975 - nodes in this community are weakly interconnected._
- **Should `Dominio — migliorie proposte` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._