/* Formosa GO v2 後端設定
   填入 Supabase 專案的 Project URL 與 Publishable key（sb_publishable_...，
   舊名 anon key）後，網站即切換為正式後端模式：帳號、收藏、行程與後台
   資料存於 Supabase PostgreSQL，所有裝置共用。
   Publishable key 本來就設計為可放在前端，資料由 Row Level Security 保護。
   ⚠️ 絕對不要把 Secret key（sb_secret_...，舊名 service_role）放進這裡。
   設定步驟見 BACKEND-SETUP.md。留空時為 localStorage 示範模式。 */
window.FORMOSA_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: ""
};
