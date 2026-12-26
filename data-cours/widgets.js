/* =========================================================
   Animations manipulables. W[nom](el) construit l'animation dans el.
   ========================================================= */
var W = {};
(function(){
const f = (v,d=2) => (Math.abs(v)<5e-10?0:v).toFixed(d).replace('.',',').replace('-','−');
const mean = a => a.reduce((s,v)=>s+v,0)/a.length;
const quant = (a,p) => { const s=[...a].sort((x,y)=>x-y), h=(s.length-1)*p, l=Math.floor(h); return s[l]+(h-l)*(s[Math.min(l+1,s.length-1)]-s[l]); };
const PAL = ['#2563eb','#db2777','#059669','#d97706'];
const shell = (el,title,help,body) => { el.innerHTML = `<div class="wg-h"><b>${title}</b><span>${help}</span></div>${body}`; return s=>el.querySelector(s); };
const stat = (id,l) => `<div class="ws"><small>${l}</small><b data-s="${id}"></b></div>`;
const range = (id,l,min,max,step,val) => `<label class="wr"><span>${l} <output data-o="${id}"></output></span><input type="range" data-r="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
const TX = 'font-family="Inter,system-ui,sans-serif" fill="currentColor"';

/* ---------- 1. Une valeur extrême : moyenne contre médiane ---------- */
W.extreme = el => {
  const base=[7,8,9,9,10,10,11];
  const $=shell(el,'Déplace la 8e note','Regarde qui bouge : la moyenne ou la médiane ?',
    `<svg viewBox="0 0 460 170" role="img" aria-label="Notes sur un axe avec boîte de Tukey"></svg>${range('v','8e note',0,40,.5,12)}<div class="wss">${stat('m','Moyenne')+stat('me','Médiane')+stat('s','Écart-type (1/n)')+stat('iq','Q3 − Q1')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const X=v=>30+v*10;
  const draw=()=>{ const v=+$('[data-r=v]').value, a=[...base,v], m=mean(a), me=quant(a,.5), q1=quant(a,.25), q3=quant(a,.75), iq=q3-q1, lo=q1-1.5*iq, hi=q3+1.5*iq, inn=a.filter(x=>x>=lo&&x<=hi), a0=Math.min(...inn), a1=Math.max(...inn), out=v<lo||v>hi;
    const cnt={}; let s=''; for(let t=0;t<=40;t+=5) s+=`<line x1="${X(t)}" x2="${X(t)}" y1="96" y2="101" stroke="currentColor"/><text x="${X(t)}" y="114" font-size="11" text-anchor="middle" ${TX}>${t}</text>`;
    s+=`<line x1="30" x2="430" y1="96" y2="96" stroke="currentColor"/>`;
    a.forEach((x,i)=>{ const k=cnt[x]=(cnt[x]||0)+1; s+=`<circle cx="${X(x)}" cy="${96-k*12}" r="5" fill="${i===7?'#e11d48':'var(--h)'}"/>`; });
    s+=`<path d="M${X(m)} 22l-6 -10h12z" fill="#d97706"/><line x1="${X(m)}" x2="${X(m)}" y1="22" y2="96" stroke="#d97706" stroke-dasharray="4 3"/><text x="${X(m)+9}" y="19" font-size="11.5" font-weight="700" font-family="Inter,sans-serif" fill="#d97706">moyenne</text>`;
    const y=146; s+=`<g stroke="var(--h)" stroke-width="2" fill="none"><line x1="${X(a0)}" x2="${X(q1)}" y1="${y}" y2="${y}"/><line x1="${X(q3)}" x2="${X(a1)}" y1="${y}" y2="${y}"/><line x1="${X(a0)}" x2="${X(a0)}" y1="${y-7}" y2="${y+7}"/><line x1="${X(a1)}" x2="${X(a1)}" y1="${y-7}" y2="${y+7}"/><rect x="${X(q1)}" y="${y-13}" width="${X(q3)-X(q1)}" height="26" fill="var(--h)" fill-opacity=".18"/><line x1="${X(me)}" x2="${X(me)}" y1="${y-13}" y2="${y+13}" stroke-width="4"/></g>`;
    if(out) s+=`<circle cx="${X(v)}" cy="${y}" r="5" fill="none" stroke="#e11d48" stroke-width="2.5"/>`;
    $('svg').innerHTML=s; $('[data-o=v]').textContent=f(v,1); $('[data-s=m]').textContent=f(m); $('[data-s=me]').textContent=f(me); $('[data-s=s]').textContent=f(Math.sqrt(mean(a.map(x=>(x-m)**2)))); $('[data-s=iq]').textContent=f(iq);
    $('[data-s=t]').textContent = out ? 'La note sort des moustaches : elle est atypique. La moyenne et l\'écart-type s\'envolent, la médiane et l\'écart interquartile ne bougent presque pas.' : 'La note reste dans les moustaches : rien d\'atypique.'; };
  $('[data-r=v]').oninput=draw; draw();
};

/* ---------- 2. Nuage déplaçable : droite, r, R² ---------- */
W.nuage = el => {
  const D0=[[121,25],[123,22],[108,19],[118,24],[111,19],[109,18],[114,20],[103,15],[110,20],[115,21]]; let D=D0.map(p=>[...p]);
  const $=shell(el,'Attrape un point et déplace-le','La droite, r et R² se recalculent en direct. Les traits rouges sont les résidus.',
    `<svg viewBox="0 0 460 300" role="img" aria-label="Nuage de points taille et poids avec droite de régression"></svg><div class="wb"><button data-b="0">Données du cours</button><button data-b="1">Un point aberrant</button><button data-b="2">Une parabole</button><button data-b="3">Aucun lien</button></div><div class="wss">${stat('r','r')+stat('r2','R²')+stat('eq','Droite')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const X=x=>44+(x-100)/26*400, Y=y=>266-(y-10)/20*250, iX=p=>100+(p-44)/400*26, iY=p=>10+(266-p)/250*20;
  const svg=$('svg'); let drag=-1;
  const draw=()=>{ const n=D.length, mx=mean(D.map(p=>p[0])), my=mean(D.map(p=>p[1])), vx=mean(D.map(p=>(p[0]-mx)**2)), vy=mean(D.map(p=>(p[1]-my)**2)), c=mean(D.map(p=>(p[0]-mx)*(p[1]-my))), a=c/vx, b=my-a*mx, r=c/Math.sqrt(vx*vy);
    let s='<defs><clipPath id="cn"><rect x="44" y="16" width="400" height="250"/></clipPath></defs>'; for(let t=100;t<=125;t+=5) s+=`<line x1="${X(t)}" x2="${X(t)}" y1="16" y2="266" stroke="currentColor" stroke-opacity=".08"/><text x="${X(t)}" y="281" font-size="11" text-anchor="middle" ${TX}>${t}</text>`;
    for(let t=10;t<=30;t+=5) s+=`<line x1="44" x2="444" y1="${Y(t)}" y2="${Y(t)}" stroke="currentColor" stroke-opacity=".12"/><text x="38" y="${Y(t)+4}" font-size="11" text-anchor="end" ${TX}>${t}</text>`;
    s+=`<text x="244" y="297" font-size="11.5" text-anchor="middle" ${TX}>Taille (cm)</text><g clip-path="url(#cn)">`+D.map(p=>`<line x1="${X(p[0])}" x2="${X(p[0])}" y1="${Y(p[1])}" y2="${Y(a*p[0]+b)}" stroke="#e11d48" stroke-width="1.6"/>`).join('')+`<line x1="${X(100)}" x2="${X(126)}" y1="${Y(100*a+b)}" y2="${Y(126*a+b)}" stroke="var(--h)" stroke-width="2.6"/></g><path d="M${X(mx)-6} ${Y(my)}h12M${X(mx)} ${Y(my)-6}v12" stroke="#d97706" stroke-width="3"/>`;
    s+=D.map((p,i)=>`<g data-i="${i}" class="pt"><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="17" fill="transparent"/><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="var(--h)" stroke="var(--bg)" stroke-width="1.5"/></g>`).join('');
    svg.innerHTML=s; $('[data-s=r]').textContent=f(r); $('[data-s=r2]').textContent=f(100*r*r,0)+' %'; $('[data-s=eq]').textContent=`y = ${f(a)}x ${b<0?'−':'+'} ${f(Math.abs(b))}`;
    const R=Math.abs(r); $('[data-s=t]').textContent=(R>.8?'Lien linéaire fort':R>.5?'Lien linéaire moyen':'Lien linéaire faible ou nul')+(R>.5?(r>0?', dans le même sens.':', en sens inverse.'):'. Attention : cela ne veut pas dire « aucun lien », il peut être courbe.')+' La croix orange est le point moyen : la droite y passe toujours.'; };
  const pos=e=>{ const m=svg.getScreenCTM(); return [(e.clientX-m.e)/m.a,(e.clientY-m.f)/m.d]; };
  svg.addEventListener('pointerdown',e=>{ const g=e.target.closest('.pt'); if(!g) return; drag=+g.dataset.i; try{svg.setPointerCapture(e.pointerId);}catch(_){} e.preventDefault(); });
  svg.addEventListener('pointermove',e=>{ if(drag<0) return; const [px,py]=pos(e); D[drag]=[Math.max(100.5,Math.min(125.5,iX(px))),Math.max(10.5,Math.min(29.5,iY(py)))]; draw(); });
  ['pointerup','pointercancel'].forEach(t=>svg.addEventListener(t,()=>{drag=-1;}));
  el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{ const k=+b.dataset.b;
    if(k===0) D=D0.map(p=>[...p]); if(k===1){ D=D0.map(p=>[...p]); D[1]=[125,11]; }
    if(k===2) D=[-4.5,-3.5,-2.5,-1.5,-.5,.5,1.5,2.5,3.5,4.5].map(u=>[113+u*2.5,13+u*u*.75]);
    if(k===3) D=[[102,24],[104,13],[106,19],[109,27],[111,15],[114,22],[116,12],[119,26],[121,17],[124,20]]; draw(); });
  draw();
};

/* ---------- 3. Variance inter / intra ---------- */
W.inter = el => {
  const z=[-1.6,-1.1,-.7,-.35,0,.3,.7,1.15,1.6], jit=[0,.12,-.1,.08,-.13,.1,-.06,.13,-.02];
  const $=shell(el,'Écarte les groupes, puis étale-les','η² dit quelle part de la variabilité vient des groupes.',
    `<svg viewBox="0 0 460 230" role="img" aria-label="Trois groupes de valeurs avec leurs moyennes"></svg>${range('e','Écart entre les moyennes des groupes',0,20,1,8)}${range('d','Dispersion dans chaque groupe',1,12,.5,6)}<div class="wbar" role="img" aria-label="Partage de la variance"><i data-s="b1"></i><i data-s="b2"></i></div><div class="wss">${stat('in','Variance inter')+stat('ia','Variance intra')+stat('to','Totale')+stat('et','η² (rapport)')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const Y=v=>115-v*3;
  const draw=()=>{ const e=+$('[data-r=e]').value, d=+$('[data-r=d]').value, G=[-1,0,1].map(k=>z.map(u=>k*e+u*d)), all=G.flat(), m=mean(all), inter=mean(G.map(g=>(mean(g)-m)**2)), intra=mean(G.map(g=>{const q=mean(g);return mean(g.map(v=>(v-q)**2));})), tot=inter+intra, eta=inter/tot;
    let s=`<line x1="20" x2="440" y1="${Y(m)}" y2="${Y(m)}" stroke="currentColor" stroke-dasharray="5 4"/><text x="440" y="${Y(m)-5}" font-size="11" text-anchor="end" ${TX}>moy. générale</text>`;
    G.forEach((g,k)=>{ const x=75+k*115, q=mean(g); s+=g.map((v,i)=>`<circle cx="${x+jit[i]*150}" cy="${Y(v)}" r="4.5" fill="${PAL[k]}" fill-opacity=".75"/>`).join('')+`<line x1="${x-42}" x2="${x+42}" y1="${Y(q)}" y2="${Y(q)}" stroke="${PAL[k]}" stroke-width="4"/><text x="${x}" y="225" font-size="11.5" text-anchor="middle" ${TX}>groupe ${k+1}</text>`; });
    $('svg').innerHTML=s; $('[data-o=e]').textContent=f(e,0); $('[data-o=d]').textContent=f(d,1); $('[data-s=b1]').style.width=100*eta+'%'; $('[data-s=b2]').style.width=100*(1-eta)+'%';
    $('[data-s=b1]').textContent=eta>.14?'inter':''; $('[data-s=b2]').textContent=eta<.86?'intra':'';
    $('[data-s=in]').textContent=f(inter,1); $('[data-s=ia]').textContent=f(intra,1); $('[data-s=to]').textContent=f(tot,1); $('[data-s=et]').textContent=f(eta);
    $('[data-s=t]').textContent = e===0 ? 'Moyennes identiques : savoir le groupe n\'apprend rien sur Y, η² = 0.' : `Le groupe explique ${f(100*eta,0)} % de la variabilité de Y.`; };
  el.querySelectorAll('input').forEach(i=>i.oninput=draw); draw();
};

/* ---------- 4. Khi-deux : force du lien et taille de l'échantillon ---------- */
W.chi = el => {
  const L=['Femmes','Hommes'], Cc=['Bio','Info','Maths'], ind=[[.2,.15,.15],[.2,.15,.15]], lie=[[.34,.03,.13],[.06,.27,.17]];
  const $=shell(el,'Règle la force du lien et la taille de l\'échantillon','Exemple inventé : sexe × filière. Le seuil à 2 ddl est 5,99.',
    `${range('k','Force du lien',0,100,5,20)}<label class="wr"><span>Taille de l'échantillon</span><select data-r="n"><option value="100">n = 100</option><option value="400">n = 400</option><option value="2000">n = 2 000</option></select></label><div class="tw"><table class="tb" data-s="tab"></table></div><div class="wss">${stat('c','χ²')+stat('se','Seuil (2 ddl)')+stat('d','Décision')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const draw=()=>{ const k=+$('[data-r=k]').value/100, n=+$('[data-r=n]').value, O=ind.map((r,i)=>r.map((v,j)=>Math.round(n*(v+(lie[i][j]-v)*k)))), rl=O.map(r=>r.reduce((a,b)=>a+b)), cl=Cc.map((_,j)=>O[0][j]+O[1][j]), N=rl[0]+rl[1]; let chi=0; const T=O.map((r,i)=>r.map((v,j)=>{const t=rl[i]*cl[j]/N; chi+=(v-t)**2/t; return t;}));
    $('[data-s=tab]').innerHTML=`<caption>Observé, (attendu sans lien) et profil ligne</caption><thead><tr><th></th>${Cc.map(c=>`<th>${c}</th>`).join('')}<th>Total</th></tr></thead><tbody>${O.map((r,i)=>`<tr><th>${L[i]}</th>${r.map((v,j)=>`<td><b>${v}</b> (${f(T[i][j],0)})<br><small>${f(100*v/rl[i],0)} %</small></td>`).join('')}<td>${rl[i]}</td></tr>`).join('')}<tr><th>Total</th>${cl.map(v=>`<td>${v}<br><small>${f(100*v/N,0)} %</small></td>`).join('')}<td>${N}</td></tr></tbody>`;
    $('[data-o=k]').textContent=f(100*k,0)+' %'; $('[data-s=c]').textContent=f(chi,1); $('[data-s=se]').textContent='5,99'; const dep=chi>5.99; $('[data-s=d]').textContent=dep?'lien':'pas de lien détecté'; $('[data-s=d]').style.color=dep?'#16a34a':'';
    $('[data-s=t]').textContent = k===0?'Les deux profils lignes sont égaux au profil moyen : observé = attendu, χ² = 0.':'Garde la même force de lien et augmente n : les pourcentages ne changent pas, mais le χ² grandit avec n. Un petit écart devient « significatif » sur un gros échantillon.'; };
  el.querySelectorAll('input,select').forEach(i=>i.oninput=draw); draw();
};

/* ---------- 5. ACP : tourner l'axe ---------- */
W.axe = el => {
  const H=[121,123,108,118,111,109,114,103,110,115],K=[25,22,19,24,19,18,20,15,20,21]; const st=a=>{const m=mean(a),s=Math.sqrt(mean(a.map(v=>(v-m)**2)));return a.map(v=>(v-m)/s);}; const P=st(H).map((v,i)=>[v,st(K)[i]]);
  const $=shell(el,'Tourne l\'axe pour garder un maximum d\'information','Les points sont projetés sur l\'axe. Trouve l\'angle où les projections sont le plus étalées.',
    `<svg viewBox="0 0 460 320" role="img" aria-label="Nuage centré réduit projeté sur un axe qui tourne"></svg>${range('a','Angle de l\'axe',0,180,1,100)}<div class="wbar" role="img" aria-label="Part d'inertie gardée"><i data-s="b1"></i><i data-s="b2"></i></div><div class="wss">${stat('i','Inertie gardée')+stat('p','Part du total')+stat('l','Inertie perdue')}</div><div class="wb"><button data-b="1">Aller au 1er axe principal</button><button data-b="2">Aller au 2e axe</button></div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const X=v=>230+v*62, Y=v=>160-v*62;
  const draw=()=>{ const A=+$('[data-r=a]').value, t=A*Math.PI/180, u=[Math.cos(t),Math.sin(t)], c=P.map(p=>p[0]*u[0]+p[1]*u[1]), I=mean(c.map(v=>v*v)), pc=I/2;
    let s=`<line x1="20" x2="440" y1="160" y2="160" stroke="currentColor" stroke-opacity=".25"/><line x1="230" x2="230" y1="10" y2="310" stroke="currentColor" stroke-opacity=".25"/><text x="440" y="154" font-size="11" text-anchor="end" ${TX}>taille (réduite)</text><text x="236" y="20" font-size="11" ${TX}>poids (réduit)</text>`;
    s+=`<line x1="${X(-2.45*u[0])}" y1="${Y(-2.45*u[1])}" x2="${X(2.45*u[0])}" y2="${Y(2.45*u[1])}" stroke="var(--h)" stroke-width="3"/>`;
    s+=P.map((p,i)=>`<line x1="${X(p[0])}" y1="${Y(p[1])}" x2="${X(c[i]*u[0])}" y2="${Y(c[i]*u[1])}" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="3 3"/><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="currentColor" fill-opacity=".45"/><circle cx="${X(c[i]*u[0])}" cy="${Y(c[i]*u[1])}" r="5.5" fill="var(--h)"/>`).join('');
    $('svg').innerHTML=s; $('[data-o=a]').textContent=A+'°'; $('[data-s=b1]').style.width=100*pc+'%'; $('[data-s=b2]').style.width=100*(1-pc)+'%'; $('[data-s=b1]').textContent=pc>.2?'gardé':''; $('[data-s=b2]').textContent=pc<.8?'perdu':'';
    $('[data-s=i]').textContent=f(I); $('[data-s=p]').textContent=f(100*pc,1)+' %'; $('[data-s=l]').textContent=f(2-I);
    $('[data-s=t]').textContent = A===45?'C\'est le maximum : λ₁ = 1 + r = 1,90, soit 95 % de l\'inertie totale (qui vaut p = 2). Cet axe est le 1er axe principal.':A===135?'C\'est le minimum : λ₂ = 1 − r = 0,10. Ce 2e axe est perpendiculaire au premier et ne porte que 5 %.':'Traits rouges courts = peu de perte. Projections étalées = beaucoup d\'inertie gardée. Les deux vont ensemble (Pythagore).'; };
  $('[data-r=a]').oninput=draw; el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{ $('[data-r=a]').value=b.dataset.b==='1'?45:135; draw(); }); draw();
};

/* ---------- 6. k-means pas à pas ---------- */
W.kmeans = el => {
  let sd=11; const rnd=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }; const ga=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(2*Math.PI*rnd());
  const P=[]; [[2.4,2.2],[7.4,2.6],[4.9,6.6]].forEach(c=>{ for(let i=0;i<12;i++) P.push([c[0]+ga()*.75,c[1]+ga()*.6]); });
  let k=3, Ce=[], cl=[], ph=0, it=0, stop=false; const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2; const g=[mean(P.map(p=>p[0])),mean(P.map(p=>p[1]))], tot=mean(P.map(p=>d2(p,g)));
  const $=shell(el,'Déroule l\'algorithme étape par étape','Croix = centres. Relance plusieurs fois : l\'arrivée peut changer selon le départ.',
    `<svg viewBox="0 0 460 300" role="img" aria-label="Points et centres de classes"></svg><div class="wb"><button data-b="n" class="pri">Étape suivante</button><button data-b="f">Aller à la fin</button><button data-b="r">Nouveau départ</button><label>k = <select data-r="k"><option>2</option><option selected>3</option><option>4</option></select></label></div><div class="wss">${stat('it','Itération')+stat('r','R² = inter / total')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const X=v=>20+v*44, Y=v=>290-v*32; let msg='';
  const draw=()=>{ let s=P.map((p,i)=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="5" fill="${cl[i]===undefined?'currentColor':PAL[cl[i]]}" fill-opacity="${cl[i]===undefined?.35:.8}"/>`).join('');
    s+=Ce.map((c,j)=>`<path d="M${X(c[0])-9} ${Y(c[1])-9}l18 18M${X(c[0])+9} ${Y(c[1])-9}l-18 18" stroke="var(--bg)" stroke-width="8"/><path d="M${X(c[0])-9} ${Y(c[1])-9}l18 18M${X(c[0])+9} ${Y(c[1])-9}l-18 18" stroke="${PAL[j]}" stroke-width="4"/>`).join('');
    $('svg').innerHTML=s; $('[data-s=it]').textContent=it; let r='—';
    if(cl.length){ let inter=0; for(let j=0;j<k;j++){ const L=P.filter((_,i)=>cl[i]===j); if(L.length) inter+=L.length*d2([mean(L.map(p=>p[0])),mean(L.map(p=>p[1]))],g); } r=f(inter/P.length/tot); } $('[data-s=r]').textContent=r; $('[data-s=t]').textContent=msg; $('[data-b=n]').disabled=stop; $('[data-b=f]').disabled=stop; };
  const init=()=>{ const id=new Set(); while(id.size<k) id.add(Math.floor(rnd()*P.length)); Ce=[...id].map(i=>[...P[i]]); cl=[]; ph=0; it=0; stop=false; msg=`Étape 1 : ${k} individus tirés au hasard servent de centres.`; };
  const step=()=>{ if(stop) return; if(ph===0){ const nc=P.map(p=>{ let b=0; Ce.forEach((c,j)=>{ if(d2(p,c)<d2(p,Ce[b])) b=j; }); return b; }); const same=cl.length&&nc.every((v,i)=>v===cl[i]); cl=nc; it++; ph=1; if(same){ stop=true; msg='Plus aucun point ne change de classe : c\'est fini, l\'algorithme a convergé.'; } else msg='Étape 2 : chaque point prend la couleur du centre le plus proche.'; }
    else { Ce=Ce.map((c,j)=>{ const L=P.filter((_,i)=>cl[i]===j); return L.length?[mean(L.map(p=>p[0])),mean(L.map(p=>p[1]))]:c; }); ph=0; msg='Étape 3 : chaque centre va au barycentre de sa classe. Puis on recommence.'; } };
  $('[data-b=n]').onclick=()=>{ step(); draw(); }; $('[data-b=f]').onclick=()=>{ let z=0; while(!stop&&z++<200) step(); draw(); }; $('[data-b=r]').onclick=()=>{ init(); draw(); }; $('[data-r=k]').oninput=e=>{ k=+e.target.value; init(); draw(); };
  init(); draw();
};

/* ---------- 7. Couper un dendrogramme ---------- */
W.coupe = el => {
  const V=[1,2,9,12,20], X=[60,140,220,300,380], M=[[0,1,1],[2,3,3],[0,2,7],[0,4,8]];
  const $=shell(el,'Déplace la hauteur de coupe','Points 1, 2, 9, 12, 20 du TP, distance minimum. Chaque branche coupée donne une classe.',
    `<svg viewBox="0 0 460 250" role="img" aria-label="Dendrogramme à cinq individus"></svg>${range('h','Hauteur de coupe',0.5,8.5,.5,5)}<div class="wss">${stat('n','Nombre de classes')+stat('c','Classes')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const Y=h=>205-h*21;
  const draw=()=>{ const h=+$('[data-r=h]').value, lab=[0,1,2,3,4]; M.forEach(([a,b,k])=>{ if(k<h){ const A=lab[a],B=lab[b]; lab.forEach((v,i)=>{ if(v===B) lab[i]=A; }); } }); const cls=[...new Set(lab)], col=i=>PAL.concat(['#7c3aed'])[cls.indexOf(lab[i])];
    let s=''; for(let t=0;t<=8;t+=2) s+=`<text x="26" y="${Y(t)+4}" font-size="11" text-anchor="end" ${TX}>${t}</text><line x1="32" x2="440" y1="${Y(t)}" y2="${Y(t)}" stroke="currentColor" stroke-opacity=".1"/>`;
    const U=(x1,x2,y1,y2,k,i)=>{ const c=k<h?col(i):'currentColor'; s+=`<path d="M${x1} ${Y(y1)}V${Y(k)}H${x2}V${Y(y2)}" fill="none" stroke="${c}" stroke-width="2.6" stroke-opacity="${k<h?1:.45}"/>`; };
    U(X[0],X[1],0,0,1,0); U(X[2],X[3],0,0,3,2); U(100,260,1,3,7,0); U(180,X[4],7,0,8,0);
    s+=V.map((v,i)=>`<circle cx="${X[i]}" cy="${Y(0)}" r="6" fill="${col(i)}"/><text x="${X[i]}" y="${Y(0)+24}" font-size="13" font-weight="700" text-anchor="middle" ${TX}>${v}</text>`).join('')+`<line x1="32" x2="440" y1="${Y(h)}" y2="${Y(h)}" stroke="#e11d48" stroke-width="2" stroke-dasharray="6 4"/>`;
    $('svg').innerHTML=s; $('[data-o=h]').textContent=f(h,1); $('[data-s=n]').textContent=cls.length; $('[data-s=c]').textContent=cls.map(c=>'{'+V.filter((_,i)=>lab[i]===c).join(', ')+'}').join(' ');
    $('[data-s=t]').textContent = cls.length===3?'Entre 3 et 7, les branches sont les plus longues : c\'est là qu\'il faut couper. On garde 3 classes.':cls.length>3?'Coupe trop basse : on garde des classes que la fusion suivante rapproche à faible coût.':'Coupe trop haute : on a déjà fusionné des classes très éloignées.'; };
  $('[data-r=h]').oninput=draw; draw();
};
})();
