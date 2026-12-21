const DB_NAME="berfista-db", STORE="records";
let db, tab="home";
const $=s=>document.querySelector(s);
const today=()=>new Date().toLocaleDateString("sv-SE");
const dateTR=d=>new Date(d+"T12:00:00").toLocaleDateString("tr-TR",{day:"numeric",month:"long",year:"numeric"});
function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE);r.onsuccess=()=>{db=r.result;resolve()};r.onerror=()=>reject(r.error)})}
function get(k){return new Promise(res=>{const r=db.transaction(STORE).objectStore(STORE).get(k);r.onsuccess=()=>res(r.result)})}
function set(k,v){return new Promise((res,rej)=>{const t=db.transaction(STORE,"readwrite");t.objectStore(STORE).put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})}
function all(){return new Promise(res=>{const r=db.transaction(STORE).objectStore(STORE).getAllKeys();r.onsuccess=async()=>res(await Promise.all(r.result.map(async k=>[k,await get(k)])))})}
function toast(s){const t=$("#toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1900)}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function photoHTML(src,emoji="🌷"){return `<div class="photo">${src?`<img src="${src}" alt="Profil fotoğrafı">`:emoji}</div>`}
function tile(icon,title,sub,action){return `<button class="tile" data-action="${action}"><span class="emoji">${icon}</span><strong>${title}</strong><small>${sub}</small></button>`}
async function render(){
 const view=$("#view");
 if(tab==="home"){
  const p=await get("profile")||{}, water=await get("water")||{count:0,goal:8}, mood=await get("mood")||{};
  view.innerHTML=`<section class="hero"><div class="date-line">${dateTR(today())}</div><h2>Merhaba ${esc(p.name||"Berfin")} ♡</h2><p>Bugün kendin için güzel bir şey yap.</p></section>
  <div class="section-head"><h3>Bugünün küçük hedefleri</h3><span class="pill">my day</span></div>
  <div class="grid">${tile("💧","Su takibim",`${water.count}/${water.goal} bardak`,"water")}${tile("🌸","Ruh halim",mood[today()]||"Bugün nasıl hissediyorsun?","mood")}${tile("💗","Mert'e puanım","Bugünü değerlendir","love")}${tile("🌙","Uyku takibim","Uyku saatlerini kaydet","sleep")}</div>
  <div class="section-head"><h3>Benim dünyam</h3><span class="pill">explore</span></div>
  <div class="grid">${tile("🎬","Film & diziler","İzleme listem","watch")}${tile("📚","Kitaplarım","Okuma takibi","books")}${tile("✍️","Günlüğüm","Düşüncelerini yaz","notes")}${tile("🗓️","Takvimim","Özel günler","calendar")}${tile("🧴","Bakım rutinim","Cilt & makyaj","care")}${tile("👗","Kombinlerim","Kıyafet arşivi","outfits")}</div>`;
 }else if(tab==="profile"){const p=await get("profile")||{},m=await get("mert")||{};
  view.innerHTML=`<h2>Benim profillerim ♡</h2><p class="muted">Bu küçük dünya sizin için.</p><section class="panel">
  <div class="profile-row">${photoHTML(p.photo)}<div><b>${esc(p.name||"Berfin")}</b><div class="muted">Benim profilim</div></div><button class="secondary" data-action="editProfile">Düzenle</button></div>
  <div class="profile-row">${photoHTML(m.photo,"💗")}<div><b>${esc(m.name||"Mert")}</b><div class="muted">Sevgilim</div></div><button class="secondary" data-action="editMert">Düzenle</button></div></section>
  <div class="section-head"><h3>Berfista ayarları</h3></div><section class="panel"><button class="item-title" data-action="export">Verilerimi yedekle ↓</button><p class="muted">Kayıtlar bu tarayıcıda, bu iPhone'da saklanır.</p></section>`;
 }else if(tab==="lists"){view.innerHTML=`<h2>Listelerim ♡</h2><div class="grid">${tile("🎬","Film & diziler","İzleme listesi","watch")}${tile("📚","Kitaplarım","Okuma listesi","books")}${tile("👗","Kombinlerim","Fotoğraflı arşiv","outfits")}${tile("🛍️","İstek listem","Favori ve istekler","wishlist")}${tile("🧴","Bakım rutinim","Cilt ve makyaj","care")}${tile("🌱","Alışkanlıklarım","Günlük rutinler","habits")}</div>`;
 }else if(tab==="notes"){await renderCollection("notes","Notlarım ♡","Not ekle","✍️")}
 else if(tab==="calendar"){await renderCalendar()}
}
async function renderCollection(key,title,button,emoji){
 const arr=await get(key)||[];
 const content=arr.length?arr.map((x,i)=>key==="outfits"?`<article class="outfit-card">
   ${x.photo?`<img class="outfit-photo" src="${x.photo}" alt="${esc(x.title)} kombini">`:`<div class="outfit-placeholder">👗🌷</div>`}
   <div class="outfit-info"><div class="item-title">${esc(x.title)}</div><div class="item-sub">📅 ${esc(x.date||"")}</div>${x.body?`<p>${esc(x.body)}</p>`:""}</div>
   <button class="danger" data-delete="${key}" data-index="${i}">Sil</button></article>`:`<div class="item"><div><div class="item-title">${esc(x.title)}</div><div class="item-sub">${esc(x.body||x.status||x.date||"")}</div></div><button class="danger" data-delete="${key}" data-index="${i}">Sil</button></div>`).join(""):`<div class="empty">${emoji} Henüz kayıt yok. İlk kaydını ekle!</div>`;
 $("#view").innerHTML=`<div class="section-head"><h2>${title}</h2><button class="primary" data-action="add" data-key="${key}">+ ${button}</button></div><section class="panel collection-panel">${content}</section>`;
}
async function renderCalendar(){const ratings=await get("ratings")||{};const d=new Date();const y=d.getFullYear(),m=d.getMonth();const first=new Date(y,m,1).getDay();const days=new Date(y,m+1,0).getDate();let cells=["P","S","Ç","P","C","C","P"].map(x=>`<span class="dow">${x}</span>`).join("");const offset=(first+6)%7;for(let i=0;i<offset;i++)cells+="<span></span>";for(let n=1;n<=days;n++){const key=`${y}-${String(m+1).padStart(2,"0")}-${String(n).padStart(2,"0")}`;cells+=`<button class="${ratings[key]?"marked":""}" data-day="${key}">${n}${ratings[key]?`<br>♥`:``}</button>`}$("#view").innerHTML=`<h2>Takvimim ♡</h2><p class="muted">${d.toLocaleDateString("tr-TR",{month:"long",year:"numeric"})}</p><section class="panel"><div class="calendar-grid">${cells}</div></section><div class="section-head"><h3>Sevgilimi Seviyorum</h3></div><section class="panel"><p class="muted">Takvimde puan verdiğin günlere dokunabilirsin.</p><button class="primary full" data-action="love">Bugünü puanla ♡</button></section>`}
function openModal(html,onSubmit){
 const modal=$("#modal"), form=$("#modalForm");
 $("#modalContent").innerHTML=html; modal.showModal();
 form.onsubmit=async e=>{e.preventDefault();await onSubmit(new FormData(form));modal.close();await render()};
}
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").close()});
$(".modal-close").addEventListener("click",e=>{e.preventDefault();e.stopPropagation();$("#modal").close()});
function resizeImage(file,maxSide=1000,quality=.78){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(reader.error);reader.onload=()=>{const img=new Image();img.onerror=()=>reject(new Error("Fotoğraf açılamadı"));img.onload=()=>{const scale=Math.min(1,maxSide/Math.max(img.width,img.height));const canvas=document.createElement("canvas");canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL("image/jpeg",quality))};img.src=reader.result};reader.readAsDataURL(file)})}
async function action(a,el){
 if(a==="editProfile"||a==="editMert"){const key=a==="editProfile"?"profile":"mert",v=await get(key)||{},title=key==="profile"?"Berfin'in profili":"Mert'in profili";
 openModal(`<h2>${title}</h2><label>İsim</label><input name="name" value="${esc(v.name|| (key==="mert"?"Mert":"Berfin"))}" required><label>Doğum tarihi</label><input type="date" name="birthday" value="${v.birthday||""}"><label>Profil fotoğrafı</label><input type="file" name="photo" accept="image/*"><p class="muted">Fotoğraf cihazında saklanır.</p><button class="primary full">Kaydet</button>`,async f=>{let photo=v.photo||"";const file=f.get("photo");if(file&&file.size){photo=await new Promise(r=>{const rd=new FileReader();rd.onload=()=>r(rd.result);rd.readAsDataURL(file)})}await set(key,{name:f.get("name"),birthday:f.get("birthday"),photo})});}
 if(a==="water"){const v=await get("water")||{count:0,goal:8};openModal(`<h2>Su takibim 💧</h2><p class="muted">Bugün içtiğin suyu kaydet.</p><label>İçilen bardak</label><input name="count" type="number" min="0" value="${v.count}"><label>Günlük hedef</label><input name="goal" type="number" min="1" value="${v.goal}"><button class="primary full">Kaydet</button>`,async f=>set("water",{count:+f.get("count"),goal:+f.get("goal")}));}
 if(a==="mood"){const v=await get("mood")||{};openModal(`<h2>Bugün nasıl hissediyorsun? 🌸</h2><select name="mood">${["Harika 😍","Mutlu 😊","Sakin 🌿","Yorgun 😴","Üzgün 🥺","Stresli 🫧"].map(x=>`<option ${v[today()]===x?"selected":""}>${x}</option>`)}</select><button class="primary full">Kaydet</button>`,async f=>{v[today()]=f.get("mood");await set("mood",v)});}
 if(a==="love"){const r=await get("ratings")||{},v=r[today()]||{};openModal(`<h2>Sevgilimi Seviyorum ♡</h2><p class="muted">${dateTR(today())} · Mert'e bugün kaç puan?</p><label>Puan (0–10)</label><input name="score" type="range" min="0" max="10" value="${v.score??10}" oninput="this.nextElementSibling.textContent=this.value+'/10'"><b>${v.score??10}/10</b><label>Bugünün notu</label><textarea name="note" placeholder="Bugün Mert'i neden seviyorum?">${esc(v.note||"")}</textarea><button class="primary full">Günü kaydet ♡</button>`,async f=>{r[today()]={score:+f.get("score"),note:f.get("note")};await set("ratings",r)});}
 if(a==="add"){
 const key=el.dataset.key;const labels={notes:"Not",watch:"Film veya dizi",books:"Kitap",outfits:"Kombin",wishlist:"İstek",care:"Bakım rutini",habits:"Alışkanlık"};
 const outfitFields=key==="outfits"?`<label>Kombin tarihi</label><input name="date" type="date" value="${today()}" required><label>Kombin fotoğrafı</label><input name="photo" type="file" accept="image/*"><p class="muted">Fotoğraf telefonunda küçültülerek saklanır.</p>`:"";
 openModal(`<h2>${key==="outfits"?"Yeni kombinim 🎀":"Yeni kayıt ♡"}</h2><label>Başlık</label><input name="title" required placeholder="${labels[key]||"Başlık"}">${outfitFields}<label>Açıklama</label><textarea name="body" placeholder="${key==="outfits"?"Kombin detayları, marka veya nerede giydin...":"Detay ekle..."}"></textarea><button class="primary full">Kaydet ♡</button>`,async f=>{
   const arr=await get(key)||[];let photo="";const file=f.get("photo");
   if(key==="outfits"&&file&&file.size)photo=await resizeImage(file,1000,0.78);
   arr.unshift({title:f.get("title"),body:f.get("body"),date:key==="outfits"?f.get("date"):today(),photo});await set(key,arr);
 });
}
 if(["watch","books","outfits","wishlist","care","habits"].includes(a)){await renderCollection(a,{watch:"Film & diziler",books:"Kitaplarım",outfits:"Kombinlerim",wishlist:"İstek listem",care:"Bakım rutinim",habits:"Alışkanlıklarım"}[a],"Ekle","♡");}
 if(a==="sleep"){openModal(`<h2>Uyku takibim 🌙</h2><label>Uykuya dalış</label><input type="time" name="start" required><label>Uyanış</label><input type="time" name="end" required><button class="primary full">Kaydet</button>`,async f=>{await set("sleep:"+today(),{start:f.get("start"),end:f.get("end")})});}
 if(a==="export"){const data=Object.fromEntries(await all());const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="berfista-yedek.json";link.click();URL.revokeObjectURL(url);}
}
document.addEventListener("click",async e=>{const nav=e.target.closest("[data-tab]");if(nav){tab=nav.dataset.tab;document.querySelectorAll(".bottom-nav button").forEach(b=>b.classList.toggle("active",b===nav));await render();return}const act=e.target.closest("[data-action]");if(act){await action(act.dataset.action,act);return}const del=e.target.closest("[data-delete]");if(del){const arr=await get(del.dataset.delete)||[];arr.splice(+del.dataset.index,1);await set(del.dataset.delete,arr);await render();toast("Kayıt silindi");return}const day=e.target.closest("[data-day]");if(day){const r=await get("ratings")||{},v=r[day.dataset.day];toast(v?`${day.dataset.day}: ${v.score}/10`:"Bu gün için puan yok");}});
$("#profileShortcut").onclick=()=>{tab="profile";document.querySelectorAll(".bottom-nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab==="profile"));render()};
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
openDB().then(render).catch(()=>{$("#view").innerHTML='<div class="panel">Bu tarayıcıda yerel kayıt açılamadı. Lütfen Safari kullanın.</div>'});
