# quickstart.md

## 建置與開發（本地）

1. 初始化專案（Vite + React + TypeScript）

```bash
# 建議使用 pnpm 或 npm
npm create vite@latest metronome -- --template react-ts
cd metronome
```

2. 安裝相依

```bash
npm install
npm install -D tailwindcss postcss autoprefixer
npm install @shadcn/ui clsx
npm install vitest @testing-library/react @testing-library/jest-dom
```

3. 設定 TailwindCSS（依官方文件）並套用 shadcn 元件

4. 開發

```bash
npm run dev
```

5. 執行測試

```bash
npm run test
```

## 重要注意事項
- 核心音訊排程使用 AudioWorklet 或 Worker+lookahead；避免 setInterval。
- 若要驗證 timing 精準度，請在前景執行並採用測試工具量測音訊事件時間戳。

