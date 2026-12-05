# Graph Report - dominio-game  (2026-12-05)

## Corpus Check
- 181 files · ~88,657 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1294 nodes · 3272 edges · 80 communities (62 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.54)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `18a4e24b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout2d.ts
- Dominio — migliorie proposte
- gameStore.ts
- constants.ts
- types/index.ts
- BoardScene.tsx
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
- Territory3D.tsx
- Traffic.tsx
- App.tsx
- arenaLayout.ts
- CombatArena3D.tsx
- CombatModal.tsx
- traffic.ts
- GameBoard3D.tsx
- storyStore.ts
- PlayerPanel.tsx
- AttackPanel.tsx
- PhaseBar.tsx
- engine/index.ts
- TerritoryBadge.tsx
- TerritoryNode.tsx
- engine.ts
- CombatSquad.tsx
- useGameStore
- MapDock.tsx
- Sidebar.tsx
- FactionId
- FACTION_DEFINITIONS
- CityLife.tsx
- ai.ts
- BoardEnvironment.tsx
- install.ts
- RoomScreen.tsx
- useGameAudio.ts
- simulate.ts
- CombatDice2D.tsx
- Dominio — note per Claude
- events.ts
- types.ts
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- settingsStore.ts
- useStoryStore
- onlineStore.ts
- control.ts
- barricade.ts
- reinforcements.ts
- @types/react-dom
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

## Communities (80 total, 18 thin omitted)

### Community 0 - "layout2d.ts"
Cohesion: 0.16
Nodes (16): ConnectionLines, LineTone, Props, BENDS, CONNECTION_ROUTES, ConnectionRoute, hitsOtherNode(), inside() (+8 more)

### Community 1 - "Dominio — migliorie proposte"
Cohesion: 0.13
Nodes (14): 10. Test automatici del layout sui telefoni — medio, M, 11. Online: la partita non si ferma se esce chi ha creato la stanza — medio, L, 12. Rifiniture — basso, S, 1. Salvataggio automatico della partita e «Continua» — alto, M, 2. Probabilità di vittoria nel pannello d'attacco — alto, M, 3. Colori delle fazioni leggibili per i daltonici — alto, S, 4. Parametri di bilanciamento in un modulo — alto, S, 5. Lint a zero e controlli a ogni push — medio, S (+6 more)

### Community 2 - "gameStore.ts"
Cohesion: 0.18
Nodes (14): AIAttackDecision, AIEventDecision, EventCardContext, checkElimination(), checkPoliticalControl(), checkTotalDomination(), checkVictory(), getEliminatedPlayerIds() (+6 more)

### Community 3 - "constants.ts"
Cohesion: 0.11
Nodes (23): IntroState, SavedView, UP, cameraView, CITY_CENTER, fitDistance(), OFFSET_LENGTH, PORTRAIT_TARGET (+15 more)

### Community 4 - "types/index.ts"
Cohesion: 0.07
Nodes (70): ConnectionArcs, ConnectionArcsProps, FlowingArc, FlowingArcProps, Territory3DProps, ZoneOutlineProps, CombatSequenceProps, EventActor (+62 more)

### Community 5 - "BoardScene.tsx"
Cohesion: 0.10
Nodes (28): TERRITORY_IDS, ZONE_IDS, CameraRig, framingCamera(), isPortraitView(), Territory3D, BADGE_OFFSET, Box (+20 more)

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
Cohesion: 0.10
Nodes (27): JoinScreen(), applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName(), Dossier (+19 more)

### Community 18 - "GameMap.tsx"
Cohesion: 0.12
Nodes (18): Backdrop, Cartouche, Legend, MapDefs, WAVE_PATHS, ZoneHeader, ZonePanel, ZonePanelProps (+10 more)

### Community 19 - "narrative.ts"
Cohesion: 0.16
Nodes (20): actForRound(), EVENT_ARTICLES, STORY_ACTS, actNumber(), beatToDispatch(), capitalize(), detectStoryBeats(), factionOf() (+12 more)

### Community 20 - "data/index.ts"
Cohesion: 0.06
Nodes (54): FRAME_SIDE_MATERIAL, GLOW_MATERIAL, isFactionId(), lowerGoldTrim(), prepareModel(), ShadowFlags, splitSeaSides(), useBoardModels() (+46 more)

### Community 21 - "Territory3D.tsx"
Cohesion: 0.12
Nodes (17): ConquestPulse, ConquestPulseProps, HEX_RADIUS, HEX_SKIRT_DEPTH, HEX_TOP_RADIUS, NEUTRAL_COLOR, PAVING_COLOR, VARIANT_RING (+9 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.11
Nodes (20): Gulls, GullSpec, GullsProps, WING, mulberry32(), pick(), Rng, smoothstep() (+12 more)

### Community 23 - "App.tsx"
Cohesion: 0.12
Nodes (16): GameBoard3D, GameScreen(), MAP_MODES, MAP_MODES_SHORT, ConfirmDialog(), ConfirmDialogProps, OccupyDialog, subscribe() (+8 more)

### Community 24 - "arenaLayout.ts"
Cohesion: 0.15
Nodes (17): collectMaterials(), CombatClock, DIE_COLUMN_X, DIE_SIZE, dieRestPosition(), dieRowZ(), FIGURE_SCALE, figureHome() (+9 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.11
Nodes (15): ArenaScene(), CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver(), CombatArena3D, LightsProps, LOOK (+7 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.14
Nodes (18): buildCombatView(), diceVerdicts(), BlitzSummary, CombatArena3D, CombatBrief, CombatModal, CombatSequence(), DiceTally (+10 more)

### Community 27 - "traffic.ts"
Cohesion: 0.09
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.13
Nodes (20): src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, BoardScene(), GameBoard3D(), budgetFor(), HIGH (+12 more)

### Community 29 - "storyStore.ts"
Cohesion: 0.26
Nodes (12): cssVars(), TitleScreen(), useAutosave(), clearSavedGame(), continueSavedGame(), isSavedGame(), loadSavedGame(), SavedGame (+4 more)

### Community 30 - "PlayerPanel.tsx"
Cohesion: 0.33
Nodes (4): PlayerPanel, PlayerRow, PlayerRowProps, PlayerStats

### Community 31 - "AttackPanel.tsx"
Cohesion: 0.11
Nodes (14): effects, fromId, AttackPanelProps, DiceChoice, MODE_OPTIONS, MODE_OPTIONS_SHORT, OddsChips, TargetOdds (+6 more)

### Community 32 - "PhaseBar.tsx"
Cohesion: 0.15
Nodes (14): TroopStepper, TroopStepperProps, BarricadeButton, FastForward, PhaseBar, PhaseStepper, TurnIdentity, canStillBarricade() (+6 more)

### Community 33 - "engine/index.ts"
Cohesion: 0.22
Nodes (20): AttackOrderContext, AttackValidationResult, clampAttackDice(), CombatRoll, defenseBonus(), MAX_BLITZ_ROUNDS, maxAttackDice(), maxDefendDice() (+12 more)

### Community 34 - "TerritoryBadge.tsx"
Cohesion: 0.25
Nodes (8): TerritoryBadge, TroopDeltaChip(), Z_IDLE, Z_NAMED, formatDelta(), TROOP_DELTA_MS, TroopDelta, useTroopDelta()

### Community 35 - "TerritoryNode.tsx"
Cohesion: 0.20
Nodes (9): BarricadeGlyph, BarricadeIcon, NODE_W, FactionMark, NodeVariant, Props, TerritoryNode, VARIANT_TEXT (+1 more)

### Community 36 - "engine.ts"
Cohesion: 0.06
Nodes (39): audio, AudioContextCtor, AudioEngine, getAudioContextCtor(), Graph, isIOS(), isRunning(), makeSilentWavUrl() (+31 more)

### Community 37 - "CombatSquad.tsx"
Cohesion: 0.12
Nodes (17): BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, CombatSquad, Figure, NEUTRAL_TINT (+9 more)

### Community 38 - "useGameStore"
Cohesion: 0.30
Nodes (14): absentSeats(), autopilotHere(), controllerUid(), drivesIndex(), isLocalTurn(), viewerId(), NONE, useAbsentSeats() (+6 more)

### Community 39 - "MapDock.tsx"
Cohesion: 0.13
Nodes (13): EventTargetBar, INSTRUCTION, CardPicker, CardPickerProps, PlayerPicker, PlayerPickerProps, CombatBriefSlot, FactionEmblem (+5 more)

### Community 40 - "Sidebar.tsx"
Cohesion: 0.11
Nodes (16): CardHandPanel, SegmentedControl, SegmentedControlProps, SegmentOption, AudioControls, QUALITY_OPTIONS, SPEED_OPTIONS, VolumeSlider (+8 more)

### Community 41 - "FactionId"
Cohesion: 0.18
Nodes (11): Case, TerritoryBadgeProps, ArenaEmblem(), ArenaEmblemProps, FactionGlyph, FactionGlyphProps, GLYPHS, DossierProps (+3 more)

### Community 42 - "FACTION_DEFINITIONS"
Cohesion: 0.18
Nodes (10): CONDITION_LABELS, VictoryModal, ChroniclePanel, DispatchItem, TONE_LABEL, ALL_FACTION_IDS, FACTION_DEFINITIONS, CHRONICLER (+2 more)

### Community 43 - "CityLife.tsx"
Cohesion: 0.11
Nodes (17): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, CityLife (+9 more)

### Community 44 - "ai.ts"
Cohesion: 0.14
Nodes (28): chronicle, GAMES, kinds, lastChronicle, perGame, PLAYERS, seen, AI_MAX_ATTACKS_PER_TURN (+20 more)

### Community 45 - "BoardEnvironment.tsx"
Cohesion: 0.20
Nodes (9): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, skyRuntime, setGlowLevel(), SKY_STATES (+1 more)

### Community 46 - "install.ts"
Cohesion: 0.23
Nodes (11): InstallHint, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners, notify() (+3 more)

### Community 47 - "RoomScreen.tsx"
Cohesion: 0.19
Nodes (9): CSSVarName, RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, inviteLink(), allSeatsTaken() (+1 more)

### Community 48 - "useGameAudio.ts"
Cohesion: 0.24
Nodes (10): App(), loadBoard3D(), eliminatedCount(), moodFor(), sfxForTransition(), totalTroops(), useAudioUnlock(), useGameAudio() (+2 more)

### Community 49 - "simulate.ts"
Cohesion: 0.22
Nodes (8): args, GAMES, PLAYERS, positional, results, rounds, Balance, overrideBalance()

### Community 50 - "CombatDice2D.tsx"
Cohesion: 0.22
Nodes (11): ClockDriverProps, CombatArena3DProps, SceneProps, AnimatedDie, AnimatedDieProps, CombatDice2D, CombatDice2DProps, SequenceState (+3 more)

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.18
Nodes (10): Architettura, Attacco, Bilanciamento, controlli, ripieghi, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify (+2 more)

### Community 52 - "events.ts"
Cohesion: 0.31
Nodes (9): addEffect(), canPlayEventCard(), drawEventCards(), drawTerritoryCards(), EventCardResult, NO_TERRITORIES, removeCardFromHand(), resolveEventCard() (+1 more)

### Community 53 - "types.ts"
Cohesion: 0.07
Nodes (29): AuthModule, FirebaseConfig, firebaseTransport, FirestoreModule, isFirebaseConfigured(), load(), Loaded, readConfig() (+21 more)

### Community 58 - "settingsStore.ts"
Cohesion: 0.36
Nodes (9): CPU_DELAY_FACTOR, DEFAULTS, QUALITIES, read(), Settings, SettingsStore, SPEEDS, GraphicsQuality (+1 more)

### Community 59 - "useStoryStore"
Cohesion: 0.33
Nodes (6): ActInterlude, PrologueScreen(), StoryArt, StoryArtProps, PROLOGUE, useStoryStore

### Community 60 - "onlineStore.ts"
Cohesion: 0.12
Nodes (12): clearInviteFromUrl(), CODE_LENGTH, LOCAL_PARAM, makeRoomCode(), normalizeRoomCode(), readInviteCode(), OnlineSeat, OnlinePhase (+4 more)

### Community 61 - "control.ts"
Cohesion: 0.31
Nodes (8): AWAY_MS, cpuDriverUid(), HEARTBEAT_MS, presentMembers(), runsAI(), shouldClaimCpu(), STALE_MS, waitingLabel()

### Community 62 - "barricade.ts"
Cohesion: 0.67
Nodes (5): barricadeBlocker(), barricadeCost(), barricadeSpots(), buildBarricade(), dropBarricade()

### Community 63 - "reinforcements.ts"
Cohesion: 0.60
Nodes (5): baseReinforcements(), calculateReinforcements(), factionBonus(), scioperoPenalty(), zoneBonus()

### Community 69 - "CombatClockRef"
Cohesion: 0.43
Nodes (7): CombatClockRef, Vec3Tuple, DieThrow, CombatDieProps, CombatSquadProps, FigureProps, CombatSide

### Community 75 - "layout.spec.ts"
Cohesion: 0.38
Nodes (5): clickNode(), expectClean(), layoutProblems(), SIZES, visibleNodes()

## Knowledge Gaps
- **354 isolated node(s):** `SIZES`, `RoomSnapshot`, `SHORT`, `name`, `private` (+349 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `types/index.ts` to `layout2d.ts`, `engine/index.ts`, `TerritoryBadge.tsx`, `gameStore.ts`, `BoardScene.tsx`, `FactionId`, `ai.ts`, `narrative.ts`, `data/index.ts`, `Territory3D.tsx`, `Traffic.tsx`, `events.ts`, `barricade.ts`, `traffic.ts`, `reinforcements.ts`, `PlayerPanel.tsx`, `AttackPanel.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Why does `FactionId` connect `FactionId` to `engine/index.ts`, `TerritoryBadge.tsx`, `TerritoryNode.tsx`, `types/index.ts`, `BoardScene.tsx`, `FACTION_DEFINITIONS`, `RoomScreen.tsx`, `SetupScreen.tsx`, `narrative.ts`, `data/index.ts`, `Territory3D.tsx`, `types.ts`, `CombatModal.tsx`, `onlineStore.ts`, `storyStore.ts`, `AttackPanel.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `SIZES`, `RoomSnapshot`, `SHORT` to the rest of the system?**
  _354 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dominio — migliorie proposte` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `constants.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10574712643678161 - nodes in this community are weakly interconnected._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06971399387129724 - nodes in this community are weakly interconnected._
- **Should `BoardScene.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1010752688172043 - nodes in this community are weakly interconnected._