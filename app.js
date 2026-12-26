/* Révisions ING1 : accueil, recherche, quiz, installation, hors ligne. */
{
const M=window.MATIERES, IDX=window.INDEX, Q=window.QUIZ;
const PROBA='https://claude.ai/artifact/Xftu6E5MVs8GYvwK9onHfz';
const $=i=>document.getElementById(i);
const get=(k,d)=>{ try{ const v=localStorage.getItem(k); return v===null?d:v; }catch(e){ return d; } };
const set=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };
const js=(k,d)=>{ try{ return JSON.parse(get(k,'null'))||d; }catch(e){ return d; } };
const count=k=>Object.values(js(k,{})).filter(Boolean).length;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const pl=(n,w)=>n+' '+w+(n>1?'s':'');
/* ---------- Texte riche (même syntaxe que les leçons) ---------- */
const MAC={"\\R":"\\mathbb{R}","\\N":"\\mathbb{N}","\\Z":"\\mathbb{Z}","\\ind":"\\mathbf{1}","\\cA":"\\mathcal{A}","\\cB":"\\mathcal{B}","\\cC":"\\mathcal{C}","\\cP":"\\mathcal{P}","\\cT":"\\mathcal{T}","\\cM":"\\mathcal{M}"};
let KJ=null;
const katexReady=()=>KJ||(KJ=new Promise(ok=>{ const l=document.createElement('link'); l.rel='stylesheet'; l.href='commun/katex/katex.min.css'; document.head.append(l); const s=document.createElement('script'); s.src='commun/katex/katex.min.js'; s.onload=s.onerror=ok; document.head.append(s); }));
const km=(s,d)=>{ try{ return katex.renderToString(s,{displayMode:d,throwOnError:false,macros:MAC}); }catch(e){ return esc(s); } };
const typo=s=>esc(s).replace(/« /g,'«\u00a0').replace(/ ([»:;?!])/g,'\u00a0$1');
const tx1=s=>s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map(p=>p.startsWith('$$')&&p.length>4?km(p.slice(2,-2),true):p.startsWith('$')&&p.length>2?km(p.slice(1,-1),false):typo(p)).join('');
const tx=s=>{ const c=[]; const t=String(s).replace(/\{\{([\s\S]+?)\}\}/g,(m,x)=>{ c.push(x); return '\u0002'+(c.length-1)+'\u0003'; }).split('**'); return (t.length%2?t.map((p,i)=>i%2?'<b>'+tx1(p)+'</b>':tx1(p)).join(''):tx1(t.join('**'))).replace(/\u0002(\d+)\u0003/g,(m,i)=>'<code class="ic">'+esc(c[+i].trim())+'</code>'); };
/* ---------- Adresses : #matiere-cours/lecon ---------- */
const find=h=>{ const m=h.match(/^([a-z]+)-(cours|exercices)(?:\/([\w-]+))?$/), s=m&&M.find(x=>x.id===m[1]), o=s&&(m[2]==='cours'?s.cours:s.td); return o?{s,k:m[2],o,l:m[3]||''}:null; };
let frame=null,cur='';
const go=h=>{ location.hash=h; };
/* ---------- Accueil ---------- */
const btn=(s,kind,o,word)=>{ if(!o) return `<a href="${PROBA}" target="_blank" rel="noopener">Exercices<small>sur claude.ai</small></a>`; const d=Math.min(count(o.ls),o.n); return `<button data-go="${s.id}-${kind}">${kind==='cours'?'Cours':'Exercices'}<small>${d?d+' sur '+o.n:o.n+' '+word}</small><i style="--p:${Math.round(d/o.n*100)}%"></i></button>`; };
const day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const LEI=()=>js('quiz-v1',{});
const due=(ids=null)=>{ const L=LEI(),d=day(); return Q.filter(q=>(!ids||ids.has(q.s))&&L[q.id]&&L[q.id].d<=d); };
function home(){
  $('list').innerHTML=M.map(s=>`<section class="m" style="--c:${s.c}"><span class="g" aria-hidden="true">${s.g}</span><h2>${s.nom}</h2><p>${s.d}</p><div class="b">${btn(s,'cours',s.cours,'leçons')}${btn(s,'exercices',s.td,'exercices')}</div></section>`).join('');
  const L=LEI(), seen=Object.keys(L).length, dn=due().length;
  $('qinfo').textContent=!seen?`${Q.length} questions tirées des leçons. Celles que tu rates reviennent plus souvent.`:dn?`${pl(dn,'question')} à revoir aujourd'hui, ${Q.length-seen} jamais vues.`:`Rien à revoir aujourd'hui. Il reste ${Q.length-seen} questions jamais vues.`;
  const f=find(get('revisions-last','')); $('next').hidden=!f; if(f){ const it=IDX.find(x=>x.s===f.s.id&&x.k===f.k&&x.id===f.l); $('ninfo').textContent=f.s.nom+', '+f.k+(it?' : '+it.t:''); $('resume').dataset.go=get('revisions-last',''); }
  $('net').textContent=navigator.serviceWorker&&navigator.serviceWorker.controller?'Prête à fonctionner hors ligne.':'';
}
/* ---------- Recherche ---------- */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[œ]/g,'oe');
IDX.forEach(x=>{ x.nt=norm(x.t); x.na=norm(x.t+' '+x.x); });
$('s').oninput=()=>{ const w=norm($('s').value).split(/\s+/).filter(Boolean); $('res').hidden=!w.length; if(!w.length) return;
  const r=IDX.filter(x=>w.every(k=>x.na.includes(k))).map(x=>[w.filter(k=>x.nt.includes(k)).length*2+(x.k==='cours'?1:0),x]).sort((a,b)=>b[0]-a[0]).slice(0,12);
  $('res').innerHTML=r.length?r.map(([,x])=>{ const s=M.find(m=>m.id===x.s); return `<li><button data-go="${x.s}-${x.k}/${x.id}">${typo(x.t)}<small>${s.nom}, ${x.k==='cours'?'leçon':'exercice'}</small></button></li>`; }).join(''):'<li class="no">Aucun résultat. Essaie un seul mot, au singulier.</li>'; };
/* ---------- Leçons et exercices ---------- */
function open(f,h){
  const same=frame&&frame.dataset.d===f.o.dir; const page=f.o.dir+'/index.html'+(f.l?'#'+f.l:'');
  if(!same){ if(frame) frame.remove(); frame=document.createElement('iframe'); frame.dataset.d=f.o.dir; frame.title=f.s.nom+' : '+f.k; frame.allow='clipboard-write; fullscreen'; const fr=frame; fr.onload=()=>{ try{ const w=fr.contentWindow, sync=()=>{ if(fr!==frame) return; const l=w.location.hash.slice(1), n=f.s.id+'-'+f.k+(l?'/'+l:''); cur=n; set('revisions-last',n); if(location.hash.slice(1)!==n) history.replaceState(null,'','#'+n); }; w.addEventListener('hashchange',sync); }catch(e){} }; fr.src=page; $('view').append(fr); }
  else if(f.l) try{ frame.contentWindow.location.hash=f.l; }catch(e){}
  cur=h; set('revisions-last',h); document.title=f.s.nom+' · Révisions ING1';
  $('nm').textContent=f.s.nom; $('tc').setAttribute('aria-pressed',f.k==='cours'); $('tx').setAttribute('aria-pressed',f.k!=='cours'); $('tx').hidden=!f.s.td; $('tc').dataset.go=f.s.id+'-cours'; $('tx').dataset.go=f.s.id+'-exercices';
}
/* ---------- Quiz (boîtes de Leitner : 1, 2, 4, 8, 16 jours) ---------- */
let S=null; const box=[0,1,2,4,8,16], shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function qstart(){ S=null; $('qn').textContent=''; const P=new Set(js('quiz-mat',M.map(m=>m.id))); const draw=()=>{ const n=Q.filter(q=>P.has(q.s)).length,d=due(P).length; $('qbody').innerHTML=`<h2>Sur quoi veux-tu être interrogé ?</h2><div class="pick">${M.map(m=>`<button data-p="${m.id}" style="--c:${m.c}" aria-pressed="${P.has(m.id)}">${m.nom}</button>`).join('')}</div><p>${n?`${n} questions, dont ${d} à revoir aujourd'hui. Réponds dans ta tête ou sur papier avant de regarder.`:'Choisis au moins une matière.'}</p><button class="one" id="qgo" ${n?'':'disabled'}>10 questions</button>`;
    $('qbody').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ const p=b.dataset.p; P.has(p)?P.delete(p):P.add(p); set('quiz-mat',JSON.stringify([...P])); draw(); });
    $('qgo').onclick=async()=>{ await katexReady(); const L=LEI(), a=shuffle(due(P)), nw=shuffle(Q.filter(q=>P.has(q.s)&&!L[q.id])), rest=Q.filter(q=>P.has(q.s)&&L[q.id]&&L[q.id].d>day()).sort((x,y)=>L[x.id].d-L[y.id].d); S={l:[...a,...nw,...rest].slice(0,10),i:0,ko:[]}; card(false); }; }; draw(); katexReady(); }
function card(show){ if(!S) return; if(S.i>=S.l.length) return qend(); const q=S.l[S.i], m=M.find(x=>x.id===q.s); $('qn').textContent=(S.i+1)+' / '+S.l.length;
  $('qbody').innerHTML=`<span class="src" style="--c:${m.c}">${m.nom} : ${typo(q.t)}</span><div class="qq">${tx(q.q)}</div>${show?`<div class="qa">${tx(q.a)}</div><button class="lk" data-go="${q.s}-cours/${q.l}">Ouvrir la leçon</button><div class="act"><button class="ko" id="ko">À revoir</button><button class="ok" id="ok">Je savais</button></div>`:'<button class="one" id="sh">Voir la réponse</button>'}`; $('qbody').scrollTop=0;
  if(show){ const rate=g=>{ const L=LEI(), b=g?Math.min(5,((L[q.id]||{}).b||0)+1):0; L[q.id]={b,d:day()+(g?box[b]:0)}; set('quiz-v1',JSON.stringify(L)); if(!g) S.ko.push(q); S.i++; card(false); }; $('ko').onclick=()=>rate(false); $('ok').onclick=()=>rate(true); } else $('sh').onclick=()=>card(true); }
function qend(){ const n=S.l.length,k=S.ko; $('qn').textContent=''; $('qbody').innerHTML=`<h2>${n-k.length} sur ${n}</h2><p>${k.length?'À relire avant de recommencer :':'Tout juste. Ces questions reviendront dans quelques jours.'}</p>${k.map(q=>`<button class="lk" data-go="${q.s}-cours/${q.l}">${M.find(m=>m.id===q.s).nom} : ${typo(q.t)}</button>`).join('')}<button class="one" id="again">Encore 10 questions</button>`; $('again').onclick=qstart; S=null; }
/* ---------- Navigation ---------- */
function route(){ const h=location.hash.slice(1), f=find(h), q=h==='quiz'; $('home').hidden=!!f||q; $('quiz').hidden=!q; $('view').hidden=!f; if(!f&&frame){ frame.remove(); frame=null; cur=''; }
  if(f){ if(h!==cur) open(f,h); return; } document.title='Révisions ING1'; if(q){ if(S) card(false); else qstart(); return; } home(); scrollTo(0,0); }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-go]'); if(b) go(b.dataset.go); });
document.addEventListener('keydown',e=>{ if($('quiz').hidden||!S||/INPUT|TEXTAREA/.test(e.target.tagName)) return; const c=id=>{ const b=$(id); if(b){ e.preventDefault(); b.click(); } }; if(e.key===' '||e.key==='Enter'){ if($('sh')) c('sh'); } else if(e.key==='ArrowLeft') c('ko'); else if(e.key==='ArrowRight') c('ok'); });
addEventListener('message',e=>{ if(frame&&e.source===frame.contentWindow&&e.data&&typeof e.data.go==='string'&&find(e.data.go)) go(e.data.go); });
addEventListener('hashchange',route); route();
/* ---------- Installation, hors ligne, mise à jour ---------- */
let ask=null; const alone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); ask=e; $('install').hidden=alone; });
addEventListener('appinstalled',()=>{ $('install').hidden=true; });
$('install').onclick=async()=>{ if(!ask) return; ask.prompt(); await ask.userChoice; ask=null; $('install').hidden=true; };
$('ios').hidden=alone||!/iPhone|iPad/.test(navigator.userAgent);
if('serviceWorker' in navigator&&location.protocol!=='file:') navigator.serviceWorker.register('sw.js').then(r=>{
  const show=w=>{ $('maj').hidden=false; $('majb').onclick=()=>w.postMessage('maj'); };
  const watch=w=>w&&w.addEventListener('statechange',()=>{ if(w.state==='installed'&&navigator.serviceWorker.controller) show(w); if(w.state==='activated'&&!$('home').hidden) home(); });
  if(r.waiting&&navigator.serviceWorker.controller) show(r.waiting); watch(r.installing); r.addEventListener('updatefound',()=>watch(r.installing));
  document.addEventListener('visibilitychange',()=>{ if(!document.hidden) r.update().catch(()=>{}); });
  let had=!!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange',()=>{ if(had) location.reload(); had=true; if(!$('home').hidden) home(); });
}).catch(()=>{});
}
