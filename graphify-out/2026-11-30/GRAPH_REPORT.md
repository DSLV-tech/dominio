# Graph Report - dominio-game  (2026-11-30)

## Corpus Check
- 157 files · ~69,316 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1128 nodes · 2843 edges · 83 communities (65 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.52)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3e7f6592`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- FACTION_DEFINITIONS
- engine/index.ts
- TerritoryId
- CameraRig.tsx
- types/index.ts
- narrative.ts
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
- data/index.ts
- useGameStore
- constants.ts
- Traffic.tsx
- App.tsx
- arenaLayout.ts
- CombatArena3D.tsx
- CombatModal.tsx
- traffic.ts
- GameBoard3D.tsx
- ErrorBoundary
- ai.ts
- install.ts
- AudioControls.tsx
- AttackPanel.tsx
- data/story.ts
- gameStore.ts
- MusicDirector
- CombatDie.tsx
- engine.ts
- ZoneOutline.tsx
- AudioEngine
- sfx.ts
- PhaseBar.tsx
- uiStore.ts
- Boats.tsx
- BoardEnvironment.tsx
- events.ts
- settingsStore.ts
- useStageCursorSide.ts
- TerritoryBadge.tsx
- CombatDice2D.tsx
- Dominio — note per Claude
- music.ts
- reinforcements.ts
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- onlineStore.ts
- BoardScene.tsx
- useControl.ts
- types.ts
- CombatSquad.tsx
- RoomScreen.tsx
- TERRITORY_DEFINITIONS
- FactionId
- localTransport.ts
- codes.ts
- RoomTransport
- OccupyDialog.tsx
- useGameAudio.ts
- ImpactBurst.tsx
- @eslint/js
- eslint-plugin-react-hooks
- globals
- @gltf-transform/extensions
- three-mesh-bvh
- @types/react
- @types/react-dom
- @types/three
- typescript-eslint

## God Nodes (most connected - your core abstractions)
1. `TerritoryId` - 70 edges
2. `useGameStore` - 41 edges
3. `GameState` - 34 edges
4. `PlayerId` - 31 edges
5. `FactionId` - 30 edges
6. `TERRITORY_DEFINITIONS` - 24 edges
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
- `RoadTrack` --references--> `TerritoryId`  [EXTRACTED]
  src/components/board3d/ambient/roadNetwork.ts → src/types/map.ts
- `EventCardViewProps` --references--> `EventCard`  [EXTRACTED]
  src/components/cards/EventCardView.tsx → src/types/cards.ts

## Import Cycles
- None detected.

## Communities (83 total, 18 thin omitted)

### Community 0 - "FACTION_DEFINITIONS"
Cohesion: 0.20
Nodes (11): CONDITION_LABELS, VictoryModal, ActInterlude, ChroniclePanel, DispatchItem, TONE_LABEL, PrologueScreen(), FACTION_DEFINITIONS (+3 more)

### Community 1 - "engine/index.ts"
Cohesion: 0.17
Nodes (21): effects, fromId, AIAttackDecision, AttackOrderContext, AttackValidationResult, clampAttackDice(), CombatRoll, hasTruce() (+13 more)

### Community 2 - "TerritoryId"
Cohesion: 0.24
Nodes (20): Props, CombatSequenceProps, ActiveEffect, Card, EventCard, EventTargetSpec, PlayedEvent, TerritoryCard (+12 more)

### Community 3 - "CameraRig.tsx"
Cohesion: 0.13
Nodes (13): CameraView, CITY_CENTER, fitDistance(), IntroState, OFFSET_LENGTH, PORTRAIT_TARGET, SavedView, UP (+5 more)

### Community 4 - "types/index.ts"
Cohesion: 0.18
Nodes (13): Lighthouse, LighthouseProps, skyKeyForRound(), BoatKind, TrafficData, GraphicsBudget, SkyKey, SkyState (+5 more)

### Community 5 - "narrative.ts"
Cohesion: 0.18
Nodes (17): actForRound(), STORY_ACTS, actNumber(), beatToDispatch(), capitalize(), detectStoryBeats(), factionOf(), midName() (+9 more)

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
Cohesion: 0.11
Nodes (23): CardHand, CardHandPanel, EMPTY_HAND, CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet() (+15 more)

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
Cohesion: 0.22
Nodes (10): AuthModule, FirebaseConfig, firebaseTransport, FirestoreModule, isFirebaseConfigured(), load(), Loaded, readConfig() (+2 more)

### Community 17 - "SetupScreen.tsx"
Cohesion: 0.10
Nodes (29): JoinScreen(), applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName(), Dossier (+21 more)

### Community 18 - "GameMap.tsx"
Cohesion: 0.08
Nodes (34): ConnectionLines, LineTone, Props, Backdrop, Cartouche, Legend, MapDefs, WAVE_PATHS (+26 more)

### Community 19 - "data/index.ts"
Cohesion: 0.05
Nodes (59): CityLife, CityLifeContent, CityLifeProps, FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId(), lowerGoldTrim(), prepareModel() (+51 more)

### Community 20 - "useGameStore"
Cohesion: 0.10
Nodes (24): AppCrash(), GameScreen(), BoardScene(), EventTargetBar, INSTRUCTION, CardPicker, CardPickerProps, PlayerPicker (+16 more)

### Community 21 - "constants.ts"
Cohesion: 0.12
Nodes (20): ConquestPulse, ConquestPulseProps, BACKGROUND_COLOR, FIGURE_ARC, FIGURE_RING, HEX_RADIUS, HEX_SKIRT_DEPTH, HEX_TOP_RADIUS (+12 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.10
Nodes (23): Gulls, GullSpec, GullsProps, WING, mulberry32(), pick(), Rng, smoothstep() (+15 more)

### Community 23 - "App.tsx"
Cohesion: 0.11
Nodes (19): App(), GameBoard3D, loadBoard3D(), MAP_MODES, MAP_MODES_SHORT, ConfirmDialog(), ConfirmDialogProps, filterNewsworthy() (+11 more)

### Community 24 - "arenaLayout.ts"
Cohesion: 0.21
Nodes (13): collectMaterials(), CombatClock, DIE_COLUMN_X, dieRestPosition(), dieRowZ(), FIGURE_SCALE, figureHome(), figureTarget() (+5 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.15
Nodes (14): CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), ClockDriverProps, CombatArena3D, CombatArena3DProps, LOOK (+6 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.13
Nodes (17): buildCombatView(), diceVerdicts(), attackKeys, BlitzSummary, CombatArena3D, CombatModal, CombatSequence(), DiceTally (+9 more)

### Community 27 - "traffic.ts"
Cohesion: 0.10
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.16
Nodes (15): src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, CAMERA_FOV, CAMERA_OFFSET, CAMERA_TARGET, GameBoard3D() (+7 more)

### Community 29 - "ErrorBoundary"
Cohesion: 0.25
Nodes (3): ErrorBoundary, ErrorBoundaryProps, ErrorBoundaryState

### Community 30 - "ai.ts"
Cohesion: 0.11
Nodes (32): GAMES, PLAYERS, results, rounds, chronicle, GAMES, kinds, lastChronicle (+24 more)

### Community 31 - "install.ts"
Cohesion: 0.23
Nodes (11): InstallHint, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners, notify() (+3 more)

### Community 32 - "AudioControls.tsx"
Cohesion: 0.15
Nodes (11): AudioControls, QUALITY_OPTIONS, SPEED_OPTIONS, VolumeSlider, VolumeSliderProps, AudioStore, clamp01(), DEFAULTS (+3 more)

### Community 33 - "AttackPanel.tsx"
Cohesion: 0.13
Nodes (15): SegmentedControl, SegmentedControlProps, SegmentOption, AttackPanel, AttackPanelProps, DiceChoice, MODE_OPTIONS, MODE_OPTIONS_SHORT (+7 more)

### Community 34 - "data/story.ts"
Cohesion: 0.19
Nodes (13): EVENT_ARTICLES, EventActor, EventArticle, StoryStore, Dispatch, DispatchTone, Epilogues, FactionGrammar (+5 more)

### Community 35 - "gameStore.ts"
Cohesion: 0.23
Nodes (9): checkElimination(), checkPoliticalControl(), checkTotalDomination(), checkVictory(), getEliminatedPlayerIds(), updatePiazzaHold(), VictoryResult, isTerritoryCard() (+1 more)

### Community 37 - "CombatDie.tsx"
Cohesion: 0.14
Nodes (15): DIE_SIZE, BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, bounceHeight(), BOUNCES (+7 more)

### Community 38 - "engine.ts"
Cohesion: 0.20
Nodes (11): audio, AudioContextCtor, getAudioContextCtor(), Graph, isIOS(), makeSilentWavUrl(), NavigatorWithSession, perceptual() (+3 more)

### Community 39 - "ZoneOutline.tsx"
Cohesion: 0.27
Nodes (10): LABEL_Z, roundedRect(), useZoneGeometry(), ZoneGeometry, ZoneLabel, ZoneLabelProps, ZoneOutline, ZoneOutlineProps (+2 more)

### Community 41 - "sfx.ts"
Cohesion: 0.24
Nodes (9): bell(), brass(), midi(), NoiseSpec, playSfx(), SFX, SfxFn, tone() (+1 more)

### Community 42 - "PhaseBar.tsx"
Cohesion: 0.13
Nodes (17): CSSVarName, cssVars(), FactionEmblem, FactionEmblemProps, PhaseBar, PhaseStepper, TurnIdentity, PHASE_INDEX (+9 more)

### Community 43 - "uiStore.ts"
Cohesion: 0.22
Nodes (11): AIEventDecision, EventCardContext, GameStore, ActiveModal, DEFAULT_ATTACK_PREFS, EventTargeting, UIStore, MapMode (+3 more)

### Community 44 - "Boats.tsx"
Cohesion: 0.24
Nodes (8): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, BoatRoute

### Community 45 - "BoardEnvironment.tsx"
Cohesion: 0.15
Nodes (11): CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, OwnershipDecal, OwnershipDecalProps, CardTiltHandlers, useCardTilt() (+3 more)

### Community 46 - "events.ts"
Cohesion: 0.31
Nodes (9): addEffect(), canPlayEventCard(), drawEventCards(), drawTerritoryCards(), EventCardResult, NO_TERRITORIES, removeCardFromHand(), resolveEventCard() (+1 more)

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
Cohesion: 0.40
Nodes (4): AnimatedDie, AnimatedDieProps, CombatDice2D, DieVerdict

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.20
Nodes (9): Architettura, Attacco, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify, Preferenze (+1 more)

### Community 52 - "music.ts"
Cohesion: 0.18
Nodes (9): Layer, LAYERS, MIX, PROGRESSION, VICTORY_PAD, TimedSfx, MusicMood, SfxName (+1 more)

### Community 53 - "reinforcements.ts"
Cohesion: 0.60
Nodes (5): baseReinforcements(), calculateReinforcements(), factionBonus(), scioperoPenalty(), zoneBonus()

### Community 58 - "onlineStore.ts"
Cohesion: 0.19
Nodes (6): OnlineSeat, OnlinePhase, OnlineStore, RoomDraft, RoomDoc, MovementRule

### Community 59 - "BoardScene.tsx"
Cohesion: 0.21
Nodes (11): BoardEnvironment, TERRITORY_IDS, ZONE_IDS, CameraRig, ConnectionArcs, ConnectionArcsProps, FlowingArc, FlowingArcProps (+3 more)

### Community 60 - "useControl.ts"
Cohesion: 0.33
Nodes (11): controllerUid(), drivesIndex(), isLocalTurn(), runsAI(), viewerId(), waitingLabel(), useDrivesCurrent(), useLocalTurn() (+3 more)

### Community 61 - "types.ts"
Cohesion: 0.24
Nodes (11): read(), FACTIONS, isRecord(), KINDS, parseRoom(), parseSeat(), parseSyncedState(), RoomErrorCode (+3 more)

### Community 62 - "CombatSquad.tsx"
Cohesion: 0.31
Nodes (9): CombatClockRef, Vec3Tuple, DieThrow, CombatDieProps, CombatSquadProps, Figure, FigureProps, NEUTRAL_TINT (+1 more)

### Community 63 - "RoomScreen.tsx"
Cohesion: 0.24
Nodes (8): RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, inviteLink(), allSeatsTaken(), Seat

### Community 64 - "TERRITORY_DEFINITIONS"
Cohesion: 0.28
Nodes (7): Territory3DProps, TERRITORY_DEFINITIONS, MovementState, reachableFriendly(), EMPTY, TerritoryInteraction, TerritoryVariant

### Community 65 - "FactionId"
Cohesion: 0.25
Nodes (7): DossierProps, FactionPickerProps, PlayerDraft, SeatDraft, CombatSideView, FactionDefinition, FactionId

### Community 66 - "localTransport.ts"
Cohesion: 0.29
Nodes (6): getChannel(), localListeners, localTransport, RoomMessage, write(), RoomError

### Community 67 - "codes.ts"
Cohesion: 0.33
Nodes (6): clearInviteFromUrl(), CODE_LENGTH, LOCAL_PARAM, makeRoomCode(), normalizeRoomCode(), readInviteCode()

### Community 69 - "OccupyDialog.tsx"
Cohesion: 0.40
Nodes (4): TroopStepper, TroopStepperProps, OccupyBody(), OccupyDialog

### Community 70 - "useGameAudio.ts"
Cohesion: 0.60
Nodes (5): eliminatedCount(), moodFor(), sfxForTransition(), totalTroops(), useGameAudio()

### Community 71 - "ImpactBurst.tsx"
Cohesion: 0.40
Nodes (4): seeded(), ImpactBurst, ImpactBurstProps, COMBAT_MS

## Knowledge Gaps
- **300 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+295 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `MusicDirector` connect `MusicDirector` to `music.ts`, `engine.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Why does `TerritoryId` connect `TerritoryId` to `engine/index.ts`, `types/index.ts`, `narrative.ts`, `GameMap.tsx`, `data/index.ts`, `constants.ts`, `Traffic.tsx`, `traffic.ts`, `ai.ts`, `data/story.ts`, `gameStore.ts`, `ZoneOutline.tsx`, `PhaseBar.tsx`, `uiStore.ts`, `events.ts`, `TerritoryBadge.tsx`, `reinforcements.ts`, `BoardScene.tsx`, `TERRITORY_DEFINITIONS`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **Why does `FactionId` connect `FactionId` to `TERRITORY_DEFINITIONS`, `engine/index.ts`, `data/story.ts`, `TerritoryId`, `onlineStore.ts`, `narrative.ts`, `types/index.ts`, `PhaseBar.tsx`, `SetupScreen.tsx`, `data/index.ts`, `constants.ts`, `CombatModal.tsx`, `BoardScene.tsx`, `types.ts`, `RoomScreen.tsx`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _300 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `CameraRig.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._