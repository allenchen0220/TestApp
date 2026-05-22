---

description: "Tasks for Metronome Web App implementation"
---

# Tasks: Metronome Web App

**Input**: Design documents from `specs/001-metronome-web/`

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 Initialize Vite + React + TypeScript project and create base files: package.json, vite.config.ts, tsconfig.json, index.html, src/main.tsx
- [ ] T002 Install and configure TailwindCSS@3 and shadcn UI integration: tailwind.config.cjs, postcss.config.cjs, src/styles/globals.css
- [ ] T003 Configure TypeScript paths and linting (tsconfig.json, .eslintrc.cjs) [P]
- [ ] T004 Add Vitest test runner configuration (vitest.config.ts) and basic test script in package.json [P]

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T005 Create audio engine folder and interfaces: `src/audio/engine.ts`, `src/audio/scheduler.ts`
- [ ] T006 Implement AudioWorklet processor scaffold: `src/audio/metronome-processor.ts` and `src/audio/metronome-processor.js` (bundled or copied for Worklet) [P]
- [ ] T007 Implement fallback Worker + lookahead scheduler scaffold: `src/audio/worker-scheduler.ts` and `src/audio/worker.ts` [P]
- [ ] T008 Define MetronomeState model and utilities: `src/hooks/useMetronomeState.ts` and `specs/001-metronome-web/data-model.md` [P]
- [ ] T009 Write unit tests (Vitest) for timing calculations and state transitions: `src/tests/unit/timing.spec.ts` [P]
- [ ] T010 Add diagnostics/logging utilities for jitter measurement: `src/utils/diagnostics.ts`

## Phase 3: User Story 1 - 播放精準節拍 (Priority: P1) 🎯 MVP

**Goal**: 提供可開始/暫停、精準播放的節拍引擎與 BPM scrollbar

**Independent Test**: `src/tests/unit/timing.spec.ts` 驗證 bpm→間隔計算與 schedule 行為

### Tests
- [ ] T011 [P] [US1] Create unit tests for bpm→ms interval conversion and scheduler logic in `src/tests/unit/timing.spec.ts`
- [ ] T012 [P] [US1] Create integration smoke test to verify playback start/stop in `src/tests/integration/playback.spec.ts`

### Implementation
- [ ] T013 [P] [US1] Implement scheduler logic in `src/audio/scheduler.ts` (scheduling using AudioContext.currentTime)
- [ ] T014 [US1] Implement AudioWorklet integration and message handling in `src/audio/engine.ts` (connect start/stop/BPM/timeSignature)
- [ ] T015 [US1] Implement `BPMSlider` component in `src/components/BPMSlider.tsx` and connect to state
- [ ] T016 [US1] Implement `PlayButton` component in `src/components/PlayButton.tsx` and wire to engine
- [ ] T017 [US1] Implement visual beat indicator component `src/components/VisualBeat.tsx` and sync via `useAnimationFrame` or `useAnimationSync` hook

## Phase 4: User Story 2 - 時值切換 (3/4 與 4/4) (Priority: P2)

**Goal**: 支援 3/4 與 4/4，並在每小節第一拍播放重音

**Independent Test**: 單元測試 `src/tests/unit/timeSignature.spec.ts` 驗證拍號計數與 accent 行為

- [ ] T018 [P] [US2] Create unit tests for time signature and accent logic in `src/tests/unit/timeSignature.spec.ts`
- [ ] T019 [US2] Implement `TimeSignatureToggle` component in `src/components/TimeSignatureToggle.tsx`
- [ ] T020 [US2] Implement accent vs regular tick audio generation in `src/audio/tick-sounds.ts` and integrate with engine

## Phase 5: User Story 3 - 使用者介面與可視回饋 (Priority: P3)

**Goal**: BPM scrollbar、開始/暫停、拍號切換按鈕與視覺回饋

- [ ] T021 [P] [US3] Create App shell and layout in `src/App.tsx` and `src/pages/index.tsx`
- [ ] T022 [US3] Style components with TailwindCSS and shadcn design system; ensure responsive behavior
- [ ] T023 [US3] Implement accessibility attributes and keyboard control for start/stop and BPM slider

## Phase N: Polish & Cross-Cutting Concerns

- [ ] T024 [P] Documentation: update `specs/001-metronome-web/quickstart.md` and add `docs/usage.md`
- [ ] T025 Add end-to-end timing validation script and test harness under `tools/timing-test/` to measure jitter
- [ ] T026 [P] Create release-ready build script and update README with usage and limitations

---

## Dependencies & Execution Order

- Phase 1 → Phase 2 → Phase 3+ (User Stories)
- Unit tests for timing (T011/T009) must be written and pass before releasing MVP
- AudioWorklet implementation (T006/T014) preferred; fallback (T007) must be available for unsupported browsers

## Parallel Opportunities

- Tasks marked `[P]` can run in parallel by separate contributors (e.g., `BPMSlider`, `PlayButton`, scheduler tests)
- Component implementation and unit test authoring can proceed in parallel once `MetronomeState` interface is defined

## Implementation Strategy

- MVP First: Complete Phase 1 and Phase 2, then deliver User Story 1 (Phase 3). Validate timing tests (T009/T011) before proceeding to User Story 2.
- Incremental Delivery: After MVP, implement US2 then US3, keeping each story independently testable.

