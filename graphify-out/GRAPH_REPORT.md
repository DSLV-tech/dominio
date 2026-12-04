# Graph Report - dominio-game  (2026-12-04)

## Corpus Check
- 180 files · ~87,916 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1287 nodes · 3252 edges · 80 communities (60 shown, 20 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.54)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fa1eaa41`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout2d.ts
- Dominio — migliorie proposte
- types/index.ts
- constants.ts
- engine.ts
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
- data/index.ts
- AudioEngine
- Territory3D.tsx
- Traffic.tsx
- App.tsx
- CombatSquad.tsx
- CombatArena3D.tsx
- combatTimeline.ts
- traffic.ts
- CombatModal.tsx
- storyStore.ts
- engine/index.ts
- install.ts
- music.ts
- sfx.ts
- TerritoryBadge.tsx
- TerritoryNode.tsx
- MusicDirector
- CombatDie.tsx
- useGameStore
- BoardScene.tsx
- AttackPanel.tsx
- FactionId
- PhaseBar.tsx
- ai.ts
- engine/combat.ts
- BoardEnvironment.tsx
- ZoneOutline.tsx
- AudioControls.tsx
- useStageCursorSide.ts
- Sidebar.tsx
- CombatDice2D.tsx
- Dominio — note per Claude
- story-check.ts
- types.ts
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- TroopFigures.tsx
- useGameAudio.ts
- onlineStore.ts
- simulate.ts
- @types/react-dom
- events.ts
- eslint-plugin-react-hooks
- compress-models.sh
- ArenaEmblem.tsx
- globals
- layout.spec.ts
- rules-check.ts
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
7. `useUIStore` - 23 edges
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

## Communities (80 total, 20 thin omitted)

### Community 0 - "layout2d.ts"
Cohesion: 0.16
Nodes (16): ConnectionLines, LineTone, Props, BENDS, CONNECTION_ROUTES, ConnectionRoute, hitsOtherNode(), inside() (+8 more)

### Community 1 - "Dominio — migliorie proposte"
Cohesion: 0.13
Nodes (14): 10. Test automatici del layout sui telefoni — medio, M, 11. Online: la partita non si ferma se esce chi ha creato la stanza — medio, L, 12. Rifiniture — basso, S, 1. Salvataggio automatico della partita e «Continua» — alto, M, 2. Probabilità di vittoria nel pannello d'attacco — alto, M, 3. Colori delle fazioni leggibili per i daltonici — alto, S, 4. Parametri di bilanciamento in un modulo — alto, S, 5. Lint a zero e controlli a ogni push — medio, S (+6 more)

### Community 2 - "types/index.ts"
Cohesion: 0.06
Nodes (87): ConnectionArcs, ConnectionArcsProps, FlowingArc, FlowingArcProps, Territory3DProps, ZoneOutlineProps, CombatSequenceProps, SequenceState (+79 more)

### Community 3 - "constants.ts"
Cohesion: 0.15
Nodes (17): IntroState, SavedView, UP, cameraView, CITY_CENTER, fitDistance(), OFFSET_LENGTH, PORTRAIT_TARGET (+9 more)

### Community 4 - "engine.ts"
Cohesion: 0.20
Nodes (11): audio, AudioContextCtor, getAudioContextCtor(), Graph, isIOS(), makeSilentWavUrl(), NavigatorWithSession, perceptual() (+3 more)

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
Nodes (21): draco3dgltf, eslint, @eslint/js, eslint-plugin-react-refresh, @gltf-transform/core, @gltf-transform/extensions, devDependencies, draco3dgltf (+13 more)

### Community 10 - "CardHandPanel.tsx"
Cohesion: 0.12
Nodes (22): CardHand, EMPTY_HAND, CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet(), INSTANT_EVENTS (+14 more)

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
Cohesion: 0.12
Nodes (18): Backdrop, Cartouche, Legend, MapDefs, WAVE_PATHS, ZoneHeader, ZonePanel, ZonePanelProps (+10 more)

### Community 19 - "data/index.ts"
Cohesion: 0.06
Nodes (53): FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId(), lowerGoldTrim(), prepareModel(), ShadowFlags, splitSeaSides(), useBoardModels() (+45 more)

### Community 21 - "Territory3D.tsx"
Cohesion: 0.12
Nodes (17): ConquestPulse, ConquestPulseProps, HEX_RADIUS, HEX_SKIRT_DEPTH, HEX_TOP_RADIUS, NEUTRAL_COLOR, PAVING_COLOR, VARIANT_RING (+9 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.06
Nodes (44): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, CityLife (+36 more)

### Community 23 - "App.tsx"
Cohesion: 0.11
Nodes (18): App(), GameBoard3D, loadBoard3D(), MAP_MODES, MAP_MODES_SHORT, CombatBriefSlot, ConfirmDialog(), ConfirmDialogProps (+10 more)

### Community 24 - "CombatSquad.tsx"
Cohesion: 0.16
Nodes (17): collectMaterials(), CombatClock, DIE_COLUMN_X, dieRestPosition(), dieRowZ(), FIGURE_SCALE, figureHome(), figureTarget() (+9 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.13
Nodes (14): CombatClockRef, CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), ClockDriverProps, CombatArena3D, LOOK (+6 more)

### Community 26 - "combatTimeline.ts"
Cohesion: 0.38
Nodes (4): AI_COMBAT_SPEED, AI_RESULT_HOLD_MS, combatDurationMs(), REDUCED_MOTION_SPEED

### Community 27 - "traffic.ts"
Cohesion: 0.09
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "CombatModal.tsx"
Cohesion: 0.06
Nodes (43): AppCrash(), src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, GameBoard3D(), budgetFor(), HIGH (+35 more)

### Community 29 - "storyStore.ts"
Cohesion: 0.17
Nodes (17): ActInterlude, PrologueScreen(), StoryArt, StoryArtProps, TitleScreen(), PROLOGUE, useAutosave(), clearSavedGame() (+9 more)

### Community 30 - "engine/index.ts"
Cohesion: 0.30
Nodes (12): baseReinforcements(), calculateReinforcements(), factionBonus(), scioperoPenalty(), setCashBonus(), zoneBonus(), checkElimination(), checkPoliticalControl() (+4 more)

### Community 31 - "install.ts"
Cohesion: 0.23
Nodes (11): InstallHint, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners, notify() (+3 more)

### Community 32 - "music.ts"
Cohesion: 0.18
Nodes (9): Layer, LAYERS, MIX, PROGRESSION, VICTORY_PAD, TimedSfx, MusicMood, SfxName (+1 more)

### Community 33 - "sfx.ts"
Cohesion: 0.24
Nodes (9): bell(), brass(), midi(), NoiseSpec, playSfx(), SFX, SfxFn, tone() (+1 more)

### Community 34 - "TerritoryBadge.tsx"
Cohesion: 0.25
Nodes (8): TerritoryBadge, TroopDeltaChip(), Z_IDLE, Z_NAMED, formatDelta(), TROOP_DELTA_MS, TroopDelta, useTroopDelta()

### Community 35 - "TerritoryNode.tsx"
Cohesion: 0.22
Nodes (8): BarricadeGlyph, BarricadeIcon, FactionMark, NodeVariant, Props, TerritoryNode, VARIANT_TEXT, TerritoryDefinition

### Community 37 - "CombatDie.tsx"
Cohesion: 0.15
Nodes (14): DIE_SIZE, BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, bounceHeight(), BOUNCES (+6 more)

### Community 38 - "useGameStore"
Cohesion: 0.19
Nodes (22): OccupyBody(), OccupyDialog, absentSeats(), autopilotHere(), AWAY_MS, controllerUid(), cpuDriverUid(), drivesIndex() (+14 more)

### Community 39 - "BoardScene.tsx"
Cohesion: 0.33
Nodes (9): BoardScene(), TERRITORY_IDS, ZONE_IDS, CameraRig, Territory3D, GameMap(), controlledZones(), useTerritoryInteraction() (+1 more)

### Community 40 - "AttackPanel.tsx"
Cohesion: 0.12
Nodes (11): SegmentedControl, SegmentedControlProps, SegmentOption, TroopStepper, TroopStepperProps, AttackPanelProps, DiceChoice, MODE_OPTIONS (+3 more)

### Community 41 - "FactionId"
Cohesion: 0.22
Nodes (9): TerritoryBadgeProps, FactionGlyph, FactionGlyphProps, GLYPHS, DossierProps, FactionPickerProps, PlayerDraft, SeatDraft (+1 more)

### Community 42 - "PhaseBar.tsx"
Cohesion: 0.06
Nodes (37): EventTargetBar, INSTRUCTION, CardPicker, CardPickerProps, PlayerPicker, PlayerPickerProps, CSSVarName, cssVars() (+29 more)

### Community 43 - "ai.ts"
Cohesion: 0.23
Nodes (20): AIAction, aiChooseAttack(), aiChooseBarricade(), aiChooseEvent(), aiChooseMovement(), aiChooseOccupation(), aiChooseReinforcement(), AIMovementDecision (+12 more)

### Community 44 - "engine/combat.ts"
Cohesion: 0.11
Nodes (28): Case, effects, fromId, targetsWithOdds(), TERRITORY_DEFINITIONS, AttackOrderContext, AttackValidationResult, clampAttackDice() (+20 more)

### Community 45 - "BoardEnvironment.tsx"
Cohesion: 0.29
Nodes (6): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, setGlowLevel()

### Community 46 - "ZoneOutline.tsx"
Cohesion: 0.24
Nodes (9): LABEL_LIFT, LabelPlacement, LABEL_Z, roundedRect(), useZoneGeometry(), ZoneGeometry, ZoneLabel, ZoneLabelProps (+1 more)

### Community 47 - "AudioControls.tsx"
Cohesion: 0.15
Nodes (11): AudioControls, QUALITY_OPTIONS, SPEED_OPTIONS, VolumeSlider, VolumeSliderProps, AudioStore, clamp01(), DEFAULTS (+3 more)

### Community 48 - "useStageCursorSide.ts"
Cohesion: 0.39
Nodes (7): getServerSnapshot(), getSnapshot(), listeners, onPointerMove(), StageSide, subscribe(), useStageCursorSide()

### Community 49 - "Sidebar.tsx"
Cohesion: 0.12
Nodes (16): CardHandPanel, BottomSheet, LABEL, NEXT, SheetLevel, LogPanel, Sidebar, CONDITION_LABELS (+8 more)

### Community 50 - "CombatDice2D.tsx"
Cohesion: 0.22
Nodes (9): CombatArena3DProps, SceneProps, AnimatedDie, AnimatedDieProps, CombatDice2D, CombatDice2DProps, CombatDieProps, CombatView (+1 more)

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.18
Nodes (10): Architettura, Attacco, Bilanciamento, controlli, ripieghi, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify (+2 more)

### Community 52 - "story-check.ts"
Cohesion: 0.25
Nodes (7): chronicle, GAMES, kinds, lastChronicle, perGame, PLAYERS, seen

### Community 53 - "types.ts"
Cohesion: 0.07
Nodes (29): AuthModule, FirebaseConfig, firebaseTransport, FirestoreModule, isFirebaseConfigured(), load(), Loaded, readConfig() (+21 more)

### Community 58 - "TroopFigures.tsx"
Cohesion: 0.25
Nodes (6): FIGURE_ARC, FIGURE_RING, MAX_FIGURES, Placement, TroopFigures, TroopFiguresProps

### Community 59 - "useGameAudio.ts"
Cohesion: 0.60
Nodes (5): eliminatedCount(), moodFor(), sfxForTransition(), totalTroops(), useGameAudio()

### Community 60 - "onlineStore.ts"
Cohesion: 0.09
Nodes (21): RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, clearInviteFromUrl(), CODE_LENGTH, inviteLink() (+13 more)

### Community 61 - "simulate.ts"
Cohesion: 0.20
Nodes (9): args, GAMES, PLAYERS, positional, results, rounds, Balance, overrideBalance() (+1 more)

### Community 64 - "events.ts"
Cohesion: 0.31
Nodes (9): addEffect(), canPlayEventCard(), drawEventCards(), drawTerritoryCards(), EventCardResult, NO_TERRITORIES, removeCardFromHand(), resolveEventCard() (+1 more)

### Community 69 - "ArenaEmblem.tsx"
Cohesion: 0.28
Nodes (8): ArenaEmblem(), ArenaEmblemProps, Vec3Tuple, DieThrow, CombatSquadProps, FigureProps, EMBLEM_URLS, CombatSide

### Community 75 - "layout.spec.ts"
Cohesion: 0.38
Nodes (5): clickNode(), expectClean(), layoutProblems(), SIZES, visibleNodes()

### Community 85 - "barricade.ts"
Cohesion: 0.67
Nodes (5): barricadeBlocker(), barricadeCost(), barricadeSpots(), buildBarricade(), dropBarricade()

## Knowledge Gaps
- **352 isolated node(s):** `SIZES`, `RoomSnapshot`, `SHORT`, `name`, `private` (+347 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `types/index.ts` to `layout2d.ts`, `events.ts`, `TerritoryBadge.tsx`, `zoneLabels.ts`, `BoardScene.tsx`, `AttackPanel.tsx`, `FactionId`, `PhaseBar.tsx`, `ai.ts`, `engine/combat.ts`, `ZoneOutline.tsx`, `data/index.ts`, `Territory3D.tsx`, `Traffic.tsx`, `barricade.ts`, `traffic.ts`, `engine/index.ts`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Why does `MusicDirector` connect `MusicDirector` to `music.ts`, `engine.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Why does `MusicMood` connect `music.ts` to `types/index.ts`, `engine.ts`, `MusicDirector`, `AudioEngine`, `useGameAudio.ts`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **What connects `SIZES`, `RoomSnapshot`, `SHORT` to the rest of the system?**
  _352 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dominio — migliorie proposte` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.056380316930775644 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._