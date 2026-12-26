(function(){
/* ---------- Tribu engendrée : atomes ---------- */
W.tribu = el => {
  const S=[new Set([1,2]),new Set([2,3])], O=[1,2,3,4,5];
  const $=shell(el,'Choisis A et B, regarde la tribu engendrée','Ω = {1, 2, 3, 4, 5}. Clique sur les éléments pour les mettre dans A ou dans B.',
    ['A','B'].map((n,k)=>`<div class="wchips"><span style="align-self:center;font-weight:700">${n} =</span>${O.map(x=>`<button data-k="${k}" data-x="${x}">${x}</button>`).join('')}</div>`).join('')+`<div class="wss">${stat('a','Atomes (briques)')+stat('n','Nombre d\'ensembles dans σ({A, B})')}</div><div class="wset" data-s="l"></div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const fm=s=>s.length?(s.length===5?'Ω':'{'+s.join(',')+'}'):'∅';
  const draw=()=>{ el.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',S[+b.dataset.k].has(+b.dataset.x)));
    const m={}; O.forEach(x=>{ const c=(S[0].has(x)?'A':'-')+(S[1].has(x)?'B':'-'); (m[c]=m[c]||[]).push(x); }); const at=Object.values(m), N=2**at.length, L=[];
    for(let i=0;i<N;i++) L.push(at.filter((_,j)=>i>>j&1).flat().sort()); L.sort((a,b)=>a.length-b.length);
    $('[data-s=a]').textContent=at.map(fm).join(' '); $('[data-s=n]').textContent=`2^${at.length} = ${N}`; $('[data-s=l]').innerHTML=L.map(s=>`<span>${fm(s)}</span>`).join('');
    $('[data-s=t]').textContent=`A et B découpent Ω en ${at.length} brique${at.length>1?'s':''} : dans une brique, les éléments sont indiscernables. La tribu contient toutes les unions de briques, donc 2 puissance ${at.length}.`; };
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{ const s=S[+b.dataset.k],x=+b.dataset.x; s.has(x)?s.delete(x):s.add(x); draw(); }); draw();
};
/* ---------- Trois mesures d'un intervalle ---------- */
W.mesures = el => {
  const $=shell(el,'Le même ensemble, quatre mesures','Déplace les bornes de A = [a, b]. Chaque mesure pose une question différente.',
    `<svg viewBox="0 0 460 80" role="img" aria-label="Intervalle A sur la droite réelle"></svg>${range('a','a',-2,8,.25,1)}${range('b','b',-2,8,.25,4.5)}<div class="wss">${stat('l','λ(A) : longueur')+stat('c','μc(A) : nombre d\'entiers de ℕ')+stat('d','δ₂(A) : 2 est-il dedans ?')+stat('p','Σ 2^−(n+1) δₙ : probabilité')}</div>`);
  const X=v=>30+(v+2)*40;
  const draw=()=>{ let a=+$('[data-r=a]').value,b=+$('[data-r=b]').value; if(b<a){ b=a; $('[data-r=b]').value=a; } let s=`<line x1="20" x2="445" y1="42" y2="42" stroke="currentColor"/>`; let c=0,p=0;
    for(let k=-2;k<=8;k++){ const i=k>=a&&k<=b&&k>=0; if(i){c++;p+=2**-(k+1);} s+=`<circle cx="${X(k)}" cy="42" r="${k>=0?5:2.5}" fill="${i?'#e11d48':'currentColor'}"/><text x="${X(k)}" y="66" font-size="12" text-anchor="middle" ${TX}>${k}</text>`; }
    s=`<rect x="${X(a)}" y="26" width="${Math.max(3,X(b)-X(a))}" height="32" rx="4" fill="var(--h)" fill-opacity=".25" stroke="var(--h)" stroke-width="2"/>`+s; $('svg').innerHTML=s;
    $('[data-o=a]').textContent=f(a); $('[data-o=b]').textContent=f(b); $('[data-s=l]').textContent=f(b-a); $('[data-s=c]').textContent=c; $('[data-s=d]').textContent=(a<=2&&b>=2)?'1 (oui)':'0 (non)'; $('[data-s=p]').textContent=f(p,4); };
  el.querySelectorAll('input').forEach(i=>i.oninput=draw); draw();
};
/* ---------- Approximation par fonctions étagées ---------- */
W.etagee = el => {
  const g=x=>x*x, I=9; // sur [0,3]
  const $=shell(el,'Approche f par en dessous','f(x) = x² sur [0, 3], intégrale exacte 9. On découpe l\'axe des hauteurs, pas celui des x.',
    `<svg viewBox="0 0 460 290" role="img" aria-label="Fonction x carré et fonction étagée en dessous"></svg>${range('n','Finesse n : marches de hauteur 1/2ⁿ × 4',0,6,1,1)}<div class="wss">${stat('k','Marches utilisées')+stat('i','∫φₙ dλ')+stat('e','Ce qui manque')}</div><p class="wt" data-s="t"></p>`);
  const X=x=>40+x*133, Y=y=>265-y*27;
  const draw=()=>{ const n=+$('[data-r=n]').value, h=4/2**n; let s='',S=0,K=0; for(let y=0;y<9;y+=h){ const x0=Math.sqrt(y), x1=Math.min(3,Math.sqrt(y+h)); S+=y*(x1-x0); K++; if(y>0) s+=`<rect x="${X(x0)}" y="${Y(y)}" width="${X(x1)-X(x0)}" height="${Y(0)-Y(y)}" fill="var(--h)" fill-opacity=".28" stroke="var(--h)" stroke-width="${n>3?.4:1.2}"/>`; else s+=`<line x1="${X(0)}" x2="${X(x1)}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--h)" stroke-width="3"/>`; }
    let d=''; for(let i=0;i<=90;i++) d+=(i?'L':'M')+X(i/30).toFixed(1)+' '+Y(g(i/30)).toFixed(1); s+=`<path d="${d}" fill="none" stroke="#e11d48" stroke-width="2.6"/><line x1="40" x2="445" y1="${Y(0)}" y2="${Y(0)}" stroke="currentColor"/>`; [0,1,2,3].forEach(t=>s+=`<text x="${X(t)}" y="282" font-size="12" text-anchor="middle" ${TX}>${t}</text>`); [3,6,9].forEach(t=>s+=`<text x="33" y="${Y(t)+4}" font-size="12" text-anchor="end" ${TX}>${t}</text>`);
    $('svg').innerHTML=s; $('[data-o=n]').textContent=n; $('[data-s=k]').textContent=K; $('[data-s=i]').textContent=f(S,3); $('[data-s=e]').textContent=f(I-S,3);
    $('[data-s=t]').textContent='Quand n augmente, φₙ monte vers f sans jamais la dépasser, et ∫φₙ monte vers 9. C\'est la définition de l\'intégrale : le sup des ∫φ.'; };
  $('[data-r=n]').oninput=draw; draw();
};
/* ---------- La masse qui s'échappe ---------- */
W.limites = el => {
  const E=[
    {n:'fₙ = n·𝟏]0, 1/n]', xr:[0,2], yr:[0,10], f:(x,n)=>x>0&&x<=1/n?n:0, I:n=>1, L:'0', IL:'0', t:'La masse 1 se concentre en 0 et disparaît à la limite. Pas croissante, pas dominée : aucun des deux théorèmes ne s\'applique. Fatou donne 0 ≤ 1.'},
    {n:'fₙ = 𝟏[n, +∞[', xr:[0,12], yr:[0,1.4], f:(x,n)=>x>=n?1:0, I:n=>Infinity, L:'0', IL:'0', t:'Suite décroissante avec ∫f₀ = +∞ : la masse part à l\'infini. La convergence monotone est pour les suites croissantes.'},
    {n:'fₙ = 𝟏[0, n]', xr:[0,12], yr:[0,1.4], f:(x,n)=>x<=n?1:0, I:n=>n, L:'𝟏[0, +∞[', IL:'+∞', t:'Positive et croissante : convergence monotone. lim ∫fₙ = ∫lim fₙ = +∞, l\'égalité est vraie même avec l\'infini.'},
    {n:'fₙ = xⁿ sur [0, 1]', xr:[0,1.05], yr:[0,1.2], f:(x,n)=>x<=1?x**n:0, I:n=>1/(n+1), L:'0 p.p.', IL:'0', t:'|fₙ| ≤ 1, intégrable sur [0, 1] : convergence dominée. ∫fₙ = 1/(n+1) → 0. La limite vaut 1 au seul point x = 1, négligeable.'}];
  let k=0; const $=shell(el,'Peut-on échanger lim et ∫ ?','Choisis une suite, puis fais grandir n.',
    `<div class="wb">${E.map((e,i)=>`<button data-b="${i}">${e.n}</button>`).join('')}</div><svg viewBox="0 0 460 210" role="img" aria-label="Graphe de la fonction f indice n"></svg>${range('n','n',1,10,1,3)}<div class="wss">${stat('a','∫fₙ dλ')+stat('l','Limite simple')+stat('i','∫ lim fₙ')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const draw=()=>{ const e=E[k], n=+$('[data-r=n]').value, X=x=>30+(x-e.xr[0])/(e.xr[1]-e.xr[0])*415, Y=y=>185-(y-e.yr[0])/(e.yr[1]-e.yr[0])*170; let d='',a=`M${X(e.xr[0])} ${Y(0)}`; const N=830; for(let i=0;i<=N;i++){ const x=e.xr[0]+(e.xr[1]-e.xr[0])*i/N; const p=X(x).toFixed(1)+' '+Y(e.f(x,n)).toFixed(1); d+=(i?'L':'M')+p; a+='L'+p; } a+=`L${X(e.xr[1])} ${Y(0)}Z`;
    let s=`<path d="${a}" fill="var(--h)" fill-opacity=".25"/><path d="${d}" fill="none" stroke="var(--h)" stroke-width="2.4"/><line x1="30" x2="445" y1="${Y(0)}" y2="${Y(0)}" stroke="currentColor"/>`; const st=e.xr[1]>5?2:.5; for(let t=e.xr[0];t<=e.xr[1]+1e-9;t+=st) s+=`<text x="${X(t)}" y="202" font-size="11.5" text-anchor="middle" ${TX}>${f(t,st<1?1:0)}</text>`;
    $('svg').innerHTML=s; $('[data-o=n]').textContent=n; const v=e.I(n); $('[data-s=a]').textContent=v===Infinity?'+∞':f(v,v%1?3:0); $('[data-s=l]').textContent=e.L; $('[data-s=i]').textContent=e.IL; $('[data-s=t]').textContent=e.t; el.querySelectorAll('[data-b]').forEach((b,i)=>b.style.borderColor=i===k?'var(--h)':''); };
  el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{ k=+b.dataset.b; draw(); }); $('[data-r=n]').oninput=draw; draw();
};
})();
