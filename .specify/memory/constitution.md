<!--
Sync Impact Report

- Version change: none → 1.0.0
- Modified principles: 新增 5 项核心原則
- Added sections: 額外限制 (Additional Constraints), 開發流程 (Development Workflow)
- Removed sections: 無
- Templates requiring updates: ✅ .specify/templates/plan-template.md (aligned)
													✅ .specify/templates/spec-template.md (aligned)
													✅ .specify/templates/tasks-template.md (aligned)
- Follow-up TODOs: RATIFICATION_DATE 未提供 → TODO(RATIFICATION_DATE)
-->

# testApp 憲章

## 核心原則

### 原則 I — 最小可行且可測試為先 (MVP & Testable)
所有功能以最小可行產品為目標（MVP）；每個交付切片必須可獨立測試、獨立部署並能示範價值。每個 User Story 必須包含「獨立測試步驟」與可驗證的接受標準。

### 原則 II — 先寫測試，後實作 (Test-First, 必要)
在實作任何行為前，先編寫能失敗的測試（單元或契約或整合測試）。測試必須能重現需求，實作完成後測試由紅轉綠，並保留以防回歸。

### 原則 III — 簡單優先、避免過度設計 (Simplicity / YAGNI)
優先採用最簡單能滿足接受標準的解法；禁止為未來假設做大量架構投入。任何超出 MVP 的設計必須在 PR 中以明確理由說明並通過審查。

### 原則 IV — 可觀察性與錯誤可追蹤 (Observability)
交付物須包含基本可觀察性：結構化日誌（或說明為何不可）、明確錯誤代碼/訊息，以及在需要時可執行的重現步驟。重要錯誤需有重現測試或契約測試。

### 原則 V — 版本與相容性政策 (Versioning & Breaking Changes)
採用簡單語意版本規則（MAJOR.MINOR.PATCH）。任何破壞性變更必須伴隨遷移指引與兼容策略，且在變更合併前通過相容性測試。

## 額外限制
- 技術選型以團隊熟悉且能快速達成 MVP 為優先。非必要的外部依賴需經審查。
- 安全與隱私需求若屬本次交付範圍，必列入需求並提供測試案例。

## 開發流程
- 每個功能從 `spec` → `plan` → `tasks` → `implementation`，以小步驟交付並驗證測試通過。
- PR 必須包含測試或測試計畫；若測試無法在 CI 執行，需在 PR 說明重現步驟與驗證方法。
- 所有 Commit 與 PR 訊息必包含關聯的 User Story 或 Task ID 以利追蹤。

## 治理
- 憲章為專案指導原則；任何修改須提交修訂說明與影響評估，並由主要維護者核准。
- 版本規則：
	- MAJOR：實質性原則或治理變更（移除或重定義原則）
	- MINOR：新增原則或重要章節擴充
	- PATCH：措辭修正、排版或非語義性調整
- 修改流程：提出 PR → 變更說明 + 影響評估 → 維護者審查 → 合併。若為 MAJOR 變更，應包含遷移計畫。

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE) | **Last Amended**: 2026-05-22
