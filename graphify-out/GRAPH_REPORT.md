# Graph Report - dominio-game  (2026-12-09)

## Corpus Check
- 184 files · ~120,096 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1313 nodes · 3349 edges · 72 communities (54 shown, 18 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.54)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c68fbfda`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- layout2d.ts
- Dominio — migliorie proposte
- engine.ts
- constants.ts
- types/index.ts
- zoneLabels.ts
- compilerOptions
- compilerOptions
- package.json
- devDependencies
- cardMeta.ts
- dependencies
- scripts
- README.md
- engine/index.ts
- tsconfig.json
- graph.sh
- SetupScreen.tsx
- CityLife.tsx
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
- ErrorBoundary.tsx
- GameMap.tsx
- TerritoryBadge.tsx
- types.ts
- FactionId
- TerritoryNode.tsx
- Boats.tsx
- CombatSquad.tsx
- BoardEnvironment.tsx
- BoardScene.tsx
- Sidebar.tsx
- EventTargetDialog.tsx
- data/ambient.ts
- Gulls.tsx
- install.ts
- PlayerPanel.tsx
- TerritoryInfoCard.tsx
- CombatClockRef
- Dominio — note per Claude
- firebase-setup.sh
- deploy.sh
- models.sh
- vite-env.d.ts
- settingsStore.ts
- gameStore.ts
- @eslint/js
- combat-check.ts
- eslint-plugin-react-hooks
- compress-models.sh
- RoomScreen.tsx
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

## Communities (72 total, 18 thin omitted)

### Community 0 - "layout2d.ts"
Cohesion: 0.16
Nodes (16): ConnectionLines, LineTone, Props, BENDS, CONNECTION_ROUTES, ConnectionRoute, hitsOtherNode(), inside() (+8 more)

### Community 1 - "Dominio — migliorie proposte"
Cohesion: 0.13
Nodes (14): 10. Test automatici del layout sui telefoni — medio, M, 11. Online: la partita non si ferma se esce chi ha creato la stanza — medio, L, 12. Rifiniture — basso, S, 1. Salvataggio automatico della partita e «Continua» — alto, M, 2. Probabilità di vittoria nel pannello d'attacco — alto, M, 3. Colori delle fazioni leggibili per i daltonici — alto, S, 4. Parametri di bilanciamento in un modulo — alto, S, 5. Lint a zero e controlli a ogni push — medio, S (+6 more)

### Community 2 - "engine.ts"
Cohesion: 0.06
Nodes (38): audio, AudioContextCtor, AudioEngine, getAudioContextCtor(), Graph, isIOS(), isRunning(), makeSilentWavUrl() (+30 more)

### Community 3 - "constants.ts"
Cohesion: 0.11
Nodes (23): CameraRig, IntroState, SavedView, UP, cameraView, CITY_CENTER, fitDistance(), OFFSET_LENGTH (+15 more)

### Community 4 - "types/index.ts"
Cohesion: 0.06
Nodes (78): ConnectionArcsProps, FlowingArc, FlowingArcProps, Territory3DProps, ZoneOutlineProps, Props, CombatSequenceProps, EventActor (+70 more)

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

### Community 10 - "cardMeta.ts"
Cohesion: 0.13
Nodes (20): CardInsignia, CardInsigniaProps, METAL_STOPS, CardMetal, evaluateSet(), INSTANT_EVENTS, SetEvaluation, SYMBOL_META (+12 more)

### Community 11 - "dependencies"
Cohesion: 0.13
Nodes (15): firebase, dependencies, firebase, react, react-dom, @react-three/drei, @react-three/fiber, three (+7 more)

### Community 12 - "scripts"
Cohesion: 0.14
Nodes (14): scripts, build, check, combat, deploy, dev, lint, preview (+6 more)

### Community 13 - "README.md"
Cohesion: 0.50
Nodes (3): Avvio, Come si gioca, Cosa c'è dentro

### Community 14 - "engine/index.ts"
Cohesion: 0.05
Nodes (85): chronicle, GAMES, kinds, lastChronicle, perGame, PLAYERS, seen, AttackPanel (+77 more)

### Community 17 - "SetupScreen.tsx"
Cohesion: 0.10
Nodes (27): JoinScreen(), applyPatch(), Control, CONTROL_OPTIONS, COUNT_OPTIONS, COUNT_OPTIONS_COMPACT, displayName(), Dossier (+19 more)

### Community 18 - "CityLife.tsx"
Cohesion: 0.18
Nodes (9): CityLife, CityLifeContent, CityLifeProps, Lighthouse, LighthouseProps, Traffic, skyRuntime, BOAT_ROUTES (+1 more)

### Community 19 - "narrative.ts"
Cohesion: 0.09
Nodes (32): GuidePanel, ZONE_ORDER, COACH_STEPS, CoachContext, CoachStep, actForRound(), EVENT_ARTICLES, STORY_ACTS (+24 more)

### Community 20 - "data/index.ts"
Cohesion: 0.08
Nodes (40): args, GAMES, PLAYERS, positional, results, rounds, FRAME_SIDE_MATERIAL, GLOW_MATERIAL (+32 more)

### Community 21 - "Territory3D.tsx"
Cohesion: 0.11
Nodes (19): ConquestPulse, ConquestPulseProps, HEX_RADIUS, HEX_SKIRT_DEPTH, HEX_TOP_RADIUS, NEUTRAL_COLOR, PAVING_COLOR, VARIANT_RING (+11 more)

### Community 22 - "Traffic.tsx"
Cohesion: 0.15
Nodes (15): mulberry32(), pick(), Rng, smoothstep(), buildRoadNetwork(), pointAt(), RoadEntry, RoadNetwork (+7 more)

### Community 23 - "App.tsx"
Cohesion: 0.09
Nodes (26): App(), GameBoard3D, loadBoard3D(), MAP_MODES, MAP_MODES_SHORT, CombatBriefSlot, ConfirmDialog(), ConfirmDialogProps (+18 more)

### Community 24 - "arenaLayout.ts"
Cohesion: 0.17
Nodes (16): CombatClock, DIE_COLUMN_X, DIE_SIZE, dieRestPosition(), dieRowZ(), figureHome(), figureTarget(), PLINTH_TOP (+8 more)

### Community 25 - "CombatArena3D.tsx"
Cohesion: 0.11
Nodes (17): ArenaEmblem(), ArenaEmblemProps, addTrauma(), Vec3Tuple, CAM_CLASH, CAM_FROM, CAM_TO, ClockDriver() (+9 more)

### Community 26 - "CombatModal.tsx"
Cohesion: 0.13
Nodes (19): buildCombatView(), diceVerdicts(), hasWebGL(), BlitzSummary, CombatArena3D, CombatBrief, CombatModal, CombatSequence() (+11 more)

### Community 27 - "traffic.ts"
Cohesion: 0.09
Nodes (15): ref_node_fs, Anchor, board, caster, ELEVATED, ids, io, LIGHTHOUSE_XZ (+7 more)

### Community 28 - "GameBoard3D.tsx"
Cohesion: 0.17
Nodes (18): src_components_board3d_board3d, Board3DFallback, Board3DFallbackProps, BoardLoadingOverlay, BoardScene(), GameBoard3D(), budgetFor(), HIGH (+10 more)

### Community 29 - "storyStore.ts"
Cohesion: 0.15
Nodes (19): ChroniclePanel, DispatchItem, TONE_LABEL, PrologueScreen(), StoryArt, StoryArtProps, CHRONICLER, NEWSPAPER (+11 more)

### Community 30 - "ErrorBoundary.tsx"
Cohesion: 0.22
Nodes (5): AppCrash(), reportFallback(), ErrorBoundary, ErrorBoundaryProps, ErrorBoundaryState

### Community 31 - "GameMap.tsx"
Cohesion: 0.13
Nodes (17): Backdrop, Cartouche, Legend, MapDefs, WAVE_PATHS, ZoneHeader, ZonePanel, ZonePanelProps (+9 more)

### Community 32 - "TerritoryBadge.tsx"
Cohesion: 0.25
Nodes (8): TerritoryBadge, TroopDeltaChip(), Z_IDLE, Z_NAMED, formatDelta(), TROOP_DELTA_MS, TroopDelta, useTroopDelta()

### Community 33 - "types.ts"
Cohesion: 0.07
Nodes (29): AuthModule, FirebaseConfig, firebaseTransport, FirestoreModule, isFirebaseConfigured(), load(), Loaded, readConfig() (+21 more)

### Community 34 - "FactionId"
Cohesion: 0.20
Nodes (10): TerritoryBadgeProps, FactionEmblemProps, FactionGlyph, FactionGlyphProps, GLYPHS, DossierProps, FactionPickerProps, PlayerDraft (+2 more)

### Community 35 - "TerritoryNode.tsx"
Cohesion: 0.20
Nodes (8): BarricadeGlyph, BarricadeIcon, NODE_H, NODE_W, FactionMark, NodeVariant, TerritoryNode, VARIANT_TEXT

### Community 36 - "Boats.tsx"
Cohesion: 0.24
Nodes (8): Boat, BoatProps, Boats, BoatsProps, HullStyle, STYLE, WAKE, BoatRoute

### Community 37 - "CombatSquad.tsx"
Cohesion: 0.11
Nodes (19): collectMaterials(), FIGURE_SCALE, BLACK, CombatDie, LOSE_TINT, WHITE, WIN_GLOW, CombatSquad (+11 more)

### Community 38 - "BoardEnvironment.tsx"
Cohesion: 0.22
Nodes (8): BoardEnvironment, CityGlow, SkyDirector, EMBER_COLOR, EMBER_FIELD, setGlowLevel(), SKY_STATES, skyKeyForRound()

### Community 39 - "BoardScene.tsx"
Cohesion: 0.15
Nodes (14): TERRITORY_IDS, ZONE_IDS, ConnectionArcs, HtmlPortalContext, StableHtml(), StableHtmlProps, LabelPlacement, LABEL_Z (+6 more)

### Community 40 - "Sidebar.tsx"
Cohesion: 0.10
Nodes (19): GameScreen(), CardHandPanel, SegmentedControl, SegmentedControlProps, SegmentOption, AudioControls, PercentSlider, PercentSliderProps (+11 more)

### Community 41 - "EventTargetDialog.tsx"
Cohesion: 0.28
Nodes (6): EventTargetBar, INSTRUCTION, CardPicker, CardPickerProps, PlayerPicker, PlayerPickerProps

### Community 42 - "data/ambient.ts"
Cohesion: 0.54
Nodes (7): getTrafficData(), isFiniteNumber(), isRecord(), parseTraffic(), toRoad(), toVec3(), src_data_traffic

### Community 43 - "Gulls.tsx"
Cohesion: 0.40
Nodes (5): Gulls, GullSpec, GullsProps, WING, GullFlock

### Community 46 - "install.ts"
Cohesion: 0.23
Nodes (11): InstallHint, BeforeInstallPromptEvent, current(), InstallState, isIOS(), isStandalone(), listeners, notify() (+3 more)

### Community 47 - "PlayerPanel.tsx"
Cohesion: 0.15
Nodes (15): CSSVarName, cssVars(), FactionEmblem, PlayerPanel, PlayerRow, PlayerRowProps, PlayerStats, CONDITION_LABELS (+7 more)

### Community 49 - "TerritoryInfoCard.tsx"
Cohesion: 0.24
Nodes (10): TerritoryInfoCard, TerritoryInfoCardProps, TERRITORY_LORE, getServerSnapshot(), getSnapshot(), listeners, onPointerMove(), StageSide (+2 more)

### Community 50 - "CombatClockRef"
Cohesion: 0.22
Nodes (10): CombatClockRef, CasualtyPop, CasualtyPopProps, SceneProps, CombatSquadProps, seeded(), ImpactBurst, ImpactBurstProps (+2 more)

### Community 51 - "Dominio — note per Claude"
Cohesion: 0.18
Nodes (10): Architettura, Attacco, Bilanciamento, controlli, ripieghi, Comandi, Dominio — note per Claude, Eventi, CPU, grafica, guida, Online (`src/online/`), Parti da qui: grafo Graphify (+2 more)

### Community 58 - "settingsStore.ts"
Cohesion: 0.42
Nodes (8): DEFAULTS, QUALITIES, read(), Settings, SettingsStore, SPEEDS, GraphicsQuality, CpuSpeed

### Community 60 - "gameStore.ts"
Cohesion: 0.05
Nodes (58): CardHand, EMPTY_HAND, TroopStepper, TroopStepperProps, CoachMark, PhaseHint, BarricadeButton, FastForward (+50 more)

### Community 65 - "combat-check.ts"
Cohesion: 0.10
Nodes (24): Case, effects, fromId, decayTrauma(), HIT_STOP_SLOW, impactDuck(), impactFeel, REST (+16 more)

### Community 71 - "RoomScreen.tsx"
Cohesion: 0.24
Nodes (8): RoomScreen(), SeatRow, SeatRowProps, ShareLink, ShareLinkProps, inviteLink(), allSeatsTaken(), Seat

### Community 75 - "layout.spec.ts"
Cohesion: 0.38
Nodes (5): clickNode(), expectClean(), layoutProblems(), SIZES, visibleNodes()

## Knowledge Gaps
- **357 isolated node(s):** `SIZES`, `RoomSnapshot`, `SHORT`, `name`, `private` (+352 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `TerritoryId` connect `types/index.ts` to `TerritoryBadge.tsx`, `combat-check.ts`, `FactionId`, `layout2d.ts`, `zoneLabels.ts`, `BoardScene.tsx`, `engine/index.ts`, `PlayerPanel.tsx`, `narrative.ts`, `data/index.ts`, `Territory3D.tsx`, `Traffic.tsx`, `traffic.ts`, `gameStore.ts`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Why does `ErrorBoundary` connect `ErrorBoundary.tsx` to `gameStore.ts`, `CityLife.tsx`, `App.tsx`, `CombatModal.tsx`, `GameBoard3D.tsx`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `SIZES`, `RoomSnapshot`, `SHORT` to the rest of the system?**
  _357 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Dominio — migliorie proposte` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `engine.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05674044265593561 - nodes in this community are weakly interconnected._
- **Should `constants.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10574712643678161 - nodes in this community are weakly interconnected._
- **Should `types/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06400343642611683 - nodes in this community are weakly interconnected._