# 帳本任意門

## 指令

### 本地開發

```
nvm use
npm ci
npm run dev
```

### 部署

```
cp .env.example .env
npm run build
npm run deploy -- -m "該次部署說明"
```
