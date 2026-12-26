{
/* ---------- Texte + LaTeX ---------- */
const MAC = {"\\R":"\\mathbb{R}","\\N":"\\mathbb{N}","\\Z":"\\mathbb{Z}","\\ind":"\\mathbf{1}","\\cA":"\\mathcal{A}","\\cB":"\\mathcal{B}","\\cC":"\\mathcal{C}","\\cP":"\\mathcal{P}","\\cT":"\\mathcal{T}","\\cM":"\\mathcal{M}"};
const esc = s => String(s).replace(/« /g,'«\u00a0').replace(/ ([»:;?!])/g,'\u00a0$1').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const km = (s,d) => { try { return katex.renderToString(s,{displayMode:d,throwOnError:false,macros:MAC}); } catch(e){ return esc(s); } };
const tx1 = s => s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map(p=>{
  if(p.startsWith('$$')&&p.length>4) return km(p.slice(2,-2),true);
  if(p.startsWith('$')&&p.length>2) return km(p.slice(1,-1),false);
  return esc(p).replace(/\u0001/g,'$').replace(/&lt;(\/?)u&gt;/g,'<$1u>');
}).join('');
const tx = s => { const codes=[]; let t=String(s).replace(/\{\{([\s\S]+?)\}\}/g,(m,c)=>{codes.push(c);return '\u0002'+(codes.length-1)+'\u0003';}); const parts=t.replace(/\\\$/g,'\u0001').split('**'); let out; if(parts.length%2===0) out=tx1(parts.join('**')); else out=parts.map((p,i)=>i%2?'<b>'+tx1(p)+'</b>':tx1(p)).join(''); return out.replace(/\u0002(\d+)\u0003/g,(m,i)=>'<code class="ic">'+esc(codes[+i].trim()).replace(/\u00a0/g,' ')+'</code>'); };

/* ---------- Icônes (tracés Lucide) ---------- */
const P = {
  link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  sort:'<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',
  pointer:'<circle cx="5" cy="12" r="2"/><path d="M7 12h12"/><path d="m15 8 4 4-4 4"/>',
  clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  bug:'<path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/>',
  stack:'<rect x="4" y="14" width="16" height="6" rx="1"/><rect x="4" y="8" width="16" height="4" rx="1"/><path d="M12 2v4"/><path d="m9 4 3-3 3 3"/>',
  text:'<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
  calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/>',
  swap:'<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
  thermo:'<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>',
  eye2:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
  terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  copy:'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  bars:'<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  scatter:'<path d="M3 3v18h18"/><circle cx="8" cy="15" r="1.5"/><circle cx="12" cy="11" r="1.5"/><circle cx="17" cy="7" r="1.5"/><circle cx="15" cy="13" r="1.5"/>',
  box:'<path d="M12 2v4"/><path d="M12 18v4"/><rect x="6" y="6" width="12" height="12" rx="1"/><path d="M6 11h12"/>',
  grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/>',
  compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  tree:'<path d="M12 22v-6"/><path d="M5 16h14"/><path d="M5 16v-4"/><path d="M19 16v-6"/><path d="M5 12h4"/><path d="M9 12V8"/><path d="M19 10h-3"/><path d="M16 10V5"/>',
  atom:'<circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z"/>',
  pie:'<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
  db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
  fish:'<path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/>',
  plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  flower:'<circle cx="12" cy="12" r="3"/><path d="M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5"/><path d="M12 7.5V9"/><path d="M7.5 12H9"/><path d="M16.5 12H15"/><path d="M12 16.5V15"/>',
  euro:'<path d="M4 10h12"/><path d="M4 14h9"/><path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"/>',
  run:'<circle cx="13" cy="4" r="2"/><path d="m4 22 4-7 3 2 2 5"/><path d="M8 15l2-6 4 2 3-3"/><path d="m14 11 2 4h4"/>',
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

/* ---------- Blocs riches : code R, tableau, figure ---------- */
function rich(s){
  if(s.code!==undefined) return `<div class="code"><div class="code-h"><span>${ic('terminal',15)} ${esc(s.lang||'SQL')}</span><button data-act="copy" aria-label="Copier le code">${ic('copy',14)} Copier</button></div><pre><code>${esc(s.code).replace(/\u00a0/g,' ')}</code></pre></div>`;
  if(s.tbl){ const t=s.tbl; return `<div class="tw"><table class="tb">${t.cap?`<caption>${tx(t.cap)}</caption>`:''}${t.h?`<thead><tr>${t.h.map(c=>`<th>${tx(String(c))}</th>`).join('')}</tr></thead>`:''}<tbody>${t.r.map(r=>`<tr>${r.map((c,i)=>i===0&&t.rh!==false?`<th>${tx(String(c))}</th>`:`<td>${tx(String(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }
  if(s.fig) return `<figure class="pl">${FG[s.fig]||''}${s.cap?`<figcaption>${tx(s.cap)}</figcaption>`:''}</figure>`;
  if(s.note) return `<div class="nb"><span>${ic('info',17)}</span><div>${tx(s.note)}</div></div>`;
  if(s.plot) return plot(typeof s.plot==='string'?window[s.plot]:s.plot,'var(--h)');
  return '';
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
  </div><details class="cours"><summary>${ic('book',16)} Définition de référence (pour rédiger en partiel)<span class="cv">${ic('chevD')}</span></summary>
    <div class="stm">${w.f.map(c=>{const x=C[c];return x?`<div class="st"><div class="k">${esc(x.k)}</div><div class="tt">${tx(x.t)}</div>${x.b.map(s=>`<div class="sb">${tx(s)}</div>`).join('')}</div>`:''}).join('')}</div></details></div>`;
}

function block(icon,n,title,bg,children){
  return `<section class="blk"><h2 style="background:${bg}"><span class="bi" style="background:var(--h)">${ic(icon,19)}</span><span><small>Bloc ${n}</small>${title}</span></h2><div class="in">${children}</div></section>`;
}

function exercise(ch, ex, idx){
  const L0=ch.EX, prev=L0[idx-1], next=L0[idx+1], ok=!!done[ex.id], g=G(ex.g);
  const total=L0.filter(e=>!!e.ce===!!ex.ce).length;
  const enonce = `<div class="enonce">${ex.intro.map(s=>typeof s==='string'?`<p>${tx(s)}</p>`:rich(s)).join('')}
    ${ex.qs.length?`<ol class="qs">${ex.qs.map(q=>`<li>${q.n?`<span class="qn">${esc(q.n)}</span>`:''}<div>${q.t?`<div>${tx(q.t)}</div>`:''}${q.s?q.s.map(s=>`<div class="qsub">${tx(s)}</div>`).join(''):''}</div></li>`).join('')}</ol>`:''}</div>`;
  const rappel = `<div class="idee"><span>${ic('bulb',24)}</span><div><div class="lb">L'idée de l'exo</div>${tx(ex.idee)}</div></div>
    <h3 class="sub">Ce qu'il faut savoir</h3><div class="notions">${ex.cours.map((k,i)=>notion(k,i+1)).join('')}</div>
    <div class="meth"><h3>${ic('route',22)} Méthode pour résoudre cet exo</h3><ol class="steps">${ex.methode.map((m,i,a)=>`<li>${i<a.length-1?'<span class="ln"></span>':''}<span class="sn">${i+1}</span><div class="sb2"><b>${esc(m.t)}</b><div>${tx(m.d)}</div>${m.warn?`<div class="pg"><span>${ic('alert',17)}</span><span><b class="r">Piège : </b>${tx(m.warn)}</span></div>`:''}</div></li>`).join('')}</ol></div>`;
  const corr = show ? `<button class="btn2" data-act="hide">${ic('eyeOff',17)} Masquer le corrigé</button>
    ${ex.corrige.map(c=>`<div class="cq"><div class="cq-h"><b>${esc(c.q)}</b>${c.s.map(n=>`<span class="stp">Étape ${n}</span>`).join('')}</div>
      <div class="cb">${c.b.map(s=>typeof s==='string'?`<div class="cl">${tx(s)}</div>`:rich(s)).join('')}</div></div>`).join('')}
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
      <button class="brand" data-go="${ch.home}"><span class="logo">${ic('db',19)}</span><span class="t">${esc(window.BRAND)}</span></button>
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
  if(a==='copy'){ const c=b.closest('.code'); const t=c?c.querySelector('code').textContent:''; const ok=()=>{b.innerHTML=ic('check',14)+' Copié'; setTimeout(()=>{b.innerHTML=ic('copy',14)+' Copier'},1400)};
    try{ navigator.clipboard.writeText(t).then(ok,()=>{}); }catch(err){} return; }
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
