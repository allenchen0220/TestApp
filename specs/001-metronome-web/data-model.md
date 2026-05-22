# data-model.md

## Entities

- **MetronomeState**
  - `bpm: number` (30–300)
  - `isPlaying: boolean`
  - `timeSignature: 3 | 4`
  - `currentBeatIndex: number` (0-based within the measure)
  - `startedAt: number | null` (AudioContext.currentTime when started)
  - `nextTickTime: number | null` (scheduled next tick time)

## Validation Rules
- `bpm` 必須在允許範圍內（預設 60）
- `currentBeatIndex` 在 0 到 `timeSignature - 1` 之間循環

## State transitions
- `start` → sets `isPlaying=true`, computes `nextTickTime` using AudioContext.currentTime
- `stop` → sets `isPlaying=false`, clears scheduling
- `tick` → increments `currentBeatIndex`, schedules following tick based on `bpm`

