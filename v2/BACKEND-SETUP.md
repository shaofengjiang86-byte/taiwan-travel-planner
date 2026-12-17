# Formosa GO v2 正式後端設定（Supabase）

網站程式已完成 Supabase 整合：只要建立免費 Supabase 專案、執行一次 SQL，
再把 Project URL 與 Publishable key 填進 `config.js`，網站就從
localStorage 示範模式切換為正式後端——所有訪客共用同一份用戶、收藏、
行程與後台資料，換裝置登入也看得到。

## 步驟 1：建立 Supabase 專案（約 3 分鐘，免費）

1. 開 https://supabase.com → **Start your project**，建議用 GitHub 帳號登入
   （和網站同一個身分，好管理）。
2. **New Project**：
   - Project name：`formosa-go`（英數字，不要中文空白）
   - Database Password：用系統產生的，複製存到你的密碼管理器
   - Region：**Northeast Asia (Tokyo)** 或 **Southeast Asia (Singapore)**
   - 若看到 **Automatically expose new tables and functions**，把它勾起來
     （沒勾也沒關係，步驟 2 的 SQL 已含授權指令，雙保險）
3. 等專案建立完成（1–2 分鐘）。

## 步驟 2：建立資料表與權限

1. 左側選單 **SQL Editor** → New query。
2. 貼上本 repo `v2/supabase-schema.sql` 的全部內容 → **Run**。
3. 成功後會建立 `profiles`、`trips`、`favorites`、`activity` 四張表，
   並開啟 Row Level Security：一般用戶只能存取自己的資料，
   管理員才能管理全部用戶。

## 步驟 3：取得連線資訊

左下角 **Project Settings（齒輪）→ API Keys**，複製：

1. **Project URL**（長得像 `https://abcdefghijk.supabase.co`）
2. **Publishable key**（`sb_publishable_` 開頭；舊專案叫 anon key）

> Publishable key 本來就設計為可放在網頁前端，資料由 RLS 保護，可以放心給我填入。
> ⚠️ **Secret key（`sb_secret_` 開頭，舊名 service_role）絕對不要給任何人、
> 不要放進網站**，它能繞過所有權限。

## 步驟 4：填入網站設定

把 Project URL 與 Publishable key 傳給湯圓（Muse），我會填入
`v2/config.js` 並推送到 GitHub，網站即切換為正式後端模式。
也可以自己編輯 `config.js` 的 `supabaseUrl` 與 `supabaseAnonKey`。

## 步驟 5：建立管理員帳號

1. 開網站 https://shaofengjiang86-byte.github.io/taiwan-travel-planner/v2/
   用你的 Email 註冊（正式模式帳號必須是 Email）。
   - 若註冊後要求信箱確認：到信箱點確認連結再登入；或在 Supabase
     **Authentication → Sign In / Providers → Email** 關閉 Confirm email。
2. 回到 Supabase **SQL Editor** 執行（換成你的 Email）：

   ```sql
   update public.profiles set role = 'admin'
   where account = 'your-email@example.com';
   ```

3. 重新登入網站，即可進入後台管理儀表板，管理所有真實用戶與行程。

## 注意事項

- 後台「刪除用戶」會刪除該用戶的 profile、行程與收藏；
  若要連登入帳號一起移除，再到 Supabase **Authentication → Users** 刪除。
  日常管理建議用「停用」即可。
- Supabase 免費專案長時間無活動可能會被暫停，登入 Dashboard 即可恢復；
  正式營運可考慮升級付費方案。
- 示範模式的種子資料不會帶進正式後端，後台一開始只會有真實註冊用戶。
- 未填 `config.js` 前，網站維持 localStorage 示範模式，功能不受影響。
