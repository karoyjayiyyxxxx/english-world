# 走進英文 Walk into English

第一人稱 3D 英文情境遊戲：廚房 → 街道（等紅綠燈）→ 車站（買票、等車）→ 火車 → 海濱站。

## 啟動
- Mac：雙擊 `start.command`，會開啟 http://localhost:8765
- 或直接雙擊 `index.html`（麥克風可能每次都要重新授權）
- 需要網路（3D 引擎 Three.js 從 CDN 載入）。語音跟讀建議用 Chrome；Chrome 的語音辨識會把錄音送到 Google 處理。

## 檔案
- `js/data.js`：所有單字與對話，改教材只要改這裡
- `js/scenes.js`：四個 3D 場景
- `js/kit.js`：建模工具
- `js/main.js`：移動、單字卡、對話、挑戰、測驗
