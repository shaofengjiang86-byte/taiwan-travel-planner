# 島嶼漫遊 Taiwan Trip Planner

台灣特色景點網路行銷 + 行程規劃儀表板網站，可直接部署到 **GitHub Pages**（純靜態：`index.html` / `styles.css` / `app.js`，無建置步驟、無 CDN 依賴）。

## 功能

- **行銷首頁**：真實照片 Hero、賣點、熱門路線一鍵套用、SEO / Open Graph meta、響應式版面。
- **景點儀表板（交叉資料分析）**：18 個景點（北部 / 中部 / 南部 / 東部 / 離島），含地區、縣市、類別、評分、建議停留時數、估計費用、適合季節、交通、人氣、擁擠度、標籤。篩選器（搜尋 × 地區 × 類別 × 季節 × 預算 × 停留時間）與排序即時同步更新 KPI 卡、地區/類別長條圖、地區×類別熱力矩陣、評分 vs 費用散佈圖、排序表格與景點卡片。
- **行程規劃器**：1–5 天、景點加入指定天、移除、上移/下移、每日時間軸（09:00 起排）、總費用 / 總時數 / 地區分布估算。
- **可分享行程網址**：按「複製分享連結」產生 `#trip=...` 連結，開啟後行程直接顯示在網頁時間軸（不需下載）。
- **用戶系統**：註冊 / 登入 / 登出，登入用戶可儲存、載入、刪除自己的行程。
- **後台管理儀表板**：管理員登入後進入後台（KPI、用戶成長圖、偏好地區圖、行程類別熱度、用戶搜尋/篩選、編輯角色與狀態、刪除用戶、查看用戶行程、活動紀錄），含「回到前台」與「登出」按鈕。

## 管理員帳號（示範）

- 帳號：`admin`
- 密碼：`admin123`

登入畫面也有提示。另含 6 位種子示範用戶與 4 筆示範行程（標示「示範」），讓後台儀表板有資料可看；示範用戶密碼皆為 `demo1234`。

## ⚠️ 重要限制（靜態站示範後台）

GitHub Pages 只能託管靜態檔案，**沒有伺服器與資料庫**。因此本網站的註冊/登入/後台是**前端示範**：

- 帳號、密碼、行程、活動紀錄都保存在**使用者自己瀏覽器的 localStorage**，換瀏覽器/裝置就看不到，清除瀏覽資料即消失。
- 密碼以明文存在 localStorage，**請勿使用真實密碼**；任何人都能在自己的瀏覽器看到/修改這些資料，這不是安全的權限控管。
- 管理員看到的是「這台瀏覽器裡」的用戶，不是所有訪客的真實用戶。

正式營運（真實會員、多人資料、後台管理）需接後端服務，例如 **Supabase**（Auth + Postgres + Row Level Security）、**Firebase**（Auth + Firestore）或自建 API，並把 `app.js` 的 localStorage 資料層改為 API 呼叫。

## 部署到 GitHub Pages

1. 在 GitHub 建立新 repo（例如 `taiwan-travel-site`）。
2. 把本資料夾的 `index.html`、`styles.css`、`app.js`、`README.md` 上傳到 repo 根目錄（網頁上傳或 `git push` 皆可）。
3. 進入 repo 的 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`，按 Save。
4. 等待 1–2 分鐘，網站會出現在 `https://<你的帳號>.github.io/taiwan-travel-site/`，此即為可分享網址；行程分享連結會自動以此網址為基礎產生。

本機預覽：在資料夾執行 `python3 -m http.server 8000`，開啟 `http://localhost:8000`。

## 圖片來源

景點圖片為真實照片，採遠端引用（不下載進 repo），已逐一預檢可跨來源載入。來源頁如下（頁尾亦有列出）：

| 景點 | 來源頁 |
|---|---|
| 台北101（卡片） | https://www.pietratrip.com/destinations/taiwan/taipei/ou-dormir （Wikimedia Commons 圖片） |
| 台北101（首頁主圖） | https://morskyluxus.cz/plavby |
| 九份老街 | https://outoftownblog.com/ultimate-list-of-the-best-hotels-in-taipei-taiwan/ |
| 野柳地質公園 | https://taiwanescapes.com/favourites/tours/page/3/ |
| 十分瀑布 | https://www.taiwantourism.org/th/ |
| 高美濕地 | https://travel.taichung.gov.tw/ocean-realtime/en/gaomei-wetlands-reserve |
| 日月潭 | https://www.taiwantourism.org/th/tag/sunmoonlake |
| 阿里山 | https://www.ali-nsa.net/ |
| 安平古堡 | https://www.kkday.com/zh-tw/blog/67440/asia-taiwan-tainan-sightseeing-bus |
| 赤崁樓 | https://www.justaiwantour.com/tainan-private-day-tour/ |
| 高雄駁二藝術特區 | https://luhanhvietnam.com.vn/du-lich/trung-tam-nghe-thuat-pier-ii-dai-loan.html |
| 墾丁國家公園 | https://www.bambootravel.co.uk/holidays-to-taiwan/southern-taiwan/kenting-national-park |
| 太魯閣峽谷 | https://www.bestemmingonbekend.nl/taroko-national-park/ |
| 清水斷崖 | https://www.justaiwantour.com/zh-hant/faq/ |
| 宜蘭田園與羅東 | https://www.taiwan-panorama.com/en/Articles/Details?Guid=e592ca53-8206-4c0a-9537-140e04a2bf35&CatId=10 |
| 澎湖玄武岩 | https://www.bradtguides.com/exploring-the-great-outdoors-in-taiwan/ |
| 金門 | https://eng.taiwan.net.tw/m1.aspx?sNo=0002016&id=R129 |
| 馬祖 | https://www.taiwanobsessed.com/islands-of-taiwan/ |
| 綠島 | https://www.manify.nl/travel/taiwan-biedt-het-beste-van-zuidoost-azie/ |

正式商業使用前，請再確認各圖片的授權條款，或改用自有/授權照片。景點費用、評分與擁擠度為規劃估計值，出發前請查官方資訊（尤其太魯閣等山區步道開放狀況）。

## 第二版 Formosa GO v2

另有第二版網站與第一版並存於同一 repo 的 `v2/` 目錄：https://shaofengjiang86-byte.github.io/taiwan-travel-planner/v2/

第二版新增收藏清單、景點比較、旅伴預算試算、智慧推薦行程與地區占比圖，詳見 `v2/README.md`。
