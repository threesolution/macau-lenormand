# 《澳門雷諾曼》免費上架 GitHub Pages 教學（嚴格 0 元・永久有效・免備案）

這個網站已針對**中國大陸直連與微信開啟**做過完整優化（零外部 CDN、全本地字體、高壓縮 WebP、延遲載入、自動繁簡切換）。只要照以下 3 個步驟，就能永久免費上線。

---

## 上線前：先改好你的真實聯繫方式（2 分鐘）

1. 打開 `data/site-config.js`：
   - 把 `wechatId` 改成你的真實微信號
   - 把 `email` 改成你的真實信箱
   - 把 `socials` 裡的小紅書／IG／Threads 帳號與連結改成你的
2. 放入你的微信二維碼圖片（可選）：
   - 把你的微信 QR Code 圖片轉成 WebP（或直接命名為 `wechat-qr.webp`，也可以在 `site-config.js` 裡把檔名改成 `wechat-qr.png` 或 `wechat-qr.jpg`）
   - 放進 `assets/images/` 資料夾，網站上的「顯示微信二維碼」按鈕就會自動顯示。

---

## 步驟一：建立免費 GitHub 倉庫

1. 登入 [github.com](https://github.com)（沒有帳號直接用 Email 免費註冊，不需要信用卡）。
2. 點右上角 **`+`** → **`New repository`**。
3. **Repository name** 填寫（二選一）：
   - 如果想用最簡短的主網址 `https://你的帳號.github.io`，倉庫名請填 **`你的GitHub帳號.github.io`**
   - 如果想用子路徑網址 `https://你的帳號.github.io/macau-lenormand`，倉庫名就填 **`macau-lenormand`**
4. 保持 **`Public`**（公開，GitHub Pages 免費版必須公開），點 **`Create repository`**。

---

## 步驟二：上傳網站檔案

### 方法 A：直接用瀏覽器拖曳上傳（最簡單，不用懂 Git）
1. 在剛建好的空倉庫頁面，點 **`uploading an existing file`**。
2. 打開本機資料夾 `macau-lenormand-site`，**全選裡面的所有檔案與資料夾**（`index.html`、`styles.css`、`app.js`、`data/`、`assets/`），直接拖進瀏覽器視窗。
3. 等上傳條跑完後，滑到最下面點綠色按鈕 **`Commit changes`**。

### 方法 B：用 Git 指令推送（如果你有裝 Git）
```bash
git init
git add .
git commit -m "Initial commit: Macau Lenormand portfolio"
git branch -M main
git remote add origin https://github.com/你的帳號/你的倉庫名.git
git push -u origin main
```

---

## 步驟三：開啟 GitHub Pages

1. 進入倉庫上方的 **`Settings`**（設定）→ 左側選單點 **`Pages`**。
2. 在 **Build and deployment → Branch** 下拉選單選擇 **`main`**、資料夾選 **`/ (root)`**，點 **`Save`**。
3. 等待約 **1～2 分鐘** 重新整理頁面，上方就會出現你的永久免費網址（例如 `https://你的帳號.github.io/macau-lenormand/`）！

---

## 日後維護與小提醒

- **改文案／換微信號／增修服務**：只需要編輯 `data/site-config.js`，繁簡切換會自動生效。
- **微信內打開提示**：使用免費 `*.github.io` 網域時，微信有時會顯示「非官方網頁」提示，訪客點「繼續訪問」即可正常打開。未來如果你願意每年花約 MOP/NT\$250–350 買一個自己的 `.com` 網域，直接到 GitHub Pages 的 **Custom domain** 填進去就能升級成品牌專屬網址，且主機依舊永久免費。
