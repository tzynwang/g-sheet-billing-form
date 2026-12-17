# 帳本任意門

目標是不安裝 [Google Sheets](https://apps.apple.com/us/app/google-sheets/id842849113) 也能隨時透過手機記帳

## 概念

- 以 HTML 表單作為使用者介面，搭配預設資料簡化記帳流程
- 以 Google Sheet 作為資料庫，透過 [Apps Script](https://developers.google.com/apps-script) 寫入表單內容，並透過 Google 帳號權限管理來限制使用者
- 使用本地 IDE 進行開發、版控、程式碼樣式管理，透過 `vite-plugin-singlefile` 打包為單一 HTML 檔案，由 [GitHub Actions](https://github.com/features/actions) 呼叫 [`clasp`](https://github.com/google/CLASP) 執行部署
  - `master` 分支上的任意 commit 都會觸發測試部署
  - 透過格式為 `v-` 開頭的 git tag 來觸發正式部署

## 技術選型

- HTML 搭配 Vanilla JS 與 CSS
- 參考 [IBM carbon design system](https://www.carbondesignsystem.com/) 為樣式基礎

## 本地開發指令

```
nvm use
npm ci
npm run dev
```
