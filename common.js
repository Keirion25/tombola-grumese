import{initializeApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import*as D from"https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";
const app=initializeApp({apiKey:"AIzaSyBAnLM5XWROVjtUsFkhBnmjffsbq6DnDOY",authDomain:"tombola-grumese-6863a.firebaseapp.com",databaseURL:"https://tombola-grumese-6863a-default-rtdb.europe-west1.firebasedatabase.app",projectId:"tombola-grumese-6863a",storageBucket:"tombola-grumese-6863a.firebasestorage.app",messagingSenderId:"855610976108",appId:"1:855610976108:web:faee9d77b6288a2c66b549"});
const db=D.getDatabase(app);
export const R=p=>D.ref(db,p),{set,update,onValue,get,onDisconnect,push,onChildAdded}=D;
export const $=s=>document.querySelector(s),rnd=n=>Math.floor(Math.random()*n);
export const arr=x=>Array.isArray(x)?x.filter(v=>v!=null):Object.values(x||{});
export const PREMI=["Ambo","Terna","Quaterna","Cinquina","Tombola"],BADGE=["2","3","4","5","★"];
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
export const parse=s=>s.split(",").map(Number);
export const code=()=>{const a="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";return Array.from({length:5},()=>a[rnd(a.length)]).join("")};
export function genCard(){for(;;){const k=Array(9).fill(1);for(let r=6;r;){const c=rnd(9);if(k[c]<3){k[c]++;r--}}
const sh=()=>{const a=[0,1,2];for(let i=2;i;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const pos=k.map(n=>sh().slice(0,n).sort());const rc=[0,0,0];pos.forEach(s=>s.forEach(r=>rc[r]++));if(rc.some(x=>x!=5))continue;
if([0,1,2].some(r=>{let run=0,mx=0;pos.forEach(s=>{if(s.includes(r)){run++;mx=Math.max(mx,run)}else run=0});return mx>3}))continue;
const a=Array(27).fill(0);pos.forEach((s,c)=>{const lo=c?c*10:1,hi=c==8?90:c*10+9,p=[];while(p.length<s.length){const n=lo+rnd(hi-lo+1);if(!p.includes(n))p.push(n)}p.sort((x,y)=>x-y);s.forEach((r,i)=>a[r*9+c]=p[i])});return a.join(",")}}
export const rc=(card,dr)=>{const a=parse(card);return[0,1,2].map(r=>a.slice(r*9,r*9+9).filter(n=>n&&dr.has(n)).length)};
export const cardHtml=(c,dr,last)=>'<div class="g9">'+parse(c).map(n=>!n?'<i></i>':`<i class="${n==last?"u":dr.has(n)?"m":"n"}">${n}</i>`).join("")+"</div>";
export const av=n=>{let h=0;for(const c of n)h=(h*31+c.charCodeAt(0))%360;return`<span class="av" style="background:hsl(${h} 35% 38%)">${esc(n[0]||"?").toUpperCase()}</span>`};
export const names=(S,i)=>Object.keys(S.g?.prizes?.[i]?.w||{}).map(u=>S.players?.[u]?.name||"?").join(", ");
export const SIM=("Abbòtta-péchere|Gonfia pecore;Bersalliere|Il bersagliere;Acedduzze|Uccellino;Quatt fef / Quatte fefe|Quattro fave;Barbaner|Barbanera;Babbònne|Bisnonna;Bettiglie|Bottiglia;Brav a Vetucce|Bravo Vituccio!;Cazzapète|Lo spaccapietre;Cacaridde|Cuccaridde / grumolo;"+
"La long|La persona alta;Cannidde|Molletta di canna;Cazzedepurche|Cazzo di porco;Chjazz'è ppizze|Piazza e pezzo;Cacafógghje|Caca-fogli;La cózz'affetescèute|La cozza imputridita;Canzerrótte|Il piccolo canarino;Fazzech'èje|Faccio io;U grid|Il grillo;Tavtid|Uomo che costruì una bara con delle assi per risparmiare;"+
"Spónda-cécero|Spunta-cece;U firre-de-pète|Il ferro per potare le viti;U fachèine|Il facchino;La gaiétta serrèie|La bigoncia segata;Fògghja-dòlge|Foglia dolce;La gaddina scescète|La gallina disordinata;U ghèzze|Il maschio della gazza;Pegnatidde|Pignatello;U precèine|Il pulcino;Trénda-sólde|Trenta soldi;"+
"La tracchère|La pettegola;Criellocc|Significato da verificare;La ruèine|La rovina;La bbèlla-Marì|La bella Maria;La móneca-fescèute|La monaca scappata;Parchetidde|Parchitello;La bbèllacòse|La bella cosa;U baróne scéme|Il barone scemo;Sedrèigamagazzèine|Svuota-magazzini;Stanga une|Stangone;"+
"Bravétte|Bravetto / spaccone;La lacèrte|La lucertola;Mandèise|Mi hai inteso;Uat uat|Quatto quatto;Massérpéppe|Massaro Peppe;U-assassèine|L'assassino;Mò-chjòve|Ora piove;Mò-m'accigghe|Ora mi uccido;Mò-mengazze|Ora mi incazzo;Mò-mi-rumme|Ora me li rompi (da verificare);"+
"Mangia gaddèine|Mangia galline;U mbèise|L'impiccato;Massèr cepòdde|Massaro cipolla;Mòre-vécchje|Muore vecchio;U nasaùne|Il nasone;U nigghje|Il nibbio;Nzaccasande|Insacca-santi;Pagghja-pagghje|Paglia-paglia;Pannétte|Pannello;U prévete spegghjéte|Il prete spogliato;"+
"U pessule|Peschiole (piccole pesche acerbe);Pisciapertédde|Piscia-portelle;Precenédde|Pulcinella;La bbèlla-ròse|La bella Rosa;Racceppudde|Grappolino;Ròbba-bbèlle|Roba bella;Sajétte|Saetta;Scalléitde|Bollente;Schedasce|Scudiscia;Scarnasciùle|Scarnaggiuolo (tipo di fico);"+
"Sénza-chéule|Senza culo;Spighétte|Spighette;Teperusse|Tepperuse (tuppo rosso);Travagghjuele|Travagliuolo;U bbiùcche|Il biòccolo, persona misantropa;Treddicchjue|Tordicchiolo;Tritucche|Tri-tocco;Tretòlle|Tritòlo;La caccà|Balbuziente;U varrèile|Il barile;"+
"U strasceddàune|La lunga e grossa stecca;Seketazze|Sputazza;U sòreche|Il sorcio / topo;La societé|La società;Sciacquétte|Sciacquetta;U squarciàune|Lo squarcione / fanfarone;Mariavèrgene|Maria Vergine!;Zippe-zippe|Rametto-rametto;Zappòdde|Zappina;U gattàune|Il gattone").split(";").map(x=>x.split("|"));

const RG=["#B75D3B","#7A774A","#C78E41","#36565B","#B75D3B"],IN=['<circle cx="11.5" cy="16" r="4.6" fill="#B75D3B"/><circle cx="20.5" cy="16" r="4.6" fill="#B75D3B"/>','<circle cx="16" cy="11" r="4.1" fill="#7A774A"/><circle cx="11.5" cy="19" r="4.1" fill="#7A774A"/><circle cx="20.5" cy="19" r="4.1" fill="#7A774A"/>','<circle cx="12" cy="12" r="3.8" fill="#C78E41"/><circle cx="20" cy="12" r="3.8" fill="#C78E41"/><circle cx="12" cy="20" r="3.8" fill="#C78E41"/><circle cx="20" cy="20" r="3.8" fill="#C78E41"/>','<path d="M16 6.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L16 21.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" fill="#C78E41"/>','<path d="M11 8h10v4.5a5 5 0 01-10 0z" fill="#C78E41"/><path d="M11 9.5H8.8v2.2a2.8 2.8 0 002.8 2.8M21 9.5h2.2v2.2a2.8 2.8 0 01-2.8 2.8M16 17.5v4M12.5 23h7" fill="none" stroke="#C78E41" stroke-width="1.8" stroke-linecap="round"/>'];
export const pIcon=(i,sz=26)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 32 32" role="img" aria-label="${PREMI[i]}" style="flex:none"><title>${PREMI[i]}</title><circle cx="16" cy="16" r="14" fill="#F7EDE3" stroke="${RG[i]}" stroke-width="3"/>${IN[i]}</svg>`;
export const badges=(S,u)=>'<span style="display:inline-flex;gap:3px">'+PREMI.map((_,i)=>S.g?.prizes?.[i]?.w?.[u]?pIcon(i):"").join("")+"</span>";
export const DEF=[5,10,15,20,50],eur=x=>x.toFixed(2).replace(".",",")+" €";
export const perc=S=>{const p=arr(S.cfg?.perc).map(Number);return p.length==5?p:DEF};
export function money(S){const nc=Object.values(S.players||{}).reduce((a,p)=>a+(p.type=="paper"?Math.max(+p.n||0,arr(p.cards).length):arr(p.cards).length),0),u=Math.round((+S.g?.price||0)*nc*20),ex=perc(S).map(x=>u*x/100),b=ex.map(Math.floor);let r=u-b.reduce((a,x)=>a+x,0);ex.map((x,i)=>[x-b[i],i]).sort((a,c)=>c[0]-a[0]||c[1]-a[1]).slice(0,Math.max(0,r)).forEach(([,i])=>b[i]++);return{nc,mp:u/20,tot:b.map(x=>x/20),units:b}}
export const share=(S,i)=>{const n=Object.keys(S.g?.prizes?.[i]?.w||{}).length;return n?Math.floor(money(S).units[i]/n)/20:0};
export const rest=(S,i)=>{const n=Object.keys(S.g?.prizes?.[i]?.w||{}).length,u=money(S).units[i];return n?(u-n*Math.floor(u/n))/20:0};
export const prizeTxt=(S,i,h)=>{const w=S.g?.prizes?.[i]?.w;if(!w)return"Libero";const n=Object.keys(w).length,r=rest(S,i);return"Assegnato a "+esc(names(S,i))+" · "+eur(share(S,i))+(n>1?" a testa":"")+(h&&r>0?" · resto "+eur(r):"")};
export const applyTheme=()=>{const t=localStorage.getItem("tg:theme");document.documentElement.dataset.theme=t&&t!="auto"?t:""};applyTheme();
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
let wl;const lock=async()=>{try{wl=await navigator.wakeLock?.request("screen")}catch{}};lock();document.addEventListener("visibilitychange",()=>{if(!document.hidden)lock()});
export function playBall(n,done){let e=$("#ball");if(!e){e=document.createElement("div");e.id="ball";e.setAttribute("aria-hidden","true");e.innerHTML='<div class="bl"><span></span></div>';document.body.append(e)}
e.querySelector("span").textContent=n;e.className="";void e.offsetWidth;e.className="on";setTimeout(()=>{done();e.className="off"},2700);setTimeout(()=>{e.className=""},3100)}
export function reach(card,dr){const a=parse(card),pos={};a.forEach((n,k)=>{if(n)pos[n]=Math.floor(k/9)});const c=[0,0,0],r=[1e9,1e9,1e9,1e9,1e9];let t=0;
dr.forEach((n,k)=>{if(pos[n]==null)return;c[pos[n]]++;t++;const m=Math.max(...c);for(let i=0;i<4;i++)if(m>=i+2&&r[i]>k)r[i]=k;if(t==15&&r[4]>k)r[4]=k});return r}
export function levels(S,dr,uid){const all=Object.values(S.players||{}).flatMap(p=>arr(p.cards).map(c=>reach(c.c,dr))),f=[0,1,2,3,4].map(i=>Math.min(1e9,...all.map(r=>r[i])));
return arr(S.players?.[uid]?.cards).map(c=>{const r=reach(c.c,dr);return[0,1,2,3,4].map(i=>r[i]>=1e9?0:(S.g?.prizes?.[i]?.w?.[uid]&&r[i]==f[i]?1:2))})}
export const rs=n=>{const a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n};
export function checkCard(v){const bad=new Set(),rows=[0,0,0],seen=new Set(),g=Array(27).fill(0),err=[];
v.forEach((s,k)=>{s=String(s).trim();if(!s)return;const r=Math.floor(k/9),c=k%9,n=+s,lo=c?c*10:1,hi=c==8?90:c*10+9;if(!Number.isInteger(n)||n<lo||n>hi){bad.add(k);const ok=Number.isInteger(n)&&n>=1&&n<=90;err.push(ok?"Il "+n+" non va nella colonna "+(c+1)+" (accetta "+lo+"–"+hi+"): va nella colonna "+((n==90?8:Math.floor(n/10))+1)+".":"«"+s+"» non è valido per la colonna "+(c+1)+" (accetta "+lo+"–"+hi+").");return}if(seen.has(n)){bad.add(k);err.push("Il "+n+" è ripetuto.");return}seen.add(n);rows[r]++;g[k]=n});
for(let c=0;c<9;c++){let prev=0;for(let r=0;r<3;r++){const n=g[r*9+c];if(!n)continue;if(n<prev){bad.add(r*9+c);err.push("Colonna "+(c+1)+": i numeri devono crescere dall'alto in basso.")}prev=Math.max(prev,n)}}
return{ok:!bad.size&&rows.every(x=>x==5),rows,tot:rows[0]+rows[1]+rows[2],bad,g,err:[...new Set(err)]}}
export function undoPlan(S){const g=S.g,dr=arr(g.drawn);if(!dr.length)return null;const nd=dr.slice(0,-1),before=new Set(nd),now=new Set(dr),up={drawn:nd.length?nd:null},lv=(c,ds,i)=>{const k=rc(c,ds);return i<4?Math.max(...k)>=i+2:k[0]+k[1]+k[2]==15};
PREMI.forEach((_,i)=>{const w=g.prizes?.[i]?.w;if(!w)return;for(const u of Object.keys(w)){const cs=arr(S.players?.[u]?.cards);if(cs.length&&cs.some(c=>lv(c.c,now,i))&&!cs.some(c=>lv(c.c,before,i))){up["prizes/"+i+"/w/"+u]=null;up["pay/"+i+"_"+u]=null}}});
const w4=g.prizes?.[4]?.w;if(g.phase=="ended"&&w4&&Object.keys(w4).every(u=>up["prizes/4/w/"+u]===null))up.phase="playing";return{last:dr.at(-1),up}}
export function watchConn(){let t;onValue(R(".info/connected"),s=>{clearTimeout(t);const e=document.getElementById("cn");if(s.val()){if(e)e.className="";return}t=setTimeout(()=>{let b=document.getElementById("cn");if(!b){b=document.createElement("div");b.id="cn";b.setAttribute("role","alert");b.textContent="Connessione persa: sto riprovando…";document.body.append(b)}void b.offsetWidth;b.className="on"},3000)})}
watchConn();
export const crown='<svg width="18" height="18" viewBox="0 0 24 24" fill="#C78E41" role="img" aria-label="Tombolone" style="vertical-align:-3px"><title>Tombolone</title><path d="M3 18h18l1-11-5 4-5-7-5 7-5-4z"/></svg>';
export function archive(S){const g=S.g,pr={};PREMI.forEach((_,i)=>{const w=Object.keys(g.prizes?.[i]?.w||{});if(w.length)pr[i]={n:w.map(u=>S.players?.[u]?.name||"?"),a:share(S,i)}});
const pl=Object.values(S.players||{}).filter(p=>p&&p.name).map(p=>({n:p.name,c:p.type=="paper"?Math.max(+p.n||0,arr(p.cards).length):arr(p.cards).length}));return{n:g.n||1,drawn:arr(g.drawn).length,mp:money(S).mp,pr,pl}}
export function recap(S){const gm=arr(S.log).map(x=>({...x})).sort((a,b)=>a.n-b.n),g=S.g;if(g&&arr(g.drawn).length){const a=archive(S);a.live=g.phase!="ended";gm.push(a)}
const st={},get=n=>st[n]||(st[n]={name:n,wins:0,eur:0,cards:0});
gm.forEach(x=>{arr(x.pl).forEach(p=>{get(p.n).cards+=+p.c||0});PREMI.forEach((_,i)=>{const pz=x.pr?.[i];if(pz)arr(pz.n).forEach(nm=>{const s=get(nm);s.wins++;s.eur+=+pz.a||0})})});
const rows=Object.values(st).sort((a,b)=>b.eur-a.eur||b.wins-a.wins||a.name.localeCompare(b.name)),win=rows.filter(r=>r.wins>0),lost=rows.filter(r=>!r.wins&&r.cards>0).sort((a,b)=>b.cards-a.cards);
return{gm,rows,king:win[0]||null,lucky:[...win].sort((a,b)=>b.wins-a.wins||b.eur-a.eur)[0]||null,unlucky:lost[0]||null,drawn:gm.reduce((a,x)=>a+x.drawn,0),mp:gm.reduce((a,x)=>a+(+x.mp||0),0)}}
export function recapHtml(S){const r=recap(S);if(!r.gm.length)return'<p class="t2">Nessuna partita giocata per ora.</p>';
const T=(e,t,n,s)=>n?`<div class="k" style="margin-top:8px;padding:10px 14px"><b>${e} ${t}</b>: ${esc(n.name)} <span class="t2">${s}</span></div>`:"";
return`<p class="t2">${r.gm.length} partit${r.gm.length==1?"a":"e"} · ${r.drawn} numeri estratti · ${eur(r.mp)} di montepremi</p>`
+T("🏆","Il re della serata",r.king,r.king?`${eur(r.king.eur)} in ${r.king.wins} ${r.king.wins==1?"premio":"premi"}`:"")
+T("🍀","Il più fortunato",r.lucky&&r.king&&r.lucky.name!=r.king.name?r.lucky:null,r.lucky?`${r.lucky.wins} ${r.lucky.wins==1?"premio":"premi"}`:"")
+T("😅","Il più sfortunato",r.unlucky,r.unlucky?`${r.unlucky.cards} cartelle e nessun premio`:"")
+(r.rows.length?'<div class="lb" style="margin-top:16px">Classifica</div>'+r.rows.map(x=>`<div class="row"><b style="flex:1;min-width:0">${esc(x.name)}</b><span class="t2">${x.wins} ${x.wins==1?"premio":"premi"} · ${eur(x.eur)}</span></div>`).join(""):"")
+'<div class="lb" style="margin-top:16px">Partite</div>'+r.gm.map(x=>`<div class="k" style="margin-top:8px;padding:10px 14px"><b>Partita ${x.n}</b>${x.live?" (in corso)":""} <span class="t2">· ${x.drawn} numeri · ${eur(+x.mp||0)}</span>${PREMI.map((p,i)=>x.pr?.[i]?`<div class="t2" style="margin-top:2px">${p}: ${esc(arr(x.pr[i].n).join(", "))} · ${eur(+x.pr[i].a||0)}${arr(x.pr[i].n).length>1?" a testa":""}</div>`:"").join("")}</div>`).join("")}
