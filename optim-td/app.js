{
/* ---------- Texte + LaTeX ---------- */
const MAC = {"\\R":"\\mathbb{R}","\\N":"\\mathbb{N}","\\Z":"\\mathbb{Z}","\\ind":"\\mathbf{1}","\\cA":"\\mathcal{A}","\\cB":"\\mathcal{B}","\\cC":"\\mathcal{C}","\\cP":"\\mathcal{P}","\\cT":"\\mathcal{T}","\\cM":"\\mathcal{M}"};
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const km = (s,d) => { try { return katex.renderToString(s,{displayMode:d,throwOnError:false,macros:MAC}); } catch(e){ return esc(s); } };
const tx1 = s => s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map(p=>{
  if(p.startsWith('$$')&&p.length>4) return km(p.slice(2,-2),true);
  if(p.startsWith('$')&&p.length>2) return km(p.slice(1,-1),false);
  return esc(p).replace(/\u0001/g,'$');
}).join('');
const tx = s => { const parts=String(s).replace(/\\\$/g,'\u0001').split('**');
  if(parts.length%2===0) return tx1(parts.join('**'));
  return parts.map((p,i)=>i%2?'<b>'+tx1(p)+'</b>':tx1(p)).join(''); };

/* ---------- Icônes (tracés Lucide) ---------- */
const P = {
  menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  chevL:'<path d="m15 18-6-6 6-6"/>', chevR:'<path d="m9 18 6-6-6-6"/>', chevD:'<path d="m6 9 6 6 6-6"/>', arrowR:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>', circle:'<circle cx="12" cy="12" r="10"/>',
  eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',
  book:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  route:'<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
  alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  cap:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
  sigma:'<path d="M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2"/>',
  trend:'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  infinity:'<path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"/>',
  table:'<path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/>',
  dice:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><path d="M16 8h.01"/><path d="M8 8h.01"/><path d="M8 16h.01"/><path d="M16 16h.01"/><path d="M12 12h.01"/>',
  filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  ruler:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
  sheet:'<path d="M4 4h16v16H4z"/><path d="M8 9h8"/><path d="M8 13h8"/><path d="M8 17h5"/>'
};
const ic = (n,s=18,st='') => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;${st}">${P[n]||P.circle}</svg>`;

/* ---------- Graphique ---------- */
function plot(p,color){
  const W=420,H=210,m={l:38,r:14,t:16,b:28},[x0,x1]=p.xr,[y0,y1]=p.yr;
  const X=x=>m.l+(x-x0)/(x1-x0)*(W-m.l-m.r), Y=y=>H-m.b-(Math.max(y0,Math.min(y1,y))-y0)/(y1-y0)*(H-m.t-m.b);
  let s=`<figure class="pl"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.title)}">`;
  s+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(0)}" y2="${Y(0)}" stroke="currentColor" stroke-opacity=".5"/>`;
  if(x0<=0&&x1>=0) s+=`<line x1="${X(0)}" x2="${X(0)}" y1="${m.t}" y2="${H-m.b}" stroke="currentColor" stroke-opacity=".5"/>`;
  (p.xt||[]).forEach(([v,l])=>{s+=`<line x1="${X(v)}" x2="${X(v)}" y1="${Y(0)-3}" y2="${Y(0)+3}" stroke="currentColor"/><text x="${X(v)}" y="${Y(0)+16}" font-size="11" text-anchor="middle" fill="currentColor">${esc(l)}</text>`});
  (p.yt||[]).forEach(([v,l])=>{s+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="currentColor" stroke-opacity=".15" stroke-dasharray="3 3"/><text x="${m.l-5}" y="${Y(v)+4}" font-size="11" text-anchor="end" fill="currentColor">${esc(l)}</text>`});
  (p.rects||[]).forEach(([a,b,h])=>{s+=`<rect x="${X(a)}" y="${Y(h)}" width="${X(b)-X(a)}" height="${Y(0)-Y(h)}" fill="${color}" fill-opacity=".1" stroke="${color}" stroke-width="1.8" stroke-dasharray="5 4"/>`});
  p.pieces.forEach(([a,b,fn,op])=>{let d='';for(let i=0;i<=120;i++){const x=a+(b-a)*i/120;d+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(fn(x)).toFixed(1)}
    const dash=op&&op<1;s+=`<path d="${d}" fill="none" stroke="${color}" stroke-opacity="${op||1}" stroke-width="${dash?1.8:2.6}"${dash?' stroke-dasharray="5 4"':''}/>`});
  (p.dots||[]).forEach(([x,y,f])=>{s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${f?color:'var(--bg)'}" stroke="${color}" stroke-width="1.6"/>`});
  return s+`</svg><figcaption>${esc(p.title)}</figcaption></figure>`;
}

/* ---------- Domaine du plan (optimisation linéaire) ---------- */
function dom(p,color){
  const W=420,H=300,m={l:30,r:12,t:12,b:24},[x0,x1]=p.xr,[y0,y1]=p.yr;
  const X=x=>m.l+(x-x0)/(x1-x0)*(W-m.l-m.r), Y=y=>H-m.b-(y-y0)/(y1-y0)*(H-m.t-m.b);
  let s=`<figure class="pl"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.title)}"><defs><clipPath id="cp${p.id}"><rect x="${m.l}" y="${m.t}" width="${W-m.l-m.r}" height="${H-m.t-m.b}"/></clipPath></defs>`;
  const st=p.step||1;
  for(let v=Math.ceil(x0/st)*st;v<=x1;v+=st) s+=`<line x1="${X(v)}" x2="${X(v)}" y1="${m.t}" y2="${H-m.b}" stroke="currentColor" stroke-opacity="${v===0?.55:.08}"/>`+(v!==0&&Math.round(v/st)%(p.lab||1)===0?`<text x="${X(v)}" y="${H-m.b+15}" font-size="10" text-anchor="middle" fill="currentColor">${v}</text>`:'');
  for(let v=Math.ceil(y0/st)*st;v<=y1;v+=st) s+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="currentColor" stroke-opacity="${v===0?.55:.08}"/>`+(v!==0&&Math.round(v/st)%(p.lab||1)===0?`<text x="${m.l-5}" y="${Y(v)+3}" font-size="10" text-anchor="end" fill="currentColor">${v}</text>`:'');
  s+=`<g clip-path="url(#cp${p.id})">`;
  if(p.poly) s+=`<polygon points="${p.poly.map(([x,y])=>X(x).toFixed(1)+','+Y(y).toFixed(1)).join(' ')}" fill="${color}" fill-opacity=".22" stroke="${color}" stroke-width="2"/>`;
  (p.lines||[]).forEach(([a,b,c,dash])=>{let P=[];
    if(Math.abs(b)>1e-9){P=[[x0,(c-a*x0)/b],[x1,(c-a*x1)/b]]}else{P=[[c/a,y0],[c/a,y1]]}
    s+=`<line x1="${X(P[0][0])}" y1="${Y(P[0][1])}" x2="${X(P[1][0])}" y2="${Y(P[1][1])}" stroke="${dash?'#e11d48':'currentColor'}" stroke-opacity="${dash?1:.45}" stroke-width="${dash?2:1.2}"${dash?' stroke-dasharray="6 4"':''}/>`});
  s+='</g>';
  (p.pts||[]).forEach(([x,y,l,ax])=>{s+=`<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="${color}" stroke="var(--bg)" stroke-width="1.5"/>`+(l?`<text x="${X(x)+(ax||6)}" y="${Y(y)-7}" font-size="11" font-weight="600" text-anchor="${(ax||6)<0?'end':'start'}" fill="currentColor">${esc(l)}</text>`:'')});
  return s+`</svg><figcaption>${esc(p.title)}</figcaption></figure>`;
}

/* ---------- Formulaire de synthèse ---------- */
/* ---------- Données ---------- */
const CH = window.CHAPTERS;
const FORM = window.FORM;
const ALLG = CH.flatMap(c=>c.GROUPS);
const G = n => ALLG.find(g=>g.n===n);
const chOf = id => CH.find(c=>c.home===id||c.EX.some(e=>e.id===id)) || CH[0];
const valid = id => CH.some(c=>c.home===id||c.EX.some(e=>e.id===id));
const lab = e => e.ce ? 'Exemple' : 'Ex.';

/* ---------- État ---------- */
const LS = window.LSKEY;
let done = {}; try { done = JSON.parse(localStorage.getItem(LS)||'{}') || {}; } catch(e) { done = {}; }
const save = () => { try { localStorage.setItem(LS, JSON.stringify(done)); } catch(e){} };
let cur = valid(location.hash.slice(1)) ? location.hash.slice(1) : CH[0].home;
let menu = false, form = false, show = false;
const app = document.getElementById('app');

/* ---------- Composants ---------- */
function ring(v,size,stroke,color,inner){
  const r=(size-stroke)/2, c=2*Math.PI*r;
  return `<span class="ring" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" style="transform:rotate(-90deg)"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="${stroke}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-v)}" style="transition:stroke-dashoffset .5s"/></svg><span class="rin">${inner}</span></span>`;
}

function sidebar(ch, ex, drawer){
  const L0 = ch.EX, n = L0.filter(e=>done[e.id]).length;
  return `<nav class="side" aria-label="Exercices">
    <button class="side-top${drawer?' pr':''}" data-go="${ch.home}">${ring(n/L0.length,64,7,'#b8f5d0',n)}
      <span><b>${n} / ${L0.length} maîtrisés</b><small>Vue d'ensemble · ${esc(ch.short)}</small></span></button>
    <div class="side-list">${ch.GROUPS.map(g=>{const L=L0.filter(e=>e.g===g.n),k=L.filter(e=>done[e.id]).length;return `<div class="grp">
      <div class="grp-h"><span class="dot" style="background:${g.hero}"></span><span>${g.short} · ${esc(g.title)}</span><span class="cnt">${k}/${L.length}</span></div>
      <div class="bar"><i style="width:${100*k/L.length}%;background:${g.hero}"></i></div>
      <ul>${L.map(e=>{const on=ex&&ex.id===e.id;return `<li><button class="it${on?' on':''}" data-go="${e.id}"${on?' aria-current="page" style="background:'+g.hero+'"':''}>
        <span class="ico">${ic(e.icon,15)}</span><span class="tx"><b>${lab(e)} ${e.num}</b> · ${esc(e.title)}</span>${done[e.id]?`<span class="ok">${ic('check',17)}</span>`:''}</button></li>`}).join('')}</ul></div>`}).join('')}
    </div></nav>`;
}

function home(ch){
  const L0=ch.EX, n=L0.filter(e=>done[e.id]).length, next=L0.find(e=>!done[e.id]);
  return `<section class="hero"><div class="hero-in">
    <div class="hero-t"><span class="pill">${ic('cap',14)} Révisions partiels · ${esc(ch.kicker)}</span>
      <h1>${esc(ch.title)}</h1><p>${esc(ch.sub)}</p>
      ${next?`<button class="cta" data-go="${next.id}">${n?'Continuer':'Commencer'} : ${lab(next)} ${next.num} ${ic('arrowR')}</button>`:`<p class="fin">Tout est maîtrisé sur ce chapitre.</p>`}</div>
    <div class="rings">${ch.GROUPS.map(g=>{const L=L0.filter(e=>e.g===g.n),k=L.filter(e=>done[e.id]).length;return `<div class="rg">${ring(k/L.length,84,9,g.hero,k+'/'+L.length)}<span>${esc(g.title)}</span></div>`}).join('')}</div>
  </div></section>
  <div class="secs">${ch.GROUPS.map(g=>`<section class="sec"><h2><span class="tag" style="background:${g.hero}">${g.short}</span> ${esc(g.title)}</h2>
    <div class="cards">${L0.filter(e=>e.g===g.n).map(e=>`<button class="card" data-go="${e.id}">
      <span class="card-h" style="background:${g.hero}"><span class="n">${e.num}</span><span class="bg">${ic(e.icon,52)}</span>${done[e.id]?`<span class="badge">${ic('check',14)} Maîtrisé</span>`:''}</span>
      <span class="card-b"><b>${e.ce?'<span class="ce">Exemple du cours</span>':''}${esc(e.title)}</b><span class="chips">${e.tags.slice(0,3).map(t=>`<span>${esc(t)}</span>`).join('')}</span></span></button>`).join('')}</div></section>`).join('')}
  </div>`;
}

function notion(k,i){
  const w=CL[k]; if(!w) return '';
  return `<div class="nt"><div class="ni">
    <div class="nh"><i>${i}</i><b>${tx(w.nom)}</b></div>
    ${w.intu?`<div class="intu"><span class="lb">${ic('bulb',14)} L'intuition</span>${tx(w.intu)}</div>`:''}
    <div class="clair">${tx(w.clair)}</div>
    ${w.ex?`<div class="exm"><span class="lb">${ic('pencil',13)} Exemple</span>${tx(w.ex)}</div>`:''}
    ${w.piege?`<div class="pg"><span>${ic('alert',17)}</span><span><b class="r">Piège : </b>${tx(w.piege)}</span></div>`:''}
  </div><details class="cours"><summary>${ic('book',16)} Énoncé exact du cours (pour rédiger en partiel)<span class="cv">${ic('chevD')}</span></summary>
    <div class="stm">${w.f.map(c=>{const x=C[c];return x?`<div class="st"><div class="k">${esc(x.k)}</div><div class="tt">${tx(x.t)}</div>${x.b.map(s=>`<div class="sb">${tx(s)}</div>`).join('')}</div>`:''}).join('')}</div></details></div>`;
}

function block(icon,n,title,bg,children){
  return `<section class="blk"><h2 style="background:${bg}"><span class="bi" style="background:var(--h)">${ic(icon,19)}</span><span><small>Bloc ${n}</small>${title}</span></h2><div class="in">${children}</div></section>`;
}

function exercise(ch, ex, idx){
  const L0=ch.EX, prev=L0[idx-1], next=L0[idx+1], ok=!!done[ex.id], g=G(ex.g);
  const total=L0.filter(e=>!!e.ce===!!ex.ce).length;
  const enonce = `<div class="enonce">${ex.intro.map(s=>`<p>${tx(s)}</p>`).join('')}
    ${ex.qs.length?`<ol class="qs">${ex.qs.map(q=>`<li>${q.n?`<span class="qn">${esc(q.n)}</span>`:''}<div>${q.t?`<div>${tx(q.t)}</div>`:''}${q.s?q.s.map(s=>`<div class="qsub">${tx(s)}</div>`).join(''):''}</div></li>`).join('')}</ol>`:''}</div>`;
  const rappel = `<div class="idee"><span>${ic('bulb',24)}</span><div><div class="lb">L'idée de l'exo</div>${tx(ex.idee)}</div></div>
    <h3 class="sub">Ce qu'il faut savoir</h3><div class="notions">${ex.cours.map((k,i)=>notion(k,i+1)).join('')}</div>
    <div class="meth"><h3>${ic('route',22)} Méthode pour résoudre cet exo</h3><ol class="steps">${ex.methode.map((m,i,a)=>`<li>${i<a.length-1?'<span class="ln"></span>':''}<span class="sn">${i+1}</span><div class="sb2"><b>${esc(m.t)}</b><div>${tx(m.d)}</div>${m.warn?`<div class="pg"><span>${ic('alert',17)}</span><span><b class="r">Piège : </b>${tx(m.warn)}</span></div>`:''}</div></li>`).join('')}</ol></div>`;
  const corr = show ? `<button class="btn2" data-act="hide">${ic('eyeOff',17)} Masquer le corrigé</button>
    ${ex.corrige.map(c=>`<div class="cq"><div class="cq-h"><b>${esc(c.q)}</b>${c.s.map(n=>`<span class="stp">Étape ${n}</span>`).join('')}</div>
      <div class="cb">${c.b.flatMap(s=>s&&s.tab?TB[s.tab]:[s]).map(s=>typeof s==='string'?`<div class="cl">${tx(s)}</div>`:s.dom?dom(s.dom,g.hero):plot(typeof s.plot==='string'?window[s.plot]:s.plot,g.hero)).join('')}</div></div>`).join('')}
    <div class="concl"><span>${ic('flag',20)}</span><div><div class="lb">À retenir</div>${tx(ex.concl)}</div></div>`
    : `<div class="lock"><div class="fake" aria-hidden="true">${[92,70,84,55,78].map(w=>`<i style="width:${w}%"></i>`).join('')}</div>
      <div class="ov"><div><button class="btn" data-act="show">${ic('eye',18)} Afficher le corrigé</button><p>Essaie d'abord avec la méthode : les étapes du corrigé y renvoient.</p></div></div></div>`;
  return `<article class="xp" style="--h:${g.hero}">
    <header class="xh"><span class="big">${ic(ex.icon,260)}</span><span class="num" aria-hidden="true">${ex.num}</span>
      <div class="xh-in"><div class="meta"><span>${g.short} · ${esc(g.title)}</span><span class="k">${ex.ce?'Exemple du cours':'Exercice'} ${ex.num} / ${total}</span>${ok?`<span class="w">${ic('check',14)} Maîtrisé</span>`:''}</div>
        <h1>${esc(ex.title)}</h1><div class="chips2">${ex.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div></header>
    <div class="body">
      ${block('file',1,ex.ce?'Énoncé (cours)':"Énoncé de l'exercice",'var(--soft)',enonce)}
      ${block('bulb',2,'Intuition, rappel de cours et méthode','var(--t)',rappel)}
      ${block(show?'eye':'eyeOff',3,'Corrigé détaillé','var(--soft)',corr)}
    </div>
    <div class="ft"><div class="ft-in">
      <button class="pv" ${prev?`data-go="${prev.id}"`:'disabled'} aria-label="Exercice précédent">${ic('chevL')}<span class="hs">Précédent</span></button>
      <button class="ms${ok?' on':''}" data-act="toggle" aria-pressed="${ok}">${ic(ok?'check':'circle',19)} Exercice maîtrisé</button>
      <button class="nx" ${next?`data-go="${next.id}" style="background:${G(next.g).hero}"`:'disabled'} aria-label="Exercice suivant"><span class="hs">Suivant</span>${ic('chevR')}</button>
    </div></div></article>`;
}

function formulaire(){
  return `<div class="md" data-act="bg-form"><div class="pn" role="dialog" aria-label="Formulaire de synthèse">
    <div class="hd">${ic('sheet',22)}<h2>Formulaire : l'essentiel sur une page</h2><button class="ib dk" data-act="close-form" aria-label="Fermer">${ic('x')}</button></div>
    ${FORM.map(s=>`<div class="fsec"><h3><i style="background:${s.c}"></i>${esc(s.t)}</h3>${s.r.map(r=>`<div class="frow" style="border-color:${s.c}">${tx(r)}</div>`).join('')}</div>`).join('')}
  </div></div>`;
}

/* ---------- Rendu ---------- */
function render(){
  const ch=chOf(cur), idx=ch.EX.findIndex(e=>e.id===cur), ex=ch.EX[idx];
  const opened=[...document.querySelectorAll('details.cours')].map(d=>d.open);
  app.innerHTML = `<header class="top">
      <button class="ib mb" data-act="menu" aria-label="Ouvrir la liste des exercices">${ic('menu',22)}</button>
      <button class="brand" data-go="${ch.home}"><span class="logo">${ic('sigma',19)}</span><span class="t">${esc(window.BRAND)}</span></button>
      <div class="tabs" role="tablist">${CH.map(t=>`<button role="tab" aria-selected="${t.id===ch.id}" data-go="${t.home}"><span class="l">${esc(t.label)}</span><span class="s">${esc(t.short)}</span></button>`).join('')}</div>
      <button class="formbtn" data-act="form" aria-label="Formulaire de synthèse">${ic('sheet',20)}<span class="l">Formulaire</span></button>
    </header>
    <div class="lay"><aside class="aside">${sidebar(ch,ex,false)}</aside>
      <main>${ex?exercise(ch,ex,idx):home(ch)}</main></div>
    ${menu?`<div class="drawer"><div class="bk" data-act="close-menu"></div><div class="pn"><button class="ib x" data-act="close-menu" aria-label="Fermer">${ic('x',20)}</button>${sidebar(ch,ex,true)}</div></div>`:''}
    ${form?formulaire():''}`;
  if(ex) document.querySelectorAll('details.cours').forEach((d,i)=>{ if(opened[i]) d.open=true; });
}

function go(id){
  if(!valid(id)) return;
  const same = id===cur;
  cur=id; show=false; menu=false;
  try { history.replaceState(null,'','#'+id); } catch(e){}
  if(!same) document.querySelectorAll('details.cours').forEach(d=>d.open=false);
  render(); window.scrollTo({top:0});
}

document.addEventListener('click', e=>{
  const b=e.target.closest('[data-go],[data-act]'); if(!b) return;
  if(b.dataset.go){ go(b.dataset.go); return; }
  const a=b.dataset.act;
  if(a==='bg-form'){ if(e.target===b){ form=false; render(); } return; }
  if(a==='menu') menu=true;
  else if(a==='close-menu') menu=false;
  else if(a==='form') form=true;
  else if(a==='close-form') form=false;
  else if(a==='show') show=true;
  else if(a==='hide') show=false;
  else if(a==='toggle'){ done[cur]=!done[cur]; save(); }
  render();
});
addEventListener('keydown', e=>{
  if(e.key==='Escape'&&(form||menu)){ form=false; menu=false; render(); return; }
  if(form||menu||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const ch=chOf(cur), i=ch.EX.findIndex(x=>x.id===cur); if(i<0) return;
  if(e.key==='ArrowRight'&&ch.EX[i+1]) go(ch.EX[i+1].id);
  if(e.key==='ArrowLeft'&&ch.EX[i-1]) go(ch.EX[i-1].id);
});
addEventListener('hashchange', ()=>{ const h=location.hash.slice(1); if(valid(h)&&h!==cur){ cur=h; show=false; render(); window.scrollTo({top:0}); } });
addEventListener('claude:export', e=>{ try { e.detail.setRows('#app', CH.flatMap(c=>c.EX.map(x=>({Chapitre:c.label, Exercice:lab(x)+' '+x.num, Titre:x.title, 'Maîtrisé':done[x.id]?'oui':'non'})))); } catch(err){} });

render();
}
