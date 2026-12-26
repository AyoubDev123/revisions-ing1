/* mise en forme d'un tableau du simplexe : TT(['x_1',…,'\text{SM}'],[['f',…],…],[ligne,colonne]) */
var TT=(h,rows,box)=>{ const fr=v=>{ v=String(v); const m=v.match(/^(-?)(\d+)\/(\d+)$/); return m?`${m[1]}\\tfrac{${m[2]}}{${m[3]}}`:v; }; const n=h.length-1;
  return `$$\\def\\arraystretch{1.35}\\begin{array}{c|${'c'.repeat(n)}|c} & ${h.join(' & ')}\\\\ \\hline `+rows.map((r,i)=>r[0]+' & '+r.slice(1).map((v,j)=>box&&box[0]===i&&box[1]===j+1?`\\boxed{${fr(v)}}`:fr(v)).join(' & ')+'\\\\ '+(i===0?'\\hline ':'')).join('')+'\\end{array}$$'; };
(function(){
const frac=v=>{ for(let d=1;d<=99;d++){ const n=Math.round(v*d); if(Math.abs(v*d-n)<1e-7) return (n<0?'−':'')+Math.abs(n)+(d>1?'/'+d:''); } return f(v,3); };
const clip=(P,a,b,c)=>{ const o=[]; P.forEach((p,i)=>{ const q=P[(i+1)%P.length], u=a*p[0]+b*p[1]-c, v=a*q[0]+b*q[1]-c; if(u<=1e-12)o.push(p); if(u*v<0){ const t=u/(u-v); o.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])]); } }); return o; };
const poly=(C,M=60)=>C.reduce((P,c)=>clip(P,...c),[[0,0],[M,0],[M,M],[0,M]]);
const axes=(X,Y,mx,my,st=1)=>{ let s=`<line x1="${X(0)}" x2="${X(mx)}" y1="${Y(0)}" y2="${Y(0)}" stroke="currentColor"/><line x1="${X(0)}" x2="${X(0)}" y1="${Y(0)}" y2="${Y(my)}" stroke="currentColor"/>`; for(let i=0;i<=mx+1e-9;i+=st) s+=`<text x="${X(i)}" y="${Y(0)+17}" font-size="12" text-anchor="middle" ${TX}>${i}</text>`; for(let i=st;i<=my+1e-9;i+=st) s+=`<text x="${X(0)-8}" y="${Y(i)+4}" font-size="12" text-anchor="end" ${TX}>${i}</text>`; return s; };
const pg=(P,X,Y)=>P.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' ');
const seg=(a,b,c,mx,my,X,Y,at)=>{ // droite a x + b y = c dans [0,mx]×[0,my]
  const pts=[]; const add=(x,y)=>{ if(x>=-1e-9&&x<=mx+1e-9&&y>=-1e-9&&y<=my+1e-9&&!pts.some(p=>Math.hypot(p[0]-x,p[1]-y)<1e-6)) pts.push([x,y]); };
  if(Math.abs(b)>1e-9){ add(0,c/b); add(mx,(c-a*mx)/b); } if(Math.abs(a)>1e-9){ add(c/a,0); add((c-b*my)/a,my); } return pts.length<2?'':`<line x1="${X(pts[0][0])}" y1="${Y(pts[0][1])}" x2="${X(pts[1][0])}" y2="${Y(pts[1][1])}" ${at}/>`; };
/* ---------- 1. Droite de niveau ---------- */
W.geo = el => {
  const C=[[1,1,4],[-3,1,3],[1,-.5,1]], P=poly(C), X=x=>60+x*105, Y=y=>290-y*68;
  const $=shell(el,'Pousse la droite de niveau','Fais grandir z tant que la droite touche encore le domaine. Puis tourne l\'objectif.',
    `<svg viewBox="0 0 460 320" role="img" aria-label="Domaine admissible et droite de niveau"></svg>${range('z','Valeur z de l\'objectif',0,8,.05,1)}${range('c','Coefficient c₂ dans z = x₁ + c₂ x₂',-1,2,.25,.5)}<div class="wss">${stat('m','Meilleure valeur possible')+stat('v','Atteinte en')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const draw=()=>{ const z=+$('[data-r=z]').value, c=+$('[data-r=c]').value, val=P.map(p=>p[0]+c*p[1]), mx=Math.max(...val), best=P.filter((p,i)=>Math.abs(val[i]-mx)<1e-7); const mn=Math.min(...val);
    let s=axes(X,Y,3.6,4)+`<polygon points="${pg(P,X,Y)}" fill="var(--h)" fill-opacity=".18" stroke="var(--h)" stroke-width="2.4"/>`+seg(1,c,z,3.6,4,X,Y,`stroke="#e11d48" stroke-width="3"`); P.forEach(p=>s+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4.5" fill="var(--h)"/>`); if(Math.abs(z-mx)<.03) best.forEach(p=>s+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="9" fill="none" stroke="#e11d48" stroke-width="3"/>`);
    $('svg').innerHTML=s; $('[data-o=z]').textContent=f(z); $('[data-o=c]').textContent=f(c); $('[data-s=m]').textContent=f(mx); $('[data-s=v]').textContent=best.map(p=>`(${frac(p[0])} ; ${frac(p[1])})`).join(' et ');
    $('[data-s=t]').textContent= z>mx+.03?'La droite ne touche plus le domaine : cette valeur est impossible.':z<mn-1e-9?'Valeur trop petite pour ce domaine.':Math.abs(z-mx)<.03?(best.length>1?'Optimum. La droite est parallèle à un côté : tout le segment est optimal.':'Optimum : la droite ne touche plus le domaine qu\'en un sommet.'):'La droite coupe encore l\'intérieur du domaine : on peut faire mieux.'; };
  el.querySelectorAll('input').forEach(i=>i.oninput=draw); draw();
};
/* ---------- 2. Simplexe manipulable ---------- */
W.simplexe = el => {
  const N=['x₁','x₂','y₁','y₂','y₃'], P=poly([[1,1,4],[-3,1,3],[1,-.5,1]]), X=x=>45+x*85, Y=y=>232-y*52; let A,F,B,path;
  const $=shell(el,'Pivote toi-même','max x₁ + ½x₂. Clique sur une variable entrante : le tableau change et le point se déplace de sommet en sommet.',
    `<svg viewBox="0 0 360 260" role="img" aria-label="Domaine et chemin suivi"></svg><div class="tw" data-s="tb"></div><div class="wb" data-s="bt"></div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const reset=()=>{ A=[[1,1,1,0,0,4],[-3,1,0,1,0,3],[1,-.5,0,0,1,1]]; F=[1,.5,0,0,0,0]; B=[2,3,4]; path=[[0,0]]; };
  const pos=()=>{ const v=[0,0,0,0,0]; B.forEach((b,i)=>v[b]=A[i][5]); return v; };
  const piv=j=>{ let r=-1,m=1e9; A.forEach((R,i)=>{ if(R[j]>1e-9&&R[5]/R[j]<m-1e-9){m=R[5]/R[j];r=i;} }); const p=A[r][j]; A[r]=A[r].map(x=>x/p); A.forEach((R,i)=>{ if(i!==r){ const k=R[j]; A[i]=R.map((x,q)=>x-k*A[r][q]); } }); const k=F[j]; F=F.map((x,q)=>x-k*A[r][q]); const out=N[B[r]]; B[r]=j; path.push(pos().slice(0,2)); draw(`${N[j]} entre, ${out} sort (plus petit ratio : ${frac(m)}). `); };
  const draw=(msg='')=>{ const v=pos(), c=F.slice(0,5).map((x,j)=>x>1e-9?j:-1).filter(j=>j>=0), best=c.length?c.reduce((a,b)=>F[b]>F[a]+1e-9?b:a):-1;
    let s=axes(X,Y,3.6,4)+`<polygon points="${pg(P,X,Y)}" fill="var(--h)" fill-opacity=".18" stroke="var(--h)" stroke-width="2"/><polyline points="${pg(path,X,Y)}" fill="none" stroke="#e11d48" stroke-width="4"/>`; path.forEach((p,i)=>s+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${i===path.length-1?8:4.5}" fill="#e11d48"/>`); $('svg').innerHTML=s;
    $('[data-s=tb]').innerHTML=`<table class="tb"><thead><tr><th>Base</th>${N.map(n=>`<th>${n}</th>`).join('')}<th>SM</th></tr></thead><tbody><tr><th>f</th>${F.map((x,j)=>`<td${j===best?' style="font-weight:800;color:#e11d48"':''}>${frac(x)}</td>`).join('')}</tr>${A.map((R,i)=>`<tr><th>${N[B[i]]}</th>${R.map(x=>`<td>${frac(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    $('[data-s=bt]').innerHTML=c.map(j=>`<button data-j="${j}">Faire entrer ${N[j]}</button>`).join('')+'<button data-j="r">Recommencer</button>'; el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ if(b.dataset.j==='r'){ reset(); draw(); } else piv(+b.dataset.j); });
    $('[data-s=t]').textContent=msg+`Sommet (${frac(v[0])} ; ${frac(v[1])}), objectif ${frac(-F[5])}. `+(c.length?(c.length>1?`La règle du cours fait entrer ${N[best]}, le plus grand coefficient. Essaie aussi l'autre.`:`${N[best]} a encore un coefficient positif : on peut améliorer.`):'Plus aucun coefficient positif sur la ligne f : c\'est l\'optimum.'); };
  reset(); draw();
};
/* ---------- 3. Le prix d'une ressource ---------- */
W.dual = el => {
  const $=shell(el,'Combien vaut une heure de plus ?','L\'exemple du cours : max 30A + 50B, avec 2A + 4B ≤ machine et 3A + 2B ≤ main d\'œuvre.',
    `${range('m','Heures machine',20,180,1,100)}${range('h','Heures de main d\'œuvre',20,180,1,80)}<div class="wss">${stat('p','Production (A ; B)')+stat('z','Profit max')+stat('y','Prix (machine ; main d\'œuvre)')+stat('w','Coût dual')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const draw=()=>{ const m=+$('[data-r=m]').value,h=+$('[data-r=h]').value, P=poly([[2,4,m],[3,2,h]],200), z=P.map(p=>30*p[0]+50*p[1]), i=z.indexOf(Math.max(...z)), D=[[11.25,2.5],[0,25],[15,0]], w=D.map(d=>d[0]*m+d[1]*h), k=w.indexOf(Math.min(...w));
    $('[data-o=m]').textContent=m; $('[data-o=h]').textContent=h; $('[data-s=p]').textContent=`${f(P[i][0],1)} ; ${f(P[i][1],1)}`; $('[data-s=z]').textContent=f(z[i],1)+' €'; $('[data-s=y]').textContent=D[k].map(v=>f(v)).join(' ; ')+' €'; $('[data-s=w]').textContent=f(w[k],1)+' €';
    $('[data-s=t]').textContent= D[k][0]===0?'La machine n\'est pas utilisée à fond : une heure machine de plus ne rapporte rien, son prix est 0.':D[k][1]===0?'La main d\'œuvre n\'est pas utilisée à fond : son prix est 0.':'Les deux ressources sont saturées. Une heure machine de plus rapporte 11,25 €, une heure de main d\'œuvre 2,50 €. Et profit max = coût dual : dualité forte.'; };
  el.querySelectorAll('input').forEach(i=>i.oninput=draw); draw();
};
/* ---------- 4. Coupes de Gomory ---------- */
W.coupes = el => {
  const S=[{C:[],o:[4.5,3.5],z:63,t:'Problème relaxé : optimum (9/2 ; 7/2), valeur 63. Pas entier.'},{C:[[0,1,3]],o:[32/7,3],z:59,t:'Première coupe, x₂ ≤ 3 : on retire le coin non entier, sans perdre un seul point entier. Nouvel optimum (32/7 ; 3), valeur 59.'},{C:[[0,1,3],[1,1,7]],o:[4,3],z:55,t:'Deuxième coupe, x₁ + x₂ ≤ 7 : l\'optimum (4 ; 3) est entier, valeur 55. Terminé.'}]; let k=0;
  const X=x=>40+x*68, Y=y=>262-y*56, B=[[-1,3,6],[7,1,35]], P0=poly(B);
  const $=shell(el,'Deux coupes, et c\'est entier','max 7x₁ + 9x₂. Les points noirs sont les solutions entières.',`<svg viewBox="0 0 440 290" role="img" aria-label="Domaine, points entiers et coupes"></svg><div class="wb"><button data-b="0">Relaxé</button><button data-b="1">+ coupe 1</button><button data-b="2">+ coupe 2</button></div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const draw=()=>{ const s0=S[k], P=poly([...B,...s0.C]); let s=axes(X,Y,5.6,4)+`<polygon points="${pg(P0,X,Y)}" fill="none" stroke="currentColor" stroke-dasharray="4 4" stroke-opacity=".6"/><polygon points="${pg(P,X,Y)}" fill="var(--h)" fill-opacity=".2" stroke="var(--h)" stroke-width="2.2"/>`; s0.C.forEach(c=>s+=seg(...c,5.6,4,X,Y,'stroke="#d97706" stroke-width="2.6"')); for(let i=0;i<=5;i++)for(let j=0;j<=4;j++) if(B.every(c=>c[0]*i+c[1]*j<=c[2]+1e-9)) s+=`<circle cx="${X(i)}" cy="${Y(j)}" r="4" fill="currentColor"/>`; s+=`<circle cx="${X(s0.o[0])}" cy="${Y(s0.o[1])}" r="8" fill="none" stroke="#e11d48" stroke-width="3.5"/>`; $('svg').innerHTML=s; $('[data-s=t]').textContent=s0.t; el.querySelectorAll('[data-b]').forEach((b,i)=>b.style.borderColor=i===k?'var(--h)':''); };
  el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{k=+b.dataset.b;draw();}); draw();
};
/* ---------- 5. Forme quadratique ---------- */
W.quad = el => {
  const $=shell(el,'Change la matrice, regarde le paysage','f(x, y) = ½(a x² + 2b xy + c y²). Couleur claire : bas. Couleur foncée : haut.',
    `<svg viewBox="0 0 300 300" style="max-width:340px" role="img" aria-label="Carte des valeurs de f autour du point critique"></svg>${range('a','a',-3,3,.5,2)}${range('b','b',-3,3,.5,1)}${range('c','c',-3,3,.5,3)}<div class="wss">${stat('l','Valeurs propres')+stat('d','det A = ac − b²')+stat('n','Le point (0, 0) est')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const draw=()=>{ const [a,b,c]=['a','b','c'].map(k=>{ const v=+$(`[data-r=${k}]`).value; $(`[data-o=${k}]`).textContent=f(v,1); return v; }), n=30, h=300/n; let s=''; const g=(x,y)=>.5*(a*x*x+2*b*x*y+c*y*y); let mn=0,mx=0; const V=[]; for(let i=0;i<n;i++)for(let j=0;j<n;j++){ const v=g((i+.5)/n*4-2,2-(j+.5)/n*4); V.push([i,j,v]); mn=Math.min(mn,v); mx=Math.max(mx,v); } const L=8; V.forEach(([i,j,v])=>{ const t=mx>mn?(v-mn)/(mx-mn):0, q=Math.min(L-1,Math.floor(t*L))/(L-1); s+=`<rect x="${i*h}" y="${j*h}" width="${h+.5}" height="${h+.5}" fill="var(--h)" fill-opacity="${(.05+.9*q).toFixed(2)}"/>`; });
    s+='<circle cx="150" cy="150" r="7" fill="#fff" stroke="#e11d48" stroke-width="3.5"/>'; $('svg').innerHTML=s; const tr=a+c,d=a*c-b*b,r=Math.sqrt((a-c)**2/4+b*b),l1=tr/2-r,l2=tr/2+r; $('[data-s=l]').textContent=f(l1)+' ; '+f(l2); $('[data-s=d]').textContent=f(d);
    const T=l1>1e-9?['un minimum','A est définie positive : une cuvette. f est strictement convexe, le minimum est unique.']:l2<-1e-9?['un maximum','A est définie négative : une bosse. f est strictement concave.']:l1<-1e-9&&l2>1e-9?['un point selle','Une valeur propre positive, une négative : ça monte dans une direction et ça descend dans l\'autre.']:l1>=-1e-9&&l2>1e-9?['un minimum, pas unique','A est semi-définie positive : une vallée plate. f est convexe, pas strictement.']:l1<-1e-9?['un maximum, pas unique','A est semi-définie négative : une crête plate.']:['(f est nulle)','A = 0.']; $('[data-s=n]').textContent=T[0]; $('[data-s=t]').textContent=T[1]; };
  el.querySelectorAll('input').forEach(i=>i.oninput=draw); draw();
};
/* ---------- 6. Corde et tangente ---------- */
W.corde = el => {
  const F=[{n:'eˣ',g:x=>Math.exp(x),d:x=>Math.exp(x),v:'convexe'},{n:'x²',g:x=>x*x,d:x=>2*x,v:'convexe'},{n:'sin(x) + 0,2x + 2',g:x=>Math.sin(x)+.2*x+2,d:x=>Math.cos(x)+.2,v:'ni convexe ni concave'}]; let k=0;
  const $=shell(el,'Corde au-dessus, tangente en dessous','Déplace x et y. Une fonction est convexe si, pour TOUS les choix, la corde reste au-dessus et la tangente en dessous.',
    `<div class="wb">${F.map((e,i)=>`<button data-b="${i}">${e.n}</button>`).join('')}</div><svg viewBox="0 0 440 280" role="img" aria-label="Courbe, corde et tangente"></svg>${range('x','x (point de tangence)',-2,2,.1,-1)}${range('y','y',-2,2,.1,1.5)}<p class="wt" data-s="t" aria-live="polite"></p>`);
  const X=x=>30+(x+2.2)*88, Y=y=>235-y*30;
  const draw=()=>{ const e=F[k],x=+$('[data-r=x]').value,y=+$('[data-r=y]').value; let d='',ok1=true,ok2=true; for(let i=0;i<=80;i++){ const t=-2.2+4.4*i/80; d+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(e.g(t)).toFixed(1); if(e.g(t)<e.g(x)+e.d(x)*(t-x)-1e-6) ok2=false; const al=i/80, u=al*x+(1-al)*y; if(e.g(u)>al*e.g(x)+(1-al)*e.g(y)+1e-6) ok1=false; } const T=t=>e.g(x)+e.d(x)*(t-x);
    $('svg').innerHTML=`<defs><clipPath id="cc"><rect x="20" y="0" width="410" height="262"/></clipPath></defs><line x1="20" x2="430" y1="${Y(0)}" y2="${Y(0)}" stroke="currentColor"/>`+[-2,-1,0,1,2].map(t=>`<text x="${X(t)}" y="${Y(0)+17}" font-size="12" text-anchor="middle" ${TX}>${t}</text>`).join('')+`<g clip-path="url(#cc)"><path d="${d}" fill="none" stroke="var(--h)" stroke-width="3"/><line x1="${X(-2.2)}" x2="${X(2.2)}" y1="${Y(T(-2.2))}" y2="${Y(T(2.2))}" stroke="#d97706" stroke-width="2.4"/><line x1="${X(x)}" y1="${Y(e.g(x))}" x2="${X(y)}" y2="${Y(e.g(y))}" stroke="#e11d48" stroke-width="2.6"/></g>`+[x,y].map(t=>`<circle cx="${X(t)}" cy="${Y(e.g(t))}" r="5.5" fill="#e11d48"/>`).join('');
    $('[data-o=x]').textContent=f(x,1); $('[data-o=y]').textContent=f(y,1); $('[data-s=t]').textContent=`Corde (rouge) au-dessus : ${ok1?'oui':'NON'}. Tangente (orange) en dessous : ${ok2?'oui':'NON'}. Cette fonction est ${e.v}.`; el.querySelectorAll('[data-b]').forEach((b,i)=>b.style.borderColor=i===k?'var(--h)':''); };
  el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{k=+b.dataset.b;draw();}); el.querySelectorAll('input').forEach(i=>i.oninput=draw); draw();
};
/* ---------- 7. Lagrange ---------- */
W.lagrange = el => {
  const $=shell(el,'Quand les deux gradients s\'alignent','min x² + y² sur la droite x + 2y = 5. Déplace le point le long de la contrainte.',
    `<svg viewBox="0 0 440 300" role="img" aria-label="Cercles de niveau, contrainte et gradients"></svg>${range('t','Position sur la droite',-2,2,.05,-1.2)}<div class="wss">${stat('p','Point')+stat('v','f = x² + y²')+stat('a','Angle entre ∇f et ∇h')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const X=x=>120+x*52, Y=y=>250-y*52;
  const arr=(x,y,u,v,c)=>{ const n=Math.hypot(u,v),q=52/n,a=X(x)+u*q,b=Y(y)-v*q,A=Math.atan2(b-Y(y),a-X(x)); return `<line x1="${X(x)}" y1="${Y(y)}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="3.2"/><path d="M${a} ${b}L${a-11*Math.cos(A-.42)} ${b-11*Math.sin(A-.42)}L${a-11*Math.cos(A+.42)} ${b-11*Math.sin(A+.42)}Z" fill="${c}"/>`; };
  const draw=()=>{ const t=+$('[data-r=t]').value,x=1+2*t,y=2-t,v=x*x+y*y,cs=(x+2*y)/Math.sqrt(5*v),an=Math.acos(Math.min(1,cs))*180/Math.PI; $('[data-o=t]').textContent=f(t);
    $('svg').innerHTML=axes(X,Y,5,4)+`<circle cx="${X(0)}" cy="${Y(0)}" r="${Math.sqrt(v)*52}" fill="var(--h)" fill-opacity=".1" stroke="var(--h)" stroke-width="2"/>`+[1,2,3].map(r=>`<circle cx="${X(0)}" cy="${Y(0)}" r="${r*52}" fill="none" stroke="var(--h)" stroke-opacity=".3"/>`).join('')+`<line x1="${X(-2)}" y1="${Y(3.5)}" x2="${X(5.6)}" y2="${Y(-.3)}" stroke="currentColor" stroke-width="2.4"/>`+arr(x,y,1,2,'#d97706')+arr(x,y,x,y,'#e11d48')+`<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="#e11d48"/>`;
    $('[data-s=p]').textContent=`(${f(x)} ; ${f(y)})`; $('[data-s=v]').textContent=f(v); $('[data-s=a]').textContent=f(an,0)+'°'; $('[data-s=t]').textContent= an<2?'Alignés : ∇f = 2∇h, donc λ = −2. Le cercle de niveau est tangent à la droite, on ne peut plus descendre : (1 ; 2) est le minimum, f = 5.':'Rouge ∇f, orange ∇h : pas alignés. En glissant le long de la droite, on peut encore faire baisser f.'; };
  $('[data-r=t]').oninput=draw; draw();
};
/* ---------- 8. KKT : contrainte active ou non ---------- */
W.kkt = el => {
  const $=shell(el,'La contrainte sert-elle à quelque chose ?','On cherche le point de la zone colorée (x ≤ 1) le plus proche de la cible. Déplace la cible.',
    `<svg viewBox="0 0 440 190" role="img" aria-label="Cible, contrainte et solution"></svg>${range('a','Abscisse a de la cible',-2,4,.1,2.5)}<div class="wss">${stat('x','Solution x̂')+stat('g','g(x̂) = x̂ − 1')+stat('l','Multiplicateur λ')+stat('p','λ·g(x̂)')}</div><p class="wt" data-s="t" aria-live="polite"></p>`);
  const X=x=>150+x*60;
  const draw=()=>{ const a=+$('[data-r=a]').value,x=Math.min(1,a),l=Math.max(0,2*(a-1)); $('[data-o=a]').textContent=f(a,1); $('svg').innerHTML=`<rect x="10" y="10" width="${X(1)-10}" height="150" fill="var(--h)" fill-opacity=".16"/><line x1="${X(1)}" x2="${X(1)}" y1="10" y2="160" stroke="var(--h)" stroke-width="3"/><line x1="10" x2="430" y1="85" y2="85" stroke="currentColor" stroke-opacity=".5"/>`+[-2,-1,0,1,2,3,4].map(t=>`<text x="${X(t)}" y="180" font-size="12" text-anchor="middle" ${TX}>${t}</text>`).join('')+`<circle cx="${X(a)}" cy="85" r="${Math.abs(a-x)*60}" fill="none" stroke="#e11d48" stroke-dasharray="4 4"/><circle cx="${X(a)}" cy="85" r="6" fill="none" stroke="#e11d48" stroke-width="3"/><circle cx="${X(x)}" cy="85" r="8" fill="#e11d48"/>`;
    $('[data-s=x]').textContent=f(x,1); $('[data-s=g]').textContent=f(x-1,1); $('[data-s=l]').textContent=f(l,1); $('[data-s=p]').textContent='0'; $('[data-s=t]').textContent=a>1?'Contrainte saturée : le mur nous arrête, il pousse avec une force λ > 0. Plus la cible est loin, plus λ est grand.':a===1?'Cas limite : on touche le mur sans pousser, λ = 0.':'Contrainte inactive : la cible est déjà dans la zone, le mur ne sert à rien, λ = 0.'; };
  $('[data-r=a]').oninput=draw; draw();
};
})();
