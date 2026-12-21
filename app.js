/* Catalystik Synthesis – Board · App (Schüler, Mentoren, Masterboard) */
(()=>{
'use strict';
const VER='1.2';
const C=window.CS_CFG||{};
const GUILD='1575605635322744907';
const CH=[['0','Willkommen'],['1','Mindset'],['2','Pre-Modul'],['3.1','Kick & Bass'],['3.2','Drums'],['3.3','Leads'],['3.4','Rhythmik'],['3.5','One-Shots & Ear Candy'],['4','Arrangement'],['5','Mixing'],['6','Mastering'],['7','Zusatz'],['8','Mirrorworld'],['9','Versatile']];
const CORE=11;
const KS=['gesperrt','frei','läuft','fertig'];
const ST=['aktiv','wartet','pausiert','raus','test'];
const COLORS=['#35e0b4','#4db7df','#b06cff','#ff5089','#f5a742','#f2d43d','#6fd06a','#ff7a5c','#7f9cff','#e879c9'];
const THEMES=[['ziel','Ziel'],['technik','Technik & DAW'],['mindset','Mindset'],['projekt','Projekt'],['person','Persönliches'],['sonst','Sonstiges']];
const SKINS=[['catalystik','Catalystik','Labor-Look fürs Mentoring',['#06100e','#35e0b4','#b06cff']],['gold','Gold Night','Dunkel mit Gold',['#0b0906','#e6b84a','#c9762b']],['psychemist','Psychemist','Heller Labor-Notizblock',['#ece6d6','#1f63c9','#d9417a']],['psynight','Psychemist Nacht','Der Notizblock im Dunkeln',['#0f131b','#6ea8ff','#ff6fa5']],['uv','Schwarzlicht','UV-Leuchten wie auf dem Floor',['#07040f','#c95bff','#29f0ff']],['acid','Acid','Neon-Grün wie eine 303',['#050805','#b6ff3b','#ff3bd4']],['goa','Goa Sunrise','Sonnenaufgang nach der Nacht',['#120806','#ff8a3d','#ff3d7f']]];
const PF=[['ort','Woher'],['seit','Produziert seit'],['daw','DAW'],['plugins','Lieblings-Synths / Plugins'],['stil','Psy-Stil'],['vorbilder','Vorbilder'],['ziel','Ziel im Mentoring'],['links','Links']];
const ROLE_N={admin:'Admin',mentor:'Mentor',reagenz:'Reagenz'};
const MOODS=[[1,'😊','gut'],[2,'😐','geht so'],[3,'😞','schlecht']];
const SYNC={load:'Lädt …',ok:'Gespeichert',busy:'Speichert …',err:'Fehler – antippen',off:'Offline – antippen'};
const I={
 flask:'<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/></svg>',
 alert:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.5"/></svg>',
 book:'<svg viewBox="0 0 24 24"><path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2.5z"/><path d="M8 7h8"/></svg>',
 note:'<svg viewBox="0 0 24 24"><path d="M4 4h16v11l-5 5H4z"/><path d="M15 20v-5h5M8 9h8M8 13h4"/></svg>',
 user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
 pause:'<svg viewBox="0 0 24 24"><path d="M9 5v14M15 5v14"/></svg>',
 star:'<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z"/></svg>',
 net:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="19" cy="18" r="2"/><path d="M6.5 6.5l3.3 3.3M17.5 7.3l-3.3 2.9M7.4 17.6l2.7-3.4M17.4 16.8l-3.2-2.9"/></svg>',
 pal:'<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.9 2-2 0-1.2-.9-1.5-.9-2.5 0-.8.7-1.5 1.5-1.5H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg>',
 bot:'<svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13v2M15 13v2"/></svg>',
 cal:'<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 key:'<svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/></svg>',
 plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
 time:'<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.600-5.900L4 8.500"/><path d="M4 4v4.500h4.500M12 8v4.500l3 2"/></svg>',
 chart:'<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'};

/* ---------- Helfer ---------- */
const root=document.getElementById('root'),toastEl=document.getElementById('toast'),sheetEl=document.getElementById('sheet');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>iso(new Date());
const parse=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d)};
const WD=['So','Mo','Di','Mi','Do','Fr','Sa'],WDL=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],MOL=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const monthOf=s=>s.slice(0,8)+'01';
const zeit=s=>s.von?s.von+'–'+s.bis:'Uhrzeit offen';
const sesKey=s=>s.d+(s.von||'99');
const fmt=s=>{if(!s)return'';const d=parse(s);return isNaN(d)?'':WD[d.getDay()]+' '+pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'};
const okD=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s))&&!isNaN(parse(s));
const addDays=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)};
const monday=s=>{const d=parse(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return iso(d)};
const kw=s=>{const d=parse(s);d.setDate(d.getDate()+3-((d.getDay()+6)%7));const w1=new Date(d.getFullYear(),0,4);return 1+Math.round(((d-w1)/864e5-3+((w1.getDay()+6)%7))/7)};
const uid=()=>Math.random().toString(36).slice(2,8)+Math.random().toString(36).slice(2,6);
const clone=o=>JSON.parse(JSON.stringify(o));
const short=(s,n)=>{s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1)+'…':s};
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const isObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
const hhmm=d=>pad(d.getHours())+':'+pad(d.getMinutes());
function seenTxt(ts){if(!ts)return'noch nie';const d=new Date(ts);if(isNaN(d))return'–';const s=iso(d),t=today();return s===t?'heute '+hhmm(d):s===addDays(t,-1)?'gestern '+hhmm(d):fmt(s)}
function fmtTs(ts){const d=new Date(ts);return isNaN(d)?'':seenTxt(ts)}
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- Zustand ---------- */
let token=ls.get('cs-t')||'';
let D=null;                       /* Daten vom Server */
let loginUsers=null,loginErr='';
let sync='ok',undo=null,toastTm=null;
let sel='',tab='uebersicht',edit=false,selTh=null,noteTh='sonst';
let addDay='',sesEdit='';
let selJ='';
const jDrafts={};
const drafts={},taskDraft={t:'',txt:'',kap:'A'},taskTo=new Set();
let skin=ls.get('cs-skin')||'catalystik';
if(!SKINS.some(s=>s[0]===skin))skin='catalystik';
document.documentElement.dataset.skin=skin;

const ME=()=>D&&D.me||{};
const isAdmin=()=>ME().role==='admin';
const people=()=>D?D.people:[];
const P=id=>people().find(p=>p.id===id);
const act=()=>people().filter(p=>p.status==='aktiv');
const col=p=>COLORS[(((+p.color||0)%10)+10)%10];
const chName=k=>(CH.find(c=>c[0]===k)||['',''])[1];
const kLabel=k=>k==='P'?'Eigenes Projekt':k==='A'?'Aufgabe von Kevin':'Kap. '+k;
const userOf=id=>(D&&D.users||[]).find(u=>u.id===id);
const alertsOf=id=>(D&&D.alerts&&D.alerts[id])||[];
const calOf=id=>(D&&D.cal&&D.cal[id])||[];
const tplOf=id=>(D&&D.ctpl&&D.ctpl[id])||[];

function norm(p){
 p.kap=isObj(p.kap)?p.kap:{};p.steps=isObj(p.steps)?p.steps:{};
 p.extra=(Array.isArray(p.extra)?p.extra:[]).filter(isObj);
 p.extra.forEach(x=>{x.kap=String(x.kap??'A');x.t=String(x.t??'');x.steps=(Array.isArray(x.steps)?x.steps:[]).filter(isObj)});
 p.notes=(Array.isArray(p.notes)?p.notes:[]).filter(isObj);
 p.vw=isObj(p.vw)?p.vw:{};
 if(typeof p.color!=='number')p.color=+p.color||0;
 p.status=p.status||'aktiv';p.name=String(p.name??p.id);p.sym=String(p.sym??'');
 return p;
}
function fixSel(){if(P(sel))return;const h=hashId();sel=P(h)?h:((act()[0]||people()[0]||{}).id||'')}
function hashId(){try{return decodeURIComponent(location.hash.slice(1))}catch(e){return''}}

/* ---------- Steps ---------- */
const TPL=()=>D&&D.tpl||{};
function units(p,k){
 const out=[];
 (TPL()[k]||[]).forEach(b=>(b.steps||[]).forEach(s=>{if(/_v$/.test(s.id))return;out.push({id:s.id,t:s.t,n:s.n||s.t,st:p.steps[s.id]||null,block:b})}));
 p.extra.filter(x=>x.kap===k).forEach(x=>{
  if(x.steps.length)x.steps.forEach(s=>out.push({id:s.id,t:s.t,n:s.t,st:s.s?{s:s.s,d:s.d}:null,ex:x}));
  else out.push({id:x.id,t:x.t,n:x.t,st:x.s?{s:x.s,d:x.d}:null,ex:x,solo:true});
 });
 return out;
}
const isDone=u=>!!u.st&&(u.st.s==='ok'||u.st.s==='done');
/* Videos: selbst abgehakt oder automatisch, sobald die Hausaufgabe dazu bestanden ist */
const VIDS=()=>D&&D.vids||{};
function vidState(p,v){
 const bid=v.b||v.id;let blk=null;
 for(const k in TPL())for(const b of TPL()[k])if(b.id===bid)blk=b;
 const ss=blk?(blk.steps||[]).filter(s=>!/_v$/.test(s.id)):[];
 if(ss.length&&ss.every(s=>isDone({st:p.steps[s.id]||null})))return{hw:true,d:ss.map(s=>p.steps[s.id].d).sort().pop()};
 if(p.vw[v.id])return{self:true,d:p.vw[v.id]};
 return null;
}
function vidRows(p,k,mode){
 const vs=VIDS()[k]||[];if(!vs.length)return'';
 const can=mode==='admin'||(mode==='view'&&ME().id===p.id);
 const n=vs.filter(v=>vidState(p,v)).length;
 return `<div class="sec">Videos · ${n}/${vs.length} geguckt</div>`+vs.map(v=>{
  const s=vidState(p,v),ok=!!s,lock=!can||(s&&s.hw);
  const meta=s?(s.hw?'geguckt · Hausaufgabe bestanden':'geguckt '+fmt(s.d)):can?'antippen = geguckt':'noch nicht geguckt';
  const inner=`<span class="bx">${ok?'✓':''}</span><span class="t">${esc(v.id.replace('-','.')+' · '+v.t)}<small>${esc(meta)}</small></span>`;
  if(lock)return `<div class="step vd ${ok?'ok':''} ro">${inner}</div>`;
  return `<button class="step vd ${ok?'ok':''}" data-a="vw" data-pid="${esc(p.id)}" data-id="${esc(v.id)}" role="checkbox" aria-checked="${ok}">${inner}</button>`;
 }).join('');
}
function eff(p,k){
 const man=p.kap[k]||'gesperrt',us=units(p,k);
 let auto='gesperrt';
 if(us.length){if(us.every(isDone))auto='fertig';else if(us.some(isDone))auto='läuft'}
 return KS[Math.max(KS.indexOf(man),KS.indexOf(auto))]||'gesperrt';
}
function todo(p){
 const out=[];
 units(p,'A').forEach(u=>out.push(Object.assign({k:'A',kn:'Aufgaben von Kevin'},u)));
 CH.forEach(([k,name])=>{if(eff(p,k)==='gesperrt')return;units(p,k).forEach(u=>out.push(Object.assign({k,kn:name},u)))});
 if(p.projekt==='hat eins'||p.extra.some(x=>x.kap==='P'))units(p,'P').forEach(u=>out.push(Object.assign({k:'P',kn:'Eigenes Projekt'},u)));
 return out;
}
function nextStep(p){
 const u=todo(p).find(u=>!isDone(u));
 if(u)return{u,k:u.k,name:u.kn,text:u.n};
 return{none:true,text:CH.some(([k])=>eff(p,k)!=='gesperrt')?'Alles Offene ist bestanden':'Noch kein Kapitel frei'};
}
function pct(p){let s=0;CH.slice(0,CORE).forEach(([k])=>{const us=units(p,k);if(eff(p,k)==='fertig')s+=1;else if(us.length)s+=us.filter(isDone).length/us.length});return Math.round(s/CORE*100)}
function nowPct(p){const t=todo(p);return t.length?Math.round(t.filter(isDone).length/t.length*100):0}
const intro=p=>isDone({st:p.steps['0-0_h1']||null});
function findStep(p,id){
 for(const k in TPL())for(const b of TPL()[k])for(const s of b.steps||[])if(s.id===id)return{k,get:()=>p.steps[id]||null,set:v=>{if(v)p.steps[id]=v;else delete p.steps[id]},t:s.t};
 for(const x of p.extra){
  if(x.id===id&&!x.steps.length)return{k:x.kap,get:()=>x.s?{s:x.s,d:x.d}:null,set:v=>{if(v){x.s=v.s;x.d=v.d}else{delete x.s;delete x.d}},t:x.t};
  const s=x.steps.find(s=>s.id===id);
  if(s)return{k:x.kap,get:()=>s.s?{s:s.s,d:s.d}:null,set:v=>{if(v){s.s=v.s;s.d=v.d}else{delete s.s;delete s.d}},t:s.t};
 }
 return null;
}

/* ---------- Kalender-Auswertung ---------- */
function weekStats(ids,mon){
 const end=addDays(mon,6);let all=0,ja=0;
 ids.forEach(id=>calOf(id).forEach(s=>{if(s.d>=mon&&s.d<=end){all++;if(s.st==='ja')ja++}}));
 return{all,ja};
}
function sesIcon(s){const t=today();if(s.st==='ja')return(MOODS.find(m=>m[0]===s.m)||[0,'✅'])[1];if(s.st==='nein')return'❌';return s.d<t?'❔':''}

/* ---------- Server ---------- */
async function api(a,data){
 const body=JSON.stringify(Object.assign({a},data||{},token&&a!=='users'&&a!=='login'?{t:token}:{}));
 let r;
 if(C.MOCK){await new Promise(res=>setTimeout(res,180+Math.random()*220));r=window.mockPost(body)}
 else{
  if(!C.API)throw new Error('Die Adresse vom Speicher fehlt noch (config.js).');
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),30000);
  try{const res=await fetch(C.API,{method:'POST',body,signal:ctl.signal,redirect:'follow'});r=await res.json()}
  catch(e){throw new Error(e.name==='AbortError'?'Der Speicher antwortet nicht.':'Keine Verbindung zum Speicher.')}
  finally{clearTimeout(tm)}
 }
 if(r&&r.err){const e=new Error(r.err);e.code=r.code||'';throw e}
 return r;
}
function setData(r){
 const keepUsers=D&&D.users;
 D=r;D.people=(D.people||[]).map(norm);
 if(!D.users&&keepUsers&&isAdmin())D.users=keepUsers;
 D.people.sort((a,b)=>(a.ord??999)-(b.ord??999));
 fixSel();
 if(D.me&&D.me.skin&&D.me.skin!==skin&&SKINS.some(s=>s[0]===D.me.skin)){skin=D.me.skin;applySkin()}
 ls.set('cs-cache',JSON.stringify(D));
}
function logout(expired){
 token='';ls.del('cs-t');ls.del('cs-cache');D=null;queue.length=0;closeSheet();
 loginErr=expired?'Bitte melde dich neu an.':'';
 render();loadUsers();
}
async function loadUsers(){
 try{const r=await api('users');loginUsers=r.users||[];}catch(e){loginUsers=[];loginErr=e.message}
 render();
}
async function boot(){
 setSync('load');
 try{setData(await api('boot'));setSync('ok');render()}
 catch(e){
  if(e.code==='login'){logout(true);return}
  setSync('off');
  if(!D){const c=ls.get('cs-cache');if(c){try{setData(JSON.parse(c))}catch(x){}}}
  render();toast(e.message);
 }
}

/* Änderungen gehen als „Ops“ an den Server. Die Ansicht ändert sich sofort, der Server bestätigt. */
const queue=[];let flying=false;
function send(ops,o={}){
 if(!D)return;
 if(o.local)try{o.local()}catch(e){}
 queue.push({ops,after:o.after,fail:o.fail});
 if(o.label)toast(o.label,o.undo||null);
 softRender();pump();
}
async function pump(){
 if(flying||!queue.length)return;
 flying=true;setSync('busy');
 const batch=queue.splice(0,queue.length),ops=batch.flatMap(b=>b.ops);
 try{
  const r=await api('ops',{ops});
  if(!queue.length){setData(r);softRender()}
  let i=0;batch.forEach(b=>{const res=(r.res||[]).slice(i,i+b.ops.length);i+=b.ops.length;if(b.after)try{b.after(res)}catch(e){}});
  setSync(queue.length?'busy':'ok');
 }catch(e){
  batch.forEach(b=>{if(b.fail)try{b.fail()}catch(x){}});
  if(e.code==='login'){flying=false;logout(true);return}
  setSync('err');toast(e.message);
  try{setData(await api('boot'));softRender();setSync('ok')}catch(x){setSync('off')}
 }
 flying=false;
 if(queue.length)pump();
}
/* Neue Stände von anderen Geräten holen */
let polling=false;
async function poll(){
 if(polling||!D||!token||document.hidden||flying||queue.length||typing())return;
 polling=true;
 try{const r=await api('poll');if(r.rev!==D.rev){setData(await api('boot'));softRender()}if(sync==='off')setSync('ok')}
 catch(e){if(e.code==='login')logout(true)}
 polling=false;
}
setInterval(poll,45000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll()});

/* ---------- Rückgängig ---------- */
function snap(p){return{pid:p.id,doc:clone(p)}}
function undoPut(s){return{ops:[{o:'put',pid:s.pid,doc:s.doc}],local:()=>{const i=D.people.findIndex(p=>p.id===s.pid);if(i>=0)D.people[i]=norm(clone(s.doc))}}}
/* Person ändern (nur Admin): lokale Änderung + Op + Rückgängig über die alte Fassung */
function change(p,ops,fn,label){
 const s=snap(p);
 send(ops,{local:fn,label:label||null,undo:label!==false?undoPut(s):null});
}

/* ---------- Bausteine ---------- */
const ico=(inner,c)=>`<i class="ico"${c?` style="--c:${c}"`:''}>${inner}</i>`;
function topbar(){
 const me=ME(),r=me.role;
 return `<div class="top"><div class="brand"><b>Catalystik</b> Synthesis<small>${r==='admin'?'Masterboard':r==='mentor'?'Mentor · Kap. '+esc(me.kap||'–'):'Reagenz · '+esc(me.name)}</small></div>
 ${r==='admin'?`<button class="tb" data-a="claudeOpen" title="Aufträge für Claude">${I.bot}<span class="lbl">Für Claude</span></button><button class="tb" data-a="usersOpen" title="Logins und Ränge">${I.key}<span class="lbl">Zugänge</span></button>`:''}
 <button class="tb" data-a="skinOpen" title="Skin wählen">${I.pal}<span class="lbl">Skin</span></button>
 <button class="tb ${sync}" id="sync" data-a="retry" title="Speicherstand"><i></i><span>${SYNC[sync]}</span></button>
 <button class="tb" data-a="acctOpen" title="Konto">${I.user}<span class="lbl">${esc(me.name||'')}</span></button></div>
 ${sync==='off'?'<div class="note">Der Speicher ist gerade nicht erreichbar. Du siehst den zuletzt geladenen Stand. Tippe oben auf „Offline“, um es nochmal zu versuchen.</div>':''}`;
}
function stepRow(p,u,mode){
 const ok=isDone(u),txt=ok?u.t:u.n,ex=u.ex&&u.ex.txt&&(u.solo||u.ex.steps[0]&&u.ex.steps[0].id===u.id)?`<span class="xd">${esc(u.ex.txt)}</span>`:'';
 const meta=ok?'bestanden '+fmt(u.st.d):mode==='view'?'offen':'offen · antippen = bestanden';
 const inner=`<span class="bx">${ok?'✓':''}</span><span class="t">${esc(u.ex&&!u.solo?u.ex.t+': '+txt:txt)}${ex}<small>${esc(meta)}</small></span>`;
 if(mode==='view')return `<div class="step ${ok?'ok':''} ro">${inner}</div>`;
 return `<button class="step ${ok?'ok':''}" data-a="step" data-pid="${esc(p.id)}" data-id="${esc(u.id)}" role="checkbox" aria-checked="${ok}">${inner}</button>`;
}
function chapterCard(p,k,name,mode){
 const us=units(p,k),st=k==='P'||k==='A'?'':eff(p,k),blocks=TPL()[k]||[],xs=p.extra.filter(x=>x.kap===k);
 const done=us.filter(isDone).length,admin=mode==='admin';
 let h=`<div class="card mt"><h2>${ico(k==='P'?I.star:k==='A'?I.plus:I.book,k==='P'||k==='A'?'var(--cy2)':'')}${esc(k==='P'?'Eigenes Projekt':k==='A'?'Aufgaben von Kevin':'Kap. '+k+' · '+name)}<span class="r">${us.length?done+'/'+us.length+' ':''}${st?`<span class="chip ${st}">${st}</span>`:''}</span></h2>`;
 if(k==='P'&&admin)h+=`<p class="hint" style="margin-top:0">Läuft neben den Kapiteln her, sobald jemand ein eigenes Projekt mitbringt.</p>`;
 h+=vidRows(p,k,mode);
 blocks.forEach(b=>{const bu=us.filter(u=>u.block===b);if(!bu.length)return;h+=`<div class="sec">${esc(b.t)}</div>`+bu.map(u=>stepRow(p,u,mode)).join('')});
 if(!blocks.some(b=>us.some(u=>u.block===b))&&!xs.length)h+=`<p class="empty">${k==='A'?'Gerade keine Aufgaben.':'Die Hausaufgaben für dieses Kapitel kommen noch.'}</p>`;
 if(xs.length&&k!=='A')h+=`<div class="sec">Extra-Aufgaben</div>`;
 xs.forEach(x=>{
  if(admin)h+=`<div class="xt"><span>${esc(x.t)}</span><button class="btn g s" data-a="xdel" data-pid="${esc(p.id)}" data-id="${esc(x.id)}">Löschen</button></div>`;
  h+=us.filter(u=>u.ex===x).map(u=>stepRow(p,u,mode)).join('');
  if(admin)h+=`<form class="row" data-form="xsadd" data-pid="${esc(p.id)}" data-id="${esc(x.id)}" style="margin-top:6px"><label>Schritt dazu<input name="t" placeholder="z. B. Bassline neu bouncen"></label><button class="btn g">+ Schritt</button></form>`;
 });
 if(admin)h+=`<form class="row mt" data-form="xadd" data-pid="${esc(p.id)}" data-kap="${esc(k)}"><label>Extra-Aufgabe für ${esc(p.name)}<input name="t" placeholder="Titel der Aufgabe"></label><button class="btn">Anlegen</button></form>`;
 return h+'</div>';
}
function lockedCard(p){
 const lk=CH.filter(([k])=>eff(p,k)==='gesperrt');
 if(!lk.length)return'';
 return `<div class="card mt"><h2>${ico(I.lock,'var(--mu2)')}Noch gesperrt<span class="r">${lk.length} Kapitel</span></h2><div class="lks">${lk.map(([k,n])=>`<div class="lk"><span class="no">${esc(k)}</span><span class="nm">${esc(n)}</span><span class="ks">${I.lock}kommt bald</span></div>`).join('')}</div></div>`;
}

/* ---------- Kalender ---------- */
function sesRow(pid,s){
 const t=today(),past=s.d<=t,a=`data-pid="${esc(pid)}" data-id="${esc(s.id)}"`;
 if(sesEdit===s.id)return `<form class="sesf" data-form="sesedit" ${a}><input type="date" name="d" value="${esc(s.d)}" min="2020-01-01" max="2099-12-31" required aria-label="Tag"><input type="time" name="von" value="${esc(s.von)}" aria-label="von"><span>bis</span><input type="time" name="bis" value="${esc(s.bis)}" aria-label="bis"><button class="btn s">Speichern</button><button type="button" class="btn g s" data-a="sesOhne">Ohne Uhrzeit speichern</button><button type="button" class="btn g s" data-a="sesEditX">Abbrechen</button></form>`;
 return `<div class="ses ${s.st}">
  <span class="tm">${esc(zeit(s))}</span>
  <span class="sst">${past?`<button class="chip${s.st==='ja'?' on':''}" data-a="sesSt" data-v="ja" ${a}>✅ gemacht</button><button class="chip${s.st==='nein'?' on':''}" data-a="sesSt" data-v="nein" ${a}>❌ ausgefallen</button>`:'<small>geplant</small>'}</span>
  <span class="sact"><button class="ib" data-a="sesEdit" ${a} title="Ändern" aria-label="Ändern">✎</button><button class="ib" data-a="sesDel" ${a} title="Löschen" aria-label="Löschen">✕</button></span>
  ${s.st==='ja'?`<span class="moods">Wie war's?${MOODS.map(([m,e,l])=>`<button class="mood${s.m===m?' on':''}" data-a="sesMood" data-m="${m}" ${a} title="${l}" aria-label="${l}">${e}</button>`).join('')}</span>`:''}
 </div>`;
}
/* Monatskalender wie im Life OS: Tag antippen = ansehen, nochmal antippen = eintragen, wischen = blättern.
   w = 'me' (Kalender einer Person) oder 'all' (Masterboard, alle zusammen) */
const calS={me:{m:monthOf(today()),s:today(),p:''},all:{m:monthOf(today()),s:today(),p:''}};
function calMove(w,n){const c=calS[w],d=parse(c.m);d.setMonth(d.getMonth()+n);c.m=iso(d);c.s=c.m===monthOf(today())?today():c.m;c.p='';addDay='';sesEdit=''}
function calMonth(w,itemsOf,max){
 const c=calS[w],m=parse(c.m),t=today(),first=(m.getDay()+6)%7,n=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();
 let h=`<div class="c5head"><button class="c5nav" data-a="cm" data-w="${w}" data-n="-1" aria-label="Monat zurück">‹</button><b>${MOL[m.getMonth()]} ${m.getFullYear()}</b><button class="c5nav" data-a="cm" data-w="${w}" data-n="1" aria-label="Monat vor">›</button>${c.m!==monthOf(t)||c.s!==t?`<button class="c5today" data-a="ctoday" data-w="${w}">Heute</button>`:''}</div>
 <div class="c5grid" data-w="${w}">${['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>`<div class="c5wd">${x}</div>`).join('')}${'<div></div>'.repeat(first)}`;
 for(let i=1;i<=n;i++){
  const d=c.m.slice(0,8)+pad(i),E=itemsOf(d);
  h+=`<button class="c5d${d===t?' today':''}${d===c.s?' sel':''}${d<t?' past':''}" data-a="cday" data-w="${w}" data-d="${d}" aria-label="${i}. ${MOL[m.getMonth()]}, ${E.length} Session${E.length===1?'':'s'}"><span class="n">${i}</span>
  <span class="c5ev">${E.slice(0,max).map(e=>`<em class="${e.st}" style="--c:${e.c}">${esc(e.t)}${e.i?' '+e.i:''}</em>`).join('')}${E.length>max?`<em class="more">+${E.length-max}</em>`:''}</span>
  <span class="c5dots">${E.slice(0,4).map(e=>`<i class="${e.st}" style="--c:${e.c}"></i>`).join('')}</span></button>`;
 }
 return h+'</div>';
}
function dayHead(d){const x=parse(d),n=Math.round((x-parse(today()))/864e5);return `<h2>${WDL[x.getDay()]}, ${x.getDate()}. ${MOL[x.getMonth()]}<span class="r">${n===0?'heute':n===1?'morgen':n===-1?'gestern':n>0?'in '+n+' Tagen':'vor '+(-n)+' Tagen'}</span></h2>`}
function upNext(list,row){const t=today(),l=list.filter(e=>e.s.d>=t&&!e.s.st).sort((a,b)=>sesKey(a.s).localeCompare(sesKey(b.s)));return `<div class="card"><h2>${ico(I.cal)}Als Nächstes${l.length>5?`<span class="r">${l.length} geplant</span>`:''}</h2>${l.length?`<div class="items">${l.slice(0,5).map(row).join('')}</div>`:'<p class="empty">Noch keine Session geplant.</p>'}</div>`}
function calView(pid){
 const c=calS.me,list=calOf(pid),p=P(pid),k=p?col(p):'var(--cy)',tp=tplOf(pid),mon=monday(c.s),dd=parse(c.s);
 const on=d=>list.filter(s=>s.d===d).sort((a,b)=>sesKey(a).localeCompare(sesKey(b)));
 const tplTxt=tp.slice().sort((a,b)=>a.wd-b.wd||a.von.localeCompare(b.von)).map(e=>WD[e.wd%7]+' '+e.von+'–'+e.bis).join(' · ');
 const wk=list.some(s=>s.d>=mon&&s.d<=addDays(mon,6)&&s.von),ds=on(c.s);
 return `<div class="c5wrap"><div class="card">${calMonth('me',d=>on(d).map(s=>({t:s.von?zeit(s):'Session',c:k,st:s.st,i:sesIcon(s)})),2)}
 <p class="hint">Tag antippen zeigt ihn an, nochmal antippen trägt eine Session ein.</p></div>
 <div class="c5side"><div class="card">${dayHead(c.s)}
 <div class="cdb">${ds.map(s=>sesRow(pid,s)).join('')||'<p class="empty">Nichts eingetragen.</p>'}</div>
 ${addDay===c.s?`<form class="sesf mt" data-form="sesadd" data-pid="${esc(pid)}" data-d="${c.s}"><input type="time" name="von" value="${esc(lastTimes(pid)[0])}" aria-label="von"><span>bis</span><input type="time" name="bis" value="${esc(lastTimes(pid)[1])}" aria-label="bis"><button class="btn s">Eintragen</button><button type="button" class="btn g s" data-a="sesOhne">Ohne Uhrzeit eintragen</button><button type="button" class="btn g s" data-a="addX">Abbrechen</button></form>`:`<button class="btn c5add" data-a="addSes" data-d="${c.s}">+ Session am ${pad(dd.getDate())}.${pad(dd.getMonth()+1)}. eintragen</button>`}</div>
 ${upNext(list.map(s=>({s})),({s})=>`<button class="item" data-a="cgo" data-w="me" data-d="${s.d}"><span class="dot" style="--c:${k}"></span><span class="t">${esc(fmt(s.d))}<small>${esc(zeit(s))}</small></span></button>`)}</div></div>
 <div class="card mt"><h2>${ico(I.cal)}Vorlage für jede Woche<span class="r">KW ${kw(mon)}</span></h2>
 <p class="hint" style="margin-top:0">${tp.length?'Deine Vorlage: '+esc(tplTxt):'Noch keine Vorlage. Trag eine Woche mit Uhrzeiten ein und speicher sie als Vorlage. Bei Schichtdienst einfach jede Woche anpassen.'}</p>
 ${tp.length||wk?`<div class="row mt">${tp.length?`<button class="btn" data-a="tplFill" data-pid="${esc(pid)}">KW ${kw(mon)} aus Vorlage füllen</button>`:''}${wk?`<button class="btn g" data-a="tplSave" data-pid="${esc(pid)}">KW ${kw(mon)} als Vorlage speichern</button>`:''}</div>`:''}</div>`;
}
function calAllCard(){
 const c=calS.all,A=act(),all=A.flatMap(p=>calOf(p.id).map(s=>({p,s})));
 const on=d=>all.filter(e=>e.s.d===d).sort((a,b)=>sesKey(a.s).localeCompare(sesKey(b.s)));
 const row=({p,s},wd)=>`<button class="item" data-a="sel" data-id="${esc(p.id)}" data-tab="kalender" data-d="${s.d}"><span class="dot" style="--c:${col(p)}"></span><span class="t">${esc(p.name)}<small>${wd?esc(fmt(s.d))+' · ':''}${esc(zeit(s))}${s.st==='ja'?' · gemacht '+sesIcon(s):s.st==='nein'?' · ausgefallen':s.d<today()?' · nicht abgehakt':''}</small></span></button>`;
 const ds=on(c.s),end=addDays(addDays(c.m,31).slice(0,8)+'01',-1),mo=all.filter(e=>e.s.d>=c.m&&e.s.d<=end),ja=mo.filter(e=>e.s.st==='ja').length;
 return `<div class="c5wrap mt"><div class="card"><h2>${ico(I.cal)}Wer produziert wann?</h2>${calMonth('all',d=>on(d).map(({p,s})=>({t:p.name,c:col(p),st:s.st,i:sesIcon(s)})),3)}
 <p class="hint">${mo.length?ja+' von '+mo.length+' Sessions in diesem Monat gemacht.':'In diesem Monat hat noch niemand eine Session eingetragen.'} ❌ ausgefallen · ❔ nicht abgehakt · Smiley = wie es lief</p></div>
 <div class="c5side"><div class="card">${dayHead(c.s)}${ds.length?`<div class="items">${ds.map(e=>row(e)).join('')}</div>`:'<p class="empty">Nichts eingetragen.</p>'}</div>${upNext(all,e=>row(e,1))}</div></div>`;
}
function lastTimes(pid){const l=calOf(pid).filter(s=>s.von);const s=l[l.length-1];return s?[s.von,s.bis]:['19:00','21:00']}
function statsCard(pid){
 const t=today(),list=calOf(pid),past=list.filter(s=>s.d<=t);
 const ja=past.filter(s=>s.st==='ja'),nein=past.filter(s=>s.st==='nein'),offen=past.filter(s=>!s.st&&s.d<t);
 const m=[1,2,3].map(k=>ja.filter(s=>s.m===k).length),mAll=m[0]+m[1]+m[2];
 const q=ja.length+nein.length?Math.round(ja.length/(ja.length+nein.length)*100):0;
 const weeks=[3,2,1,0].map(w=>{const mon=addDays(monday(t),-7*w),end=addDays(mon,6),ws=list.filter(s=>s.d>=mon&&s.d<=end);return{mon,all:ws.length,ja:ws.filter(s=>s.st==='ja').length}});
 const mx=Math.max(1,...weeks.map(w=>w.all));
 return `<div class="card mt"><h2>${ico(I.chart)}Statistik<span class="r">${list.length} Sessions eingetragen</span></h2>
 <div class="kpis k4"><div class="kpi"><small>Gemacht</small><b>${ja.length}</b></div><div class="kpi${nein.length?' warn':''}"><small>Ausgefallen</small><b>${nein.length}</b></div><div class="kpi"><small>Quote</small><b>${q} %</b></div><div class="kpi"><small>Nicht abgehakt</small><b>${offen.length}</b></div></div>
 <div class="sec">Wie liefen die Sessions?</div>
 ${mAll?`<div class="mbar">${MOODS.map(([k,e],i)=>m[i]?`<span class="m${k}" style="flex:${m[i]}">${e} ${m[i]}</span>`:'').join('')}</div>`:'<p class="empty">Noch keine Session mit Smiley.</p>'}
 <div class="sec">Letzte 4 Wochen</div>
 <div class="wbars">${weeks.map(w=>`<div class="wb"><div class="wbc"><span class="pl" style="height:${Math.round(w.all/mx*100)}%"></span><span class="dn" style="height:${Math.round(w.ja/mx*100)}%"></span></div><small>KW ${kw(w.mon)}</small><b>${w.ja}/${w.all}</b></div>`).join('')}</div>
 <p class="hint">Heller Balken = geplant, kräftiger Balken = gemacht.</p></div>`;
}

/* ---------- Rückblick: was jemand geschrieben hat, nach Themen ---------- */
const JT=[['warum','Warum ich Musik mache','Warum'],['j1','In 1 Jahr','1 Jahr',1],['j5','In 5 Jahren','5 Jahre',5],['j10','In 10 Jahren','10 Jahre',10],['mio','Die 1-Million-Euro-Frage','1 Million'],['sache','Lange aufgeschoben, jetzt erledigt','Aufgeschoben'],['zeiten','Meine Studiozeiten','Studiozeiten'],['handy','Meine Handyzeit','Handyzeit'],['start','So hat alles angefangen','Der Start'],['sonst','Sonstiges','Sonstiges']];
const JG=[['ziele','Wo will ich hin?',['j1','j5','j10']],['alltag','Im Alltag',['sache','zeiten','handy']]];
const jT=id=>JT.find(t=>t[0]===id)||JT[JT.length-1];
const jrOf=id=>(D&&D.jr&&D.jr[id])||[];
const fmtL=s=>{const d=parse(s);return isNaN(d)?'':pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear()};
const addYears=(s,n)=>{const [y,m,d]=s.split('-').map(Number),x=new Date(y+n,m-1,d);if(x.getMonth()!==m-1)x.setDate(0);return iso(x)};
function jDue(e){
 const n=jT(e.th)[3];if(!n)return null;
 const due=addYears(e.d,n),days=Math.round((parse(due)-parse(today()))/864e5);
 return{due,now:days<=0,txt:days<=0?'Jetzt zurückschauen':days===1?'noch 1 Tag':days<=400?'noch '+days+' Tage':'noch '+Math.round(days/365.25)+' Jahre'};
}
function jEntry(p,e,mode){
 const [ch,id]=String(e.m||'').split('/'),due=jDue(e);
 return `<article class="jr">${due?`<div class="jd${due.now?' now':''}"><b>${esc(due.txt)}</b><span>Rückblick am ${esc(fmtL(due.due))}</span></div>`:''}
 <p class="jt">${esc(e.t)}</p>
 ${e.a?`<div class="jans"><small>Kevins Antwort</small><p>${esc(e.a)}</p></div>`:''}
 <div class="jm"><span>Geschrieben am ${esc(fmtL(e.d))}</span>${ch&&id?`<a href="https://discord.com/channels/${GUILD}/${esc(ch)}/${esc(id)}" target="_blank" rel="noopener">In Discord ansehen</a>`:''}${mode==='admin'?`<button class="btn g s" data-a="jedit" data-pid="${esc(p.id)}" data-id="${esc(e.id)}">Bearbeiten</button><button class="btn g s" data-a="jdel" data-pid="${esc(p.id)}" data-id="${esc(e.id)}">Löschen</button>`:''}</div></article>`;
}
function jView(p,mode){
 const c=col(p),all=jrOf(p.id),has=id=>all.some(e=>e.th===id),of=id=>all.filter(e=>e.th===id).sort((a,b)=>b.d.localeCompare(a.d));
 const mine=mode!=='admin',cats=JT.filter(t=>has(t[0]));
 if(selJ&&!has(selJ))selJ='';
 let h=`<div class="card" style="--c:${c}"><h2>${ico(I.time,c)}Rückblick<span class="r">${all.length===1?'1 Text':all.length+' Texte'}</span></h2>`;
 if(!all.length)return h+`<p class="empty">${mine?'Hier sammeln sich deine Antworten aus den Hausaufgaben, zum Beispiel warum du Musik machst und wo du in einem Jahr sein willst. Sobald Kevin sie einträgt, kannst du sie jederzeit nachlesen.':'Für '+esc(p.name)+' ist noch kein Text eingetragen.'}</p></div>`+(mine?'':jForm(p));
 h+=`<p class="hint" style="margin-top:0">${mine?'Das hast du in deiner Vorstellung und deinen Hausaufgaben geschrieben. Schau immer mal wieder rein und vergleich, wo du heute stehst.':'So sieht '+esc(p.name)+' es auch auf der eigenen Seite.'}</p>
 <div class="chips mt"><button class="chip${selJ?'':' on'}" data-a="jsel" data-th="">Alles</button>${cats.map(t=>`<button class="chip${selJ===t[0]?' on':''}" data-a="jsel" data-th="${t[0]}">${esc(t[2])}</button>`).join('')}</div></div>`;
 const list=id=>of(id).map(e=>jEntry(p,e,mode)).join('');
 const card=(title,body,cls)=>`<div class="card mt${cls?' '+cls:''}" style="--c:${c}"><h2 class="jh">${esc(title)}</h2>${body}</div>`;
 if(selJ)h+=card(jT(selJ)[1],list(selJ),selJ==='warum'?'jbig':'');
 else{
  const done=new Set();
  JT.forEach(t=>{
   if(done.has(t[0]))return;
   const g=JG.find(g=>g[2].includes(t[0])),ids=g?g[2].filter(has):has(t[0])?[t[0]]:[];
   (g?g[2]:[t[0]]).forEach(x=>done.add(x));if(!ids.length)return;
   h+=g?card(g[1],`<div class="jl${g[0]==='ziele'?' rail':''}">${ids.map(x=>`<section><h3>${esc(jT(x)[1])}</h3>${list(x)}</section>`).join('')}</div>`):card(t[1],list(t[0]),t[0]==='warum'?'jbig':'');
  });
 }
 return h+(mine?'':jForm(p));
}
const jDraft=pid=>jDrafts[pid]=jDrafts[pid]||{id:'',th:'warum',d:today(),t:'',a:'',m:''};
function jForm(p){
 const f=jDraft(p.id);
 return `<div class="card mt" id="jform" style="scroll-margin-top:84px"><h2>${ico(I.plus,'var(--cy2)')}${f.id?'Text bearbeiten':'Text eintragen'}</h2>
 <form data-form="jr" data-pid="${esc(p.id)}"><div class="row"><label>Thema<select name="th">${JT.map(t=>`<option value="${t[0]}"${f.th===t[0]?' selected':''}>${esc(t[1])}</option>`).join('')}</select></label><label style="flex:0 1 190px">Geschrieben am<input type="date" name="d" value="${esc(f.d)}" required></label></div>
 <label class="mt">Text von ${esc(p.name)}<textarea name="t" maxlength="6000" style="height:150px">${esc(f.t)}</textarea></label>
 <label class="mt">Deine Antwort (freiwillig)<textarea name="a" maxlength="4000">${esc(f.a)}</textarea></label>
 <label class="mt">Link zur Discord-Nachricht (freiwillig)<input name="m" value="${esc(f.m)}" placeholder="Rechtsklick auf die Nachricht, Nachrichtenlink kopieren"></label>
 <div class="row mt"><button class="btn">${f.id?'Änderung speichern':'Eintragen'}</button>${f.id?`<button type="button" class="btn g" data-a="jcancel" data-pid="${esc(p.id)}">Abbrechen</button>`:''}</div></form></div>`;
}
function jTeaser(p){
 const all=jrOf(p.id);if(!all.length)return'';
 const c=col(p),e=all.filter(e=>e.th==='j1').pop()||all.filter(e=>e.th==='warum').pop()||all[all.length-1],due=jDue(e);
 return `<div class="card mt" style="--c:${c}"><h2>${ico(I.time,c)}Rückblick<span class="r">${all.length===1?'1 Text':all.length+' Texte'}</span></h2><div class="sec">${esc(jT(e.th)[1])}</div><p class="jt">${esc(short(e.t,220))}</p>${due?`<p class="hint">Rückblick am ${esc(fmtL(due.due))} · ${esc(due.txt)}</p>`:''}<button class="btn g mt" data-a="tab" data-tab="rueckblick">Alles nachlesen</button></div>`;
}

/* ---------- Login ---------- */
function viewLogin(){
 return `<div class="main"><div class="top"><div class="brand"><b>Catalystik</b> Synthesis<small>Mentoring-Board</small></div>
 <button class="tb" data-a="skinOpen" title="Skin wählen">${I.pal}<span class="lbl">Skin</span></button></div>
 <section class="hero"><div class="hlab">Anmelden · Periodensystem der Reagenzien</div><h1>Wähle dein Element</h1><p>Tippe auf deinen Namen und gib dein Passwort ein. Danach bleibst du auf diesem Gerät angemeldet.</p></section>
 ${loginErr?`<div class="note mt">${esc(loginErr)}</div>`:''}
 ${loginUsers?loginUsers.length?ptable(loginUsers):'<div class="card mt"><p class="empty">Noch keine Logins freigeschaltet.</p></div>':'<p class="load">Lädt …</p>'}
 <p class="ver">Catalystik Synthesis ${VER}</p></div>`;
}
/* Login als Periodensystem: 1. Hauptgruppe Admin, 2. Mentoren, Nebengruppen = aktive Reagenzien,
   18. Gruppe (Edelgase, reagieren nicht) = Test-Zugänge, Lanthanoide-Zeile darunter = ruhende Reagenzien */
const PT_CAT={ad:['Alkalimetall','Admin'],me:['Erdalkalimetall','Mentor'],re:['Übergangsmetall','Reagenz'],te:['Edelgas','Test-Zugang'],ru:['Lanthanoid','ruhend']};
function ptable(us){
 const R=u=>u.role==='admin'?'ad':u.role==='mentor'?'me':u.status==='test'?'te':(!u.status||u.status==='aktiv')?'re':'ru';
 const g={ad:[],me:[],re:[],te:[],ru:[]};us.forEach(u=>g[R(u)].push(u));
 let z=0;const num={};['ad','me','re','te'].forEach(k=>g[k].forEach(u=>num[u.id]=++z));
 const el=(u,k)=>{const rl=k==='me'&&u.kap?'Kap '+u.kap:k==='ru'?u.status:'';
  return `<button class="el c-${k}" data-a="lsel" data-id="${esc(u.id)}" title="${esc(u.name)} · ${esc(PT_CAT[k][1])}"><span class="z">${num[u.id]}</span>${rl?`<span class="rl">${esc(rl)}</span>`:''}<span class="sy">${esc(u.sym||u.name.slice(0,2))}</span><span class="nm">${esc(u.name)}</span></button>`};
 const ph=t=>`<div class="el ph" aria-hidden="true"><span class="sy">–</span><span class="nm">${esc(t)}</span></div>`;
 const grp=(k,nr,rom,title,extra)=>`<div class="pg g-${k} c-${k}"><div class="pgh"><b>${nr}</b><span>${rom}</span><em>${title}</em></div><div class="pgt">${g[k].length?g[k].map(u=>el(u,k)).join(''):ph(extra||'noch frei')}</div></div>`;
 // ruhende (wartet, pausiert, raus) bleiben versteckt, bis Kevin sie aktiv stellt
 return `<div class="pt mt${g.te.length?'':' nt'}">
 ${grp('ad','1','IA','Admin')}
 ${grp('me','2','IIA','Mentoren')}
 ${grp('re','3–12','Nebengruppen','Reagenzien','noch keine')}
 ${g.te.length?grp('te','18','VIIIA','Test-Zugang'):''}
 </div>`;
}
function loginSheet(u,err,busy){
 sheet(`<h2>${esc(u.name)}<button class="btn g s" data-a="sheetClose">Schließen</button></h2>
 <form data-form="login" data-id="${esc(u.id)}"><input type="text" name="username" value="${esc(u.id)}" autocomplete="username" hidden>
 <label>Passwort<input type="password" name="pw" autocomplete="current-password" required ${busy?'disabled':''}></label>
 ${err?`<p class="hint" style="color:var(--red)">${esc(err)}</p>`:''}
 <button class="btn mt" ${busy?'disabled':''}>${busy?'Prüft …':'Einloggen'}</button></form>
 <p class="hint">Passwort vergessen? Sag Kevin Bescheid, er setzt dir ein neues.</p>`);
 const f=sheetEl.querySelector('input[name=pw]');if(f&&!busy)setTimeout(()=>f.focus(),60);
}

/* ---------- Ansicht: Reagenz (Schüler) ---------- */
const STABS=[['uebersicht','Übersicht'],['kapitel','Kapitel'],['rueckblick','Rückblick'],['kalender','Kalender'],['konto','Konto']];
function viewReagenz(){
 const p=people()[0];
 if(!p)return `<div class="main">${topbar()}<div class="card mt"><p class="empty">Für dich ist noch nichts angelegt. Sag Kevin Bescheid.</p></div></div>`;
 const t=todo(p),done=t.filter(isDone).length,wk=weekStats([p.id],monday(today()));
 if(!STABS.some(x=>x[0]===tab))tab='uebersicht';
 const body=tab==='kapitel'?rKapitel(p):tab==='rueckblick'?jView(p,'view'):tab==='kalender'?calView(p.id)+statsCard(p.id):tab==='konto'?kontoCard():rUebersicht(p);
 return `<div class="main" style="--c:${col(p)}">${topbar()}
 <section class="hero"><div class="hlab">Catalystik Synthesis · Reagenz</div><h1>Hey ${esc(p.name)}</h1><p>Hier siehst du deine Kapitel, deine Hausaufgaben und deinen Studio-Kalender. Deine Abgaben postest du wie immer in deinem Discord-Channel${p.channel?` <b>#${esc(p.channel)}</b>`:''}. Kevin hakt sie hier ab.</p>
 <div class="kpis"><div class="kpi"><small>Fortschritt</small><b>${pct(p)} %</b></div><div class="kpi"><small>Bestanden</small><b>${done}/${t.length}</b></div><div class="kpi"><small>Sessions diese Woche</small><b>${wk.ja}/${wk.all}</b></div></div></section>
 <div class="tabs" role="tablist">${STABS.map(([id,name])=>`<button role="tab" aria-selected="${tab===id}" class="${tab===id?'on':''}" data-a="tab" data-tab="${id}">${esc(name)}</button>`).join('')}</div>
 ${body}<p class="ver">Catalystik Synthesis ${VER}</p></div>`;
}
function rUebersicht(p){
 const t=todo(p),c=col(p),pc=nowPct(p),open=t.filter(u=>!isDone(u)),done=t.filter(isDone);
 let h='',last='';
 open.concat(done).forEach(u=>{const g=u.k==='P'?'Eigenes Projekt':u.k==='A'?'Aufgaben von Kevin':'Kap. '+u.k+' · '+u.kn;if(g!==last){h+=`<div class="sec">${esc(g)}</div>`;last=g}h+=stepRow(p,u,'view')});
 const mon=monday(today()),ws=calOf(p.id).filter(s=>s.d>=mon&&s.d<=addDays(mon,6));
 return `<div class="card" style="--c:${c}"><h2>${ico(I.book,c)}Was gerade dran ist<span class="r">${done.length}/${t.length} bestanden</span></h2>
 <div class="nowp"><b>${pc} %</b><span>von allem, was gerade freigeschaltet ist</span></div>
 <div class="pbar big"><span style="width:${pc}%"></span></div>
 ${t.length?h:'<p class="empty">Gerade ist noch keine Hausaufgabe freigeschaltet.</p>'}</div>
 <div class="grid mt">
 <div class="card"><h2>${ico(I.cal,c)}Deine Woche<span class="r">KW ${kw(mon)}</span></h2>${ws.length?`<div class="items">${ws.map(s=>`<div class="item"><span class="dot" style="--c:${c}"></span><span class="t">${esc(fmt(s.d))} · ${esc(zeit(s))}<small>${s.st==='ja'?'gemacht '+sesIcon(s):s.st==='nein'?'ausgefallen':s.d<today()?'noch nicht abgehakt':'geplant'}</small></span></div>`).join('')}</div>`:'<p class="empty">Für diese Woche ist noch keine Session eingetragen.</p>'}<button class="btn g mt" data-a="tab" data-tab="kalender">Kalender öffnen</button></div>
 <div class="card" style="--c:${c}"><h2>${ico(I.flask,c)}Kapitel<span class="r">${pct(p)} %</span></h2><div class="pbar" style="background:var(--item);margin-bottom:8px"><span style="width:${pct(p)}%"></span></div><div class="items">${CH.filter(([k])=>eff(p,k)!=='gesperrt').map(([k,name])=>{const us=units(p,k),st=eff(p,k);return `<div class="item"><span class="t">Kap. ${esc(k)} · ${esc(name)}</span>${us.length?`<span class="cd">${us.filter(isDone).length}/${us.length}</span>`:''}<span class="chip ${st}">${st}</span></div>`}).join('')||'<p class="empty">Noch kein Kapitel frei.</p>'}</div><button class="btn g mt" data-a="tab" data-tab="kapitel">Alle Kapitel</button></div>
 </div>${jTeaser(p)}`;
}
function rKapitel(p){
 const open=CH.filter(([k])=>eff(p,k)!=='gesperrt');
 return `${units(p,'A').length?chapterCard(p,'A','','view'):''}${open.map(([k,n])=>chapterCard(p,k,n,'view')).join('')}${p.extra.some(x=>x.kap==='P')?chapterCard(p,'P','','view'):''}${lockedCard(p)}`;
}
function kontoCard(){
 const me=ME();
 return `<div class="card"><h2>${ico(I.key)}Passwort ändern</h2>
 <form data-form="mypw"><input type="text" name="username" value="${esc(me.id)}" autocomplete="username" hidden>
 <div class="fields"><label>Altes Passwort<input type="password" name="old" autocomplete="current-password" required></label><label>Neues Passwort<input type="password" name="pw" autocomplete="new-password" minlength="4" required></label><label>Neues Passwort nochmal<input type="password" name="pw2" autocomplete="new-password" minlength="4" required></label></div>
 <button class="btn mt">Passwort speichern</button></form></div>
 <div class="card mt"><h2>${ico(I.user)}Abmelden</h2><p class="hint" style="margin-top:0">Auf diesem Gerät abmelden. Deine Daten bleiben gespeichert.</p><button class="btn g mt" data-a="logout">Abmelden</button></div>`;
}

/* ---------- Ansicht: Mentor ---------- */
function viewMentor(){
 const me=ME(),k=me.kap,A=people().filter(p=>p.status==='aktiv');
 if(!k)return `<div class="main">${topbar()}<div class="card mt"><p class="empty">Dir ist noch kein Kapitel zugeordnet. Sag Kevin Bescheid.</p></div></div>`;
 fixSel();const p=P(sel);
 return `<div class="main">${topbar()}
 <section class="hero"><div class="hlab">Mentor · Kap. ${esc(k)} · ${esc(chName(k))}</div><h1>Hey ${esc(me.name)}</h1><p>Hier siehst du dein Kapitel bei allen Reagenzien. Antippen schaltet eine Hausaufgabe auf bestanden.</p></section>
 <div class="card mt"><h2>${ico(I.flask)}Reagenzien</h2>${A.length?`<div class="tiles">${A.map((q,i)=>{const us=units(q,k),d=us.filter(isDone).length,w=us.length?Math.round(d/us.length*100):0;return `<button class="tile${q.id===sel?' on':''}" style="--c:${col(q)}" data-a="sel" data-id="${esc(q.id)}"><span class="no">${pad(i+1)}</span>${ico(esc(q.sym),col(q))}<span class="nm">${esc(q.name)}</span><span class="st">${eff(q,k)==='gesperrt'?'Kapitel noch gesperrt':d+'/'+us.length+' bestanden'}</span><span class="pbar"><span style="width:${w}%"></span></span></button>`}).join('')}</div>`:'<p class="empty">Noch keine aktiven Reagenzien.</p>'}</div>
 ${p?`<section id="person" data-pid="${esc(p.id)}" style="scroll-margin-top:76px">${chapterCard(p,k,chName(k),'mentor')}</section>`:''}
 <p class="ver">Catalystik Synthesis ${VER}</p></div>`;
}

/* ---------- Ansicht: Admin (Masterboard) ---------- */
function phase(){return today()<'2027-01-01'?'Kapitel <b>0–2</b> sind offen bis 31.12. Ab <b>01.01.2027</b> geht es mit 3.1 Kick &amp; Bass ins Sounddesign.':'Sounddesign läuft – Kapitel freischalten, Abgaben abhaken.'}
function allAlerts(){
 const out=[];people().filter(p=>p.status!=='raus').forEach(p=>alertsOf(p.id).forEach(a=>out.push({p,a})));
 return out.sort((x,y)=>String(x.a.at).localeCompare(String(y.a.at)));
}
const dlink=a=>`https://discord.com/channels/${GUILD}/${a.ch}/${a.id}`;
function alertCard(al){
 const dc=D.dc||{};
 const st=!dc.on?'Discord-Check ist noch nicht verbunden.':dc.err?'Discord-Check hat ein Problem: '+dc.err:dc.at?'Discord-Check '+(dc.pc?'(über den PC) ':'')+'zuletzt '+seenTxt(dc.at)+'.':'Discord-Check startet gleich.';
 return `<div class="card mt"><h2>${ico(I.alert,al.length?'var(--red)':'var(--ok)')}Du bist dran<span class="r">${al.length?al.length+' neu im Discord':'alles gesehen'}</span></h2>
 ${al.length?`<div class="items">${al.map(({p,a})=>`<div class="item alrt"><span class="dot" style="--c:${col(p)}"></span><span class="t"><b>${esc(p.name)}</b> hat in #${esc(p.channel||'')} gepostet<small>${esc(fmtTs(a.at))}${a.n?' · 📎 '+a.n:''}${a.txt?' · „'+esc(short(a.txt,90))+'“':''}</small></span><span class="acts"><a class="btn g s" href="${esc(dlink(a))}" target="_blank" rel="noopener">Öffnen</a><button class="btn g s" data-a="abest" data-pid="${esc(p.id)}" data-id="${esc(a.id)}">Bestanden …</button><button class="btn s" data-a="seen" data-pid="${esc(p.id)}" data-id="${esc(a.id)}">Gesehen</button></span></div>`).join('')}</div>`:'<p class="empty">Gerade hat niemand etwas Neues gepostet.</p>'}
 <p class="hint">${esc(st)}</p></div>`;
}
function tile(p,i){
 const dim=p.status!=='aktiv',al=alertsOf(p.id),nx=nextStep(p),u=userOf(p.id),wk=weekStats([p.id],monday(today()));
 return `<button class="tile${p.id===sel?' on':''}${dim?' dim':''}" style="--c:${col(p)}" data-a="sel" data-id="${esc(p.id)}" aria-pressed="${p.id===sel}">
 <span class="no">${pad(i+1)}</span>${al.length?'<span class="al" title="Du bist dran"></span>':''}
 ${ico(esc(p.sym),col(p))}<span class="nm">${esc(p.name)}</span>
 ${dim?`<span class="st">${esc(p.status)}</span>`:al.length?`<span class="st me">Du bist dran · ${al.length} neu</span>`:`<span class="st">${esc(nx.text)}</span>`}
 ${dim?'':`<span class="st2">${wk.ja}/${wk.all} Sessions · aktiv ${esc(u?seenTxt(u.seen):'–')}</span><span class="pp">${nowPct(p)} % bestanden</span><span class="pbar"><span style="width:${nowPct(p)}%"></span></span>`}</button>`;
}
function board(){
 const rows=new Map();
 act().forEach(p=>todo(p).forEach(u=>{
  const key=u.ex?(u.ex.g?'g:'+u.ex.g+':'+(u.solo?'':u.t):'x:'+u.id):u.id;
  let r=rows.get(key);
  if(!r){r={t:u.ex?(u.ex.g?'':'Extra für '+p.name+': ')+(u.solo?u.t:u.ex.t+' – '+u.t):u.n,k:u.k,kn:u.kn,o:(u.k==='A'?-1:u.k==='P'?99:CH.findIndex(c=>c[0]===u.k))*1000+rows.size,open:[],done:0,all:0};rows.set(key,r)}
  r.all++;if(isDone(u))r.done++;else r.open.push(p);
 }));
 const list=[...rows.values()].sort((a,b)=>a.o-b.o);
 if(!list.length)return `<div class="card mt"><h2>${ico(I.flask)}Wer hängt wo?</h2><p class="empty">Gerade ist keine Hausaufgabe freigeschaltet.</p></div>`;
 const open=list.reduce((n,r)=>n+r.open.length,0);
 return `<div class="card mt"><h2>${ico(I.flask)}Wer hängt wo?<span class="r">${open} offen</span></h2>${list.map(r=>{const n=r.open.length,w=Math.round(r.done/r.all*100);return `<div class="brow"><div class="bh"><span class="t">${esc(r.t)}<small>${esc(kLabel(r.k))}${r.k==='P'||r.k==='A'?'':' · '+esc(r.kn)}</small></span><span class="n">${n?`<b>${n}</b> offen`:'alle bestanden ✓'} · ${r.done}/${r.all}</span></div><div class="pbar"><span style="width:${w}%"></span></div>${n?`<div class="chips">${r.open.map(p=>`<button class="pc" style="--c:${col(p)}" data-a="sel" data-id="${esc(p.id)}" data-tab="kapitel"><i></i>${esc(p.name)}</button>`).join('')}</div>`:''}</div>`}).join('')}<p class="hint">Name antippen öffnet die Hausaufgaben dieser Person.</p></div>`;
}
function taskGroups(){
 const g=new Map();
 people().forEach(p=>p.extra.forEach(x=>{if(!x.g)return;let r=g.get(x.g);if(!r){r={g:x.g,t:x.t,kap:x.kap,at:x.at||'',n:0,done:0,names:[]};g.set(x.g,r)}r.n++;r.names.push(p.name);const us=units(p,x.kap).filter(u=>u.ex===x);if(us.length&&us.every(isDone))r.done++}));
 return [...g.values()].sort((a,b)=>String(b.at).localeCompare(String(a.at)));
}
function taskCard(){
 const A0=act(),A=A0.concat(people().filter(p=>p.status==='test')),groups=taskGroups(),all=A0.length&&A0.every(p=>taskTo.has(p.id));
 return `<div class="card mt"><h2>${ico(I.plus,'var(--cy2)')}Aufgabe verteilen<span class="r">ohne Frist</span></h2>
 <form data-form="task"><div class="row"><label>Titel<input name="t" placeholder="z. B. Bau eine Kick nach Video 3.1" value="${esc(taskDraft.t)}"></label><label style="flex:0 1 230px">Wo?<select name="kap">${['A',...CH.map(c=>c[0]),'P'].map(k=>`<option value="${esc(k)}"${taskDraft.kap===k?' selected':''}>${esc(k==='A'?'Eigene Liste „Aufgaben von Kevin“':k==='P'?'Eigenes Projekt':'Kap. '+k+' · '+chName(k))}</option>`).join('')}</select></label></div>
 <label class="mt">Beschreibung (freiwillig)<textarea name="txt" style="height:72px">${esc(taskDraft.txt)}</textarea></label>
 <div class="sec">An wen?</div><div class="chips"><button type="button" class="chip${all?' on':''}" data-a="tall">Alle aktiven</button>${A.map(p=>`<button type="button" class="pc${taskTo.has(p.id)?' on':''}" style="--c:${col(p)}" data-a="tto" data-id="${esc(p.id)}" aria-pressed="${taskTo.has(p.id)}"><i></i>${esc(p.name)}</button>`).join('')}</div>
 <button class="btn mt">${taskTo.size?'An '+taskTo.size+' verteilen':'Erst oben Leute auswählen'}</button></form>
 ${groups.length?`<div class="sec">Schon verteilt</div><ul class="list" style="margin-top:0">${groups.map(g=>`<li><span class="txt"><b>${esc(g.t)}</b><small class="lsm">${esc(kLabel(g.kap))} · ${g.done}/${g.n} bestanden · ${esc(g.names.join(', '))}</small></span><button class="btn g s" data-a="tgdel" data-g="${esc(g.g)}">Bei allen löschen</button></li>`).join('')}</ul>`:''}
 </div>`;
}
function nextList(){
 const items=act().filter(p=>!intro(p)).map(p=>`<button class="item" data-a="sel" data-id="${esc(p.id)}"><span class="dot" style="--c:${col(p)}"></span><span class="t">${esc(p.name)} hat sich noch nicht vorgestellt<small>#willkommen-und-start</small></span></button>`);
 act().filter(p=>!(userOf(p.id)||{}).hasPw).forEach(p=>items.push(`<button class="item" data-a="sel" data-id="${esc(p.id)}" data-tab="login"><span class="dot" style="--c:${col(p)}"></span><span class="t">${esc(p.name)} hat noch keinen Login<small>Im Reiter „Login“ ein Startpasswort erzeugen</small></span></button>`));
 return items.length?`<div class="items">${items.join('')}</div>`:'<p class="empty">Gerade nichts offen.</p>';
}
function nexus(p){
 const W=340,H=276,cx=170,cy=126,c=col(p);
 const nodes=THEMES.map(([id,name],i)=>{const a=(-90+i*60)*Math.PI/180,n=p.notes.filter(x=>(x.th||'sonst')===id).length;return{id,name,n,x:cx+Math.cos(a)*118,y:cy+Math.sin(a)*86,r:17+Math.min(n,4)*2.5,i}});
 return `<svg class="nexus" viewBox="0 0 ${W} ${H}" style="--c:${c}" role="group" aria-label="Notizen nach Themen">
 ${nodes.map(n=>`<line x1="${cx}" y1="${cy}" x2="${n.x.toFixed(1)}" y2="${n.y.toFixed(1)}"/>`).join('')}
 <g class="ct"><circle cx="${cx}" cy="${cy}" r="34"/><text x="${cx}" y="${cy+7}">${esc(p.sym)}</text></g>
 ${nodes.map(n=>`<g class="nd${n.n?'':' none'}${selTh===n.id?' on':''}" style="animation-delay:-${(n.i*.9).toFixed(1)}s" data-a="th" data-th="${n.id}" tabindex="0" role="button" aria-label="${esc(n.name)}: ${n.n} Notizen"><circle cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r}"/><text class="n" x="${n.x.toFixed(1)}" y="${(n.y+4.5).toFixed(1)}">${n.n}</text><text class="lb" x="${n.x.toFixed(1)}" y="${(n.y+n.r+14).toFixed(1)}">${esc(n.name)}</text></g>`).join('')}
 </svg>`;
}
const thName=id=>(THEMES.find(t=>t[0]===id)||THEMES[5])[1];
function noteLi(p,n){return `<li><span class="d">${esc(fmt(n.d))}</span><span class="txt">${esc(n.t)}</span><span class="chip">${esc(thName(n.th))}</span><button class="btn g s" data-a="ndel" data-pid="${esc(p.id)}" data-id="${esc(n.id)}">Löschen</button></li>`}
const sortedNotes=p=>p.notes.slice().sort((a,b)=>String(b.d).localeCompare(String(a.d)));
function checklist(p){
 const t=todo(p),c=col(p),pc=nowPct(p),done=t.filter(isDone).length;
 let h='',last='';
 t.forEach(u=>{const g=u.k==='P'?'Eigenes Projekt':u.k==='A'?'Aufgaben von Kevin':'Kap. '+u.k+' · '+u.kn;if(g!==last){h+=`<div class="sec">${esc(g)}</div>`;last=g}h+=stepRow(p,u,'admin')});
 return `<div class="card" style="--c:${c}"><h2>${ico(I.book,c)}Was gerade zu tun ist<span class="r">${done}/${t.length}</span></h2>
 <div class="nowp"><b>${pc} %</b><span>von allem, was gerade freigeschaltet ist</span></div>
 <div class="pbar big"><span style="width:${pc}%"></span></div>
 ${t.length?h:'<p class="empty">Gerade ist noch keine Hausaufgabe freigeschaltet.</p>'}</div>`;
}
function tabUebersicht(p){
 const al=alertsOf(p.id),nx=nextStep(p),c=col(p);
 let who=al.map(a=>`<div class="item"><span class="dot" style="--c:var(--red)"></span><span class="t">Du bist dran: neuer Post in #${esc(p.channel||'')}<small>${esc(fmtTs(a.at))}${a.txt?' · „'+esc(short(a.txt,70))+'“':''}</small></span><span class="acts"><a class="btn g s" href="${esc(dlink(a))}" target="_blank" rel="noopener">Öffnen</a><button class="btn s" data-a="seen" data-pid="${esc(p.id)}" data-id="${esc(a.id)}">Gesehen</button></span></div>`).join('');
 who+=`<div class="item"><span class="dot" style="--c:${c}"></span><span class="t">${nx.u?esc(p.name)+' ist dran':'Gerade nichts offen'}${nx.u?`<small>${esc(kLabel(nx.k))}${nx.k==='A'||nx.k==='P'?'':' · '+esc(nx.name)}</small>`:''}<br>${esc(nx.text)}</span>${nx.u?`<button class="btn g s" data-a="step" data-pid="${esc(p.id)}" data-id="${esc(nx.u.id)}">Bestanden</button>`:''}</div>`;
 const rows=CH.filter(([k])=>eff(p,k)!=='gesperrt').map(([k,name])=>{const us=units(p,k),st=eff(p,k);return `<div class="item"><span class="t">Kap. ${esc(k)} · ${esc(name)}</span>${us.length?`<span class="cd">${us.filter(isDone).length}/${us.length}</span>`:''}<span class="chip ${st}">${st}</span></div>`}).join('');
 const facts=[['Woher',p.ort],['DAW',p.daw],['Psy-Stil',p.stil],['Ziel',p.ziel]].filter(f=>f[1]);
 const last=sortedNotes(p).slice(0,2),wk=weekStats([p.id],monday(today()));
 return checklist(p)+`<div class="grid mt">
 <div class="card"><h2>${ico(I.alert,al.length?'var(--red)':c)}Wer ist dran?</h2><div class="items">${who}</div></div>
 <div class="card" style="--c:${c}"><h2>${ico(I.book,c)}Fortschritt<span class="r">${pct(p)} %</span></h2><div class="pbar" style="background:var(--item);margin-bottom:8px"><span style="width:${pct(p)}%"></span></div><div class="items">${rows||'<p class="empty">Noch kein Kapitel frei.</p>'}</div><button class="btn g mt" data-a="tab" data-tab="kapitel">Alle Steps öffnen</button></div>
 <div class="card"><h2>${ico(I.cal,c)}Sessions<span class="r">${wk.ja}/${wk.all} diese Woche</span></h2><p class="empty">Zuletzt aktiv: ${esc(seenTxt((userOf(p.id)||{}).seen))}</p><button class="btn g mt" data-a="tab" data-tab="kalender">Kalender öffnen</button></div>
 <div class="card"><h2>${ico(I.user,c)}Kurzprofil</h2>${facts.length?`<dl>${facts.map(f=>`<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>`:'<p class="empty">Noch nichts eingetragen.</p>'}<button class="btn g mt" data-a="tab" data-tab="profil">Profil öffnen</button></div>
 <div class="card"><h2>${ico(I.note,c)}Letzte Notizen<span class="r">${p.notes.length}</span></h2>${last.length?`<ul class="list" style="margin-top:0">${last.map(n=>`<li><span class="d">${esc(fmt(n.d))}</span><span class="txt">${esc(n.t)}</span></li>`).join('')}</ul>`:'<p class="empty">Noch keine Notizen.</p>'}<button class="btn g mt" data-a="tab" data-tab="notizen">Notizen und Nexus öffnen</button></div>
 </div>`;
}
function tabKapitel(p){
 const open=CH.filter(([k])=>eff(p,k)!=='gesperrt'||units(p,k).length);
 return `<div class="card"><h2>${ico(I.book)}Kapitel freischalten</h2><div class="ftabs">${CH.map(([k,name])=>{const st=eff(p,k);return `<button class="${st}" data-a="kap" data-pid="${esc(p.id)}" data-k="${esc(k)}">${esc(k)} ${esc(name)}<small>${st}</small></button>`}).join('')}</div>
 <p class="hint">Antippen schaltet ein Kapitel frei oder wieder zu. „läuft“ und „fertig“ ergeben sich von selbst aus den Haken. Verklickt? Unten erscheint „Rückgängig“.</p></div>
 ${chapterCard(p,'A','','admin')}
 ${open.map(([k,name])=>chapterCard(p,k,name,'admin')).join('')}
 ${chapterCard(p,'P','','admin')}`;
}
function tabNotizen(p){
 const c=col(p),thNotes=selTh?sortedNotes(p).filter(n=>(n.th||'sonst')===selTh):[];
 return `<div class="grid">
 <div class="card"><h2>${ico(I.net,c)}Nexus<span class="r">Thema antippen</span></h2>${nexus(p)}
  ${selTh?`<div class="sec">${esc(thName(selTh))} · ${thNotes.length}</div>${thNotes.length?`<ul class="list" style="margin-top:0">${thNotes.map(n=>noteLi(p,n)).join('')}</ul>`:'<p class="empty">Zu diesem Thema gibt es noch keine Notiz.</p>'}`:'<p class="hint" style="text-align:center">Tippe auf ein Thema, dann stehen hier die Notizen dazu.</p>'}</div>
 <div class="card"><h2>${ico(I.note,c)}Neue Notiz<span class="r">nur für dich</span></h2>
  <form data-form="note" data-pid="${esc(p.id)}"><textarea name="t" placeholder="Was ist dir bei ${esc(p.name)} aufgefallen?">${esc(drafts[p.id]||'')}</textarea>
  <div class="sec" style="margin-top:12px">Thema</div><div class="chips">${THEMES.map(([id,name])=>`<button type="button" class="chip${noteTh===id?' on':''}" data-a="nth" data-th="${id}">${esc(name)}</button>`).join('')}</div>
  <button class="btn mt">Notiz speichern</button></form></div>
 </div>
 <div class="card mt"><h2>${ico(I.note,c)}Alle Notizen<span class="r">${p.notes.length}</span></h2>${p.notes.length?`<ul class="list" style="margin-top:0">${sortedNotes(p).map(n=>noteLi(p,n)).join('')}</ul>`:'<p class="empty">Noch keine Notizen.</p>'}</div>`;
}
function tabProfil(p){
 const c=col(p);
 if(!edit){
  const links=String(p.links||'').split('\n').map(s=>s.trim()).filter(Boolean).map(s=>s.startsWith('https://')?`<a href="${esc(s)}" target="_blank" rel="noopener">${esc(s.replace('https://',''))}</a>`:esc(s)).join('');
  const rows=PF.filter(f=>p[f[0]]).map(f=>`<div><dt>${esc(f[1])}</dt><dd>${f[0]==='links'?links:esc(p[f[0]])}</dd></div>`).join('');
  return `<div class="card"><h2>${ico(I.user,c)}Profil<span class="r"><button class="btn s" data-a="edit">Bearbeiten</button></span></h2>
  <div class="chips" style="margin-bottom:16px"><span class="chip">Status: ${esc(p.status)}</span><span class="chip">Kanal: ${esc(p.sicht==='offen'?'noch offen':p.sicht||'–')}</span><span class="chip">Eigenes Projekt: ${esc(p.projekt||'–')}</span><span class="chip">Discord: ${esc(p.discord||'–')}</span><span class="chip">#${esc(p.channel||'–')}</span></div>
  ${rows?`<dl>${rows}</dl>`:'<p class="empty">Noch nichts eingetragen. Über „Bearbeiten“ kannst du das Profil ausfüllen.</p>'}
  <p class="hint">Das Profil sieht nur du, nicht ${esc(p.name)}.</p></div>`;
 }
 const opt=(arr,v)=>(arr.includes(v)||!v?arr:[v,...arr]).map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('');
 const f=(k,l,ta)=>`<label>${l}${ta?`<textarea data-f="${k}" data-pid="${esc(p.id)}">${esc(p[k])}</textarea>`:`<input data-f="${k}" data-pid="${esc(p.id)}" value="${esc(p[k])}">`}</label>`;
 return `<div class="card"><h2>${ico(I.user,c)}Profil bearbeiten<span class="r"><button class="btn s" data-a="edit">Fertig</button></span></h2>
 <div class="sec">Stammdaten</div>
 <div class="fields">${f('name','Name / Artist')}${f('sym','Kürzel')}<label>Status<select data-f="status" data-pid="${esc(p.id)}">${opt(ST,p.status)}</select></label><label>Kanal<select data-f="sicht" data-pid="${esc(p.id)}">${opt(['offen','öffentlich','privat'],p.sicht)}</select></label><label>Eigenes Projekt<select data-f="projekt" data-pid="${esc(p.id)}">${opt(['unklar','hat eins','keins'],p.projekt)}</select></label>${f('discord','Discord-Name')}${f('channel','Discord-Kanal')}</div>
 <div class="sec">Farbe</div><div class="sws">${COLORS.map((x,i)=>`<button class="sw${p.color===i?' on':''}" style="--c:${x}" data-a="col" data-pid="${esc(p.id)}" data-i="${i}" aria-label="Farbe ${i+1}" aria-pressed="${p.color===i}"></button>`).join('')}</div>
 <div class="sec">Profil</div>
 <div class="prof">${f('ort','Woher')}${f('seit','Produziert seit')}${f('daw','DAW')}${f('plugins','Lieblings-Synths / Plugins')}${f('stil','Psy-Stil')}${f('vorbilder','Vorbilder')}${f('ziel','Ziel im Mentoring',1)}${f('links','Links (eine pro Zeile)',1)}</div>
 <div class="row mt"><button class="btn" data-a="edit">Fertig</button><button class="btn g" data-a="delp" data-pid="${esc(p.id)}">${esc(p.name)} entfernen</button></div></div>`;
}
function tabLogin(p){
 const u=userOf(p.id)||{};
 return `<div class="card"><h2>${ico(I.key,col(p))}Login von ${esc(p.name)}</h2>
 <dl><div><dt>Rang</dt><dd>${esc(ROLE_N[u.role]||'Reagenz')}</dd></div><div><dt>Login</dt><dd>${u.hasPw?(u.off?'ausgeschaltet':'aktiv'):'noch kein Passwort'}</dd></div><div><dt>Zuletzt aktiv</dt><dd>${esc(seenTxt(u.seen))}</dd></div></dl>
 <div class="row mt"><button class="btn" data-a="pwnew" data-uid="${esc(p.id)}" data-has="${u.hasPw?1:''}">${u.hasPw?'Neues Startpasswort':'Startpasswort erzeugen'}</button>${u.hasPw?`<button class="btn g" data-a="loginTog" data-uid="${esc(p.id)}" data-v="${u.off?1:0}">${u.off?'Login einschalten':'Login ausschalten'}</button>`:''}</div>
 <p class="hint">Das Passwort siehst du nur einmal. Schick es ${esc(p.name)} selbst, zum Beispiel als Discord-Nachricht. Unter „Konto“ kann ${esc(p.name)} es danach ändern.</p></div>`;
}
const ATABS=[['uebersicht','Übersicht'],['kapitel','Kapitel & Steps'],['rueckblick','Rückblick'],['kalender','Kalender'],['notizen','Notizen'],['profil','Profil'],['login','Login']];
function person(p){
 if(!p)return'';
 if(!ATABS.some(x=>x[0]===tab))tab='uebersicht';
 const al=alertsOf(p.id),nx=nextStep(p),c=col(p);
 const body=tab==='kapitel'?tabKapitel(p):tab==='rueckblick'?jView(p,'admin'):tab==='kalender'?calView(p.id)+statsCard(p.id):tab==='notizen'?tabNotizen(p):tab==='profil'?tabProfil(p):tab==='login'?tabLogin(p):tabUebersicht(p);
 return `<section id="person" data-pid="${esc(p.id)}" class="mt" style="scroll-margin-top:76px">
 <div class="card" style="--c:${c}"><div class="who">${ico(esc(p.sym),c)}<div style="flex:1"><h3>${esc(p.name)}</h3><p>Discord: ${esc(p.discord||'–')} · #${esc(p.channel||'–')} · ${esc(p.status)} · aktiv ${esc(seenTxt((userOf(p.id)||{}).seen))}</p></div></div>
 ${al.length?`<div class="turn me">Du bist dran: ${al.length} neuer Post${al.length>1?'s':''} in #${esc(p.channel||'')}<small>${esc(fmtTs(al[0].at))}${al[0].txt?' · „'+esc(short(al[0].txt,80))+'“':''}</small></div>`:`<div class="turn">${nx.u?esc(p.name)+' ist dran':'Gerade nichts offen'}<small>${esc(nx.text)}</small></div>`}
 </div>
 <div class="tabs" role="tablist">${ATABS.map(([id,name])=>`<button role="tab" aria-selected="${tab===id}" class="${tab===id?'on':''}" data-a="tab" data-tab="${id}">${esc(name)}</button>`).join('')}</div>
 ${body}</section>`;
}
function viewAdmin(){
 fixSel();
 const A=act(),O=people().filter(p=>p.status!=='aktiv'),al=allAlerts(),wk=weekStats(A.map(p=>p.id),monday(today()));
 return `<div class="main">${topbar()}
 <section class="hero"><div class="hlab">Masterboard · Catalystik Synthesis</div><h1>Wer steht wo?</h1><p>${phase()}</p>
  <div class="kpis"><div class="kpi"><small>Aktiv</small><b>${A.length}</b></div><div class="kpi${al.length?' warn':''}"><small>Du bist dran</small><b>${al.length}</b></div><div class="kpi"><small>Sessions diese Woche</small><b>${wk.ja}/${wk.all}</b></div></div></section>
 ${alertCard(al)}
 ${board()}
 <div class="card mt"><h2>${ico(I.flask)}Reagenzien<span class="r">antippen für Details</span></h2>${A.length?`<div class="tiles">${A.map(tile).join('')}</div>`:'<p class="empty">Noch keine aktiven Teilnehmer.</p>'}</div>
 <div class="card mt"><h2>${ico(I.alert,'var(--yel)')}Als Nächstes</h2>${nextList()}</div>
 ${person(P(sel))}
 ${calAllCard()}
 ${taskCard()}
 <div class="card mt"><h2>${ico(I.pause,'var(--mu2)')}Wartet, pausiert, raus oder Test</h2>${O.length?`<div class="tiles">${O.map((p,i)=>tile(p,A.length+i)).join('')}</div>`:'<p class="empty">Niemand.</p>'}
  <form class="row mt" data-form="add"><label>Neuer Teilnehmer<input name="n" placeholder="Name"></label><label style="flex:0 1 110px">Kürzel<input name="s" maxlength="3" placeholder="Ax"></label><button class="btn">Hinzufügen</button></form></div>
 <p class="ver">Catalystik Synthesis ${VER}</p></div>`;
}

/* ---------- Rendern ---------- */
function view(){
 if(!D)return token?`<div class="main"><p class="load">Lädt …</p></div>`:viewLogin();
 const r=ME().role;
 return r==='admin'?viewAdmin():r==='mentor'?viewMentor():viewReagenz();
}
let needRender=false,pressing=false;
function render(){
 needRender=false;
 const y=window.scrollY;root.style.minHeight=root.offsetHeight+'px';
 root.innerHTML=view();
 window.scrollTo(0,y);
 requestAnimationFrame(()=>{root.style.minHeight=''});
}
const typing=()=>{const a=document.activeElement;return !!a&&(root.contains(a)||sheetEl.contains(a))&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)};
function softRender(){if(typing()||pressing)needRender=true;else render()}
const flushRender=()=>{if(needRender&&!typing()&&!pressing)render()};
function setSync(s){sync=s;const b=document.getElementById('sync');if(b){b.className='tb '+s;b.querySelector('span').textContent=SYNC[s]}}
function toast(msg,undoObj){
 undo=undoObj||null;
 toastEl.innerHTML=`<span>${esc(msg)}</span>${undoObj?'<button class="btn s" data-a="undo">Rückgängig</button>':'<span style="width:6px"></span>'}`;
 toastEl.classList.add('on');clearTimeout(toastTm);toastTm=setTimeout(()=>{toastEl.classList.remove('on');undo=null},undoObj?8000:3500);
}
function doUndo(){if(!undo)return;const u=undo;undo=null;toastEl.classList.remove('on');send(u.ops,{local:u.local,label:'Zurückgenommen.'})}

/* ---------- Fenster ---------- */
function sheet(html){sheetEl.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;sheetEl.classList.add('on')}
function closeSheet(){sheetEl.classList.remove('on');sheetEl.innerHTML=''}
function applySkin(){document.documentElement.dataset.skin=skin;ls.set('cs-skin',skin)}
function skinSheet(){sheet(`<h2>Skin wählen<button class="btn g s" data-a="sheetClose">Schließen</button></h2>${SKINS.map(([id,name,desc,pv])=>`<button class="skin${skin===id?' on':''}" data-a="skin" data-id="${id}"><span class="pv">${pv.map(c=>`<i style="background:${c}"></i>`).join('')}</span><span>${esc(name)}<small>${esc(desc)}</small></span></button>`).join('')}<p class="hint">${D?'Der Skin gilt auf allen deinen Geräten.':'Gilt auf diesem Gerät.'}</p>`)}
function acctSheet(){const me=ME();sheet(`<h2>${esc(me.name)}<button class="btn g s" data-a="sheetClose">Schließen</button></h2><p class="hint" style="margin-top:0">Rang: ${esc(ROLE_N[me.role]||'')}${me.kap?' · Kapitel '+esc(me.kap):''}</p>${kontoCard()}`)}
function pwSheet(name,pw){
 const link=C.URL||location.origin+location.pathname;
 sheet(`<h2>Startpasswort für ${esc(name)}<button class="btn g s" data-a="sheetClose">Schließen</button></h2>
 <p class="hint" style="margin-top:0">Du siehst es nur jetzt. Kopier den Text und schick ihn ${esc(name)} selbst.</p>
 <textarea readonly id="pwtxt" style="height:120px">Hi ${esc(name)}! Dein Catalystik-Board: ${esc(link)}\nTipp auf deinen Namen, Passwort: ${esc(pw)}\nUnter „Konto“ kannst du es ändern.</textarea>
 <button class="btn mt" data-a="copyPw">Text kopieren</button><div id="copyOut"></div>`);
}
function usersSheet(){
 const us=(D.users||[]).slice().sort((a,b)=>(a.role===b.role?0:a.role==='admin'?-1:b.role==='admin'?1:a.role==='mentor'?-1:b.role==='mentor'?1:0)||String(nameOf(a)).localeCompare(nameOf(b)));
 sheet(`<h2>Zugänge<button class="btn g s" data-a="sheetClose">Schließen</button></h2>
 <p class="hint" style="margin-top:0">Admin darf alles. Mentor sieht und bewertet nur sein Kapitel. Reagenz sieht nur seine eigene Seite.</p>
 <ul class="list">${us.map(u=>`<li><span class="txt"><b>${esc(nameOf(u))}</b><small class="lsm">${esc(ROLE_N[u.role]||'')}${u.kap?' · Kap. '+esc(u.kap):''} · ${u.hasPw?(u.off?'Login aus':'Login aktiv'):'kein Passwort'} · aktiv ${esc(seenTxt(u.seen))}</small></span>
  ${u.role==='mentor'?`<select data-a2="mkap" data-uid="${esc(u.id)}" aria-label="Kapitel">${CH.map(([k,n])=>`<option value="${esc(k)}"${u.kap===k?' selected':''}>Kap. ${esc(k)}</option>`).join('')}</select>`:''}
  <button class="btn g s" data-a="pwnew" data-uid="${esc(u.id)}" data-has="${u.hasPw?1:''}">${u.hasPw?'Neues Passwort':'Passwort erzeugen'}</button>
  ${u.role!=='reagenz'&&u.id!==ME().id?`<button class="btn g s" data-a="udel" data-uid="${esc(u.id)}">Löschen</button>`:''}</li>`).join('')}</ul>
 <div class="sec">Mentor oder Admin dazu</div>
 <form data-form="uadd" class="row"><label>Name<input name="n" placeholder="z. B. Mirror World"></label><label style="flex:0 1 90px">Kürzel<input name="s" maxlength="3" placeholder="Mw"></label><label style="flex:0 1 130px">Rang<select name="role"><option value="mentor">Mentor</option><option value="admin">Admin</option></select></label><label style="flex:0 1 130px">Kapitel<select name="kap">${CH.map(([k])=>`<option value="${esc(k)}"${k==='8'?' selected':''}>Kap. ${esc(k)}</option>`).join('')}</select></label><button class="btn">Anlegen</button></form>`);
}
const nameOf=u=>{const p=P(u.id);return p?p.name:u.name||u.id};
function bestSheet(p,aid){
 const open=todo(p).filter(u=>!isDone(u));
 sheet(`<h2>Was hat ${esc(p.name)} abgegeben?<button class="btn g s" data-a="sheetClose">Schließen</button></h2>
 <p class="hint" style="margin-top:0">Antippen = bestanden. Die Meldung ist danach weg.</p>
 ${open.length?open.map(u=>`<button class="step" data-a="abest2" data-pid="${esc(p.id)}" data-id="${esc(u.id)}" data-aid="${esc(aid)}"><span class="bx"></span><span class="t">${esc(u.ex&&!u.solo?u.ex.t+': '+u.n:u.n)}<small>${esc(kLabel(u.k))}${u.k==='A'||u.k==='P'?'':' · '+esc(u.kn)}</small></span></button>`).join(''):'<p class="empty">Es ist nichts mehr offen.</p>'}
 <button class="btn g mt" data-a="seen" data-pid="${esc(p.id)}" data-id="${esc(aid)}" data-close="1">Nur „gesehen“</button>`);
}
const vids=()=>Object.keys(TPL()).flatMap(k=>TPL()[k].map(b=>b.id)).join(', ');
const JOBS={
 steps:()=>'Steps einpflegen: Schau im Vault nach neu freigegebenen Videos und Skripten aus der Schnitt-Fabrik (Catalystik Synthesis Mentoring) und trag die neuen Hausaufgaben als Steps ins Board „Catalystik Synthesis“ ein (Werkzeug: Claude-Master\\Catalystik-Board\\werkzeuge\\board.py). Schon drin sind: '+vids()+'.',
 vault:()=>'Teilnehmer sichern: Übertrag den aktuellen Stand aus dem Board „Catalystik Synthesis“ (Steps, Notizen, Profil, Sessions) in die Vault-Notizen im Ordner Mentoring/Teilnehmer (Werkzeug: Claude-Master\\Catalystik-Board\\werkzeuge\\board.py).',
 stand:()=>'Board-Stand: Lies den Stand aus dem Board „Catalystik Synthesis“ (Claude-Master\\Catalystik-Board\\werkzeuge\\board.py) und sag mir kurz, wer wo hängt, wer seine Sessions macht und wo ich dran bin.'
};
function claudeSheet(){sheet(`<h2>Für Claude<button class="btn g s" data-a="sheetClose">Schließen</button></h2>
 <p class="hint" style="margin-top:0">Die Knöpfe kopieren einen fertigen Start-Text. Den fügst du im Chat mit Claude ein.</p>
 <button class="skin" data-a="copy" data-job="steps"><span>Neue Hausaufgaben einpflegen<small>Holt neue Videos und Hausaufgaben aus der Schnitt-Fabrik als Steps</small></span></button>
 <button class="skin" data-a="copy" data-job="stand"><span>Wie stehen alle?<small>Claude fasst zusammen, wer hängt und wo du dran bist</small></span></button>
 <button class="skin" data-a="copy" data-job="vault"><span>Teilnehmer in den Vault sichern<small>Schreibt Steps, Notizen, Profil und Sessions in die Vault-Notizen</small></span></button>
 <div id="copyOut" class="mt"></div>`)}
function copyText(text){
 const o=document.getElementById('copyOut');
 const fail=()=>{if(!o)return;o.innerHTML='<p class="hint">Kopieren ging hier nicht automatisch. Markier den Text und kopier ihn selbst:</p><textarea readonly></textarea>';const ta=o.querySelector('textarea');ta.value=text;ta.focus();ta.select()};
 const ok=()=>{if(o)o.innerHTML='<p class="hint">Kopiert.</p>'};
 try{navigator.clipboard.writeText(text).then(ok,fail)}catch(e){fail()}
}

/* ---------- Bedienung ---------- */
function armed(t,txt){if(t.dataset.armed)return true;t.dataset.armed='1';t.classList.add('armed');t.textContent=txt||'Wirklich löschen?';return false}
function sesLocal(pid,id,fn){const l=calOf(pid),s=l.find(x=>x.id===id);if(s)fn(s,l)}
function stepTap(p,id,extra){
 const s=findStep(p,id);if(!s)return;
 const on=!isDone({st:s.get()}),al=alertsOf(p.id);
 const ops=[{o:'step',pid:p.id,sid:id,v:on,clr:on&&al.length&&!extra?1:0}];
 if(ME().role==='mentor'){send(ops,{local:()=>s.set(on?{s:'ok',d:today()}:null),label:on?'Bestanden.':'Wieder offen.',undo:{ops:[{o:'step',pid:p.id,sid:id,v:!on}],local:()=>s.set(on?null:{s:'ok',d:today()})}});return}
 const snapA=clone(al);
 change(p,ops,()=>{s.set(on?{s:'ok',d:today()}:null);if(on&&al.length&&!extra)D.alerts[p.id]=al.slice(1)},on?'Bestanden.':'Wieder offen.');
 if(on&&snapA.length&&!extra&&undo){const u=undo;undo={ops:u.ops.concat([{o:'alerts+',pid:p.id,list:snapA.slice(0,1)}]),local:()=>{u.local();D.alerts[p.id]=snapA}}}
}
document.addEventListener('click',e=>{
 if(e.target===sheetEl){closeSheet();return}
 const t=e.target.closest('[data-a]');if(!t)return;
 const a=t.dataset.a;
 const p=t.dataset.pid?P(t.dataset.pid):(t.closest('#person')?P(t.closest('#person').dataset.pid):ME().role==='reagenz'?people()[0]:P(sel));
 switch(a){
  case 'sheetClose':closeSheet();return;
  case 'skinOpen':skinSheet();return;
  case 'skin':skin=t.dataset.id;applySkin();if(D&&token){D.me.skin=skin;send([{o:'skin',v:skin}])}skinSheet();return;
  case 'undo':doUndo();return;
  case 'lsel':{const u=(loginUsers||[]).find(x=>x.id===t.dataset.id);if(u)loginSheet(u);return}
  case 'logout':for(const w in calS)calS[w]={m:monthOf(today()),s:today(),p:''};logout(false);return;
  case 'retry':if(token)boot();return;
  case 'acctOpen':acctSheet();return;
  case 'claudeOpen':claudeSheet();return;
  case 'usersOpen':usersSheet();return;
  case 'copy':copyText(JOBS[t.dataset.job]());return;
  case 'copyPw':{const ta=document.getElementById('pwtxt');if(ta)copyText(ta.value);return}
  case 'tab':tab=t.dataset.tab;edit=false;addDay='';sesEdit='';calS.me.p='';render();return;
  case 'sel':{const same=sel===t.dataset.id;sel=t.dataset.id;edit=false;selTh=null;selJ='';addDay='';sesEdit='';calS.me.p='';tab=t.dataset.tab||(same?tab:'uebersicht');if(t.dataset.d)calS.me={m:monthOf(t.dataset.d),s:t.dataset.d,p:t.dataset.d};try{history.replaceState(null,'','#'+encodeURIComponent(sel))}catch(x){}render();const s=document.getElementById('person');if(s){const r=s.getBoundingClientRect();if(!same||t.dataset.tab||r.top>innerHeight*.6||r.bottom<80)s.scrollIntoView({block:'start',behavior:reduced()?'auto':'smooth'})}return}
  case 'cm':calMove(t.dataset.w,+t.dataset.n);render();return;
  case 'ctoday':calS[t.dataset.w]={m:monthOf(today()),s:today(),p:''};addDay='';sesEdit='';render();return;
  case 'cday':{const c=calS[t.dataset.w],d=t.dataset.d;sesEdit='';if(t.dataset.w==='me')addDay=c.p===d?d:'';c.s=c.p=d;render();return}
  case 'cgo':{const d=t.dataset.d;calS[t.dataset.w]={m:monthOf(d),s:d,p:d};addDay='';sesEdit='';render();return}
  case 'addSes':addDay=t.dataset.d;sesEdit='';render();return;
  case 'sesOhne':{const f=t.closest('form');f.elements.von.value='';f.elements.bis.value='';f.requestSubmit();return}
  case 'addX':addDay='';render();return;
  case 'sesEdit':sesEdit=t.dataset.id;addDay='';render();return;
  case 'sesEditX':sesEdit='';render();return;
  case 'sesSt':{const pid=t.dataset.pid,id=t.dataset.id;sesLocal(pid,id,s=>{const old={st:s.st,m:s.m},v=s.st===t.dataset.v?'':t.dataset.v;send([{o:'ses',pid,id,patch:{st:v,m:v==='ja'?s.m:0}}],{local:()=>{s.st=v;if(v!=='ja')s.m=0},label:v==='ja'?'Gemacht! Wie war sie?':v==='nein'?'Als ausgefallen eingetragen.':'Zurückgesetzt.',undo:{ops:[{o:'ses',pid,id,patch:old}],local:()=>{s.st=old.st;s.m=old.m}}})});return}
  case 'sesMood':{const pid=t.dataset.pid,id=t.dataset.id,m=+t.dataset.m;sesLocal(pid,id,s=>{const v=s.m===m?0:m;send([{o:'ses',pid,id,patch:{m:v}}],{local:()=>{s.m=v}})});return}
  case 'sesDel':{const pid=t.dataset.pid,id=t.dataset.id;sesLocal(pid,id,(s,l)=>{const copy=clone(s);send([{o:'ses-',pid,id}],{local:()=>{const i=l.indexOf(s);if(i>=0)l.splice(i,1)},label:'Session gelöscht.',undo:{ops:[{o:'ses+',pid,s:copy}],local:()=>{calOf(pid).push(copy)}}})});return}
  case 'tplSave':{const pid=t.dataset.pid,mon=monday(calS.me.s),end=addDays(mon,6),tpl=calOf(pid).filter(s=>s.von&&s.d>=mon&&s.d<=end).map(s=>({wd:((parse(s.d).getDay()+6)%7)+1,von:s.von,bis:s.bis}));const old=clone(tplOf(pid));send([{o:'ctpl',pid,tpl}],{local:()=>{D.ctpl=D.ctpl||{};D.ctpl[pid]=tpl},label:'Als Vorlage gespeichert.',undo:{ops:[{o:'ctpl',pid,tpl:old}],local:()=>{D.ctpl[pid]=old}}});return}
  case 'tplFill':{const pid=t.dataset.pid;send([{o:'ctplfill',pid,mon:monday(calS.me.s)}],{after:r=>toast(r[0]&&r[0].n?(r[0].n===1?'1 Session':r[0].n+' Sessions')+' aus der Vorlage eingetragen.':'Die Woche hatte schon alles aus der Vorlage.')});return}
 }
  if(a==='jsel'){selJ=t.dataset.th;render();return}
 if(!D||!p)return;
 switch(a){
  case 'th':selTh=selTh===t.dataset.th?null:t.dataset.th;render();return;
  case 'nth':noteTh=t.dataset.th;render();return;
  case 'edit':edit=!edit;render();return;
  case 'step':stepTap(p,t.dataset.id);return;
  case 'vw':{const id=t.dataset.id,old=p.vw[id],nv=!old;send([{o:'vw',pid:p.id,vid:id,v:nv}],{local:()=>{if(nv)p.vw[id]=today();else delete p.vw[id]},label:nv?'Video als geguckt markiert.':'Haken entfernt.',undo:{ops:[{o:'vw',pid:p.id,vid:id,v:!nv}],local:()=>{if(old)p.vw[id]=old;else delete p.vw[id]}}});return}
  case 'kap':{const k=t.dataset.k,man=p.kap[k]||'gesperrt',nv=man==='gesperrt'?'frei':'gesperrt';change(p,[{o:'kap',pid:p.id,k,v:nv}],()=>{p.kap[k]=nv},'Kap. '+k+' ist jetzt '+(nv==='frei'?'frei':'gesperrt')+'.');return}
  case 'col':{const i=+t.dataset.i;change(p,[{o:'field',pid:p.id,f:'color',v:i}],()=>{p.color=i},false);return}
  case 'xdel':if(armed(t))change(p,[{o:'task-',pid:p.id,id:t.dataset.id}],()=>{p.extra=p.extra.filter(x=>x.id!==t.dataset.id)},'Aufgabe gelöscht.');return;
  case 'ndel':if(armed(t))change(p,[{o:'note-',pid:p.id,id:t.dataset.id}],()=>{p.notes=p.notes.filter(x=>x.id!==t.dataset.id)},'Notiz gelöscht.');return;
  case 'delp':if(armed(t)){const pid=p.id;send([{o:'person-',pid}],{local:()=>{D.people=D.people.filter(x=>x.id!==pid);edit=false;fixSel()},label:p.name+' entfernt.',undo:{ops:[{o:'restore',pid}]}})}return;
  case 'seen':{const pid=p.id,id=t.dataset.id,old=clone(alertsOf(pid)),gone=old.filter(x=>x.id===id);send([{o:'seen',pid,id}],{local:()=>{D.alerts[pid]=old.filter(x=>x.id!==id)},label:'Als gesehen markiert.',undo:{ops:[{o:'alerts+',pid,list:gone}],local:()=>{D.alerts[pid]=old}}});if(t.dataset.close)closeSheet();return}
  case 'abest':bestSheet(p,t.dataset.id);return;
  case 'abest2':{const s=findStep(p,t.dataset.id),aid=t.dataset.aid,old=clone(alertsOf(p.id));if(!s)return;closeSheet();change(p,[{o:'step',pid:p.id,sid:t.dataset.id,v:true},{o:'seen',pid:p.id,id:aid}],()=>{s.set({s:'ok',d:today()});D.alerts[p.id]=old.filter(x=>x.id!==aid)},'Bestanden.');if(undo){const u=undo;undo={ops:u.ops.concat([{o:'alerts+',pid:p.id,list:old.filter(x=>x.id===aid)}]),local:()=>{u.local();D.alerts[p.id]=old}}}return}
 }
 if(!isAdmin())return;
 switch(a){
  case 'tall':{const A=act();if(A.every(q=>taskTo.has(q.id)))taskTo.clear();else A.forEach(q=>taskTo.add(q.id));render();return}
  case 'tto':{const id=t.dataset.id;if(taskTo.has(id))taskTo.delete(id);else taskTo.add(id);render();return}
  case 'tgdel':if(armed(t,'Bei allen löschen?')){const g=t.dataset.g;send([{o:'taskg-',g}],{local:()=>people().forEach(q=>{q.extra=q.extra.filter(x=>x.g!==g)}),label:'Aufgabe bei allen gelöscht.'})}return;
  case 'jedit':{const e=jrOf(p.id).find(x=>x.id===t.dataset.id);if(!e)return;jDrafts[p.id]={id:e.id,th:e.th,d:e.d,t:e.t,a:e.a||'',m:e.m?`https://discord.com/channels/${GUILD}/${e.m}`:''};render();const f=document.getElementById('jform');if(f)f.scrollIntoView({block:'start',behavior:reduced()?'auto':'smooth'});return}
  case 'jcancel':delete jDrafts[p.id];render();return;
  case 'jdel':if(armed(t)){const pid=p.id,l=jrOf(pid),e=l.find(x=>x.id===t.dataset.id);if(!e)return;const copy=clone(e);if((jDrafts[pid]||{}).id===e.id)delete jDrafts[pid];send([{o:'j-',pid,id:e.id}],{local:()=>{D.jr[pid]=l.filter(x=>x!==e)},label:'Text gelöscht.',undo:{ops:[{o:'j+',pid,e:copy}],local:()=>{D.jr[pid]=jrOf(pid).concat([copy])}}})}return;
  case 'pwnew':{const uid=t.dataset.uid;if(t.dataset.has&&!armed(t,'Altes Passwort gilt dann nicht mehr. Sicher?'))return;const nm=nameOf({id:uid,name:(userOf(uid)||{}).name});send([{o:'pw',uid}],{after:r=>{if(r[0]&&r[0].pw)pwSheet(nm,r[0].pw)}});return}
  case 'loginTog':{const uid=t.dataset.uid,v=!!+t.dataset.v;send([{o:'login',uid,v}],{label:v?'Login eingeschaltet.':'Login ausgeschaltet.'});return}
  case 'udel':if(armed(t)){send([{o:'user-',uid:t.dataset.uid}],{after:()=>usersSheet(),label:'Zugang gelöscht.'})}return;
 }
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.dataset&&t.dataset.a2==='mkap'){send([{o:'role',uid:t.dataset.uid,role:'mentor',kap:t.value}],{label:'Kapitel geändert.',after:()=>usersSheet()});return}
 if(t.closest&&t.closest('[data-form="task"]')){if(t.name)taskDraft[t.name]=t.value;return}
 if(t.closest&&t.closest('[data-form="jr"]')){if(t.name)jDraft(t.closest('form').dataset.pid)[t.name]=t.value;return}
 fieldEdit(e,true);
});
document.addEventListener('submit',async e=>{
 e.preventDefault();
 const fm=e.target,kind=fm.dataset.form,v=n=>((fm.elements[n]&&fm.elements[n].value)||'').trim();
 if(kind==='login'){
  const u=(loginUsers||[]).find(x=>x.id===fm.dataset.id),pw=fm.elements.pw.value;if(!u||!pw)return;
  loginSheet(u,'',true);
  try{const r=await api('login',{id:u.id,pw});token=r.t;ls.set('cs-t',token);closeSheet();loginErr='';tab='uebersicht';D=null;render();await boot()}
  catch(x){loginSheet(u,x.message)}
  return;
 }
 if(kind==='mypw'){
  if(v('pw')!==v('pw2')){toast('Die zwei neuen Passwörter sind nicht gleich.');return}
  if(v('pw').length<4){toast('Mindestens 4 Zeichen.');return}
  send([{o:'mypw',old:fm.elements.old.value,pw:fm.elements.pw.value}],{after:r=>{if(r[0]&&r[0].t){token=r[0].t;ls.set('cs-t',token);toast('Passwort geändert.');closeSheet()}}});
  fm.reset();return;
 }
 if(!D)return;
 const pid=fm.dataset.pid,p=pid?P(pid):null;
 if(kind==='sesadd'){
  const s={id:uid(),d:fm.dataset.d,von:v('von'),bis:v('bis'),st:'',m:0};
  if(!s.von!==!s.bis){toast('Bitte beide Uhrzeiten eintragen oder „Ohne Uhrzeit“ nehmen.');return}
  if(fm.dataset.sent)return;fm.dataset.sent='1';
  addDay='';if(document.activeElement)document.activeElement.blur();
  send([{o:'ses+',pid,s}],{local:()=>{D.cal=D.cal||{};(D.cal[pid]=D.cal[pid]||[]).push(s)},label:'Session eingetragen.',undo:{ops:[{o:'ses-',pid,id:s.id}],local:()=>{D.cal[pid]=calOf(pid).filter(x=>x.id!==s.id)}}});
  return;
 }
 if(kind==='sesedit'){
  const id=fm.dataset.id,patch={d:v('d'),von:v('von'),bis:v('bis')};
  if(!patch.von!==!patch.bis){toast('Bitte beide Uhrzeiten eintragen oder „Ohne Uhrzeit“ nehmen.');return}
  if(!/^20\d\d-\d\d-\d\d$/.test(patch.d)){toast('Bitte das Datum prüfen.');return}
  if(document.activeElement)document.activeElement.blur();calS.me={m:monthOf(patch.d),s:patch.d,p:patch.d};
  sesLocal(pid,id,s=>{const old={d:s.d,von:s.von,bis:s.bis};sesEdit='';send([{o:'ses',pid,id,patch}],{local:()=>Object.assign(s,patch),label:'Session geändert.',undo:{ops:[{o:'ses',pid,id,patch:old}],local:()=>Object.assign(s,old)}})});
  return;
 }
 if(!isAdmin())return;
 if(kind==='add'){const n=v('n');if(!n)return;send([{o:'person+',name:n,sym:v('s')}],{after:r=>{if(r[0]&&r[0].id){sel=r[0].id;tab='login';render()}},label:n+' wird angelegt …'});fm.reset();return}
 if(kind==='uadd'){const n=v('n');if(!n)return;send([{o:'user+',name:n,sym:v('s'),role:v('role'),kap:v('kap')}],{after:()=>usersSheet(),label:n+' angelegt. Jetzt Passwort erzeugen.'});return}
 if(kind==='task'){
  const t=v('t');if(!t){toast('Bitte einen Titel eingeben.');return}
  if(!taskTo.size){toast('Bitte auswählen, wer die Aufgabe bekommt.');return}
  const pids=[...taskTo];
  send([{o:'task+',pids,x:{t,kap:taskDraft.kap||'A',txt:v('txt')}}],{label:'Aufgabe an '+pids.length+' verteilt.'});
  taskDraft.t='';taskDraft.txt='';taskTo.clear();render();return;
 }
 if(!p)return;
 if(kind==='note'){const t=v('t');if(!t)return;const n={id:uid(),d:today(),t,th:noteTh};change(p,[{o:'note+',pid:p.id,n}],()=>{p.notes.push(n)},'Notiz gespeichert.');delete drafts[p.id];selTh=noteTh;render();return}
 if(kind==='jr'){
  const f=jDraft(p.id),pid=p.id,lm=/channels\/\d+\/(\d+)\/(\d+)/.exec(v('m')),e={id:f.id||uid(),th:v('th'),d:v('d'),t:v('t'),a:v('a'),m:lm?lm[1]+'/'+lm[2]:''};
  if(!e.t){toast('Der Text fehlt noch.');return}
  if(!okD(e.d)){toast('Bitte ein Datum wählen.');return}
  if(v('m')&&!lm){toast('Der Discord-Link passt nicht. Am besten „Nachrichtenlink kopieren“ nehmen.');return}
  D.jr=D.jr||{};
  const old=f.id?clone(jrOf(pid).find(x=>x.id===f.id)||null):null;
  if(f.id&&!old){toast('Diesen Text gibt es nicht mehr.');delete jDrafts[pid];render();return}
  const put=x=>()=>{D.jr[pid]=jrOf(pid).filter(y=>y.id!==x.id).concat([x])};
  const keep=Object.assign({},f,{th:e.th,d:e.d,t:e.t,a:e.a,m:v('m')}),fail=()=>{if(!jDraft(pid).t)jDrafts[pid]=keep};   /* klappt das Speichern nicht, steht der Text wieder im Feld */
  jDrafts[pid]={id:'',th:e.th,d:e.d,t:'',a:'',m:''};selJ='';
  if(document.activeElement)document.activeElement.blur();
  if(old)send([{o:'j',pid,id:e.id,e}],{fail,local:put(e),label:'Geändert.',undo:{ops:[{o:'j',pid,id:e.id,e:old}],local:put(old)}});
  else send([{o:'j+',pid,e}],{fail,local:put(e),label:'Eingetragen. '+p.name+' sieht es jetzt auch.',undo:{ops:[{o:'j-',pid,id:e.id}],local:()=>{D.jr[pid]=jrOf(pid).filter(x=>x.id!==e.id)}}});
  render();return;
 }
 if(kind==='xadd'){const t=v('t');if(!t)return;send([{o:'task+',pids:[p.id],x:{t,kap:fm.dataset.kap}}],{label:'Extra-Aufgabe angelegt.'});return}
 if(kind==='xsadd'){const t=v('t');if(!t)return;send([{o:'taskstep+',pid:p.id,xid:fm.dataset.id,t}],{label:'Schritt angelegt.'});return}
});
/* Profil-Felder: speichern, wenn man das Feld verlässt */
function fieldEdit(e,final){
 const t=e.target;if(!t.dataset||!t.dataset.f||!isAdmin())return;
 const p=P(t.dataset.pid);if(!p)return;
 const k=t.dataset.f,val=final?t.value.trim():t.value;
 if(k==='name'&&!val.trim()){if(final)t.value=p.name;return}
 if(!final){p[k]=val;return}
 change(p,[{o:'field',pid:p.id,f:k,v:val}],()=>{p[k]=val},false);
 if(k==='status'){fixSel();render()}
}
root.addEventListener('input',e=>{
 const t=e.target;
 if(t.name==='t'&&t.closest('[data-form="note"]')){const pid=t.closest('form').dataset.pid;if(pid)drafts[pid]=t.value;return}
 if(t.closest('[data-form="task"]')){if(t.name)taskDraft[t.name]=t.value;return}
 if(t.closest('[data-form="jr"]')){if(t.name)jDraft(t.closest('form').dataset.pid)[t.name]=t.value;return}
});
/* Kalender: nach links/rechts wischen blättert den Monat */
let sw=null;
root.addEventListener('touchstart',e=>{const g=e.target.closest('.c5grid');sw=g?{w:g.dataset.w,x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
root.addEventListener('touchend',e=>{if(!sw)return;const x=e.changedTouches[0].clientX-sw.x,y=e.changedTouches[0].clientY-sw.y,w=sw.w;sw=null;if(Math.abs(x)>60&&Math.abs(x)>2*Math.abs(y)){calMove(w,x<0?1:-1);render()}},{passive:true});
root.addEventListener('focusout',()=>{setTimeout(flushRender,150)});
document.addEventListener('pointerdown',()=>{pressing=true},true);
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{setTimeout(()=>{pressing=false;flushRender()},90)},true));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&sheetEl.classList.contains('on')){closeSheet();return}
 if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('g[data-a]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
});
window.addEventListener('hashchange',()=>{const h=hashId();if(P(h)&&h!==sel){sel=h;render()}});

/* ---------- Start ---------- */
if(token){const c=ls.get('cs-cache');if(c){try{setData(JSON.parse(c))}catch(e){}}render();boot()}
else{render();loadUsers()}
if('serviceWorker' in navigator&&!C.MOCK&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
