"use strict";
/* Formosa GO 福爾摩沙GO v2 — GitHub Pages + Supabase 正式後端（config.js 設定後啟用），未設定時為 localStorage 示範模式。 */
const SPOTS=[
{id:"taipei101",name:"台北101",region:"北部",city:"台北市",category:"城市地標",rating:4.8,hours:3,cost:900,budget:3,seasons:["四季"],transport:"捷運台北101/世貿站",popularity:98,crowd:"高",desc:"登上觀景台俯瞰台北盆地，夜景與跨年煙火是台灣最具代表性的城市名片。",tags:["夜景","地標","購物"],img:"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Taipei_Skyline_2022.06.29.jpg/500px-Taipei_Skyline_2022.06.29.jpg",source:"https://www.pietratrip.com/destinations/taiwan/taipei/ou-dormir"},
{id:"jiufen",name:"九份老街",region:"北部",city:"新北市",category:"老街文化",rating:4.7,hours:4,cost:700,budget:2,seasons:["秋","冬","四季"],transport:"台鐵瑞芳站轉公車",popularity:95,crowd:"高",desc:"紅燈籠、石階與茶樓交織的山城，傍晚亮燈後最有氛圍，芋圓與草仔粿必嚐。",tags:["茶樓","夜景","美食"],img:"https://outoftownblog.com/wp-content/uploads/2017/01/Jiufen-Old-Street-700x520.jpg",source:"https://outoftownblog.com/ultimate-list-of-the-best-hotels-in-taipei-taiwan/"},
{id:"yehliu",name:"野柳地質公園",region:"北部",city:"新北市",category:"自然地景",rating:4.6,hours:3,cost:450,budget:1,seasons:["春","秋","四季"],transport:"國光客運1815",popularity:88,crowd:"中高",desc:"女王頭與蕈狀岩是海蝕地形的教科書，適合安排北海岸一日遊。",tags:["女王頭","海岸","地質"],img:"https://image.lovingtaiwan.com/wp-content/uploads/yehliu-golden-waterfall-jiufen-shifen-day-tour-2.jpg",source:"https://taiwanescapes.com/favourites/tours/page/3/"},
{id:"shifen",name:"十分瀑布",region:"北部",city:"新北市",category:"自然地景",rating:4.5,hours:3,cost:400,budget:1,seasons:["春","夏","秋"],transport:"平溪線十分站步行",popularity:82,crowd:"中",desc:"台版尼加拉瀑布，搭配平溪線小火車與老街放天燈的行程。",tags:["瀑布","鐵道","天燈"],img:"https://www.taiwantourism.org/th/wp-content/uploads/2021/01/Shifen_Scenic_Area_big_scenic_spots_pic_2188_13.jpg",source:"https://www.taiwantourism.org/th/"},
{id:"gaomei",name:"高美濕地",region:"中部",city:"台中市",category:"生態濕地",rating:4.7,hours:3,cost:350,budget:1,seasons:["夏","秋"],transport:"公車309/655至高美濕地",popularity:90,crowd:"高",desc:"木棧道、風車與夕陽倒影構成台中最浪漫的黃昏，退潮時可觀察招潮蟹。",tags:["夕陽","濕地","攝影"],img:"https://travel.taichung.gov.tw/ocean-realtime/images/hotspot/gaomei-wetland/qingshui-2.jpg",source:"https://travel.taichung.gov.tw/ocean-realtime/en/gaomei-wetlands-reserve"},
{id:"sunmoon",name:"日月潭",region:"中部",city:"南投縣",category:"湖泊山水",rating:4.8,hours:6,cost:1500,budget:2,seasons:["四季","秋"],transport:"台灣好行日月潭線",popularity:96,crowd:"高",desc:"環湖自行車道被譽為世界最美之一，搭船、纜車與向山遊客中心一次滿足。",tags:["環湖單車","纜車","湖景"],img:"https://www.taiwantourism.org/th/wp-content/uploads/2021/01/Sun-Moon-Lake-National-Scenic-Area-Xiangshang-Visitor-Center-5.jpeg",source:"https://www.taiwantourism.org/th/tag/sunmoonlake"},
{id:"alishan",name:"阿里山",region:"中部",city:"嘉義縣",category:"森林鐵道",rating:4.8,hours:6,cost:1600,budget:2,seasons:["春","秋","冬"],transport:"阿里山林業鐵路/台灣好行",popularity:94,crowd:"中高",desc:"森林小火車、神木群與雲海日出，春季櫻花季更是經典。",tags:["小火車","雲海","櫻花"],img:"https://www.ali-nsa.net/zh-tw/image/5855/1024x768",source:"https://www.ali-nsa.net/"},
{id:"anping",name:"安平古堡",region:"南部",city:"台南市",category:"歷史古蹟",rating:4.5,hours:3,cost:500,budget:1,seasons:["秋","冬","四季"],transport:"台南公車2/99路",popularity:86,crowd:"中高",desc:"熱蘭遮城遺跡與安平老街相連，蝦捲、豆花與夕陽一次收齊。",tags:["古蹟","老街","美食"],img:"https://blog-static.kkday.com/zh-tw/blog/wp-content/uploads/batch_%E5%AE%89%E5%B9%B3%E5%8F%A4%E5%A0%A1.jpg",source:"https://www.kkday.com/zh-tw/blog/67440/asia-taiwan-tainan-sightseeing-bus"},
{id:"chihkan",name:"赤崁樓",region:"南部",city:"台南市",category:"歷史古蹟",rating:4.4,hours:2,cost:400,budget:1,seasons:["四季","秋"],transport:"台南火車站步行/公車",popularity:78,crowd:"中",desc:"普羅民遮城原址，周邊是台南小吃密度最高的街區。",tags:["古蹟","小吃","夜間"],img:"https://www.justaiwantour.com/wp-content/uploads/2025/11/Chihkan-Tower-in-Tainan-1024x684.jpg",source:"https://www.justaiwantour.com/tainan-private-day-tour/"},
{id:"pier2",name:"高雄駁二藝術特區",region:"南部",city:"高雄市",category:"文創藝術",rating:4.6,hours:4,cost:600,budget:1,seasons:["四季","冬"],transport:"輕軌駁二大義站",popularity:89,crowd:"中高",desc:"港邊倉庫群變身文創聚落，大港橋、棧貳庫與展演市集串成港灣散步路線。",tags:["文創","港灣","市集"],img:"https://luhanhvietnam.com.vn/du-lich/vnt_upload/news/04_2025/trung_tam_nghe_thuat_pier_ii_dai_loan_getmetotaiwan.jpg",source:"https://luhanhvietnam.com.vn/du-lich/trung-tam-nghe-thuat-pier-ii-dai-loan.html"},
{id:"kenting",name:"墾丁國家公園",region:"南部",city:"屏東縣",category:"海灘度假",rating:4.7,hours:6,cost:1800,budget:2,seasons:["春","夏","秋"],transport:"墾丁快線/租機車",popularity:93,crowd:"高",desc:"南灣、白沙灣與鵝鑾鼻燈塔，台灣最具南國度假感的海岸線。",tags:["沙灘","浮潛","燈塔"],img:"https://www.bambootravel.co.uk/files/img_cache/39217/1920_1499184203_BeachKenting.jpg",source:"https://www.bambootravel.co.uk/holidays-to-taiwan/southern-taiwan/kenting-national-park"},
{id:"taroko",name:"太魯閣峽谷",region:"東部",city:"花蓮縣",category:"峽谷步道",rating:4.9,hours:6,cost:1200,budget:2,seasons:["春","秋","冬"],transport:"台灣好行太魯閣線",popularity:95,crowd:"中高",desc:"大理石峽谷與燕子口、砂卡礑步道，是台灣世界級的自然地景。出發前請查開放狀況。",tags:["峽谷","步道","地質"],img:"https://www.bestemmingonbekend.nl/wp-content/uploads/2026/06/taiwan-taroko-uitgelicht-1170x728.jpg.webp",source:"https://www.bestemmingonbekend.nl/taroko-national-park/"},
{id:"qingshui",name:"清水斷崖",region:"東部",city:"花蓮縣",category:"海岸地景",rating:4.8,hours:2,cost:500,budget:1,seasons:["四季","秋"],transport:"蘇花公路觀景台/包車",popularity:87,crowd:"中",desc:"峭壁直落太平洋的壯闊海岸，蘇花公路上最震撼的停靠點。",tags:["海岸","觀景","公路旅行"],img:"https://www.justaiwantour.com/wp-content/uploads/2025/12/Hualien-Qingshui-Cliff.jpg",source:"https://www.justaiwantour.com/zh-hant/faq/"},
{id:"yilan",name:"宜蘭田園與羅東",region:"東部",city:"宜蘭縣",category:"田園慢旅",rating:4.5,hours:5,cost:900,budget:1,seasons:["春","夏","秋"],transport:"台鐵羅東站/租車",popularity:84,crowd:"中",desc:"稻田、民宿與羅東夜市的慢活組合，適合台北出發的週末小旅行。",tags:["夜市","民宿","田園"],img:"https://www.taiwan-panorama.com/s3/tw-panorama.com/Uploads/2016/09/048/H45A1408.jpg?w=1080&mode=crop&format=webp&quality=80",source:"https://www.taiwan-panorama.com/en/Articles/Details?Guid=e592ca53-8206-4c0a-9537-140e04a2bf35&CatId=10"},
{id:"penghu",name:"澎湖玄武岩與跨海大橋",region:"離島",city:"澎湖縣",category:"海島地景",rating:4.7,hours:6,cost:2200,budget:3,seasons:["春","夏"],transport:"飛機至馬公+租機車",popularity:91,crowd:"中高",desc:"柱狀玄武岩、花火節與海鮮，夏季離島旅行的首選。",tags:["玄武岩","花火節","海鮮"],img:"https://www.bradtguides.com/wp-content/uploads/wysiwyg/destinations/asia/taiwan/basalt-columns_penghu_taiwan.jpg",source:"https://www.bradtguides.com/exploring-the-great-outdoors-in-taiwan/"},
{id:"kinmen",name:"金門戰地與閩南聚落",region:"離島",city:"金門縣",category:"歷史古蹟",rating:4.6,hours:6,cost:2000,budget:2,seasons:["秋","冬","春"],transport:"飛機至金門+租車",popularity:80,crowd:"中",desc:"坑道、古厝聚落與高粱酒鄉，歷史密度最高的離島。",tags:["坑道","古厝","高粱"],img:"https://eng.taiwan.net.tw/att/1/big_scenic_spots/pic_C100_224_3.jpg",source:"https://eng.taiwan.net.tw/m1.aspx?sNo=0002016&id=R129"},
{id:"matsu",name:"馬祖芹壁與藍眼淚",region:"離島",city:"連江縣",category:"海島地景",rating:4.7,hours:6,cost:2400,budget:3,seasons:["春","夏"],transport:"飛機至南竿+跳島船班",popularity:83,crowd:"中",desc:"石屋聚落芹壁村與春夏限定的藍眼淚，是最夢幻的離島體驗。",tags:["藍眼淚","石屋","跳島"],img:"https://www.taiwanobsessed.com/wp-content/uploads/2024/09/matsu-islands.jpg",source:"https://www.taiwanobsessed.com/islands-of-taiwan/"},
{id:"green",name:"綠島朝日溫泉",region:"離島",city:"台東縣",category:"海灘度假",rating:4.6,hours:5,cost:2100,budget:3,seasons:["春","夏","秋"],transport:"台東富岡漁港搭船",popularity:85,crowd:"中",desc:"世界級海底溫泉、浮潛與環島公路，一日到兩日都精彩。",tags:["溫泉","浮潛","環島"],img:"https://www.manify.nl/wp-content/uploads/2026/05/Green-Island-3-Taitung-County-website-%C2%A9-Taiwan-Tourism-Administration-1-1920x1280.jpg",source:"https://www.manify.nl/travel/taiwan-biedt-het-beste-van-zuidoost-azie/"}
];
const ROUTES=[
{name:"北台灣經典 2 日",desc:"台北101夜景 → 野柳女王頭 → 九份燈籠老街 → 十分瀑布",days:2,plan:[["taipei101"],["yehliu","jiufen"]],img:SPOTS[1].img},
{name:"中南部山海 3 日",desc:"高美濕地夕陽 → 日月潭環湖 → 安平古堡 → 駁二港灣",days:3,plan:[["gaomei"],["sunmoon"],["anping","pier2"]],img:SPOTS[5].img},
{name:"東部＋離島 4 日",desc:"宜蘭慢旅 → 清水斷崖 → 太魯閣峽谷 → 綠島溫泉",days:4,plan:[["yilan"],["qingshui","taroko"],["green"],[]],img:SPOTS[11].img}
];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const byId=id=>SPOTS.find(s=>s.id===id);
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"NT$ "+Math.round(n).toLocaleString("zh-TW");
let toastTimer;function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3400);}

/* ---------- 資料層：Supabase 正式後端（config.js 有設定時）／ localStorage 示範模式 ---------- */
const CONFIG=window.FORMOSA_CONFIG||{};
const BACKEND=!!(CONFIG.supabaseUrl&&CONFIG.supabaseAnonKey);
const DB={users:"tw2_users",trips:"tw2_trips",activity:"tw2_activity",session:"tw2_session",favs:"tw2_favs",guestFavs:"tw2_guest_favs"};
const load=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let cache={users:[],trips:[],activity:[],favs:{}};
const getUsers=()=>cache.users,getTrips=()=>cache.trips,getActivity=()=>cache.activity;
function persistDemo(){
  if(BACKEND)return;
  save(DB.users,cache.users);save(DB.trips,cache.trips);
  save(DB.activity,cache.activity.slice(0,60));save(DB.favs,cache.favs);
}
function seedDemo(){
  if(load(DB.users,null)){
    cache={users:load(DB.users,[]),trips:load(DB.trips,[]),activity:load(DB.activity,[]),favs:load(DB.favs,{})};
    return;
  }
  const now=Date.now(),day=864e5;
  cache.users=[
    {account:"admin",password:"admin123",name:"網站管理員",role:"admin",status:"active",region:"北部",createdAt:now-150*day,demo:true},
    {account:"mei@example.com",password:"demo1234",name:"小美（示範）",role:"user",status:"active",region:"北部",createdAt:now-140*day,demo:true},
    {account:"jun@example.com",password:"demo1234",name:"阿俊（示範）",role:"user",status:"active",region:"中部",createdAt:now-105*day,demo:true},
    {account:"ling@example.com",password:"demo1234",name:"小玲（示範）",role:"user",status:"active",region:"南部",createdAt:now-72*day,demo:true},
    {account:"kai@example.com",password:"demo1234",name:"阿凱（示範）",role:"user",status:"disabled",region:"東部",createdAt:now-45*day,demo:true},
    {account:"yu@example.com",password:"demo1234",name:"小瑜（示範）",role:"user",status:"active",region:"離島",createdAt:now-18*day,demo:true},
    {account:"hao@example.com",password:"demo1234",name:"阿豪（示範）",role:"user",status:"active",region:"北部",createdAt:now-5*day,demo:true}];
  cache.trips=[
    {id:"seed1",owner:"mei@example.com",title:"北台灣週末（示範）",days:2,plan:[["taipei101"],["jiufen","shifen"]],updatedAt:now-3*day},
    {id:"seed2",owner:"jun@example.com",title:"中部山水（示範）",days:2,plan:[["gaomei"],["sunmoon"]],updatedAt:now-9*day},
    {id:"seed3",owner:"ling@example.com",title:"南台灣美食（示範）",days:3,plan:[["anping","chihkan"],["pier2"],["kenting"]],updatedAt:now-15*day},
    {id:"seed4",owner:"yu@example.com",title:"離島跳島（示範）",days:3,plan:[["penghu"],["green"],[]],updatedAt:now-2*day}];
  cache.favs={"mei@example.com":["jiufen","taipei101"],"jun@example.com":["sunmoon","gaomei"],"ling@example.com":["anping","kenting"],"yu@example.com":["green","penghu"],"hao@example.com":["jiufen"]};
  cache.activity=[{at:now-2*day,text:"小瑜（示範）儲存了行程「離島跳島（示範）」"},{at:now-3*day,text:"小美（示範）儲存了行程「北台灣週末（示範）」"},{at:now-5*day,text:"阿豪（示範）完成註冊"}];
  persistDemo();
}
let currentUser=null;
let favs=new Set(), compare=new Set();
const favOwner=()=>currentUser?currentUser.account:"guest";
function loadFavs(){
  if(BACKEND&&!currentUser){favs=new Set(load(DB.guestFavs,[]));return;}
  favs=new Set(cache.favs[favOwner()]||[]);
}
function saveFavs(changedId,isOn){
  if(BACKEND&&!currentUser){save(DB.guestFavs,[...favs]);return;}
  cache.favs[favOwner()]=[...favs];
  if(BACKEND){if(changedId)remoteFav(changedId,isOn).catch(e=>toast("收藏同步失敗："+e.message));}
  else persistDemo();
}
function logActivity(text){
  cache.activity.unshift({at:Date.now(),text});
  cache.activity=cache.activity.slice(0,60);
  if(BACKEND){
    if(authUserId)sb("/rest/v1/activity",{method:"POST",body:JSON.stringify({user_id:authUserId,text})}).catch(()=>{});
  }else persistDemo();
}
function setSession(account){ /* 示範模式專用 */
  if(account)localStorage.setItem(DB.session,account);else localStorage.removeItem(DB.session);
  currentUser=getUsers().find(u=>u.account===account)||null;
  loadFavs();renderAuthBar();renderMyTrips();applyFilters();
}

/* ---------- Supabase REST（Auth + PostgREST，RLS 保護資料） ---------- */
let authToken=localStorage.getItem("tw2_token")||"",authUserId="";
async function sb(path,opts){
  opts=opts||{};
  const headers=Object.assign({"apikey":CONFIG.supabaseAnonKey,"Content-Type":"application/json"},
    authToken?{"Authorization":"Bearer "+authToken}:{},opts.headers||{});
  const r=await fetch(String(CONFIG.supabaseUrl).replace(/\/$/,"")+path,
    {method:opts.method||"GET",headers,body:opts.body});
  const text=await r.text();let data=null;
  try{data=text?JSON.parse(text):null}catch(e){}
  if(!r.ok)throw new Error((data&&(data.message||data.msg||data.error_description||data.error))||("HTTP "+r.status));
  return data;
}
async function loadRemote(){
  const profiles=await sb("/rest/v1/profiles?select=*&order=created_at.asc");
  cache.users=profiles.map(p=>({id:p.id,account:p.account,name:p.name,role:p.role,status:p.status,region:p.region,createdAt:Date.parse(p.created_at)}));
  const byUuid={};cache.users.forEach(u=>byUuid[u.id]=u.account);
  const trips=await sb("/rest/v1/trips?select=*&order=updated_at.desc");
  cache.trips=trips.map(t=>({id:t.id,owner:byUuid[t.owner]||(currentUser?currentUser.account:""),title:t.title,days:t.days,plan:t.plan,updatedAt:Date.parse(t.updated_at)}));
  const favRows=await sb("/rest/v1/favorites?select=*");
  cache.favs={};
  favRows.forEach(f=>{const acc=byUuid[f.user_id];if(acc){(cache.favs[acc]=cache.favs[acc]||[]).push(f.spot_id);}});
  try{
    const acts=await sb("/rest/v1/activity?select=*&order=created_at.desc&limit=60");
    cache.activity=acts.map(a=>({at:Date.parse(a.created_at),text:a.text}));
  }catch(e){cache.activity=[];}
}
async function finishBackendLogin(){
  const me=await sb("/auth/v1/user");
  authUserId=me.id;
  await loadRemote();
  currentUser=cache.users.find(u=>u.id===me.id)||null;
  if(!currentUser){ /* 註冊觸發器未建立 profile 時自我修復 */
    await sb("/rest/v1/profiles",{method:"POST",body:JSON.stringify({
      id:me.id,account:me.email,
      name:(me.user_metadata&&me.user_metadata.name)||String(me.email).split("@")[0]})});
    await loadRemote();
    currentUser=cache.users.find(u=>u.id===me.id)||null;
  }
  if(!currentUser)throw new Error("找不到用戶資料，請確認已在 Supabase 執行 supabase-schema.sql");
  if(currentUser.status!=="active"){
    await backendLogout();
    throw new Error("此帳號已被停用，請聯絡管理員");
  }
  loadFavs();renderAuthBar();renderMyTrips();applyFilters();
}
async function initBackendSession(){
  if(!authToken){loadFavs();renderAuthBar();applyFilters();return;}
  try{await finishBackendLogin();}
  catch(e){
    console.warn("後端登入狀態失效",e);
    authToken="";authUserId="";localStorage.removeItem("tw2_token");currentUser=null;
    loadFavs();renderAuthBar();applyFilters();
  }
}
async function backendAuth(mode,account,password,name){
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(account))throw new Error("正式後端模式請使用 Email 作為帳號");
  if(mode==="register"){
    const data=await sb("/auth/v1/signup",{method:"POST",
      body:JSON.stringify({email:account,password,data:{name}})});
    if(data&&data.access_token){
      authToken=data.access_token;localStorage.setItem("tw2_token",authToken);
      await finishBackendLogin();logActivity(name+" 完成註冊");
      return "registered";
    }
    return "confirm-email";
  }
  const data=await sb("/auth/v1/token?grant_type=password",{method:"POST",
    body:JSON.stringify({email:account,password})});
  authToken=data.access_token;localStorage.setItem("tw2_token",authToken);
  await finishBackendLogin();logActivity(currentUser.name+" 已登入");
  return "logged-in";
}
async function backendLogout(){
  try{if(authToken)await sb("/auth/v1/logout",{method:"POST"});}catch(e){}
  authToken="";authUserId="";localStorage.removeItem("tw2_token");currentUser=null;
  cache={users:[],trips:[],activity:[],favs:{}};
  loadFavs();renderAuthBar();renderMyTrips();applyFilters();
}
async function remoteSaveTrip(t){
  if(!BACKEND)return;
  const rows=await sb("/rest/v1/trips",{method:"POST",headers:{"Prefer":"return=representation"},
    body:JSON.stringify({owner:authUserId,title:t.title,days:t.days,plan:t.plan})});
  if(rows&&rows[0])t.id=rows[0].id;
}
async function remoteDeleteTrip(id){
  if(!BACKEND)return;
  await sb("/rest/v1/trips?id=eq."+encodeURIComponent(id),{method:"DELETE"});
}
async function remoteFav(spotId,isOn){
  if(isOn)await sb("/rest/v1/favorites",{method:"POST",
    body:JSON.stringify({user_id:authUserId,spot_id:spotId})});
  else await sb("/rest/v1/favorites?user_id=eq."+authUserId+"&spot_id=eq."+encodeURIComponent(spotId),
    {method:"DELETE"});
}
async function remotePatchUser(u){
  if(!BACKEND||!u.id)return;
  await sb("/rest/v1/profiles?id=eq."+u.id,{method:"PATCH",
    body:JSON.stringify({name:u.name,role:u.role,status:u.status,region:u.region})});
}
async function remoteDeleteUser(u){
  if(!BACKEND||!u||!u.id)return;
  await sb("/rest/v1/profiles?id=eq."+u.id,{method:"DELETE"});
}

/* ---------- 前台儀表板 ---------- */
let filtered=[...SPOTS];
const avg=(arr,f)=>arr.length?arr.reduce((a,x)=>a+f(x),0)/arr.length:0;
const countBy=(arr,f)=>{const m={};arr.forEach(x=>{const k=f(x);m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1]);};
function bars(el,entries){
  const max=Math.max(1,...entries.map(e=>e[1]));
  el.innerHTML=entries.length?entries.map(([k,v])=>`<div class="bar-row"><span>${esc(k)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(v/max*100)}%"></div></div><span class="bar-val">${v}</span></div>`).join(""):'<p class="hint">尚無資料</p>';
}
function initFilters(){
  const regions=[...new Set(SPOTS.map(s=>s.region))],cats=[...new Set(SPOTS.map(s=>s.category))];
  $("#fRegion").innerHTML='<option value="">全部地區</option>'+regions.map(r=>`<option>${r}</option>`).join("");
  $("#autoRegion").innerHTML='<option value="">不限地區</option>'+regions.map(r=>`<option>${r}</option>`).join("");
  $("#fCategory").innerHTML='<option value="">全部類別</option>'+cats.map(c=>`<option>${c}</option>`).join("");
  ["fSearch","fRegion","fCategory","fSeason","fBudget","fHours","fSort","fFav"].forEach(id=>{
    $("#"+id).addEventListener("input",applyFilters);$("#"+id).addEventListener("change",applyFilters);
  });
  $("#filterForm").addEventListener("submit",e=>e.preventDefault());
  $("#resetFilters").onclick=()=>{$("#filterForm").reset();applyFilters();};
}
function applyFilters(){
  const q=$("#fSearch").value.trim().toLowerCase(),r=$("#fRegion").value,c=$("#fCategory").value,
        se=$("#fSeason").value,b=$("#fBudget").value,h=$("#fHours").value,favOnly=$("#fFav").checked;
  filtered=SPOTS.filter(s=>
    (!q||(s.name+s.city+s.region+s.category+s.tags.join(" ")).toLowerCase().includes(q))&&
    (!r||s.region===r)&&(!c||s.category===c)&&(!se||s.seasons.includes(se))&&
    (!b||s.budget===+b)&&(!h||s.hours<=+h)&&(!favOnly||favs.has(s.id)));
  const sorts={rating:(a,b2)=>b2.rating-a.rating,costAsc:(a,b2)=>a.cost-b2.cost,costDesc:(a,b2)=>b2.cost-a.cost,
    hours:(a,b2)=>a.hours-b2.hours,popularity:(a,b2)=>b2.popularity-a.popularity,
    value:(a,b2)=>(b2.rating/b2.cost)-(a.rating/a.cost)};
  filtered.sort(sorts[$("#fSort").value]||sorts.rating);
  renderDashboard();
}
function renderDashboard(){
  const f=filtered;
  $("#kpiRow").innerHTML=[
    [f.length+" / "+SPOTS.length,"符合條件景點"],
    [avg(f,s=>s.rating).toFixed(2)+" ★","平均評分"],
    [money(avg(f,s=>s.cost)),"平均估計費用"],
    [avg(f,s=>s.hours).toFixed(1)+" 小時","平均停留時間"],
    [f.filter(s=>favs.has(s.id)).length+" 個","其中已收藏 ❤️"]
  ].map(([n,l])=>`<div class="kpi"><div class="num">${n}</div><div class="lbl">${l}</div></div>`).join("");
  bars($("#regionChart"),countBy(f,s=>s.region));
  bars($("#categoryChart"),countBy(f,s=>s.category));
  /* 地區占比甜甜圈圖 */
  const colors=["#0b5563","#f2762e","#2a9d8f","#e9c46a","#7b5ea7","#c0392b"];
  const regionCounts=countBy(f,s=>s.region),total=Math.max(1,f.length);let acc=0;
  const segs=regionCounts.map(([k,v],i)=>{const start=acc/total*360;acc+=v;const end=acc/total*360;return `${colors[i%colors.length]} ${start}deg ${end}deg`;}).join(",");
  $("#donutChart").innerHTML=f.length?`<div class="donut" style="background:conic-gradient(${segs})" role="img" aria-label="地區占比圖"></div>
    <ul class="donut-legend">${regionCounts.map(([k,v],i)=>`<li><i style="background:${colors[i%colors.length]}"></i>${esc(k)}：${v}（${Math.round(v/total*100)}%）</li>`).join("")}</ul>`
    :'<p class="hint">尚無資料</p>';
  /* 地區 × 類別熱力矩陣 */
  const regions=[...new Set(SPOTS.map(s=>s.region))],cats=[...new Set(SPOTS.map(s=>s.category))];
  $("#heatmap").innerHTML=`<table class="heatmap"><thead><tr><th>地區＼類別</th>${cats.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${
    regions.map(r=>`<tr><th>${r}</th>${cats.map(c=>{const n=f.filter(s=>s.region===r&&s.category===c).length;
      return `<td class="${n>=2?"hot":n===1?"warm":"cool"}">${n||"·"}</td>`;}).join("")}</tr>`).join("")}</tbody></table>`;
  /* 評分 vs 費用散佈圖 */
  const W=640,H=300,P=46,maxCost=Math.max(1000,...SPOTS.map(s=>s.cost));
  const x=v=>P+v/maxCost*(W-P-16),y=v=>H-P-(v-4.2)/0.8*(H-P-16);
  $("#scatter").innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="評分與費用散佈圖">
    <line x1="${P}" y1="${H-P}" x2="${W-16}" y2="${H-P}" stroke="#dce7e3"/><line x1="${P}" y1="16" x2="${P}" y2="${H-P}" stroke="#dce7e3"/>
    <text x="${W-16}" y="${H-14}" text-anchor="end" font-size="12" fill="#5b7377">估計費用 →</text>
    <text x="8" y="24" font-size="12" fill="#5b7377">評分 ↑</text>
    ${f.map(s=>`<circle cx="${x(s.cost).toFixed(1)}" cy="${y(s.rating).toFixed(1)}" r="7" fill="${favs.has(s.id)?"#f2762e":"#0b5563"}" fill-opacity="0.75"><title>${esc(s.name)}｜★${s.rating}｜${money(s.cost)}</title></circle>`).join("")}</svg>`;
  /* 排序表 */
  $("#spotTable").innerHTML=`<thead><tr><th>照片</th><th>景點</th><th>地區</th><th>類別</th><th>評分</th><th>費用</th><th>停留</th><th>人氣</th><th>擁擠度</th></tr></thead><tbody>${
    f.map(s=>`<tr><td><img class="thumb" src="${s.img}" alt="${esc(s.name)}真實照片" loading="lazy"></td><td><strong>${esc(s.name)}</strong><br><span class="meta">${esc(s.city)}</span></td><td>${s.region}</td><td>${s.category}</td><td class="rating">★ ${s.rating}</td><td>${money(s.cost)}</td><td>${s.hours} 小時</td><td>${s.popularity}</td><td>${s.crowd}</td></tr>`).join("")}</tbody>`;
  /* 景點卡片 */
  $("#cardCount").textContent=`（${f.length} 個）`;
  $("#noResult").hidden=f.length>0;
  $("#spotCards").innerHTML=f.map(s=>`<article class="card">
    <img src="${s.img}" alt="${esc(s.name)}真實照片" loading="lazy">
    <div class="body">
      <h3>${esc(s.name)} <span class="rating">★ ${s.rating}</span></h3>
      <div class="meta">${s.region} · ${esc(s.city)} · ${s.category} · 停留約 ${s.hours} 小時 · ${money(s.cost)}</div>
      <p>${esc(s.desc)}</p>
      <div class="meta">🚆 ${esc(s.transport)}｜適合季節：${s.seasons.join("、")}｜擁擠度：${s.crowd}</div>
      <div class="tags">${s.tags.map(t=>`<span class="tag">#${esc(t)}</span>`).join("")}</div>
      <div class="actions">
        <button class="btn small primary" data-add="${s.id}" type="button">＋ 加入行程</button>
        <button class="btn small ${favs.has(s.id)?"active-fav":""}" data-fav="${s.id}" type="button">${favs.has(s.id)?"❤️ 已收藏":"🤍 收藏"}</button>
        <button class="btn small ${compare.has(s.id)?"active-fav":""}" data-compare="${s.id}" type="button">⚖️ 比較</button>
      </div>
    </div></article>`).join("");
  $$("[data-add]").forEach(b=>b.onclick=()=>addSpot(b.dataset.add));
  $$("[data-fav]").forEach(b=>b.onclick=()=>{
    const id=b.dataset.fav;
    if(favs.has(id)){favs.delete(id);toast("已取消收藏「"+byId(id).name+"」");}
    else{favs.add(id);toast("已收藏「"+byId(id).name+"」❤️");}
    saveFavs(id,favs.has(id));applyFilters();
  });
  $$("[data-compare]").forEach(b=>b.onclick=()=>{
    const id=b.dataset.compare;
    if(compare.has(id))compare.delete(id);
    else if(compare.size>=3)return toast("比較最多 3 個景點，請先移除一個");
    else compare.add(id);
    renderCompare();applyFilters();
    if(compare.size)document.querySelector("#compare").scrollIntoView({behavior:"smooth"});
  });
}

/* ---------- 景點比較 ---------- */
function renderCompare(){
  const list=[...compare].map(byId).filter(Boolean);
  if(!list.length){$("#compareBody").innerHTML='<p class="hint">尚未加入比較景點。</p>';return;}
  const rows=[["地區 / 縣市",s=>s.region+" · "+s.city],["類別",s=>s.category],["評分",s=>"★ "+s.rating],
    ["估計費用",s=>money(s.cost)],["停留時間",s=>s.hours+" 小時"],["人氣指數",s=>s.popularity],
    ["擁擠度",s=>s.crowd],["適合季節",s=>s.seasons.join("、")],["交通",s=>s.transport],
    ["CP 值（評分/千元）",s=>(s.rating/(s.cost/1000)).toFixed(2)]];
  $("#compareBody").innerHTML=`<div class="table-wrap"><table><thead><tr><th>項目</th>${list.map(s=>`<th>${esc(s.name)} <button class="icon-btn" data-uncompare="${s.id}" type="button" aria-label="移除比較">✕</button></th>`).join("")}</tr></thead>
    <tbody><tr><th>照片</th>${list.map(s=>`<td><img class="thumb" style="width:120px;height:80px" src="${s.img}" alt="${esc(s.name)}真實照片"></td>`).join("")}</tr>
    ${rows.map(([label,fn])=>`<tr><th>${label}</th>${list.map(s=>`<td>${esc(fn(s))}</td>`).join("")}</tr>`).join("")}
    <tr><th>操作</th>${list.map(s=>`<td><button class="btn small primary" data-add="${s.id}" type="button">＋ 加入行程</button></td>`).join("")}</tr>
    </tbody></table></div>`;
  $$("#compareBody [data-uncompare]").forEach(b=>b.onclick=()=>{compare.delete(b.dataset.uncompare);renderCompare();applyFilters();});
  $$("#compareBody [data-add]").forEach(b=>b.onclick=()=>addSpot(b.dataset.add));
}

/* ---------- 熱門路線 ---------- */
function renderRoutes(){
  $("#routeGrid").innerHTML=ROUTES.map((r,i)=>`<article class="route-card">
    <img src="${r.img}" alt="${esc(r.name)}真實照片" loading="lazy">
    <div class="body"><h3>${esc(r.name)}</h3><p>${esc(r.desc)}</p>
    <button class="btn accent" data-route="${i}" type="button">套用此路線</button></div></article>`).join("");
  $$("[data-route]").forEach(b=>b.onclick=()=>{
    const r=ROUTES[+b.dataset.route];
    trip={title:r.name,days:r.days,plan:r.plan.map(d=>[...d])};
    $("#tripTitle").value=trip.title;$("#tripDays").value=String(trip.days);
    normalizeTrip();renderTrip();toast("已套用「"+r.name+"」");
    document.querySelector("#planner").scrollIntoView({behavior:"smooth"});
  });
}

/* ---------- 行程規劃 ---------- */
let trip={title:"我的台灣之旅",days:3,plan:[[],[],[]]};
function normalizeTrip(){
  trip.days=Math.min(7,Math.max(1,trip.days|0||1));
  while(trip.plan.length<trip.days)trip.plan.push([]);
  trip.plan=trip.plan.slice(0,trip.days).map(d=>d.filter(id=>byId(id)));
}
function addSpot(id){
  const d=Math.min(trip.days-1,Math.max(0,+$("#targetDay").value||0));
  trip.plan[d].push(id);renderTrip();
  toast("已把「"+byId(id).name+"」加入第 "+(d+1)+" 天");
}
const fmtTime=mins=>String(Math.floor(mins/60)%24).padStart(2,"0")+":"+String(mins%60).padStart(2,"0");
function renderTrip(){
  normalizeTrip();
  const sel=$("#targetDay"),prev=sel.value;
  sel.innerHTML=trip.plan.map((_,i)=>`<option value="${i}">第 ${i+1} 天</option>`).join("");
  if(prev!==""&&+prev<trip.days)sel.value=prev;
  const all=trip.plan.flat().map(byId);
  const perPerson=all.reduce((a,s)=>a+s.cost,0);
  const hours=all.reduce((a,s)=>a+s.hours,0);
  const travelers=Math.max(1,+$("#travelers").value||1);
  const cap=Math.max(0,+$("#budgetCap").value||0);
  const over=cap>0&&perPerson>cap;
  $("#tripKpis").innerHTML=[
    [all.length+" 個","行程景點數"],[hours+" 小時","總停留時間"],
    [money(perPerson),"每人估計費用"],[money(perPerson*travelers),travelers+" 人總預算"],
    [cap>0?money(cap-perPerson):"未設定","每人預算餘額"]
  ].map(([n,l],i)=>`<div class="kpi ${i===4&&over?"warn":""}"><div class="num">${n}</div><div class="lbl">${l}</div></div>`).join("");
  const warn=$("#budgetWarn");
  warn.hidden=!over;
  if(over)warn.textContent=`⚠️ 每人估計費用 ${money(perPerson)} 已超出預算上限 ${money(cap)}，超出 ${money(perPerson-cap)}。可移除景點或調高預算上限。`;
  bars($("#tripRegionChart"),countBy(all,s=>s.region));
  $("#timeline").innerHTML=trip.plan.map((ids,d)=>{
    let clock=9*60;
    const stops=ids.map((id,i)=>{const s=byId(id),start=clock;clock+=s.hours*60+30;
      return `<div class="stop"><span class="time">${fmtTime(start)}</span><img src="${s.img}" alt="${esc(s.name)}真實照片" loading="lazy">
        <div class="grow"><strong>${esc(s.name)}</strong><div class="meta">${s.region} · ${esc(s.city)} · 停留 ${s.hours} 小時 · ${money(s.cost)} · 🚆 ${esc(s.transport)}</div></div>
        <div class="ops"><button class="icon-btn" data-move="${d},${i},-1" type="button" aria-label="上移">↑</button>
        <button class="icon-btn" data-move="${d},${i},1" type="button" aria-label="下移">↓</button>
        <button class="icon-btn" data-remove="${d},${i}" type="button" aria-label="移除">✕</button></div></div>`;}).join("");
    const dayCost=ids.reduce((a,id)=>a+byId(id).cost,0);
    return `<div class="day"><h3><span>第 ${d+1} 天</span><span class="meta">${ids.length} 個景點 · 每人約 ${money(dayCost)}</span></h3>
      ${stops||'<p class="hint">這天還沒有景點，從上方卡片按「加入行程」。</p>'}</div>`;
  }).join("");
  $$("[data-move]").forEach(b=>b.onclick=()=>{const[d,i,dir]=b.dataset.move.split(",").map(Number);const j=i+dir;
    if(j<0||j>=trip.plan[d].length)return;[trip.plan[d][i],trip.plan[d][j]]=[trip.plan[d][j],trip.plan[d][i]];renderTrip();});
  $$("[data-remove]").forEach(b=>b.onclick=()=>{const[d,i]=b.dataset.remove.split(",").map(Number);
    trip.plan[d].splice(i,1);renderTrip();});
}
function encodeTrip(){
  const json=JSON.stringify({t:trip.title,d:trip.days,p:trip.plan,n:+$("#travelers").value||1,c:+$("#budgetCap").value||0});
  const bytes=new TextEncoder().encode(json);let bin="";bytes.forEach(b=>bin+=String.fromCharCode(b));
  return btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function decodeTrip(code){
  const b64=code.replace(/-/g,"+").replace(/_/g,"/");
  const bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
  const o=JSON.parse(new TextDecoder().decode(bytes));
  trip={title:String(o.t||"分享的行程"),days:+o.d||1,plan:Array.isArray(o.p)?o.p:[]};
  $("#tripTitle").value=trip.title;$("#tripDays").value=String(Math.min(7,Math.max(1,trip.days)));
  if(o.n)$("#travelers").value=o.n;if(o.c)$("#budgetCap").value=o.c;
  normalizeTrip();
}
function autoGenerate(){
  const pref=$("#autoRegion").value,cap=Math.max(0,+$("#budgetCap").value||0);
  const pool=[...SPOTS].sort((a,b)=>{
    const pa=pref&&a.region===pref?1:0,pb=pref&&b.region===pref?1:0;
    if(pa!==pb)return pb-pa;
    return (b.rating*20+b.popularity/5-b.cost/400)-(a.rating*20+a.popularity/5-a.cost/400);
  });
  trip.plan=Array.from({length:trip.days},()=>[]);
  let spent=0;const used=new Set();
  for(let d=0;d<trip.days;d++){
    let dayHours=0;
    for(const s of pool){
      if(used.has(s.id))continue;
      if(dayHours+s.hours>8)continue;
      if(cap>0&&spent+s.cost>cap)continue;
      trip.plan[d].push(s.id);used.add(s.id);dayHours+=s.hours;spent+=s.cost;
      if(dayHours>=6)break;
    }
  }
  if(!used.size)return toast("預算上限太低，無法產生行程，請調高預算");
  trip.title=(pref?pref+"":"台灣")+"智慧推薦 "+trip.days+" 日遊";
  $("#tripTitle").value=trip.title;renderTrip();
  toast("已產生智慧推薦行程 ✨ 每人約 "+money(spent));
}
function initPlanner(){
  $("#tripDays").onchange=e=>{trip.days=+e.target.value;normalizeTrip();renderTrip();};
  $("#tripTitle").oninput=e=>{trip.title=e.target.value;};
  $("#travelers").oninput=renderTrip;$("#budgetCap").oninput=renderTrip;
  $("#autoTrip").onclick=autoGenerate;
  $("#clearTrip").onclick=()=>{trip.plan=trip.plan.map(()=>[]);renderTrip();toast("行程已清空");};
  $("#shareTrip").onclick=async()=>{
    if(!trip.plan.flat().length)return toast("請先加入至少一個景點再分享");
    const url=location.origin+location.pathname+"#trip="+encodeTrip();
    history.replaceState(null,"","#trip="+encodeTrip());
    try{await navigator.clipboard.writeText(url);toast("分享連結已複製 🔗 對方開啟即可在網頁上看到行程");}
    catch{prompt("複製這個分享連結：",url);}
  };
  $("#saveTrip").onclick=async()=>{
    if(!currentUser){toast("請先登入才能儲存行程");return openAuth("login");}
    if(!trip.plan.flat().length)return toast("請先加入至少一個景點");
    const newTrip={id:"t"+Date.now(),owner:currentUser.account,title:trip.title||"未命名行程",
      days:trip.days,plan:trip.plan.map(d=>[...d]),updatedAt:Date.now()};
    getTrips().unshift(newTrip);
    try{await remoteSaveTrip(newTrip);}catch(e){toast("後端儲存失敗："+e.message);}
    persistDemo();logActivity(currentUser.name+" 儲存了行程「"+trip.title+"」");
    renderMyTrips();toast("行程已儲存 💾");
  };
}
function renderMyTrips(){
  const panel=$("#myTripsPanel");if(!currentUser){panel.hidden=true;return;}
  const mine=getTrips().filter(t=>t.owner===currentUser.account);panel.hidden=false;
  $("#myTrips").innerHTML=mine.length?mine.map(t=>`<div class="my-trip">
    <span><strong>${esc(t.title)}</strong> <span class="meta">${t.days} 天 · ${t.plan.flat().length} 個景點 · ${new Date(t.updatedAt).toLocaleDateString("zh-TW")}</span></span>
    <span><button class="btn small" data-load="${t.id}" type="button">載入</button>
    <button class="btn small danger" data-del="${t.id}" type="button">刪除</button></span></div>`).join("")
    :'<p class="hint">還沒有儲存的行程。</p>';
  $$("[data-load]").forEach(b=>b.onclick=()=>{const t=getTrips().find(x=>x.id===b.dataset.load);if(!t)return;
    trip={title:t.title,days:t.days,plan:t.plan.map(d=>[...d])};
    $("#tripTitle").value=trip.title;$("#tripDays").value=String(trip.days);normalizeTrip();renderTrip();
    toast("已載入「"+t.title+"」");});
  $$("[data-del]").forEach(b=>b.onclick=()=>{
    cache.trips=cache.trips.filter(x=>x.id!==b.dataset.del);
    remoteDeleteTrip(b.dataset.del).catch(e=>toast("後端刪除失敗："+e.message));
    persistDemo();renderMyTrips();toast("已刪除行程");});
}

/* ---------- 登入 / 註冊 / 登出 ---------- */
let authMode="login";
function openAuth(mode){authMode=mode;$("#authModal").hidden=false;syncAuthUI();}
function syncAuthUI(){
  $("#authTitle").textContent=authMode==="login"?"會員登入":"註冊新帳號";
  $("#tabLogin").classList.toggle("active",authMode==="login");
  $("#tabRegister").classList.toggle("active",authMode==="register");
  $("#nameField").hidden=authMode==="login";
  $("#authSubmit").textContent=authMode==="login"?"登入":"註冊並登入";
  $("#authError").textContent="";
}
function renderAuthBar(){
  const bar=$("#authBar");
  if(currentUser){
    bar.innerHTML=`<span>👤 ${esc(currentUser.name)}</span>
      ${currentUser.role==="admin"?'<button class="btn small accent" id="goAdmin" type="button">後台管理</button>':""}
      <button class="btn small" id="logoutBtn" type="button">登出</button>`;
    const g=$("#goAdmin");if(g)g.onclick=showAdmin;
    $("#logoutBtn").onclick=logout;
  }else{
    bar.innerHTML='<button class="btn small" id="loginBtn" type="button">登入</button><button class="btn small primary" id="registerBtn" type="button">註冊</button>';
    $("#loginBtn").onclick=()=>openAuth("login");
    $("#registerBtn").onclick=()=>openAuth("register");
  }
}
function logout(){
  if(currentUser)logActivity(currentUser.name+" 已登出");
  if(BACKEND){backendLogout().then(()=>{showHome();toast("已登出");});return;}
  setSession(null);showHome();toast("已登出");
}
function initAuth(){
  $("#closeAuth").onclick=()=>{$("#authModal").hidden=true;};
  $("#authModal").addEventListener("click",e=>{if(e.target.id==="authModal")e.target.hidden=true;});
  $("#tabLogin").onclick=()=>{authMode="login";syncAuthUI();};
  $("#tabRegister").onclick=()=>{authMode="register";syncAuthUI();};
  $("#authForm").onsubmit=async e=>{
    e.preventDefault();
    const account=$("#authAccount").value.trim(),password=$("#authPassword").value,users=getUsers();
    if(BACKEND){
      const name=$("#authName").value.trim();
      if(authMode==="register"&&!name)return $("#authError").textContent="請填寫姓名";
      if(authMode==="register"&&password.length<6)return $("#authError").textContent="密碼至少 6 個字元";
      $("#authSubmit").disabled=true;
      try{
        const r=await backendAuth(authMode,account,password,name);
        if(r==="confirm-email"){
          $("#authError").textContent="註冊成功！請到信箱點確認連結後，再回來登入。";
          return;
        }
        $("#authModal").hidden=true;
        toast(authMode==="register"?"註冊成功，歡迎 "+name+"！":"歡迎回來，"+currentUser.name+"！");
        if(currentUser&&currentUser.role==="admin")showAdmin();
      }catch(err){$("#authError").textContent=err.message;}
      finally{$("#authSubmit").disabled=false;}
      return;
    }
    if(authMode==="register"){
      const name=$("#authName").value.trim();
      if(!name)return $("#authError").textContent="請填寫姓名";
      if(password.length<6)return $("#authError").textContent="密碼至少 6 個字元";
      if(users.some(u=>u.account.toLowerCase()===account.toLowerCase()))
        return $("#authError").textContent="這個帳號已被註冊，請直接登入";
      users.push({account,password,name,role:"user",status:"active",region:"北部",createdAt:Date.now()});
      persistDemo();logActivity(name+" 完成註冊");
      $("#authModal").hidden=true;setSession(account);toast("註冊成功，歡迎 "+name+"！");
      return;
    }
    const u=users.find(x=>x.account.toLowerCase()===account.toLowerCase()&&x.password===password);
    if(!u)return $("#authError").textContent="帳號或密碼錯誤（管理員示範：admin / admin123）";
    if(u.status!=="active")return $("#authError").textContent="此帳號已被停用，請聯絡管理員";
    $("#authModal").hidden=true;setSession(u.account);
    logActivity(u.name+" 已登入");toast("歡迎回來，"+u.name+"！");
    if(u.role==="admin")showAdmin();
  };
}

/* ---------- 後台管理儀表板 ---------- */
function showAdmin(){
  if(!currentUser||currentUser.role!=="admin")return toast("需要管理員權限");
  $("#homeView").hidden=true;$("#adminView").hidden=false;renderAdmin();
  window.scrollTo({top:0,behavior:"smooth"});
}
function showHome(){$("#adminView").hidden=true;$("#homeView").hidden=false;}
function renderAdmin(){
  const users=getUsers(),trips=getTrips(),favMap=cache.favs;
  const favTotal=Object.values(favMap).reduce((a,v)=>a+(Array.isArray(v)?v.length:0),0);
  $("#adminKpis").innerHTML=[
    [users.length,"註冊用戶"],[users.filter(u=>u.status==="active").length,"啟用中用戶"],
    [trips.length,"已儲存行程"],[favTotal,"收藏總次數 ❤️"],
    [users.filter(u=>u.role==="admin").length,"管理員"]
  ].map(([n,l])=>`<div class="kpi"><div class="num">${n}</div><div class="lbl">${l}</div></div>`).join("");
  const growth=countBy(users,u=>{const d=new Date(u.createdAt);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");})
    .sort((a,b)=>a[0].localeCompare(b[0]));
  bars($("#growthChart"),growth);
  bars($("#userRegionChart"),countBy(users,u=>u.region||"未設定"));
  const favCounts={};Object.values(favMap).flat().forEach(id=>{favCounts[id]=(favCounts[id]||0)+1;});
  bars($("#favChart"),Object.entries(favCounts).map(([id,n])=>[byId(id)?byId(id).name:id,n]).sort((a,b)=>b[1]-a[1]).slice(0,8));
  const catCounts={};trips.forEach(t=>t.plan.flat().forEach(id=>{const s=byId(id);if(s)catCounts[s.category]=(catCounts[s.category]||0)+1;}));
  bars($("#tripCategoryChart"),Object.entries(catCounts).sort((a,b)=>b[1]-a[1]));
  const q=$("#aSearch").value.trim().toLowerCase(),role=$("#aRole").value,status=$("#aStatus").value;
  const rows=users.filter(u=>(!role||u.role===role)&&(!status||u.status===status)&&
    (!q||(u.name+u.account).toLowerCase().includes(q)));
  $("#userTable").innerHTML=`<thead><tr><th>姓名</th><th>帳號</th><th>偏好地區</th><th>註冊日期</th><th>行程數</th><th>角色</th><th>狀態</th><th>操作</th></tr></thead><tbody>${
    rows.map(u=>`<tr><td><strong>${esc(u.name)}</strong>${u.demo?' <span class="badge demo">示範</span>':""}</td>
      <td>${esc(u.account)}</td><td>${esc(u.region||"—")}</td>
      <td>${new Date(u.createdAt).toLocaleDateString("zh-TW")}</td>
      <td>${trips.filter(t=>t.owner===u.account).length}</td>
      <td><select data-role="${esc(u.account)}" aria-label="編輯角色"><option value="user" ${u.role==="user"?"selected":""}>一般用戶</option><option value="admin" ${u.role==="admin"?"selected":""}>管理員</option></select></td>
      <td><select data-status="${esc(u.account)}" aria-label="編輯狀態"><option value="active" ${u.status==="active"?"selected":""}>啟用</option><option value="disabled" ${u.status==="disabled"?"selected":""}>停用</option></select></td>
      <td><button class="btn small" data-view="${esc(u.account)}" type="button">看行程</button>
      ${currentUser&&u.account!==currentUser.account?`<button class="btn small danger" data-deluser="${esc(u.account)}" type="button">刪除</button>`:""}</td></tr>`).join("")}</tbody>`;
  const patch=(account,fn)=>{const u=getUsers().find(x=>x.account===account);
    if(u){fn(u);persistDemo();
      remotePatchUser(u).catch(e=>toast("後端更新失敗："+e.message));
      renderAdmin();renderAuthBar();}};
  $$("[data-role]").forEach(sel=>sel.onchange=()=>{patch(sel.dataset.role,u=>u.role=sel.value);
    logActivity("管理員調整 "+sel.dataset.role+" 角色為 "+sel.value);toast("角色已更新");});
  $$("[data-status]").forEach(sel=>sel.onchange=()=>{patch(sel.dataset.status,u=>u.status=sel.value);
    logActivity("管理員調整 "+sel.dataset.status+" 狀態為 "+sel.value);toast("狀態已更新");});
  $$("[data-view]").forEach(b=>b.onclick=()=>{
    const u=getUsers().find(x=>x.account===b.dataset.view),mine=getTrips().filter(t=>t.owner===b.dataset.view);
    $("#userTripPanel").hidden=false;
    $("#userTripTitle").textContent=(u?u.name:b.dataset.view)+" 的行程（"+mine.length+" 筆）";
    $("#userTripDetail").innerHTML=mine.length?mine.map(t=>`<div class="my-trip"><span><strong>${esc(t.title)}</strong>
      <span class="meta">${t.days} 天</span></span><span>${t.plan.map((d,i)=>"第"+(i+1)+"天："+(d.map(id=>byId(id)?byId(id).name:id).join("、")||"—")).join("｜")}</span></div>`).join("")
      :'<p class="hint">此用戶尚無儲存行程。</p>';
  });
  $$("[data-deluser]").forEach(b=>b.onclick=()=>{
    if(!confirm("確定刪除用戶 "+b.dataset.deluser+" 及其行程？"))return;
    const target=getUsers().find(u=>u.account===b.dataset.deluser);
    cache.users=cache.users.filter(u=>u.account!==b.dataset.deluser);
    cache.trips=cache.trips.filter(t=>t.owner!==b.dataset.deluser);
    delete cache.favs[b.dataset.deluser];
    persistDemo();
    remoteDeleteUser(target).catch(e=>toast("後端刪除失敗："+e.message));
    logActivity("管理員刪除用戶 "+b.dataset.deluser);renderAdmin();toast("用戶已刪除");
  });
  $("#activityList").innerHTML=getActivity().slice(0,20).map(a=>
    `<li>${new Date(a.at).toLocaleString("zh-TW")} — ${esc(a.text)}</li>`).join("")||'<li>尚無活動紀錄</li>';
}
function initAdmin(){
  ["aSearch","aRole","aStatus"].forEach(id=>{
    $("#"+id).addEventListener("input",renderAdmin);$("#"+id).addEventListener("change",renderAdmin);
  });
  $("#adminFilterForm").addEventListener("submit",e=>e.preventDefault());
  $("#backHome").onclick=showHome;$("#adminLogout").onclick=logout;
}

/* ---------- 初始化 ---------- */
initFilters();renderRoutes();initPlanner();initAuth();initAdmin();
if(BACKEND){
  $("#authHint").innerHTML="正式後端模式：請用 <strong>Email</strong> 註冊／登入，帳號、收藏與行程存於 Supabase 資料庫，所有裝置共用同一份資料。";
  $("#adminSub").textContent="正式後端模式：資料來自 Supabase 資料庫，所有訪客共用；管理員可管理全部用戶與行程。";
}
$("#clearCompare").onclick=()=>{compare.clear();renderCompare();applyFilters();};
$("#sourceList").innerHTML=SPOTS.map(s=>`<li>${esc(s.name)}：<a href="${s.source}" target="_blank" rel="noopener">${esc(s.source)}</a></li>`).join("");
if(location.hash.startsWith("#trip=")){
  try{decodeTrip(location.hash.slice(6));$("#shareBanner").hidden=false;}
  catch(e){console.warn("分享連結解析失敗",e);}
}
if(BACKEND){loadFavs();renderAuthBar();applyFilters();initBackendSession();}
else{seedDemo();setSession(localStorage.getItem(DB.session));}
renderTrip();renderCompare();
