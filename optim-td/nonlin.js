/* =========================================================
   OPTIMISATION NON LINÉAIRE
   ========================================================= */
Object.assign(C, {
  n_quad:{k:'Forme quadratique', t:R`Forme quadratique, matrices positives`, b:[
    R`$f(x)=c+b^\top x+\frac12x^\top Ax$ avec $A$ symétrique. $A\succeq0$ (semi-définie positive) si $x^\top Ax\ge0$ pour tout $x$ ; $A\succ0$ (définie positive) si $x^\top Ax>0$ pour tout $x\neq0$.`,
    R`$A\succeq0\iff$ toutes les valeurs propres $\lambda_i\ge0$ ; $A\succ0\iff\lambda_i>0$. Critère de Sylvester : $A\succ0\iff$ tous les mineurs principaux dominants sont $>0$.`]},
  n_quadmin:{k:'Théorème (optimum de forme quadratique)', t:R`Minimum d'une forme quadratique`, b:[
    R`Si $A\succ0$, le vecteur unique $\hat x$ tel que $A\hat x=-b$ réalise le minimum de $f$ sur $\R^n$ : $f(x)-f(\hat x)=\frac12(x-\hat x)^\top A(x-\hat x)\ge0$.`]},
  n_grad:{k:'Rappels de calcul différentiel', t:R`Gradient et hessienne`, b:[
    R`$\nabla f=\big(\frac{\partial f}{\partial x_1},\dots,\frac{\partial f}{\partial x_n}\big)^\top$ ; $H_f=\nabla^2f=\big(\frac{\partial^2f}{\partial x_i\partial x_j}\big)_{ij}$. Pour une forme quadratique : $\nabla f(x)=Ax+b$ et $\nabla^2f(x)=A$.`]},
  n_conv:{k:'Convexité', t:R`Ensemble et fonction convexes`, b:[
    R`$K$ est convexe si $\lambda x+(1-\lambda)y\in K$ pour tous $x,y\in K$, $\lambda\in[0,1]$. Une intersection de convexes est convexe ; une réunion, en général non.`,
    R`$f$ est convexe si $f(\alpha x+(1-\alpha)y)\le\alpha f(x)+(1-\alpha)f(y)$ ; strictement convexe si l'inégalité est stricte pour $x\neq y$ ; concave si $-f$ est convexe. Toute combinaison à coefficients positifs de fonctions convexes est convexe.`]},
  n_convcar:{k:'Caractérisations de la convexité', t:R`Par la dérivée, le gradient, la hessienne`, b:[
    R`Sur $\R$, $f$ deux fois dérivable : $f$ convexe $\iff f''\ge0$.`,
    R`$f$ différentiable : $f$ convexe $\iff f(y)\ge f(x)+\nabla f(x)^\top(y-x)$ pour tous $x,y$ (la courbe est au-dessus de ses tangentes).`,
    R`$f\in C^2$ : convexe $\iff\nabla^2f(x)\succeq0$ partout ; si $\nabla^2f(x)\succ0$ partout, $f$ est strictement convexe. Forme quadratique : convexe $\iff A\succeq0$, strictement convexe $\iff A\succ0$.`]},
  n_exist:{k:'Existence et unicité', t:R`Compact, coercive, strictement convexe`, b:[
    R`$K$ compact (fermé borné) et $f$ continue : $\min_Kf$ est atteint. $f$ continue sur $\R^n$ et coercive ($f(x)\to+\infty$ quand $\|x\|\to\infty$) : $\min f$ est atteint.`,
    R`$f$ strictement convexe sur $K$ convexe : le minimum, s'il existe, est unique.`]},
  n_cn:{k:'Optimisation sans contraintes', t:R`Conditions d'optimalité`, b:[
    R`Point critique : $\nabla f(x^*)=0$. Condition nécessaire : un minimum de $f$ différentiable sur $\R^n$ est un point critique.`,
    R`Cas convexe : si $f$ est convexe et $\nabla f(\hat x)=0$, alors $\hat x$ est un minimum **global**.`]},
  n_2nd:{k:'Critères du second ordre', t:R`Nature d'un point critique`, b:[
    R`Soit $x$ un point critique de $f\in C^2$. 1) $H_f(x)$ définie positive : minimum local. 2) Définie négative : maximum local. 3) Non définie (valeurs propres de signes opposés) : point selle. 4) Seulement semi-définie : on ne peut pas conclure au second ordre.`]},
  n_reg:{k:'Contraintes d\'égalité', t:R`Point régulier et plan tangent`, b:[
    R`(PCE) : $\min f(x)$ sous $h_1(x)=\dots=h_p(x)=0$. $\hat x$ est régulier si $h(\hat x)=0$ et si les vecteurs $\nabla h_i(\hat x)$ sont linéairement indépendants.`,
    R`En un point régulier, le plan tangent est $T(\hat x)=\ker\big(\nabla h(\hat x)^\top\big)=\{y\ :\ \nabla h_i(\hat x)^\top y=0\ \forall i\}$.`]},
  n_lag:{k:'Théorème de Lagrange', t:R`Multiplicateurs de Lagrange`, b:[
    R`Lagrangien : $L(x,\lambda)=f(x)+\sum_{i=1}^p\lambda_ih_i(x)$. Si $\hat x$ est un point régulier solution de (PCE), il existe un unique $\lambda\in\R^p$ tel que $\nabla f(\hat x)+\sum\lambda_i\nabla h_i(\hat x)=0$.`]},
  n_lag2:{k:'Condition suffisante du 2nd ordre (égalités)', t:R`Min ou max local sous contraintes d'égalité`, b:[
    R`Si $h(\hat x)=0$, $\nabla_xL(\hat x,\lambda)=0$ et $y^\top\nabla^2_{xx}L(\hat x,\lambda)y>0$ pour tout $y\in T(\hat x)$, $y\neq0$ : $\hat x$ est un minimum local ($<0$ : maximum local).`]},
  n_kkt:{k:'Contraintes d\'inégalité', t:R`Contraintes saturées, point régulier, cône tangent`, b:[
    R`(PCI) : $\min f(x)$ sous $g_i(x)\le0$. Contraintes saturées : $I(\hat x)=\{i\ :\ g_i(\hat x)=0\}$. $\hat x$ est régulier si les $\nabla g_i(\hat x)$, $i\in I(\hat x)$, sont linéairement indépendants.`,
    R`En un point régulier, le cône tangent est $C(\hat x)=\{y\ :\ \nabla g_i(\hat x)^\top y\le0,\ i\in I(\hat x)\}$.`]},
  n_kkt1:{k:'Théorème de Kuhn-Tucker', t:R`Conditions KKT (1er ordre)`, b:[
    R`Si $\hat x$ est un point régulier solution de (PCI), il existe un unique $\lambda\in\R^m$ tel que $$\nabla f(\hat x)+\sum_{i=1}^m\lambda_i\nabla g_i(\hat x)=0,\qquad\lambda_i\ge0,\qquad\lambda_ig_i(\hat x)=0$$ Un point vérifiant ces conditions est un point stationnaire.`]},
  n_kktsuff:{k:'Conditions suffisantes (inégalités)', t:R`Convexité ou second ordre`, b:[
    R`1er ordre : si $\hat x$ vérifie KKT, $f$ convexe et les $g_i$ convexes, alors $\hat x$ est un minimum **global**.`,
    R`2nd ordre : si KKT est vérifié et $y^\top\nabla^2_{xx}L(\hat x,\hat\lambda)y>0$ pour tout $y\neq0$ de $T^+(\hat x)$, plan tangent à $S^+=\{g_i(x)=0,\ i\in I(\hat x),\ \lambda_i>0\}$, alors $\hat x$ est un minimum local.`]}
});

Object.assign(CL, {
  quad:{nom:R`Formes quadratiques et matrices positives`, f:['n_quad','n_grad','n_quadmin'],
    intu:R`Une forme quadratique, c'est la « parabole » en dimension $n$. Le signe de la matrice $A$ dit si c'est une **cuvette** ($A\succ0$), un **dôme** ($A\prec0$) ou une **selle** de cheval (signes mélangés).`,
    clair:R`Repérer $A$ : $A_{ii}=$ 2 × coefficient de $x_i^2$ ; $A_{ij}=$ coefficient de $x_ix_j$ (à cause du $\frac12$). En dimension 2 : $A\succ0\iff a_{11}>0$ et $\det A>0$ (Sylvester).`,
    ex:R`$f=x_1^2+x_1x_2+\frac12x_2^2$ : $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, $\det=1>0$, donc $A\succ0$.`,
    piege:R`Le coefficient de $x_1x_2$ se met **une seule fois** dans $A_{12}$ et dans $A_{21}$, pas divisé par 2.`},
  convexe:{nom:R`Convexité : la propriété qui sauve tout`, f:['n_conv','n_convcar'],
    intu:R`Une fonction convexe, c'est un **bol** : la corde entre deux points est au-dessus de la courbe, et il n'y a **aucun faux minimum local**. En ML, les moindres carrés ou la régression logistique sont convexes : la solution trouvée est la bonne.`,
    clair:R`Pour prouver la convexité : 1) hessienne semi-définie positive partout (le plus rapide) ; 2) somme à coefficients positifs de fonctions convexes ; 3) composée $g\circ f$ avec $f$ convexe et $g$ convexe **croissante** ; 4) la définition, pour les fonctions non dérivables comme $|x|$.`,
    piege:R`Strictement convexe donne l'**unicité** du minimum, pas son existence. Exemple : $e^x$ est strictement convexe mais n'a pas de minimum.`},
  existence:{nom:R`Existence et unicité d'un minimum`, f:['n_exist'],
    intu:R`**Existence** : soit on est enfermé dans une boîte fermée bornée (compact), soit $f$ « remonte » à l'infini (coercive), et dans les deux cas le fond existe. **Unicité** : un bol strictement convexe n'a qu'un seul fond.`,
    clair:R`Coercivité d'une quadratique : elle est coercive dès que $A\succ0$. Pour une contrainte, montrer que l'ensemble est fermé (défini par des inégalités larges de fonctions continues) et borné.`},
  sanscontraintes:{nom:R`Optimisation sans contraintes`, f:['n_cn','n_2nd'],
    intu:R`Au fond d'une vallée, le sol est **plat** : $\nabla f=0$. Ensuite la courbure (la hessienne) dit si c'est un creux, une bosse ou un col.`,
    clair:R`Recette : 1) résoudre $\nabla f=0$ ; 2) calculer $H_f$ en chaque point critique ; 3) en dimension 2 : $\det H>0$ et $\partial^2_{11}f>0$ : minimum local ; $\det H>0$ et $\partial^2_{11}f<0$ : maximum local ; $\det H<0$ : selle ; $\det H=0$ : étudier à la main. 4) Si $f$ est convexe, un point critique est un minimum **global**.`,
    piege:R`$\det H=0$ ne veut pas dire « pas d'extremum » : il faut étudier $f$ directement (exemple : $-x_1^4-x_2^4$).`},
  lagrange:{nom:R`Contraintes d'égalité : Lagrange`, f:['n_reg','n_lag','n_lag2'],
    intu:R`Tu marches sur un chemin $h(x)=0$ et tu cherches le point le plus bas. Là, la ligne de niveau de $f$ est **tangente** au chemin : $\nabla f$ et $\nabla h$ sont alignés, $\nabla f=-\lambda\nabla h$. Le multiplicateur $\lambda$ est le **prix** de la contrainte : de combien l'optimum bouge si on la desserre un peu.`,
    clair:R`Recette : 1) écrire $L=f+\sum\lambda_ih_i$ ; 2) résoudre $\nabla_xL=0$ et $h=0$ (système de $n+p$ équations) ; 3) vérifier la régularité ; 4) nature : plan tangent $T=\ker\nabla h^\top$, puis signe de $y^\top\nabla^2_{xx}L\,y$ sur $T$. Avec des contraintes linéaires simples, la **substitution** est souvent plus rapide.`,
    piege:R`La hessienne à tester est celle de $L$ (avec les $\lambda$), et seulement sur le plan tangent, pas sur tout $\R^n$.`},
  kkt:{nom:R`Contraintes d'inégalité : KKT`, f:['n_kkt','n_kkt1','n_kktsuff'],
    intu:R`Chaque contrainte est un **mur**. Soit on est loin du mur (contrainte non saturée) : elle ne sert à rien, $\lambda_i=0$. Soit on est collé au mur : il nous **pousse** vers l'intérieur, $\lambda_i\ge0$. La relation $\lambda_ig_i=0$ dit exactement ça.`,
    clair:R`Recette : 1) mettre les contraintes sous la forme $g_i\le0$ ; 2) contraintes saturées et régularité ; 3) écrire $\nabla f+\sum\lambda_i\nabla g_i=0$, $\lambda_i\ge0$, $\lambda_ig_i=0$, et faire des cas (chaque contrainte active ou non) ; 4) conclure : $f$ et $g_i$ convexes $\Rightarrow$ minimum global ; sinon, second ordre sur $T^+$.`,
    piege:R`Le signe : pour un **min** avec $g\le0$, on veut $\lambda\ge0$. Un $\lambda<0$ veut dire que le point n'est pas un minimum.`}
});

var GN = [
  {n:7, short:'Partie A', title:'Convexité et formes quadratiques', hero:'#6d28d9'},
  {n:8, short:'Partie B', title:'Sans contraintes', hero:'#0f766e'},
  {n:9, short:'Partie C', title:'Contraintes d\'égalité (Lagrange)', hero:'#1d4ed8'},
  {n:10, short:'Partie D', title:'Contraintes d\'inégalité (KKT)', hero:'#c2410c'},
  {n:11, short:'Annale', title:'Examen de janvier 2026 (partie B)', hero:'#be123c'}
];

var EXN = [
{ id:'n-c1', g:7, icon:'sigma', title:'Gradient et hessienne d\'une forme quadratique', tags:['TD1 · Ex. 1','∇f = Ax + b','Développement'],
  idee:R`On développe $f(x+h)$ : le terme d'ordre 1 en $h$ donne le gradient, celui d'ordre 2 la hessienne.`,
  intro:[R`Soit $f(x)=c+b^\top x+\frac12x^\top Ax$ avec $A$ symétrique d'ordre $n$. Montrer que $\nabla f(x)=Ax+b$ et $\nabla^2f(x)=A$.`], qs:[],
  cours:['quad'],
  methode:[K('Développer f(x+h)', R`Utiliser $x^\top Ah=h^\top Ax$ (car $A$ est symétrique).`), K('Identifier', R`$f(x+h)=f(x)+\nabla f(x)^\top h+\frac12h^\top\nabla^2f(x)h$.`)],
  corrige:[{q:'Preuve', s:[1,2], b:[R`$$f(x+h)=c+b^\top x+b^\top h+\tfrac12\big(x^\top Ax+x^\top Ah+h^\top Ax+h^\top Ah\big)=f(x)+(Ax+b)^\top h+\tfrac12h^\top Ah$$ car $x^\top Ah=(x^\top Ah)^\top=h^\top A^\top x=h^\top Ax$.`, R`Le terme linéaire en $h$ donne $\nabla f(x)=Ax+b$ ; le terme quadratique (exact, sans reste) donne $\nabla^2f(x)=A$. Variante : $\frac{\partial f}{\partial x_k}=b_k+\sum_jA_{kj}x_j$, puis $\frac{\partial^2f}{\partial x_l\partial x_k}=A_{kl}$.`]}],
  concl:R`$\nabla f=Ax+b$, $\nabla^2f=A$ : à connaître par cœur.`
},
{ id:'n-c2', g:7, icon:'trend', title:'Convexe si et seulement si au-dessus des tangentes', tags:['TD1 · Ex. 2','Caractérisation du 1er ordre'],
  idee:R`Sens direct : on part de la définition et on fait tendre $t\to0$ pour faire apparaître le gradient. Réciproque : on applique l'inégalité deux fois en un point intermédiaire.`,
  intro:[R`Soit $f:\R^n\to\R$ différentiable. Montrer l'équivalence : 1. $f$ est convexe ; 2. $\forall(x,y),\ f(y)\ge f(x)+\langle\nabla f(x),y-x\rangle$.`], qs:[],
  cours:['convexe'],
  methode:[K('1 ⇒ 2', R`$f(x+t(y-x))\le(1-t)f(x)+tf(y)$, diviser par $t$, faire $t\to0^+$.`), K('2 ⇒ 1', R`Poser $z=\alpha x+(1-\alpha)y$, écrire 2 en $z$ vers $x$ et vers $y$, puis combiner avec $\alpha$ et $1-\alpha$.`)],
  corrige:[{q:'1 ⇒ 2', s:[1], b:[R`Pour $t\in]0,1]$ : $f(x+t(y-x))\le(1-t)f(x)+tf(y)$, donc $\frac{f(x+t(y-x))-f(x)}t\le f(y)-f(x)$. Quand $t\to0^+$, le membre de gauche tend vers $\nabla f(x)^\top(y-x)$ : on obtient 2.`]},
    {q:'2 ⇒ 1', s:[2], b:[R`Soit $z=\alpha x+(1-\alpha)y$. Par 2 : $f(x)\ge f(z)+\nabla f(z)^\top(x-z)$ et $f(y)\ge f(z)+\nabla f(z)^\top(y-z)$. On multiplie par $\alpha$ et $1-\alpha$ et on additionne : $$\alpha f(x)+(1-\alpha)f(y)\ge f(z)+\nabla f(z)^\top\underbrace{\big(\alpha x+(1-\alpha)y-z\big)}_{=0}=f(z)$$ C'est la définition de la convexité.`]}],
  concl:R`$f$ convexe $\iff$ son graphe est au-dessus de toutes ses tangentes.`
},
{ id:'n-c3', g:7, icon:'target', title:'Quand la hessienne de 50x₁² − x₂³ est-elle définie positive ?', tags:['TD1 · Ex. 3','Hessienne diagonale'],
  idee:R`La hessienne est diagonale : elle est définie positive si et seulement si ses deux termes diagonaux sont strictement positifs.`,
  intro:[R`$f(x_1,x_2)=50x_1^2-x_2^3$. Sous quelle(s) condition(s) sur $x$ la hessienne $H_f(x)$ est-elle définie positive ?`], qs:[],
  cours:['quad','sanscontraintes'],
  methode:[K('Calculer H', R`Dérivées secondes.`), K('Matrice diagonale', R`Valeurs propres = termes diagonaux.`)],
  corrige:[{q:'Solution', s:[1,2], b:[R`$\frac{\partial^2f}{\partial x_1^2}=100$, $\frac{\partial^2f}{\partial x_2^2}=-6x_2$, $\frac{\partial^2f}{\partial x_1\partial x_2}=0$ : $H_f(x)=\begin{pmatrix}100&0\\0&-6x_2\end{pmatrix}$.`, R`Valeurs propres $100>0$ et $-6x_2$ : **$H_f(x)\succ0\iff x_2<0$** (pour tout $x_1$).`]}],
  concl:R`Définie positive exactement sur le demi-plan $x_2<0$.`
},
{ id:'n-c4', g:7, icon:'sigma', title:'Une forme quadratique définie positive', tags:['TD1 · Ex. 4','Identifier A, b, c'],
  idee:R`On identifie $A$, $b$, $c$, puis on regarde les valeurs propres de $A$.`,
  intro:[R`$f(x)=x_1-x_2+\frac12x_1^2+x_2^2$. Montrer que $f$ est une forme quadratique sur $\R^2$ définie positive.`], qs:[],
  cours:['quad'],
  methode:[K('Identifier', R`$\frac12x^\top Ax$ contient $\frac12x_1^2+x_2^2$.`), K('Signe de A', R`Diagonale : valeurs propres directes.`)],
  corrige:[{q:'Solution', s:[1,2], b:[R`$f(x)=c+b^\top x+\frac12x^\top Ax$ avec $c=0$, $b=\begin{pmatrix}1\\-1\end{pmatrix}$, $A=\begin{pmatrix}1&0\\0&2\end{pmatrix}$ (car $\frac12x^\top Ax=\frac12x_1^2+x_2^2$).`, R`Valeurs propres $1$ et $2$, strictement positives : **$A\succ0$**, $f$ est définie positive (et donc strictement convexe, de minimum $\hat x=-A^{-1}b=(-1,\frac12)$).`]}],
  concl:R`$A=\mathrm{diag}(1,2)\succ0$.`
},
{ id:'n-c5', g:7, icon:'layers', title:'Un hyperplan est convexe', tags:['TD1 · Ex. 5','Définition de convexe'],
  idee:R`L'image d'un barycentre par une application linéaire est le barycentre des images.`,
  intro:[R`Soit $f\in\mathcal L(\R^n,\R)$ et $\alpha\in\R$. Montrer que $H=\{x\in\R^n\ :\ f(x)=\alpha\}$ est convexe.`], qs:[],
  cours:['convexe'],
  methode:[K('Prendre deux points', R`$x,y\in H$, $\lambda\in[0,1]$.`), K('Linéarité', R`$f(\lambda x+(1-\lambda)y)=\lambda f(x)+(1-\lambda)f(y)$.`)],
  corrige:[{q:'Preuve', s:[1,2], b:[R`Soit $x,y\in H$ et $\lambda\in[0,1]$. Par linéarité : $f(\lambda x+(1-\lambda)y)=\lambda\alpha+(1-\lambda)\alpha=\alpha$, donc $\lambda x+(1-\lambda)y\in H$. **$H$ est convexe.**`]}],
  concl:R`Hyperplans, demi-espaces (avec $\le$) : toujours convexes.`
},
{ id:'n-c6', g:7, icon:'trend', title:'Composée de fonctions convexes', tags:['TD1 · Ex. 6','g convexe croissante','|x|, exp(|x|)'],
  idee:R`La croissance de $g$ permet de passer l'inégalité de convexité de $f$ à l'intérieur de $g$ ; la convexité de $g$ finit le travail.`,
  intro:[R`1. Soit $f:\Omega\to\R$ convexe avec $f(\Omega)\subset I$ et $g:I\to\R$ convexe croissante. Montrer que $g\circ f$ est convexe.`],
  qs:[{n:'2.', t:R`Application : (a) si $f$ est convexe, $\exp(f)$ est convexe ; (b) si $f>0$ et $\ln f$ est convexe, alors $f$ est convexe.`},{n:'3.', t:R`Étudier la convexité de a) $|x|$ ; b) $x^2+|x|+2$ ; c) $\exp(|x|)$.`}],
  cours:['convexe'],
  methode:[K('Deux inégalités enchaînées', R`Convexité de $f$, puis croissance de $g$, puis convexité de $g$.`), K('Applications', R`$\exp$ est convexe et croissante ; $f=\exp(\ln f)$.`), K('Valeur absolue', R`Inégalité triangulaire.`)],
  corrige:[
    {q:'1.', s:[1], b:[R`$f(\lambda x+(1-\lambda)y)\le\lambda f(x)+(1-\lambda)f(y)$. $g$ croissante : $g\big(f(\lambda x+(1-\lambda)y)\big)\le g\big(\lambda f(x)+(1-\lambda)f(y)\big)\le\lambda g(f(x))+(1-\lambda)g(f(y))$ par convexité de $g$. Donc $g\circ f$ est convexe.`]},
    {q:'2.', s:[2], b:[R`(a) $\exp$ est convexe ($\exp''>0$) et croissante : $\exp(f)=\exp\circ f$ est convexe par 1. (b) $f=\exp(\ln f)$ avec $\ln f$ convexe : par (a), $f$ est convexe.`]},
    {q:'3.', s:[3], b:[R`a) $|\lambda x+(1-\lambda)y|\le\lambda|x|+(1-\lambda)|y|$ (inégalité triangulaire, $\lambda,1-\lambda\ge0$) : convexe. b) Somme de fonctions convexes ($x^2$, $|x|$, constante) : convexe. c) $\exp\circ|\cdot|$ : convexe par 2(a).`]}
  ],
  concl:R`$g$ convexe **croissante** et $f$ convexe $\Rightarrow g\circ f$ convexe.`
},
{ id:'n-c7', g:7, icon:'scale', title:'Inégalité arithmético-géométrique pondérée', tags:['TD1 · Ex. 7','Concavité de ln','Jensen'],
  idee:R`$\ln$ est concave : le $\ln$ d'une moyenne est au-dessus de la moyenne des $\ln$ (inégalité de Jensen). On passe ensuite à l'exponentielle.`,
  intro:[R`Soient $x_1,\dots,x_n\ge0$ et $t_1,\dots,t_n\ge0$ avec $\sum t_i=1$. Montrer que $x_1^{t_1}\cdots x_n^{t_n}\le t_1x_1+\dots+t_nx_n$.`], qs:[],
  cours:['convexe'],
  methode:[K('Cas trivial', R`Si un $x_i=0$ avec $t_i>0$, le membre de gauche vaut $0$.`), K('Jensen', R`$\ln$ concave : $\ln\big(\sum t_ix_i\big)\ge\sum t_i\ln x_i$ (récurrence sur $n$ à partir de la définition).`), K('Exponentielle', R`$\exp$ est croissante.`)],
  corrige:[{q:'Preuve', s:[1,2,3], b:[R`Si un $x_i=0$ avec $t_i>0$ : le membre de gauche est nul, l'inégalité est vraie. Sinon, tous les $x_i>0$.`, R`$\ln$ est concave ($\ln''=-\frac1{x^2}<0$). L'inégalité de concavité, étendue à $n$ points par récurrence, donne $\ln\Big(\sum t_ix_i\Big)\ge\sum t_i\ln x_i=\ln\Big(\prod x_i^{t_i}\Big)$.`, R`$\exp$ étant croissante : $\prod x_i^{t_i}\le\sum t_ix_i$. Avec $t_i=\frac1n$, on retrouve $\sqrt[n]{x_1\cdots x_n}\le\frac{x_1+\dots+x_n}n$.`]}],
  concl:R`Moyenne géométrique pondérée $\le$ moyenne arithmétique pondérée.`
},
{ id:'n-s1', g:8, icon:'infinity', title:'−x₁⁴ − x₂⁴ : quand la hessienne ne conclut pas', tags:['TD2 · Ex. 1','Hessienne nulle','Étude directe'],
  idee:R`Le seul point critique est $(0,0)$ et la hessienne y est nulle : le second ordre ne dit rien. Mais on voit directement que $f\le0=f(0,0)$.`,
  intro:[R`$f(x_1,x_2)=-x_1^4-x_2^4$. Étudier l'existence et la nature des extremums de $f$.`], qs:[],
  cours:['sanscontraintes'],
  methode:[K('Points critiques', R`$\nabla f=0$.`), K('Hessienne', R`Nulle en $(0,0)$ : cas 4, pas de conclusion.`, R`Ne pas conclure « pas d'extremum » quand la hessienne est nulle.`), K('Étude directe', R`Comparer $f(x)$ à $f(0)$.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`$\nabla f=(-4x_1^3,-4x_2^3)=0\iff(x_1,x_2)=(0,0)$. $H_f(0,0)=\begin{pmatrix}0&0\\0&0\end{pmatrix}$ : aucune conclusion au second ordre.`, R`Mais $f(x)=-x_1^4-x_2^4\le0=f(0,0)$ pour tout $x$, avec égalité seulement en $(0,0)$ : **$(0,0)$ est un maximum global strict**. Pas de minimum : $f(t,0)=-t^4\to-\infty$.`]}],
  concl:R`Maximum global en $(0,0)$, valeur $0$ ; pas de minimum.`
},
{ id:'n-s2', g:8, icon:'target', title:'Minimiser une quadratique convexe', tags:['TD2 · Ex. 2','A définie positive','Ax = −b'],
  idee:R`On identifie $A$ et $b$ ; $A\succ0$ donc $f$ est strictement convexe, et l'unique minimum vérifie $Ax=-b$.`,
  intro:[R`$f(X)=x_1^2+x_1x_2+\frac12x_2^2-4x_1-3x_2$.`],
  qs:[{n:'1.', t:R`Montrer que $f$ est quadratique.`},{n:'2.', t:R`$f$ est-elle convexe ? Justifier.`},{n:'3.', t:R`Donner le point $X^*$ minimisant $f$.`}],
  cours:['quad','convexe'],
  methode:[K('Identifier A et b', R`$A_{11}=2$, $A_{22}=1$, $A_{12}=1$.`), K('Signe de A', R`Sylvester : $2>0$, $\det A=1>0$.`), K('Résoudre AX = −b', R`Système linéaire $2\times2$.`)],
  corrige:[{q:'1. et 2.', s:[1,2], b:[R`$f(X)=\frac12X^\top AX+b^\top X$ avec $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$, $b=\begin{pmatrix}-4\\-3\end{pmatrix}$, $c=0$.`, R`$A_{11}=2>0$ et $\det A=2-1=1>0$ : $A\succ0$, donc **$f$ est strictement convexe**.`]},
    {q:'3.', s:[3], b:[R`$AX=-b$ : $2x_1+x_2=4$ et $x_1+x_2=3$, d'où $x_1=1$, $x_2=2$. **$X^*=(1,2)$, minimum global unique, $f(X^*)=-5$.**`]}],
  concl:R`$X^*=(1,2)$, $f(X^*)=-5$.`
},
{ id:'n-s3', g:8, icon:'zap', title:'½x₁² + x₁ cos x₂ : une infinité de points critiques', tags:['TD2 · Ex. 3','Points selles','Minima locaux'],
  idee:R`Deux familles de points critiques : $x_1=0$ (des cols) et $\sin x_2=0$ (des minima). La forme canonique $\frac12(x_1+\cos x_2)^2-\frac12\cos^2x_2$ montre que ces minima sont globaux.`,
  intro:[R`$f(x_1,x_2)=\frac12x_1^2+x_1\cos(x_2)$. Calculer les points critiques puis identifier les minima locaux.`], qs:[],
  cours:['sanscontraintes'],
  methode:[K('Gradient', R`$(x_1+\cos x_2,\ -x_1\sin x_2)$.`), K('Deux cas', R`$x_1=0$ ou $\sin x_2=0$.`), K('Hessienne', R`$\begin{pmatrix}1&-\sin x_2\\-\sin x_2&-x_1\cos x_2\end{pmatrix}$.`)],
  corrige:[{q:'Points critiques', s:[1,2], b:[R`$\nabla f=0\iff x_1=-\cos x_2$ et $x_1\sin x_2=0$.`, R`• $x_1=0$ : alors $\cos x_2=0$, $x_2=\frac\pi2+k\pi$ : points $(0,\frac\pi2+k\pi)$. • $\sin x_2=0$ : $x_2=k\pi$, $x_1=-\cos(k\pi)=(-1)^{k+1}$ : points $((-1)^{k+1},k\pi)$.`]},
    {q:'Nature', s:[3], b:[R`En $(0,\frac\pi2+k\pi)$ : $\sin x_2=\pm1$, $H=\begin{pmatrix}1&\mp1\\\mp1&0\end{pmatrix}$, $\det H=-1<0$ : **points selles**.`, R`En $((-1)^{k+1},k\pi)$ : $\sin x_2=0$ et $-x_1\cos x_2=-(-1)^{k+1}(-1)^k=1$, donc $H=I_2\succ0$ : **minima locaux**, de valeur $f=\frac12-1=-\frac12$.`, R`Ils sont même globaux : $f=\frac12(x_1+\cos x_2)^2-\frac12\cos^2x_2\ge-\frac12$.`]}],
  concl:R`Selles $(0,\frac\pi2+k\pi)$ ; minima (globaux) $((-1)^{k+1},k\pi)$, valeur $-\frac12$.`
},
{ id:'n-s4', g:8, icon:'layers', title:'Les minima globaux d\'une fonction convexe forment un convexe', tags:['TD2 · Ex. 4','Définition de convexe'],
  idee:R`Si deux points atteignent la valeur minimale $m$, tout point du segment vaut au plus $m$ par convexité, donc exactement $m$.`,
  intro:[R`Montrer que l'ensemble des minima globaux d'une fonction convexe est convexe.`], qs:[],
  cours:['convexe'],
  methode:[K('Poser m', R`$m=\min f$ et $M=\{x\ :\ f(x)=m\}$.`), K('Encadrer', R`$m\le f(\lambda x+(1-\lambda)y)\le\lambda m+(1-\lambda)m$.`)],
  corrige:[{q:'Preuve', s:[1,2], b:[R`Soit $x,y\in M$ et $\lambda\in[0,1]$. Par convexité $f(\lambda x+(1-\lambda)y)\le\lambda f(x)+(1-\lambda)f(y)=m$, et $f\ge m$ partout. Donc $f(\lambda x+(1-\lambda)y)=m$ : **$M$ est convexe** (éventuellement vide ou réduit à un point).`]}],
  concl:R`Ensemble des minimiseurs d'une convexe : convexe.`
},
{ id:'n-s5', g:8, icon:'trend', title:'Les moindres carrés', tags:['TD2 · Ex. 5','Équations normales','Régression'],
  idee:R`$\frac12\|Ax-b\|^2$ est une quadratique de matrice $A^\top A$. Le minimum vérifie les **équations normales** $A^\top Ax=A^\top b$ : c'est exactement la régression linéaire.`,
  intro:[R`$A\in\mathcal M_{m,n}(\R)$ avec $A^\top A$ inversible, $b\in\R^m$ et $f(x)=\frac12\|Ax-b\|^2$.`],
  qs:[{n:'1.', t:R`Montrer que $f$ est quadratique.`},{n:'2.', t:R`Calculer le(s) point(s) critique(s).`},{n:'3.', t:R`Montrer que $f$ est convexe.`},{n:'4.', t:R`Résoudre $\min f$.`},{n:'5.', t:R`Application : $A=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}$, $b=\begin{pmatrix}6\\3\\3\end{pmatrix}$. Déterminer $x^*$.`}],
  cours:['quad','convexe','sanscontraintes'],
  methode:[K('Développer la norme', R`$\|Ax-b\|^2=(Ax-b)^\top(Ax-b)$.`), K('Gradient', R`$A^\top Ax-A^\top b$.`), K('Convexité', R`$x^\top A^\top Ax=\|Ax\|^2\ge0$.`), K('Calculer', R`$A^\top A$ et $A^\top b$, puis résoudre.`)],
  corrige:[
    {q:'1. à 3.', s:[1,2,3], b:[R`$f(x)=\frac12x^\top(A^\top A)x-(A^\top b)^\top x+\frac12\|b\|^2$ : quadratique de matrice $A^\top A$ (symétrique).`, R`$\nabla f(x)=A^\top Ax-A^\top b=0\iff x^*=(A^\top A)^{-1}A^\top b$ : un unique point critique.`, R`$x^\top A^\top Ax=\|Ax\|^2\ge0$ : $A^\top A\succeq0$, $f$ convexe ; et même $A^\top A\succ0$ car inversible, donc strictement convexe.`]},
    {q:'4.', s:[], b:[R`Fonction convexe : le point critique est un minimum global, unique par stricte convexité : **$x^*=(A^\top A)^{-1}A^\top b$**.`]},
    {q:'5.', s:[4], b:[R`$A^\top A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $A^\top b=\begin{pmatrix}9\\6\end{pmatrix}$. $2x_1+x_2=9$ et $x_1+2x_2=6$ donnent **$x^*=(4,1)$**. Résidu : $Ax^*-b=(-2,-2,2)$, $f(x^*)=6$.`]}
  ],
  concl:R`$x^*=(A^\top A)^{-1}A^\top b$ ; application : $(4,1)$.`
},
{ id:'n-e1', g:9, icon:'target', title:'Existence, unicité, point critique : le schéma complet', tags:['TD3 · Ex. 1','Coercive','Strictement convexe'],
  idee:R`On complète les carrés : $f=(x-1)^2+(y+\frac12)^2-\frac54$. Tout se lit dessus.`,
  intro:[R`$\min f(x,y)=x^2+y^2-2x+y$.`],
  qs:[{n:'1.', t:R`Montrer que le problème admet au moins une solution.`},{n:'2.', t:R`Cette solution est-elle unique ?`},{n:'3.', t:R`Trouver les points critiques de $f$ et leur nature.`}],
  cours:['existence','sanscontraintes'],
  methode:[K('Existence', R`$f$ continue et coercive.`), K('Unicité', R`$H_f=2I\succ0$ : strictement convexe.`), K('Point critique', R`$\nabla f=0$.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`1. $f=(x-1)^2+(y+\frac12)^2-\frac54$ est continue et coercive ($f\to+\infty$ quand $\|(x,y)\|\to\infty$) : le minimum existe.`, R`2. $H_f=\begin{pmatrix}2&0\\0&2\end{pmatrix}\succ0$ : $f$ est strictement convexe, le minimum est **unique**.`, R`3. $\nabla f=(2x-2,\ 2y+1)=0\iff(x,y)=(1,-\frac12)$ : minimum global, **$f=-\frac54$**.`]}],
  concl:R`Unique minimum $(1,-\frac12)$, valeur $-\frac54$.`
},
{ id:'n-e2', g:9, icon:'ruler', title:'Distance d\'un point à un sous-espace affine', tags:['TD3 · Ex. 2','Lagrange','Projection'],
  idee:R`On minimise $\frac12\|x-x_0\|^2$ sous $Ax=b$. Lagrange donne la projection $\hat x=x_0-A^\top(AA^\top)^{-1}(Ax_0-b)$.`,
  intro:[R`Calculer la distance d'un point $x_0\in\R^n$ au plan d'équation $Ax=b$, où $A\in\mathcal M_{p\times n}(\R)$ et $\mathrm{rang}A=p$.`], qs:[],
  cours:['lagrange'],
  methode:[K('Poser le problème', R`$\min\frac12\|x-x_0\|^2$ sous $Ax-b=0$.`), K('Lagrange', R`$x-x_0+A^\top\lambda=0$.`), K('Trouver λ', R`Injecter dans $Ax=b$ ; $AA^\top$ est inversible car $\mathrm{rang}A=p$.`), K('Conclure', R`Objectif strictement convexe, contraintes affines : minimum global.`)],
  corrige:[{q:'Solution', s:[1,2,3,4], b:[R`$L=\frac12\|x-x_0\|^2+\lambda^\top(Ax-b)$ ; $\nabla_xL=x-x_0+A^\top\lambda=0$ donne $x=x_0-A^\top\lambda$.`, R`$Ax=b$ : $Ax_0-AA^\top\lambda=b$, donc $\lambda=(AA^\top)^{-1}(Ax_0-b)$.`, R`$\hat x-x_0=-A^\top(AA^\top)^{-1}(Ax_0-b)$, d'où $$d(x_0,\{Ax=b\})=\|\hat x-x_0\|=\sqrt{(Ax_0-b)^\top(AA^\top)^{-1}(Ax_0-b)}$$`, R`Cas $p=1$ (un hyperplan $a^\top x=b$) : on retrouve $d=\frac{|a^\top x_0-b|}{\|a\|}$.`]}],
  concl:R`$d=\sqrt{(Ax_0-b)^\top(AA^\top)^{-1}(Ax_0-b)}$.`
},
{ id:'n-e3', g:9, icon:'route', title:'Condition nécessaire du second ordre (preuve)', tags:['TD3 · Ex. 3','Plan tangent','Courbe dans H'],
  idee:R`Sur une courbe $x(t)$ tracée dans la contrainte, $f(x(t))=L(x(t),\hat\lambda)$. Cette fonction d'une variable a un minimum en $0$ : sa dérivée seconde est $\ge0$.`,
  intro:[R`Soit $\hat x$ un point régulier solution de (PCE). Montrer qu'il existe un unique $\lambda\in\R^p$ tel que $\nabla_xL(\hat x,\hat\lambda)=0$ et que, pour tout $y\in T(\hat x)$, $y\neq0$ : $y^\top\nabla^2_{xx}L(\hat x,\hat\lambda)y\ge0$.`], qs:[],
  cours:['lagrange'],
  methode:[K('Existence de λ', R`Théorème de Lagrange (point régulier).`), K('Courbe', R`$x(t)\in H$, $x(0)=\hat x$, $\dot x(0)=y$.`), K('Dériver deux fois', R`$\varphi(t)=L(x(t),\hat\lambda)$ : $\varphi'(0)=0$ et $\varphi''(0)\ge0$.`)],
  corrige:[{q:'Preuve', s:[1,2,3], b:[R`L'existence et l'unicité de $\hat\lambda$ sont le théorème de Lagrange (point régulier).`, R`Soit $y\in T(\hat x)$ et $x(t)$ une courbe de $H$ avec $x(0)=\hat x$, $\dot x(0)=y$. Comme $h(x(t))=0$, $\varphi(t)=L(x(t),\hat\lambda)=f(x(t))$, qui a un minimum local en $t=0$.`, R`$\varphi'(t)=\nabla_xL(x(t),\hat\lambda)^\top\dot x(t)$ et $\varphi''(0)=y^\top\nabla^2_{xx}L(\hat x,\hat\lambda)y+\nabla_xL(\hat x,\hat\lambda)^\top\ddot x(0)=y^\top\nabla^2_{xx}L\,y$ (le second terme est nul). Un minimum en $0$ impose $\varphi''(0)\ge0$.`]}],
  concl:R`En un minimum régulier : $\nabla_xL=0$ et $\nabla^2_{xx}L\succeq0$ sur le plan tangent.`
},
{ id:'n-e4', g:9, icon:'sigma', title:'Substitution contre Lagrange (deux problèmes)', tags:['TD3 · Ex. 4','Substitution','Multiplicateurs'],
  idee:R`Les contraintes sont linéaires et donnent $x_4$ et $x_3$ en fonction de $x_2$ et $x_1$ : on substitue et on obtient une quadratique concave en deux variables. Lagrange redonne le même point.`,
  intro:[R`Résoudre par substitution et par les multiplicateurs de Lagrange :`],
  qs:[{n:'(P₁)', t:R`Optimiser $f=2x_1-2x_1^2-5x_2^2-x_3^2+4x_3+4x_4$ sous $x_4-2x_2=2$, $x_3-x_1=1$.`},{n:'(P₂)', t:R`Optimiser $f=-x_1^2-x_2^2-x_3^2+4x_1+6x_2+4x_3+2x_4$ sous $x_4-2x_2=0$, $x_3-x_1=1$.`}],
  cours:['lagrange'],
  methode:[K('Substituer', R`$x_3=1+x_1$, $x_4=2+2x_2$ (ou $2x_2$).`), K('Optimiser en 2 variables', R`Quadratique concave : maximum unique.`), K('Lagrange', R`$\nabla f+\lambda_1\nabla h_1+\lambda_2\nabla h_2=0$.`), K('Nature', R`$\nabla^2L$ négative sur le plan tangent : maximum.`, R`« Optimiser » : il faut dire si c'est un min ou un max, et qu'il n'y a pas l'autre.`)],
  corrige:[
    {q:'(P₁) substitution', s:[1,2], b:[R`$f=-3x_1^2+4x_1-5x_2^2+8x_2+11$, concave. $\partial_{x_1}=-6x_1+4=0$, $\partial_{x_2}=-10x_2+8=0$ : $x_1=\frac23$, $x_2=\frac45$, puis $x_3=\frac53$, $x_4=\frac{18}5$.`, R`**Maximum global $f=\frac{233}{15}$** ; pas de minimum ($f\to-\infty$).`]},
    {q:'(P₁) Lagrange', s:[3,4], b:[R`$L=f+\lambda_1(x_4-2x_2-2)+\lambda_2(x_3-x_1-1)$ : $\partial_{x_4}:4+\lambda_1=0$, donc $\lambda_1=-4$ ; $\partial_{x_2}:-10x_2-2\lambda_1=0$, donc $x_2=\frac45$ ; $\partial_{x_1}:2-4x_1-\lambda_2=0$ et $\partial_{x_3}:-2x_3+4+\lambda_2=0$, avec $x_3=1+x_1$ : $x_1=\frac23$, $\lambda_2=-\frac23$.`, R`$\nabla^2L=\mathrm{diag}(-4,-10,-2,0)$ ; plan tangent $y=(a,b,a,2b)$ : $y^\top\nabla^2Ly=-6a^2-10b^2<0$ : maximum local (global par concavité).`]},
    {q:'(P₂)', s:[1,2,3], b:[R`$x_3=1+x_1$, $x_4=2x_2$ : $f=-2x_1^2+6x_1-x_2^2+10x_2+3$. Maximum en $x_1=\frac32$, $x_2=5$, soit $(\frac32,5,\frac52,10)$, **$f_{\max}=\frac{65}2$** ; pas de minimum.`, R`Lagrange : $\lambda_1=-2$, $\lambda_2=1$ (même point).`]}
  ],
  concl:R`(P₁) max $\frac{233}{15}$ en $(\frac23,\frac45,\frac53,\frac{18}5)$ ; (P₂) max $\frac{65}2$ en $(\frac32,5,\frac52,10)$.`
},
{ id:'n-e5', g:9, icon:'target', title:'min x + z sur l\'intersection de deux cylindres', tags:['TD3 · Ex. 5','Compact','Cas y = 0'],
  idee:R`L'ensemble est compact, donc le minimum existe. Lagrange donne deux cas : $y=0$ (4 points) ou $\lambda=-\mu$ (impossible). On compare les valeurs.`,
  intro:[R`Résoudre dans $\R^3$ : $\min(x+z)$ sous $x^2+y^2=1$ et $y^2+z^2=4$.`], qs:[],
  cours:['lagrange','existence'],
  methode:[K('Existence', R`Fermé borné ($|x|\le1$, $|y|\le1$, $|z|\le2$), fonction continue.`), K('Lagrange', R`$1+2\lambda x=0$, $2y(\lambda+\mu)=0$, $1+2\mu z=0$.`), K('Discuter', R`$y=0$ ou $\lambda=-\mu$.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`Le domaine est compact et $x+z$ continue : le minimum existe.`, R`Cas $\lambda=-\mu$ : $x=-\frac1{2\lambda}$ et $z=\frac1{2\lambda}=-x$, donc $x^2+y^2=1$ et $x^2+y^2=4$ : impossible.`, R`Cas $y=0$ : $x=\pm1$, $z=\pm2$, et $x+z\in\{3,1,-1,-3\}$. **Minimum $-3$ en $(-1,0,-2)$** (avec $\lambda=\frac12$, $\mu=\frac14$). Point régulier : $\nabla h_1=(-2,0,0)$ et $\nabla h_2=(0,0,-4)$ sont indépendants.`, R`Vérification par substitution : $x+z\ge-\big(\sqrt{1-y^2}+\sqrt{4-y^2}\big)\ge-3$.`]}],
  concl:R`$\min=-3$ en $(-1,0,-2)$.`
},
{ id:'n-e6', g:9, icon:'infinity', title:'Lagrange quand le second ordre ne conclut pas', tags:['TD3 · Ex. 6','Infinité de solutions','Substitution'],
  idee:R`En (P₁), la contrainte « absorbe » $x_2$ : $f=1+x_3^2$, minimum $1$ atteint sur toute une courbe. En (P₂), il reste $3x_2^2$ : minimum unique.`,
  intro:[R`Résoudre par les multiplicateurs de Lagrange :`],
  qs:[{n:'(P₁)', t:R`Optimiser $f=x_1+x_2^2+x_3^2$ sous $x_1+x_2^2=1$.`},{n:'(P₂)', t:R`Optimiser $f=x_1+2x_2^2+x_3^2$ sous $x_1-x_2^2=1$.`}],
  cours:['lagrange'],
  methode:[K('Lagrange', R`$\nabla f+\lambda\nabla h=0$.`), K('Second ordre', R`$\nabla^2L$ sur le plan tangent.`), K('Substitution', R`Pour conclure quand le second ordre est seulement $\ge0$.`)],
  corrige:[
    {q:'(P₁)', s:[1,2,3], b:[R`$\partial_{x_1}:1+\lambda=0$, $\lambda=-1$ ; $\partial_{x_2}:2x_2+2\lambda x_2=0$ toujours vrai ; $\partial_{x_3}:2x_3=0$. Tous les points $(1-t^2,t,0)$ sont stationnaires, avec $f=1$.`, R`$\nabla^2L=\mathrm{diag}(0,0,2)$, plan tangent $\{(-2tb,b,c)\}$ : $y^\top\nabla^2Ly=2c^2$, seulement $\ge0$, donc le second ordre ne conclut pas.`, R`Substitution : $x_1=1-x_2^2$ donne $f=1+x_3^2\ge1$. **Minimum $1$, atteint en tous les points $(1-t^2,t,0)$** ; pas de maximum.`]},
    {q:'(P₂)', s:[1,2], b:[R`$\lambda=-1$ ; $\partial_{x_2}:4x_2-2\lambda x_2=6x_2=0$ ; $x_3=0$ ; donc $(1,0,0)$. $\nabla^2L=\mathrm{diag}(0,6,2)$, plan tangent $\{(0,b,c)\}$ : $6b^2+2c^2>0$ : minimum local.`, R`Substitution : $f=1+3x_2^2+x_3^2\ge1$. **Minimum global unique $1$ en $(1,0,0)$** ; pas de maximum.`]}
  ],
  concl:R`(P₁) min $1$ sur une courbe ; (P₂) min $1$ en $(1,0,0)$.`
},
{ id:'n-k7', g:10, icon:'zap', title:'KKT complet en y = (−1, −1)', tags:['TD3 · Ex. 7','Point régulier','Cône tangent','2nd ordre'],
  idee:R`En $y$, seule $g_2$ est saturée. On vérifie la régularité, on écrit le cône tangent, on trouve $\lambda_2=8$, puis le second ordre sur $T^+$ donne un minimum local. Piège : $f$ n'est pas convexe, ce n'est pas un minimum global.`,
  intro:[R`Minimiser $f(x)=x_1^3+2x_1x_2+15x_1+10x_2$ sous $g_1(x)=-x_1+x_2-\sqrt2\le0$ et $g_2(x)=x_1^2-x_2-2\le0$. On note $K$ l'ensemble admissible et $y=(-1,-1)$.`],
  qs:[{n:'1.', t:R`Montrer que $y\in K$ et que $y$ est un point régulier.`},{n:'2.', t:R`Caractériser le cône tangent en $y$.`},{n:'3.', t:R`Rappeler les conditions de Kuhn-Tucker ; montrer que $y$ les satisfait.`},{n:'4.', t:R`$y$ satisfait-il les conditions suffisantes du second ordre ? Conclure.`}],
  cours:['kkt'],
  methode:[K('Saturées', R`Calculer $g_1(y)$, $g_2(y)$.`), K('Régularité', R`Gradients des saturées indépendants (un seul : non nul).`), K('KKT', R`$\lambda_1=0$ (non saturée), puis résoudre en $\lambda_2$.`), K('Second ordre', R`$\nabla^2L$ sur $T^+=\{d\ :\ \nabla g_2(y)^\top d=0\}$.`, R`$f$ contient $x_1^3$ : pas convexe, donc pas de conclusion globale.`)],
  corrige:[
    {q:'1. et 2.', s:[1,2], b:[R`$g_1(y)=1-1-\sqrt2=-\sqrt2<0$ (non saturée) ; $g_2(y)=1+1-2=0$ (saturée). Donc $y\in K$ et $I(y)=\{2\}$.`, R`$\nabla g_2(x)=(2x_1,-1)$, donc $\nabla g_2(y)=(-2,-1)\neq0$ : **$y$ est régulier**.`, R`Cône tangent : $C(y)=\{d\ :\ -2d_1-d_2\le0\}=\{d\ :\ 2d_1+d_2\ge0\}$.`]},
    {q:'3.', s:[3], b:[R`KKT : $\nabla f(y)+\lambda_1\nabla g_1(y)+\lambda_2\nabla g_2(y)=0$, $\lambda_i\ge0$, $\lambda_ig_i(y)=0$.`, R`$\nabla f=(3x_1^2+2x_2+15,\ 2x_1+10)$, donc $\nabla f(y)=(16,8)$. $\lambda_1=0$ (non saturée). $(16-2\lambda_2,\ 8-\lambda_2)=0$ : **$\lambda_2=8\ge0$** ✓.`]},
    {q:'4.', s:[4], b:[R`$\nabla^2L=\nabla^2f+8\nabla^2g_2=\begin{pmatrix}6x_1&2\\2&0\end{pmatrix}+8\begin{pmatrix}2&0\\0&0\end{pmatrix}$, en $y$ : $\begin{pmatrix}10&2\\2&0\end{pmatrix}$.`, R`$T^+$ ($g_2$ saturée, $\lambda_2>0$) : $-2d_1-d_2=0$, soit $d=(a,-2a)$. $d^\top\nabla^2Ld=10a^2-8a^2=2a^2>0$ pour $a\neq0$ : **$y$ est un minimum local strict**.`, R`Attention : $f$ n'est pas convexe ($x_1^3$), donc on ne peut pas conclure à un minimum global. D'ailleurs $(-\sqrt2,0)$ est admissible (les deux contraintes sont saturées) et donne $f=-17\sqrt2\approx-24{,}04<f(y)=-24$.`]}
  ],
  concl:R`$y$ régulier, KKT avec $\lambda=(0,8)$, minimum **local** strict (pas global).`
},
{ id:'n-k8', g:10, icon:'target', title:'min x + 2y + 3z sur la sphère, avec x + y + z ≤ 0', tags:['TD3 · Ex. 8','Égalité + inégalité','Contrainte inactive'],
  idee:R`Sans la contrainte d'inégalité, le min d'une forme linéaire sur la sphère est en $-\frac{c}{\|c\|}$. Ce point vérifie déjà $x+y+z\le0$ : la contrainte est inactive.`,
  intro:[R`Trouver les solutions de $\min(x+2y+3z)$ sous $x^2+y^2+z^2=1$ et $x+y+z\le0$.`], qs:[],
  cours:['kkt','lagrange','existence'],
  methode:[K('Existence', R`Sphère ∩ demi-espace : compact non vide.`), K('Cas λ = 0', R`Inégalité inactive : Lagrange sur la sphère.`), K('Vérifier l\'inégalité', R`Si elle est satisfaite, c'est fini.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`Domaine compact (fermé borné), fonction continue : le minimum existe.`, R`KKT avec $\lambda=0$ (inégalité inactive) : $(1,2,3)+2\mu(x,y,z)=0$, donc $(x,y,z)=\pm\frac{(1,2,3)}{\sqrt{14}}$. Le point $-\frac{(1,2,3)}{\sqrt{14}}$ vérifie $x+y+z=-\frac6{\sqrt{14}}\le0$ ✓.`, R`C'est le minimum de $x+2y+3z$ sur toute la sphère (Cauchy-Schwarz : $x+2y+3z\ge-\sqrt{14}\,\|(x,y,z)\|=-\sqrt{14}$), donc a fortiori sur le domaine. **Minimum $-\sqrt{14}$ en $-\frac1{\sqrt{14}}(1,2,3)$.**`]}],
  concl:R`$\min=-\sqrt{14}\approx-3{,}74$ en $-\frac{(1,2,3)}{\sqrt{14}}$.`
},
{ id:'n-ann2', g:11, icon:'flag', title:'Annale ex. 2 : sans contraintes (6 points)', tags:['Examen janv. 2026','Convexité','1er ordre'],
  idee:R`$g$ est une quadratique définie positive, $h=e^{x_1+x_2}$ est l'exponentielle d'une fonction linéaire : les deux sont convexes, leur somme aussi. Ensuite, un point n'est un optimum que si le gradient s'y annule.`,
  intro:[R`$\min\{f(x)\ :\ x\in\R^2\}$ avec $f=g+h$, $g(x)=2x_1^2-x_1x_2+x_2^2-2x_2$, $h(x)=e^{x_1+x_2}$.`],
  qs:[{n:'1.', t:R`(2 pts) Montrer que $f$ est convexe.`},{n:'2.', t:R`(2 pts) Écrire la condition du premier ordre pour un optimum local de $f$.`},{n:'3.', t:R`(1 pt) $x^0=(0,0)^\top$ est-il un optimum local ? Pourquoi ?`},{n:'4.', t:R`(0,5 pt) Chercher le(s) point(s) critique(s) de $g$.`},{n:'5.', t:R`(0,5 pt) Résoudre $\min g(x)$.`}],
  cours:['convexe','quad','sanscontraintes'],
  methode:[K('Convexité de g', R`Matrice $A=\begin{pmatrix}4&-1\\-1&2\end{pmatrix}$, Sylvester.`), K('Convexité de h', R`Hessienne $e^{x_1+x_2}\begin{pmatrix}1&1\\1&1\end{pmatrix}\succeq0$, ou exp convexe croissante composée avec une fonction linéaire.`), K('Premier ordre', R`$\nabla f(x)=0$.`), K('Tester x⁰', R`Calculer $\nabla f(0,0)$.`), K('min g', R`$Ax=-b$.`)],
  corrige:[
    {q:'1.', s:[1,2], b:[R`$g=\frac12x^\top Ax+b^\top x$ avec $A=\begin{pmatrix}4&-1\\-1&2\end{pmatrix}$, $b=(0,-2)$. $4>0$ et $\det A=7>0$ : $A\succ0$, $g$ strictement convexe.`, R`$\nabla^2h=e^{x_1+x_2}\begin{pmatrix}1&1\\1&1\end{pmatrix}$, de valeurs propres $0$ et $2e^{x_1+x_2}$ : $\succeq0$, $h$ convexe. **$f=g+h$ est convexe** (et même strictement convexe).`]},
    {q:'2.', s:[3], b:[R`$$\nabla f(x)=\begin{pmatrix}4x_1-x_2+e^{x_1+x_2}\\-x_1+2x_2-2+e^{x_1+x_2}\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}$$ Comme $f$ est convexe, cette condition est aussi **suffisante** pour un minimum global.`]},
    {q:'3.', s:[4], b:[R`$\nabla f(0,0)=(0-0+1,\ 0+0-2+1)=(1,-1)\neq0$ : la condition nécessaire n'est pas vérifiée, **$x^0$ n'est pas un optimum local**.`]},
    {q:'4. et 5.', s:[5], b:[R`$\nabla g=(4x_1-x_2,\ -x_1+2x_2-2)=0$ : $x_2=4x_1$, puis $7x_1=2$. **Point critique unique $(\frac27,\frac87)$.**`, R`$g$ strictement convexe : c'est le minimum global, **$g(\frac27,\frac87)=-\frac87$**.`]}
  ],
  concl:R`$f$ convexe ; $\nabla f(0)=(1,-1)\neq0$ ; $\min g=-\frac87$ en $(\frac27,\frac87)$.`
},
{ id:'n-ann3', g:11, icon:'flag', title:'Annale ex. 3 : KKT avec paramètre α (6 points)', tags:['Examen janv. 2026','KKT','Point régulier','Cas limite'],
  idee:R`Le disque de contrainte est centré en $(\alpha+\frac12,0)$, de rayon $|\alpha+\frac12|$ : il passe toujours par l'origine et par $x^*=(2\alpha+1,0)$. On écrit KKT en $x^*$, on trouve $\lambda_1=-\frac{4\alpha}{2\alpha+1}$, et le signe donne la condition sur $\alpha$. Attention au cas $\alpha=-\frac12$, où le disque est réduit à un point.`,
  intro:[R`$\min f(x)=x_1^2+2x_2^2-2x_1$ sous $g_1(x)=(x_1-\alpha-\frac12)^2+x_2^2-(\alpha+\frac12)^2\le0$ et $g_2(x)=x_1-2x_2-2\alpha-1\le0$. Pour $\alpha\in\R$ : $x^*=(2\alpha+1,0)^\top$, $x^0=(0,0)^\top$.`],
  qs:[{n:'1.', t:R`(1 pt) Écrire le lagrangien et calculer ses dérivées partielles.`},{n:'2.', t:R`(1 pt) Vérifier si $x^*$ est un point régulier.`},{n:'3.', t:R`(2 pts) Par KKT, trouver les $\alpha$ tels que $x^*$ soit solution.`},{n:'4.', t:R`(2 pts) Donner les conditions sur $\alpha$ pour que $x^0$ soit solution.`}],
  cours:['kkt','convexe'],
  methode:[K('Lagrangien', R`$L=f+\lambda_1g_1+\lambda_2g_2$.`), K('Saturées en x*', R`$g_1(x^*)=0$ et $g_2(x^*)=0$ : les deux sont saturées.`), K('Régularité', R`$\nabla g_1(x^*)=(2\alpha+1,0)$ et $\nabla g_2=(1,-2)$ : indépendants $\iff\alpha\neq-\frac12$.`), K('KKT puis suffisance', R`Signe de $\lambda_1$ ; $f$ convexe, $g_1$ convexe, $g_2$ affine : KKT suffit.`, R`Ne pas oublier $\alpha=-\frac12$ : le point n'est pas régulier, mais le domaine est réduit à $\{(0,0)\}$.`), K('Pour x⁰', R`$g_2(x^0)\le0\iff\alpha\ge-\frac12$ ; puis KKT.`)],
  corrige:[
    {q:'1.', s:[1], b:[R`$L(x,\lambda)=x_1^2+2x_2^2-2x_1+\lambda_1\big[(x_1-\alpha-\tfrac12)^2+x_2^2-(\alpha+\tfrac12)^2\big]+\lambda_2(x_1-2x_2-2\alpha-1)$`, R`$$\frac{\partial L}{\partial x_1}=2x_1-2+2\lambda_1\big(x_1-\alpha-\tfrac12\big)+\lambda_2\qquad\frac{\partial L}{\partial x_2}=4x_2+2\lambda_1x_2-2\lambda_2$$`]},
    {q:'2.', s:[2,3], b:[R`$g_1(x^*)=(\alpha+\frac12)^2-(\alpha+\frac12)^2=0$ et $g_2(x^*)=2\alpha+1-2\alpha-1=0$ : les deux contraintes sont saturées.`, R`$\nabla g_1(x^*)=(2\alpha+1,\ 0)$ et $\nabla g_2(x^*)=(1,\ -2)$, de déterminant $-2(2\alpha+1)$. **$x^*$ est régulier $\iff\alpha\neq-\frac12$.**`]},
    {q:'3.', s:[4], b:[R`Pour $\alpha\neq-\frac12$ (point régulier, donc KKT nécessaire) : $\frac{\partial L}{\partial x_2}(x^*)=-2\lambda_2=0$, donc $\lambda_2=0$. $\frac{\partial L}{\partial x_1}(x^*)=2(2\alpha+1)-2+\lambda_1(2\alpha+1)=0$, donc $\lambda_1=-\frac{4\alpha}{2\alpha+1}$.`, R`$\lambda_1\ge0\iff\frac{\alpha}{2\alpha+1}\le0\iff-\frac12<\alpha\le0$. Suffisance : $f$ est convexe ($\nabla^2f=\mathrm{diag}(2,4)\succ0$), $g_1$ convexe, $g_2$ affine : KKT donne un **minimum global**.`, R`Cas $\alpha=-\frac12$ : $g_1\le0\iff x_1^2+x_2^2\le0$, le domaine est $\{(0,0)\}=\{x^*\}$ : $x^*$ est (trivialement) solution.`, R`**Conclusion : $x^*$ est solution $\iff\alpha\in[-\frac12,0]$.** (Pour $\alpha>0$, le minimum non contraint $(1,0)$ est admissible.)`]},
    {q:'4.', s:[5], b:[R`$g_1(x^0)=0$ (saturée pour tout $\alpha$) ; $g_2(x^0)=-2\alpha-1\le0\iff\alpha\ge-\frac12$ : sinon $x^0$ n'est pas admissible.`, R`Si $\alpha>-\frac12$ : $g_2$ non saturée, donc $\lambda_2=0$ ; $\nabla f(x^0)=(-2,0)$ et $\nabla g_1(x^0)=(-(2\alpha+1),0)\neq0$ (régulier). KKT : $-2-\lambda_1(2\alpha+1)=0$ donne $\lambda_1=-\frac2{2\alpha+1}<0$ : **KKT échoue, $x^0$ n'est pas solution.**`, R`Si $\alpha=-\frac12$ : le domaine est $\{(0,0)\}$, donc $x^0$ est solution. **$x^0$ est solution $\iff\alpha=-\frac12$.**`]}
  ],
  concl:R`$x^*$ solution $\iff\alpha\in[-\frac12,0]$ ; $x^0$ solution $\iff\alpha=-\frac12$.`
}
];
EXN.forEach((e,i)=>{e.num=i+1});

var CHN = {id:'non-lineaire', label:'Optimisation non linéaire', short:'Non linéaire', home:'accueil-non-lineaire', EX:EXN, GROUPS:GN,
  kicker:'Partie II',
  title:'Optimisation non linéaire, exercice par exercice',
  sub:'Les 20 exercices des TD1 à TD3 et la partie B de l\'annale : convexité, formes quadratiques, points critiques, Lagrange et KKT. L\'intuition d\'abord, l\'énoncé exact ensuite.'};

window.CHAPTERS=[CHL,CHN];
window.LSKEY='optim-maitrise-v1';
window.BRAND='Optimisation';
window.FORM=[
  {t:'Simplexe (méthode des tableaux)', c:'#1d4ed8', r:[
    R`Forme standard : une variable d'écart $y_i\ge0$ par contrainte $\le$. Une contrainte $\ge$ : multiplier par $-1$.`,
    R`Entrante : plus grand coefficient **positif** de la ligne $f$. Sortante : plus petit ratio $\frac{\text{SM}}{a}$ avec $a>0$. Stop : plus aucun coefficient $>0$ sur la ligne $f$. **Valeur = $-$(SM de $f$).**`,
    R`Optima multiples : $0$ sous une variable hors base. Non borné : colonne entrante sans coefficient $>0$. SM négatif : deux phases ($\max-\delta$, premier pivot sur $\delta$ dans la ligne du SM minimal).`]},
  {t:'Dualité', c:'#c2410c', r:[
    R`$(P)\ \max c^\top x,\ Ax\le b,\ x\ge0\ \longleftrightarrow\ (D)\ \min b^\top u,\ A^\top u\ge c,\ u\ge0$. À l'optimum : $c^\top x^*=b^\top u^*$.`,
    R`Lire le dual : $u_i=-(\text{coefficient de }y_i\text{ sur la ligne }f\text{ finale})$. Complémentarité : $x_j>0\Rightarrow$ contrainte duale $j$ saturée ; contrainte primale non saturée $\Rightarrow u_i=0$.`]},
  {t:'Nombres entiers', c:'#0e7490', r:[
    R`Gomory : ligne de la variable de plus grande partie fractionnaire ; nouvelle ligne $-\{a_{jk}\}$, SM $-\{b_j\}$ ; entrante : $\min\frac{\text{coef. }f}{\text{coef. négatif}}$. Rappel : $\{-\frac13\}=\frac23$.`,
    R`Branch and bound : $x_i\le\lfloor\bar x_i\rfloor$ ou $x_i\ge\lfloor\bar x_i\rfloor+1$ ; élaguer si infaisable ou valeur relaxée $\le$ meilleur entier.`]},
  {t:'Convexité et sans contraintes', c:'#6d28d9', r:[
    R`Quadratique $\frac12x^\top Ax+b^\top x+c$ : $\nabla f=Ax+b$, $\nabla^2f=A$. En 2D : $A\succ0\iff a_{11}>0$ et $\det A>0$. Si $A\succ0$ : min unique en $A\hat x=-b$.`,
    R`$f$ convexe $\iff\nabla^2f\succeq0$. Somme positive de convexes : convexe. $g$ convexe croissante, $f$ convexe : $g\circ f$ convexe.`,
    R`Point critique $\nabla f=0$. En 2D : $\det H>0,\ \partial^2_{11}f>0$ : min local ; $\det H>0,\ \partial^2_{11}f<0$ : max local ; $\det H<0$ : selle ; $\det H=0$ : étude directe. $f$ convexe : point critique = min global.`]},
  {t:'Lagrange et KKT', c:'#be123c', r:[
    R`Égalités : $L=f+\sum\lambda_ih_i$ ; $\nabla_xL=0$, $h=0$. Régulier : $\nabla h_i$ indépendants. 2nd ordre : signe de $y^\top\nabla^2_{xx}Ly$ pour $y\in T=\ker\nabla h^\top$.`,
    R`Inégalités ($\min$, $g_i\le0$) : $\nabla f+\sum\lambda_i\nabla g_i=0$, $\lambda_i\ge0$, $\lambda_ig_i=0$. Cône tangent : $\nabla g_i^\top y\le0$ ($i$ saturées).`,
    R`$f$ et $g_i$ convexes + KKT $\Rightarrow$ minimum **global**. Sinon : $y^\top\nabla^2_{xx}Ly>0$ sur $T^+$ (saturées avec $\lambda_i>0$) $\Rightarrow$ minimum local.`]}
];
