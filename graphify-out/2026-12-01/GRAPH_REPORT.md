# Graph Report - dominio-game  (2026-11-30)

## Corpus Check
- 162 files · ~71,121 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1143 nodes · 2906 edges · 78 communities (61 shown, 17 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.52)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `714e7837`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- GuidePanel.tsx
- JoinScreen.tsx
- types/index.ts
- CameraRig.tsx
- typescript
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
- engine/index.ts
- constants.ts
- Traffic.tsx
- App.tsx
- CombatSquad.tsx
- CombatArena3D.tsx
- CombatModal.tsx
- traffic.ts
- GameBoard3D.tsx
- FACTION_DEFINITIONS
- useAIPlayer.ts
- install.ts
- AudioControls.tsx
- Sidebar.tsx
- events.ts
- ai.ts
- engine.ts
- CombatDie.tsx
- CityLife.tsx
- Boats.tsx
- AttackPanel.tsx
- combat-check.ts
- PhaseBar.tsx
- EventTargetDialog.tsx
- data/ambient.ts
- motion.ts
- BoardEnvironment.tsx
- settingsStore.ts
- TerritoryInfoCard.tsx
- TerritoryBadge.tsx
- CombatDice2D.tsx
- Dominio — note per Claude
- localTransport.ts
- RoomTransport
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- onlineStore.ts
- gameStore.ts
- useControl.ts
- types.ts
- Gulls.tsx
- RoomScreen.tsx
- Lighthouse.tsx
- PlayerPanel.tsx
- codes.ts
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
4. `PlayerId` - 32 edges
5. `FactionId` - 30 edges
6. `TERRITORY_DEFINITIONS` - 26 edges
7. `FACTION_DEFINITIONS` - 21 edges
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
- `LighthouseProps` --references--> `Vec3`  [EXTRACTED]
  src/components/board3d/ambient/Lighthouse.tsx → src/types/board3d.ts
- `RoadTrack` --references--> `TerritoryId`  [EXTRACTED]
  src/components/board3d/ambient/roadNetwork.ts → src/types/map.ts

## Import Cycles
- None detected.

## Communities (78 total, 17 thin omitted)

### Community 0 - "GuidePanel.tsx"
Cohesion: 0.18
Nodes (11): GuidePanel, ZONE_ORDER, COACH_STEPS, CoachContext, CoachStep, ZONE_LORE, COACH_STEP_IDS, CoachStepId (+3 more)

### Community 1 - "JoinScreen.tsx"
Cohesion: 0.53
Nodes (4): JoinScreen(), DEFAULT_ONLINE_NAME, loadPlayerName(), savePlayerName()

### Community 2 - "types/index.ts"
Cohesion: 0.06
Nodes (83): TrafficProps, TERRITORY_IDS, ZONE_IDS, ConnectionArcs, ConnectionArcsProps, FlowingArc, FlowingArcProps, Territory3DProps (+75 more)

### Community 3 - "CameraRig.tsx"
Cohesion: 0.14
Nodes (12): CameraRig, CameraView, CITY_CENTER, fitDistance(), IntroState, OFFSET_LENGTH, PORTRAIT_TARGET, SavedView (+4 more)

### Community 5 - "narrative.ts"
Cohesion: 0.16
Nodes (20): actForRound(), EVENT_ARTICLES, STORY_ACTS, actNumber(), beatToDispatch(), capitalize(), detectStoryBeats(), factionOf() (+12 more)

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
Nodes (19): draco3dgltf, eslint, @eslint/js, eslint-plugin-react-refresh, @gltf-transform/core, devDependencies, draco3dgltf, eslint (+11 more)

### Community 10 - "CardHandPanel.tsx"
Cohesion: 0.12
Nodes (21): CardHand, EMPTY_HAND, CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet(), INSTANT_EVENTS (+13 more)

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
Cohesion: 0.18
Nodes (12): LOCAL_PARAM, AuthModule, FirebaseConfig, firebaseTransport, FirestoreModule, isFirebaseConfigured(), load(), Loaded (+4 more)

### Community 17 - "SetupScreen.tsx"
Cohesion: 0.10
Nodes (25): applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName(), Dossier, DossierProps (+17 more)

### Community 18 - "GameMap.tsx"
Cohesion: 0.07
Nodes (35): BarricadeGlyph, BarricadeIcon, ConnectionLines, LineTone, Props, Backdrop, Cartouche, Legend (+27 more)

### Community 19 - "data/index.ts"
Cohesion: 0.11
Nodes (30): FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId(), lowerGoldTrim(), prepareModel(), setGlowLevel(), ShadowFlags, splitSeaSides() (+22 more)

### Community 20 - "engine/index.ts"
Cohesion: 0.21
Nodes (20): AttackOrderContext, AttackValidationResult, clampAttackDice(), CombatRoll, MAX_BLITZ_ROUNDS, maxAttackDice(), maxDefendDice(), orderFromPrefs() (+12 more)

### Community 21 - "constants.ts"
Cohesion: 0.13
Nodes (18): ConquestPulse, ConquestPulseProps, BACKGROUND_COLOR, CAMERA_REF_ASPECT, FIGURE_ARC, FIGURE_RING, HEX_RADIUS, INTRO_DISTANCE (+10 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.16
Nodes (14): mulberry32(), pick(), Rng, smoothstep(), buildRoadNetwork(), pointAt(), RoadEntry, RoadNetwork (+6 more)

### Community 23 - "App.tsx"
Cohesion: 0.10
Nodes (23): App(), AppCrash(), GameBoard3D, loadBoard3D(), MAP_MODES, MAP_MODES_SHORT, ConfirmDialog(), ConfirmDialogProps (+15 more)

### Community 24 - "CombatSquad.tsx"
Cohesion: 0.14
Nodes (21): collectMaterials(), CombatClock, DIE_COLUMN_X, dieRestPosition(), dieRowZ(), FIGURE_SCALE, figureHome(), figureTarget() (+13 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.13
Nodes (20): CombatClockRef, ArenaScene(), CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), ClockDriverProps, CombatArena3D (+12 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.14
Nodes (16): buildCombatView(), diceVerdicts(), hasWebGL(), attackKeys, BlitzSummary, CombatArena3D, CombatModal, CombatSequence() (+8 more)

### Community 27 - "traffic.ts"
Cohesion: 0.10
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.17
Nodes (14): src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, CAMERA_FOV, CAMERA_OFFSET, CAMERA_TARGET, GameBoard3D() (+6 more)

### Community 29 - "FACTION_DEFINITIONS"
Cohesion: 0.16
Nodes (15): CONDITION_LABELS, VictoryModal, ActInterlude, ChroniclePanel, DispatchItem, TONE_LABEL, PrologueScreen(), FACTION_DEFINITIONS (+7 more)

### Community 30 - "useAIPlayer.ts"
Cohesion: 0.14
Nodes (25): GAMES, PLAYERS, results, rounds, chronicle, GAMES, kinds, lastChronicle (+17 more)

### Community 31 - "install.ts"
Cohesion: 0.23
Nodes (11): InstallHint, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners, notify() (+3 more)

### Community 32 - "AudioControls.tsx"
Cohesion: 0.20
Nodes (8): SegmentedControl, SegmentedControlProps, SegmentOption, AudioControls, QUALITY_OPTIONS, SPEED_OPTIONS, VolumeSlider, VolumeSliderProps

### Community 33 - "Sidebar.tsx"
Cohesion: 0.19
Nodes (10): CardHandPanel, BottomSheet, LABEL, NEXT, SheetLevel, LogPanel, Sidebar, subscribe() (+2 more)

### Community 34 - "events.ts"
Cohesion: 0.19
Nodes (15): AIEventDecision, addEffect(), canPlayEventCard(), drawEventCards(), drawTerritoryCards(), EventCardContext, EventCardResult, NO_TERRITORIES (+7 more)

### Community 35 - "ai.ts"
Cohesion: 0.21
Nodes (13): AIAction, AIAttackDecision, aiChooseReinforcement(), AIMovementDecision, AITurnPlan, attackTargetScore(), findBestSet(), baseReinforcements() (+5 more)

### Community 36 - "engine.ts"
Cohesion: 0.06
Nodes (39): audio, AudioContextCtor, AudioEngine, getAudioContextCtor(), Graph, isIOS(), isRunning(), makeSilentWavUrl() (+31 more)

### Community 37 - "CombatDie.tsx"
Cohesion: 0.15
Nodes (14): DIE_SIZE, BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, bounceHeight(), BOUNCES (+6 more)

### Community 38 - "CityLife.tsx"
Cohesion: 0.15
Nodes (9): CityLife, CityLifeContent, CityLifeProps, Traffic, ErrorBoundary, ErrorBoundaryProps, ErrorBoundaryState, BOAT_ROUTES (+1 more)

### Community 39 - "Boats.tsx"
Cohesion: 0.22
Nodes (9): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, BoatKind (+1 more)

### Community 40 - "AttackPanel.tsx"
Cohesion: 0.20
Nodes (9): AttackPanelProps, DiceChoice, MODE_OPTIONS, MODE_OPTIONS_SHORT, TERRITORY_DEFINITIONS, BARRICADE_COST, barricadeBlocker(), buildBarricade() (+1 more)

### Community 41 - "combat-check.ts"
Cohesion: 0.24
Nodes (6): effects, fromId, hasTruce(), isEffect(), validateAttack(), getEventTargets()

### Community 42 - "PhaseBar.tsx"
Cohesion: 0.11
Nodes (20): TroopStepper, TroopStepperProps, AttackPanel, CoachMark, MapDock, PhaseHint, BarricadeButton, PhaseBar (+12 more)

### Community 43 - "EventTargetDialog.tsx"
Cohesion: 0.28
Nodes (6): EventTargetBar, INSTRUCTION, CardPicker, CardPickerProps, PlayerPicker, PlayerPickerProps

### Community 44 - "data/ambient.ts"
Cohesion: 0.47
Nodes (8): getTrafficData(), isFiniteNumber(), isRecord(), parseTraffic(), toRoad(), toVec3(), isTerritoryId(), src_data_traffic

### Community 45 - "motion.ts"
Cohesion: 0.15
Nodes (11): HEX_SKIRT_DEPTH, HEX_TOP_RADIUS, PAVING_COLOR, HexBase, HexBaseProps, OwnershipDecal, OwnershipDecalProps, CardTiltHandlers (+3 more)

### Community 46 - "BoardEnvironment.tsx"
Cohesion: 0.25
Nodes (7): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, SKY_STATES, skyKeyForRound()

### Community 47 - "settingsStore.ts"
Cohesion: 0.42
Nodes (8): DEFAULTS, QUALITIES, read(), Settings, SettingsStore, SPEEDS, GraphicsQuality, CpuSpeed

### Community 48 - "TerritoryInfoCard.tsx"
Cohesion: 0.24
Nodes (10): TerritoryInfoCard, TerritoryInfoCardProps, TERRITORY_LORE, getServerSnapshot(), getSnapshot(), listeners, onPointerMove(), StageSide (+2 more)

### Community 49 - "TerritoryBadge.tsx"
Cohesion: 0.22
Nodes (7): HtmlPortalContext, StableHtml(), StableHtmlProps, TerritoryBadge, TerritoryBadgeProps, Z_IDLE, Z_NAMED

### Community 50 - "CombatDice2D.tsx"
Cohesion: 0.33
Nodes (5): AnimatedDie, AnimatedDieProps, CombatDice2D, CombatDieProps, DieVerdict

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.20
Nodes (9): Architettura, Attacco, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify, Preferenze (+1 more)

### Community 52 - "localTransport.ts"
Cohesion: 0.29
Nodes (6): getChannel(), localListeners, read(), RoomMessage, write(), RoomError

### Community 58 - "onlineStore.ts"
Cohesion: 0.17
Nodes (7): OnlineSeat, OnlinePhase, OnlineStore, RoomDraft, SeatDraft, RoomDoc, MovementRule

### Community 59 - "gameStore.ts"
Cohesion: 0.23
Nodes (12): GameScreen(), BoardScene(), GameMap(), OccupyBody(), OccupyDialog, reachableFriendly(), controlledZones(), EMPTY (+4 more)

### Community 60 - "useControl.ts"
Cohesion: 0.36
Nodes (10): controllerUid(), drivesIndex(), isLocalTurn(), runsAI(), viewerId(), useOnlineStore, useDrivesCurrent(), useOnlineSeat() (+2 more)

### Community 61 - "types.ts"
Cohesion: 0.27
Nodes (10): FACTIONS, isRecord(), KINDS, parseRoom(), parseSeat(), parseSyncedState(), RoomErrorCode, RoomStatus (+2 more)

### Community 62 - "Gulls.tsx"
Cohesion: 0.40
Nodes (5): Gulls, GullSpec, GullsProps, WING, GullFlock

### Community 63 - "RoomScreen.tsx"
Cohesion: 0.24
Nodes (8): RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, inviteLink(), allSeatsTaken(), Seat

### Community 64 - "Lighthouse.tsx"
Cohesion: 0.40
Nodes (3): Lighthouse, LighthouseProps, skyRuntime

### Community 65 - "PlayerPanel.tsx"
Cohesion: 0.21
Nodes (10): CSSVarName, cssVars(), FactionEmblem, FactionEmblemProps, PlayerPanel, PlayerRow, PlayerRowProps, PlayerStats (+2 more)

### Community 66 - "codes.ts"
Cohesion: 0.40
Nodes (5): clearInviteFromUrl(), CODE_LENGTH, makeRoomCode(), normalizeRoomCode(), readInviteCode()

## Knowledge Gaps
- **302 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+297 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `types/index.ts` to `PlayerPanel.tsx`, `events.ts`, `ai.ts`, `narrative.ts`, `AttackPanel.tsx`, `combat-check.ts`, `gameStore.ts`, `TerritoryBadge.tsx`, `GameMap.tsx`, `data/index.ts`, `engine/index.ts`, `constants.ts`, `Traffic.tsx`, `traffic.ts`, `useAIPlayer.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Why does `ErrorBoundary` connect `CityLife.tsx` to `CardHandPanel.tsx`, `CombatModal.tsx`, `GameBoard3D.tsx`, `App.tsx`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Why does `MusicMood` connect `engine.ts` to `types/index.ts`, `App.tsx`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _302 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05824175824175824 - nodes in this community are weakly interconnected._
- **Should `CameraRig.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._