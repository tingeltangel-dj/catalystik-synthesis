/* Catalystik Synthesis – Board · App (Schüler, Mentoren, Masterboard) */
(()=>{
'use strict';
const VER='1.03';
const C=window.CS_CFG||{};
const GUILD='1575605635322744907';
const CH=[['0','Willkommen'],['1','Mindset'],['2','Pre-Modul'],['3.1','Kick & Bass'],['3.2','Drums'],['3.3','Leads'],['3.4','Rhythmik'],['3.5','One-Shots & Ear Candy'],['3.6','Rezeptwünsche'],['4','Arrangement'],['5','Mixing'],['6','Mastering'],['7','Zusatz'],['8','Mirrorworld'],['9','Versatile']];
const KS=['gesperrt','frei','läuft','fertig'];
const ST=['aktiv','wartet','pausiert','raus','test'];
const COLORS=['#35e0b4','#4db7df','#b06cff','#ff5089','#f5a742','#f2d43d','#6fd06a','#ff7a5c','#7f9cff','#e879c9'];
const THEMES=[['ziel','Ziel'],['technik','Technik & DAW'],['mindset','Mindset'],['projekt','Projekt'],['person','Persönliches'],['sonst','Sonstiges']];
const SKINS=[['catalystik','Catalystik','Labor-Look fürs Mentoring',['#06100e','#35e0b4','#b06cff']],['gold','Gold Night','Dunkel mit Gold',['#0b0906','#e6b84a','#c9762b']],['psychemist','Psychemist','Heller Labor-Notizblock',['#ece6d6','#1f63c9','#d9417a']],['psynight','Psychemist Nacht','Der Notizblock im Dunkeln',['#0f131b','#6ea8ff','#ff6fa5']],['uv','Schwarzlicht','UV-Leuchten wie auf dem Floor',['#07040f','#c95bff','#29f0ff']],['acid','Acid','Neon-Grün wie eine 303',['#050805','#b6ff3b','#ff3bd4']],['goa','Goa Sunrise','Sonnenaufgang nach der Nacht',['#120806','#ff8a3d','#ff3d7f']]];
const PF=[['ort','Woher'],['seit','Produziert seit'],['daw','DAW'],['plugins','Lieblings-Synths / Plugins'],['stil','Psy-Stil'],['vorbilder','Vorbilder'],['ziel','Ziel im Mentoring'],['links','Links']];
const ROLE_N={admin:'Admin',mentor:'Mentor',reagenz:'Schüler'};
const MOODS=[[1,'😊','gut'],[2,'😐','geht so'],[3,'😞','schlecht']];
const SYNC={load:'Lädt …',ok:'Gespeichert',busy:'Speichert …',err:'Fehler – antippen',off:'Offline – antippen'};
const I={
 home:'<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19z"/><path d="M9.500 20.500v-6h5v6"/></svg>',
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
 song:'<svg viewBox="0 0 24 24"><path d="M9 18V6l11-2.500v12.500"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="17.500" cy="16" r="2.500"/></svg>',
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
let neu=false,neuErr='',neuBusy=false;   /* mit Startpasswort eingeloggt: erst eigenes Passwort setzen */
let sync='ok',undo=null,toastTm=null;
let sel='',tab='uebersicht',edit=false,selTh=null,noteTh='sonst';
let addDay='',sesEdit='';
let selJ='',selK='',av='heute',routed=false;
let asS=false,zur=null;         /* Schüleransicht im Masterboard an? · wo Kevin vorher war */
const openD=new Set();          /* aufgeklappte Bereiche */
const jDrafts={};
const drafts={},taskDraft={t:'',txt:'',kap:'A'},taskTo=new Set();
let skin=ls.get('cs-skin')||'catalystik';
if(!SKINS.some(s=>s[0]===skin))skin='catalystik';
document.documentElement.dataset.skin=skin;

/* Schüleransicht: Der Admin sieht das Board mit den Augen vom Test-Schüler (Status „test“). Gespeichert wird weiter mit seinem eigenen Login. */
const testP=()=>D&&D.me&&D.me.role==='admin'&&D.people.find(p=>p.status==='test')||null;
const viewP=()=>asS?testP():null;
const ME=()=>{const v=viewP();return v?{id:v.id,name:v.name,sym:v.sym,role:'reagenz'}:D&&D.me||{}};
const isAdmin=()=>ME().role==='admin';
const people=()=>{const v=viewP();return v?[v]:D?D.people:[]};
const P=id=>people().find(p=>p.id===id);
const act=()=>people().filter(p=>p.status==='aktiv');
const actT=()=>act().concat(people().filter(p=>p.status==='test'));   /* aktive und der Test-Schüler */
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
function fixSel(){if(viewP()||P(sel))return;const h=hashId().split('/')[0];sel=P(h)?h:((act()[0]||people()[0]||{}).id||'')}
/* Adresse und Zurück-Taste: jede Seite hat ihren eigenen Anker */
function setHash(){
 const r=ME().role,h=viewP()?'ansicht'+(tab==='uebersicht'?'':'/'+tab):r==='admin'?(av==='person'?sel+(tab==='uebersicht'?'':'/'+tab):av==='heute'?'':av):r==='reagenz'?(tab==='uebersicht'?'':tab):sel;
 if(h===hashId())return;
 try{history.pushState(null,'',location.pathname+location.search+(h?'#'+h.split('/').map(encodeURIComponent).join('/'):''))}catch(x){}
}
function applyHash(){
 if(!D)return;const [h,sub]=hashId().split('/');
 asS=h==='ansicht'&&!!testP();if(asS){tab=STABS.some(x=>x[0]===sub)?sub:'uebersicht';return}
 const r=ME().role;
 if(r==='admin'){if(P(h)){tab=ATABS.some(x=>x[0]===sub)?sub:'uebersicht';sel=h;av='person'}else av=AVS.includes(h)?h:'heute'}
 else if(r==='reagenz')tab=STABS.some(x=>x[0]===h)?h:'uebersicht';
 else if(P(h))sel=h;
}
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
/* Geplante Videos (g) stehen nur im Kapitel und zählen nirgends mit, bis sie gedreht sind */
let vSrc=null,vEcht={};
const VIDS=()=>{const v=D&&D.vids||{};if(v!==vSrc){vSrc=v;vEcht={};for(const k in v)vEcht[k]=(v[k]||[]).filter(x=>!x.g)}return vEcht};
const PLAN=k=>((D&&D.vids||{})[k]||[]).filter(v=>v.g);
/* Kapitel 3.6 zählt erst als Kapitel mit, wenn darin ein echtes Video oder eine Hausaufgabe ist */
const chZ=()=>CH.filter(([k])=>k!=='3.6'||(VIDS()[k]||[]).length||(TPL()[k]||[]).length);
function vidState(p,v){
 const own=vidHw(p,v);if(own)return own;
 if(p.vw[v.id])return{self:true,d:p.vw[v.id]};
 /* Kevins Regel: Wer eine spätere Hausaufgabe hat, hat auch die Videos davor geguckt (Kapitel 0 bis 6 laufen der Reihe nach) */
 const all=CH.filter(([k])=>k!=='3.6').slice(0,11).flatMap(([k])=>VIDS()[k]||[]),i=all.findIndex(x=>x.id===v.id);
 if(i>=0)for(const x of all.slice(i+1)){const h=(x.b||x.id)!==(v.b||v.id)&&/^\d/.test(x.b||x.id)&&vidHw(p,x);if(h)return h}
 return null;
}
function vidHw(p,v){
 const bid=v.b||v.id;let blk=null;
 for(const k in TPL())for(const b of TPL()[k])if(b.id===bid)blk=b;
 const ss=blk?(blk.steps||[]).filter(s=>!/_v$/.test(s.id)):[];
 return ss.length&&ss.every(s=>isDone({st:p.steps[s.id]||null}))?{hw:true,d:ss.map(s=>p.steps[s.id].d).sort().pop()}:null;
}
function eff(p,k){
 const man=p.kap[k]||'gesperrt',us=units(p,k);
 let auto='gesperrt';
 /* geschafft = alle Hausaufgaben bestanden und alle Videos geguckt */
 const vs=VIDS()[k]||[],vd=vs.every(v=>vidState(p,v));
 if(us.length){if(us.every(isDone))auto=vd?'fertig':'läuft';else if(us.some(isDone))auto='läuft'}
 else if(vs.length&&vd&&man!=='gesperrt')auto='fertig';
 return KS[Math.max(KS.indexOf(man),KS.indexOf(auto))]||'gesperrt';
}
function todo(p){
 const out=[];
 units(p,'A').forEach(u=>out.push(Object.assign({k:'A',kn:'Aufgaben von Kevin'},u)));
 CH.forEach(([k,name])=>{if(eff(p,k)==='gesperrt')return;units(p,k).forEach(u=>out.push(Object.assign({k,kn:name},u)))});
 if(p.projekt==='hat eins'||p.extra.some(x=>x.kap==='P'))units(p,'P').forEach(u=>out.push(Object.assign({k:'P',kn:'Eigenes Projekt'},u)));
 return out;
}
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
 fixSel();if(!routed){routed=true;applyHash()}
 if(D.me&&D.me.skin&&D.me.skin!==skin&&SKINS.some(s=>s[0]===D.me.skin)){skin=D.me.skin;applySkin()}
 ls.set('cs-cache',JSON.stringify(D));
}
function logout(expired){
 token='';neu=false;neuErr='';ls.del('cs-t');ls.del('cs-cache');D=null;asS=false;zur=null;av='heute';tab='uebersicht';selK='';selJ='';routed=false;try{history.replaceState(null,'',location.pathname+location.search)}catch(x){}
 queue.length=0;closeSheet();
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
  if(e.code==='neu'){ls.del('cs-cache');D=null;neu=true;setSync('ok');render();return}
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
  try{setData(await api('boot'));softRender();setSync('ok')}
  catch(x){const c=ls.get('cs-cache');if(c)try{setData(JSON.parse(c))}catch(y){}setSync('off');softRender()}   /* nicht gespeichert: letzten sicheren Stand zeigen */
 }
 flying=false;
 if(queue.length)pump();
}
/* Neue Stände von anderen Geräten holen */
let polling=false;
async function poll(){
 if(polling||!D||!token||document.hidden||flying||queue.length||typing())return;
 polling=true;
 try{const r=await api('poll');if(r.rev!==D.rev){setData(await api('boot'));softRender()}if(sync==='off'||sync==='err')setSync('ok')}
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
/* Jedes Kapitel ist ein Element: Kürzel, kurzer Name, Gruppe (Farbe) */
const EL={'0':['Wi','Willkommen','a'],'1':['Mi','Mindset','a'],'2':['Pm','Pre-Modul','a'],'3.1':['Kb','Kick & Bass','b'],'3.2':['Dr','Drums','b'],'3.3':['Le','Leads','b'],'3.4':['Rh','Rhythmik','b'],'3.5':['Os','One-Shots','b'],'3.6':['Rw','Wünsche','b'],'4':['Ar','Arrangement','c'],'5':['Mx','Mixing','c'],'6':['Ma','Mastering','c'],'7':['Zu','Zusatz','d'],'8':['Mw','Mirrorworld','d'],'9':['Ve','Versatile','d']};
const GRP=[['a','Grundlagen'],['b','Sounddesign'],['c','Track fertig machen'],['d','Extras']];
/* Discord-Kanäle der Kapitel: dort hängen die Videos */
const CHD={'0':'1575606399889576027','1':'1575606420441669853','2':'1575606445314019560','3.1':'1575606470081388554','3.2':'1575606526557683884','3.3':'1575606551157153942','3.4':'1575606576956317817','3.5':'1575606606610309161','4':'1575606662377775266','5':'1575606688097112237','6':'1575606712604303460','7':'1575606736830730341','8':'1575606793890046012','9':'1575606818397233293'};
const dch=id=>`https://discord.com/channels/${GUILD}${id?'/'+esc(id):''}`;
const ext='target="_blank" rel="noopener"';
const x3=s=>String(s).length>2?' x3':'';
const symT=(s,c,cls)=>`<span class="sym${cls?' '+cls:''}${x3(s)}" style="--c:${c}">${esc(s)}</span>`;
const chT=k=>k==='P'?'Eigenes Projekt':k==='A'?'Aufgaben von Kevin':'Kapitel '+k+', '+chName(k);
function openVids(p,k){return(VIDS()[k]||[]).filter(v=>!vidState(p,v))}
/* Füllstand eines Kapitels in Prozent: Videos und Hausaufgaben zusammen */
function fill(p,k){
 if(eff(p,k)==='fertig')return 100;
 const us=units(p,k),vs=VIDS()[k]||[],n=us.length+vs.length;
 return n?Math.min(99,Math.round((us.filter(isDone).length+vs.length-openVids(p,k).length)/n*100)):0;
}
const doneCh=p=>chZ().filter(([k])=>eff(p,k)==='fertig').length;
function elTile(p,k,o={}){
 const [s,n,g]=EL[k]||[k,chName(k),'a'],st=eff(p,k),zu=st==='gesperrt',f=zu?0:fill(p,k),voll=st==='fertig';
 const mk=zu?I.lock:voll?'✓':f?f+' %':'';
 const inner=`${f&&!voll?'<span class="lq"></span>':''}<span class="z">${esc(k)}</span><span class="mk">${mk}</span><span class="sy">${esc(s)}</span><span class="nm">${esc(n)}</span>`;
 const cls=`el g-${g}${zu?' zu':''}${voll?' voll':''}${o.now===k?' now':''}${o.sel===k?' sel':''}${o.big?' big':''}`;
 if(o.big)return `<div class="${cls}" style="--p:${f}" aria-hidden="true">${inner}</div>`;
 return `<button class="${cls}" style="--p:${f}" data-a="chap" data-pid="${esc(p.id)}" data-k="${esc(k)}"${o.sel===k?' aria-current="true"':''} aria-label="Kapitel ${esc(k)}, ${esc(chName(k))}: ${zu?'noch gesperrt':voll?'geschafft':f+' Prozent'}">${inner}</button>`;
}
function pathView(p,o={}){
 return `<div class="path">${CH.map(([k])=>elTile(p,k,o)).join('')}</div>${o.leg?`<div class="plg">${GRP.map(([g,n])=>`<span class="g-${g}"><i></i>${n}</span>`).join('')}<em>Je voller das Element, desto weiter ${o.leg===1?'bist du':'ist '+esc(p.name)}.</em></div>`:''}`;
}
const miniPath=p=>`<span class="mini" aria-hidden="true">${CH.map(([k])=>{const z=eff(p,k)==='gesperrt';return `<i class="g-${(EL[k]||[])[2]||'a'}${z?' zu':''}" style="--p:${z?0:fill(p,k)}"></i>`}).join('')}</span>`;
/* Lektionen eines Kapitels: Video und die Hausaufgaben dazu gehören zusammen */
function lessons(p,k){
 const us=units(p,k).filter(u=>u.block),vs=VIDS()[k]||[],bl=TPL()[k]||[],used=new Set(),out=[];
 const no=id=>/^\d+(-\d+)+$/.test(id)?id.replace(/-/g,'.'):'';
 const tt=b=>String(b.t||'').replace(/^(Hausaufgaben?\s+zu\s+)?Video\s+[\d.\-]+\s*(·\s*)?/i,'')||b.t||'';
 vs.forEach(v=>{const b=bl.find(b=>b.id===(v.b||v.id));if(b)used.add(b);out.push({id:v.id,no:no(v.id),t:v.t,v,us:b?us.filter(u=>u.block===b):[]})});
 bl.forEach(b=>{if(used.has(b))return;const x=us.filter(u=>u.block===b);if(x.length)out.push({id:b.id,no:vs.length||!/^\d+-0$/.test(b.id)?(/-0$/.test(b.id)?'':no(b.id)):'',t:tt(b),v:null,us:x})});
 return out.sort((a,b)=>String(a.id).localeCompare(String(b.id),'de',{numeric:true}));
}
/* Alles, was für jemanden offen ist, in der richtigen Reihenfolge */
function openList(p){
 const out=[],push=(k,l,v,u)=>out.push({k,l,v,u});
 units(p,'A').filter(u=>!isDone(u)).forEach(u=>push('A',null,null,u));
 CH.forEach(([k])=>{
  if(eff(p,k)==='gesperrt')return;
  lessons(p,k).forEach(l=>{if(l.v&&!vidState(p,l.v))push(k,l,l.v,null);l.us.filter(u=>!isDone(u)).forEach(u=>push(k,l,null,u))});
  units(p,k).filter(u=>u.ex&&!isDone(u)).forEach(u=>push(k,null,null,u));
 });
 if(p.projekt==='hat eins'||p.extra.some(x=>x.kap==='P'))units(p,'P').filter(u=>!isDone(u)).forEach(u=>push('P',null,null,u));
 return out;
}
/* Der nächste offene Schritt, wie ihn auch der Schüler sieht */
const openTxt=y=>y.v?'Video '+(y.l.no?y.l.no+' ':'')+'gucken: '+y.l.t:uText(y.u);
function nextStep(p){const x=openList(p)[0];return x?{u:x,k:x.k,text:openTxt(x)}:{text:CH.some(([k])=>eff(p,k)!=='gesperrt')?'Alles Offene ist erledigt':'Noch kein Kapitel frei'}}
const VT=/^Video\s+(\d+(?:\.\d+)+)\s*(?:·|:|–)\s*(.+)$/;   /* Aufgabe, die „Video 1.4 · Titel“ heißt */
const uText=u=>(u.ex&&!u.solo?u.ex.t+': '+(isDone(u)?u.t:u.n):isDone(u)?u.t:u.n).replace(/^(Video\s+[\d.]+)\s*·\s*/,'$1: ');

const NAVS={reagenz:[['uebersicht','Heute',I.home],['kapitel','Kapitel',I.flask],['song','Song',I.song],['kalender','Kalender',I.cal],['rueckblick','Rückblick',I.time]],
 admin:[['heute','Überblick',I.home],['leute','Schüler',I.user],['kalender','Kalender',I.cal],['aufgaben','Aufgaben',I.book]]};
function topbar(){
 const me=ME(),r=me.role,N=NAVS[r]||[],cur=r==='admin'?(av==='person'?'leute':av):tab,n=r==='admin'?allAlerts().length:0,p=P(me.id);
 return `<header class="top${testP()?' hasvsw':''}"><button class="brand" data-a="nav" data-id="${N.length?N[0][0]:''}" aria-label="Zur Startseite"><span class="bm" aria-hidden="true">Cs</span><span>Catalystik<br>Synthesis</span></button>
 ${N.length?`<nav class="nav" aria-label="Seiten">${N.map(([id,name,ic])=>`<button class="${cur===id?'on':''}" data-a="nav" data-id="${id}"${cur===id?' aria-current="page"':''}>${ic}<span>${esc(name)}</span>${id==='heute'&&n?`<span class="bdg" title="Neue Posts von Schülern">${n}</span>`:''}</button>`).join('')}</nav>`:''}
 ${testP()?`<div class="vsw" role="group" aria-label="Ansicht wechseln"><button class="${asS?'':'on'}" data-a="ansicht" data-v="" aria-pressed="${!asS}" title="Dein Masterboard">Master</button><button class="${asS?'on':''}" data-a="ansicht" data-v="1" aria-pressed="${asS}" aria-label="Schüleransicht" title="Das sieht ein Schüler">Schüler<span>ansicht</span></button></div>`:''}
 <button class="tb ${sync}" id="sync" data-a="retry" title="Speicherstand"><i></i><span>${SYNC[sync]}</span></button>
 <button class="mebtn" data-a="acctOpen" aria-label="Konto und Einstellungen">${symT(me.sym||(p&&p.sym)||String(me.name||'').slice(0,2),p?col(p):'var(--cy)')}<span class="lbl">${esc(me.name||'')}</span></button></header>
 ${sync==='off'?'<div class="note">Der Speicher ist gerade nicht erreichbar. Du siehst den zuletzt geladenen Stand. Tippe oben auf „Offline“, um es nochmal zu versuchen.</div>':''}`;
}
function stepRow(p,u,mode,label){
 const ok=isDone(u),ex=u.ex&&u.ex.txt&&(u.solo||u.ex.steps[0]&&u.ex.steps[0].id===u.id)?`<span class="xd">${esc(u.ex.txt)}</span>`:'';
 const inner=`<span class="bx">${ok?'✓':''}</span><span class="t">${esc(label||uText(u))}${ex}${ok?`<small>bestanden am ${esc(fmt(u.st.d))}</small>`:''}</span>`;
 if(mode==='view')return `<div class="step ${ok?'ok':''} ro">${inner}</div>`;
 return `<button class="step ${ok?'ok':''}" data-a="step" data-pid="${esc(p.id)}" data-id="${esc(u.id)}" role="checkbox" aria-checked="${ok}">${inner}</button>`;
}
function vidRow(p,v,mode){
 const s=vidState(p,v),ok=!!s,can=mode==='admin'||(mode==='view'&&ME().id===p.id),lock=!can||(s&&s.hw);
 const inner=`<span class="bx">${ok?'✓':''}</span><span class="t">${ok?'Video geguckt':'Video gucken'}${ok?(s.hw?'':`<small>am ${esc(fmt(s.d))}</small>`):can&&mode==='view'?'<small>Antippen, wenn du es gesehen hast</small>':''}</span>`;
 if(lock)return `<div class="step ${ok?'ok':''} ro">${inner}</div>`;
 return `<button class="step ${ok?'ok':''}" data-a="vw" data-pid="${esc(p.id)}" data-id="${esc(v.id)}" role="checkbox" aria-checked="${ok}">${inner}</button>`;
}
function lessonView(p,l,mode){
 return `<section class="les${l.no?'':' nn'}">${l.no?`<span class="ln">${esc(l.no)}</span>`:''}<div><h3>${esc(l.t)}</h3>${l.v?vidRow(p,l.v,mode):''}${l.us.map(u=>stepRow(p,u,mode)).join('')}</div></section>`;
}
function extraView(p,k,mode){
 const us=units(p,k),xs=p.extra.filter(x=>x.kap===k),admin=mode==='admin';let h='';
 const num=xs.filter(x=>VT.test(x.t)&&k!=='A'&&k!=='P'),rest=xs.filter(x=>!num.includes(x)),del=x=>`<button class="btn g s" data-a="xdel" data-pid="${esc(p.id)}" data-id="${esc(x.id)}">Löschen</button>`;
 num.forEach(x=>{const [,no,t]=VT.exec(x.t);h+=`<section class="les"><span class="ln">${esc(no)}</span><div>${admin?`<div class="xt" style="margin-top:0"><h3 style="flex:1">${esc(t)}</h3>${del(x)}</div>`:`<h3>${esc(t)}</h3>`}${us.filter(u=>u.ex===x).map(u=>stepRow(p,u,mode,u.solo?(isDone(u)?'Hausaufgabe bestanden':'Hausaufgabe posten'):isDone(u)?u.t:u.n)).join('')}</div></section>`});
 if(rest.length)h+=`<section class="les nn"><div>${k==='A'||k==='P'?'':'<h3>Extra-Aufgaben</h3>'}`+rest.map(x=>(admin?`<div class="xt"><span>${esc(x.t)}</span>${del(x)}</div>`:'')+us.filter(u=>u.ex===x).map(u=>stepRow(p,u,mode)).join('')+(admin?`<details class="more" data-keep="xs-${esc(x.id)}"><summary>Schritt dazu</summary><form class="row" data-form="xsadd" data-pid="${esc(p.id)}" data-id="${esc(x.id)}"><label>Was ist zu tun?<input name="t" placeholder="z. B. Bassline neu bouncen"></label><button class="btn g">Hinzufügen</button></form></details>`:'')).join('')+'</div></section>';
 if(admin)h+=`<details class="more" data-keep="x-${esc(k)}"><summary>Extra-Aufgabe für ${esc(p.name)}</summary><form class="row" data-form="xadd" data-pid="${esc(p.id)}" data-kap="${esc(k)}"><label>Titel<input name="t" placeholder="Was soll ${esc(p.name)} machen?"></label><button class="btn">Anlegen</button></form></details>`;
 return h;
}
/* Geplante Videos: nur Titel, nichts zum Abhaken */
function planView(k,mode){
 const L=PLAN(k);
 return L.length?`<section class="plan"><h3>${k==='3.6'?'Aus euren Lieblingsstellen':'Kommt noch'}</h3><p>${mode==='admin'?'Zählen erst mit, wenn das Video gedreht ist.':'Diese Videos sind geplant. Du musst dafür noch nichts machen.'}</p><ol>${L.map(v=>`<li><span>${esc(v.id.replace(/-/g,'.'))}</span>${esc(v.t)}</li>`).join('')}</ol></section>`:'';
}
/* Ein Kapitel im Detail */
function chapterCard(p,k,mode){
 const zu=eff(p,k)==='gesperrt',L=lessons(p,k),us=units(p,k),vs=VIDS()[k]||[],n=us.length+vs.length,d=us.filter(isDone).length+vs.length-openVids(p,k).length,admin=mode==='admin',man=(p.kap[k]||'gesperrt')!=='gesperrt';
 const sub=zu?(admin?esc(p.name)+' sieht dieses Kapitel noch nicht'+(us.some(u=>u.ex)?', auch die Extra-Aufgabe nicht.':'.'):'Dieses Kapitel schaltet Kevin noch frei.'):!n?(PLAN(k).length?PLAN(k).length+(PLAN(k).length===1?' Video ist':' Videos sind')+' geplant.':'Offen. Videos und Hausaufgaben kommen noch.'):d===n?'Geschafft.':d+' von '+n+' Schritten erledigt';
 return `<div class="card" id="kap">
 <div class="ch">${elTile(p,k,{big:1})}<div class="cx"><h2>${esc(chName(k)).replace('Rezeptw','Rezept&shy;w')}</h2><p>${sub}</p></div>
 <div class="ca">${admin?`<button class="btn${zu?' p':' g'}" data-a="kap" data-pid="${esc(p.id)}" data-k="${esc(k)}">${man?'Wieder sperren':'Für '+esc(p.name)+' freischalten'}</button>`:!zu&&CHD[k]?`<a class="btn g" href="${dch(CHD[k])}" ${ext}>Videos in Discord</a>`:''}</div></div>
 ${zu&&!admin?'':L.map(l=>lessonView(p,l,mode)).join('')+planView(k,mode)+extraView(p,k,mode)}</div>`;
}
function listCard(p,k,mode){
 const us=units(p,k);
 return `<div class="card mt"><h2>${k==='P'?'Eigenes Projekt':'Aufgaben von Kevin'}${us.length?`<span class="r">${us.filter(isDone).length} von ${us.length} erledigt</span>`:''}</h2>
 ${k==='P'?'<p class="empty">Läuft neben den Kapiteln her.</p>':us.length||mode!=='admin'?'':'<p class="empty">Gerade keine.</p>'}${lessons(p,k).map(l=>l.v?'':l.us.map(u=>stepRow(p,u,mode)).join('')).join('')}${extraView(p,k,mode)}</div>`;
}
/* Woche als 7 Felder. w='me' (eine Person) oder 'all' */
function weekStrip(ids,w){
 const mon=monday(today()),t=today();
 return `<div class="wk">${[0,1,2,3,4,5,6].map(i=>{const d=addDays(mon,i),S=ids.flatMap(id=>calOf(id).filter(s=>s.d===d).map(s=>({s,c:P(id)?col(P(id)):'var(--cy)',n:P(id)?P(id).name:''})));
  return `<button class="${d===t?'td':''}" data-a="cgo" data-w="${w}" data-d="${d}" data-go="kalender" aria-label="${WDL[(i+1)%7]}, ${S.length} Session${S.length===1?'':'s'}"><span>${WD[(i+1)%7]}</span><b>${parse(d).getDate()}</b><span class="mk">${S.slice(0,6).map(e=>`<i class="${e.s.st}" style="--c:${e.c}" title="${esc(e.n)}"></i>`).join('')}</span></button>`}).join('')}</div>`;
}
/* Die nächsten geplanten Sessions als kurze Liste */
function soonRows(ids,n){
 const t=today(),l=ids.flatMap(id=>calOf(id).filter(s=>s.d>=t&&!s.st).map(s=>({s,p:P(id)}))).sort((a,b)=>sesKey(a.s).localeCompare(sesKey(b.s))).slice(0,n);
 return l.length?`<div class="items">${l.map(({s,p})=>`<div class="item"><span class="dot" style="--c:${col(p)}"></span><span class="t">${ids.length>1?esc(p.name)+', ':''}${s.d===t?'heute':esc(fmt(s.d))}${s.von?', '+esc(zeit(s))+' Uhr':', Uhrzeit offen'}</span></div>`).join('')}</div>`:'';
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
/* Kevins Tage (aus seinem Life OS): Schicht, frei, Urlaub, unterwegs, Auftritt */
const KV={f:['Früh','Frühschicht','6:00–14:30 Uhr, danach frei'],s:['Spät','Spätschicht','13–23 Uhr, vormittags frei'],t:['Tag','Tagschicht','9–17 Uhr, danach frei'],w:['Frei','Frei','keine Schicht'],u:['Urlaub','Urlaub','keine Schicht'],x:['Weg','Unterwegs','nicht verfügbar'],a:['Gig','Auftritt','unterwegs, nicht verfügbar']};
function kvOf(d){const v=D&&D.kv;if(!v||!v.t||!v.ab)return'';const i=Math.round((parse(d)-parse(v.ab))/864e5);return i>=0&&i<v.t.length&&KV[v.t[i]]?v.t[i]:''}
const kvWho=()=>isAdmin()?'Du':'Kevin';
function kvDay(d){const k=kvOf(d);if(!k)return'';const z=k==='a'&&D.kv.z&&D.kv.z[d];return `<div class="kvd kv-${k}"><b>${kvWho()}: ${KV[k][1]}</b><span>${z?'ab '+esc(z)+' Uhr, ':''}${KV[k][2]}</span></div>`}
function kvLegend(m){
 const n=new Date(parse(m).getFullYear(),parse(m).getMonth()+1,0).getDate(),da=new Set(Array.from({length:n},(_,i)=>kvOf(m.slice(0,8)+pad(i+1))));
 const l=Object.keys(KV).filter(k=>da.has(k));
 return l.length?`<div class="kvl"><b>${isAdmin()?'Deine Tage':'Kevins Tage'}</b>${l.map(k=>`<span class="kv-${k}"><i></i>${KV[k][1]}${k==='f'?' 6:00–14:30':k==='s'?' 13–23 Uhr':k==='t'?' 9–17 Uhr':''}</span>`).join('')}</div>`:'';
}
const calS={me:{m:monthOf(today()),s:today(),p:''},all:{m:monthOf(today()),s:today(),p:''}};
function calMove(w,n){const c=calS[w],d=parse(c.m);d.setMonth(d.getMonth()+n);c.m=iso(d);c.s=c.m===monthOf(today())?today():c.m;c.p='';addDay='';sesEdit=''}
function calMonth(w,itemsOf,max){
 const c=calS[w],m=parse(c.m),t=today(),first=(m.getDay()+6)%7,n=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();
 let h=`<div class="c5head"><button class="c5nav" data-a="cm" data-w="${w}" data-n="-1" aria-label="Monat zurück">‹</button><b>${MOL[m.getMonth()]} ${m.getFullYear()}</b><button class="c5nav" data-a="cm" data-w="${w}" data-n="1" aria-label="Monat vor">›</button>${c.m!==monthOf(t)||c.s!==t?`<button class="c5today" data-a="ctoday" data-w="${w}">Heute</button>`:''}</div>
 <div class="c5grid" data-w="${w}">${['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>`<div class="c5wd">${x}</div>`).join('')}${'<div></div>'.repeat(first)}`;
 for(let i=1;i<=n;i++){
  const d=c.m.slice(0,8)+pad(i),E=itemsOf(d),q=kvOf(d);
  h+=`<button class="c5d${d===t?' today':''}${d===c.s?' sel':''}${d<t?' past':''}" data-a="cday" data-w="${w}" data-d="${d}" aria-label="${i}. ${MOL[m.getMonth()]}, ${E.length} Session${E.length===1?'':'s'}${q?', '+kvWho()+': '+KV[q][1]:''}"><span class="n">${i}</span>
  <span class="c5ev">${E.slice(0,max).map(e=>`<em class="${e.st}" style="--c:${e.c}">${esc(e.t)}${e.i?' '+e.i:''}</em>`).join('')}${E.length>max?`<em class="more">+${E.length-max}</em>`:''}</span>
  <span class="c5dots">${E.slice(0,4).map(e=>`<i class="${e.st}" style="--c:${e.c}"></i>`).join('')}</span>${q?`<span class="kv kv-${q}">${KV[q][0]}</span>`:''}</button>`;
 }
 return h+'</div>'+kvLegend(c.m);
}
function dayHead(d){const x=parse(d),n=Math.round((x-parse(today()))/864e5);return `<h2>${WDL[x.getDay()]}, ${x.getDate()}. ${MOL[x.getMonth()]}<span class="r">${n===0?'heute':n===1?'morgen':n===-1?'gestern':n>0?'in '+n+' Tagen':'vor '+(-n)+' Tagen'}</span></h2>`}
function upNext(list,row){const t=today(),l=list.filter(e=>e.s.d>=t&&!e.s.st).sort((a,b)=>sesKey(a.s).localeCompare(sesKey(b.s)));return `<div class="card"><h2>Als Nächstes${l.length>5?`<span class="r">${l.length} geplant</span>`:''}</h2>${l.length?`<div class="items">${l.slice(0,5).map(row).join('')}</div>`:'<p class="empty">Noch keine Session geplant.</p>'}</div>`}
function calView(pid){
 const c=calS.me,list=calOf(pid),p=P(pid),k=p?col(p):'var(--cy)',tp=tplOf(pid),mon=monday(c.s),dd=parse(c.s);
 const on=d=>list.filter(s=>s.d===d).sort((a,b)=>sesKey(a).localeCompare(sesKey(b)));
 const tplTxt=tp.slice().sort((a,b)=>a.wd-b.wd||a.von.localeCompare(b.von)).map(e=>WD[e.wd%7]+' '+e.von+'–'+e.bis).join(' · ');
 const wk=list.some(s=>s.d>=mon&&s.d<=addDays(mon,6)&&s.von),ds=on(c.s);
 return `<div class="c5wrap"><div class="card">${calMonth('me',d=>on(d).map(s=>({t:s.von||'Session',c:k,st:s.st,i:sesIcon(s)})),2)}
 <p class="hint">Tag antippen zeigt ihn an, nochmal antippen trägt eine Session ein.</p></div>
 <div class="c5side"><div class="card">${dayHead(c.s)}${kvDay(c.s)}
 <div class="cdb">${ds.map(s=>sesRow(pid,s)).join('')||'<p class="empty">Nichts eingetragen.</p>'}</div>
 ${addDay===c.s?`<form class="sesf mt" data-form="sesadd" data-pid="${esc(pid)}" data-d="${c.s}"><input type="time" name="von" value="${esc(lastTimes(pid)[0])}" aria-label="von"><span>bis</span><input type="time" name="bis" value="${esc(lastTimes(pid)[1])}" aria-label="bis"><button class="btn s">Eintragen</button><button type="button" class="btn g s" data-a="sesOhne">Ohne Uhrzeit eintragen</button><button type="button" class="btn g s" data-a="addX">Abbrechen</button></form>`:`<button class="btn c5add" data-a="addSes" data-d="${c.s}">+ Session am ${pad(dd.getDate())}.${pad(dd.getMonth()+1)}. eintragen</button>`}</div>
 ${upNext(list.map(s=>({s})),({s})=>`<button class="item" data-a="cgo" data-w="me" data-d="${s.d}"><span class="dot" style="--c:${k}"></span><span class="t">${esc(fmt(s.d))}<small>${esc(zeit(s))}</small></span></button>`)}</div></div>
 <div class="card mt"><h2>Vorlage für jede Woche<span class="r">KW ${kw(mon)}</span></h2>
 <p class="hint" style="margin-top:0">${tp.length?'Deine Vorlage: '+esc(tplTxt):'Noch keine Vorlage. Trag eine Woche mit Uhrzeiten ein und speicher sie als Vorlage. Bei Schichtdienst einfach jede Woche anpassen.'}</p>
 ${tp.length||wk?`<div class="row mt">${tp.length?`<button class="btn" data-a="tplFill" data-pid="${esc(pid)}">KW ${kw(mon)} aus Vorlage füllen</button>`:''}${wk?`<button class="btn g" data-a="tplSave" data-pid="${esc(pid)}">KW ${kw(mon)} als Vorlage speichern</button>`:''}</div>`:''}</div>`;
}
function calAllCard(){
 const c=calS.all,A=act(),all=A.flatMap(p=>calOf(p.id).map(s=>({p,s})));
 const on=d=>all.filter(e=>e.s.d===d).sort((a,b)=>sesKey(a.s).localeCompare(sesKey(b.s)));
 const row=({p,s},wd)=>`<button class="item" data-a="sel" data-id="${esc(p.id)}" data-tab="kalender" data-d="${s.d}"><span class="dot" style="--c:${col(p)}"></span><span class="t">${esc(p.name)}<small>${wd?esc(fmt(s.d))+', ':''}${esc(zeit(s))}${s.st==='ja'?', gemacht '+sesIcon(s):s.st==='nein'?', ausgefallen':s.d<today()?', noch nicht abgehakt':''}</small></span></button>`;
 const ds=on(c.s),end=addDays(addDays(c.m,31).slice(0,8)+'01',-1),mo=all.filter(e=>e.s.d>=c.m&&e.s.d<=end),ja=mo.filter(e=>e.s.st==='ja').length;
 return `<div class="c5wrap"><div class="card">${calMonth('all',d=>on(d).map(({p,s})=>({t:p.name,c:col(p),st:s.st,i:sesIcon(s)})),3)}
 <p class="hint">${mo.length?ja+' von '+mo.length+' Sessions in diesem Monat gemacht.':'In diesem Monat hat noch niemand eine Session eingetragen.'} Durchgestrichen heißt ausgefallen, der Smiley zeigt, wie es lief.</p></div>
 <div class="c5side"><div class="card">${dayHead(c.s)}${kvDay(c.s)}${ds.length?`<div class="items">${ds.map(e=>row(e)).join('')}</div>`:'<p class="empty">Nichts eingetragen.</p>'}</div>${upNext(all,e=>row(e,1))}</div></div>`;
}
function lastTimes(pid){const l=calOf(pid).filter(s=>s.von);const s=l[l.length-1];return s?[s.von,s.bis]:['19:00','21:00']}
function statsCard(pid){
 const t=today(),list=calOf(pid),past=list.filter(s=>s.d<=t);
 const ja=past.filter(s=>s.st==='ja'),nein=past.filter(s=>s.st==='nein'),offen=past.filter(s=>!s.st&&s.d<t);
 const m=[1,2,3].map(k=>ja.filter(s=>s.m===k).length),mAll=m[0]+m[1]+m[2];
 const q=ja.length+nein.length?Math.round(ja.length/(ja.length+nein.length)*100):0;
 const weeks=[3,2,1,0].map(w=>{const mon=addDays(monday(t),-7*w),end=addDays(mon,6),ws=list.filter(s=>s.d>=mon&&s.d<=end);return{mon,all:ws.length,ja:ws.filter(s=>s.st==='ja').length}});
 const mx=Math.max(1,...weeks.map(w=>w.all));
 return `<div class="card mt"><h2>Statistik<span class="r">${list.length} Sessions eingetragen</span></h2>
 <div class="kpis"><div class="kpi"><small>Gemacht</small><b>${ja.length}</b></div><div class="kpi"><small>Ausgefallen</small><b>${nein.length}</b></div><div class="kpi"><small>Quote</small><b>${q} %</b></div><div class="kpi"><small>Nicht abgehakt</small><b>${offen.length}</b></div></div>
 <div class="sec">Wie liefen die Sessions?</div>
 ${mAll?`<div class="mbar">${MOODS.map(([k,e],i)=>m[i]?`<span class="m${k}" style="flex:${m[i]}">${e} ${m[i]}</span>`:'').join('')}</div>`:'<p class="empty">Noch keine Session mit Smiley.</p>'}
 <div class="sec">Letzte 4 Wochen</div>
 <div class="wbars">${weeks.map(w=>`<div class="wb"><div class="wbc"><span class="pl" style="height:${Math.round(w.all/mx*100)}%"></span><span class="dn" style="height:${Math.round(w.ja/mx*100)}%"></span></div><small>KW ${kw(w.mon)}</small><b>${w.ja}/${w.all}</b></div>`).join('')}</div>
 <p class="hint">Heller Balken = geplant, kräftiger Balken = gemacht.</p></div>`;
}

/* ---------- Rückblick: was jemand geschrieben hat, nach Themen ---------- */
const JT=[['start','Der Start','Der Start'],['warum','Mein Warum','Mein Warum'],['ziel','Meine Ziele (allgemein)','Ziele'],['j1','In 1 Jahr','1 Jahr',1],['j5','In 5 Jahren','5 Jahre',5],['j10','In 10 Jahren','10 Jahre',10],['mio','Die 1-Million-Euro-Frage','1 Million'],['handy','Meine Handyzeit','Handyzeit'],['sache','Lange aufgeschoben, jetzt erledigt','Aufgeschoben'],['zeiten','Meine Studiozeiten','Studiozeiten'],['stand','Wo ich stehe','Wo ich stehe'],['track','Mein Track','Mein Track'],['sonst','Sonstiges','Sonstiges']];
const JG=[['ziele','Meine Ziele',['ziel','j1','j5','j10','mio']],['alltag','Mein Alltag',['handy','sache','zeiten']]];
/* Die Themen, wie man sie sieht: eine Gruppe oder ein einzelnes Thema, in der Reihenfolge von JT */
const JTH=(()=>{const L=[];JT.forEach(t=>{const g=JG.find(g=>g[2].includes(t[0]));if(!g)L.push({id:t[0],name:t[1],ids:[t[0]]});else if(!L.some(x=>x.id===g[0]))L.push({id:g[0],name:g[1],ids:g[2]})});return L})();
const jT=id=>JT.find(t=>t[0]===id)||JT[JT.length-1];
const jrOf=id=>(D&&D.jr&&D.jr[id])||[];
const fmtL=s=>{const d=parse(s);return isNaN(d)?'':pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear()};
const addYears=(s,n)=>{const [y,m,d]=s.split('-').map(Number),x=new Date(y+n,m-1,d);if(x.getMonth()!==m-1)x.setDate(0);return iso(x)};
function jDue(e){
 const n=jT(e.th)[3];if(!n)return null;
 const due=addYears(e.d,n),days=Math.round((parse(due)-parse(today()))/864e5);
 return{due,now:days<=0,txt:days<=0?'Jetzt zurückschauen':days===1?'noch 1 Tag':days<=400?'noch '+days+' Tage':'noch '+Math.round(days/365.25)+' Jahre'};
}
/* ---------- Handyzeit: Die Zahlen stehen als feste Zeilen im Text (Thema „Meine Handyzeit“), hier werden sie gelesen und gezeichnet ---------- */
const HZ0='2026-12-14',HZN=7;   /* Hausaufgabe 1.3: jede Woche ein Screenshot bis 01.02., also die Wochen ab 14.12. bis 25.01. */
const HL={zeitraum:'z',schnitt:'avg',gesamt:'tot',vorwoche:'vw',tage:'tage',bereiche:'cats',apps:'apps'};
const hMin=x=>{const m=/^\s*(?:(\d+)\s*h)?\s*(?:(\d+)\s*min)?\s*$/i.exec(x||'');return m&&(m[1]||m[2])?(+m[1]||0)*60+(+m[2]||0):0};
const hFmt=m=>{m=Math.round(m);const h=Math.floor(m/60),r=m%60;return [h?h+'\u00a0h':'',r||!h?r+'\u00a0min':''].filter(Boolean).join('\u00a0')};
const hDec=m=>(Math.round(m/6)/10).toLocaleString('de-DE');
const hList=x=>String(x).split(',').map(y=>/^\s*(.+?)\s+((?:\d+\s*h)?\s*(?:\d+\s*min)?)\s*$/i.exec(y)).filter(Boolean).map(m=>[m[1],hMin(m[2])]).filter(y=>y[1]>0);
const deIso=x=>{const m=/(\d{2})\.(\d{2})\.(\d{4})/.exec(x||'');return m?m[3]+'-'+m[2]+'-'+m[1]:''};
function hRead(e){
 const o={e,days:[],cats:[],apps:[]},rest=[];
 String(e.t||'').split('\n').forEach(l=>{
  const m=/^(Zeitraum|Schnitt|Gesamt|Vorwoche|Tage|Bereiche|Apps):\s*(.+)$/i.exec(l.trim()),k=m&&HL[m[1].toLowerCase()];
  if(!k){rest.push(l);return}
  if(k==='z'){const q=m[2].split('bis');o.von=deIso(q[0]);o.bis=deIso(q[1])}
  else if(k==='avg'||k==='tot')o[k]=hMin(m[2]);
  else if(k==='vw'){const q=/([+-]?\d+)/.exec(m[2]);if(q)o.vw=+q[1]}
  else if(k==='tage')o.days=hList(m[2]);
  else o[k]=hList(m[2]).sort((a,b)=>b[1]-a[1]);
 });
 o.rest=rest.join('\n').trim();
 if(!okD(o.von)||!okD(o.bis)||o.bis<o.von)return Object.assign(o,{ok:false,rest:String(e.t||'')});
 o.n=Math.round((parse(o.bis)-parse(o.von))/864e5)+1;
 if(!o.avg&&o.tot)o.avg=o.tot/o.n;
 if(!o.tot&&o.avg)o.tot=o.avg*o.n;
 o.voll=o.n>=7;o.ok=o.avg>0;if(!o.ok)o.rest=String(e.t||'');
 return o;
}
const hAll=id=>jrOf(id).filter(e=>e.th==='handy').map(hRead).filter(h=>h.ok).sort((a,b)=>b.bis.localeCompare(a.bis)||b.von.localeCompare(a.von));
const hSpan=h=>fmt(h.von).slice(3)+' bis '+fmt(h.bis).slice(3);
/* Die 7 Wochen der Hausaufgabe: da, halb da, fehlt oder kommt noch */
function hWeeks(id){
 const l=hAll(id),t=today();
 return Array.from({length:HZN},(_,i)=>{const mon=addDays(HZ0,7*i),end=addDays(mon,6),w=l.filter(h=>monday(h.von)===mon),h=w.find(x=>x.voll)||w[0];return{mon,end,h,st:h?(h.voll?'da':'halb'):end<t?'fehlt':'offen'}});
}
const HST={da:'Screenshot da',halb:'nur Zwischenstand',fehlt:'fehlt noch',offen:'kommt noch'};
const hDots=id=>`<span class="hzw" role="img" aria-label="${esc(hWeeks(id).map(w=>'KW '+kw(w.mon)+': '+HST[w.st]).join(', '))}">${hWeeks(id).map(w=>`<i class="${w.st}" title="KW ${kw(w.mon)}: ${HST[w.st]}"></i>`).join('')}</span>`;
function hFacts(h){
 const f=[],WN={Mo:'Montag',Di:'Dienstag',Mi:'Mittwoch',Do:'Donnerstag',Fr:'Freitag',Sa:'Samstag',So:'Sonntag'},wn=x=>WN[x]||x;
 if(h.days.length>2){const d=h.days.slice().sort((a,b)=>b[1]-a[1]),z=d[d.length-1];f.push(`Der längste Tag war ${wn(d[0][0])} mit etwa ${hFmt(d[0][1])}, der kürzeste ${wn(z[0])} mit etwa ${hFmt(z[1])}.`)}
 if(!h.voll)f.push(`Das ist nur ein Zwischenstand über ${h.n===1?'einen Tag':h.n+' Tage'}, der letzte Tag lief beim Screenshot noch. Für den Vergleich zählt erst die ganze Woche.`);
 if(h.apps.length>1&&h.tot)f.push(`${h.apps[0][0]} und ${h.apps[1][0]} machen zusammen ${Math.round((h.apps[0][1]+h.apps[1][1])/h.tot*100)} % der Zeit aus.`);
 if(h.avg>=120)f.push('Eine Stunde weniger am Tag bringt 7 Stunden in der Woche. Das sind 14 Studio-Sessions mit je 30 Minuten.');
 return f;
}
function hBars(list,max,tot){return `<ul class="hzl">${list.map(([n,m])=>`<li><span class="n">${esc(n)}</span><span class="v">${hFmt(m)}${tot?`<small>${Math.round(m/tot*100)} %</small>`:''}</span><span class="b"><i style="width:${Math.max(1.5,m/max*100).toFixed(1)}%"></i></span></li>`).join('')}</ul>`}
function hChart(h){
 const mx=Math.max(...h.days.map(d=>d[1])),top=h.days.findIndex(d=>d[1]===mx);
 return `<div class="hzd" style="--n:${h.days.length}">${h.days.map(([n,m],i)=>`<div class="${i===top?'mxd':''}" title="${esc(n)}: etwa ${hFmt(m)}"><b>${hDec(m)}</b><span><i style="height:${(m/mx*100).toFixed(1)}%"></i></span><small>${esc(n)}</small></div>`).join('')}</div><p class="hint">Stunden pro Tag, aus den Balken im Screenshot abgelesen und deshalb nur ungefähr.</p>`;
}
function hTrend(id){
 const l=hAll(id).filter(h=>h.voll).reverse();if(l.length<2)return'';
 const mx=Math.max(...l.map(h=>h.avg)),a=l[0],b=l[l.length-1],d=Math.round(b.avg-a.avg);
 return `<div class="sec">Woche für Woche</div>${hBars(l.map(h=>['KW '+kw(h.von),h.avg]),mx)}<p class="hint">${Math.abs(d)<5?'Seit dem ersten Screenshot ist die Zeit fast gleich geblieben.':`Seit dem ersten Screenshot sind es ${hFmt(Math.abs(d))} am Tag ${d<0?'weniger':'mehr'}.`}</p>`;
}
function hView(p,mode){
 const all=jrOf(p.id).filter(e=>e.th==='handy').sort((a,b)=>a.d.localeCompare(b.d)),h=hAll(p.id)[0],ws=hWeeks(p.id);
 return `<div class="card mt" style="--c:${col(p)}"><h2>Meine Handyzeit<span class="r">${h?'Letzter Screenshot: '+hSpan(h):'Noch kein Screenshot ausgewertet'}</span></h2>
 ${h?`<div class="hzt"><div class="hzb"><b>${hFmt(h.avg)}</b><span>am Tag im Schnitt</span><small>${hFmt(h.tot)} insgesamt${typeof h.vw==='number'?`, ${h.vw?Math.abs(h.vw)+' % '+(h.vw>0?'mehr':'weniger')+' als in der Woche davor':'genauso viel wie in der Woche davor'}`:''}${h.voll?'':'. Zwischenstand'}</small></div><ul class="hzf">${hFacts(h).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
 <div class="hzg">${h.days.length?`<div><div class="sec">Tag für Tag</div>${hChart(h)}</div>`:''}${h.apps.length?`<div><div class="sec">Wohin die Zeit geht</div>${hBars(h.apps.slice(0,6),h.apps[0][1],h.tot)}</div>`:''}${h.cats.length?`<div><div class="sec">Nach Bereichen</div>${hBars(h.cats,h.cats[0][1],h.tot)}</div>`:''}${hTrend(p.id)?`<div>${hTrend(p.id)}</div>`:''}</div>`:''}
 <div class="sec">Ein Screenshot pro Woche bis 01.02.</div><ol class="hzk">${ws.map(w=>`<li class="${w.st}"><b>KW ${kw(w.mon)}</b><span>${w.h?hFmt(w.h.avg):HST[w.st]}</span>${w.st==='halb'?'<small>Zwischenstand</small>':''}</li>`).join('')}</ol>
 <div class="hzj">${all.map(e=>{const x=hRead(e);return jEntry(p,Object.assign({},e,{t:x.ok?x.rest:e.t,hz:x.ok?hSpan(x):''}),mode)}).join('')}</div></div>`;
}
/* Masterboard: alle auf einen Blick */
function hBoard(A){
 const L=A.map(p=>({p,h:hAll(p.id)[0]})),mx=Math.max(1,...L.map(x=>x.h?x.h.avg:0)),n=L.filter(x=>x.h).length,t=jid=>jrOf(jid).some(e=>e.th==='handy');
 return `<div class="card mt"><h2>Handyzeiten<span class="r">${n} von ${A.length} haben einen Screenshot geschickt</span></h2><div class="hzm">${L.map(({p,h})=>`<button class="hzr" style="--c:${col(p)}" data-a="sel" data-id="${esc(p.id)}" data-tab="rueckblick" data-th="${t(p.id)?'handy':''}">${symT(p.sym,col(p))}<span class="nm">${esc(p.name)}</span><span class="b">${h?`<i style="width:${(h.avg/mx*100).toFixed(1)}%"${h.voll?'':' class="halb"'}></i>`:''}</span><span class="v">${h?`${hFmt(h.avg)}<small>${h.voll?'am Tag, KW '+kw(h.von):'am Tag, nur '+h.n+(h.n===1?' Tag':' Tage')}</small>`:`<em>${t(p.id)?'nur Text, kein Bild':'noch nichts da'}</em>`}</span>${hDots(p.id)}</button>`).join('')}</div>
 <p class="hint">Die 7 Kästchen sind die Wochen bis zum 01.02.: voll heißt Screenshot da, halb heißt Zwischenstand, rot durchgestrichen heißt fehlt. Tipp auf jemanden für die ganze Auswertung.</p></div>`;
}
function jEntry(p,e,mode){
 const [ch,id]=String(e.m||'').split('/'),due=jDue(e),foot=(e.pdf?`<button class="btn s" data-a="pdf" data-pid="${esc(p.id)}" data-id="${esc(e.id)}">PDF ansehen</button>`:'')+(ch&&id?`<a href="https://discord.com/channels/${GUILD}/${esc(ch)}/${esc(id)}" target="_blank" rel="noopener">In Discord ansehen</a>`:'')+(mode==='admin'?`<button class="btn g s" data-a="jedit" data-pid="${esc(p.id)}" data-id="${esc(e.id)}">Bearbeiten</button><button class="btn g s" data-a="jdel" data-pid="${esc(p.id)}" data-id="${esc(e.id)}">Löschen</button>`:'');
 return `<article class="jr"><div class="jh"><b>${esc(fmtL(e.d))}</b>${e.hz?`<span>Screenshot ${esc(e.hz)}</span>`:''}</div>
 ${due?`<div class="jd${due.now?' now':''}"><b>${esc(due.txt)}</b><span>Rückblick am ${esc(fmtL(due.due))}</span></div>`:''}${e.t?`<p class="jt">${esc(e.t)}</p>`:''}
 ${foot?`<div class="jm">${foot}</div>`:''}</article>`;
}
function jView(p,mode){
 const c=col(p),all=jrOf(p.id),has=id=>all.some(e=>e.th===id),of=id=>all.filter(e=>e.th===id).sort((a,b)=>a.d.localeCompare(b.d));   /* das Älteste steht oben */
 const mine=mode!=='admin',cats=JTH.filter(x=>x.ids.some(has));
 if(selJ&&!has(selJ)&&!cats.some(x=>x.id===selJ))selJ='';
 if(!all.length)return `<div class="card"><p class="empty">${mine?'Sobald Kevin deine ersten Antworten einträgt, kannst du sie hier jederzeit nachlesen, zum Beispiel warum du Musik machst und wo du in einem Jahr sein willst.':'Für '+esc(p.name)+' ist noch kein Text eingetragen.'}</p></div>`+(mine?'':jForm(p));
 let h=`<div class="chips"><button class="chip${selJ?'':' on'}" data-a="jsel" data-th="">Alles</button>${cats.map(x=>`<button class="chip${selJ===x.id||x.ids.includes(selJ)?' on':''}" data-a="jsel" data-th="${x.id}">${esc(x.name)}</button>`).join('')}</div>${mine?'':`<p class="hint">${esc(p.name)} sieht diese Texte auf der eigenen Seite auch.</p>`}`;
 const list=id=>of(id).map(e=>jEntry(p,e,mode)).join('');
 const card=(title,body,cls)=>`<div class="card mt${cls?' '+cls:''}" style="--c:${c}"><h2>${esc(title)}</h2>${body}</div>`;
 /* ein Thema: allein eine Karte, als Gruppe mit Zwischenüberschriften. Die Handyzeit behält ihre eigene Karte mit der Auswertung. */
 const thema=x=>{
  if(x.ids.length===1)return x.id==='handy'?hView(p,mode):card(x.name,list(x.id),x.id==='warum'?'jbig':'');
  const ids=x.ids.filter(has),rest=ids.filter(i=>i!=='handy');
  return (ids.includes('handy')?hView(p,mode):'')+(rest.length?card(x.name,`<div class="jl${x.id==='ziele'?' rail':''}">${rest.map(i=>`<section>${i==='ziel'?'':`<h3>${esc(jT(i)[1])}</h3>`}${list(i)}</section>`).join('')}</div>`):'');
 };
 const x=selJ&&cats.find(x=>x.id===selJ);
 if(selJ==='handy')h+=hView(p,mode);
 else if(x)h+=thema(x);
 else if(selJ)h+=card(jT(selJ)[1],list(selJ));
 else cats.forEach(x=>{h+=thema(x)});
 return h+(mine?'':jForm(p));
}
const jDraft=pid=>jDrafts[pid]=jDrafts[pid]||{id:'',th:'warum',d:today(),t:'',a:'',m:''};
function jForm(p){
 const f=jDraft(p.id);
 return `<div class="card mt" id="jform" style="scroll-margin-top:84px"><h2>${f.id?'Text bearbeiten':'Text eintragen'}</h2>
 <form data-form="jr" data-pid="${esc(p.id)}"><div class="row"><label>Thema<select name="th">${JT.map(t=>`<option value="${t[0]}"${f.th===t[0]?' selected':''}>${esc(t[1])}</option>`).join('')}</select></label><label style="flex:0 1 190px">Geschrieben am<input type="date" name="d" value="${esc(f.d)}" required></label></div>
 <p class="hint" id="hzhint"${f.th==='handy'?'':' hidden'}>Mit diesen Zeilen zeichnet das Board die Auswertung (alles freiwillig außer Zeitraum und Schnitt oder Gesamt):<br>Zeitraum: 14.12.2026 bis 20.12.2026<br>Schnitt: 5h 10min<br>Gesamt: 36h 10min<br>Vorwoche: -7 %<br>Tage: Mo 5h, Di 4h 30min<br>Bereiche: Soziale Netze 12h, Unterhaltung 9h<br>Apps: YouTube 8h, Instagram 6h</p>
 <label class="mt">Text von ${esc(p.name)}<textarea name="t" maxlength="6000" style="height:150px">${esc(f.t)}</textarea></label>
 <label class="mt">Link zur Discord-Nachricht (freiwillig)<input name="m" value="${esc(f.m)}" placeholder="Rechtsklick auf die Nachricht, Nachrichtenlink kopieren"></label>
 <div class="row mt"><button class="btn">${f.id?'Änderung speichern':'Eintragen'}</button>${f.id?`<button type="button" class="btn g" data-a="jcancel" data-pid="${esc(p.id)}">Abbrechen</button>`:''}</div></form></div>`;
}
function jTeaser(p){
 const all=jrOf(p.id),c=col(p);
 if(!all.length)return `<div class="card"><h2>Rückblick</h2><p class="empty">Hier liest du später nach, was du dir vorgenommen hast. Deine ersten Texte kommen aus den Hausaufgaben in Kapitel 1.</p></div>`;
 const e=all.filter(e=>jDue(e)&&jDue(e).now).pop()||all.filter(e=>e.th==='j1').pop()||all.filter(e=>e.th==='warum').pop()||all.filter(e=>e.th!=='handy').pop()||all[all.length-1],due=jDue(e);
 return `<div class="card" style="--c:${c}"><h2>${esc(e.th==='j1'?'Hier willst du in einem Jahr sein':jT(e.th)[1])}</h2>${due?`<div class="jd${due.now?' now':''}"><b>${esc(due.txt)}</b></div>`:''}<p class="quote">${esc(e.th==='handy'?hRead(e).rest||'Deine Auswertung ist da.':e.t)}</p><div class="foot"><button class="btn g" data-a="nav" data-id="rueckblick">${all.length>1?'Alle '+all.length+' Texte lesen':'Rückblick öffnen'}</button></div></div>`;
}

/* ---------- Login ---------- */
function viewLogin(){
 return `<div class="main nonav"><header class="top"><span class="brand"><span class="bm" aria-hidden="true">Cs</span><span>Catalystik<br>Synthesis</span></span>
 <button class="tb" data-a="skinOpen">${I.pal}<span>Skin</span></button></header>
 <div class="head"><div class="hx"><h1>Wähle dein Element</h1><p>Tipp auf deinen Namen und gib dein Passwort ein.</p></div></div>
 ${loginErr?`<div class="note">${esc(loginErr)}</div>`:''}
 ${loginUsers?loginUsers.length?ptable(loginUsers):'<p class="empty">Noch keine Zugänge freigeschaltet.</p>':'<p class="load">Lädt …</p>'}
 <section class="block"><div class="sh"><h2>Der Weg zum eigenen Track</h2><span class="r">14 Kapitel Psytrance-Mentoring</span></div><div class="path demo" aria-hidden="true">${CH.filter(([k])=>k!=='3.6').map(([k])=>{const [s,n,g]=EL[k];return `<div class="el g-${g}"><span class="z">${k}</span><span class="sy">${s}</span><span class="nm">${esc(n)}</span></div>`}).join('')}</div>
 <div class="plg">${GRP.map(([g,n])=>`<span class="g-${g}"><i></i>${n}</span>`).join('')}</div></section>
 <p class="ver">Catalystik Synthesis ${VER}</p></div>`;
}
/* Login als Periodensystem. Ruhende Leute (wartet, pausiert, raus) bleiben versteckt, bis Kevin sie aktiv stellt.
   Der Test-Schüler steht nie hier, Kevin öffnet ihn im Masterboard über „Schüleransicht“. */
function ptable(us){
 const R=u=>u.role==='admin'?'ad':u.role==='mentor'?'me':(!u.status||u.status==='aktiv')?'re':'';
 let z=0;
 const grp=(k,title,sub)=>{const l=us.filter(u=>R(u)===k);return l.length?`<div class="pg c-${k} g-${k}" style="--n:${l.length}"><div class="pgh c-${k}"><h2>${title}</h2>${sub?`<span>${sub}</span>`:''}</div>${l.map(u=>`<button class="el c-${k}" data-a="lsel" data-id="${esc(u.id)}" aria-label="${esc(u.name)} anmelden"><span class="z">${++z}</span>${k==='me'&&u.kap?`<span class="rl">Kap. ${esc(u.kap)}</span>`:''}<span class="sy${x3(u.sym||'')}">${esc(u.sym||u.name.slice(0,2))}</span><span class="nm">${esc(u.name)}</span></button>`).join('')}</div>`:''};
 return `<div class="pt">${grp('re','Reagenzien','Schüler im Mentoring')}${grp('me','Mentoren')}${grp('ad','Leitung')}<p class="pgn">Dein Passwort bekommst du von Kevin. Danach bleibst du auf diesem Gerät angemeldet.</p></div>`;
}

function loginSheet(u,err,busy){
 sheet(`<h2>${esc(u.name)}<button class="btn g s" data-a="sheetClose">Schließen</button></h2>
 <form data-form="login" data-id="${esc(u.id)}"><input type="text" name="username" value="${esc(u.id)}" autocomplete="username" hidden>
 <label>Passwort<input type="password" name="pw" autocomplete="current-password" required ${busy?'disabled':''}></label>
 ${err?`<p class="hint" style="color:var(--red)">${esc(err)}</p>`:''}
 <button class="btn mt" ${busy?'disabled':''}>${busy?'Prüft …':'Einloggen'}</button></form>
 <p class="hint">Passwort vergessen? Sag Kevin Bescheid, er setzt es zurück.</p>`);
 const f=sheetEl.querySelector('input[name=pw]');if(f&&!busy)setTimeout(()=>f.focus(),60);
}

/* Erstes Einloggen mit Startpasswort (oder nach dem Zurücksetzen): eigenes Passwort aussuchen */
function viewNeu(){
 return `<div class="main nonav"><header class="top"><span class="brand"><span class="bm" aria-hidden="true">Cs</span><span>Catalystik<br>Synthesis</span></span>
 <button class="tb" data-a="skinOpen">${I.pal}<span>Skin</span></button></header>
 <div class="head"><div class="hx"><h1>Such dir dein eigenes Passwort aus</h1><p>Das Startpasswort war nur für den ersten Login. Ab jetzt gilt deins.</p></div></div>
 <div class="card mt"><form data-form="neupw"><input type="text" name="username" value="${esc(token.split('.')[0])}" autocomplete="username" hidden>
 <div class="prof"><label>Dein neues Passwort<input type="password" name="pw" autocomplete="new-password" minlength="4" required ${neuBusy?'disabled':''}></label><label>Nochmal dasselbe<input type="password" name="pw2" autocomplete="new-password" minlength="4" required ${neuBusy?'disabled':''}></label></div>
 ${neuErr?`<p class="hint" style="color:var(--red)" role="alert">${esc(neuErr)}</p>`:''}
 <div class="row mt"><button class="btn p" ${neuBusy?'disabled':''}>${neuBusy?'Speichert …':'Speichern und los'}</button><button type="button" class="btn g" data-a="logout">Abmelden</button></div></form>
 <p class="hint">Mindestens 4 Zeichen. Du kannst es später unter „Konto“ jederzeit ändern.</p></div>
 <p class="ver">Catalystik Synthesis ${VER}</p></div>`;
}

/* ---------- Ansicht: Schüler ---------- */
const STABS=NAVS.reagenz;
function viewReagenz(){
 const p=people()[0];
 if(!p)return `<div class="main nonav">${topbar()}<div class="card mt"><p class="empty">Für dich ist noch nichts angelegt. Sag Kevin Bescheid.</p></div></div>`;
 if(!STABS.some(x=>x[0]===tab))tab='uebersicht';
 const H=(t,s)=>`<div class="head"><div class="hx"><h1>${t}</h1><p>${s}</p></div></div>`;
 const body=tab==='kapitel'?H('Deine Kapitel','Tipp auf ein Element, dann siehst du die Videos und Hausaufgaben dazu.')+rKapitel(p)
  :tab==='song'?H('Dein Song','Er wächst mit jedem Video ein Stück weiter.')+songView(p,'view')
  :tab==='rueckblick'?H('Dein Rückblick',jrOf(p.id).length?'Das hast du geschrieben. Schau immer mal wieder rein und vergleich, wo du heute stehst.':'Hier sammeln sich deine Texte aus den Hausaufgaben.')+jView(p,'view')
  :tab==='kalender'?H('Dein Studio-Kalender','Plan deine Sessions und hak sie danach ab. Unten in jedem Tag steht, wann Kevin arbeitet, frei hat oder unterwegs ist.')+calView(p.id)+statsCard(p.id)
  :rHeute(p);
 return `<div class="main" style="--c:${col(p)}">${topbar()}${body}<p class="ver">Catalystik Synthesis ${VER}</p></div>`;
}
/* Der eine nächste Schritt, groß und mit passendem Knopf */
function nextCard(p){
 const L=openList(p);
 if(!L.length&&CH.every(([k])=>eff(p,k)==='gesperrt'))return `<section class="next g-a" style="grid-template-columns:minmax(0,1fr)"><div class="nb"><h2>Gleich geht’s los</h2><p class="nt">Kevin schaltet dein erstes Kapitel noch frei. Dann steht hier dein erster Schritt.</p></div></section>`;
 if(!L.length)return `<section class="next g-a" style="grid-template-columns:minmax(0,1fr)"><div class="nb"><h2>Alles erledigt</h2><p class="nt">Sobald Kevin das nächste Kapitel freischaltet, geht es hier weiter. Bis dahin: ab ins Studio.</p><div class="na"><button class="btn p" data-a="nav" data-id="kalender">Session planen</button></div></div></section>`;
 const x=L[0],k=x.k,g=(EL[k]||[0,0,'b'])[2],vid=x.l&&x.l.v,own=p.chid?dch(p.chid):dch(''),kn=p.channel?'#'+p.channel:'Discord';
 const title=x.v?x.l.t:x.l?x.l.t:uText(x.u).replace(/^Video\s+[\d.]+:\s*/,''),txt=x.v?'Schau dir das Video an.'+(x.l.us.length?' Danach kommt die Hausaufgabe dazu.':''):x.l?uText(x.u):x.u.ex&&x.u.ex.txt||'Mach die Aufgabe und zeig Kevin dein Ergebnis.';
 const fl=[];if(vid)fl.push(['Video gucken',x.v?'nu':'ok']);
 if(!x.v||x.l.us.length){fl.push(['In Discord posten',x.v?'':'nu']);fl.push(['Kevin hakt ab',''])}
 const rest=L.slice(1,3);
 return `<section class="next g-${g}"><div class="nb"><p class="nk">Als Nächstes in ${esc(k==='P'?'deinem Projekt':k==='A'?'deinen Aufgaben':chName(k))}</p><h2>${esc(title)}</h2><p class="nt">${esc(txt)}</p>
 ${fl.length>1?`<ol class="flow">${fl.map(([t,s],i)=>`<li class="${s}"${s==='nu'?' aria-current="step"':''}><b>${s==='ok'?'✓':i+1}</b>${t}</li>`).join('')}</ol>`:''}
 <div class="na">${x.v?`<a class="btn p" href="${dch(CHD[k])}" ${ext}>Zum Video</a><button class="btn g" data-a="vw" data-pid="${esc(p.id)}" data-id="${esc(x.v.id)}">Hab ich geguckt</button>`:`<a class="btn p" href="${own}" ${ext}>In ${esc(kn)} posten</a>${CHD[k]?`<a class="btn g" href="${dch(CHD[k])}" ${ext}>Aufgabe nachlesen</a>`:''}`}</div></div>
 <div class="nd"><h3>Danach</h3>${rest.length?`<ul class="dl">${rest.map(y=>`<li>${esc(short(openTxt(y),80))}${y.k===k?'':`<small>${esc(y.k==='A'||y.k==='P'?chT(y.k):chName(y.k))}</small>`}</li>`).join('')}${L.length>3?`<li>und ${L.length-3===1?'eine weitere Sache':(L.length-3)+' weitere Sachen'}</li>`:''}</ul>`:'<p class="empty" style="margin-bottom:18px">Nichts mehr. Das ist gerade die letzte offene Sache.</p>'}<button class="btn g" data-a="nav" data-id="kapitel">Alle Kapitel</button></div></section>`;
}
function rHeute(p){
 const n=openList(p).length,c=col(p),started=Object.keys(p.steps).length||Object.keys(p.vw).length,wk=weekStats([p.id],monday(today())),dc=doneCh(p),nx=openList(p)[0];
 return `<div class="head">${symT(p.sym,c,'l')}<div class="hx"><h1>Hey ${esc(p.name)}</h1><p>${!started&&n?'Schön, dass du da bist. Fang einfach mit dem ersten Schritt an.':n===0?(CH.every(([k])=>eff(p,k)==='gesperrt')?'Schön, dass du da bist.':'Du bist auf dem neuesten Stand.'):n===1?'Eine Sache ist gerade offen.':n+' Sachen sind gerade offen. Mach eine nach der anderen.'}</p></div></div>
 ${nextCard(p)}
 <section class="block"><div class="sh"><h2>Dein Weg zum eigenen Track</h2><span class="r">${dc} von ${chZ().length} Kapiteln geschafft</span></div>${pathView(p,{now:nx&&EL[nx.k]?nx.k:'',leg:1})}</section>
 <div class="duo block"><div class="card"><h2>Deine Woche im Studio</h2>${weekStrip([p.id],'me')}<p class="wkt">${wk.all?wk.ja+' von '+wk.all+' Sessions gemacht.':'Für diese Woche ist noch keine Session geplant. Schon 30 Minuten zählen.'}</p>${soonRows([p.id],2)}<div class="foot"><button class="btn g" data-a="plan">Session planen</button></div></div>${jTeaser(p)}</div>`;
}
const curK=p=>{const x=openList(p).find(x=>EL[x.k]);if(x)return x.k;const o=chZ().filter(([k])=>eff(p,k)!=='gesperrt');return o.length?o[o.length-1][0]:'0'};
function rKapitel(p){
 const k=EL[selK]?selK:curK(p);
 return `${units(p,'A').length?listCard(p,'A','view')+'<div class="mt"></div>':''}${pathView(p,{sel:k})}<div class="mt"></div>${chapterCard(p,k,'view')}${p.extra.some(x=>x.kap==='P')||p.projekt==='hat eins'&&units(p,'P').length?listCard(p,'P','view'):''}`;
}

/* ---------- Song-Übersicht: wächst mit den Videos. Ein Schritt steht beim Video (v.s) und zeigt den Stand der Hausaufgabe dazu. ---------- */
function songSteps(p){
 const out=[];
 CH.forEach(([k])=>{
  if(eff(p,k)==='gesperrt')return;const us=units(p,k);
  (VIDS()[k]||[]).forEach(v=>{
   if(!v.s||!v.s.t)return;const no=v.id.replace(/-/g,'.');
   const hw=us.filter(u=>v.s.h?v.s.h.includes(u.id):u.block?u.block.id===(v.b||v.id):u.ex&&(VT.exec(u.ex.t)||[])[1]===no);
   const ok=hw.length?hw.every(isDone):!!vidState(p,v);
   out.push({k,v,no,t:v.s.t,w:v.s.w||'',hw,ok,d:ok?(hw.map(u=>u.st&&u.st.d||'').sort().pop()||(vidState(p,v)||{}).d||''):''});
  });
 });
 const i=out.findIndex(x=>!x.ok);if(i>=0)out[i].nu=true;
 return out;
}
const songClips=(L,big)=>`<span class="sgc${big?' big':''}" aria-hidden="true">${L.map((x,i)=>`<i class="g-${(EL[x.k]||[])[2]||'a'}${x.ok?' ok':x.nu?' nu':''}" style="--i:${i}"></i>`).join('')}<i class="wz" style="--i:${L.length}"></i></span>`;
function songView(p,mode){
 const L=songSteps(p),nu=L.find(x=>x.nu),n=L.filter(x=>x.ok).length,adm=mode==='admin',idee=jrOf(p.id).filter(e=>e.th==='track'&&String(e.t||'').trim()).sort((a,b)=>String(b.d).localeCompare(String(a.d)))[0];
 const own=p.chid?dch(p.chid):dch('');
 if(!L.length)return `<div class="card sg0">${songClips([],1)}<h2>Hier entsteht ${adm?'der Song von '+esc(p.name):'dein Song'}</h2><p class="empty">Mit den Videos kommen nach und nach die Schritte dazu, vom leeren Projekt bis zum fertigen Track.</p></div>`;
 return `<section class="sg">
 <div class="sgt">${songClips(L,1)}<p><b>${n} von ${L.length}</b> ${L.length===1?'Schritt':'Schritten'} geschafft</p></div>
 ${nu?`<div class="next g-${(EL[nu.k]||[])[2]||'a'} sgn"><div class="nb"><p class="nk">${adm?esc(p.name)+' ist gerade hier':'Jetzt dran'}</p><h2>${esc(nu.t)}</h2><p class="nt">${esc(nu.w)}</p>
 <div class="na">${adm?`<button class="btn g" data-a="chap" data-pid="${esc(p.id)}" data-k="${esc(nu.k)}">Hausaufgabe öffnen</button>`:`<a class="btn p" href="${own}" ${ext}>In Discord posten</a><button class="btn g" data-a="chap" data-pid="${esc(p.id)}" data-k="${esc(nu.k)}">Zu Video ${esc(nu.no)}</button>`}</div></div></div>`
  :`<div class="card sgf"><h2>Alles geschafft, was bis jetzt dran war</h2><p class="empty">Der nächste Schritt kommt mit einem der nächsten Videos.</p></div>`}
 <ol class="sgl">${L.map((x,i)=>`<li class="g-${(EL[x.k]||[])[2]||'a'}${x.ok?' ok':x.nu?' nu':''}" style="--i:${i}"><span class="kn">${x.ok?'✓':i+1}</span><div><h3>${esc(x.t)}</h3>${x.nu?'':`<p>${esc(x.w)}</p>`}<small>Video ${esc(x.no)}${x.ok?(x.hw.length?', bestanden':', geguckt')+(x.d?' am '+esc(fmt(x.d)):''):x.nu?', gerade dran':', offen'}</small></div></li>`).join('')}
 <li class="wz" style="--i:${L.length}"><span class="kn"></span><div><p>Hier geht es mit den nächsten Videos weiter.</p></div></li></ol>
 ${idee?`<div class="card sgi"><h2>${adm?'Die Idee':'Deine Idee'}</h2><p>${esc(idee.t.trim())}</p>${idee.t.trim().length>180||idee.t.trim().split('\n').length>4?`<div class="foot"><button class="btn g" ${adm?'data-a="tab" data-tab="rueckblick"':'data-a="nav" data-id="rueckblick"'}>Ganz lesen</button></div>`:''}</div>`:''}</section>`;
}
/* Einblenden nur beim Öffnen der Seite, nicht bei jedem Nachladen */
let frTm=0;
function frisch(){root.classList.add('frisch');clearTimeout(frTm);frTm=setTimeout(()=>root.classList.remove('frisch'),1500)}
/* Masterboard: wer ist bei welchem Song-Schritt */
function songBoard(A){
 const R=A.map(p=>({p,L:songSteps(p)}));if(!R.some(r=>r.L.length))return'';
 return `<div class="card mt"><h2>Wer ist wo mit dem Song?</h2><div class="sgb">${R.map(({p,L})=>{const nu=L.find(x=>x.nu),n=L.filter(x=>x.ok).length;return `<button data-a="sel" data-id="${esc(p.id)}" data-tab="song" aria-label="${esc(p.name)}: ${n} von ${L.length} Song-Schritten geschafft">${symT(p.sym,col(p))}<span class="nm">${esc(p.name)}</span>${songClips(L)}<span class="wo">${L.length?nu?esc(nu.t):'Alles geschafft':'Noch kein Schritt frei'}</span><span class="z">${L.length?n+' von '+L.length:''}</span></button>`}).join('')}</div></div>`;
}

/* ---------- Ansicht: Mentor ---------- */
function viewMentor(){
 const me=ME(),k=me.kap,A=people().filter(p=>p.status==='aktiv');
 if(!k)return `<div class="main nonav">${topbar()}<div class="card mt"><p class="empty">Dir ist noch kein Kapitel zugeordnet. Sag Kevin Bescheid.</p></div></div>`;
 fixSel();const p=P(sel);
 return `<div class="main nonav">${topbar()}
 <div class="head"><div class="hx"><h1>${esc(chName(k))}</h1><p>Hey ${esc(me.name)}, das ist dein Kapitel. Wähl jemanden aus und setz den Haken, wenn eine Hausaufgabe bestanden ist.</p></div></div>
 ${A.length?`<div class="tiles">${A.map(q=>{const us=units(q,k),d=us.filter(isDone).length;return `<button class="tile${q.id===sel?' on':''}" style="--c:${col(q)}" data-a="sel" data-id="${esc(q.id)}" aria-pressed="${q.id===sel}"><span class="th">${symT(q.sym,col(q),'m')}<span><span class="nm">${esc(q.name)}</span><span class="st2">${eff(q,k)==='gesperrt'?'Kapitel noch gesperrt':us.length?d+' von '+us.length+' bestanden':'noch keine Hausaufgaben'}</span></span></span></button>`}).join('')}</div>`:'<p class="empty">Noch keine aktiven Schüler.</p>'}
 ${p?`<section id="person" class="mt" data-pid="${esc(p.id)}" style="scroll-margin-top:84px"><div class="sh block"><h2>${esc(p.name)}</h2></div>${chapterCard(p,k,'mentor')}</section>`:''}
 <p class="ver">Catalystik Synthesis ${VER}</p></div>`;
}

/* ---------- Ansicht: Admin (Masterboard) ---------- */
function allAlerts(){
 const out=[];people().filter(p=>p.status!=='raus').forEach(p=>alertsOf(p.id).forEach(a=>out.push({p,a})));
 return out.sort((x,y)=>String(x.a.at).localeCompare(String(y.a.at)));
}
const dlink=a=>`https://discord.com/channels/${GUILD}/${a.ch}/${a.id}`;
const alertRow=({p,a})=>`<div class="item">${symT(p.sym,col(p))}<span class="t"><b>${esc(p.name)}</b> hat gepostet, ${esc(fmtTs(a.at))}${a.txt||a.n?`<small>${a.txt?'„'+esc(short(a.txt,110))+'“':''}${a.n?' '+(a.n===1?'1 Anhang':a.n+' Anhänge'):''}</small>`:''}</span><span class="acts"><a class="btn g s" href="${esc(dlink(a))}" ${ext}>In Discord lesen</a><button class="btn g s" data-a="abest" data-pid="${esc(p.id)}" data-id="${esc(a.id)}">Bestanden …</button><button class="btn s" data-a="seen" data-pid="${esc(p.id)}" data-id="${esc(a.id)}">Gesehen</button></span></div>`;
function dcText(){const dc=D.dc||{};return !dc.on?'Der Discord-Check ist noch nicht verbunden.':dc.err?'Der Discord-Check hat ein Problem: '+dc.err:dc.at?'Discord zuletzt geprüft: '+seenTxt(dc.at):'Der Discord-Check startet gleich.'}
/* Alle Schüler × alle Kapitel auf einen Blick */
function matrix(A){
 const zu=CH.map(([k])=>A.every(p=>eff(p,k)==='gesperrt'));
 return `<div class="mxw"><table class="mx"><thead><tr><th class="mn"></th>${CH.map(([k,n],i)=>`<th class="${zu[i]?'zz':''}"><button class="mhd g-${EL[k][2]}${zu[i]?' zu':''}" data-a="kapall" data-k="${k}" title="${esc(n)} für alle freischalten oder sperren" aria-label="Kapitel ${k}, ${esc(n)}"><small>${k}</small>${EL[k][0]}</button></th>`).join('')}<th class="mw"></th></tr></thead><tbody>
 ${A.map(p=>{const al=alertsOf(p.id).length,nx=nextStep(p);return `<tr><td class="mn"><button class="mp" data-a="sel" data-id="${esc(p.id)}" data-tab="uebersicht">${symT(p.sym,col(p))}<span class="mpn">${esc(p.name)}</span>${al?'<span class="al" title="Hat gepostet"></span>':''}</button></td>${CH.map(([k,n],i)=>{const st=eff(p,k),z=st==='gesperrt',f=z?0:fill(p,k),v=st==='fertig';return `<td class="${zu[i]?'zz':''}"><button class="mc g-${EL[k][2]}${z?' zu':''}${v?' voll':''}" style="--p:${f}" data-a="chap" data-pid="${esc(p.id)}" data-k="${k}" title="${esc(p.name)}, ${esc(n)}: ${z?'gesperrt':v?'geschafft':f+' %'}" aria-label="${esc(p.name)}, ${esc(n)}: ${z?'gesperrt':v?'geschafft':f+' Prozent'}">${v?'✓':f?'<span class="lq"></span>':''}</button></td>`}).join('')}<td class="mw"><span class="mt1">${esc(nx.text)}</span></td></tr>`}).join('')}</tbody></table></div>`;
}
/* Offene Aufgaben über alle Schüler */
function boardRows(){
 const rows=new Map();
 act().forEach(p=>todo(p).forEach(u=>{
  const key=u.ex?(u.ex.g?'g:'+u.ex.g+':'+(u.solo?'':u.t):'x:'+u.id):u.id;
  let r=rows.get(key);
  if(!r){r={t:u.ex?(u.ex.g?'':'Extra für '+p.name+': ')+(u.solo?u.t:u.ex.t+', '+u.t):u.n,k:u.k,kn:u.kn,o:(u.k==='A'?-1:u.k==='P'?99:CH.findIndex(c=>c[0]===u.k))*1000+rows.size,open:[],done:0,all:0};rows.set(key,r)}
  r.all++;if(isDone(u))r.done++;else r.open.push(p);
 }));
 return [...rows.values()].sort((a,b)=>a.o-b.o);
}
function board(){
 const list=boardRows(),open=list.filter(r=>r.open.length),fin=list.filter(r=>!r.open.length);
 const row=r=>`<div class="brow"><div class="bh"><span class="t">${esc(r.t)}<small>${esc(chT(r.k))}</small></span><span class="n">${r.done} von ${r.all} bestanden</span></div>${r.open.length?`<div class="chips">${r.open.map(p=>`<button class="pc" style="--c:${col(p)}" data-a="chap" data-pid="${esc(p.id)}" data-k="${esc(r.k)}"><i></i>${esc(p.name)}</button>`).join('')}</div>`:''}</div>`;
 return `<div class="card"><h2>Bei wem ist noch was offen?</h2>${open.length?open.map(row).join(''):'<p class="empty">Alle freigeschalteten Hausaufgaben sind bestanden.</p>'}${fin.length?`<details class="more" data-keep="fin"><summary>${fin.length===1?'1 Aufgabe haben':fin.length+' Aufgaben haben'} alle bestanden</summary>${fin.map(row).join('')}</details>`:''}</div>`;
}
function tile(p){
 const dim=p.status!=='aktiv',al=alertsOf(p.id),nx=nextStep(p),u=userOf(p.id);
 return `<button class="tile${dim?' dim':''}" style="--c:${col(p)}" data-a="sel" data-id="${esc(p.id)}" data-tab="uebersicht"><span class="th">${symT(p.sym,col(p),'m')}<span><span class="nm">${esc(p.name)}</span><span class="st2">${dim?esc(p.status):'zuletzt da: '+esc(u?seenTxt(u.seen):'–')}</span></span></span>
 ${dim?'':`<span class="st${al.length?' me':''}">${al.length?(al.length===1?'Ein neuer Post wartet':al.length+' neue Posts warten')+' auf dich':esc(nx.text)}</span>${miniPath(p)}`}</button>`;
}
function todoItems(){
 const a=act().filter(p=>!intro(p)),b=act().filter(p=>!(userOf(p.id)||{}).hasPw);
 return [a.length&&['Noch nicht vorgestellt','In #willkommen-und-start fehlt noch der erste Post.',a,'kapitel'],b.length&&['Noch kein Passwort','Antippen und ein Startpasswort erzeugen.',b,'profil']].filter(Boolean);
}
/* Wer hat schon ein eigenes Passwort? Steht nur im Masterboard, die Angabe bekommt vom Skript auch nur der Admin. */
const eigenPw=u=>!!u&&u.hasPw&&!u.neu;
function pwStand(A){
 if(!A.length||!D.users)return'';
 const ohne=A.filter(p=>!eigenPw(userOf(p.id))),M=D.users.filter(u=>u.role==='mentor'&&u.hasPw&&!u.off),m=M.length?`<small class="pwm">Mentoren: ${M.filter(eigenPw).length} von ${M.length}</small>`:'';
 const t=`Eigenes Passwort: ${A.length-ohne.length} von ${A.length}`;
 return ohne.length?`<details class="more pwst" data-keep="pwst"><summary>${t}</summary><p class="hint">Noch keins: ${ohne.map(p=>esc(p.name)).join(', ')}</p>${m}</details>`:`<p class="pwst ok">✓ ${t}${m}</p>`;
}
function vHeute(){
 const A=act(),al=allAlerts(),ids=A.map(p=>p.id),wk=weekStats(ids,monday(today())),T=todoItems(),top=boardRows().filter(r=>r.open.length).sort((a,b)=>b.open.length-a.open.length).slice(0,3);
 return `<div class="head"><div class="hx"><h1>Wer steht wo?</h1><p>${A.length===1?'Ein Schüler ist':A.length+' Schüler sind'} dabei. ${al.length?`<b>${al.length===1?'Ein neuer Post wartet':al.length+' neue Posts warten'} auf dich.</b>`:'Gerade wartet niemand auf dich.'}</p></div></div>
 ${al.length?`<div class="card" style="margin-bottom:18px"><h2>Du bist dran</h2><div class="items">${al.map(alertRow).join('')}</div><p class="hint">${esc(dcText())}</p></div>`:''}
 <div class="card">${A.length?matrix(A):'<p class="empty">Noch keine aktiven Schüler.</p>'}<p class="hint">Je voller das Feld, desto weiter. Tipp auf einen Namen für die ganze Seite, auf ein Feld für das Kapitel oder oben auf ein Kürzel, um ein Kapitel für alle freizuschalten.${al.length?'':' '+esc(dcText())+'.'}</p>${pwStand(A)}</div>
 ${songBoard(A)}
 ${T.length?`<div class="card mt"><h2>Noch einzurichten</h2>${T.map(([t,s,l,tb])=>`<div class="brow"><div class="bh"><span class="t">${t}<small>${s}</small></span></div><div class="chips">${l.map(p=>`<button class="pc" style="--c:${col(p)}" data-a="sel" data-id="${esc(p.id)}" data-tab="${tb}"><i></i>${esc(p.name)}</button>`).join('')}</div></div>`).join('')}</div>`:''}
 <div class="duo mt"><div class="card"><h2>Diese Woche im Studio</h2>${weekStrip(ids,'all')}<p class="wkt">${wk.all?wk.ja+' von '+wk.all+' Sessions gemacht.':'Für diese Woche hat noch niemand eine Session geplant.'}</p>${soonRows(ids,3)}<div class="foot"><button class="btn g" data-a="nav" data-id="kalender">Kalender öffnen</button></div></div>
 <div class="card"><h2>Daran hängen die meisten</h2>${top.length?`<div class="items">${top.map(r=>`<div class="item"><span class="t">${esc(r.t)}<small>${r.open.length} von ${r.all} offen</small></span><span class="ppl">${r.open.slice(0,6).map(p=>symT(p.sym,col(p))).join('')}</span></div>`).join('')}</div>`:'<p class="empty">Alles Freigeschaltete ist bestanden.</p>'}<div class="foot"><button class="btn g" data-a="nav" data-id="aufgaben">Alle Aufgaben</button></div></div></div>
 ${A.length?hBoard(A):''}`;
}
function vLeute(){
 const A=act(),O=people().filter(p=>p.status!=='aktiv');
 return `<div class="head"><div class="hx"><h1>Deine Schüler</h1><p>Tipp auf jemanden, dann siehst du Fortschritt, Texte, Sessions und Notizen.</p></div></div>
 ${A.length?`<div class="tiles">${A.map(tile).join('')}</div>`:'<p class="empty">Noch keine aktiven Schüler.</p>'}
 <section class="block"><div class="sh"><h2>Gerade nicht dabei</h2><span class="r">wartet, pausiert, raus oder Test</span></div>${O.length?`<div class="tiles">${O.map(tile).join('')}</div>`:'<p class="empty">Niemand.</p>'}</section>
 <div class="card block"><h2>Neuer Schüler</h2><form class="row" data-form="add"><label>Name<input name="n" placeholder="Name oder Artist-Name"></label><label style="flex:0 1 130px">Kürzel<input name="s" maxlength="3" placeholder="Ax"></label><button class="btn">Hinzufügen</button></form></div>`;
}
function vAufgaben(){return `<div class="head"><div class="hx"><h1>Aufgaben</h1><p>Hier siehst du, was noch offen ist, und verteilst eigene Aufgaben.</p></div></div>${board()}${taskCard()}`}
function taskGroups(){
 const g=new Map();
 people().forEach(p=>p.extra.forEach(x=>{if(!x.g)return;let r=g.get(x.g);if(!r){r={g:x.g,t:x.t,kap:x.kap,at:x.at||'',n:0,done:0,names:[]};g.set(x.g,r)}r.n++;r.names.push(p.name);const us=units(p,x.kap).filter(u=>u.ex===x);if(us.length&&us.every(isDone))r.done++}));
 return [...g.values()].sort((a,b)=>String(b.at).localeCompare(String(a.at)));
}
function taskCard(){
 const A0=act(),A=A0.concat(people().filter(p=>p.status==='test')),groups=taskGroups(),all=A0.length&&A0.every(p=>taskTo.has(p.id));
 return `<div class="card mt"><h2>Aufgabe verteilen<span class="r">ohne Frist</span></h2>
 <form data-form="task"><div class="row"><label>Titel<input name="t" placeholder="z. B. Bau eine Kick nach Video 3.1" value="${esc(taskDraft.t)}"></label><label style="flex:0 1 230px">Wo?<select name="kap">${['A',...CH.map(c=>c[0]),'P'].map(k=>`<option value="${esc(k)}"${taskDraft.kap===k?' selected':''}>${esc(k==='A'?'Eigene Liste „Aufgaben von Kevin“':k==='P'?'Eigenes Projekt':'Kap. '+k+' · '+chName(k))}</option>`).join('')}</select></label></div>
 <label class="mt">Beschreibung (freiwillig)<textarea name="txt" style="height:72px">${esc(taskDraft.txt)}</textarea></label>
 <div class="sec">An wen?</div><div class="chips"><button type="button" class="chip${all?' on':''}" data-a="tall">Alle aktiven</button>${A.map(p=>`<button type="button" class="pc${taskTo.has(p.id)?' on':''}" style="--c:${col(p)}" data-a="tto" data-id="${esc(p.id)}" aria-pressed="${taskTo.has(p.id)}"><i></i>${esc(p.name)}</button>`).join('')}</div>
 <button class="btn mt">${taskTo.size?'An '+taskTo.size+' verteilen':'Erst oben Leute auswählen'}</button></form>
 ${groups.length?`<div class="sec">Schon verteilt</div><ul class="list" style="margin-top:0">${groups.map(g=>`<li><span class="txt"><b>${esc(g.t)}</b><small class="lsm">${esc(chT(g.kap))}, ${g.done} von ${g.n} bestanden: ${esc(g.names.join(', '))}</small></span><button class="btn g s" data-a="tgdel" data-g="${esc(g.g)}">Bei allen löschen</button></li>`).join('')}</ul>`:''}
 </div>`;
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
 const t=todo(p),open=t.filter(u=>!isDone(u)),done=t.filter(isDone),grp=l=>{let h='',last='';l.forEach(u=>{if(u.k!==last){h+=`<div class="sec">${esc(chT(u.k))}</div>`;last=u.k}h+=stepRow(p,u,'admin')});return h};
 return `<div class="card"><h2>Hausaufgaben<span class="r">${done.length} von ${t.length} bestanden</span></h2>${open.length?'<p class="empty">Haken setzen heißt bestanden.</p>'+grp(open):`<p class="empty">${t.length?'Alles Freigeschaltete ist bestanden.':'Gerade ist noch keine Hausaufgabe freigeschaltet.'}</p>`}${done.length?`<details class="more" data-keep="done"><summary>${done.length} bestanden ansehen</summary>${grp(done)}</details>`:''}</div>`;
}
function tabUebersicht(p){
 const al=alertsOf(p.id),nx=nextStep(p),nach=al.length?[]:openList(p).slice(1,2),ids=[p.id],wk=weekStats(ids,monday(today())),soon=soonRows(ids,2);
 const facts=[['Woher',p.ort],['DAW',p.daw],['Stil',p.stil],['Ziel',p.ziel]].filter(f=>f[1]),last=sortedNotes(p).slice(0,3);
 return `${pathView(p,{now:nx.u&&EL[nx.k]?nx.k:'',leg:2})}
 <div class="trio block">
 <div class="card"><h2>Wer ist dran?</h2>${al.length?`<div class="turn me">Du<small>${esc(p.name)} hat am ${esc(fmt(String(al[0].at).slice(0,10)))} etwas gepostet${al[0].txt?': „'+esc(short(al[0].txt,90))+'“':'.'}</small></div>`:`<div class="turn">${nx.u?esc(p.name):'Niemand'}<small>${esc(nx.text)}</small></div>`}${nach.length?`<p class="nxl">Danach: ${esc(short(openTxt(nach[0]),110))}</p>`:''}
 <div class="foot">${al.length?`<a class="btn g s" href="${esc(dlink(al[0]))}" ${ext}>In Discord lesen</a><button class="btn g s" data-a="abest" data-pid="${esc(p.id)}" data-id="${esc(al[0].id)}">Bestanden …</button><button class="btn s" data-a="seen" data-pid="${esc(p.id)}" data-id="${esc(al[0].id)}">Gesehen</button>`:`<a class="btn g s" href="${dch(p.chid||'')}" ${ext}>#${esc(p.channel||'Discord')} öffnen</a>`}</div></div>
 <div class="card"><h2>Sessions</h2>${weekStrip(ids,'me')}<p class="wkt">${wk.all?wk.ja+' von '+wk.all+' diese Woche gemacht.':soon?'Diese Woche keine, danach geht es weiter:':'Noch keine Session geplant.'}</p>${soon}<div class="foot"><button class="btn g s" data-a="tab" data-tab="kalender">Kalender öffnen</button></div></div>
 <div class="card"><h2>Kurzprofil</h2>${facts.length?`<dl>${facts.map(f=>`<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('')}</dl>`:'<p class="empty">Noch nichts eingetragen.</p>'}<div class="foot"><button class="btn g s" data-a="tab" data-tab="profil">Profil öffnen</button></div></div>
 </div>
 <div class="duo mt">${checklist(p)}
 <div class="card"><h2>Letzte Notizen<span class="r">nur für dich</span></h2>${last.length?`<ul class="list clamp">${last.map(n=>`<li><span class="d">${esc(fmt(n.d))}</span><span class="txt">${esc(n.t)}</span></li>`).join('')}</ul>`:'<p class="empty">Noch keine Notizen.</p>'}<div class="foot"><button class="btn g s" data-a="tab" data-tab="notizen">Alle Notizen</button></div></div></div>`;
}
function tabKapitel(p){
 const k=EL[selK]?selK:curK(p);
 return `${pathView(p,{sel:k})}<div class="mt"></div>${chapterCard(p,k,'admin')}${listCard(p,'A','admin')}${listCard(p,'P','admin')}`;
}
function tabNotizen(p){
 const c=col(p),thNotes=selTh?sortedNotes(p).filter(n=>(n.th||'sonst')===selTh):[];
 return `<div class="duo">
 <div class="card"><h2>Notizen nach Themen<span class="r">Thema antippen</span></h2>${nexus(p)}
  ${selTh?`<div class="sec">${esc(thName(selTh))} · ${thNotes.length}</div>${thNotes.length?`<ul class="list" style="margin-top:0">${thNotes.map(n=>noteLi(p,n)).join('')}</ul>`:'<p class="empty">Zu diesem Thema gibt es noch keine Notiz.</p>'}`:'<p class="hint" style="text-align:center">Tippe auf ein Thema, dann stehen hier die Notizen dazu.</p>'}</div>
 <div class="card"><h2>Neue Notiz<span class="r">nur für dich</span></h2>
  <form data-form="note" data-pid="${esc(p.id)}"><textarea name="t" placeholder="Was ist dir bei ${esc(p.name)} aufgefallen?">${esc(drafts[p.id]||'')}</textarea>
  <div class="sec" style="margin-top:12px">Thema</div><div class="chips">${THEMES.map(([id,name])=>`<button type="button" class="chip${noteTh===id?' on':''}" data-a="nth" data-th="${id}">${esc(name)}</button>`).join('')}</div>
  <button class="btn mt">Notiz speichern</button></form></div>
 </div>
 <div class="card mt"><h2>Alle Notizen<span class="r">${p.notes.length}</span></h2>${p.notes.length?`<ul class="list" style="margin-top:0">${sortedNotes(p).map(n=>noteLi(p,n)).join('')}</ul>`:'<p class="empty">Noch keine Notizen.</p>'}</div>`;
}
function tabProfil(p){
 const c=col(p);
 if(!edit){
  const links=String(p.links||'').split('\n').map(s=>s.trim()).filter(Boolean).map(s=>s.startsWith('https://')?`<a href="${esc(s)}" target="_blank" rel="noopener">${esc(s.replace('https://',''))}</a>`:esc(s)).join('');
  const rows=PF.filter(f=>p[f[0]]).map(f=>`<div><dt>${esc(f[1])}</dt><dd>${f[0]==='links'?links:esc(p[f[0]])}</dd></div>`).join('');
  return `<div class="card"><h2>Profil<span class="r"><button class="btn s" data-a="edit">Bearbeiten</button></span></h2>
  <div class="chips" style="margin-bottom:20px"><span class="chip">Status: ${esc(p.status)}</span><span class="chip">Kanal: ${esc(p.sicht==='offen'?'noch offen':p.sicht||'–')}</span><span class="chip">Eigenes Projekt: ${esc(p.projekt||'–')}</span><span class="chip">Discord: ${esc(p.discord||'–')}</span><span class="chip">#${esc(p.channel||'–')}</span></div>
  ${rows?`<dl>${rows}</dl>`:'<p class="empty">Noch nichts eingetragen. Über „Bearbeiten“ kannst du das Profil ausfüllen.</p>'}
  <p class="hint">Das Profil sieht nur du, nicht ${esc(p.name)}.</p></div>`;
 }
 const opt=(arr,v)=>(arr.includes(v)||!v?arr:[v,...arr]).map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('');
 const f=(k,l,ta)=>`<label>${l}${ta?`<textarea data-f="${k}" data-pid="${esc(p.id)}">${esc(p[k])}</textarea>`:`<input data-f="${k}" data-pid="${esc(p.id)}" value="${esc(p[k])}">`}</label>`;
 return `<div class="card"><h2>Profil bearbeiten<span class="r"><button class="btn s" data-a="edit">Fertig</button></span></h2>
 <div class="sec">Stammdaten</div>
 <div class="fields">${f('name','Name / Artist')}${f('sym','Kürzel')}<label>Status<select data-f="status" data-pid="${esc(p.id)}">${opt(ST,p.status)}</select></label><label>Kanal<select data-f="sicht" data-pid="${esc(p.id)}">${opt(['offen','öffentlich','privat'],p.sicht)}</select></label><label>Eigenes Projekt<select data-f="projekt" data-pid="${esc(p.id)}">${opt(['unklar','hat eins','keins'],p.projekt)}</select></label>${f('discord','Discord-Name')}${f('channel','Discord-Kanal')}${f('chid','Link zum Discord-Kanal')}</div>
 <div class="sec">Farbe</div><div class="sws">${COLORS.map((x,i)=>`<button class="sw${p.color===i?' on':''}" style="--c:${x}" data-a="col" data-pid="${esc(p.id)}" data-i="${i}" aria-label="Farbe ${i+1}" aria-pressed="${p.color===i}"></button>`).join('')}</div>
 <div class="sec">Profil</div>
 <div class="prof">${f('ort','Woher')}${f('seit','Produziert seit')}${f('daw','DAW')}${f('plugins','Lieblings-Synths / Plugins')}${f('stil','Psy-Stil')}${f('vorbilder','Vorbilder')}${f('ziel','Ziel im Mentoring',1)}${f('links','Links (eine pro Zeile)',1)}</div>
 <div class="row mt"><button class="btn" data-a="edit">Fertig</button><button class="btn g" data-a="delp" data-pid="${esc(p.id)}">${esc(p.name)} entfernen</button></div></div>`;
}
const pwTxt=u=>!u.hasPw?'noch kein Passwort':u.off?'ausgeschaltet':u.neu?'Startpasswort, noch kein eigenes':'aktiv, eigenes Passwort';
function tabLogin(p){
 const u=userOf(p.id)||{};
 return `<div class="card mt"><h2>Login von ${esc(p.name)}</h2>
 <dl><div><dt>Rang</dt><dd>${esc(ROLE_N[u.role]||'Reagenz')}</dd></div><div><dt>Login</dt><dd>${pwTxt(u)}</dd></div><div><dt>Zuletzt aktiv</dt><dd>${esc(seenTxt(u.seen))}</dd></div></dl>
 <div class="row mt"><button class="btn" data-a="pwnew" data-uid="${esc(p.id)}" data-has="${u.hasPw?1:''}">${u.hasPw?'Passwort zurücksetzen':'Startpasswort erzeugen'}</button>${u.hasPw?`<button class="btn g" data-a="loginTog" data-uid="${esc(p.id)}" data-v="${u.off?1:0}">${u.off?'Login einschalten':'Login ausschalten'}</button>`:''}</div>
 <p class="hint">Zurücksetzen macht ein neues Startpasswort. Du siehst es nur einmal, schick es ${esc(p.name)} selbst. Beim nächsten Einloggen muss ${esc(p.name)} sich dann ein eigenes aussuchen.</p></div>`;
}
const ATABS=[['uebersicht','Übersicht'],['kapitel','Kapitel'],['song','Song'],['kalender','Kalender'],['rueckblick','Rückblick'],['notizen','Notizen'],['profil','Profil & Login']];
function person(p){
 if(!p)return vLeute();
 if(!ATABS.some(x=>x[0]===tab))tab='uebersicht';
 const c=col(p),A=act();
 const body=tab==='kapitel'?tabKapitel(p):tab==='song'?songView(p,'admin'):tab==='rueckblick'?jView(p,'admin'):tab==='kalender'?calView(p.id)+statsCard(p.id):tab==='notizen'?tabNotizen(p):tab==='profil'?tabProfil(p)+(edit?'':tabLogin(p)):tabUebersicht(p);
 return `<div class="sw2"><button class="lnk" data-a="nav" data-id="leute">Alle Schüler</button>${A.map(q=>`<button class="sym${x3(q.sym)}${q.id===p.id?' on':''}" style="--c:${col(q)}" data-a="sel" data-id="${esc(q.id)}" title="${esc(q.name)}" aria-label="${esc(q.name)}"${q.id===p.id?' aria-current="true"':''}>${esc(q.sym)}</button>`).join('')}</div>
 <section id="person" data-pid="${esc(p.id)}">
 <div class="head">${symT(p.sym,c,'l')}<div class="hx"><h1>${esc(p.name)}</h1><p>${p.status==='aktiv'?'':'Status: '+esc(p.status)+'. '}${doneCh(p)} von ${chZ().length} Kapiteln geschafft, zuletzt da: ${esc(seenTxt((userOf(p.id)||{}).seen))}</p></div></div>
 <div class="tabs" role="tablist">${ATABS.map(([id,name])=>`<button role="tab" aria-selected="${tab===id}" class="${tab===id?'on':''}" data-a="tab" data-tab="${id}">${esc(name)}</button>`).join('')}</div>
 ${body}</section>`;
}
const AVS=['heute','leute','kalender','aufgaben'];
function viewAdmin(){
 fixSel();
 const body=av==='person'?person(P(sel)):av==='leute'?vLeute():av==='kalender'?`<div class="head"><div class="hx"><h1>Wer produziert wann?</h1><p>Alle Studio-Sessions deiner Schüler. Tipp auf einen Tag, dann siehst du, wer dran ist.</p></div></div>${calAllCard()}`:av==='aufgaben'?vAufgaben():vHeute();
 return `<div class="main">${topbar()}${body}<p class="ver">Catalystik Synthesis ${VER}</p></div>`;
}
/* Ein Kapitel für alle freischalten oder sperren */
function kapSheet(k){
 const A=actT(),zu=A.filter(p=>(p.kap[k]||'gesperrt')==='gesperrt');
 sheet(`<h2>${esc(chName(k))}<button class="btn g s" data-a="sheetClose">Schließen</button></h2><p class="empty">Kapitel ${esc(k)}. Haken heißt: freigeschaltet.</p>
 ${zu.length?`<button class="btn p mt" data-a="kapalle" data-k="${esc(k)}">Für alle freischalten</button>`:''}
 <div class="mt">${A.map(p=>{const on=(p.kap[k]||'gesperrt')!=='gesperrt';return `<button class="step ${on?'ok':''}" data-a="kap" data-sheet="1" data-pid="${esc(p.id)}" data-k="${esc(k)}" role="checkbox" aria-checked="${on}"><span class="bx">${on?'✓':''}</span><span class="t">${esc(p.name)}</span></button>`}).join('')}</div>`);
}

/* ---------- Rendern ---------- */
function view(){
 if(!D)return !token?viewLogin():neu?viewNeu():sync==='off'?`<div class="main nonav"><div class="head"><div class="hx"><h1>Keine Verbindung</h1><p>Der Speicher ist gerade nicht erreichbar. Prüf dein Internet und versuch es nochmal.</p></div></div><button class="btn p" data-a="retry">Nochmal versuchen</button></div>`:'<div class="main"><p class="load">Lädt …</p></div>';
 const r=ME().role;
 return r==='admin'?viewAdmin():r==='mentor'?viewMentor():viewReagenz();
}
let needRender=false,pressing=false;
/* Halb ausgefüllte kleine Formulare überleben das automatische Nachladen */
const fKey=f=>['form','pid','id','kap','d'].map(k=>f.dataset[k]||'').join('|'),KEEP='form:is([data-form=sesadd],[data-form=sesedit],[data-form=add],[data-form=xadd],[data-form=xsadd])';
function keepForms(){
 const m=new Map();
 root.querySelectorAll(KEEP).forEach(f=>{if(!f.dataset.sent)[...f.elements].forEach(e=>{if(e.name&&e.value!==e.defaultValue)m.set(fKey(f)+'#'+e.name,e.value)})});
 return()=>{if(m.size)root.querySelectorAll(KEEP).forEach(f=>[...f.elements].forEach(e=>{const v=e.name&&m.get(fKey(f)+'#'+e.name);if(v)e.value=v}))};
}
function render(){
 needRender=false;
 const y=window.scrollY;root.style.minHeight=root.offsetHeight+'px';const back=keepForms();
 root.innerHTML=view();back();
 root.querySelectorAll('details[data-keep]').forEach(d=>{if(openD.has(d.dataset.keep))d.open=true});
 window.scrollTo(0,y);
 requestAnimationFrame(()=>{root.style.minHeight=''});
}
const typing=()=>{const a=document.activeElement;return !!a&&(root.contains(a)||sheetEl.contains(a))&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)};
function softRender(){if(typing()||pressing)needRender=true;else render()}
const flushRender=()=>{if(needRender&&!typing()&&!pressing)render()};
function setSync(s){const was=sync;sync=s;if(s!==was&&(s==='off'||was==='off'))softRender();const b=document.getElementById('sync');if(b){b.className='tb '+s;b.querySelector('span').textContent=SYNC[s]}}
function toast(msg,undoObj){
 undo=undoObj||null;
 toastEl.innerHTML=`<span>${esc(msg)}</span>${undoObj?'<button class="btn s" data-a="undo">Rückgängig</button>':'<span style="width:6px"></span>'}`;
 toastEl.classList.add('on');clearTimeout(toastTm);toastTm=setTimeout(()=>{toastEl.classList.remove('on');undo=null},undoObj?8000:3500);
}
function doUndo(){if(!undo)return;const u=undo;undo=null;toastEl.classList.remove('on');send(u.ops,{local:u.local,label:'Zurückgenommen.'})}

/* ---------- Fenster ---------- */
function sheet(html){sheetEl.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;sheetEl.classList.add('on')}
function closeSheet(){pdfWeg();sheetEl.classList.remove('on');sheetEl.innerHTML=''}
/* PDF zum Rückblick: kommt in Stücken vom Google-Skript und liegt nur im Arbeitsspeicher, solange das Fenster offen ist */
let pdfLauf=0,pdfUrl='';
function pdfWeg(){pdfLauf++;if(pdfUrl){const u=pdfUrl;pdfUrl='';setTimeout(()=>URL.revokeObjectURL(u),60000)}}
const b64Bytes=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
const mb=g=>g<1e6?Math.max(1,Math.round(g/1e3))+' KB':(g/1e6).toLocaleString('de-DE',{maximumFractionDigits:1})+' MB';
async function pdfLaden(pid,id){
 pdfWeg();
 const lauf=pdfLauf,da=()=>lauf===pdfLauf,e=jrOf(pid).find(x=>x.id===id),kopf='<h2>Dein PDF<button class="btn g s" data-a="sheetClose">Schließen</button></h2>'.replace('Dein',isAdmin()?'Das':'Dein');
 if(!e)return;
 sheet(`${kopf}<p id="pdft" role="status">Lädt … (${mb(e.pdf)})</p><progress id="pdfp" max="1" value="0" aria-label="Wie viel vom PDF schon geladen ist"></progress>`);
 const hol=n=>api('pdf',{pid,id,n});
 try{
  const r=await hol(0);if(!da())return;
  const teile=[b64Bytes(r.b)];let fertig=1,next=1;
  const zeig=()=>{const x=document.getElementById('pdfp');if(x)x.value=fertig/r.teile};zeig();
  const arbeiter=async()=>{while(next<r.teile&&da()){const n=next++,q=await hol(n);teile[n]=b64Bytes(q.b);fertig++;if(da())zeig()}};
  await Promise.all([arbeiter(),arbeiter()]);if(!da())return;
  const blob=new Blob(teile,{type:'application/pdf'});
  if(blob.size!==r.g)throw new Error('Das PDF kam nicht vollständig an. Versuch es nochmal.');
  pdfUrl=URL.createObjectURL(blob);
  sheet(`${kopf}<p role="status">Fertig geladen (${mb(r.g)}).</p><div class="row mt"><a class="btn p" href="${pdfUrl}" target="_blank" rel="noopener">PDF öffnen</a><a class="btn g" href="${pdfUrl}" download="${esc(r.name)}">Speichern</a></div>`);
  const a=sheetEl.querySelector('a.btn');if(a)a.focus();
 }catch(x){
  if(!da())return;
  if(x.code==='login'){logout(true);return}
  sheet(`${kopf}<p role="alert">${esc(x.message)}</p><div class="row mt"><button class="btn" data-a="pdf" data-pid="${esc(pid)}" data-id="${esc(id)}">Nochmal versuchen</button></div>`);
 }
}
function applySkin(){document.documentElement.dataset.skin=skin;ls.set('cs-skin',skin)}
function skinSheet(){sheet(`<h2>Skin wählen<button class="btn g s" data-a="sheetClose">Schließen</button></h2>${SKINS.map(([id,name,desc,pv])=>`<button class="skin${skin===id?' on':''}" data-a="skin" data-id="${id}"><span class="pv">${pv.map(c=>`<i style="background:${c}"></i>`).join('')}</span><span>${esc(name)}<small>${esc(desc)}</small></span></button>`).join('')}<p class="hint">${D?'Der Skin gilt auf allen deinen Geräten.':'Gilt auf diesem Gerät.'}</p>`)}
function acctSheet(){
 const me=ME(),adm=me.role==='admin',alsS=!!viewP(),sk=SKINS.find(s=>s[0]===skin)||SKINS[0];
 sheet(`<h2>${esc(me.name)}<button class="btn g s" data-a="sheetClose">Schließen</button></h2>
 <button class="skin" data-a="skinOpen"><span class="pv">${sk[3].map(c=>`<i style="background:${c}"></i>`).join('')}</span><span>Skin ändern<small>Gerade: ${esc(sk[1])}</small></span></button>
 ${adm?`<button class="skin" data-a="usersOpen"><span>Zugänge<small>Passwörter zurücksetzen, Mentoren und Ränge</small></span></button><button class="skin" data-a="claudeOpen"><span>Für Claude<small>Fertige Aufträge zum Kopieren</small></span></button>`:''}
 <details class="more"><summary>Passwort ändern</summary>${alsS?'<p class="hint">Hier ändert ein Schüler sein Passwort. In der Schüleransicht ist das aus. Deins änderst du im Masterboard.</p>':`<form data-form="mypw"><input type="text" name="username" value="${esc(me.id)}" autocomplete="username" hidden>
 <div class="prof"><label>Altes Passwort<input type="password" name="old" autocomplete="current-password" required></label><label>Neues Passwort<input type="password" name="pw" autocomplete="new-password" minlength="4" required></label><label>Neues Passwort nochmal<input type="password" name="pw2" autocomplete="new-password" minlength="4" required></label></div>
 <button class="btn mt">Passwort speichern</button></form>`}</details>
 <div class="mt">${alsS?'<button class="btn" data-a="ansicht" data-v="">Zurück zum Masterboard</button>':'<button class="btn g" data-a="logout">Abmelden</button>'}</div>`);
}
function pwSheet(name,pw){
 const link=C.URL||location.origin+location.pathname;
 sheet(`<h2>Startpasswort für ${esc(name)}<button class="btn g s" data-a="sheetClose">Schließen</button></h2>
 <p class="hint" style="margin-top:0">Du siehst es nur jetzt. Kopier den Text und schick ihn ${esc(name)} selbst.</p>
 <textarea readonly id="pwtxt" style="height:120px">Hi ${esc(name)}! Dein Catalystik-Board: ${esc(link)}\nTipp auf deinen Namen, Passwort: ${esc(pw)}\nDanach suchst du dir direkt dein eigenes Passwort aus.</textarea>
 <button class="btn mt" data-a="copyPw">Text kopieren</button><div id="copyOut"></div>`);
}
function usersSheet(){
 const us=(D.users||[]).slice().sort((a,b)=>(a.role===b.role?0:a.role==='admin'?-1:b.role==='admin'?1:a.role==='mentor'?-1:b.role==='mentor'?1:0)||String(nameOf(a)).localeCompare(nameOf(b)));
 sheet(`<h2>Zugänge<button class="btn g s" data-a="sheetClose">Schließen</button></h2>
 <p class="hint" style="margin-top:0">Admin darf alles. Mentor sieht und bewertet nur sein Kapitel. Schüler sehen nur ihre eigene Seite.</p>
 <ul class="list">${us.map(u=>`<li><span class="txt"><b>${esc(nameOf(u))}</b><small class="lsm">${esc(ROLE_N[u.role]||'')}${u.kap?' · Kap. '+esc(u.kap):''} · ${u.off&&u.hasPw?'Login aus':pwTxt(u)} · zuletzt da: ${esc(seenTxt(u.seen))}</small></span>
  ${u.role==='mentor'?`<select data-a2="mkap" data-uid="${esc(u.id)}" aria-label="Kapitel">${CH.map(([k,n])=>`<option value="${esc(k)}"${u.kap===k?' selected':''}>Kap. ${esc(k)}</option>`).join('')}</select>`:''}
  <button class="btn g s" data-a="pwnew" data-uid="${esc(u.id)}" data-has="${u.hasPw?1:''}">${u.hasPw?'Passwort zurücksetzen':'Passwort erzeugen'}</button>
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
 handy:()=>'Handyzeiten auswerten: Schau in den Schüler-Kanälen im Discord (Catalystik Synthesis) nach neuen Handyzeit-Screenshots und trag jeden ins Board „Catalystik Synthesis“ beim Schüler unter Rückblick ein, Thema „Meine Handyzeit“, mit Link zur Nachricht. Schreib die Zahlen in diese Zeilen, dann zeichnet das Board die Auswertung: Zeitraum: TT.MM.JJJJ bis TT.MM.JJJJ / Schnitt: 5h 10min / Gesamt: 36h 10min / Vorwoche: -7 % / Tage: Mo 5h, Di 4h 30min … / Bereiche: Soziale Netze 12h, … / Apps: YouTube 8h, … (jede Angabe in einer eigenen Zeile). Was der Schüler selbst dazu geschrieben hat, kommt wörtlich darunter. Sag mir danach, bei wem eine Woche fehlt.',
 vault:()=>'Teilnehmer sichern: Übertrag den aktuellen Stand aus dem Board „Catalystik Synthesis“ (Steps, Notizen, Profil, Sessions) in die Vault-Notizen im Ordner Mentoring/Teilnehmer (Werkzeug: Claude-Master\\Catalystik-Board\\werkzeuge\\board.py).',
 stand:()=>'Board-Stand: Lies den Stand aus dem Board „Catalystik Synthesis“ (Claude-Master\\Catalystik-Board\\werkzeuge\\board.py) und sag mir kurz, wer wo hängt, wer seine Sessions macht und wo ich dran bin.'
};
function claudeSheet(){sheet(`<h2>Für Claude<button class="btn g s" data-a="sheetClose">Schließen</button></h2>
 <p class="hint" style="margin-top:0">Die Knöpfe kopieren einen fertigen Start-Text. Den fügst du im Chat mit Claude ein.</p>
 <button class="skin" data-a="copy" data-job="steps"><span>Neue Hausaufgaben einpflegen<small>Holt neue Videos und Hausaufgaben aus der Schnitt-Fabrik als Steps</small></span></button>
 <button class="skin" data-a="copy" data-job="stand"><span>Wie stehen alle?<small>Claude fasst zusammen, wer hängt und wo du dran bist</small></span></button>
 <button class="skin" data-a="copy" data-job="handy"><span>Neue Handyzeiten auswerten<small>Liest neue Screenshots aus Discord und trägt die Zahlen ein</small></span></button>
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
  case 'nav':{if(!D)return;frisch();const id=t.dataset.id;edit=false;addDay='';sesEdit='';calS.me.p='';selJ='';selK='';if(isAdmin())av=AVS.includes(id)?id:'heute';else if(ME().role==='reagenz')tab=id;setHash();render();scrollTo(0,0);return}
  case 'ansicht':{
   const an=!!t.dataset.v;closeSheet();if(an===!!viewP()||!testP())return;
   if(an){zur={av,sel,tab};asS=true;tab='uebersicht'}else{asS=false;const z=zur||{av:'heute',sel,tab:'uebersicht'};av=z.av;sel=z.sel;tab=z.tab;zur=null;fixSel()}
   edit=false;addDay='';sesEdit='';selJ='';selK='';selTh=null;calS.me={m:monthOf(today()),s:today(),p:''};setHash();render();scrollTo(0,0);return}
  case 'plan':tab='kalender';calS.me={m:monthOf(today()),s:today(),p:today()};addDay=today();sesEdit='';setHash();render();scrollTo(0,0);return;
  case 'chap':{const k=t.dataset.k,pid=t.dataset.pid,top=isAdmin()?av!=='person'||tab!=='kapitel':tab!=='kapitel';selK=EL[k]?k:'';if(isAdmin()){if(sel!==pid)selTh=null;sel=pid;av='person'}edit=false;tab='kapitel';setHash();render();if(top)scrollTo(0,0);return}
  case 'kapall':kapSheet(t.dataset.k);return;
  case 'kapalle':{const k=t.dataset.k,L=actT().filter(q=>(q.kap[k]||'gesperrt')==='gesperrt');if(!L.length)return;closeSheet();send(L.map(q=>({o:'kap',pid:q.id,k,v:'frei'})),{local:()=>L.forEach(q=>{q.kap[k]='frei'}),label:chName(k)+' ist jetzt für alle frei.',undo:{ops:L.map(q=>({o:'kap',pid:q.id,k,v:'gesperrt'})),local:()=>L.forEach(q=>{const x=P(q.id);if(x)x.kap[k]='gesperrt'})}});return}
  case 'tab':tab=t.dataset.tab;edit=false;addDay='';sesEdit='';calS.me.p='';selK='';setHash();render();return;
  case 'sel':{
   const adm=isAdmin(),was=adm&&av==='person';sel=t.dataset.id;edit=false;selTh=null;selJ=t.dataset.th||'';addDay='';sesEdit='';calS.me.p='';
   tab=t.dataset.tab||(was?tab:'uebersicht');if(t.dataset.d)calS.me={m:monthOf(t.dataset.d),s:t.dataset.d,p:t.dataset.d};
   if(adm){av='person';setHash();render();if(!was)scrollTo(0,0);return}
   setHash();render();const s=document.getElementById('person');if(s)s.scrollIntoView({block:'start',behavior:reduced()?'auto':'smooth'});return}
  case 'cm':calMove(t.dataset.w,+t.dataset.n);render();return;
  case 'ctoday':calS[t.dataset.w]={m:monthOf(today()),s:today(),p:''};addDay='';sesEdit='';render();return;
  case 'cday':{const c=calS[t.dataset.w],d=t.dataset.d;sesEdit='';if(t.dataset.w==='me')addDay=c.p===d?d:'';c.s=c.p=d;render();return}
  case 'cgo':{const d=t.dataset.d;calS[t.dataset.w]={m:monthOf(d),s:d,p:d};addDay='';sesEdit='';if(t.dataset.go){if(t.dataset.w==='all')av='kalender';else tab='kalender';setHash();render();scrollTo(0,0);return}render();return}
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
  case 'pdf':pdfLaden(p.id,t.dataset.id);return;
  case 'vw':{const id=t.dataset.id,old=p.vw[id],nv=!old;send([{o:'vw',pid:p.id,vid:id,v:nv}],{local:()=>{if(nv)p.vw[id]=today();else delete p.vw[id]},label:nv?'Video als geguckt markiert.':'Haken entfernt.',undo:{ops:[{o:'vw',pid:p.id,vid:id,v:!nv}],local:()=>{if(old)p.vw[id]=old;else delete p.vw[id]}}});return}
  case 'kap':{const k=t.dataset.k,man=p.kap[k]||'gesperrt',nv=man==='gesperrt'?'frei':'gesperrt';change(p,[{o:'kap',pid:p.id,k,v:nv}],()=>{p.kap[k]=nv},chName(k)+' ist für '+p.name+' jetzt '+(nv==='frei'?'frei':'gesperrt')+'.');if(t.dataset.sheet)kapSheet(k);return}
  case 'col':{const i=+t.dataset.i;change(p,[{o:'field',pid:p.id,f:'color',v:i}],()=>{p.color=i},false);return}
  case 'xdel':if(armed(t))change(p,[{o:'task-',pid:p.id,id:t.dataset.id}],()=>{p.extra=p.extra.filter(x=>x.id!==t.dataset.id)},'Aufgabe gelöscht.');return;
  case 'ndel':if(armed(t))change(p,[{o:'note-',pid:p.id,id:t.dataset.id}],()=>{p.notes=p.notes.filter(x=>x.id!==t.dataset.id)},'Notiz gelöscht.');return;
  case 'delp':if(armed(t)){const pid=p.id;send([{o:'person-',pid}],{local:()=>{D.people=D.people.filter(x=>x.id!==pid);edit=false;av='leute';fixSel();setHash()},label:p.name+' entfernt.',undo:{ops:[{o:'restore',pid}]}})}return;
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
 if(t.closest&&t.closest('[data-form="jr"]')){if(t.name)jDraft(t.closest('form').dataset.pid)[t.name]=t.value;if(t.name==='th'){const x=document.getElementById('hzhint');if(x)x.hidden=t.value!=='handy'}return}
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
 if(kind==='neupw'){
  if(neuBusy)return;
  const pw=fm.elements.pw.value;
  if(pw!==fm.elements.pw2.value){neuErr='Die zwei Passwörter sind nicht gleich.';render();return}
  neuBusy=true;neuErr='';render();
  try{const r=await api('neupw',{pw});token=r.t;ls.set('cs-t',token);neu=false;neuBusy=false;tab='uebersicht';render();await boot();if(D)toast('Passwort gespeichert. Willkommen!')}
  catch(x){neuBusy=false;if(x.code==='login'){logout(true);return}neuErr=x.message;render()}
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
 if(kind==='add'){const n=v('n');if(!n)return;send([{o:'person+',name:n,sym:v('s')}],{after:r=>{if(r[0]&&r[0].id){sel=r[0].id;tab='profil';av='person';setHash();render();scrollTo(0,0)}},label:n+' wird angelegt …'});fm.reset();return}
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
  const f=jDraft(p.id),pid=p.id,lm=/channels\/\d+\/(\d+)\/(\d+)/.exec(v('m')),e={id:f.id||uid(),th:v('th'),d:v('d'),t:v('t'),a:'',m:lm?lm[1]+'/'+lm[2]:''};
  if(!e.t){toast('Der Text fehlt noch.');return}
  if(!okD(e.d)){toast('Bitte ein Datum wählen.');return}
  if(v('m')&&!lm){toast('Der Discord-Link passt nicht. Am besten „Nachrichtenlink kopieren“ nehmen.');return}
  D.jr=D.jr||{};
  const old=f.id?clone(jrOf(pid).find(x=>x.id===f.id)||null):null;
  if(old&&old.pdf)e.pdf=old.pdf;
  if(f.id&&!old){toast('Diesen Text gibt es nicht mehr.');delete jDrafts[pid];render();return}
  const put=x=>()=>{D.jr[pid]=jrOf(pid).filter(y=>y.id!==x.id).concat([x])};
  const keep=Object.assign({},f,{th:e.th,d:e.d,t:e.t,a:e.a,m:v('m')}),fail=()=>{if(!jDraft(pid).t)jDrafts[pid]=keep};   /* klappt das Speichern nicht, steht der Text wieder im Feld */
  jDrafts[pid]={id:'',th:e.th,d:e.d,t:'',a:'',m:''};selJ='';
  if(document.activeElement)document.activeElement.blur();
  if(old)send([{o:'j',pid,id:e.id,e}],{fail,local:put(e),label:'Geändert.',undo:{ops:[{o:'j',pid,id:e.id,e:old}],local:put(old)}});
  else send([{o:'j+',pid,e}],{fail,local:put(e),label:'Eingetragen. '+p.name+' sieht es jetzt auch.',undo:{ops:[{o:'j-',pid,id:e.id}],local:()=>{D.jr[pid]=jrOf(pid).filter(x=>x.id!==e.id)}}});
  render();return;
 }
 if(kind==='xadd'){const t=v('t');if(!t)return;fm.reset();send([{o:'task+',pids:[p.id],x:{t,kap:fm.dataset.kap}}],{label:'Extra-Aufgabe angelegt.'});return}
 if(kind==='xsadd'){const t=v('t');if(!t)return;fm.reset();send([{o:'taskstep+',pid:p.id,xid:fm.dataset.id,t}],{label:'Schritt angelegt.'});return}
});
/* Profil-Felder: speichern, wenn man das Feld verlässt */
function fieldEdit(e,final){
 const t=e.target;if(!t.dataset||!t.dataset.f||!isAdmin())return;
 const p=P(t.dataset.pid);if(!p)return;
 const k=t.dataset.f;let val=final?t.value.trim():t.value;
 if(k==='chid'&&final){const m=val.match(/(\d{15,})\/?$/);if(val&&!m){toast('Der Link passt nicht. Rechtsklick auf den Kanal, „Link kopieren“.');t.value=p.chid||'';return}val=m?m[1]:'';t.value=val}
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
window.addEventListener('popstate',()=>{closeSheet();if(!D)return;edit=false;addDay='';sesEdit='';selK='';applyHash();render();scrollTo(0,0)});
document.addEventListener('toggle',e=>{const k=e.target.dataset&&e.target.dataset.keep;if(k){if(e.target.open)openD.add(k);else openD.delete(k)}},true);

/* ---------- Start ---------- */
if(token){const c=ls.get('cs-cache');if(c){try{setData(JSON.parse(c))}catch(e){}}render();boot()}
else{render();loadUsers()}
if('serviceWorker' in navigator&&!C.MOCK&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
