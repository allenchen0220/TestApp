# Implementation Plan: Metronome Web App

**Branch**: `001-metronome-web` | **Date**: 2026-05-22 | **Spec**: specs/001-metronome-web/spec.md

**Input**: Feature specification from `specs/001-metronome-web/spec.md`

## Summary
實作一個以 Vite + React + TypeScript 建構的 Metronome Web App（MVP），UI 採用 shadcn + Tailwind CSS v3，單元測試使用 Vitest。核心為以 AudioWorklet（優先）或 Worker+lookahead（退化）進行音訊排程以達到精準節拍（避免使用 setInterval）。

## Technical Context

**Language/Version**: TypeScript 5.x, React 18+

**Primary Dependencies**: Vite, React, TypeScript, TailwindCSS@3, shadcn/ui, clsx

**Storage**: N/A (純前端應用，設定可儲存在 localStorage 作為選項)

**Testing**: Vitest (unit)、Playwright or Cypress (integration — optional)

**Target Platform**: 現代桌面與行動瀏覽器（支援 AudioWorklet 的瀏覽器為佳）

**Project Type**: Web app / Single Page Application (SPA)

**Performance Goals**: 在 30–240 BPM 範圍內，連續 60 秒測試中 95% 的拍距誤差（jitter）≤ 5ms

**Constraints**: 絕不使用 `setInterval` 作為主要音訊排程；在不支援 AudioWorklet 的環境提供退化方案。

**Scale/Scope**: 單一頁面應用，MVP 聚焦於音準（timing）與使用者交互（BPM scrollbar、拍號切換、視覺回饋）。

## Constitution Check

- Test-First: 所有核心邏輯（時間計算、拍號計數）將先寫單元測試。
- Simplicity (YAGNI): 只實作 3/4 與 4/4 的拍號；音源以簡單合成或短音樣實現。
- Observability: 提供 log 與診斷模式以協助測試 jitter 與事件時間戳。

## Project Structure

src/
├── components/       # UI components (BPMSlider, PlayButton, TimeSignatureToggle, VisualBeat)
├── hooks/            # custom hooks (useMetronomeEngine, useAnimationSync)
├── audio/            # AudioWorklet, worker scheduling, utilities
├── styles/           # tailwind + shadcn config
├── pages/            # app entry (App.tsx)
└── tests/            # vitest unit tests

tests/
├── unit/
└── integration/

**Structure Decision**: 單一專案 SPA（`src/`），以 component + hook 的方式分離 UI 與音訊引擎。

## Complexity Tracking

- 使用 AudioWorklet 帶來額外 bundle 與瀏覽器支援考量，但為了精準性是必要選擇；若目標環境未廣泛支援，會選用 Worker+lookahead 作為替代。
