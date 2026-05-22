# quickstart.md

## 建置與開發（本地）

此儲存庫已包含 Vite + React + TypeScript 的最小骨架；以下為快速上手步驟。

1. 安裝相依

```bash
# 使用 npm
npm install
```

2. 開發

```bash
npm run dev
```

3. 建置

```bash
npm run build
```

4. 預覽

```bash
npm run preview
```

5. 執行測試

```bash
npm run test
```

## 重要注意事項
- 核心音訊排程使用 AudioWorklet 或 Worker+lookahead；避免 setInterval。
- 若要驗證 timing 精準度，請在前景執行並採用測試工具量測音訊事件時間戳。

