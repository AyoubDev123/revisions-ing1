/* =========================================================
   CHAPITRE 2 — INTÉGRALE DE LEBESGUE 
   ========================================================= */

Object.assign(C, {
  i_etagee:{k:'Définition 1.1 & Proposition 1.2', t:R`Fonction étagée`, b:[
    R`$f$ est $\cA$-étagée si $f=\sum_{i=1}^n\alpha_i\ind_{A_i}$, où les $A_i\in\cA$ forment une partition de $\Omega$ et $\alpha_i\in\R$ (pas forcément distincts).`,
    R`$f$ est étagée $\iff$ $f$ est mesurable et $f(\Omega)$ est fini. Écriture canonique (unique) : $f=\sum_i\alpha_i\ind_{\{f=\alpha_i\}}$ avec $f(\Omega)=\{\alpha_1,\dots,\alpha_n\}$.`]},
  i_intEtagee:{k:'Définition 1.4, Corollaire 1.5 & Propriétés 1.6', t:R`Intégrale d'une fonction étagée positive`, b:[
    R`$$\int f\,d\mu=\sum_{i=1}^n\alpha_i\,\mu(A_i)\qquad(\text{convention }0\times(+\infty)=0)$$ La valeur ne dépend pas de l'écriture choisie. En particulier $\int\ind_A\,d\mu=\mu(A)$.`,
    R`Homogénéité $\int c\varphi=c\int\varphi$, additivité $\int(\varphi+\psi)=\int\varphi+\int\psi$, croissance $\varphi\le\psi\Rightarrow\int\varphi\le\int\psi$.`]},
  i_intPos:{k:'Définition 2.1, Prop. 2.2, Théorèmes 2.4 & 2.5', t:R`Intégrale d'une fonction mesurable positive`, b:[
    R`Pour $f\in\cM^+(\Omega,\cA)$ : $$\int f\,d\mu=\sup\Big\{\int\varphi\,d\mu\ :\ \varphi\text{ étagée positive},\ \varphi\le f\Big\}\in[0,+\infty]$$`,
    R`Il existe une suite croissante $(\varphi_n)$ d'étagées positives avec $\varphi_n\uparrow f$, et pour toute telle suite $\int f\,d\mu=\lim_n\uparrow\int\varphi_n\,d\mu$. Croissance : $f\le g\Rightarrow\int f\le\int g$.`]},
  i_lin:{k:'Proposition 2.11', t:R`Linéarité pour les fonctions positives`, b:[
    R`$f,g\in\cM^+$ et $\alpha,\beta\in[0,+\infty]$ : $\int(\alpha f+\beta g)\,d\mu=\alpha\int f\,d\mu+\beta\int g\,d\mu$.`]},
  i_pp:{k:'Propositions 2.3, 2.12 & 3.8', t:R`Intégrale et presque partout`, b:[
    R`$f\in\cM^+$ : $\int f\,d\mu<+\infty\Rightarrow f<+\infty$ $\mu$-p.p. ; $\int f\,d\mu=0\Rightarrow f=0$ $\mu$-p.p.`,
    R`$f=g$ $\mu$-p.p. $\Rightarrow\int f\,d\mu=\int g\,d\mu$ (et $f$ intégrable $\iff g$ intégrable). Si $|f|\le g$ $\mu$-p.p. avec $g$ intégrable, alors $f$ est intégrable.`]},
  i_dirac:{k:'Propositions 2.6 & 3.4', t:R`Intégrale par rapport à $\delta_a$`, b:[
    R`$f$ mesurable positive : $\int f\,d\delta_a=f(a)$. $f$ mesurable : $f$ est $\delta_a$-intégrable $\iff|f(a)|<\infty$, et alors $\int f\,d\delta_a=f(a)$.`]},
  i_comptage:{k:'Propositions 2.7 & 3.5', t:R`Comptage et mesure discrète`, b:[
    R`Sur $(\N,\cP(\N),\mu_c)$ avec $f\ge0$ : $\int f\,d\mu_c=\sum_{n\in\N}f(n)$.`,
    R`$\mu_d=\sum_{x\in E}p_x\delta_x$ : $f$ est $\mu_d$-intégrable $\iff\sum_xp_x|f(x)|<\infty$, et alors $\int f\,d\mu_d=\sum_{x\in E}p_xf(x)$.`]},
  i_somme:{k:'Propositions 2.8 & 2.9', t:R`Intégrale par rapport à une somme de mesures`, b:[
    R`$f$ mesurable positive : $\int f\,d(\mu_1+\mu_2)=\int f\,d\mu_1+\int f\,d\mu_2$ et $\int f\,d\Big(\sum_n\mu_n\Big)=\sum_n\int f\,d\mu_n$.`]},
  i_tcm:{k:'Théorème 2.10 & Corollaire 2.13', t:R`Convergence monotone`, b:[
    R`Si $(f_n)$ est une suite **croissante** d'éléments de $\cM^+(\Omega,\cA)$ avec $f_n\uparrow f$, alors $\int f_n\,d\mu\uparrow\int f\,d\mu$ (valeur commune éventuellement $+\infty$).`,
    R`Pour les séries : si les $f_n$ sont mesurables positives, $\displaystyle\int\sum_{n=0}^\infty f_n\,d\mu=\sum_{n=0}^\infty\int f_n\,d\mu$.`]},
  i_surA:{k:'Définition 2.14, Prop. 2.15 & Prop. 3.15', t:R`Intégrale sur un ensemble mesurable`, b:[
    R`$\int_Af\,d\mu=\int f\,\ind_A\,d\mu$. Si $A\cap B=\emptyset$ : $\int_{A\cup B}=\int_A+\int_B$. Si $\mu(A)=0$ : $\int_Af\,d\mu=0$.`]},
  i_densite:{k:'Proposition-définition 2.16 & Proposition 2.17', t:R`Mesure de densité $f$`, b:[
    R`$f\in\cM^+$ : $\nu(A)=\int_Af\,d\mu$ définit une mesure, notée $\nu=f\cdot\mu$. Pour tout $g\in\cM^+$ : $\int g\,d\nu=\int gf\,d\mu$.`]},
  i_integrable:{k:'Définitions 2.19, 3.1, 3.3 & Lemme 3.2', t:R`Fonction intégrable`, b:[
    R`$f\in\cM^+$ est intégrable si $\int f\,d\mu<+\infty$ ; son intégrale existe toujours, éventuellement infinie.`,
    R`$f^+=\max(f,0)$, $f^-=\max(-f,0)$, $f=f^+-f^-$, $|f|=f^++f^-$. Une fonction mesurable $f$ est intégrable si $|f|$ l'est, et alors $\int f\,d\mu=\int f^+d\mu-\int f^-d\mu$.`]},
  i_propInt:{k:'Propositions 3.6 & 3.7', t:R`Propriétés de l'intégrale`, b:[
    R`Linéarité : $\int(\alpha f+\beta g)=\alpha\int f+\beta\int g$. Croissance : $f\le g\Rightarrow\int f\le\int g$. Une fonction intégrable est finie $\mu$-p.p. et $\left|\int f\,d\mu\right|\le\int|f|\,d\mu$.`]},
  i_transfert:{k:'Théorème 3.12 (de transfert)', t:R`Théorème de transfert`, b:[
    R`$f:(\Omega,\cA,\mu)\to(\Omega',\cA')$ mesurable, $\mu_f$ sa mesure image, $\varphi:\Omega'\to\R$ mesurable. 1) $\varphi$ est $\mu_f$-intégrable $\iff\varphi\circ f$ est $\mu$-intégrable. 2) Dans ce cas, ou si $\varphi\ge0$ : $$\int_\Omega\varphi(f)\,d\mu=\int_{\Omega'}\varphi\,d\mu_f$$`]},
  i_fatou:{k:'Lemme 3.16', t:R`Lemme de Fatou`, b:[
    R`Pour $(f_n)$ mesurables positives : $$\int\big(\liminf_nf_n\big)\,d\mu\le\liminf_n\int f_n\,d\mu$$`]},
  i_tcd:{k:'Théorème 3.17', t:R`Convergence dominée (Lebesgue)`, b:[
    R`Si 1) $f_n\to f$ $\mu$-p.p. et 2) il existe $g\ge0$ intégrable telle que $|f_n|\le g$ $\mu$-p.p. pour tout $n$, alors les $f_n$ et $f$ sont intégrables, $$\lim_n\int f_n\,d\mu=\int f\,d\mu\qquad\text{et}\qquad\lim_n\int|f_n-f|\,d\mu=0$$`]},
  i_riemann:{k:'Théorèmes 4.2, 4.5, 4.7 & Corollaires 4.3, 4.6', t:R`Lebesgue et Riemann`, b:[
    R`Riemann-intégrable sur $[a,b]$ $\Rightarrow$ Lebesgue-intégrable, et $\int_{[a,b]}f\,d\lambda=\int_a^bf(x)\,dx$ (en particulier si $f$ est continue sur $[a,b]$).`,
    R`$I$ non compact : si $f\ge0$, $\int_If\,d\lambda=\int_If(x)\,dx\in[0,+\infty]$ ; si $f$ change de signe et que l'intégrale généralisée est **absolument** convergente, $f$ est Lebesgue-intégrable et les deux intégrales coïncident. Semi-convergente $\Rightarrow$ pas Lebesgue-intégrable (ex. $\frac{\sin x}x$ sur $]0,+\infty[$).`]}
});

Object.assign(CL, {
  etagee:{nom:R`Fonction étagée et son intégrale`, f:['i_etagee','i_intEtagee'],
    intu:R`Une fonction « en escalier » généralisée : un nombre fini de valeurs. Son intégrale = somme de (valeur × taille de la zone où elle la prend). C'est exactement $E(X)=\sum x\,P(X=x)$ pour une variable discrète, ou un **groupby** sur les valeurs suivi d'une somme pondérée.`,
    clair:R`Riemann découpe l'axe des $x$ ; Lebesgue regroupe les points par **valeur** de $f$. La seule chose qui change d'une mesure à l'autre, c'est la façon de mesurer la taille des zones.`,
    ex:R`$f=3\,\ind_{[0,2]}+5\,\ind_{]2,3]}$ : $\int f\,d\lambda=3\times2+5\times1=11$, et $\int f\,d\delta_0=3\times1+5\times0=3=f(0)$.`},
  intPos:{nom:R`Intégrale d'une fonction positive`, f:['i_intPos','i_lin'],
    intu:R`On approche $f$ **par en dessous** avec des escaliers de plus en plus fins, comme un histogramme qui s'affine, et on garde la meilleure aire obtenue.`,
    clair:R`Pour $f\ge0$ mesurable, $\int f\,d\mu$ existe **toujours**, dans $[0,+\infty]$. On ne calcule jamais le sup à la main : on prend $\varphi_n\uparrow f$ et on passe à la limite.`},
  escalier3:{nom:R`La méthode « indicatrice → étagée → positive »`, f:['i_intPos','i_tcm'],
    intu:R`Pour prouver une formule sur $\int f\,d\mu$ pour toute $f\ge0$, on la vérifie sur les briques les plus simples, puis on monte d'un étage à chaque fois.`,
    clair:R`(a) $f=\ind_A$ : la formule devient une formule sur $\mu(A)$. (b) $f$ étagée : linéarité (somme **finie**). (c) $f\ge0$ quelconque : on prend $\varphi_n\uparrow f$ étagées (Th. 2.4), on applique (b) à $\varphi_n$ et on passe à la limite par convergence monotone.`},
  pp:{nom:R`Presque partout et intégrale`, f:['i_pp'],
    intu:R`L'intégrale ne voit pas la poussière : modifier $f$ sur un ensemble de mesure nulle ne change rien.`,
    clair:R`$f=g$ p.p. $\Rightarrow$ mêmes intégrales. $f\ge0$ et $\int f=0$ $\Rightarrow f=0$ p.p. $\int f<\infty\Rightarrow f<\infty$ p.p. Pour $\lambda$ : $\Z$, $\mathbb Q$ et tout ensemble dénombrable sont de mesure nulle.`,
    ex:R`$\int x^2\ind_\Z(x)\,d\lambda=0$ ; $\int\ind_{(\R\setminus\mathbb Q)\cap[0,1]}\,d\lambda=1$.`,
    piege:R`Les ensembles nuls dépendent de la mesure : avec $\delta_0$, le point $\{0\}$ pèse 1.`},
  usuelles:{nom:R`Intégrer contre $\delta_a$, le comptage, une mesure discrète`, f:['i_dirac','i_comptage','i_somme'],
    intu:R`$\delta_a$ : on **lit** la valeur en $a$. Comptage : on fait la **somme** de la série. Mesure discrète $\sum w(x)\delta_x$ : somme **pondérée**, comme une espérance discrète.`,
    clair:R`$\int f\,d\delta_a=f(a)$ ; $\int f\,d\mu_c=\sum_nf(n)$ ; $\int f\,d\big(\sum p_x\delta_x\big)=\sum p_xf(x)$. Somme de mesures : $\int f\,d(\mu_1+\mu_2)=\int f\,d\mu_1+\int f\,d\mu_2$.`},
  integrable:{nom:R`Fonction intégrable (signe quelconque)`, f:['i_integrable','i_propInt'],
    intu:R`On sépare le positif et le négatif, et on exige que les deux aient une aire finie. Pas de compensation « $\infty-\infty$ ».`,
    clair:R`$f$ intégrable $\iff\int|f|\,d\mu<+\infty$. Alors $\int f=\int f^+-\int f^-$. Domination : $|f|\le g$ p.p. avec $g$ intégrable $\Rightarrow f$ intégrable. Sur une mesure finie, une fonction bornée est intégrable.`,
    piege:R`Pour $f\ge0$ : « $\int f$ existe » (toujours vrai) n'est pas « $f$ est intégrable » ($\int f<\infty$).`},
  riemann:{nom:R`Lebesgue = Riemann : calculer en pratique`, f:['i_riemann'],
    intu:R`Dès que $f$ est continue sur un segment, l'intégrale de Lebesgue, c'est l'intégrale du lycée : on calcule avec des primitives.`,
    clair:R`Sur $[a,b]$ : Riemann-intégrable $\Rightarrow$ Lebesgue-intégrable, même valeur. Sur un intervalle non borné : si $f\ge0$, $\int f\,d\lambda$ = l'intégrale généralisée (même si elle vaut $+\infty$) ; si $f$ change de signe, il faut la convergence **absolue**.`,
    piege:R`$\frac{\sin x}x$ sur $]0,+\infty[$ : intégrale généralisée convergente ($\frac\pi2$), mais **pas** Lebesgue-intégrable.`},
  tcm:{nom:R`Convergence monotone (Beppo-Levi)`, f:['i_tcm'],
    intu:R`Si on empile du positif de plus en plus haut, l'aire de la limite est la limite des aires. Aucune condition de domination.`,
    clair:R`Hypothèses : $f_n$ mesurables, **positives**, **croissantes** en $n$. Conclusion : $\int\lim f_n=\lim\int f_n$ (éventuellement $+\infty$). Version séries : $\int\sum f_n=\sum\int f_n$ pour des $f_n\ge0$.`,
    piege:R`Faux pour une suite décroissante : $\ind_{[n,+\infty[}\downarrow0$ alors que $\int\ind_{[n,+\infty[}\,d\lambda=+\infty$ pour tout $n$.`},
  fatou:{nom:R`Lemme de Fatou`, f:['i_fatou'],
    intu:R`Quand on passe à la limite, de la masse peut **s'échapper** (partir à l'infini ou se concentrer en un point), mais il ne peut pas en apparaître.`,
    clair:R`Pour $f_n\ge0$ : $\int\liminf f_n\le\liminf\int f_n$. Ça sert à montrer qu'une limite est intégrable, et c'est la source des contre-exemples.`,
    ex:R`$f_n=n\,\ind_{]0,\frac1n]}$ : $\int f_n=1$ pour tout $n$, mais $f_n\to0$ et $\int0=0<1$.`},
  tcd:{nom:R`Convergence dominée (Lebesgue)`, f:['i_tcd'],
    intu:R`Si toutes les $f_n$ restent sous un même « toit » $g$ d'aire finie, la masse ne peut pas s'échapper : on a le droit d'échanger $\lim$ et $\int$.`,
    clair:R`Recette en 4 étapes : 1) limite simple $f(x)$, à $x$ fixé ; 2) une fonction $g$ **indépendante de $n$** avec $|f_n|\le g$ ; 3) $\int g<\infty$ ; 4) $\lim\int f_n=\int f$.`,
    piege:R`$g$ ne doit pas dépendre de $n$. Pour $f_n=n\,\ind_{]0,\frac1n]}$, le plus petit toit commun est $\sup_nf_n\approx\frac1x$, qui n'est pas intégrable : la TCD ne s'applique pas.`},
  densite:{nom:R`Mesure à densité`, f:['i_densite','i_surA'],
    intu:R`C'est une loi à densité en proba : $P(X\in A)=\int_Af(x)\,dx$ et $E[g(X)]=\int g(x)f(x)\,dx$.`,
    clair:R`$\nu=f\cdot\mu$ : $\nu(A)=\int_Af\,d\mu$ et $\int g\,d\nu=\int gf\,d\mu$. $\nu$ est une probabilité $\iff\int f\,d\mu=1$ ($f$ est alors une densité de probabilité).`},
  transfert:{nom:R`Mesure image et théorème de transfert`, f:['i_transfert','m_image'],
    intu:R`$E[g(X)]=\int g(X)\,dP=\int g\,dP_X$ : on calcule sur $\R$ avec la loi de $X$ au lieu de calculer sur $\Omega$.`,
    clair:R`$\int g\circ T\,d\mu=\int g\,d\mu_T$, et $g$ est $\mu_T$-intégrable $\iff g\circ T$ est $\mu$-intégrable. Preuve : la méthode en 3 étapes, avec $\ind_{T^{-1}(B)}=\ind_B\circ T$.`}
});

var G2 = [
  {n:5, short:'Partie A', title:'Fonctions positives', hero:'#c2410c'},
  {n:6, short:'Partie B', title:'Intégrabilité et calculs', hero:'#0e7490'},
  {n:7, short:'Partie C', title:'Théorèmes de convergence', hero:'#6d28d9'},
  {n:8, short:'Partie D', title:'Densité, image, séries de mesures', hero:'#1d4ed8'},
  {n:9, short:'Partie E', title:'Exemples du cours', hero:'#be123c'}
];

/* ---------- Graphiques ---------- */
var plTCM10 = {title:'fₙ pour n = 1, 3, 10 (pointillés) et leur limite (trait plein)', xr:[-0.15,1.85], yr:[0,1.15],
  pieces:[...[1,3,10].map(n=>[0,Math.PI/2,x=>1-Math.exp(-n*Math.cos(x)),0.55]),[-0.15,0,()=>0],[0,Math.PI/2,()=>1],[Math.PI/2+0.02,1.85,()=>0]],
  xt:[[Math.PI/2,'π/2'],[1,'1']], yt:[[1,'1']], dots:[[Math.PI/2,0,1]]};
var plTCD14 = {title:'fₙ(x) = xⁿ/(1+xⁿ⁺²) pour n = 1, 3, 10 (pointillés) et la limite', xr:[0,4], yr:[0,1.08],
  pieces:[...[1,3,10].map(n=>[0,4,x=>Math.pow(x,n)/(1+Math.pow(x,n+2)),0.55]),[0,1,()=>0],[1.0001,4,x=>1/(x*x)]],
  xt:[[1,'1'],[2,'2'],[3,'3']], yt:[[0.5,'1/2'],[1,'1']], dots:[[1,0.5,1]]};
var plFatou = {title:'fₙ vaut n sur ]0, 1/n] (n = 1, 2, 4) : aire toujours égale à 1, limite nulle', xr:[-0.15,1.2], yr:[0,4.4],
  rects:[[0,1,1],[0,0.5,2],[0,0.25,4]], pieces:[[-0.15,1.2,()=>0]],
  xt:[[0.25,'1/4'],[0.5,'1/2'],[1,'1']], yt:[[1,'1'],[2,'2'],[4,'4']]};

var EX2 = [
{ id:'i-ex1', g:5, num:1, icon:'target', title:'Intégrale finie, intégrale nulle', tags:['f < ∞ p.p.','f = 0 p.p.','Minorer par une étagée'],
  idee:R`Deux réflexes : minorer $f$ par une fonction étagée bien choisie ($c\,\ind_E$) et utiliser la croissance de l'intégrale. C'est l'inégalité de Markov version mesure.`,
  intro:[R`Soit $(\Omega,\cA,\mu)$ un espace mesuré et $f\in\cM^+(\Omega,\cA)$.`],
  qs:[{n:'1)', t:R`$\mu(f^{-1}(\{+\infty\}))=0\Longrightarrow\int f\,d\mu<+\infty$ ? Si oui, donner une preuve. Sinon, un contre-exemple.`},{n:'2)', t:R`Montrer que $\int f\,d\mu<+\infty\Longrightarrow f<+\infty$ $\mu$-p.p.`},{n:'3)', t:R`Montrer que $\int f\,d\mu=0\Longrightarrow f=0$ $\mu$-p.p.`}],
  cours:['intPos','pp'],
  methode:[
    K('Contre-exemple', R`Une fonction finie partout mais d'intégrale infinie : pense à $\lambda$ et à une constante.`),
    K('Minorer par une étagée', R`$f\ge n\,\ind_{\{f=+\infty\}}$ et $f\ge\frac1n\ind_{\{f\ge1/n\}}$.`),
    K('Croissance de l\'intégrale, puis n → ∞', R`$\int f\ge c\,\mu(E)$.`, R`Écrire $\{f>0\}=\bigcup_n\{f\ge\frac1n\}$ (union **dénombrable**) pour conclure.`)
  ],
  corrige:[
    {q:'1)', s:[1], b:[R`**Non.** Sur $(\R,\cB(\R),\lambda)$, $f=1$ ne vaut jamais $+\infty$, mais $\int f\,d\lambda=\lambda(\R)=+\infty$.`]},
    {q:'2)', s:[2,3], b:[R`$N=\{f=+\infty\}=f^{-1}(\{+\infty\})\in\cA$. Pour tout $n$, $f\ge n\,\ind_N$, donc $\int f\,d\mu\ge n\,\mu(N)$. Si $\mu(N)>0$, le membre de droite tend vers $+\infty$ : contradiction avec $\int f<\infty$. Donc $\mu(N)=0$ : **$f<+\infty$ $\mu$-p.p.**`]},
    {q:'3)', s:[2,3], b:[R`Pour $n\ge1$, $f\ge\frac1n\ind_{\{f\ge1/n\}}$, donc $0=\int f\ge\frac1n\mu(f\ge\frac1n)$ : $\mu(f\ge\frac1n)=0$.`, R`Or $\{f>0\}=\bigcup_{n\ge1}\{f\ge\frac1n\}$ : par Boole, $\mu(f>0)\le\sum0=0$. **$f=0$ $\mu$-p.p.**`]}
  ],
  concl:R`$\int f<\infty\Rightarrow f<\infty$ p.p. ; $\int f=0\Rightarrow f=0$ p.p. ; la réciproque du 1) est fausse.`
},
{ id:'i-ex2', g:5, num:2, icon:'target', title:'Intégrer contre une mesure de Dirac', tags:['Méthode en 3 étapes','∫f dδₐ = f(a)'],
  idee:R`L'exercice type « indicatrice → étagée → positive ». Le résultat : intégrer contre $\delta_a$, c'est évaluer en $a$.`,
  intro:[R`Soit $(\Omega,\cA,\delta_a)$ un espace mesuré et $f\in\cM^+(\Omega,\cA)$. Construire $\int f\,d\delta_a$ :`],
  qs:[{n:'a)', t:R`$f$ est une indicatrice mesurable, $f=\ind_A$.`},{n:'b)', t:R`$f$ est étagée positive, $f=\sum_{i=1}^ka_i\ind_{A_i}$.`},{n:'c)', t:R`$f\in\cM^+(\Omega,\cA)$ quelconque.`}],
  cours:['escalier3','usuelles'],
  methode:[K('Indicatrice', R`Corollaire 1.5 : $\int\ind_A\,d\mu=\mu(A)$.`), K('Étagée', R`Définition 1.4, puis $\delta_a(A_i)=\ind_{A_i}(a)$.`), K('Positive quelconque', R`$\varphi_n\uparrow f$ (Th. 2.4) et Th. 2.5.`)],
  corrige:[
    {q:'a)', s:[1], b:[R`$\int\ind_A\,d\delta_a=\delta_a(A)=\ind_A(a)$.`]},
    {q:'b)', s:[2], b:[R`$\int f\,d\delta_a=\sum a_i\,\delta_a(A_i)=\sum a_i\ind_{A_i}(a)=f(a)$.`]},
    {q:'c)', s:[3], b:[R`Soit $(\varphi_n)$ étagées positives avec $\varphi_n\uparrow f$ (Th. 2.4). Par b), $\int\varphi_n\,d\delta_a=\varphi_n(a)$. Par le Th. 2.5 : $$\int f\,d\delta_a=\lim_n\int\varphi_n\,d\delta_a=\lim_n\varphi_n(a)=f(a)$$ (convergence simple au point $a$).`]}
  ],
  concl:R`$\int f\,d\delta_a=f(a)$.`
},
{ id:'i-ex3', g:5, num:3, icon:'sigma', title:'Intégrer contre la mesure de comptage', tags:['Méthode en 3 étapes','∫f dμc = Σ f(n)'],
  idee:R`Même méthode en 3 étapes ; à la fin, l'intégrale par rapport au comptage est la somme de la série.`,
  intro:[R`On considère $(\N,\cP(\N),\mu_c)$, où $\mu_c=\sum_{n\in\N}\delta_n$. Soit $f:\N\to\R$ une fonction positive.`],
  qs:[{n:'1)', t:R`Vérifier que $f$ est $(\cP(\N),\cB(\R))$-mesurable.`},{n:'2)', t:R`Construire $\int f\,d\mu_c$ : a) $f=\ind_A$ ; b) $f$ étagée positive ; c) $f$ positive quelconque.`}],
  cours:['escalier3','usuelles'],
  methode:[
    K('Mesurabilité gratuite', R`La tribu de départ est $\cP(\N)$ : tout ensemble est mesurable.`),
    K('Indicatrice', R`$\mathrm{card}(A)=\sum_n\ind_A(n)$.`),
    K('Étagée', R`Intervertir somme finie et série.`),
    K('Positive quelconque', R`$\varphi_k\uparrow f$, et $\lim_k\sum_n\varphi_k(n)=\sum_nf(n)$.`, R`Justifier l'échange $\lim_k$ / $\sum_n$ : sommes partielles et croissance (ou directement la convergence monotone pour les séries, exercice 4).`)
  ],
  corrige:[
    {q:'1)', s:[1], b:[R`Pour tout borélien $B$, $f^{-1}(B)\subset\N$, donc $f^{-1}(B)\in\cP(\N)$ : $f$ est mesurable.`]},
    {q:'2) a)', s:[2], b:[R`$\int\ind_A\,d\mu_c=\mu_c(A)=\mathrm{card}(A)=\sum_{n\in\N}\ind_A(n)$ (vaut $+\infty$ si $A$ est infini).`]},
    {q:'2) b)', s:[3], b:[R`$\int f\,d\mu_c=\sum_ia_i\,\mathrm{card}(A_i)=\sum_ia_i\sum_n\ind_{A_i}(n)=\sum_n\sum_ia_i\ind_{A_i}(n)=\sum_nf(n)$.`]},
    {q:'2) c)', s:[4], b:[R`Soit $\varphi_k\uparrow f$. Par b) et le Th. 2.5 : $\int f\,d\mu_c=\lim_k\sum_n\varphi_k(n)$.`, R`D'une part $\varphi_k\le f$ donne $\sum_n\varphi_k(n)\le\sum_nf(n)$. D'autre part, pour $N$ fixé, $\sum_{n\le N}\varphi_k(n)\to\sum_{n\le N}f(n)$ (somme finie), donc $\lim_k\sum_n\varphi_k(n)\ge\sum_{n\le N}f(n)$ pour tout $N$, puis $\ge\sum_nf(n)$. **D'où $\int f\,d\mu_c=\sum_nf(n)$.**`]}
  ],
  concl:R`Une série à termes positifs est une intégrale par rapport à la mesure de comptage.`
},
{ id:'i-ex4', g:5, num:4, icon:'layers', title:'Comptage, convergence monotone et séries doubles', tags:['TCM pour les séries','Intervertir deux séries','Série télescopique'],
  idee:R`On écrit $f$ comme une série d'indicatrices et on applique la convergence monotone pour les séries. Bonus : on peut toujours intervertir deux séries **à termes positifs**.`,
  intro:[R`On considère $(\N,\cP(\N),\mu_c)$ et $f:\N\to\R$ une fonction positive.`],
  qs:[{n:'a)', t:R`Vérifier que $f$ est $(\cP(\N),\cB(\R))$-mesurable.`},{n:'b)', t:R`En remarquant que $f=\sum_{n=0}^\infty f(n)\ind_{\{n\}}$ et en utilisant la convergence monotone pour les séries, montrer que $\int f\,d\mu_c=\sum_{n=0}^\infty f(n)$.`},{n:'c)', t:R`Soit $(u_{(p,n)})$ une suite double de réels positifs. Montrer que $\sum_n\sum_pu_{(p,n)}=\sum_p\sum_nu_{(p,n)}$. (On peut considérer $f_p(n)=u_{(p,n)}$.)`},{n:'d)', t:R`Calculer $\displaystyle\sum_{p=2}^\infty\sum_{n=2}^\infty\frac1{n^p}$.`}],
  cours:['tcm','usuelles'],
  methode:[
    K('Série d\'indicatrices', R`$f=\sum_nf(n)\ind_{\{n\}}$.`),
    K('Corollaire 2.13', R`$\int\sum=\sum\int$ pour des fonctions positives.`),
    K('Séries doubles', R`Applique la convergence monotone aux $f_p$, puis b) des deux côtés.`),
    K('Le calcul', R`Intervertir pour faire apparaître une série géométrique en $p$, puis une série télescopique en $n$.`, R`L'interversion n'est garantie que pour des termes **positifs**.`)
  ],
  corrige:[
    {q:'a)', s:[], b:[R`Comme à l'exercice 3 : la tribu de départ est $\cP(\N)$.`]},
    {q:'b)', s:[1,2], b:[R`$f=\sum_nf(n)\ind_{\{n\}}$ est une série de fonctions mesurables positives. Par le Corollaire 2.13 : $$\int f\,d\mu_c=\sum_nf(n)\int\ind_{\{n\}}\,d\mu_c=\sum_nf(n)\,\mu_c(\{n\})=\sum_nf(n)$$`]},
    {q:'c)', s:[3], b:[R`Les $f_p$ sont positives. Corollaire 2.13 : $\int\big(\sum_pf_p\big)\,d\mu_c=\sum_p\int f_p\,d\mu_c$. Par b), le membre de gauche vaut $\sum_n\big(\sum_pu_{(p,n)}\big)$ et celui de droite $\sum_p\big(\sum_nu_{(p,n)}\big)$.`]},
    {q:'d)', s:[4], b:[R`Termes positifs : on intervertit. Pour $n\ge2$ : $\sum_{p\ge2}\left(\frac1n\right)^p=\frac{1/n^2}{1-1/n}=\frac1{n(n-1)}$. Donc $$\sum_{n\ge2}\frac1{n(n-1)}=\sum_{n\ge2}\left(\frac1{n-1}-\frac1n\right)=\boxed{1}$$`]}
  ],
  concl:R`$\int f\,d\mu_c=\sum f(n)$ ; deux séries positives s'intervertissent toujours ; la somme demandée vaut 1.`
},
{ id:'i-ex5', g:5, num:5, icon:'dice', title:'Intégrer contre une mesure discrète', tags:['Mesure Σ w(x)δₓ','Espérance discrète'],
  idee:R`La même méthode en 3 étapes donne $\int f\,d\mu=\sum w(x)f(x)$ : c'est la formule $E[g(X)]=\sum g(x)P(X=x)$.`,
  intro:[R`Soit $(X,\cP(X))$ un espace mesurable et $w:X\to[0,\infty]$. On définit $\mu(E)=\sum_{x\in E}w(x)$ pour $E\subset X$. Soit $f:X\to[0,\infty]$. Montrer que $\int f\,d\mu=\sum_{x\in X}w(x)f(x)$.`], qs:[],
  cours:['escalier3','usuelles'],
  methode:[K('Indicatrice', R`$\mu(E)=\sum_xw(x)\ind_E(x)$.`), K('Étagée', R`Linéarité.`), K('Positive', R`$\varphi_n\uparrow f$ et passage à la limite.`, R`$X$ peut être non dénombrable : $\sum_{x\in X}$ désigne le sup des sommes finies ; tout reste valable parce que les termes sont positifs.`)],
  corrige:[
    {q:'Indicatrice', s:[1], b:[R`$\int\ind_E\,d\mu=\mu(E)=\sum_{x\in E}w(x)=\sum_xw(x)\ind_E(x)$.`]},
    {q:'Étagée', s:[2], b:[R`$\int\sum_ia_i\ind_{E_i}\,d\mu=\sum_ia_i\sum_xw(x)\ind_{E_i}(x)=\sum_xw(x)f(x)$.`]},
    {q:'Positive', s:[3], b:[R`$\varphi_n\uparrow f$ : $\int f\,d\mu=\lim_n\sum_xw(x)\varphi_n(x)$. Comme à l'exercice 3 (croissance et sommes finies), cette limite vaut $\sum_xw(x)f(x)$.`]}
  ],
  concl:R`$\int f\,d\big(\sum w(x)\delta_x\big)=\sum w(x)f(x)$ : intégrer contre une loi discrète.`
},
{ id:'i-ex6', g:5, num:6, icon:'trend', title:'Suite décroissante : il faut ∫f₀ < ∞', tags:['Convergence monotone renversée','Contre-exemple'],
  idee:R`On retourne la suite : $f_0-f_n$ est positive et **croissante**, donc la convergence monotone s'applique. La soustraction exige des intégrales finies, d'où l'hypothèse.`,
  intro:[R`Soit $(\Omega,\cA,\mu)$ un espace mesuré et $(f_n)$ une suite décroissante de fonctions mesurables positives, $f_n:\Omega\to[0,+\infty[$, telles que $\int f_0\,d\mu<+\infty$.`],
  qs:[{n:'1)', t:R`Montrer que $(f_n)$ converge vers une fonction $f$, que $f$ est intégrable et que $\lim_n\int f_n\,d\mu=\int f\,d\mu$.`},{n:'2)', t:R`Montrer par un exemple que l'hypothèse $\int f_0\,d\mu<+\infty$ est nécessaire.`}],
  cours:['tcm','integrable'],
  methode:[
    K('Limite', R`Suite décroissante minorée par 0 : elle converge.`),
    K('Retourner la suite', R`$g_n=f_0-f_n\ge0$ est croissante : convergence monotone.`),
    K('Soustraire', R`Toutes les intégrales sont finies car $0\le f_n\le f_0$.`),
    K('Contre-exemple', R`$f_n=\ind_{[n,+\infty[}$ avec $\lambda$.`)
  ],
  corrige:[
    {q:'1)', s:[1,2,3], b:[R`Pour tout $x$, $(f_n(x))$ décroît et reste $\ge0$ : elle converge vers $f(x)\ge0$, et $f$ est mesurable (Th. 4.12). $0\le f\le f_0$ donne $\int f\le\int f_0<\infty$ : $f$ est intégrable.`, R`$g_n=f_0-f_n\ge0$ (les $f_n$ sont finies) croît vers $f_0-f$. Convergence monotone : $\int(f_0-f_n)\to\int(f_0-f)$. Toutes les intégrales étant finies, par linéarité $\int f_0-\int f_n\to\int f_0-\int f$, donc $\int f_n\to\int f$.`]},
    {q:'2)', s:[4], b:[R`Sur $(\R,\cB(\R),\lambda)$, $f_n=\ind_{[n,+\infty[}$ : la suite décroît et $f_n\to0$ simplement (pour $x$ fixé, $f_n(x)=0$ dès que $n>x$). Mais $\int f_n\,d\lambda=\lambda([n,+\infty[)=+\infty$ pour tout $n$, alors que $\int0=0$. Ici $\int f_0=+\infty$.`]}
  ],
  concl:R`Pour une suite décroissante, lim et ∫ s'échangent si $\int f_0<\infty$ ; sans cette hypothèse, c'est faux.`
},
{ id:'i-ex7', g:6, num:7, icon:'scale', title:'Intégrale nulle, finitude, et ∫_A f = 0 pour tout A', tags:['Signe quelconque','f⁺ et f⁻','Contre-exemple'],
  idee:R`Avec un signe quelconque, $\int f=0$ ne dit rien (le positif compense le négatif). Mais si $\int_Af=0$ pour **tout** $A$, on peut isoler la partie positive puis la partie négative.`,
  intro:[R`Soit $(\Omega,\cA,\mu)$ un espace mesuré et $f:(\Omega,\cA)\to(\R,\cB(\R))$ mesurable.`],
  qs:[{n:'1)', t:R`Si $f$ est $\mu$-intégrable et $\int f\,d\mu=0$, a-t-on $f=0$ $\mu$-p.p. ?`},{n:'2)', t:R`Montrer que si $f$ est $\mu$-intégrable, alors $f$ est finie $\mu$-p.p.`},{n:'3)', t:R`Montrer que si $f$ est $\mu$-intégrable et que $\int_Af\,d\mu=0$ pour tout $A\in\cA$, alors $f=0$ $\mu$-p.p.`}],
  cours:['integrable','pp'],
  methode:[K('Penser compensation', R`Un morceau positif et un morceau négatif de même aire.`), K('Passer à |f|', R`Puis exercice 1.`), K('Bien choisir A', R`$A=\{f>0\}$, puis $A=\{f<0\}$.`)],
  corrige:[
    {q:'1)', s:[1], b:[R`**Non.** Sur $(\R,\cB(\R),\lambda)$, $f=\ind_{[0,1]}-\ind_{]1,2]}$ : $\int|f|=2<\infty$ et $\int f=1-1=0$, mais $f\neq0$ sur $[0,2]$, de mesure 2.`]},
    {q:'2)', s:[2], b:[R`$\int|f|<\infty$ et $|f|\ge0$ : par l'exercice 1, $|f|<\infty$ p.p., c'est-à-dire **$f$ finie $\mu$-p.p.**`]},
    {q:'3)', s:[3], b:[R`$A_+=\{f>0\}\in\cA$ : $0=\int_{A_+}f\,d\mu=\int f\,\ind_{A_+}\,d\mu=\int f^+\,d\mu$, donc $f^+=0$ p.p. (exercice 1). De même avec $A_-=\{f<0\}$ : $0=\int_{A_-}f\,d\mu=-\int f^-\,d\mu$, donc $f^-=0$ p.p. Ainsi **$f=f^+-f^-=0$ $\mu$-p.p.**`]}
  ],
  concl:R`$\int f=0$ ne suffit pas ; $\int_Af=0$ pour tout $A$ suffit, en prenant $A=\{f>0\}$ puis $\{f<0\}$.`
},
{ id:'i-ex8', g:6, num:8, icon:'scale', title:'f/(1 + |f|) est intégrable sur une mesure finie', tags:['Domination','Mesure finie'],
  idee:R`La fonction est bornée par 1, et sur une mesure finie, toute fonction bornée est intégrable.`,
  intro:[R`Soit $\mu$ une mesure finie sur $(\Omega,\cA)$ et $f:(\Omega,\cA)\to(\R,\cB(\R))$ mesurable. Montrer que $\frac{f}{1+|f|}$ est $\mu$-intégrable.`], qs:[],
  cours:['integrable'],
  methode:[K('Mesurabilité', R`Quotient de mesurables, dénominateur $\ge1$.`), K('Majorer', R`$\left|\frac f{1+|f|}\right|\le1$.`, R`Sans $\mu$ finie, c'est faux : avec $\lambda$ et $f=1$, on obtient la constante $\frac12$, non intégrable sur $\R$.`)],
  corrige:[{q:'Preuve', s:[1,2], b:[R`$g=\frac f{1+|f|}$ est mesurable (quotient de mesurables, le dénominateur ne s'annule pas). $|g|\le1$, donc $\int|g|\,d\mu\le\int1\,d\mu=\mu(\Omega)<\infty$ : **$g$ est $\mu$-intégrable** (Prop. 3.8).`]}],
  concl:R`Bornée + mesure finie $\Rightarrow$ intégrable.`
},
{ id:'i-ex9', g:6, num:9, icon:'sigma', title:'Neuf intégrales sur ℝ', tags:['Presque partout','Lebesgue = Riemann','Intégrable ou pas'],
  idee:R`On nettoie d'abord $f$ presque partout ($\mathbb Q$ et $\Z$ sont de mesure nulle), puis on calcule avec une primitive si c'est une fonction continue sur un segment.`,
  intro:[R`Pour chacune des fonctions $f:\R\to\R$ suivantes, étudier l'intégrabilité de $f$ par rapport à $\lambda$ et calculer $\int f\,d\lambda$ en cas d'existence.`],
  qs:[{n:'', t:R`1) $\ind_{\mathbb Q\cap[0,1]}$ ; 2) $\ind_{(\R\setminus\mathbb Q)\cap[0,1]}$ ; 3) $2xe^{x^2}\ind_{(\R\setminus\mathbb Q)\cap[0,1]}$ ; 4) $\frac{x}{\sqrt{x^2+1}}\ind_{[0,1]}$ ; 5) $x\,\ind_{]-\frac12,1[}$ ; 6) $x^2\ind_{\R\setminus\Z}$ ; 7) $x\,\ind_{\R\setminus\Z}$ ; 8) $x^2\ind_\Z$ ; 9) $\ln(|x|)\ind_\Z$, définie $\lambda$-p.p.`}],
  cours:['pp','riemann','integrable'],
  methode:[
    K('Nettoyer presque partout', R`$\mathbb Q$ et $\Z$ sont de mesure nulle : on peut les ajouter ou les retirer.`),
    K('Fonction continue sur un segment', R`$\int f\,d\lambda=\int_a^bf(x)\,dx$ (Cor. 4.3), on calcule avec une primitive.`),
    K('Sur ℝ tout entier', R`Tester $\int|f|$ : si $+\infty$, pas intégrable.`, R`Pour 7), l'intégrale n'existe même pas : $f$ change de signe et $\int|f|=+\infty$.`)
  ],
  corrige:[
    {q:'1) et 2)', s:[1], b:[R`1) $\lambda(\mathbb Q\cap[0,1])=0$ : intégrable, $\int=0$. 2) $=\ind_{[0,1]}$ p.p. : $\int=1$.`]},
    {q:'3) à 5)', s:[1,2], b:[R`3) $=2xe^{x^2}\ind_{[0,1]}$ p.p., continue sur $[0,1]$ : $\int=\big[e^{x^2}\big]_0^1=\boxed{e-1}$.`, R`4) $\int_0^1\frac{x}{\sqrt{x^2+1}}\,dx=\big[\sqrt{x^2+1}\big]_0^1=\boxed{\sqrt2-1}$.`, R`5) $\int_{-1/2}^1x\,dx=\left[\frac{x^2}2\right]_{-1/2}^1=\frac12-\frac18=\boxed{\frac38}$.`]},
    {q:'6) et 7)', s:[1,3], b:[R`6) $=x^2$ p.p., positive, $\int_\R x^2\,dx=+\infty$ : l'intégrale existe et vaut $+\infty$, mais **$f$ n'est pas intégrable**.`, R`7) $|f|=|x|$ p.p. et $\int_\R|x|\,dx=+\infty$ : **pas intégrable**, et $\int f$ n'est pas définie.`]},
    {q:'8) et 9)', s:[1], b:[R`8) $=0$ p.p. car $\lambda(\Z)=0$ : intégrable, $\int=0$. 9) Nulle hors de $\Z$ (et le point 0, où $\ln$ n'est pas défini, est négligeable) : $=0$ p.p., intégrable, $\int=0$.`]}
  ],
  concl:R`$0$ ; $1$ ; $e-1$ ; $\sqrt2-1$ ; $\frac38$ ; non intégrable ($+\infty$) ; non intégrable ; $0$ ; $0$.`
},
{ id:'i-ex10', g:7, num:10, icon:'trend', title:'TCM : (1 − e^(−n cos x)) sur [0, π/2]', tags:['Convergence monotone','Limite simple'],
  idee:R`Sur $[0,\frac\pi2]$, $\cos x\ge0$, donc $e^{-n\cos x}$ décroît avec $n$ : la suite $f_n$ est positive et croissante. Convergence monotone directe.`,
  intro:[R`On considère $(\R,\cB(\R),\lambda)$ et $f_n(x)=\big(1-e^{-n\cos x}\big)\ind_{[0,\pi/2]}(x)$. Calculer $\lim_n\int f_n\,d\lambda$.`], qs:[],
  cours:['tcm','pp'],
  methode:[K('Positivité et croissance', R`$\cos x\ge0$ sur $[0,\frac\pi2]$.`), K('Limite simple', R`Distinguer $\cos x>0$ et $x=\frac\pi2$.`, R`En $x=\frac\pi2$, la limite vaut 0 et pas 1 : c'est un seul point, sans effet sur l'intégrale.`), K('Convergence monotone', R`$\lim\int f_n=\int\lim f_n$.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`Pour $x\in[0,\frac\pi2]$, $\cos x\ge0$, donc $0<e^{-n\cos x}\le1$ et $e^{-n\cos x}$ décroît en $n$ : $0\le f_n\le f_{n+1}$.`, R`Limite : si $x\in[0,\frac\pi2[$, $\cos x>0$ et $f_n(x)\to1$ ; si $x=\frac\pi2$, $f_n(x)=0$ ; hors de $[0,\frac\pi2]$, $0$. Donc $f=\ind_{[0,\pi/2[}=\ind_{[0,\pi/2]}$ p.p.`, {plot:'plTCM10'}, R`Convergence monotone : $\lim_n\int f_n\,d\lambda=\int f\,d\lambda=\lambda([0,\tfrac\pi2])=\boxed{\frac\pi2}$.`]}],
  concl:R`$\lim\int f_n=\frac\pi2$.`
},
{ id:'i-ex11', g:7, num:11, icon:'infinity', title:'TCM : xⁿe^(−x) sur [1, n + 1]', tags:['Convergence monotone','Limite infinie'],
  idee:R`Pour $x\ge1$, $x^n$ croît avec $n$ et l'intervalle $[1,n+1]$ grandit : suite positive croissante. Sa limite vaut $+\infty$ dès que $x>1$.`,
  intro:[R`On considère $(\R,\cB(\R),\lambda)$ et $f_n(x)=x^ne^{-x}\ind_{[1,n+1]}(x)$. Calculer $\lim_n\int f_n\,d\lambda$.`, R`(Énoncé lu comme $x^n\,e^{-x}$.)`], qs:[],
  cours:['tcm'],
  methode:[K('Croissance', R`$x^n\le x^{n+1}$ pour $x\ge1$, et $[1,n+1]\subset[1,n+2]$.`), K('Limite simple', R`$x>1$, $x=1$, $x<1$.`), K('Convergence monotone', R`L'intégrale de la limite vaut $+\infty$.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`Pour $x\ge1$ : $0\le f_n(x)\le f_{n+1}(x)$. Limite : si $x>1$, $x\in[1,n+1]$ pour $n$ assez grand et $x^n\to+\infty$, donc $f_n(x)\to+\infty$ ; $f_n(1)=e^{-1}$ ; $f_n(x)=0$ si $x<1$.`, R`Convergence monotone : $\lim\int f_n\,d\lambda=\int f\,d\lambda=+\infty$, car $f=+\infty$ sur $]1,+\infty[$, de mesure non nulle. **$\lim\int f_n=+\infty$.**`, R`Vérification directe : pour $n\ge2$, $\int f_n\ge\int_2^3 2^ne^{-3}\,dx=2^ne^{-3}\to+\infty$.`]}],
  concl:R`$\lim\int f_n=+\infty$.`
},
{ id:'i-ex12', g:7, num:12, icon:'sigma', title:'TCM pour les séries : Σ n e^(−nx)', tags:['Convergence monotone (séries)','Série géométrique'],
  idee:R`Les termes sont positifs : on intervertit $\int$ et $\sum$ sans rien vérifier d'autre, puis on intègre terme à terme.`,
  intro:[R`Soit $f(x)=\sum_{n=1}^{+\infty}ne^{-nx}$ pour $x\in[1,+\infty[$. Calculer $\int_{[1,+\infty[}f\,d\lambda$.`], qs:[],
  cours:['tcm','riemann'],
  methode:[K('Termes positifs', R`Corollaire 2.13.`), K('Intégrer terme à terme', R`$\int_1^\infty ne^{-nx}\,dx=e^{-n}$.`), K('Sommer', R`Série géométrique.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`Les $x\mapsto ne^{-nx}$ sont mesurables positives : $$\int_{[1,+\infty[}f\,d\lambda=\sum_{n\ge1}\int_1^{+\infty}ne^{-nx}\,dx=\sum_{n\ge1}\big[-e^{-nx}\big]_1^{+\infty}=\sum_{n\ge1}e^{-n}=\frac{e^{-1}}{1-e^{-1}}=\boxed{\frac1{e-1}}\approx0{,}582$$`]}],
  concl:R`$\int_{[1,+\infty[}f\,d\lambda=\frac1{e-1}$.`
},
{ id:'i-ex13', g:7, num:13, icon:'target', title:'TCD : sin(x/n) · n / (x(1 + x²))', tags:['Convergence dominée','sin u / u → 1','|sin u| ≤ |u|'],
  idee:R`On fait apparaître $\frac{\sin u}u$ avec $u=\frac xn$ : il tend vers 1 et reste toujours $\le1$ en valeur absolue. Le toit commun est $\frac1{1+x^2}$.`,
  intro:[R`Soit $(\R,\cB(\R),\lambda)$ et $f_n(x)=\sin\!\left(\frac xn\right)\frac{n}{x(1+x^2)}\ind_{\R^*}(x)$. Calculer $\lim_n\int f_n\,d\lambda$.`], qs:[],
  cours:['tcd'],
  methode:[K('Réécrire', R`$f_n(x)=\frac{\sin(x/n)}{x/n}\cdot\frac1{1+x^2}$.`), K('Limite simple', R`$\frac{\sin u}u\to1$ quand $u\to0$.`), K('Domination', R`$|\sin u|\le|u|$, donc $|f_n|\le\frac1{1+x^2}$.`), K('Conclure', R`$\int\frac{dx}{1+x^2}=\pi$.`)],
  corrige:[{q:'Solution', s:[1,2,3,4], b:[R`Pour $x\neq0$ : $f_n(x)=\frac{\sin(x/n)}{x/n}\cdot\frac1{1+x^2}$. Comme $\frac xn\to0$ et $\frac{\sin u}u\to1$ : $f_n(x)\to\frac1{1+x^2}$ (le point 0 est négligeable).`, R`$|\sin u|\le|u|$ donne $|f_n(x)|\le\frac1{1+x^2}=g(x)$, indépendante de $n$, avec $\int g\,d\lambda=\big[\arctan x\big]_{-\infty}^{+\infty}=\pi<\infty$.`, R`Convergence dominée : $\lim_n\int f_n\,d\lambda=\int_\R\frac{dx}{1+x^2}=\boxed{\pi}$.`]}],
  concl:R`$\lim\int f_n=\pi$.`
},
{ id:'i-ex14', g:7, num:14, icon:'trend', title:'TCD : xⁿ / (1 + xⁿ⁺²) sur ℝ₊', tags:['Convergence dominée','Découpage en x = 1'],
  idee:R`On sépare $x<1$ (où $x^n\to0$) et $x>1$ (où $f_n\approx\frac1{x^2}$). Le toit commun : $1$ sur $[0,1]$, $\frac1{x^2}$ au-delà.`,
  intro:[R`Soit $(\R,\cB(\R),\lambda)$ et $f_n(x)=\frac{x^n}{1+x^{n+2}}\ind_{\R_+}(x)$. Calculer $\lim_n\int f_n\,d\lambda$.`], qs:[],
  cours:['tcd'],
  methode:[K('Limite simple', R`Cas $x<1$, $x=1$, $x>1$.`), K('Domination sur [0, 1]', R`$f_n\le x^n\le1$.`), K('Domination sur ]1, +∞[', R`$f_n\le\frac{x^n}{x^{n+2}}=\frac1{x^2}$.`), K('Conclure', R`$\int_1^\infty\frac{dx}{x^2}=1$.`)],
  corrige:[{q:'Solution', s:[1,2,3,4], b:[R`**Limite.** Si $0\le x<1$ : $x^n\to0$ donc $f_n(x)\to0$. Si $x=1$ : $f_n(1)=\frac12$. Si $x>1$ : $f_n(x)=\frac{x^n}{x^{n+2}}\cdot\frac{1}{1+x^{-(n+2)}}\to\frac1{x^2}$. Donc $f=\frac1{x^2}\ind_{]1,+\infty[}$ p.p.`, {plot:'plTCD14'}, R`**Domination.** Sur $[0,1]$ : $f_n\le x^n\le1$. Sur $]1,+\infty[$ : $f_n\le\frac{x^n}{x^{n+2}}=\frac1{x^2}$. Donc $|f_n|\le g=\ind_{[0,1]}+\frac1{x^2}\ind_{]1,+\infty[}$, avec $\int g=1+1=2<\infty$.`, R`**Conclusion.** $\lim_n\int f_n\,d\lambda=\int_1^{+\infty}\frac{dx}{x^2}=\boxed{1}$.`]}],
  concl:R`$\lim\int f_n=1$.`
},
{ id:'i-ex15', g:7, num:15, icon:'zap', title:'Dirac en 0 plus une densité exponentielle', tags:['μ = δ₀ + ν','Presque partout pour μ','Échange lim et ∫'],
  idee:R`$\mu$ voit le point 0 (masse 1) **et** la longueur pondérée par $\alpha e^{-\alpha x}$. Un ensemble est $\mu$-négligeable seulement s'il évite 0 et qu'il est de longueur nulle.`,
  intro:[R`Soit $\alpha>0$ et $\mu=\delta_0+\nu$ sur $(\R,\cB(\R))$, où $\nu$ est la mesure de densité $h(x)=\alpha e^{-\alpha x}$ par rapport à $\lambda$ : $d\mu(x)=d\delta_0(x)+\alpha e^{-\alpha x}\,d\lambda(x)$.`],
  qs:[{n:'1)', t:R`A-t-on $f_i=g_i$ $\mu$-p.p. dans les cas suivants ? a) $f_1=\ind_{[1,2]}$ et $g_1=\ind_{[1,2]\cap(\R\setminus\mathbb Q)}$ ; b) $f_2=\ind_{[1,2]}$ et $g_2=\ind_{[1,2]\cap\mathbb Q}$ ; c) $f_3=\ind_{[0,1]}$ et $g_3=\ind_{[0,1]\cap(\R\setminus\mathbb Q)}$.`},{n:'2)', t:R`Soit $f_n(x)=e^{-nx}\ind_{\R_+}(x)$. a) Calculer $\int f_n\,d\mu$ et $\lim_n\int f_n\,d\mu$. b) Calculer $f=\lim_nf_n$ et $\int f\,d\mu$. Expliquer le résultat obtenu.`}],
  cours:['pp','usuelles','densite','tcd'],
  methode:[
    K('Critère de nullité', R`$\mu(N)=\ind_N(0)+\int_Nh\,d\lambda$ : $\mu(N)=0\iff0\notin N$ et $\lambda(N)=0$ (car $h>0$).`),
    K('Calculer {fᵢ ≠ gᵢ}', R`Puis appliquer le critère.`),
    K('Intégrer contre une somme de mesures', R`$\int f\,d\mu=f(0)+\int fh\,d\lambda$ (Prop. 2.8 et 2.17).`),
    K('Interpréter', R`La masse en 0 ne s'échappe pas.`)
  ],
  corrige:[
    {q:'1)', s:[1,2], b:[R`a) $\{f_1\neq g_1\}=[1,2]\cap\mathbb Q$ : dénombrable ($\lambda=0$) et ne contient pas 0, donc $\mu=0$ : **oui**.`, R`b) $\{f_2\neq g_2\}=[1,2]\setminus\mathbb Q$ : $\lambda=1$, donc $\nu>0$ : **non**.`, R`c) $\{f_3\neq g_3\}=[0,1]\cap\mathbb Q$ contient $0$ : $\mu\ge\delta_0(\{0\})=1$ : **non** (ici, c'est le point 0 qui compte).`]},
    {q:'2) a)', s:[3], b:[R`$$\int f_n\,d\mu=f_n(0)+\int_0^{+\infty}e^{-nx}\alpha e^{-\alpha x}\,dx=1+\frac{\alpha}{n+\alpha}\xrightarrow[n\to\infty]{}1$$`]},
    {q:'2) b)', s:[4], b:[R`$f(x)=0$ si $x\neq0$ ($x>0$ : $e^{-nx}\to0$ ; $x<0$ : 0) et $f(0)=1$ : $f=\ind_{\{0\}}$. Donc $\int f\,d\mu=\delta_0(\{0\})+\nu(\{0\})=1+0=1$.`, R`**Explication :** $\lim\int f_n=\int\lim f_n=1$, ce qui est cohérent avec la convergence dominée ($|f_n|\le\ind_{\R_+}$ et $\mu(\R_+)=1+1=2<\infty$). Avec $\lambda$ seule, on aurait trouvé $0$ : c'est la masse de Dirac en 0, où $f_n(0)=1$ pour tout $n$, qui donne 1.`]}
  ],
  concl:R`$\mu$-négligeable $\iff$ évite 0 et de longueur nulle ; $\lim\int f_n=\int f=1$.`
},
{ id:'i-ex16', g:8, num:16, icon:'layers', title:'Intégrer par rapport à une mesure à densité', tags:['ν = f·μ','Méthode en 3 étapes','Densité de probabilité'],
  idee:R`On montre $\int g\,d\nu=\int gf\,d\mu$ par la méthode en 3 étapes, puis on passe au signe quelconque avec $g^+$ et $g^-$. C'est $E[g(X)]=\int g(x)f_X(x)\,dx$.`,
  intro:[R`Soit $(\Omega,\cT,\mu)$ un espace mesuré et $f$ mesurable positive. On pose $\nu(A)=\int_Af\,d\mu=\int\ind_Af\,d\mu$.`],
  qs:[{n:'1)', t:R`a) Montrer que $\nu$ est une mesure. b) Montrer que $\nu$ est une probabilité si et seulement si $\int f\,d\mu=1$.`},{n:'2)', t:R`Soit $g$ mesurable positive. a) Montrer que $\int g\,d\nu=\int gf\,d\mu$. b) En déduire que $g$ est $\nu$-intégrable si et seulement si $gf$ est $\mu$-intégrable.`},{n:'3)', t:R`Soit $g$ mesurable de signe variable. a) Montrer que $g$ est $\nu$-intégrable si et seulement si $gf$ est $\mu$-intégrable. b) Montrer qu'alors $\int g\,d\nu=\int gf\,d\mu$.`}],
  cours:['densite','escalier3','integrable'],
  methode:[K('Mesure', R`$\sigma$-additivité via la convergence monotone pour les séries.`), K('3 étapes', R`$g=\ind_A$, étagée, positive.`), K('Signe quelconque', R`Appliquer 2) à $|g|$, $g^+$, $g^-$, avec $f\ge0$.`)],
  corrige:[
    {q:'1)', s:[1], b:[R`a) $\nu(\emptyset)=0$, $\nu\ge0$. Pour $(A_n)$ disjoints : $\ind_{\bigcup A_n}=\sum\ind_{A_n}$, donc $\nu(\bigcup A_n)=\int\sum\ind_{A_n}f\,d\mu=\sum\int\ind_{A_n}f\,d\mu=\sum\nu(A_n)$ (Cor. 2.13). b) $\nu(\Omega)=\int f\,d\mu$ : probabilité $\iff\int f\,d\mu=1$.`]},
    {q:'2)', s:[2], b:[R`a) $g=\ind_A$ : $\int\ind_A\,d\nu=\nu(A)=\int\ind_Af\,d\mu$. $g$ étagée : linéarité. $g\ge0$ quelconque : $\varphi_n\uparrow g$, donc $\varphi_nf\uparrow gf$, et la convergence monotone des deux côtés donne $\int g\,d\nu=\lim\int\varphi_n\,d\nu=\lim\int\varphi_nf\,d\mu=\int gf\,d\mu$.`, R`b) $g$ $\nu$-intégrable $\iff\int g\,d\nu<\infty\iff\int gf\,d\mu<\infty\iff gf$ $\mu$-intégrable.`]},
    {q:'3)', s:[3], b:[R`a) Par 2) appliqué à $|g|$ : $\int|g|\,d\nu=\int|g|f\,d\mu=\int|gf|\,d\mu$ (car $f\ge0$).`, R`b) $(gf)^+=g^+f$ et $(gf)^-=g^-f$ : $\int g\,d\nu=\int g^+d\nu-\int g^-d\nu=\int g^+f\,d\mu-\int g^-f\,d\mu=\int gf\,d\mu$.`]}
  ],
  concl:R`$\int g\,d(f\cdot\mu)=\int gf\,d\mu$, pour $g\ge0$ ou $g$ intégrable.`
},
{ id:'i-ex17', g:8, num:17, icon:'filter', title:'Intégrer par rapport à une mesure image', tags:['Mesure image','Théorème de transfert','Indicatrice et composée'],
  idee:R`C'est la preuve du théorème de transfert, $E[g(X)]=\int g\,dP_X$, par la méthode en 3 étapes. La clé : $\ind_{T^{-1}(B)}=\ind_B\circ T$.`,
  intro:[R`Soit $(\Omega,\cA,\mu)$ un espace mesuré, $(\Omega',\cB)$ un espace mesurable et $T:(\Omega,\cA)\to(\Omega',\cB)$ mesurable. Soit $\mu_T(B)=\mu(T^{-1}(B))$.`],
  qs:[{n:'1)', t:R`a) Montrer que $\mu_T$ est une mesure. b) Montrer que $\ind_{T^{-1}(B)}=\ind_B\circ T$ pour tout $B\subset\Omega'$.`},{n:'2)', t:R`Soit $g$ mesurable positive. a) Montrer que $\int_{\Omega'}g\,d\mu_T=\int_\Omega g\circ T\,d\mu$. b) En déduire que $g$ est $\mu_T$-intégrable $\iff g\circ T$ est $\mu$-intégrable.`},{n:'3)', t:R`Soit $g$ mesurable de signe variable. a) Même équivalence. b) En cas d'intégrabilité, $\int g\,d\mu_T=\int g\circ T\,d\mu$.`}],
  cours:['transfert','escalier3'],
  methode:[K('Mesure image', R`Voir TD1, exercice 24.`), K('Indicatrice', R`$\int\ind_B\,d\mu_T=\mu(T^{-1}(B))=\int\ind_B\circ T\,d\mu$.`), K('Étagée puis positive', R`Linéarité, puis $\varphi_n\circ T\uparrow g\circ T$ et convergence monotone.`), K('Signe quelconque', R`$|g|\circ T=|g\circ T|$ et $(g\circ T)^\pm=g^\pm\circ T$.`)],
  corrige:[
    {q:'1)', s:[1,2], b:[R`a) TD1, exercice 24. b) $\ind_{T^{-1}(B)}(\omega)=1\iff\omega\in T^{-1}(B)\iff T(\omega)\in B\iff\ind_B(T(\omega))=1$.`]},
    {q:'2)', s:[2,3], b:[R`a) $g=\ind_B$ : $\int\ind_B\,d\mu_T=\mu_T(B)=\mu(T^{-1}(B))=\int\ind_{T^{-1}(B)}\,d\mu=\int\ind_B\circ T\,d\mu$. $g$ étagée : linéarité. $g\ge0$ : $\varphi_n\uparrow g$ donne $\varphi_n\circ T\uparrow g\circ T$, convergence monotone des deux côtés.`, R`b) Les deux intégrales sont égales, donc finies en même temps.`]},
    {q:'3)', s:[4], b:[R`a) 2) appliqué à $|g|$, avec $|g|\circ T=|g\circ T|$. b) $(g\circ T)^+=g^+\circ T$ et $(g\circ T)^-=g^-\circ T$ : on soustrait les deux égalités du 2).`]}
  ],
  concl:R`$\int g\,d\mu_T=\int g\circ T\,d\mu$ : c'est le théorème de transfert, $E[g(X)]=\int g\,dP_X$.`
},
{ id:'i-ex18', g:8, num:18, icon:'dice', title:'Intégrer par rapport à une série de mesures', tags:['μ = Σ pₙ μₙ','Méthode en 3 étapes','Mélange de lois'],
  idee:R`Toujours la méthode en 3 étapes. À la dernière, on échange $\lim_k$ et $\sum_n$ grâce à la croissance (convergence monotone pour les séries).`,
  intro:[R`Soit $(\Omega,\cT)$ un espace mesurable, $(\mu_n)$ une suite de mesures, $(p_n)$ une suite de réels positifs et $\mu=\sum_np_n\mu_n$.`],
  qs:[{n:'1)', t:R`a) Montrer que $\mu$ est une mesure. b) Si les $\mu_n$ sont des probabilités, à quelle condition $\mu$ est-elle une probabilité ?`},{n:'2)', t:R`Soit $f\ge0$ mesurable. a) Montrer que $\int f\,d\mu=\sum_n\big(p_n\int f\,d\mu_n\big)$ (indicatrice, étagée, positive). b) À quelle condition $f$ est-elle $\mu$-intégrable ?`},{n:'3)', t:R`Soit $f$ mesurable de signe variable. a) À quelle condition $f$ est-elle $\mu$-intégrable ? b) Montrer qu'alors $\int f\,d\mu=\sum_n\big(p_n\int f\,d\mu_n\big)$.`}],
  cours:['usuelles','escalier3','tcm'],
  methode:[K('Mesure', R`TD1, exercice 11.`), K('Indicatrice et étagée', R`Définition de $\mu$, puis linéarité (somme finie de séries positives).`), K('Positive', R`$\varphi_k\uparrow f$ ; chaque terme $p_n\int\varphi_k\,d\mu_n$ croît vers $p_n\int f\,d\mu_n$ ; on échange $\lim_k$ et $\sum_n$ par croissance.`), K('Signe quelconque', R`Appliquer 2) à $|f|$, $f^+$, $f^-$.`)],
  corrige:[
    {q:'1)', s:[1], b:[R`a) TD1, exercice 11. b) $\mu(\Omega)=\sum p_n$ : $\mu$ est une probabilité $\iff\sum_np_n=1$.`]},
    {q:'2)', s:[2,3], b:[R`$f=\ind_A$ : $\int\ind_A\,d\mu=\mu(A)=\sum p_n\mu_n(A)=\sum p_n\int\ind_A\,d\mu_n$. $f$ étagée : linéarité.`, R`$f\ge0$ : $\varphi_k\uparrow f$. Par la convergence monotone (pour chaque $\mu_n$), $a_{k,n}=p_n\int\varphi_k\,d\mu_n$ croît en $k$ vers $p_n\int f\,d\mu_n$. Pour des termes positifs croissants en $k$, $\lim_k\sum_na_{k,n}=\sum_n\lim_ka_{k,n}$ (convergence monotone pour la mesure de comptage). Donc $\int f\,d\mu=\lim_k\int\varphi_k\,d\mu=\sum_np_n\int f\,d\mu_n$.`, R`b) $f$ est $\mu$-intégrable $\iff\sum_np_n\int f\,d\mu_n<\infty$.`]},
    {q:'3)', s:[4], b:[R`a) $f$ est $\mu$-intégrable $\iff\sum_np_n\int|f|\,d\mu_n<\infty$. b) Alors les deux séries $\sum p_n\int f^\pm\,d\mu_n$ sont finies ; on les soustrait terme à terme : $\int f\,d\mu=\sum_np_n\big(\int f^+d\mu_n-\int f^-d\mu_n\big)=\sum_np_n\int f\,d\mu_n$.`]}
  ],
  concl:R`$\int f\,d\big(\sum p_n\mu_n\big)=\sum p_n\int f\,d\mu_n$ pour $f\ge0$, et pour $f$ intégrable.`
},
/* ---------- Exemples du cours ---------- */
{ id:'i-co1', g:9, ce:true, icon:'bulb', title:'Mise en route : mesurable ou pas, et trois intégrales', tags:['Mesurabilité','Dirac','Comptage','Presque partout'],
  idee:R`Le test pour vérifier que l'image globale est en place : la mesurabilité dépend de la tribu, et l'intégrale = somme de (valeur × taille de zone).`,
  intro:[R`On prend $\Omega=\{1,2,3\}$ muni de la tribu $\cA=\{\emptyset,\{1,2\},\{3\},\Omega\}$.`],
  qs:[{n:'1)', t:R`$\ind_{\{1\}}$ est-elle mesurable ? Et $g=5\,\ind_{\{1,2\}}+2\,\ind_{\{3\}}$ ?`},{n:'2)', t:R`Calculer $\int g\,d\delta_3$ puis $\int g\,d\mu_c$ (mesure de comptage).`},{n:'3)', t:R`Sur $\R$ avec $\lambda$, combien vaut $\int\ind_{\mathbb Q\cap[0,1]}\,d\lambda$ ?`}],
  cours:['etagee','pp'],
  methode:[K('Mesurabilité', R`Regarder $\{f=\text{valeur}\}$ pour chaque valeur.`, R`La continuité n'a rien à voir ici : seule la tribu compte.`), K('Intégrale d\'une étagée', R`$\sum$ valeur × mesure de la zone.`), K('Presque partout', R`$\mathbb Q$ est dénombrable.`)],
  corrige:[
    {q:'1)', s:[1], b:[R`$\{\ind_{\{1\}}=1\}=\{1\}\notin\cA$ : **$\ind_{\{1\}}$ n'est pas mesurable**. La tribu ne sait pas séparer 1 et 2, donc une fonction mesurable doit prendre la même valeur en 1 et en 2.`, R`$\{g=5\}=\{1,2\}\in\cA$ et $\{g=2\}=\{3\}\in\cA$ : **$g$ est mesurable**.`]},
    {q:'2)', s:[2], b:[R`$\int g\,d\delta_3=5\,\delta_3(\{1,2\})+2\,\delta_3(\{3\})=0+2=\boxed{2}=g(3)$. $\int g\,d\mu_c=5\times2+2\times1=\boxed{12}$.`]},
    {q:'3)', s:[3], b:[R`$\int\ind_{\mathbb Q\cap[0,1]}\,d\lambda=\lambda(\mathbb Q\cap[0,1])=\boxed{0}$, car $\mathbb Q$ est dénombrable.`]}
  ],
  concl:R`Mesurable : dépend de la tribu. $\int g\,d\delta_3=2$, $\int g\,d\mu_c=12$, $\int\ind_{\mathbb Q\cap[0,1]}\,d\lambda=0$.`
},
{ id:'i-co2', g:9, ce:true, icon:'sigma', title:'Séries de Riemann vues comme des intégrales', tags:['Mesure de comptage','Intégrable ou non'],
  idee:R`Intégrer par rapport au comptage sur $\N^*$, c'est sommer la série. Intégrable $\iff$ la série converge.`,
  intro:[R`Calculer l'intégrale de $f:\N^*\to\R$ par rapport à la mesure de comptage sur $\N^*$ dans les cas $f(x)=\frac1x$ et $f(x)=\frac1{x^2}$.`], qs:[],
  cours:['usuelles','integrable'],
  methode:[K('Proposition 2.7', R`$\int f\,d\mu_c=\sum f(n)$.`), K('Conclure sur l\'intégrabilité', R`Série convergente ou non.`)],
  corrige:[{q:'Solution', s:[1,2], b:[R`$\int\frac1x\,d\mu_c=\sum_{n\ge1}\frac1n=+\infty$ : l'intégrale existe mais $f$ **n'est pas intégrable**.`, R`$\int\frac1{x^2}\,d\mu_c=\sum_{n\ge1}\frac1{n^2}=\boxed{\frac{\pi^2}6}<\infty$ : $f$ **est intégrable**.`]}],
  concl:R`Série harmonique : $+\infty$ ; série des $\frac1{n^2}$ : $\frac{\pi^2}6$.`
},
{ id:'i-co3', g:9, ce:true, icon:'trend', title:'Indicatrices de [n, +∞[ : la convergence monotone décroissante échoue', tags:['Contre-exemple','Hypothèse ∫f₀ < ∞'],
  idee:R`La masse « part à l'infini » : chaque $f_n$ a une aire infinie, mais la limite est nulle.`,
  intro:[R`Exercice du cours. En considérant $f_n=\ind_{[n,+\infty[}$, vérifier que le résultat de la convergence monotone n'est pas vrai pour une suite décroissante. Quelle hypothèse pourrait-on ajouter pour que ça marche ?`], qs:[],
  cours:['tcm','tcd'],
  methode:[K('Limite simple', R`Pour $x$ fixé, $f_n(x)=0$ dès que $n>x$.`), K('Intégrales', R`$\lambda([n,+\infty[)=+\infty$.`), K('Hypothèse', R`$\int f_0<\infty$, ou une domination intégrable.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`$(f_n)$ décroît et $f_n\to0$ simplement. Mais $\int f_n\,d\lambda=+\infty$ pour tout $n$, alors que $\int\lim f_n=0$ : l'égalité est fausse.`, R`Hypothèse qui répare : $\int f_0\,d\mu<\infty$ (TD2, exercice 6), ou plus généralement une domination $|f_n|\le g$ intégrable (convergence dominée).`]}],
  concl:R`Décroissante : il faut $\int f_0<\infty$.`
},
{ id:'i-co4', g:9, ce:true, icon:'zap', title:'Fatou : un pic de hauteur n sur ]0, 1/n]', tags:['Lemme de Fatou','Inégalité stricte','Masse qui s\'échappe'],
  idee:R`Un pic de plus en plus haut et de plus en plus fin, d'aire 1 : à la limite, toute la masse s'est concentrée en 0 et a disparu.`,
  intro:[R`On considère $(\R,\cB(\R),\lambda)$ et $f_n=n\,\ind_{]0,\frac1n]}$ pour $n\in\N^*$. Vérifier l'inégalité de Fatou.`], qs:[],
  cours:['fatou','tcd'],
  methode:[K('Limite inférieure', R`À $x$ fixé, distinguer $x\le0$ et $x>0$.`), K('Intégrales', R`Hauteur $n$ × largeur $\frac1n$.`), K('Comparer', R`$0\le1$, inégalité stricte.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`Si $x\le0$, $f_n(x)=0$. Si $x>0$, $f_n(x)=0$ dès que $n>\frac1x$. Donc $\liminf f_n=0$ partout, et $\int\liminf f_n\,d\lambda=0$.`, {plot:'plFatou'}, R`$\int f_n\,d\lambda=n\times\frac1n=1$, donc $\liminf\int f_n=1$. On a bien $0\le1$, et l'inégalité est **stricte** : la convergence dominée ne s'applique pas (pas de toit commun intégrable).`]}],
  concl:R`$\int\liminf f_n=0<1=\liminf\int f_n$.`
},
{ id:'i-co5', g:9, ce:true, icon:'target', title:'Convergence dominée sur une série', tags:['TCD pour le comptage','Série'],
  idee:R`Une série est une intégrale pour la mesure de comptage : la convergence dominée permet de passer à la limite sous le $\sum$.`,
  intro:[R`Déterminer $\displaystyle\lim_n\sum_{k=1}^{+\infty}\frac{\sin k}{k^2}\left(\frac{k}{k+1}\right)^n$.`], qs:[],
  cours:['tcd','usuelles'],
  methode:[K('Voir la série comme une intégrale', R`$f_n(k)=\frac{\sin k}{k^2}\left(\frac k{k+1}\right)^n$ sur $(\N^*,\cP(\N^*),\mu_c)$.`), K('Limite simple', R`$0<\frac k{k+1}<1$.`), K('Domination', R`$|f_n(k)|\le\frac1{k^2}$, sommable.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`Pour $k$ fixé, $\left(\frac k{k+1}\right)^n\to0$, donc $f_n(k)\to0$. $|f_n(k)|\le\frac1{k^2}$, et $\sum\frac1{k^2}<\infty$ : $g(k)=\frac1{k^2}$ est $\mu_c$-intégrable.`, R`Convergence dominée : $\lim_n\sum_kf_n(k)=\sum_k0=\boxed{0}$.`]}],
  concl:R`La limite vaut 0.`
},
{ id:'i-co6', g:9, ce:true, icon:'scale', title:'Lebesgue contre Riemann : Dirichlet et sin x / x', tags:['Fonction de Dirichlet','Semi-convergence'],
  idee:R`Lebesgue intègre des fonctions que Riemann ne sait pas intégrer ($\ind_{\mathbb Q}$), mais refuse les intégrales semi-convergentes.`,
  intro:[R`1) Montrer que $f=\ind_{\mathbb Q\cap[0,1]}$ est Lebesgue-intégrable sur $[0,1]$ mais pas Riemann-intégrable. 2) Pourquoi $\frac{\sin x}x\ind_{]0,+\infty[}$ n'est-elle pas Lebesgue-intégrable alors que $\int_0^{+\infty}\frac{\sin x}x\,dx=\frac\pi2$ ?`], qs:[],
  cours:['riemann','integrable'],
  methode:[K('Lebesgue', R`$\lambda(\mathbb Q\cap[0,1])=0$.`), K('Riemann', R`Sommes de Darboux : sur tout sous-intervalle, $\sup=1$ et $\inf=0$.`), K('Semi-convergence', R`$\int|f|=+\infty$.`)],
  corrige:[
    {q:'1)', s:[1,2], b:[R`Lebesgue : $\int_{[0,1]}f\,d\lambda=\lambda(\mathbb Q\cap[0,1])=0$. Riemann : tout sous-intervalle contient des rationnels et des irrationnels, donc les sommes de Darboux supérieures valent 1 et les inférieures 0 : elles ne convergent pas vers la même limite.`]},
    {q:'2)', s:[3], b:[R`$\int_0^{+\infty}\left|\frac{\sin x}x\right|dx=+\infty$ : l'intégrale n'est que semi-convergente. Or la Lebesgue-intégrabilité exige $\int|f|<\infty$ : **pas Lebesgue-intégrable**.`]}
  ],
  concl:R`Lebesgue intègre plus de fonctions bornées que Riemann, mais exige la convergence absolue.`
}
];
[EX1, EX2].forEach(L=>{let k=0;L.forEach(e=>{if(e.ce)e.num=++k})});

var CH2 = {id:'integration', label:'Intégrale de Lebesgue', short:'Intégration', home:'accueil-integration', EX:EX2, GROUPS:G2,
  kicker:'Chapitre 2',
  title:'Intégrale de Lebesgue, exercice par exercice',
  sub:'Les 18 exercices de ta feuille de TD et 6 exemples du cours : construction de l\'intégrale, presque partout, convergence monotone, Fatou, convergence dominée, densité et transfert.'};
