"use strict";
/* 島嶼漫遊 Taiwan Trip Planner — GitHub Pages 靜態示範站
   用戶/行程/活動資料存於瀏覽器 localStorage，非安全多人後台。 */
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
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"NT$ "+Math.round(n).toLocaleString("zh-TW");
let toastTimer;function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3400);}

/* ---------- localStorage 資料層 ---------- */
const DB={users:"tw_users_v1",trips:"tw_trips_v1",activity:"tw_activity_v1",session:"tw_session_v1"};
const load=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
function seed(){
  if(load(DB.users,null))return;
  const now=Date.now(),day=864e5;
  const users=[
    {account:"admin",password:"admin123",name:"網站管理員",role:"admin",status:"active",region:"北部",createdAt:now-150*day,demo:true},
    {account:"mei@example.com",password:"demo1234",name:"小美（示範）",role:"user",status:"active",region:"北部",createdAt:now-140*day,demo:true},
    {account:"jun@example.com",password:"demo1234",name:"阿俊（示範）",role:"user",status:"active",region:"中部",createdAt:now-105*day,demo:true},
    {account:"ling@example.com",password:"demo1234",name:"小玲（示範）",role:"user",status:"active",region:"南部",createdAt:now-72*day,demo:true},
    {account:"kai@example.com",password:"demo1234",name:"阿凱（示範）",role:"user",status:"disabled",region:"東部",createdAt:now-45*day,demo:true},
    {account:"yu@example.com",password:"demo1234",name:"小瑜（示範）",role:"user",status:"active",region:"離島",createdAt:now-18*day,demo:true},
    {account:"hao@example.com",password:"demo1234",name:"阿豪（示範）",role:"user",status:"active",region:"北部",createdAt:now-5*day,demo:true}];
  const trips=[
    {id:"seed1",owner:"mei@example.com",title:"北台灣週末（示範）",days:2,plan:[["taipei101"],["jiufen","shifen"]],updatedAt:now-3*day},
    {id:"seed2",owner:"jun@example.com",title:"中部山水（示範）",days:2,plan:[["gaomei"],["sunmoon"]],updatedAt:now-9*day},
    {id:"seed3",owner:"ling@example.com",title:"南台灣美食（示範）",days:3,plan:[["anping","chihkan"],["pier2"],["kenting"]],updatedAt:now-15*day},
    {id:"seed4",owner:"yu@example.com",title:"離島跳島（示範）",days:3,plan:[["penghu"],["green"],[]],updatedAt:now-2*day}];
  save(DB.users,users);save(DB.trips,trips);
  save(DB.activity,[{at:now-2*day,text:"小瑜（示範）儲存了行程「離島跳島（示範）」"},{at:now-3*day,text:"小美（示範）儲存了行程「北台灣週末（示範）」"},{at:now-5*day,text:"阿豪（示範）完成註冊"}]);
}
const getUsers=()=>load(DB.users,[]),getTrips=()=>load(DB.trips,[]),getActivity=()=>load(DB.activity,[]);
function logActivity(text){const a=getActivity();a.unshift({at:Date.now(),text});save(DB.activity,a.slice(0,60));}
let currentUser=null;
function setSession(account){if(account)localStorage.setItem(DB.session,account);else localStorage.removeItem(DB.session);
  currentUser=getUsers().find(u=>u.account===account)||null;renderAuthBar();renderMyTrips();}

/* ---------- 前台儀表板 ---------- */
let filtered=[...SPOTS];
function initFilters(){
  [...new Set(SPOTS.map(s=>s.region))].forEach(r=>$("#fRegion").insertAdjacentHTML("beforeend",`<option>${r}</option>`));
  [...new Set(SPOTS.map(s=>s.category))].forEach(c=>$("#fCategory").insertAdjacentHTML("beforeend",`<option>${c}</option>`));
  ["fSearch","fRegion","fCategory","fSeason","fBudget","fHours","fSort"].forEach(id=>$("#"+id).addEventListener("input",applyFilters));
  $("#resetFilters").onclick=()=>{$("#filterForm").reset();applyFilters();};
}
function applyFilters(){
  const q=$("#fSearch").value.trim().toLowerCase(),r=$("#fRegion").value,c=$("#fCategory").value,
        se=$("#fSeason").value,b=$("#fBudget").value,h=$("#fHours").value,sort=$("#fSort").value;
  filtered=SPOTS.filter(s=>(!r||s.region===r)&&(!c||s.category===c)&&(!se||s.seasons.includes(se)||s.seasons.includes("四季"))&&
    (!b||s.budget===+b)&&(!h||s.hours<=+h)&&
    (!q||(s.name+s.city+s.region+s.category+s.tags.join("")).toLowerCase().includes(q)));
  const sorts={rating:(a,b)=>b.rating-a.rating,costAsc:(a,b)=>a.cost-b.cost,costDesc:(a,b)=>b.cost-a.cost,hours:(a,b)=>a.hours-b.hours,popularity:(a,b)=>b.popularity-a.popularity};
  filtered.sort(sorts[sort]);renderDashboard();
}
const avg=(arr,f)=>arr.length?arr.reduce((a,x)=>a+f(x),0)/arr.length:0;
function bars(el,entries){
  const max=Math.max(1,...entries.map(e=>e[1]));
  el.innerHTML=entries.length?entries.map(([k,v])=>`<div class="bar-row"><span>${esc(k)}</span><div class="bar-track"><div class="bar-fill" style="width:${v/max*100}%"></div></div><b>${v}</b></div>`).join(""):'<p class="hint">無資料</p>';
}
const countBy=(arr,f)=>{const m={};arr.forEach(x=>{const k=f(x);m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1]);};
function renderDashboard(){
  const f=filtered;
  $("#kpiRow").innerHTML=[
    [f.length+" 個","符合條件景點"],[avg(f,s=>s.rating).toFixed(2)+" ★","平均評分"],
    [money(avg(f,s=>s.cost)),"平均估計費用/景點"],[avg(f,s=>s.hours).toFixed(1)+" 小時","平均建議停留"],
    [new Set(f.map(s=>s.region)).size+" / 5","涵蓋地區"]].map(([v,l])=>`<div class="kpi"><b>${v}</b><span>${l}</span></div>`).join("");
  bars($("#regionChart"),countBy(f,s=>s.region));
  bars($("#categoryChart"),countBy(f,s=>s.category));
  const regions=[...new Set(SPOTS.map(s=>s.region))],cats=[...new Set(SPOTS.map(s=>s.category))];
  $("#heatmap").innerHTML=`<table class="heat"><thead><tr><th>地區＼類別</th>${cats.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${
    regions.map(r=>`<tr><th>${r}</th>${cats.map(c=>{const n=f.filter(s=>s.region===r&&s.category===c).length;
      return `<td style="background:rgba(20,184,166,${n?0.25+n*0.3:0.04})">${n||"·"}</td>`}).join("")}</tr>`).join("")}</tbody></table>`;
  const W=640,H=300,P=46,maxCost=Math.max(1000,...SPOTS.map(s=>s.cost));
  const x=v=>P+v/maxCost*(W-P-16),y=v=>H-P-(v-4.2)/(5-4.2)*(H-P-16);
  $("#scatter").innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="評分與費用散佈圖">
    <line x1="${P}" y1="${H-P}" x2="${W-10}" y2="${H-P}" stroke="#9db8b2"/><line x1="${P}" y1="10" x2="${P}" y2="${H-P}" stroke="#9db8b2"/>
    <text x="${W-120}" y="${H-12}" font-size="13">估計費用 →</text><text x="6" y="22" font-size="13">評分 ↑</text>
    ${[4.4,4.6,4.8].map(v=>`<text x="8" y="${y(v)+4}" font-size="12">${v}</text><line x1="${P}" y1="${y(v)}" x2="${W-10}" y2="${y(v)}" stroke="#e3efec"/>`).join("")}
    ${f.map(s=>`<circle cx="${x(s.cost)}" cy="${y(s.rating)}" r="8" fill="#f97316" fill-opacity=".75" stroke="#fff"><title>${esc(s.name)}｜${s.rating}★｜${money(s.cost)}</title></circle>`).join("")}</svg>`;
  $("#spotTable").innerHTML=`<thead><tr><th>景點</th><th>地區</th><th>縣市</th><th>類別</th><th>評分</th><th>停留</th><th>估計費用</th><th>季節</th><th>人氣</th><th>擁擠度</th></tr></thead>
    <tbody>${f.map(s=>`<tr><td><b>${esc(s.name)}</b></td><td>${s.region}</td><td>${s.city}</td><td>${s.category}</td><td>★ ${s.rating}</td><td>${s.hours} 小時</td><td>${money(s.cost)}</td><td>${s.seasons.join("、")}</td><td>${s.popularity}</td><td>${s.crowd}</td></tr>`).join("")}</tbody>`;
  $("#cardCount").textContent=`（${f.length} 個）`;$("#noResult").hidden=f.length>0;
  $("#spotCards").innerHTML=f.map(s=>`<article class="card">
    <img src="${s.img}" alt="${esc(s.name)}真實照片" loading="lazy" referrerpolicy="no-referrer">
    <div class="card-body"><h3>${esc(s.name)}</h3>
    <div class="meta">${s.region} · ${s.city} · ${s.category} · ★ ${s.rating} · 人氣 ${s.popularity} · 擁擠度 ${s.crowd}</div>
    <p>${esc(s.desc)}</p>
    <div class="meta">⏱ 建議 ${s.hours} 小時｜🗓 ${s.seasons.join("、")}｜🚆 ${esc(s.transport)}</div>
    <div class="tags">${s.tags.map(t=>`<span class="tag">#${esc(t)}</span>`).join("")}</div>
    <div class="row"><span class="price">${money(s.cost)}</span><button class="btn primary small" data-add="${s.id}">＋ 加入行程</button></div>
    </div></article>`).join("");
  $$("[data-add]").forEach(b=>b.onclick=()=>addSpot(b.dataset.add));
}

/* ---------- 行程規劃器 ---------- */
let trip={title:"我的台灣之旅",days:3,plan:[["taipei101"],["jiufen"],[]]};
function normalizeTrip(){trip.days=Math.min(5,Math.max(1,trip.days|0||1));
  trip.plan=Array.from({length:trip.days},(_,i)=>(trip.plan[i]||[]).filter(id=>byId(id)));
  $("#tripTitle").value=trip.title;$("#tripDays").value=String(trip.days);
  $("#targetDay").innerHTML=trip.plan.map((_,i)=>`<option value="${i}">第 ${i+1} 天</option>`).join("");}
function addSpot(id){const d=+$("#targetDay").value||0;trip.plan[d].push(id);renderTrip();
  toast(`已把「${byId(id).name}」加入第 ${d+1} 天`);$("#planner").scrollIntoView({behavior:"smooth"});}
function fmtTime(mins){return String(Math.floor(mins/60)%24).padStart(2,"0")+":"+String(mins%60).padStart(2,"0");}
function renderTrip(){
  normalizeTrip();
  const all=trip.plan.flat().map(byId);
  $("#tripKpis").innerHTML=[[trip.days+" 天","行程天數"],[all.length+" 個","景點總數"],
    [money(all.reduce((a,s)=>a+s.cost,0)),"估計總費用（不含住宿交通）"],
    [all.reduce((a,s)=>a+s.hours,0)+" 小時","景點總停留"],
    [all.length?(all.reduce((a,s)=>a+s.rating,0)/all.length).toFixed(2)+" ★":"—","平均評分"]]
    .map(([v,l])=>`<div class="kpi"><b>${v}</b><span>${l}</span></div>`).join("");
  bars($("#tripRegionChart"),countBy(all,s=>s.region));
  $("#timeline").innerHTML=trip.plan.map((ids,d)=>{
    let clock=9*60;const stops=ids.map((id,i)=>{const s=byId(id),start=clock;clock+=s.hours*60+30;
      return `<div class="stop"><img src="${s.img}" alt="${esc(s.name)}" referrerpolicy="no-referrer">
      <div class="info"><b>${fmtTime(start)} ${esc(s.name)}</b><br><small>${s.city} · ${s.hours} 小時 · ${money(s.cost)} · ${esc(s.transport)}</small></div>
      <div class="ops"><button data-move="${d},${i},-1" aria-label="上移">↑</button><button data-move="${d},${i},1" aria-label="下移">↓</button><button data-del="${d},${i}" aria-label="移除">✕</button></div></div>`;}).join("");
    return `<div class="day"><h3>第 ${d+1} 天</h3>${stops||'<p class="hint">尚未加入景點，從上方卡片點「加入行程」。</p>'}</div>`;}).join("");
  $$("[data-del]").forEach(b=>b.onclick=()=>{const[d,i]=b.dataset.del.split(",").map(Number);trip.plan[d].splice(i,1);renderTrip();});
  $$("[data-move]").forEach(b=>b.onclick=()=>{const[d,i,dir]=b.dataset.move.split(",").map(Number);const j=i+dir;
    if(j<0||j>=trip.plan[d].length)return;[trip.plan[d][i],trip.plan[d][j]]=[trip.plan[d][j],trip.plan[d][i]];renderTrip();});
}
function encodeTrip(){const json=JSON.stringify({t:trip.title,d:trip.days,p:trip.plan});
  return btoa(String.fromCharCode(...new TextEncoder().encode(json))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");}
function decodeTrip(code){const b64=code.replace(/-/g,"+").replace(/_/g,"/");
  const bytes=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));const o=JSON.parse(new TextDecoder().decode(bytes));
  return{title:String(o.t||"分享的行程").slice(0,60),days:o.d,plan:o.p};}
function initPlanner(){
  $("#tripDays").onchange=e=>{trip.days=+e.target.value;renderTrip();};
  $("#tripTitle").oninput=e=>trip.title=e.target.value;
  $("#clearTrip").onclick=()=>{trip.plan=trip.plan.map(()=>[]);renderTrip();toast("行程已清空");};
  $("#shareTrip").onclick=async()=>{
    if(!trip.plan.flat().length)return toast("請先加入至少一個景點再分享");
    const url=location.origin+location.pathname+"#trip="+encodeTrip();
    history.replaceState(null,"","#trip="+encodeTrip());
    try{await navigator.clipboard.writeText(url);toast("分享連結已複製，開啟即可在網頁看到行程");}
    catch{prompt("複製這個分享連結：",url);}
    if(currentUser)logActivity(`${currentUser.name} 產生了行程分享連結「${trip.title}」`);};
  $("#saveTrip").onclick=()=>{
    if(!currentUser){openAuth("login");return toast("請先登入，才能儲存行程到你的帳號");}
    if(!trip.plan.flat().length)return toast("請先加入至少一個景點");
    const trips=getTrips();
    trips.unshift({id:"t"+Date.now(),owner:currentUser.account,title:trip.title||"未命名行程",days:trip.days,plan:JSON.parse(JSON.stringify(trip.plan)),updatedAt:Date.now()});
    save(DB.trips,trips);logActivity(`${currentUser.name} 儲存了行程「${trip.title}」`);
    renderMyTrips();toast("行程已儲存到你的帳號");};
  $("#routeGrid").innerHTML=ROUTES.map((r,i)=>`<article class="route"><img src="${r.img}" alt="${esc(r.name)}" referrerpolicy="no-referrer">
    <div><h3>${esc(r.name)}</h3><p>${esc(r.desc)}</p><button class="btn accent small" data-route="${i}">一鍵套用行程</button></div></article>`).join("");
  $$("[data-route]").forEach(b=>b.onclick=()=>{const r=ROUTES[+b.dataset.route];
    trip={title:r.name,days:r.days,plan:JSON.parse(JSON.stringify(r.plan))};renderTrip();
    toast(`已套用「${r.name}」`);$("#planner").scrollIntoView({behavior:"smooth"});});
  if(location.hash.startsWith("#trip=")){
    try{trip=decodeTrip(location.hash.slice(6));$("#shareBanner").hidden=false;}catch{toast("分享連結格式無法解析");}
  }
  renderTrip();
}
function renderMyTrips(){
  const panel=$("#myTripsPanel");if(!currentUser){panel.hidden=true;return;}
  const mine=getTrips().filter(t=>t.owner===currentUser.account);panel.hidden=false;
  $("#myTrips").innerHTML=mine.length?mine.map(t=>`<p><b>${esc(t.title)}</b>（${t.days} 天 · ${t.plan.flat().length} 個景點 · ${new Date(t.updatedAt).toLocaleDateString("zh-TW")}）
    <button class="btn small" data-load="${t.id}">載入</button> <button class="btn small danger" data-deltrip="${t.id}">刪除</button></p>`).join("")
    :'<p class="hint">尚無儲存的行程，規劃後按「儲存行程」。</p>';
  $$("[data-load]").forEach(b=>b.onclick=()=>{const t=getTrips().find(x=>x.id===b.dataset.load);
    trip={title:t.title,days:t.days,plan:JSON.parse(JSON.stringify(t.plan))};renderTrip();toast("已載入行程");});
  $$("[data-deltrip]").forEach(b=>b.onclick=()=>{save(DB.trips,getTrips().filter(x=>x.id!==b.dataset.deltrip));renderMyTrips();toast("已刪除行程");});
}

/* ---------- 登入 / 註冊 / 登出 ---------- */
let authMode="login";
function openAuth(mode){authMode=mode;$("#authModal").hidden=false;syncAuthUI();}
function syncAuthUI(){
  $("#tabLogin").classList.toggle("active",authMode==="login");
  $("#tabRegister").classList.toggle("active",authMode==="register");
  $("#nameField").hidden=authMode==="login";
  $("#authTitle").textContent=authMode==="login"?"會員登入":"註冊新帳號";
  $("#authSubmit").textContent=authMode==="login"?"登入":"註冊並登入";$("#authError").textContent="";}
function renderAuthBar(){
  $("#authBar").innerHTML=currentUser
    ?`<span class="who">👤 ${esc(currentUser.name)}</span>
      ${currentUser.role==="admin"?'<button class="btn small accent" id="goAdmin">後台管理</button>':""}
      <button class="btn small" id="logoutBtn">登出</button>`
    :`<button class="btn small" id="loginBtn">登入</button><button class="btn small primary" id="registerBtn">註冊</button>`;
  const on=(id,fn)=>{const el=$(id);if(el)el.onclick=fn;};
  on("#loginBtn",()=>openAuth("login"));on("#registerBtn",()=>openAuth("register"));
  on("#goAdmin",showAdmin);on("#logoutBtn",logout);
}
function logout(){if(currentUser)logActivity(`${currentUser.name} 已登出`);setSession(null);showHome();toast("已登出");}
function initAuth(){
  $("#tabLogin").onclick=()=>{authMode="login";syncAuthUI();};
  $("#tabRegister").onclick=()=>{authMode="register";syncAuthUI();};
  $("#closeAuth").onclick=()=>$("#authModal").hidden=true;
  $("#authModal").addEventListener("click",e=>{if(e.target.id==="authModal")e.target.hidden=true;});
  $("#authForm").onsubmit=e=>{e.preventDefault();
    const account=$("#authAccount").value.trim(),password=$("#authPassword").value,users=getUsers();
    if(authMode==="register"){
      const name=$("#authName").value.trim();
      if(!name)return $("#authError").textContent="請填寫姓名";
      if(users.some(u=>u.account.toLowerCase()===account.toLowerCase()))return $("#authError").textContent="此帳號已存在，請改用登入";
      if(password.length<6)return $("#authError").textContent="密碼至少 6 個字元";
      users.push({account,password,name,role:"user",status:"active",region:"北部",createdAt:Date.now()});
      save(DB.users,users);logActivity(`${name} 完成註冊`);setSession(account);
      $("#authModal").hidden=true;toast(`歡迎加入，${name}！`);return;}
    const u=users.find(x=>x.account.toLowerCase()===account.toLowerCase()&&x.password===password);
    if(!u)return $("#authError").textContent="帳號或密碼錯誤（管理員示範：admin / admin123）";
    if(u.status==="disabled")return $("#authError").textContent="此帳號已被停用，請聯絡管理員";
    logActivity(`${u.name} 已登入`);setSession(u.account);$("#authModal").hidden=true;
    toast(`歡迎回來，${u.name}！`);if(u.role==="admin")showAdmin();};
}

/* ---------- 後台管理儀表板 ---------- */
function showAdmin(){
  if(!currentUser||currentUser.role!=="admin")return toast("需要管理員權限");
  $("#homeView").hidden=true;$("#adminView").hidden=false;renderAdmin();window.scrollTo({top:0,behavior:"smooth"});}
function showHome(){$("#adminView").hidden=true;$("#homeView").hidden=false;}
function renderAdmin(){
  const users=getUsers(),trips=getTrips();
  $("#adminKpis").innerHTML=[[users.length,"註冊用戶"],[users.filter(u=>u.status==="active").length,"啟用中用戶"],
    [trips.length,"已儲存行程"],[trips.length?(trips.reduce((a,t)=>a+t.plan.flat().length,0)/trips.length).toFixed(1):0,"平均每行程景點數"],
    [users.filter(u=>u.role==="admin").length,"管理員"]]
    .map(([v,l])=>`<div class="kpi"><b>${v}</b><span>${l}</span></div>`).join("");
  bars($("#growthChart"),countBy(users,u=>new Date(u.createdAt).toISOString().slice(0,7)).sort());
  bars($("#userRegionChart"),countBy(users,u=>u.region||"未設定"));
  bars($("#tripCategoryChart"),countBy(trips.flatMap(t=>t.plan.flat().map(byId).filter(Boolean)),s=>s.category));
  const q=$("#aSearch").value.trim().toLowerCase(),role=$("#aRole").value,status=$("#aStatus").value;
  const rows=users.filter(u=>(!role||u.role===role)&&(!status||u.status===status)&&
    (!q||(u.name+u.account).toLowerCase().includes(q)));
  $("#userTable").innerHTML=`<thead><tr><th>姓名</th><th>帳號</th><th>偏好地區</th><th>註冊日期</th><th>行程數</th><th>角色</th><th>狀態</th><th>操作</th></tr></thead>
  <tbody>${rows.map(u=>`<tr><td><b>${esc(u.name)}</b>${u.demo?' <span class="tag">示範</span>':""}</td><td>${esc(u.account)}</td><td>${esc(u.region||"—")}</td>
    <td>${new Date(u.createdAt).toLocaleDateString("zh-TW")}</td><td>${trips.filter(t=>t.owner===u.account).length}</td>
    <td><select data-role="${esc(u.account)}" aria-label="編輯角色"><option value="user" ${u.role==="user"?"selected":""}>一般用戶</option><option value="admin" ${u.role==="admin"?"selected":""}>管理員</option></select></td>
    <td><select data-status="${esc(u.account)}" aria-label="編輯狀態"><option value="active" ${u.status==="active"?"selected":""}>啟用</option><option value="disabled" ${u.status==="disabled"?"selected":""}>停用</option></select></td>
    <td><button class="btn small" data-view="${esc(u.account)}">查看行程</button>
    <button class="btn small danger" data-deluser="${esc(u.account)}" ${currentUser&&u.account===currentUser.account?"disabled":""}>刪除</button></td></tr>`).join("")}</tbody>`;
  const patch=(account,fn)=>{const us=getUsers(),u=us.find(x=>x.account===account);if(u){fn(u);save(DB.users,us);renderAdmin();renderAuthBar();}};
  $$("[data-role]").forEach(s=>s.onchange=()=>{patch(s.dataset.role,u=>u.role=s.value);logActivity(`管理員變更 ${s.dataset.role} 角色為 ${s.value}`);toast("角色已更新");});
  $$("[data-status]").forEach(s=>s.onchange=()=>{patch(s.dataset.status,u=>u.status=s.value);logActivity(`管理員變更 ${s.dataset.status} 狀態為 ${s.value}`);toast("狀態已更新");});
  $$("[data-deluser]").forEach(b=>b.onclick=()=>{if(!confirm(`確定刪除用戶 ${b.dataset.deluser} 及其行程？`))return;
    save(DB.users,getUsers().filter(u=>u.account!==b.dataset.deluser));
    save(DB.trips,getTrips().filter(t=>t.owner!==b.dataset.deluser));
    logActivity(`管理員刪除用戶 ${b.dataset.deluser}`);renderAdmin();toast("用戶已刪除");});
  $$("[data-view]").forEach(b=>b.onclick=()=>{
    const u=getUsers().find(x=>x.account===b.dataset.view),mine=getTrips().filter(t=>t.owner===b.dataset.view);
    $("#userTripPanel").hidden=false;$("#userTripTitle").textContent=`${u.name} 的行程（${mine.length}）`;
    $("#userTripDetail").innerHTML=mine.length?mine.map(t=>`<p><b>${esc(t.title)}</b>（${t.days} 天）：${
      t.plan.map((ids,i)=>`第${i+1}天 ${ids.map(id=>byId(id)?.name||id).join("、")||"—"}`).join("｜")}</p>`).join("")
      :'<p class="hint">此用戶尚無儲存行程。</p>';
    $("#userTripPanel").scrollIntoView({behavior:"smooth"});});
  $("#activityList").innerHTML=getActivity().slice(0,20).map(a=>
    `<li><small>${new Date(a.at).toLocaleString("zh-TW")}</small>　${esc(a.text)}</li>`).join("")||'<li class="hint">尚無活動紀錄</li>';
}
function initAdmin(){
  ["aSearch","aRole","aStatus"].forEach(id=>$("#"+id).addEventListener("input",renderAdmin));
  $("#backHome").onclick=showHome;$("#adminLogout").onclick=logout;
}

/* ---------- 啟動 ---------- */
seed();initFilters();applyFilters();initPlanner();initAuth();initAdmin();
setSession(localStorage.getItem(DB.session));
$("#sourceList").innerHTML=SPOTS.map(s=>`<li>${esc(s.name)}：<a href="${s.source}" target="_blank" rel="noopener">${s.source}</a></li>`).join("")
  +`<li>首頁主圖（台北101）：<a href="https://morskyluxus.cz/plavby" target="_blank" rel="noopener">https://morskyluxus.cz/plavby</a></li>`;
