# Feature Specification: Metronome Web App

**Feature Branch**: `001-metronome-web`

**Created**: 2026-05-22

**Status**: Draft

**Input**: User description: "建立一個 Metronome Web App，拍子需要精準，
需要有 scrollbar 能調整 BPM 的速度，
有 Button 能切換 3 小節或是 4 小節，
第一拍的音效要為重音"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 播放精準節拍 (Priority: P1)
使用者能以視覺與聽覺方式聽到持續且精準的節拍（Metronome），並能調整速度（BPM）。

**Why this priority**: 這是產品的核心價值；能提供穩定節拍即構成 MVP。

**Independent Test**: 開啟應用並啟動節拍，使用工具量測連續 60 秒內節拍時間差異（jitter），應滿足接受標準。

**Acceptance Scenarios**:
1. **Given** 應用載入，**When** 使用者按下「開始」，**Then** 應用以目前 BPM 開始穩定發聲且持續播放。
2. **Given** 節拍正在播放，**When** 使用者變更 BPM scrollbar，**Then** 節拍在 100ms 內切換到新速度且無明顯跳拍現象。

---

### User Story 2 - 時值切換 (3/4 與 4/4) (Priority: P2)
使用者能切換小節型態（3/4 或 4/4），並在第一拍聽到重音音效（accent）。

**Why this priority**: 支援常見拍號是基本需求，但不影響核心節拍引擎。

**Independent Test**: 在兩種拍號間切換並驗證每小節第一拍音量或音色不同於其他拍。

**Acceptance Scenarios**:
1. **Given** 節拍正在播放且拍號為 4/4，**When** 使用者按下切換至 3/4，**Then** 下一小節開始以 3 拍為一小節，且第一拍為重音。
2. **Given** 使用者切換回 4/4，**When** 下一小節開始，**Then** 回復為每 4 拍一小節且第一拍為重音。

---

### User Story 3 - 使用者介面與可視回饋 (Priority: P3)
提供 BPM scrollbar、開始/暫停按鈕、拍號切換按鈕，以及視覺上的節拍指示（例如燈號或脈動）。

**Why this priority**: UI 能提升可用性與可觀察性，但非必需核心引擎功能。

**Independent Test**: 驗證 scrollbar 可在允許範圍內調整 BPM；開始/暫停按鈕能控制音訊；視覺指示與聲音同步。

**Acceptance Scenarios**:
1. **Given** UI 顯示，**When** 使用者拖動 scrollbar，**Then** 數值顯示更新且在 100ms 內反映至音頻播放速率。
2. **Given** 節拍為播放中，**When** 視覺指示亮起，**Then** 該指示與聲音在 ±5ms 內同步（可測試）。

---

### Edge Cases
- 當 BPM 超過瀏覽器或設備可播放之上限時（例如 > 300 BPM），應限制輸入並提示使用者。
- 當瀏覽器在背景執行或系統省電策略介入時，音訊定時可能受影響；應在說明文件列出限制並提供建議（例如在前景執行以保持精準）。
- 若音訊 API 不支援精準定時，需退回到最接近的行為並在 UI 顯示警告。

## Requirements *(mandatory)*

### Functional Requirements
- **FR-001**: 系統必須提供可開始/暫停的節拍播放器（Metronome）。
- **FR-002**: 系統必須提供一個可調整 BPM 的 scrollbar（或滑桿），範圍為 30 至 300（可配置）。
- **FR-003**: 系統必須支援兩種拍號：3/4 與 4/4，並提供按鈕切換。
- **FR-004**: 系統必須在每小節的第一拍播放重音音效（accent），其他拍播放一般音效。
- **FR-005**: BPM 變更時，節拍速率必須在 100ms 內生效並保持連續性，避免產生額外跳拍。
- **FR-006**: 提供視覺回饋（例如閃燈或脈動）以同步顯示每拍，並能與聲音同步。
- **FR-007**: 提供設定或說明，指出在某些平台或背景狀態下，音訊定時精準度可能受限。

### Key Entities
- **MetronomeState**: 當前 BPM、播放狀態（播放/暫停）、當前拍號（3/4 或 4/4）、當前拍序索引。

## Success Criteria *(mandatory)*

### Measurable Outcomes
- **SC-001**: 在標準桌面瀏覽器前景執行時，連續 60 秒內 95% 的拍距誤差（jitter）小於或等於 5ms，於 30–240 BPM 範圍內驗證。
- **SC-002**: 使用者在調整 BPM scrollbar 後 100ms 內聽到並視覺上觀察到新的速度（可驗證）。
- **SC-003**: 拍號切換（3/4 ↔ 4/4）在下一小節立即生效，且第一拍具有可辨識的重音（透過音量或音色），可由自動化測試確認。
- **SC-004**: UI 元件對應的使用者操作（開始/暫停、BPM 調整、拍號切換）之成功率 ≥ 99%（基本穩定性指標），在 50 次隨機操作序列中驗證。

## Assumptions
- 目標平台為現代桌面與行動瀏覽器，具備瀏覽器即時音訊能力或等效音訊能力。
- 用戶在使用時允許頁面在前景運行以獲得最佳定時精準度；背景狀態會降低精準度且屬於合理限制。
- 音訊樣本（重音與一般音）可由前端資源或合成產生，且檔案大小或延遲不會破壞即時性要求。

