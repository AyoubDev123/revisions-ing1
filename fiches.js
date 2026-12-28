/* Fiches d'examen : réflexes, méthodes, formules et pièges de chaque matière.
   Une chaîne qui commence par « * » fait partie de l'essentiel (à recopier en premier).
   Blocs : r = [tu vois, tu fais] ; m = [titre, étapes, phrase à écrire] ; f = formules ; t = tableau ; c = [titre, code] ; p = pièges ; e = [exemple, lignes]. */
{
const R=String.raw;
window.FICHES={
/* ============================================================ MESURE */
mesure:{a4:'En janvier 2026 : une feuille A4 recto verso, manuscrite. À confirmer avec ton prof pour cette année.', s:[
 {id:'reflexes',h:'Tu vois ça, tu fais ça',r:[
  [R`*$\ind_{\mathbb Q}$, $\ind_{\Z}$, un point, avec $\lambda$`,R`Ensemble dénombrable, donc $\lambda$-négligeable. Tu l'enlèves : $f=g$ p.p. donc $\int f=\int g$.`],
  [R`*$\int f$ contre $\delta_a$, le comptage, $\sum p_n\mu_n$`,R`Les 3 étapes : indicatrice, étagée, positive.`],
  [R`*$\lim_n\int f_n$, avec $f_n\ge0$ **croissante**`,R`Convergence monotone (TCM). Aucune domination à chercher.`],
  [R`*$\lim_n\int f_n$, autres cas`,R`Convergence dominée (TCD) : cherche $g$ intégrable, sans $n$, avec $|f_n|\le g$.`],
  [R`*$f_n\ge0$ **décroissante**`,R`Vérifie $\int f_0<\infty$, puis $\lim\int f_n=\int\lim f_n$ (c'est le TCD avec $g=f_0$).`],
  [R`$\int\sum f_n$ avec $f_n\ge0$`,R`Tu échanges sans condition : $\int\sum f_n=\sum\int f_n$.`],
  [R`*$f$ de signe variable`,R`D'abord $\int|f|$. S'il est fini, $f$ est intégrable et tu calcules $\int f$.`],
  [R`Montrer $f$ mesurable`,R`Tribu de départ $\cP(\Omega)$ : immédiat. Sinon : continue, ou somme, produit, limite de mesurables, ou $\{f\le a\}\in\cA$ pour tout $a$.`],
  [R`$\int g\,d\nu$ avec $\nu=f\cdot\mu$ (densité)`,R`$\int g\,d\nu=\int g\,f\,d\mu$`],
  [R`$\int g\,d\mu_T$ (mesure image)`,R`Transfert : $\int g\,d\mu_T=\int g\circ T\,d\mu$`]]},
 {id:'methodes',h:'Les méthodes, rédigées',m:[
  [R`*Montrer que $\cA$ est une tribu`,[R`$\Omega\in\cA$.`,R`$A\in\cA\Rightarrow A^c\in\cA$.`,R`$(A_n)_n\subset\cA\Rightarrow\bigcup_nA_n\in\cA$ (union **dénombrable**).`],R`Pour montrer que ce n'en est **pas** une : un seul contre-exemple suffit.`],
  [R`*Tribu engendrée par $A$, $B$…`,[R`Trouve les **atomes** : les intersections non vides $A\cap B$, $A\cap B^c$, $A^c\cap B$, $A^c\cap B^c$.`,R`La tribu, c'est toutes les unions d'atomes (avec $\emptyset$).`,R`Avec $k$ atomes, elle a $2^k$ éléments.`],R`Un seul ensemble : $\sigma(\{A\})=\{\emptyset,A,A^c,\Omega\}$.`],
  [R`*Montrer que $\mu$ est une mesure`,[R`$\mu\ge0$ et $\mu(\emptyset)=0$.`,R`$(A_n)$ **deux à deux disjoints** : $\mu(\bigcup A_n)=\sum\mu(A_n)$.`,R`Probabilité si en plus $\mu(\Omega)=1$.`],R`« Tous les termes sont positifs, on peut donc échanger les deux sommes. »`],
  [R`*Construire $\int f\,d\mu$ en 3 étapes`,[R`**Indicatrice** $f=\ind_A$ : $\int\ind_A\,d\mu=\mu(A)$. Écris $\mu(A)$ avec la mesure de l'énoncé.`,R`**Étagée** $f=\sum a_i\ind_{A_i}$ : par linéarité, $\int f\,d\mu=\sum a_i\,\mu(A_i)$. Fais réapparaître $f$.`,R`**Positive** : il existe $\varphi_k$ étagées positives, $\varphi_k\uparrow f$. Donc $\int f\,d\mu=\lim_k\int\varphi_k\,d\mu$ (TCM).`,R`**Signe variable** : $f$ intégrable si $\int|f|\,d\mu<\infty$, et $\int f=\int f^+-\int f^-$.`],R`« $f$ mesurable positive est limite croissante de fonctions étagées positives. »`],
  [R`*Calculer $\int f\,d\lambda$ avec du « presque partout »`,[R`Repère l'ensemble négligeable : dénombrable, donc $\lambda=0$.`,R`Écris $g$, la fonction simple égale à $f$ en dehors.`,R`$g\ge0$ : calcule $\int g$, qui peut valoir $+\infty$. Signe variable : $\int|g|$ d'abord.`,R`$g$ continue sur $[a,b]$ : c'est $\int_a^bg(x)\,dx$, avec une primitive.`],R`« $\lambda(\mathbb Q)=0$ car $\mathbb Q$ est dénombrable, donc $f=g$ $\lambda$-p.p. et $\int f\,d\lambda=\int g\,d\lambda$. »`],
  [R`*Appliquer la convergence monotone`,[R`Les $f_n$ sont mesurables et **positives**.`,R`$f_{n+1}-f_n\ge0$ (ou $\frac{f_{n+1}}{f_n}\ge1$) : la suite est **croissante**.`,R`Limite simple $f$, à $x$ fixé.`,R`$\lim\int f_n=\int f$, éventuellement $+\infty$.`],R`« Par le théorème de convergence monotone, $\lim_n\int f_n\,d\mu=\int f\,d\mu$. »`],
  [R`*Appliquer la convergence dominée`,[R`$f_n$ mesurables, et $f_n(x)\to f(x)$ p.p. (à $x$ fixé).`,R`$|f_n(x)|\le g(x)$ pour **tout** $n$, avec $g$ **sans $n$**.`,R`$\int g<\infty$ : montre-le.`,R`$\lim\int f_n=\int f$.`],R`« $|f_n|\le g$ avec $g$ intégrable indépendante de $n$ : par convergence dominée, $\lim_n\int f_n=\int f$. »`]]},
 {id:'majorer',h:'Trouver la domination',f:[
  R`*$|\sin u|\le|u|$ ; $|\sin u|\le1$ ; $|\cos u|\le1$ ; $e^{-u}\le1$ si $u\ge0$.`,
  R`$1-e^{-u}\le u$ et $\ln(1+u)\le u$ pour $u\ge0$ ; $\left(1-\frac xn\right)^n\le e^{-x}$ pour $0\le x\le n$.`,
  R`*Avec $x^n$ : coupe en $x=1$. Sur $[0,1]$, $x^n\le1$. Sur $[1,+\infty[$, simplifie les puissances.`,
  R`*Intégrables : $\frac1{1+x^2}$ sur $\R$ ($=\pi$), $e^{-x}$ sur $\R_+$ ($=1$), $\frac1{x^a}$ en $+\infty$ si $a>1$, $\frac1{x^a}$ en $0$ si $a<1$.`]},
 {id:'formules',h:'Formules',f:[
  R`*$\delta_a(A)=\ind_A(a)$ ; $\mu_c(A)=$ nombre d'éléments de $A$ ; $\lambda([a,b])=b-a$ ; $\lambda(\text{dénombrable})=0$.`,
  R`*$\int f\,d\delta_a=f(a)$ ; $\int f\,d\mu_c=\sum_nf(n)$ ; $\int f\,d\big(\sum p_x\delta_x\big)=\sum p_x\,f(x)$ ; $\int f\,d\big(\sum p_n\mu_n\big)=\sum p_n\int f\,d\mu_n$.`,
  R`*Fatou, $f_n\ge0$ : $\int\liminf f_n\le\liminf\int f_n$.`,
  R`$\mu(A\cup B)=\mu(A)+\mu(B)-\mu(A\cap B)$ (mesures finies) ; $A\subset B\Rightarrow\mu(A)\le\mu(B)$ ; $\mu(\bigcup A_n)\le\sum\mu(A_n)$.`,
  R`$A_n\uparrow$ : $\mu(\bigcup A_n)=\lim\mu(A_n)$. $A_n\downarrow$ et $\mu(A_0)<\infty$ : $\mu(\bigcap A_n)=\lim\mu(A_n)$.`,
  R`$f\ge0$ : $\int f=0\Rightarrow f=0$ p.p. ; $\int f<\infty\Rightarrow f<\infty$ p.p.`,
  R`$f^{-1}(\bigcup B_n)=\bigcup f^{-1}(B_n)$ ; $f^{-1}(B^c)=f^{-1}(B)^c$ ; $\ind_{A\cap B}=\ind_A\ind_B$ ; $\ind_{A^c}=1-\ind_A$.`,
  R`Séries : $\sum_{k\ge0}q^k=\frac1{1-q}$ et $\sum_{k\ge1}q^k=\frac q{1-q}$ pour $|q|<1$ ; $\sum_{k\ge1}kq^{k-1}=\frac1{(1-q)^2}$ ; $\sum\frac{x^k}{k!}=e^x$.`]},
 {id:'pieges',h:'Pièges',p:[
  R`*Une réunion de deux tribus n'est en général **pas** une tribu. Une intersection, si.`,
  R`*$g$ qui dépend de $n$ dans le TCD : la preuve ne vaut plus rien.`,
  R`*Suite décroissante sans $\int f_0<\infty$ : faux. Contre-exemple $\ind_{[n,+\infty[}\downarrow0$ alors que $\int=+\infty$ pour tout $n$.`,
  R`$\int x\,\ind_{\R\setminus\Z}\,d\lambda$ n'existe pas ($\infty-\infty$), alors que $\int x^2\,\ind_{\R\setminus\Z}\,d\lambda=+\infty$ existe.`,
  R`« Négligeable » dépend de la mesure : $\{0\}$ pèse 0 pour $\lambda$ et 1 pour $\delta_0$.`]}
]},
/* ============================================================ PROBA */
proba:{a4:'En janvier 2026 : deux feuilles A4 recto verso, manuscrites, et la table de la loi normale fournie. À confirmer avec ton prof.', s:[
 {id:'reflexes',h:'Tu vois ça, tu fais ça',r:[
  [R`*« Montrer que $f$ est une densité », trouver $a$`,R`$f\ge0$ **et** $\int_{\R}f=1$. Résous en $a$.`],
  [R`*« Fonction de répartition »`,R`$F(x)=\int_{-\infty}^xf(t)\,dt$, morceau par morceau.`],
  [R`*$P(A\mid B)$`,R`$\frac{P(A\cap B)}{P(B)}$ : écris d'abord l'intersection des deux intervalles.`],
  [R`*$X\sim\mathcal N(\mu,\sigma^2)$`,R`Centre et réduis : $Z=\frac{X-\mu}\sigma$, puis $\Phi$.`],
  [R`Loi de $Y=g(X)$`,R`$F_Y(y)=P(g(X)\le y)$, isole $X$, puis dérive.`],
  [R`*« Converge en loi »`,R`$F_{X_n}(x)\to F_X(x)$ à $x$ fixé, là où $F_X$ est continue.`],
  [R`*« Converge en probabilité »`,R`Fixe $\varepsilon>0$, montre $P(|X_n-X|>\varepsilon)\to0$.`],
  [R`*« Converge en moyenne d'ordre $r$ »`,R`$E(|X_n-X|^r)\to0$.`],
  [R`*Une **moyenne** $M_n$, « vers quoi tend »`,R`Loi des grands nombres : $M_n\to E(X_1)$.`],
  [R`*Une **somme** de $n$ variables, $n$ grand, « calculer $P$ »`,R`TCL : $S_n\approx\mathcal N(n\mu,n\sigma^2)$.`],
  [R`« Majorer une probabilité » sans connaître la loi`,R`Markov si tu as $E$, Tchebychev si tu as $V$.`]]},
 {id:'methodes',h:'Les méthodes, rédigées',m:[
  [R`*L'exercice densité, en entier`,[R`$\int f=1$ donne la constante. Vérifie $f\ge0$.`,R`$F$ par morceaux : 0 avant, puis $F(x)=F(\text{début du morceau})+\int_{\text{début}}^xf(t)\,dt$, et 1 après.`,R`Contrôle : $F$ continue aux raccords et égale à 1 à la fin.`,R`$E(X)=\int xf$, $E(X^2)=\int x^2f$, $V(X)=E(X^2)-E(X)^2$.`,R`$P(a<X\le b)=F(b)-F(a)$ et $P(X>a)=1-F(a)$.`],R`Symétrie de $f$ autour de $c$ : $E(X)=c$ sans calcul.`],
  [R`*Lire la table normale`,[R`$P(X\le x)=\Phi\left(\frac{x-\mu}\sigma\right)$, avec $\sigma=\sqrt{V}$.`,R`$P(X>x)=1-\Phi$ ; $\Phi(-z)=1-\Phi(z)$ ; $P(|Z|\le z)=2\Phi(z)-1$.`,R`À l'envers : écris $\Phi(z)=p$. Si $p<0{,}5$, $z$ est négatif : cherche $1-p$.`],R`$\Phi(1{,}28)=0{,}90$ ; $\Phi(1{,}645)=0{,}95$ ; $\Phi(1{,}96)=0{,}975$ ; $\Phi(2{,}33)=0{,}99$.`],
  [R`*Retrouver $\mu$ et $\sigma$ avec deux probabilités`,[R`Traduis chaque probabilité en $\frac{x_i-\mu}\sigma=z_i$.`,R`Soustrais : $\sigma=\frac{x_2-x_1}{z_2-z_1}$.`,R`Puis $\mu=x_1-z_1\sigma$.`],R`Exemple : $P(X<2)=0{,}10$ et $P(X>8)=0{,}05$ : $z_1=-1{,}28$, $z_2=1{,}645$, donc $\sigma\approx2{,}05$ et $\mu\approx4{,}63$.`],
  [R`*Convergence en loi, avec la définition`,[R`Écris $F_{X_n}$ (un escalier si $X_n$ est discrète).`,R`Fixe $x$, sépare les cas, fais $n\to\infty$.`,R`Compare à $F_X$. Pour $X=0$ : $F_X=0$ si $x<0$, $1$ si $x\ge0$.`,R`Ignore les points où $F_X$ saute : ils ne comptent pas.`],R`« $F_{X_n}(x)\to F_X(x)$ en tout point de continuité de $F_X$, donc $X_n\xrightarrow{\mathcal L}X$. »`],
  [R`*Convergence en probabilité et en moyenne, cas discret vers 0`,[R`Pour $\varepsilon$ petit : $P(|X_n|>\varepsilon)=P(X_n\ne0)$, la somme des probabilités des valeurs non nulles.`,R`$E(|X_n|^r)=\sum|x|^r\,P(X_n=x)$.`,R`Fais tendre $n\to\infty$ dans les deux.`],R`En probabilité mais **pas** en moyenne : $X_n=n$ avec probabilité $\frac1n$, 0 sinon. $P(X_n\ne0)\to0$ mais $E(X_n)=1$.`],
  [R`*Trouver $n$ avec Tchebychev`,[R`$E(M_n)=\mu$ et $V(M_n)=\frac{\sigma^2}n$.`,R`$P(|M_n-\mu|\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}$.`,R`Impose $\frac{\sigma^2}{n\varepsilon^2}\le\alpha$ : $n\ge\frac{\sigma^2}{\alpha\varepsilon^2}$, arrondi **au-dessus**.`],''],
  [R`*Appliquer le TCL`,[R`$X_i$ indépendantes, même loi, $E=\mu$, $V=\sigma^2$, et $n\ge30$.`,R`$E(S_n)=n\mu$, $V(S_n)=n\sigma^2$, écart-type $\sigma\sqrt n$.`,R`$P(S_n\le s)\approx\Phi\left(\frac{s-n\mu}{\sigma\sqrt n}\right)$.`,R`$X_i$ entières : correction de continuité, $P(S_n\le k)\approx\Phi\left(\frac{k+0{,}5-n\mu}{\sigma\sqrt n}\right)$ et $P(S_n\ge k)$ avec $k-0{,}5$.`],R`« Les $X_i$ sont i.i.d. de variance finie : par le TCL, $\frac{S_n-n\mu}{\sigma\sqrt n}\xrightarrow{\mathcal L}\mathcal N(0,1)$. »`]]},
 {id:'lois',h:'Lois usuelles',t:{e:1,h:['Loi','Probabilité ou densité','E','V'],r:[
  ['Bernoulli $p$',R`$P(X=1)=p$`,'$p$','$p(1-p)$'],
  [R`Binomiale $(n,p)$`,R`$\binom nkp^k(1-p)^{n-k}$`,'$np$','$np(1-p)$'],
  [R`Poisson $\lambda$`,R`$e^{-\lambda}\frac{\lambda^k}{k!}$`,R`$\lambda$`,R`$\lambda$`],
  [R`Géométrique $p$`,R`$p(1-p)^{k-1}$, $k\ge1$`,R`$\frac1p$`,R`$\frac{1-p}{p^2}$`],
  [R`Uniforme $[a,b]$`,R`$\frac1{b-a}$ ; $F=\frac{x-a}{b-a}$`,R`$\frac{a+b}2$`,R`$\frac{(b-a)^2}{12}$`],
  [R`Exponentielle $\lambda$`,R`$\lambda e^{-\lambda x}$ ; $P(X>t)=e^{-\lambda t}$`,R`$\frac1\lambda$`,R`$\frac1{\lambda^2}$`],
  [R`Normale $(\mu,\sigma^2)$`,R`$\frac1{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$`,R`$\mu$`,R`$\sigma^2$`]]}},
 {id:'formules',h:'Formules',f:[
  R`*$E(aX+b)=aE(X)+b$ ; $V(aX+b)=a^2V(X)$ ; $E(g(X))=\int g(x)f(x)\,dx$.`,
  R`*$X,Y$ **indépendantes** : $E(XY)=E(X)E(Y)$ et $V(X\pm Y)=V(X)+V(Y)$. $E(X+Y)=E(X)+E(Y)$ toujours.`,
  R`*Markov ($X\ge0$) : $P(X\ge\varepsilon)\le\frac{E(X)}\varepsilon$. Tchebychev : $P(|X-E(X)|\ge\varepsilon)\le\frac{V(X)}{\varepsilon^2}$.`,
  R`*$L^2\Rightarrow L^1\Rightarrow$ probabilité $\Rightarrow$ loi, et presque sûre $\Rightarrow$ probabilité. Vers une **constante** : loi $\iff$ probabilité.`,
  R`*Raccourci : $E(X_n)\to a$ et $V(X_n)\to0$ donnent $X_n\to a$ dans $L^2$, donc aussi en probabilité et en loi.`,
  R`Maximum : $P(\max\le t)=\prod P(X_i\le t)$. Minimum : $P(\min>t)=\prod P(X_i>t)$ (indépendantes).`,
  R`Par parties : $\int uv'=[uv]-\int u'v$. $\int_0^{+\infty}x^ne^{-\lambda x}dx=\frac{n!}{\lambda^{n+1}}$.`]},
 {id:'pieges',h:'Pièges',p:[
  R`*$\mathcal N(8,4)$ : 4 est la **variance**, donc $\sigma=2$.`,
  R`*Oublier $f\ge0$ quand on montre qu'une fonction est une densité.`,
  R`*$P(\{X\le a\}\cup\{X>b\})$ avec $a<b$ : événements disjoints, tu additionnes. Si $a\ge b$, l'union fait tout $\R$, donc 1.`,
  R`« Au moins 0,90 » : écris $\ge$, et arrondis $n$ au-dessus.`,
  R`Pour la convergence en loi, ne conclus rien aux points de saut de $F_X$.`]}
]},
/* ============================================================ OPTIMISATION */
optim:{a4:'D\'après la première diapo du cours : deux feuilles A4 recto verso et une calculatrice non programmable. À confirmer avec ta prof.', s:[
 {id:'reflexes',h:'Tu vois ça, tu fais ça',r:[
  [R`*Linéaire, 2 variables`,R`Dessin : l'optimum est à un **sommet**.`],
  [R`*Linéaire, tous les seconds membres $\ge0$`,R`Simplexe, départ à l'origine.`],
  [R`*Linéaire, un second membre $<0$ (contrainte $\ge$)`,R`Deux phases, ou résous le dual.`],
  [R`*Un $\min$ avec des $\ge$`,R`Passe au dual : un $\max$ avec des $\le$, qui part de l'origine.`],
  [R`*Variables entières`,R`Simplexe, puis coupes de Gomory ou séparation et évaluation.`],
  [R`*Sans contrainte`,R`$\nabla f=0$, puis la hessienne.`],
  [R`*Contraintes $h(x)=0$`,R`Lagrange (ou substitution si c'est facile).`],
  [R`*Contraintes $g(x)\le0$`,R`KKT, en faisant des cas.`],
  [R`« Montrer qu'un minimum existe »`,R`Domaine fermé borné et $f$ continue, ou $f$ coercive sur un fermé.`],
  [R`« Montrer qu'il est unique »`,R`$f$ strictement convexe sur un convexe.`]]},
 {id:'lineaire',h:'Linéaire : les méthodes',m:[
  [R`*Simplexe (tableaux)`,[R`Une variable d'écart $y_i\ge0$ par contrainte $\le$. Ligne $f$ : les coefficients de l'objectif.`,R`**Entrante** : plus grand coefficient $>0$ de la ligne $f$.`,R`**Sortante** : plus petit ratio $\frac{SM}{a}$, seulement si $a>0$.`,R`Divise la ligne du pivot, puis $L_i\leftarrow L_i-\alpha L_{\text{pivot}}$ partout, ligne $f$ comprise.`,R`Stop quand la ligne $f$ n'a plus de coefficient $>0$.`],R`Variables de base : lis le SM. Les autres valent 0. **Valeur optimale $=-$(SM de la ligne $f$).**`],
  [R`*Les cas particuliers`,[R`Colonne entrante sans coefficient $>0$ : **non borné**.`,R`À l'optimum, 0 sous une variable hors base : **infinité** d'optima, pivote dessus pour l'autre sommet.`,R`SM négatif au départ : deux phases.`],''],
  [R`*Deux phases`,[R`Phase I : $\max(-\delta)$ avec $Ax-\delta e\le b$, $\delta\ge0$.`,R`Premier pivot spécial : $\delta$ **entre**, la ligne du SM le **plus négatif** sort.`,R`Simplexe normal jusqu'à faire sortir $\delta$. À la fin, $\delta>0$ : **infaisable**.`,R`Phase II : supprime la colonne $\delta$, remets le vrai objectif exprimé avec les variables **hors base**, puis simplexe.`],R`Réécrire l'objectif : remplace chaque variable de base par sa ligne du tableau.`],
  [R`*Écrire le dual`,[R`$(P)\ \max c^\top x,\ Ax\le b,\ x\ge0\ \longleftrightarrow\ (D)\ \min b^\top u,\ A^\top u\ge c,\ u\ge0$.`,R`Une contrainte de $(P)$ donne une variable $u_i$. Une variable $x_j$ donne une contrainte, à lire dans la **colonne** $j$.`,R`Solution duale dans le tableau final : $u_i=-(\text{coefficient de }y_i\text{ sur la ligne }f)$.`],R`Contrôle : $c^\top x^*=b^\top u^*$.`],
  [R`*Complémentarité (dual sans refaire le simplexe)`,[R`$x_j>0\Rightarrow$ la contrainte duale $j$ est une égalité.`,R`Contrainte primale $i$ non saturée $\Rightarrow u_i=0$.`,R`Résous le petit système, vérifie $u\ge0$ et les contraintes duales.`],''],
  [R`*Coupe de Gomory`,[R`Résous sans « entier ». Prends la ligne dont le SM a la plus grande partie fractionnaire.`,R`Nouvelle ligne : $-\{a_{jk}\}$ dans chaque colonne, $-\{b_j\}$ au SM, $+1$ sous la nouvelle variable $\gamma$.`,R`Pivot : $\gamma$ sort. Entrante : plus petit $\frac{\text{coef. de }f}{\text{coef. de la ligne}}$ parmi les coefficients **négatifs** de la ligne.`,R`Recommence jusqu'à une solution entière.`],R`$\{a\}=a-\lfloor a\rfloor$, donc $\{\frac53\}=\frac23$ et $\{-\frac13\}=\frac23$. Ligne $x_1-\frac13y_2+\frac13y_3=\frac53$ : coupe $-\frac23y_2-\frac13y_3+\gamma=-\frac23$.`],
  [R`Séparation et évaluation`,[R`$\bar x_i$ non entier : deux branches, $x_i\le\lfloor\bar x_i\rfloor$ et $x_i\ge\lfloor\bar x_i\rfloor+1$.`,R`Résous chaque branche. Coupe-la si elle est infaisable, si sa solution est entière, ou si sa valeur est $\le$ au meilleur entier trouvé (pour un $\max$).`],'']]},
 {id:'exemple',h:'Un simplexe complet, à avoir sous les yeux',e:[R`*$\max3x_1+5x_2$ avec $x_1\le4$, $2x_2\le12$, $3x_1+2x_2\le18$`,[
  R`$$\def\arraystretch{1.35}\begin{array}{c|ccccc|c|c}&x_1&x_2&y_1&y_2&y_3&SM&\text{ratio}\\\hline f&3&\mathbf5&0&0&0&0\\y_1&1&0&1&0&0&4&-\\y_2&0&\mathbf2&0&1&0&12&\mathbf6\\y_3&3&2&0&0&1&18&9\end{array}$$`,
  R`$x_2$ entre, $y_2$ sort.`,
  R`$$\def\arraystretch{1.35}\begin{array}{c|ccccc|c|c}f&\mathbf3&0&0&-\frac52&0&-30\\y_1&1&0&1&0&0&4&4\\x_2&0&1&0&\frac12&0&6&-\\y_3&\mathbf3&0&0&-1&1&6&\mathbf2\end{array}$$`,
  R`$x_1$ entre, $y_3$ sort.`,
  R`$$\def\arraystretch{1.35}\begin{array}{c|ccccc|c}f&0&0&0&-\frac32&-1&-36\\y_1&0&0&1&\frac13&-\frac13&2\\x_2&0&1&0&\frac12&0&6\\x_1&1&0&0&-\frac13&\frac13&2\end{array}$$`,
  R`Plus de coefficient $>0$ : optimum $x=(2,6)$, valeur **36**. Dual : $u=(0,\frac32,1)$, et $12\cdot\frac32+18\cdot1=36$. ✓`]]},
 {id:'nonlineaire',h:'Non linéaire : les méthodes',m:[
  [R`*Mettre sous la forme $\frac12x^\top Ax+b^\top x+c$`,[R`Diagonale de $A$ : **2 fois** le coefficient de $x_i^2$.`,R`Hors diagonale : le coefficient de $x_ix_j$, des deux côtés.`,R`$b$ : les coefficients de degré 1. $c$ : la constante.`],R`$\nabla f=Ax+b$ et $\nabla^2f=A$. Si $A\succ0$ : minimum global unique en $A\hat x=-b$.`],
  [R`*Convexité`,[R`Calcule $\nabla^2f$.`,R`En 2D : $\succ0$ si $a_{11}>0$ et $\det>0$ ; $\succeq0$ si $a_{11}\ge0$, $a_{22}\ge0$ et $\det\ge0$.`,R`$\nabla^2f\succeq0$ partout $\iff f$ convexe. $\succ0$ partout $\Rightarrow$ strictement convexe.`],R`Convexe : somme à coefficients positifs de convexes, max de convexes, $g\circ f$ avec $g$ convexe **croissante** et $f$ convexe.`],
  [R`*Sans contrainte`,[R`Résous $\nabla f=0$. Factorise, ne divise jamais par une variable.`,R`Hessienne en **chaque** point critique.`,R`$\det>0$ et $\partial^2_{11}f>0$ : min local. $\det>0$ et $\partial^2_{11}f<0$ : max local. $\det<0$ : point selle. $\det=0$ : on ne sait pas, étude directe.`],R`« $f$ est convexe, donc tout point critique est un minimum **global**. »`],
  [R`*Lagrange, contraintes $h_i(x)=0$`,[R`Vérifie que le point est régulier : $\nabla h_i$ indépendants (une contrainte : $\nabla h\ne0$).`,R`$L=f+\sum\lambda_ih_i$. Résous $\nabla_xL=0$ et $h=0$.`,R`Conclus : domaine compact, compare les valeurs. Ou $f$ convexe et $h$ affine : minimum global. Ou second ordre : signe de $y^\top\nabla^2_{xx}L\,y$ pour les $y\ne0$ tels que $\nabla h_i^\top y=0$.`],R`Exemple : $\min x^2+y^2$ avec $x+2y=5$. $2x+\lambda=0$, $2y+2\lambda=0$ : $y=2x$, donc $(1,2)$, valeur 5.`],
  [R`*KKT, $\min f$ avec $g_i(x)\le0$`,[R`Mets tout sous la forme $\min$ et $g_i\le0$.`,R`$\nabla f+\sum\lambda_i\nabla g_i=0$ ; $g_i\le0$ ; $\lambda_i\ge0$ ; $\lambda_ig_i=0$.`,R`Fais des cas : $\lambda_i=0$ **ou** $g_i=0$.`,R`Rejette si $\lambda_i<0$ ou si une contrainte est violée.`,R`$f$ et $g_i$ convexes : minimum **global**. Sinon, second ordre.`],R`Exemple : $\min x^2+y^2$ avec $x+y\ge2$. $g=2-x-y$. $\lambda=0$ donne $(0,0)$, rejeté. $g=0$ : $(1,1)$, $\lambda=2\ge0$. Tout est convexe : minimum global, valeur 2.`]]},
 {id:'formules',h:'Formules',f:[
  R`*$\nabla(b^\top x)=b$ ; $\nabla(\frac12x^\top Ax)=Ax$ si $A$ symétrique ; $\nabla(x^\top Mx)=(M+M^\top)x$ ; $\nabla\|x\|^2=2x$.`,
  R`*Moindres carrés, $\min\|Ax-b\|^2$ : $A^\top A\hat x=A^\top b$.`,
  R`Convexe : $f(tx+(1-t)y)\le tf(x)+(1-t)f(y)$. Au-dessus de ses tangentes : $f(y)\ge f(x)+\nabla f(x)^\top(y-x)$.`,
  R`Inverse 2×2 : $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.`]},
 {id:'pieges',h:'Pièges',p:[
  R`*Ratio avec $a\le0$ : on l'ignore.`,
  R`*$\max f=-\min(-f)$ : change le signe de la valeur à la fin.`,
  R`*KKT : $\lambda\ge0$ n'est vrai qu'avec la convention $\min$ et $g\le0$. Pour Lagrange, $\lambda$ a n'importe quel signe.`,
  R`*Un problème concret : écris « Soit $x_1$ le nombre de… » avec l'unité.`,
  R`Point critique ne veut pas dire minimum.`]}
]},
/* ============================================================ DATA */
data:{a4:'Je ne connais pas les documents autorisés : demande à ton prof, et s\'il y a une partie sur machine.', s:[
 {id:'reflexes',h:'Tu vois ça, tu fais ça',r:[
  [R`*1 variable quantitative`,R`Moyenne, médiane, quartiles, écart-type. Histogramme ou boîte à moustaches.`],
  [R`*1 variable qualitative`,R`Effectifs, fréquences. Diagramme en barres.`],
  [R`*Quantitative × quantitative`,R`Nuage de points, $r$, droite de régression, $R^2$.`],
  [R`*Quantitative × qualitative`,R`Boîtes côte à côte, variance inter et intra, $\eta^2$.`],
  [R`*Qualitative × qualitative`,R`Tableau croisé, profils, khi-deux.`],
  [R`*Beaucoup de variables quantitatives`,R`ACP.`],
  [R`*« Faire des groupes »`,R`k-means si tu connais $k$, CAH pour le choisir.`]]},
 {id:'methodes',h:'Les méthodes',m:[
  [R`*Valeurs atypiques (Tukey)`,[R`IQR $=Q_3-Q_1$.`,R`Atypique si hors de $[Q_1-1{,}5\,\text{IQR}\ ;\ Q_3+1{,}5\,\text{IQR}]$.`],R`Moyenne $>$ médiane : distribution étalée vers la droite.`],
  [R`*Droite de régression $\hat y=\hat ax+\hat b$`,[R`$c_{xy}=\frac1n\sum x_iy_i-\bar x\bar y$.`,R`$\hat a=\frac{c_{xy}}{s_x^2}$, puis $\hat b=\bar y-\hat a\bar x$.`,R`$r=\frac{c_{xy}}{s_xs_y}$ et $R^2=r^2$.`],R`« Le modèle explique $R^2\times100$ % de la variance de $y$. Quand $x$ augmente de 1, $y$ varie en moyenne de $\hat a$. »`],
  [R`*Rapport de corrélation $\eta^2$`,[R`Inter : $\frac1n\sum n_k(\bar y_k-\bar y)^2$.`,R`Intra : $\frac1n\sum n_ks_k^2$.`,R`$\eta^2=\frac{\text{inter}}{\text{inter}+\text{intra}}$, entre 0 et 1.`],R`« Le groupe explique $\eta^2\times100$ % de la variance. »`],
  [R`*Khi-deux`,[R`Effectifs théoriques : $t_{ij}=\frac{\text{total ligne}\times\text{total colonne}}n$.`,R`$\chi^2=\sum\frac{(n_{ij}-t_{ij})^2}{t_{ij}}$.`,R`ddl $=(\text{lignes}-1)(\text{colonnes}-1)$, compare au seuil.`,R`Vérifie $t_{ij}\ge5$, sinon regroupe.`],R`$\chi^2>$ seuil : « On rejette l'indépendance au risque de 5 %, les deux variables sont liées. »`],
  [R`*Lire une ACP`,[R`Nombre d'axes : valeurs propres $>1$, coude, ou 70 à 80 % d'inertie cumulée.`,R`Cercle : ne lis que les flèches **proches du bord**.`,R`Même direction : corrélées. Opposées : corrélées négativement. Angle droit : non corrélées.`,R`Nomme chaque axe avec les variables qui y contribuent le plus.`,R`Individus : cos² pour la qualité, contribution pour l'influence (repère $\frac{100}n$ %).`],R`« L'axe 1 oppose … à … . L'individu … est à droite, donc il a des valeurs élevées de … »`],
  [R`*k-means à la main`,[R`Place les centres de départ.`,R`Affecte chaque point au centre le plus proche.`,R`Recalcule les centres : la moyenne de chaque groupe.`,R`Recommence jusqu'à ce que rien ne change.`],R`$R^2=\frac{I_{\text{inter}}}{I_{\text{totale}}}$, choisis $k$ au coude.`],
  [R`*CAH à la main`,[R`Tableau des distances.`,R`Fusionne les deux groupes les plus proches, note la hauteur.`,R`Mets à jour les distances. Lien minimum : la plus petite. Lien maximum : la plus grande.`,R`Coupe le dendrogramme là où les branches sont les plus longues.`],'']]},
 {id:'formules',h:'Formules',f:[
  R`*$\bar x=\frac1n\sum n_ix_i$ ; $s^2=\frac1n\sum n_ix_i^2-\bar x^2$ ; $z=\frac{x-\bar x}s$.`,
  R`*$y=ax+b$ : $\bar y=a\bar x+b$, $s_y=|a|s_x$.`,
  R`*Seuils du khi-deux à 5 % : ddl 1 : 3,84 ; 2 : 5,99 ; 3 : 7,81 ; 4 : 9,49 ; 5 : 11,07 ; 6 : 12,59.`,
  R`ACP normée à $p$ variables : $\sum\lambda=p$ ; part de l'axe $k$ : $\frac{\lambda_k}p$ ; coordonnée d'une variable $=r(X_j,c_k)$.`,
  R`Inertie : $I_{\text{totale}}=I_{\text{inter}}+I_{\text{intra}}$. Classes inégales : histogramme en densité, $\frac{\text{effectif}}{\text{amplitude}}$.`,
  R`Nuage courbé en puissance : passe en log-log, $\ln y=\ln A+b\ln x$.`]},
 {id:'r',h:'Les commandes R',c:[
  ['*Lire et regarder',R`d <- read.table("f.csv", header=TRUE, sep=";", dec=",")
str(d); summary(d); dim(d)
d$g <- as.factor(d$g)
subset(d, x > 10)`],
  ['*Croiser deux variables',R`plot(d$x, d$y); cor(d$x, d$y)
m <- lm(y ~ x, data=d); summary(m); abline(m)
predict(m, data.frame(x=12))
boxplot(y ~ g, data=d)
tab <- table(d$a, d$b); prop.table(tab, 1)
chisq.test(tab)`],
  ['*ACP et groupes',R`library(FactoMineR)
res <- PCA(d, quali.sup=1)
res$eig; res$var$cos2; res$ind$contrib
km <- kmeans(scale(X), 3, nstart=20)
h <- hclust(dist(scale(X)), "ward.D2")
plot(h); cutree(h, 3)`]]},
 {id:'pieges',h:'Pièges',p:[
  R`*Corrélation ne veut pas dire cause.`,
  R`*$r$ proche de 0 : pas de lien **linéaire**. Il peut y en avoir un autre.`,
  R`*{{var()}} et {{sd()}} de R divisent par $n-1$, pas par $n$.`,
  R`*Variables d'unités différentes : centre et réduis avant une ACP ou des k-means.`,
  R`Ne prédis pas en dehors des valeurs de $x$ observées.`]}
]},
/* ============================================================ C */
prog:{a4:'Prof nouveau, pas d\'annale : demande-lui si une feuille est autorisée. Sinon, entraîne-toi à réécrire ces codes de mémoire.', s:[
 {id:'reflexes',h:'Tu vois ça, tu fais ça',r:[
  [R`*« Qu'affiche ce programme ? »`,R`Tableau : une colonne par variable, une ligne par instruction. Commence au {{main}}.`],
  [R`*La fonction doit **modifier** une variable`,R`Paramètre {{int *p}}, appel avec {{&x}}, et {{*p = …}} dedans.`],
  [R`*Renvoyer **deux** résultats`,R`Un par {{return}}, l'autre par pointeur.`],
  [R`*Un tableau en paramètre`,R`Passe aussi sa taille. {{const}} si tu ne le modifies pas.`],
  [R`*Taille connue seulement à l'exécution`,R`{{malloc}}, tester {{NULL}}, puis {{free}}.`],
  [R`*La fonction change la **tête** d'une liste`,R`Paramètre {{Noeud **tete}}.`],
  [R`*Tableau **trié**, chercher une valeur`,R`Dichotomie, $\Theta(\log n)$.`],
  [R`« Complexité ? »`,R`Boucles à la suite : on additionne. Imbriquées : on multiplie. ×2 ou ÷2 à chaque tour : $\log n$.`]]},
 {id:'bases',h:'Bases',f:[
  R`*{{printf}} : {{%d}} int, {{%.2f}} double, {{%c}} char, {{%s}} chaîne. {{scanf}} : {{%d}} int, {{%lf}} double, avec {{&}}.`,
  R`*{{7 / 2}} vaut 3, {{7 / 2.0}} vaut 3.5, {{7 % 2}} vaut 1. {{=}} range, {{==}} compare. {{&&}} et, {{||}} ou, {{!}} non.`,
  R`*{{&x}} : l'adresse de x. {{*p}} : la case pointée. {{p = &y}} change la flèche, {{*p = 5}} change la valeur.`,
  R`*{{t[i]}} est {{*(t + i)}}. {{s.champ}} avec une structure, {{p->champ}} avec un pointeur.`,
  R`{{static}} dans une fonction : la variable garde sa valeur d'un appel à l'autre. Une variable locale masque la globale du même nom.`,
  R`Compiler : {{gcc -Wall -Wextra -std=c17 f.c -o f -lm}}. Étapes : prétraitement, compilation, assemblage, édition de liens.`]},
 {id:'codes',h:'Les codes à connaître',c:[
  ['*Le squelette',R`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 1;
    printf("%d\n", n);
    return 0;
}`],
  ['*Échanger deux variables',R`void echanger(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}   /* appel : echanger(&x, &y); */`],
  ['*Somme et maximum d\'un tableau',R`int somme(const int t[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += t[i];
    return s;
}
int maximum(const int t[], int n) {
    int m = t[0];
    for (int i = 1; i < n; i++)
        if (t[i] > m) m = t[i];
    return m;
}`],
  ['*Recherche dichotomique (tableau trié)',R`int dicho(const int t[], int n, int x) {
    int g = 0, d = n - 1;
    while (g <= d) {
        int m = g + (d - g) / 2;
        if (t[m] == x) return m;
        if (t[m] < x) g = m + 1;
        else d = m - 1;
    }
    return -1;
}`],
  ['*Tableau dynamique',R`int *t = malloc(n * sizeof *t);
if (t == NULL) return 1;
/* ... utiliser t[i] ... */
free(t);
t = NULL;`],
  ['*Liste chaînée : type, insertion, parcours',R`typedef struct Noeud {
    int valeur;
    struct Noeud *suivant;
} Noeud;

void inserer_tete(Noeud **tete, int v) {
    Noeud *n = malloc(sizeof *n);
    if (n == NULL) return;
    n->valeur = v;
    n->suivant = *tete;
    *tete = n;
}
void afficher(const Noeud *c) {
    while (c != NULL) {
        printf("%d ", c->valeur);
        c = c->suivant;
    }
    printf("\n");
}`],
  ['*Supprimer une valeur, tout libérer',R`void supprimer(Noeud **tete, int v) {
    Noeud *c = *tete, *prec = NULL;
    while (c != NULL && c->valeur != v) {
        prec = c;
        c = c->suivant;
    }
    if (c == NULL) return;
    if (prec == NULL) *tete = c->suivant;
    else prec->suivant = c->suivant;
    free(c);
}
void liberer(Noeud **tete) {
    while (*tete != NULL) {
        Noeud *s = (*tete)->suivant;
        free(*tete);
        *tete = s;
    }
}`],
  ['*Tri par insertion',R`void tri_insertion(int t[], int n) {
    for (int i = 1; i < n; i++) {
        int x = t[i], j = i - 1;
        while (j >= 0 && t[j] > x) {
            t[j + 1] = t[j];
            j--;
        }
        t[j + 1] = x;
    }
}`],
  ['Tri par sélection',R`void tri_selection(int t[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int min = i;
        for (int j = i + 1; j < n; j++)
            if (t[j] < t[min]) min = j;
        echanger(&t[i], &t[min]);
    }
}`],
  ['Tri à bulles',R`void tri_bulles(int t[], int n) {
    int echange = 1;
    for (int i = n - 1; i > 0 && echange; i--) {
        echange = 0;
        for (int j = 0; j < i; j++)
            if (t[j] > t[j + 1]) {
                echanger(&t[j], &t[j + 1]);
                echange = 1;
            }
    }
}`],
  ['*Récursivité',R`int fact(int n) {
    if (n <= 1) return 1;      /* cas de base */
    return n * fact(n - 1);    /* plus petit */
}`]]},
 {id:'pseudo',h:'Pseudo-code',c:[['*La forme attendue',R`ALGORITHME Moyenne
VARIABLES n, i : entiers ; x, s : reels
DEBUT
  Lire n
  s <- 0
  POUR i DE 1 A n FAIRE
    Lire x
    s <- s + x
  FIN POUR
  SI n > 0 ALORS Afficher s / n
  FIN SI
FIN`]]},
 {id:'complexite',h:'Complexité',t:{e:1,h:['Algorithme','Meilleur','Pire','Stable ?'],r:[
  ['Dichotomie',R`$\Theta(1)$`,R`$\Theta(\log n)$`,''],
  ['Bulles (avec arrêt)',R`$\Theta(n)$`,R`$\Theta(n^2)$`,'oui'],
  ['Sélection',R`$\Theta(n^2)$`,R`$\Theta(n^2)$`,'non'],
  ['Insertion',R`$\Theta(n)$`,R`$\Theta(n^2)$`,'oui'],
  ['Fusion',R`$\Theta(n\log n)$`,R`$\Theta(n\log n)$`,R`oui, mais $\Theta(n)$ de mémoire`],
  ['Liste : insérer en tête',R`$\Theta(1)$`,R`$\Theta(1)$`,''],
  ['Liste : chercher',R`$\Theta(1)$`,R`$\Theta(n)$`,'']]}},
 {id:'structures',h:'Piles, files, récurrences',f:[
  R`*Pile : dernier arrivé, premier sorti. Tout se fait en tête. File : premier arrivé, premier sorti. On ajoute en queue, on retire en tête.`,
  R`*Teste toujours trois cas : liste vide, un seul élément, plusieurs.`,
  R`$T(n)=T(n-1)+c$ donne $\Theta(n)$ ; $T(n)=T(n/2)+c$ donne $\Theta(\log n)$ ; $T(n)=2T(n/2)+cn$ donne $\Theta(n\log n)$.`]},
 {id:'pieges',h:'Relis ta copie pour ça',p:[
  R`*Un {{;}} après chaque instruction, pas après {{if (…)}} ni {{for (…)}}.`,
  R`*Chaque variable est déclarée, avec le bon type, et initialisée.`,
  R`*{{&}} dans {{scanf}}, {{%lf}} pour un double, {{\n}} dans {{printf}}.`,
  R`*Boucle : {{i < n}} et pas {{i <= n}}. {{t[n]}} n'existe pas.`,
  R`*Lis {{suivant}} **avant** de faire {{free}}.`,
  R`Compare deux chaînes avec {{strcmp(a, b) == 0}}, pas {{==}}. Prévois une case pour {{'\0'}}.`,
  R`Ne renvoie jamais l'adresse d'une variable locale.`]}
]},
/* ============================================================ SQL */
sql:{a4:'Écrite sans ton cours de BDD : vérifie les notations du MCD avec ton prof, et demande les documents autorisés.', s:[
 {id:'reflexes',h:'La phrase te donne la requête',r:[
  [R`*« pour **chaque** … »`,R`{{GROUP BY}}`],
  [R`*Condition sur une **ligne**`,R`{{WHERE}}`],
  [R`*Condition sur un **total**, une moyenne`,R`{{HAVING}}`],
  [R`*« y compris ceux qui n'ont pas de … »`,R`{{LEFT JOIN}}, et {{COUNT(colonne)}} au lieu de {{COUNT(*)}}`],
  [R`*« ceux qui n'ont **aucun** … »`,R`{{NOT EXISTS (…)}} ou {{LEFT JOIN … WHERE … IS NULL}}`],
  [R`*« plus que la moyenne »`,R`{{> (SELECT AVG(…) FROM …)}}`],
  [R`*« ceux qui ont **tous** les … »`,R`{{HAVING COUNT(*) = (SELECT COUNT(*) FROM …)}}`],
  [R`« sans doublon »`,R`{{DISTINCT}}`],
  [R`« n'est pas renseigné »`,R`{{IS NULL}}, jamais {{= NULL}}`]]},
 {id:'conception',h:'MCD, MLD, 3FN',m:[
  [R`*Poser une cardinalité`,[R`Place-toi sur l'entité : « **un** étudiant participe au minimum … et au maximum … fois ».`,R`Minimum 0 ou 1 : facultatif ou obligatoire. Maximum 1 ou n.`],''],
  [R`*Du MCD aux tables`,[R`Une entité devient une table, son identifiant la clé primaire.`,R`**Max 1 d'un côté, max n de l'autre** : la clé du côté n va dans la table du côté 1, en clé étrangère.`,R`**Max n des deux côtés** : nouvelle table, avec les deux clés comme clé primaire, et les propriétés de l'association.`],R`Etudiant(id_etu, nom, #id_promo) ; Inscription(#id_etu, #id_cours, note)`],
  [R`*Trouver la clé`,[R`Prends les attributs qui ne sont **jamais à droite** d'une flèche.`,R`Calcule leur fermeture : tout ce qu'on en déduit.`,R`Si tu as tous les attributs, c'est la clé. Sinon, ajoute le minimum.`],''],
  [R`*Normaliser jusqu'en 3FN`,[R`**1FN** : une seule valeur par case.`,R`**2FN** : rien ne dépend d'un **morceau** de la clé. Sinon, sors ce morceau dans une table.`,R`**3FN** : rien ne dépend d'un attribut **non clé**. Sinon, sors-le aussi, et garde-le en clé étrangère.`],R`« La clé, toute la clé, rien que la clé. »`]]},
 {id:'requetes',h:'Les modèles de requêtes',c:[
  ['*L\'ordre d\'écriture',R`SELECT   colonnes, AVG(note)
FROM     A JOIN B ON A.id = B.id
WHERE    condition sur les lignes
GROUP BY colonnes
HAVING   condition sur les groupes
ORDER BY colonne DESC;`],
  ['*Jointure de trois tables',R`SELECT e.nom, c.intitule, i.note
FROM Etudiant e
JOIN Inscription i ON i.id_etu = e.id_etu
JOIN Cours c ON c.id_cours = i.id_cours
WHERE i.note >= 14;`],
  ['*Compter, y compris les zéros',R`SELECT e.nom, COUNT(i.id_cours) AS nb
FROM Etudiant e
LEFT JOIN Inscription i ON i.id_etu = e.id_etu
GROUP BY e.id_etu, e.nom;`],
  ['*Regrouper et filtrer',R`SELECT id_etu, AVG(note) AS moyenne
FROM Inscription
GROUP BY id_etu
HAVING AVG(note) >= 12;`],
  ['*Au-dessus de la moyenne',R`SELECT id_etu, note
FROM Inscription
WHERE note > (SELECT AVG(note) FROM Inscription);`],
  ['*Ceux qui n\'ont aucun…',R`SELECT e.nom FROM Etudiant e
WHERE NOT EXISTS (
  SELECT * FROM Inscription i
  WHERE i.id_etu = e.id_etu);`],
  ['Le meilleur de chaque groupe',R`SELECT i.id_cours, i.id_etu, i.note
FROM Inscription i
WHERE i.note = (SELECT MAX(j.note)
  FROM Inscription j
  WHERE j.id_cours = i.id_cours);`],
  ['*Ceux qui ont tous les cours',R`SELECT id_etu FROM Inscription
GROUP BY id_etu
HAVING COUNT(*) = (SELECT COUNT(*) FROM Cours);`],
  ['Créer une table',R`CREATE TABLE Inscription (
  id_etu   INTEGER REFERENCES Etudiant(id_etu),
  id_cours INTEGER REFERENCES Cours(id_cours),
  note     DECIMAL(4,2) CHECK (note BETWEEN 0 AND 20),
  PRIMARY KEY (id_etu, id_cours)
);`],
  ['Modifier',R`INSERT INTO Promo (id_promo, libelle) VALUES (4, 'ING3');
UPDATE Inscription SET note = 12 WHERE id_etu = 2 AND id_cours = 1;
DELETE FROM Promo WHERE id_promo = 4;`]]},
 {id:'formules',h:'À savoir',f:[
  R`*Ordre d'**exécution** : FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.`,
  R`*{{COUNT(*)}} compte les lignes, {{COUNT(col)}} ignore les NULL, comme {{AVG}}.`,
  R`{{LIKE 'B%'}} : commence par B. {{'_n%'}} : n en deuxième lettre. {{BETWEEN a AND b}} : bornes comprises. {{IN (…)}} : dans la liste.`,
  R`Algèbre : $\sigma$ choisit les lignes, $\pi$ les colonnes, $\bowtie$ joint, $\div$ « tous les ».`]},
 {id:'pieges',h:'Pièges',p:[
  R`*Toute colonne du {{SELECT}} qui n'est pas dans un {{COUNT}}, {{AVG}}… doit être dans le {{GROUP BY}}.`,
  R`*{{NOT IN}} avec un NULL dans la liste ne renvoie **rien**. Préfère {{NOT EXISTS}}.`,
  R`*{{WHERE AVG(note) > 10}} est interdit : c'est {{HAVING}}.`,
  R`*Une jointure sans {{ON}} multiplie toutes les lignes entre elles.`,
  R`Pas de clé étrangère dans un MCD, ni de donnée calculable (âge, moyenne).`]}
]}
};
}
