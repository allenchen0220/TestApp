# research.md

## Decision: 精準節拍排程策略
- 選擇：使用 Web Audio 的 AudioWorklet（或在不支援的環境下使用專用 Worker + AudioContext scheduling）進行音訊事件排程，UI 以 requestAnimationFrame 顯示同步回饋。

## Rationale
- AudioWorklet 在現代瀏覽器提供高優先度、低延遲的 audio thread，可達到毫秒級定時精度，適合需要穩定低 jitter 的 metronome。
- 比起 `setInterval`，AudioWorklet 運作於音訊渲染執行緒，能在 AudioContext 時間座標（`currentTime`）上精準排程事件，避免 JS 主線程的延遲與抖動。
- 若環境不支援 AudioWorklet，可採「Worker + AudioContext 的 schedule-with-lookahead」策略：在 worker 以短週期檢查並向 AudioContext 排程未來短時間窗格內的事件；此方法仍優於直接在主線程使用 setInterval。

## Alternatives Considered
1. setInterval / setTimeout（已排除）：主線程排程會受到事件循環延遲與 UI 工作影響，無法保證精準性。使用者明確要求不使用此方式。
2. Web MIDI / 外部時鐘：過度設計且增加外部依賴，不適合 MVP。
3. 使用 HTMLAudioElement 播放短音檔：簡單但會受 I/O 與解碼延遲影響，難以達到嚴格精準度。

## Implementation Notes
- AudioWorklet 專注於音訊產生（accent vs regular tick）；主線程負責 UI 與控制訊號（開始/停止/BPM/拍號切換），透過 `MessagePort` 與 worklet 溝通。
- 為降低視覺與聲音的延遲差異，使用 `requestAnimationFrame` 與 AudioContext `currentTime` 做同步校正（計算下一拍的預期 timestamp，並在 rAF 中對視覺提示進行提前顯示補償）。
- 提供退化策略：若 worklet 不可用，使用 worker + scheduling lookahead（例如 0.1s window）並在 UI 顯示中註明可能的精準度降級。

## Tests / Validation
- 單元：驗證 BPM → ms 間隔計算、拍號計數邏輯、狀態轉換邏輯。
- 端到端：在可支援環境以 audio 測量工具測試 60s 內 jitter 分佈（目標：95% ≤ 5ms，30–240 BPM）。
- 回歸：在不同系統負載下執行自動化測試以捕捉時間漂移。
