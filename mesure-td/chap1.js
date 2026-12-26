/* =========================================================
   CHAPITRE 1 — THÉORIE DE LA MESURE 
   ========================================================= */

/* ---------- Énoncés exacts du cours ---------- */
Object.assign(C, {
  m_tribu:{k:'Définition 2.1 & Proposition 2.2', t:R`Tribu (σ-algèbre)`, b:[
    R`On appelle tribu sur $\Omega$ toute famille $\cA$ de parties de $\Omega$ vérifiant : (1) $\Omega\in\cA$ ; (2) si $A\in\cA$, alors $A^c\in\cA$ ; (3) si $(A_n)_{n\in\N}$ est une suite d'éléments de $\cA$, alors $\bigcup_{n\in\N}A_n\in\cA$.`,
    R`Conséquences : $\emptyset\in\cA$ ; $\cA$ est stable par intersection dénombrable, par union finie et par intersection finie.`]},
  m_algebre:{k:'Définition 2.3 & Proposition 2.5', t:R`Algèbre`, b:[
    R`$\cA\subset\cP(\Omega)$ est une algèbre si : (1) $\Omega\in\cA$ ; (2) $A\in\cA\Rightarrow A^c\in\cA$ ; (3) $A,B\in\cA\Rightarrow A\cup B\in\cA$.`,
    R`Toute tribu est une algèbre. Si $\cA$ est finie : $\cA$ est une tribu $\iff$ $\cA$ est une algèbre. Chaque algèbre finie a $2^n$ éléments, pour un certain $n\in\N^*$.`]},
  m_inter:{k:'Proposition 2.6', t:R`Intersection de tribus`, b:[
    R`Si $(\cA_i)_{i\in I}$ est une famille quelconque de tribus sur $\Omega$, alors $\bigcap_{i\in I}\cA_i$ est une tribu sur $\Omega$. Une réunion de tribus n'est en général pas une tribu.`]},
  m_engendree:{k:'Proposition et définition 2.7', t:R`Tribu engendrée`, b:[
    R`Soit $\cC\subset\cP(\Omega)$. Il existe une plus petite tribu sur $\Omega$ contenant $\cC$ : la tribu engendrée $$\sigma(\cC)=\bigcap\{\cA\ :\ \cA\text{ tribu sur }\Omega\text{ et }\cC\subset\cA\}$$`,
    R`Exemple : si $A\neq\emptyset$ et $A\neq\Omega$, alors $\sigma(\{A\})=\{\emptyset,A,A^c,\Omega\}$.`]},
  m_partition:{k:'Définition 2.8 & Proposition 2.9', t:R`Tribu engendrée par une partition discrète`, b:[
    R`$\{A_i\}_{i\in I}$ est une partition de $\Omega$ si les $A_i$ sont non vides, deux à deux disjoints, et de réunion $\Omega$.`,
    R`Si $I$ est discret et $\cC=\{A_i\}_{i\in I}$ est une partition de $\Omega$ : $$\sigma(\cC)=\Big\{\bigcup_{j\in J}A_j\ ,\ J\subset I\Big\}$$ Cette tribu contient « autant » d'ensembles qu'il y a de parties de $I$.`]},
  m_borel:{k:'Définition 2.11, Propositions 2.14 & 2.15', t:R`Tribu de Borel`, b:[
    R`$\cB(\Omega)=\sigma(\mathcal O)$ : la plus petite tribu qui contient tous les ouverts (ou tous les fermés). Sur $\R$ : $$\cB(\R)=\sigma(\{]a,b[\ :\ a,b\in\R,\ a<b\})$$ et elle est aussi engendrée par les $[a,b]$, les $]a,b]$, les $[a,b[$, les $]-\infty,a]$, les $]-\infty,a[$, les $[a,+\infty[$ ou les $]a,+\infty[$.`,
    R`$\cB(\R)$ contient tous les intervalles, tous les singletons, toute union ou intersection discrète d'intervalles ; et $\cB(\R)\subsetneq\cP(\R)$.`]},
  m_recip:{k:'Définition 1.1 & Proposition 1.2', t:R`Image réciproque`, b:[
    R`Pour $B\subset E$ : $f^{-1}(B)=\{x\in\Omega\ :\ f(x)\in B\}$ (a toujours un sens, même si $f$ n'est pas bijective).`,
    R`$f^{-1}$ préserve toutes les opérations ensemblistes : $f^{-1}(B^c)=\big(f^{-1}(B)\big)^c$, $f^{-1}\big(\bigcup_iB_i\big)=\bigcup_if^{-1}(B_i)$, $f^{-1}\big(\bigcap_iB_i\big)=\bigcap_if^{-1}(B_i)$.`]},
  m_mesure:{k:'Définitions 3.1, 3.2 & 3.4', t:R`Mesure`, b:[
    R`$\mu:\cA\to[0,+\infty]$ est une mesure sur $(\Omega,\cA)$ si : (1) $\mu(A)\in[0,+\infty]$ ; (2) $\mu(\emptyset)=0$ ; (3) pour toute suite $(A_n)$ d'éléments de $\cA$ **deux à deux disjoints** : $$\mu\Big(\bigcup_{n\in\N}A_n\Big)=\sum_{n\in\N}\mu(A_n)$$`,
    R`$(\Omega,\cA,\mu)$ est un espace mesuré. $\mu$ est finie si $\mu(\Omega)<\infty$, et c'est une probabilité si $\mu(\Omega)=1$.`]},
  m_prop:{k:'Proposition 3.8', t:R`Propriétés d'une mesure`, b:[
    R`1) $A\subset B\Rightarrow\mu(A)\le\mu(B)$. 2) $A\subset B$ et $\mu(A)<\infty\Rightarrow\mu(B\setminus A)=\mu(B)-\mu(A)$. 3) $\mu(A\cup B)+\mu(A\cap B)=\mu(A)+\mu(B)$. 4) Si $\mu(A\cap B)<\infty$ : $\mu(A\cup B)=\mu(A)+\mu(B)-\mu(A\cap B)$.`]},
  m_boole:{k:'Lemme 3.9 & Proposition 3.10', t:R`Union disjointe et inégalité de Boole`, b:[
    R`Lemme : avec $B_0=A_0$ et $B_n=A_n\setminus(A_0\cup\dots\cup A_{n-1})$, les $B_n$ sont deux à deux disjoints et $\bigcup_nA_n=\bigcup_nB_n$.`,
    R`Boole : pour toute suite $(A_n)$ d'éléments de $\cA$, $\mu\Big(\bigcup_nA_n\Big)\le\sum_n\mu(A_n)$ ($\mu$ est $\sigma$-sous-additive).`]},
  m_cont:{k:'Théorème 3.12', t:R`Continuité monotone`, b:[
    R`1) Si $(A_n)$ est croissante : $\mu\Big(\bigcup_nA_n\Big)=\lim_n\uparrow\mu(A_n)$.`,
    R`2) Si $(A_n)$ est décroissante **et** $\mu(A_0)<\infty$ : $\mu\Big(\bigcap_nA_n\Big)=\lim_n\downarrow\mu(A_n)$.`]},
  m_comb:{k:'Théorème 3.13 & Corollaire 3.14', t:R`Combinaison linéaire positive de mesures`, b:[
    R`Si $(\mu_i)_{i\in I}$ sont des mesures sur $(\Omega,\cA)$ et $\alpha_i\in[0,+\infty]$, alors $\mu=\sum_{i\in I}\alpha_i\mu_i$, définie par $\mu(A)=\sum_i\alpha_i\mu_i(A)$, est une mesure.`]},
  m_dirac:{k:'Définition 3.6 & Proposition 3.7', t:R`Mesure de Dirac`, b:[
    R`$\delta_a(A)=1$ si $a\in A$, $0$ si $a\notin A$ ; autrement dit $\delta_a(A)=\ind_A(a)$. $\delta_a$ est une mesure de probabilité.`]},
  m_discrete:{k:'Définition 3.15', t:R`Mesure discrète, mesure de comptage`, b:[
    R`$\mu_d=\sum_{x\in\Omega}\varphi(x)\delta_x$, avec $\varphi:\Omega\to[0,\infty]$ : $\mu_d(A)=\sum_{x\in A}\varphi(x)$. Si $\sum_x\varphi(x)=1$, c'est une probabilité.`,
    R`Comptage ($\varphi=\ind_\Omega$) : $\mu_c(A)=\mathrm{card}(A)$ si $A$ est fini, $+\infty$ sinon. Comptage de $S$ ($\varphi=\ind_S$) : $\mu_c(A)=\mathrm{card}(S\cap A)$.`]},
  m_lebesgue:{k:'Théorème 3.19, Propositions 3.20 & 3.21', t:R`Mesure de Lebesgue`, b:[
    R`Il existe une unique mesure $\lambda_d$ sur $(\R^d,\cB(\R^d))$ telle que $\lambda_d(]a_1,b_1[\times\dots\times]a_d,b_d[)=(b_1-a_1)\cdots(b_d-a_d)$.`,
    R`$\lambda_d$ est $\sigma$-finie ; $\lambda_d(\{a\})=0$ ; tout ensemble discret est de mesure nulle ; $\lambda([a,b])=\lambda(]a,b[)=b-a$ ; $\lambda_d$ est invariante par isométrie (translation, symétrie, rotation).`]},
  m_neglig:{k:'Définition 3.16, Proposition 3.17 & Définition 3.18', t:R`Ensemble négligeable, presque partout`, b:[
    R`$B\subset\Omega$ est $\mu$-négligeable s'il existe $A\in\cA$ avec $B\subset A$ et $\mu(A)=0$.`,
    R`Toute partie d'un négligeable est négligeable ; toute union discrète de négligeables est négligeable.`,
    R`Une propriété est vraie $\mu$-p.p. si l'ensemble des points où elle est fausse est négligeable. Ex. : $f=g$ $\mu$-p.p. signifie $\mu(\{f\neq g\})=0$.`]},
  m_mesurable:{k:'Définition 4.1 & Proposition 4.2', t:R`Application mesurable`, b:[
    R`$f:(\Omega_1,\cA_1)\to(\Omega_2,\cA_2)$ est mesurable si $\forall A_2\in\cA_2,\ f^{-1}(A_2)\in\cA_1$. La mesurabilité dépend des tribus choisies au départ et à l'arrivée.`,
    R`Toute application constante est mesurable. $\ind_A$ est mesurable de $(\Omega,\cA)$ dans $(\R,\cB(\R))$ si et seulement si $A\in\cA$.`]},
  m_engmes:{k:'Théorème 4.4, Lemmes 4.9 & 4.10', t:R`Mesurabilité et tribu engendrée`, b:[
    R`Si $\cA_2=\sigma(\cC)$ : $f$ est mesurable $\iff f^{-1}(\cC)\subset\cA_1$.`,
    R`Pour $f:\Omega\to\R$ : $f$ mesurable $\iff\{f\le a\}\in\cA\ \forall a$ $\iff\{f<a\}\in\cA\ \forall a$ $\iff\{f\ge a\}\in\cA\ \forall a$ $\iff\{f>a\}\in\cA\ \forall a$.`]},
  m_operations:{k:'Prop. 4.3, Prop. 4.7, Th. 4.11 & Th. 4.12', t:R`Opérations sur les fonctions mesurables`, b:[
    R`Une composée d'applications mesurables est mesurable. Toute application continue est borélienne.`,
    R`$f,g$ mesurables, $\alpha\in\R$ : $|f|$, $\alpha f$, $f+g$, $fg$, $\sup(f,g)$, $\inf(f,g)$ sont mesurables ; $\frac fg$ aussi si $g$ ne s'annule pas.`,
    R`$(f_n)$ mesurables : $\sup_nf_n$, $\inf_nf_n$, $\limsup_nf_n$, $\liminf_nf_n$ sont mesurables ; si $f_n\to f$ simplement, $f$ est mesurable.`]},
  m_image:{k:'Théorème 4.5', t:R`Mesure image`, b:[
    R`Si $f:(\Omega_1,\cA_1,\mu_1)\to(\Omega_2,\cA_2)$ est mesurable, $\mu_f(B)=\mu_1\big(f^{-1}(B)\big)$ définit une mesure sur $(\Omega_2,\cA_2)$ : la mesure image de $\mu_1$ par $f$.`]},
  m_indic:{k:'Définition 1.4', t:R`Fonction indicatrice`, b:[
    R`$\ind_A(\omega)=1$ si $\omega\in A$, $0$ sinon. $\ind_\emptyset=0$ (fonction nulle), $\ind_\Omega=1$.`]}
});

/* ---------- Notions : intuition + en clair ---------- */
Object.assign(CL, {
  tribu:{nom:R`Tribu : la liste des ensembles mesurables`, f:['m_tribu'],
    intu:R`En proba, la tribu, c'est l'ensemble des **événements** dont on a le droit de parler. En data : si ton dataset n'a qu'une colonne « tranche d'âge », tu peux filtrer « 18-25 ans » mais pas « 21 ans pile ». La tribu, c'est la liste des filtres possibles.`,
    clair:R`Pour montrer qu'une famille est une tribu : trois vérifications, $\Omega$ dedans, stable par complémentaire, stable par union dénombrable. Pour montrer que ce **n'en est pas** une : un seul ensemble manquant suffit (souvent un complémentaire ou une union).`,
    piege:R`Stable par union **dénombrable**, pas quelconque (c'est une topologie qui est stable par union quelconque).`},
  algebre:{nom:R`Algèbre ou tribu ?`, f:['m_algebre'],
    intu:R`Une algèbre, c'est une tribu « version finie » : elle n'est stable que par union **finie**. Sur un $\Omega$ fini, les deux notions sont identiques.`,
    clair:R`Astuce de comptage : une algèbre finie a exactement $2^n$ éléments, où $n$ est son nombre d'**atomes** (ses plus petits ensembles non vides). Une famille de 3 ou 6 ensembles n'est donc jamais une algèbre.`},
  engendree:{nom:R`Tribu engendrée $\sigma(\cC)$`, f:['m_engendree','m_partition','m_inter'],
    intu:R`Tu donnes quelques ensembles « de base » ; $\sigma(\cC)$ = tout ce qu'on peut fabriquer avec eux (complémentaires, unions et intersections dénombrables). C'est la plus petite tribu qui les contient.`,
    clair:R`Méthode pratique : 1) découper $\Omega$ en **atomes**, les morceaux qu'on ne peut plus couper avec les ensembles donnés ; 2) $\sigma(\cC)$ = toutes les unions d'atomes. Avec $n$ atomes, on obtient $2^n$ ensembles.`,
    ex:R`$\sigma(\{A\})$ : deux atomes $A$ et $A^c$, donc $2^2=4$ ensembles : $\{\emptyset,A,A^c,\Omega\}$.`},
  borel:{nom:R`Tribu de Borel $\cB(\R)$`, f:['m_borel'],
    intu:R`Les boréliens, ce sont tous les ensembles « raisonnables » de $\R$ : intervalles, points, $\mathbb Q$, et tout ce qu'on obtient en les combinant un nombre dénombrable de fois. Tout ce que tu croiseras en exo est borélien.`,
    clair:R`Pour montrer qu'un ensemble est borélien : l'écrire comme union ou intersection **dénombrable** d'intervalles, ou comme complémentaire d'un borélien. L'exemple clé : $\{a\}=\bigcap_{n\ge1}\,]a-\frac1n,a+\frac1n[$.`,
    piege:R`On indexe par $n\in\N^*$ (dénombrable), jamais par « tous les $\varepsilon>0$ ».`},
  recip:{nom:R`Image réciproque $f^{-1}(B)$`, f:['m_recip'],
    intu:R`$f^{-1}(B)$, c'est « tous les points qui tombent dans $B$ ». En SQL : SELECT ω WHERE f(ω) IN B. C'est un **filtre**.`,
    clair:R`$f^{-1}$ respecte tout : complémentaire, unions, intersections. C'est pour ça qu'on définit la mesurabilité avec $f^{-1}$ et pas avec $f$.`,
    piege:R`L'image directe $f(A)$, elle, ne respecte pas le complémentaire : l'image directe d'une tribu n'est en général pas une tribu.`},
  mesure:{nom:R`Mesure`, f:['m_mesure','m_prop'],
    intu:R`Une mesure donne une « taille » $\ge0$ à chaque ensemble mesurable, et la taille d'un tout coupé en morceaux **disjoints** est la somme des tailles. Longueur, aire, nombre de points, probabilité : ce sont toutes des mesures.`,
    clair:R`Pour montrer que $\mu$ est une mesure : valeurs dans $[0,+\infty]$, $\mu(\emptyset)=0$, et $\sigma$-additivité sur des ensembles deux à deux disjoints. Pour calculer : découper en morceaux disjoints, puis additionner.`,
    piege:R`On ne soustrait que des quantités **finies** : $+\infty-(+\infty)$ n'a pas de sens.`},
  usuelles:{nom:R`Dirac, comptage, mesures discrètes`, f:['m_dirac','m_discrete','m_comb'],
    intu:R`$\delta_a$ répond à « est-ce que $a$ est dedans ? » (1 ou 0). Le comptage répond à « combien de points ? ». Une mesure discrète $\sum\varphi(x)\delta_x$ pose un **poids** $\varphi(x)$ sur chaque point : Bernoulli, binomiale, Poisson sont des mesures discrètes.`,
    clair:R`Pour calculer $\mu(A)$ avec une mesure discrète : lister les points chargés qui sont dans $A$ et additionner leurs poids.`,
    ex:R`$\mu=\sum_{p\in\N}p\,\delta_p$ : $\mu([1,3])=1+2+3=6$.`},
  lebesgue:{nom:R`Mesure de Lebesgue $\lambda$`, f:['m_lebesgue'],
    intu:R`C'est la longueur, étendue à tous les boréliens (aire en dimension 2, volume en dimension 3). Un point a une longueur nulle, donc tout ensemble dénombrable ($\Z$, $\mathbb Q$) aussi.`,
    clair:R`$\lambda([a,b])=b-a$ avec ou sans les bornes, $\lambda(\{a\})=0$, $\lambda(\text{dénombrable})=0$, invariance par translation et rotation.`,
    piege:R`$\lambda(\{a\})=0$ pour tout $a$ ne donne **pas** $\lambda(\R)=0$ : $\R$ n'est pas dénombrable, on ne peut pas sommer.`},
  continuite:{nom:R`Continuité monotone et Boole`, f:['m_cont','m_boole'],
    intu:R`Si les ensembles grossissent, leur mesure tend vers la mesure de l'union. S'ils rétrécissent, elle tend vers celle de l'intersection, mais seulement si on part d'une mesure **finie**.`,
    clair:R`Union croissante : $\mu(\bigcup A_n)=\lim\mu(A_n)$. Intersection décroissante avec $\mu(A_0)<\infty$ : $\mu(\bigcap A_n)=\lim\mu(A_n)$. Boole, toujours vraie : $\mu(\bigcup A_n)\le\sum\mu(A_n)$.`,
    piege:R`Contre-exemple du cours : $A_n=\{n,n+1,\dots\}$ avec le comptage. $\mu_c(A_n)=+\infty$ pour tout $n$, mais $\bigcap A_n=\emptyset$.`},
  neglig:{nom:R`Négligeable et presque partout`, f:['m_neglig'],
    intu:R`Un ensemble négligeable, c'est de la « poussière » que la mesure ne voit pas. « Presque partout », c'est « partout sauf sur de la poussière ». En proba, on dit « presque sûrement ».`,
    clair:R`$B$ est négligeable s'il est **contenu** dans un ensemble mesurable de mesure nulle ($B$ lui-même peut ne pas être mesurable). Une union dénombrable de négligeables est négligeable.`,
    piege:R`Les ensembles négligeables dépendent de la mesure : pour $\lambda$, $\{0\}$ est négligeable ; pour $\delta_0$, c'est $\R^*$ qui l'est.`},
  mesurable:{nom:R`Application mesurable`, f:['m_mesurable','m_engmes'],
    intu:R`$f$ est mesurable si la question « $f(\omega)$ est-il dans $B$ ? » donne toujours un ensemble mesurable. En proba, c'est exactement une **variable aléatoire** : on a le droit de calculer $P(X\le a)$.`,
    clair:R`Définition : $f^{-1}(B)\in\cA_1$ pour tout $B\in\cA_2$. En pratique on ne teste que des générateurs : pour une fonction réelle, il suffit que $\{f\le a\}\in\cA$ pour tout $a\in\R$.`,
    ex:R`$\Omega=\{1,2,3\}$, $\cA=\{\emptyset,\{1,2\},\{3\},\Omega\}$ : $\ind_{\{1\}}$ n'est pas mesurable car $\{\ind_{\{1\}}=1\}=\{1\}\notin\cA$. La tribu ne sait pas séparer 1 et 2, donc $f$ doit avoir la même valeur en 1 et en 2.`,
    piege:R`La mesurabilité dépend des **tribus**, pas de la continuité ni de la « forme » de $f$.`},
  operations:{nom:R`Montrer qu'une fonction est mesurable : la boîte à outils`, f:['m_operations','m_indic'],
    intu:R`On ne refait presque jamais la définition : on assemble des briques déjà mesurables, comme des Lego.`,
    clair:R`1) Continue $\Rightarrow$ borélienne. 2) Somme, produit, quotient, $|f|$, sup, inf de mesurables : mesurable. 3) Composée de mesurables : mesurable. 4) Limite simple, sup, inf, lim sup, lim inf d'une **suite** de mesurables : mesurable. 5) $\ind_A$ mesurable $\iff A$ mesurable.`,
    ex:R`$\{f<g\}=(g-f)^{-1}(]0,+\infty[)$ est mesurable, car $g-f$ l'est.`},
  image:{nom:R`Mesure image`, f:['m_image'],
    intu:R`C'est la **loi** d'une variable aléatoire : $P_X(B)=P(X\in B)=P\big(X^{-1}(B)\big)$. On transporte la mesure de $\Omega$ (abstrait) vers $\R$ (concret).`,
    clair:R`$\mu_f(B)=\mu\big(f^{-1}(B)\big)$. Pour prouver que c'est une mesure : $f^{-1}$ envoie des ensembles disjoints sur des ensembles disjoints, puis on utilise la $\sigma$-additivité de $\mu$.`}
});

/* ---------- Groupes ---------- */
var G1 = [
  {n:1, short:'Partie A', title:'Tribus', hero:'#6d28d9'},
  {n:2, short:'Partie B', title:'Mesures', hero:'#0f766e'},
  {n:3, short:'Partie C', title:'Applications mesurables', hero:'#1d4ed8'},
  {n:4, short:'Partie D', title:'Exemples du cours', hero:'#be123c'}
];

/* ---------- Exercices du TD ---------- */
var EX1 = [
{ id:'m-ex1', g:1, num:1, icon:'layers', title:'Quelles familles sont des tribus ?', tags:['Définition de tribu','Condition sur Ω','Dénombrable'],
  idee:R`On teste les trois axiomes famille par famille. Quand un axiome peut échouer, on cherche la condition sur $\Omega$ qui le sauve.`,
  intro:[R`Pour chaque cas, donner des conditions sur $\Omega$ pour que $\cA$ soit une tribu sur $\Omega$.`],
  qs:[{n:'1)', t:R`$\cA=\{\emptyset,\Omega\}$.`},{n:'2)', t:R`$\cA=\cP(\Omega)$.`},{n:'3)', t:R`$\cA=\{\emptyset,\{\omega\},\Omega\}$ où $\omega\in\Omega$.`},{n:'4)', t:R`$\cA=\{\emptyset,\{\omega\},\{\omega\}^c,\Omega\}$ où $\omega\in\Omega$.`},{n:'5)', t:R`$\cA$ est la classe des parties finies de $\Omega$.`},{n:'6)', t:R`$\cA$ est la classe des parties discrètes de $\Omega$.`},{n:'7)', t:R`$\cA=\{A\in\cP(\Omega)\ :\ A\text{ est discret ou }A^c\text{ est discret}\}$.`}],
  cours:['tribu','engendree'],
  methode:[
    K('Tester Ω ∈ 𝒜', R`C'est souvent là que ça casse : si $\Omega$ est infini, $\Omega$ n'est pas une partie finie (questions 5 et 6).`),
    K('Tester le complémentaire', R`Regarde chaque ensemble et son complémentaire (question 3).`),
    K('Tester l\'union dénombrable', R`Distingue selon la nature des ensembles qu'on réunit (question 7).`, R`Une union dénombrable d'ensembles dénombrables est dénombrable : c'est la clé des questions 6 et 7.`),
    K('Conclure par une condition', R`Réponds « toujours », « jamais » ou « si et seulement si $\Omega$ est… ».`)
  ],
  corrige:[
    {q:'1) et 2)', s:[1,2,3], b:[R`$\{\emptyset,\Omega\}$ : $\Omega$ est dedans, $\emptyset^c=\Omega$, $\Omega^c=\emptyset$, et toute union vaut $\emptyset$ ou $\Omega$. **Toujours une tribu** (tribu grossière).`, R`$\cP(\Omega)$ contient toutes les parties, donc tous les complémentaires et toutes les unions. **Toujours une tribu** (tribu fine).`]},
    {q:'3)', s:[2,4], b:[R`Le complémentaire $\Omega\setminus\{\omega\}$ doit être dans $\cA$. Il ne peut pas valoir $\{\omega\}$ (il ne contient pas $\omega$) ni $\Omega$ (il ne contient pas $\omega$) ; il faut donc $\Omega\setminus\{\omega\}=\emptyset$, c'est-à-dire $\Omega=\{\omega\}$.`, R`Réciproquement, si $\Omega=\{\omega\}$, alors $\cA=\{\emptyset,\Omega\}$ est une tribu. **Condition : $\Omega$ est le singleton $\{\omega\}$.**`]},
    {q:'4)', s:[1,2,3], b:[R`C'est $\sigma(\{\{\omega\}\})$ : $\Omega$ est dedans, les ensembles sont complémentaires deux à deux, et toute union d'éléments de la liste vaut $\emptyset$, $\{\omega\}$, $\{\omega\}^c$ ou $\Omega$. **Toujours une tribu.**`]},
    {q:'5)', s:[1,4], b:[R`Si $\Omega$ est infini, $\Omega$ n'est pas une partie finie : $\Omega\notin\cA$, ce n'est pas une tribu. Si $\Omega$ est fini, toutes ses parties sont finies, donc $\cA=\cP(\Omega)$, qui est une tribu. **Condition : $\Omega$ fini.**`]},
    {q:'6)', s:[1,3,4], b:[R`Même raisonnement : il faut $\Omega\in\cA$, donc $\Omega$ discret ; alors toutes ses parties sont discrètes et $\cA=\cP(\Omega)$. **Condition : $\Omega$ discret** (fini ou dénombrable).`]},
    {q:'7)', s:[1,2,3], b:[R`(1) $\Omega^c=\emptyset$ est discret, donc $\Omega\in\cA$. (2) La définition est symétrique en $A$ et $A^c$ : $\cA$ est stable par complémentaire.`, R`(3) Soit $(A_n)$ une suite d'éléments de $\cA$. • Si tous les $A_n$ sont discrets, $\bigcup A_n$ est une union dénombrable d'ensembles dénombrables : elle est discrète. • Sinon, il existe $n_0$ tel que $A_{n_0}^c$ soit discret ; alors $\Big(\bigcup A_n\Big)^c=\bigcap A_n^c\subset A_{n_0}^c$ est discret.`, R`Dans les deux cas $\bigcup A_n\in\cA$. **Toujours une tribu** (c'est la tribu « dénombrable ou co-dénombrable » ; si $\Omega$ est discret, c'est $\cP(\Omega)$).`]}
  ],
  concl:R`Toujours une tribu : 1, 2, 4, 7. Seulement si $\Omega=\{\omega\}$ : 3. Seulement si $\Omega$ est fini : 5. Seulement si $\Omega$ est discret : 6.`
},
{ id:'m-ex2', g:1, num:2, icon:'table', title:'Algèbres sur {1, 2, 3, 4}', tags:['Algèbre','Atomes','Comptage en 2ⁿ'],
  idee:R`Trois vérifications : $\Omega$ dedans, complémentaires, unions. Le nombre d'éléments, qui doit être une puissance de 2, donne la réponse en un coup d'œil.`,
  intro:[R`Soit $\Omega=\{1,2,3,4\}$. Est-ce que l'une des familles d'ensembles suivantes est une algèbre sur $\Omega$ ?`],
  qs:[{n:'1)', t:R`$\cA_1=\{\emptyset,\{1,2\},\{3,4\}\}$.`},{n:'2)', t:R`$\cA_2=\{\emptyset,\Omega,\{1\},\{2,3,4\},\{1,2\},\{3,4\}\}$.`},{n:'3)', t:R`$\cA_3=\{\emptyset,\Omega,\{1\},\{2\},\{1,2\},\{3,4\},\{2,3,4\},\{1,3,4\}\}$.`}],
  cours:['algebre','engendree'],
  methode:[
    K('Compter les éléments', R`Une algèbre finie a $2^n$ éléments : 3 ou 6 éléments, ce n'est pas une algèbre.`),
    K('Exhiber l\'ensemble manquant', R`Pour rédiger un « non », donne un complémentaire ou une union qui n'est pas dans la famille.`),
    K('Pour un « oui » : repérer les atomes', R`Si la famille est exactement l'ensemble des unions d'une partition de $\Omega$, c'est une algèbre.`)
  ],
  corrige:[
    {q:'1)', s:[1,2], b:[R`$\Omega\notin\cA_1$ : **non**.`]},
    {q:'2)', s:[1,2], b:[R`$\{1\}\in\cA_2$ et $\{3,4\}\in\cA_2$, mais $\{1\}\cup\{3,4\}=\{1,3,4\}\notin\cA_2$ : **non** (d'ailleurs 6 n'est pas une puissance de 2).`]},
    {q:'3)', s:[3], b:[R`Les atomes sont $\{1\}$, $\{2\}$ et $\{3,4\}$ : ils forment une partition de $\Omega$. Leurs unions donnent exactement $2^3=8$ ensembles : $\emptyset$, $\{1\}$, $\{2\}$, $\{3,4\}$, $\{1,2\}$, $\{1,3,4\}$, $\{2,3,4\}$, $\Omega$. C'est $\cA_3$.`, R`Donc $\cA_3=\sigma(\{\{1\},\{2\},\{3,4\}\})$ : **oui**, c'est une algèbre (et même une tribu, puisqu'elle est finie).`]}
  ],
  concl:R`$\cA_1$ non ($\Omega$ manque) ; $\cA_2$ non ($\{1,3,4\}$ manque) ; $\cA_3$ oui (atomes $\{1\}$, $\{2\}$, $\{3,4\}$).`
},
{ id:'m-ex3', g:1, num:3, icon:'layers', title:'Intersection et union de tribus', tags:['Intersection de tribus','Contre-exemple'],
  idee:R`Une intersection de tribus hérite des trois axiomes. Une union, non : deux ensembles venant de deux tribus différentes n'ont aucune raison d'avoir leur union dans l'une des deux.`,
  intro:[R`Soit $(\cT_i)_{i\in I}$ une famille de tribus sur $\Omega$, où $I$ est un ensemble d'indices quelconque.`],
  qs:[{n:'1)', t:R`Montrer que $\cT=\bigcap_{i\in I}\cT_i$ est une tribu sur $\Omega$.`},{n:'2)', t:R`Une union de tribus n'est en général pas une tribu : donner un exemple.`}],
  cours:['tribu','engendree'],
  methode:[
    K('Traduire l\'appartenance', R`$A\in\cT\iff A\in\cT_i$ pour tout $i\in I$.`),
    K('Vérifier chaque axiome dans chaque 𝒯ᵢ', R`Puis remonter à $\cT$.`),
    K('Contre-exemple minimal', R`$\Omega=\{1,2,3\}$ et deux tribus engendrées chacune par un singleton.`)
  ],
  corrige:[
    {q:'1)', s:[1,2], b:[R`• $\Omega\in\cT_i$ pour tout $i$, donc $\Omega\in\cT$. • Si $A\in\cT$ : pour tout $i$, $A\in\cT_i$ donc $A^c\in\cT_i$ ; ainsi $A^c\in\cT$. • Si $(A_n)\subset\cT$ : pour tout $i$, $(A_n)\subset\cT_i$ donc $\bigcup A_n\in\cT_i$ ; ainsi $\bigcup A_n\in\cT$. **$\cT$ est une tribu.**`]},
    {q:'2)', s:[3], b:[R`$\Omega=\{1,2,3\}$, $\cT_1=\sigma(\{1\})=\{\emptyset,\{1\},\{2,3\},\Omega\}$ et $\cT_2=\sigma(\{2\})=\{\emptyset,\{2\},\{1,3\},\Omega\}$.`, R`$\cT_1\cup\cT_2$ contient $\{1\}$ et $\{2\}$ mais pas $\{1,2\}$ : elle n'est pas stable par union, **ce n'est pas une tribu**.`]}
  ],
  concl:R`Intersection de tribus : toujours une tribu. Union : pas forcément ($\{1\}\cup\{2\}$ manque).`
},
{ id:'m-ex4', g:1, num:4, icon:'filter', title:'Image réciproque et image directe d\'une tribu', tags:['Image réciproque','Tribu f⁻¹(𝓑)','Contre-exemple'],
  idee:R`$f^{-1}$ respecte toutes les opérations, donc l'image réciproque d'une tribu est une tribu. L'image directe ne respecte pas le complémentaire : ça casse dès que $f$ n'est pas surjective.`,
  intro:[R`Soit $E$ un ensemble non vide et $f:\Omega\to E$ une application quelconque.`],
  qs:[{n:'1)', t:R`Soit $\cB$ une tribu sur $E$. On pose $\cA=f^{-1}(\cB)=\{f^{-1}(B)\ ;\ B\in\cB\}$. Montrer que $\cA$ est une tribu sur $\Omega$.`, s:[R`Application : $\Omega=\{-1,0,1,2\}$ ; $E=\{0,1,4\}$ ; $\cB=\cP(E)$ et $f:x\mapsto x^2$. Déterminer $f^{-1}(\cB)$.`]},{n:'2)', t:R`Si $\cA$ est une tribu sur $\Omega$, $f(\cA)=\{f(A)\ ;\ A\in\cA\}$ n'est en général pas une tribu sur $E$. Donner un exemple.`}],
  cours:['recip','tribu'],
  methode:[
    K('Utiliser la Proposition 1.2', R`Chaque axiome pour $\cA$ vient de l'axiome correspondant pour $\cB$, grâce à $f^{-1}(B^c)=(f^{-1}(B))^c$ et $f^{-1}(\bigcup B_n)=\bigcup f^{-1}(B_n)$.`),
    K('Application : regrouper par valeur', R`Calcule $f^{-1}$ de chaque singleton de $E$ : les $f^{-1}(B)$ sont toutes les unions de ces blocs.`),
    K('Image directe', R`Prends $f$ non surjective : alors $E\notin f(\cA)$.`)
  ],
  corrige:[
    {q:'1)', s:[1], b:[R`• $\Omega=f^{-1}(E)$ avec $E\in\cB$ : $\Omega\in\cA$. • Si $A=f^{-1}(B)$, alors $A^c=f^{-1}(B^c)$ avec $B^c\in\cB$. • Si $A_n=f^{-1}(B_n)$, alors $\bigcup A_n=f^{-1}\big(\bigcup B_n\big)$ avec $\bigcup B_n\in\cB$. **$\cA$ est une tribu.**`]},
    {q:'Application', s:[2], b:[R`$f(-1)=1$, $f(0)=0$, $f(1)=1$, $f(2)=4$. Blocs : $f^{-1}(\{0\})=\{0\}$, $f^{-1}(\{1\})=\{-1,1\}$, $f^{-1}(\{4\})=\{2\}$.`, R`$f^{-1}(\cP(E))$ = toutes les unions de blocs : $$\{\emptyset,\ \{0\},\ \{-1,1\},\ \{2\},\ \{-1,0,1\},\ \{0,2\},\ \{-1,1,2\},\ \Omega\}$$ soit 8 ensembles. $\{-1\}$ n'y est pas : $f$ ne « sépare » pas $-1$ et $1$.`]},
    {q:'2)', s:[3], b:[R`$\Omega=\{1,2\}$, $\cA=\cP(\Omega)$, $E=\{a,b,c\}$, $f(1)=a$, $f(2)=b$. Alors $f(\cA)=\{\emptyset,\{a\},\{b\},\{a,b\}\}$ : $E\notin f(\cA)$, **ce n'est pas une tribu sur $E$**.`]}
  ],
  concl:R`$f^{-1}(\cB)$ est toujours une tribu ; $f(\cA)$ pas forcément. Application : 8 ensembles, unions de $\{0\}$, $\{-1,1\}$, $\{2\}$.`
},
{ id:'m-ex5', g:1, num:5, icon:'layers', title:'Tribu engendrée par {A}, puis par {A, B}', tags:['Tribu engendrée','Atomes','Jusqu\'à 16 ensembles'],
  idee:R`On découpe $\Omega$ en atomes : $A\cap B$, $A\cap B^c$, $A^c\cap B$, $A^c\cap B^c$. La tribu engendrée, c'est toutes les unions d'atomes.`,
  intro:[R`Soit $A$ et $B$ deux sous-ensembles non vides de $\Omega$.`],
  qs:[{n:'1)', t:R`Construire la tribu engendrée par $\{A\}$. Justifier votre réponse.`},{n:'2)', t:R`Construire la tribu engendrée par $\{A,B\}$. Justifier votre réponse.`}],
  cours:['engendree'],
  methode:[
    K('Proposer une famille', R`Toutes les unions d'atomes.`),
    K('C\'est une tribu qui contient 𝒞', R`Les atomes non vides forment une partition : Proposition 2.9.`),
    K('C\'est la plus petite', R`Toute tribu qui contient $A$ et $B$ contient les atomes (intersections de $A$, $B$ et de leurs complémentaires), donc leurs unions.`, R`Certains atomes peuvent être vides (par exemple si $A\subset B$) : on les retire, et la tribu a moins de 16 éléments.`)
  ],
  corrige:[
    {q:'1)', s:[1,2,3], b:[R`Si $A=\Omega$ : $\sigma(\{A\})=\{\emptyset,\Omega\}$. Sinon, $\{\emptyset,A,A^c,\Omega\}$ est une tribu (complémentaires deux à deux, toute union est dans la liste) qui contient $A$ ; et toute tribu contenant $A$ contient $\emptyset$, $\Omega$, $A$ et $A^c$. Donc $\boxed{\sigma(\{A\})=\{\emptyset,A,A^c,\Omega\}}$.`]},
    {q:'2)', s:[1,2,3], b:[R`Atomes : $C_1=A\cap B$, $C_2=A\cap B^c$, $C_3=A^c\cap B$, $C_4=A^c\cap B^c$. Les atomes non vides forment une partition de $\Omega$, donc $\cT=\{\text{unions d'atomes}\}$ est une tribu (Prop. 2.9). Elle contient $A=C_1\cup C_2$ et $B=C_1\cup C_3$.`, R`Réciproquement, toute tribu contenant $A$ et $B$ contient chaque $C_k$ (intersection de $A$ ou $A^c$ avec $B$ ou $B^c$), donc toutes leurs unions : $\cT$ est la plus petite, $\cT=\sigma(\{A,B\})$.`, R`Si les quatre atomes sont non vides, on obtient $2^4=16$ ensembles : $\emptyset$, $\Omega$, les 4 atomes, $A$, $B$, $A^c$, $B^c$, $A\cup B$, $A\cup B^c$, $A^c\cup B$, $A^c\cup B^c$, $(A\cap B^c)\cup(A^c\cap B)$ et $(A\cap B)\cup(A^c\cap B^c)$.`]}
  ],
  concl:R`$\sigma(\{A\})=\{\emptyset,A,A^c,\Omega\}$ ; $\sigma(\{A,B\})$ = unions des 4 atomes, soit au plus 16 ensembles.`
},
{ id:'m-ex6', g:1, num:6, icon:'filter', title:'Image réciproque d\'une tribu engendrée', tags:['f⁻¹(σ(𝒞)) = σ(f⁻¹(𝒞))','Double inclusion','Tribu auxiliaire'],
  idee:R`Double inclusion. Le sens facile : $f^{-1}(\sigma(\cC))$ est une tribu qui contient $f^{-1}(\cC)$. Le sens difficile utilise une **tribu auxiliaire** $\cA'$ : l'ensemble des $B$ dont l'image réciproque est dans $\cA$.`,
  intro:[R`Soit $E$ un ensemble, $f:\Omega\to E$ une application et $\cC$ une partie de $\cP(E)$. On veut montrer que l'image réciproque de la tribu engendrée par $\cC$ est la tribu engendrée par l'image réciproque de $\cC$.`],
  qs:[{n:'1)', t:R`Montrer que $f^{-1}(\cC)\subset f^{-1}(\sigma(\cC))$ et que $\cA=\sigma(f^{-1}(\cC))\subset f^{-1}(\sigma(\cC))$.`},{n:'2)', t:R`On pose $\cA'=\{B\in\cP(E)\ :\ f^{-1}(B)\in\cA\}$. Montrer que $\cA'$ est une tribu sur $E$ contenant $\cC$.`},{n:'3)', t:R`En déduire que $f^{-1}(\sigma(\cC))\subset f^{-1}(\cA')$ et conclure.`},{n:'4)', t:R`Application : $\Omega=\{-1,0,1\}$ ; $E=\{0,1,2,3,4\}$ et $f:x\mapsto x^2$. Déterminer $f^{-1}(\cP(E))$.`}],
  cours:['engendree','recip'],
  methode:[
    K('Sens ⊂ (facile)', R`$f^{-1}(\sigma(\cC))$ est une tribu (exercice 4) qui contient $f^{-1}(\cC)$ : elle contient donc la plus petite.`),
    K('Tribu auxiliaire', R`Vérifie les trois axiomes pour $\cA'$ avec la Proposition 1.2.`),
    K('Sens ⊃', R`$\sigma(\cC)\subset\cA'$ (plus petite tribu), puis on applique $f^{-1}$.`, R`$f^{-1}(\cA')\subset\cA$ est vrai par la **définition même** de $\cA'$ : c'est tout l'intérêt de la construction.`)
  ],
  corrige:[
    {q:'1)', s:[1], b:[R`$\cC\subset\sigma(\cC)$ donc $f^{-1}(\cC)\subset f^{-1}(\sigma(\cC))$. Par l'exercice 4, $f^{-1}(\sigma(\cC))$ est une tribu sur $\Omega$ qui contient $f^{-1}(\cC)$ : elle contient la plus petite tribu contenant $f^{-1}(\cC)$, c'est-à-dire $\cA=\sigma(f^{-1}(\cC))\subset f^{-1}(\sigma(\cC))$.`]},
    {q:'2)', s:[2], b:[R`• $f^{-1}(E)=\Omega\in\cA$ : $E\in\cA'$. • $B\in\cA'\Rightarrow f^{-1}(B^c)=(f^{-1}(B))^c\in\cA$ : $B^c\in\cA'$. • $(B_n)\subset\cA'\Rightarrow f^{-1}(\bigcup B_n)=\bigcup f^{-1}(B_n)\in\cA$. Donc $\cA'$ est une tribu.`, R`Pour $C\in\cC$ : $f^{-1}(C)\in f^{-1}(\cC)\subset\cA$, donc $C\in\cA'$. Ainsi $\cC\subset\cA'$.`]},
    {q:'3)', s:[3], b:[R`$\cA'$ est une tribu contenant $\cC$, donc $\sigma(\cC)\subset\cA'$, puis $f^{-1}(\sigma(\cC))\subset f^{-1}(\cA')\subset\cA$ (par définition de $\cA'$). Avec 1) : $$f^{-1}(\sigma(\cC))=\sigma(f^{-1}(\cC))$$`]},
    {q:'4)', s:[], b:[R`$f(-1)=f(1)=1$ et $f(0)=0$ ; les valeurs 2, 3 et 4 n'ont pas d'antécédent. Pour $B\subset E$, $f^{-1}(B)$ est une union des blocs $f^{-1}(\{0\})=\{0\}$ et $f^{-1}(\{1\})=\{-1,1\}$ : $$f^{-1}(\cP(E))=\{\emptyset,\ \{0\},\ \{-1,1\},\ \Omega\}$$`]}
  ],
  concl:R`$f^{-1}(\sigma(\cC))=\sigma(f^{-1}(\cC))$ par double inclusion ; application : $\{\emptyset,\{0\},\{-1,1\},\Omega\}$.`
},
{ id:'m-ex7', g:1, num:7, icon:'ruler', title:'Boréliens de ℝ et changement de générateurs', tags:['Tribu de Borel','Singleton, ℚ','Générateurs ]−∞, b]'],
  idee:R`Tout se fabrique à partir des $]a,b[$ avec des unions et intersections dénombrables. Pour changer de générateurs, on montre que chaque famille fabrique l'autre.`,
  intro:[R`On note $\cB(\R)$ la tribu borélienne sur $\R$. À partir de la proposition $\cB(\R)=\sigma(\{]a,b[\ :\ a<b\})$ :`],
  qs:[{n:'1)', t:R`Montrer que les ensembles suivants sont des boréliens : les singletons $\{a\}$ ; les intervalles $[a,b]$, $]-\infty,b]$, $[a,+\infty[$ ; l'ensemble des rationnels ; l'ensemble des irrationnels.`},{n:'2)', t:R`Montrer que la tribu de Borel $\cB(\R)$ est aussi engendrée par les intervalles de la forme $]-\infty,b]$.`}],
  cours:['borel','engendree'],
  methode:[
    K('Points et segments', R`Intersections dénombrables d'ouverts qui rétrécissent (indice $n$, rayon $\frac1n$).`),
    K('Demi-droites', R`Unions dénombrables de segments.`),
    K('ℚ et ℝ∖ℚ', R`Union dénombrable de singletons, puis complémentaire.`),
    K('Égalité de deux tribus', R`$\sigma(\cC')\subset\cB(\R)$ car $\cC'\subset\cB(\R)$ ; puis chaque $]a,b[$ s'écrit à partir des $]-\infty,b]$.`, R`Toujours des familles indexées par $n\in\N^*$, jamais « pour tout $\varepsilon>0$ ».`)
  ],
  corrige:[
    {q:'1)', s:[1,2,3], b:[R`$$\{a\}=\bigcap_{n\ge1}\left]a-\tfrac1n,a+\tfrac1n\right[\qquad[a,b]=\bigcap_{n\ge1}\left]a-\tfrac1n,b+\tfrac1n\right[$$`, R`$$]-\infty,b]=\bigcup_{n\ge1}[b-n,b]\qquad[a,+\infty[=\bigcup_{n\ge1}[a,a+n]$$`, R`$\mathbb Q=\bigcup_{q\in\mathbb Q}\{q\}$ (union dénombrable de singletons) et $\R\setminus\mathbb Q=\mathbb Q^c$. La tribu est stable par union et intersection dénombrables et par complémentaire : **tous sont boréliens**.`]},
    {q:'2)', s:[4], b:[R`Soit $\cC'=\{]-\infty,b],\ b\in\R\}$. Par 1), $\cC'\subset\cB(\R)$, donc $\sigma(\cC')\subset\cB(\R)$.`, R`Réciproquement : $]a,b]=]-\infty,b]\cap(]-\infty,a])^c\in\sigma(\cC')$, puis $]a,b[=\bigcup_{n\ge1}\left]a,b-\frac1n\right]\in\sigma(\cC')$. Tous les $]a,b[$ sont dans $\sigma(\cC')$, donc $\cB(\R)\subset\sigma(\cC')$. **Conclusion : $\cB(\R)=\sigma(\cC')$.**`]}
  ],
  concl:R`$\{a\}$, segments, demi-droites, $\mathbb Q$ et $\R\setminus\mathbb Q$ sont boréliens ; $\cB(\R)=\sigma(\{]-\infty,b]\})$.`
},
{ id:'m-ex8', g:2, num:8, icon:'layers', title:'Transformer une union en union disjointe', tags:['Lemme 3.9','Union disjointe','Technique clé'],
  idee:R`Dans $B_n$, on ne garde que « ce qui est nouveau » dans $A_n$. Ce découpage sert partout : il permet d'appliquer la $\sigma$-additivité, qui ne marche que sur des ensembles disjoints.`,
  intro:[R`Soit $(A_n)_{n\in\N}$ une suite d'éléments de $\cP(\Omega)$. On pose $B_0=A_0$ et $B_n=A_n\cap\Big(\bigcup_{i=0}^{n-1}A_i\Big)^c$.`],
  qs:[{n:'1)', t:R`Montrer que $\bigcup_{n\in\N}A_n=\bigcup_{n\in\N}B_n$.`},{n:'2)', t:R`Montrer que les $B_n$ sont disjoints deux à deux.`}],
  cours:['continuite','mesure'],
  methode:[
    K('Inclusion facile', R`$B_n\subset A_n$.`),
    K('Inclusion par le premier indice', R`Pour $x$ dans l'union, prends le plus petit $n$ tel que $x\in A_n$.`),
    K('Disjonction', R`Pour $i<j$ : $B_j$ évite $A_i$, qui contient $B_i$.`)
  ],
  corrige:[
    {q:'1)', s:[1,2], b:[R`$B_n\subset A_n$ donc $\bigcup B_n\subset\bigcup A_n$. Soit $x\in\bigcup A_n$ et $n_0=\min\{n\ :\ x\in A_n\}$ (il existe : partie non vide de $\N$). Alors $x\in A_{n_0}$ et $x\notin A_i$ pour $i<n_0$, donc $x\in B_{n_0}$. Ainsi $\bigcup A_n\subset\bigcup B_n$.`]},
    {q:'2)', s:[3], b:[R`Soit $i<j$. On a $B_i\subset A_i$, et $B_j\subset A_i^c$ car $A_i$ fait partie de $\bigcup_{k<j}A_k$. Donc $B_i\cap B_j\subset A_i\cap A_i^c=\emptyset$.`, R`Remarque : si les $A_n$ sont dans une tribu, les $B_n$ aussi (intersections et complémentaires finis).`]}
  ],
  concl:R`Toute union dénombrable s'écrit comme union dénombrable d'ensembles deux à deux disjoints, de la même tribu.`
},
{ id:'m-ex9', g:2, num:9, icon:'sigma', title:'Formule de Poincaré pour 2 et 3 ensembles', tags:['Mesure finie','Additivité','Inclusion-exclusion'],
  idee:R`On découpe en morceaux disjoints, on additionne, puis on soustrait. La soustraction est permise parce que la mesure est finie.`,
  intro:[R`Soit $\mu$ une mesure finie sur $(\Omega,\cT)$.`],
  qs:[{n:'1)', t:R`Montrer que si $A$ et $B$ appartiennent à $\cT$ : $\mu(A\cup B)=\mu(A)+\mu(B)-\mu(A\cap B)$.`},{n:'2)', t:R`Montrer que si $\mu$ est une probabilité, alors pour tout $A\in\cT$ : $\mu(A^c)=1-\mu(A)$.`},{n:'3)', t:R`Montrer que si $A$, $B$ et $C$ appartiennent à $\cT$ : $$\mu(A\cup B\cup C)=\mu(A)+\mu(B)+\mu(C)-\mu(A\cap B)-\mu(A\cap C)-\mu(B\cap C)+\mu(A\cap B\cap C)$$`}],
  cours:['mesure'],
  methode:[
    K('Découper en morceaux disjoints', R`$A\cup B=A\sqcup(B\setminus A)$ et $B=(B\setminus A)\sqcup(A\cap B)$.`),
    K('Soustraire', R`Possible car tout est fini.`, R`Avec une mesure infinie, on ne soustrait pas : $\infty-\infty$ n'a pas de sens.`),
    K('Trois ensembles', R`Applique 1) à $A$ et $B\cup C$, puis à $B$ et $C$, puis à $A\cap B$ et $A\cap C$.`)
  ],
  corrige:[
    {q:'1)', s:[1,2], b:[R`Par additivité : $\mu(A\cup B)=\mu(A)+\mu(B\setminus A)$ et $\mu(B)=\mu(B\setminus A)+\mu(A\cap B)$. Tout est fini, donc $\mu(B\setminus A)=\mu(B)-\mu(A\cap B)$, d'où le résultat.`]},
    {q:'2)', s:[1], b:[R`$\Omega=A\sqcup A^c$ : $1=\mu(\Omega)=\mu(A)+\mu(A^c)$.`]},
    {q:'3)', s:[3], b:[R`$\mu(A\cup B\cup C)=\mu(A)+\mu(B\cup C)-\mu\big(A\cap(B\cup C)\big)$, avec $\mu(B\cup C)=\mu(B)+\mu(C)-\mu(B\cap C)$.`, R`$A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$ et $(A\cap B)\cap(A\cap C)=A\cap B\cap C$, donc $\mu\big(A\cap(B\cup C)\big)=\mu(A\cap B)+\mu(A\cap C)-\mu(A\cap B\cap C)$. En remplaçant, on obtient la formule.`]}
  ],
  concl:R`Découper en disjoints, additionner, soustraire (mesure finie) : formule de Poincaré.`
},
{ id:'m-ex10', g:2, num:10, icon:'sigma', title:'Somme finie de mesures', tags:['Combinaison linéaire','σ-additivité','Probabilité'],
  idee:R`On vérifie la définition. Le seul point délicat est d'intervertir la somme finie (sur $i$) et la série (sur les morceaux) : c'est permis pour des termes positifs.`,
  intro:[R`Soit $(\Omega,\cT)$ un espace mesurable, $(\mu_i)_{1\le i\le n}$ $n$ mesures sur $(\Omega,\cT)$ et $(\alpha_i)_{1\le i\le n}$ $n$ éléments de $[0,+\infty]$. Pour $A\in\cT$ on pose $\mu(A)=\sum_{i=1}^n\alpha_i\mu_i(A)$.`],
  qs:[{n:'1)', t:R`Montrer que $\mu$ est une mesure sur $(\Omega,\cT)$.`},{n:'2)', t:R`On suppose que les $\mu_i$ sont des probabilités et que $\sum_{i=1}^n\alpha_i=1$. Vérifier que $\mu$ est une mesure de probabilité.`}],
  cours:['usuelles','mesure'],
  methode:[
    K('Valeurs et ensemble vide', R`Somme de termes positifs ; convention $0\times\infty=0$.`),
    K('σ-additivité', R`Intervertir $\sum_i$ (finie) et $\sum_k$ (série à termes positifs).`),
    K('Masse totale', R`Calculer $\mu(\Omega)$.`)
  ],
  corrige:[
    {q:'1)', s:[1,2], b:[R`$\mu(A)\in[0,+\infty]$ et $\mu(\emptyset)=\sum\alpha_i\times0=0$. Pour $(A_k)$ deux à deux disjoints : $$\mu\Big(\bigcup_kA_k\Big)=\sum_{i=1}^n\alpha_i\sum_k\mu_i(A_k)=\sum_k\sum_{i=1}^n\alpha_i\mu_i(A_k)=\sum_k\mu(A_k)$$ (somme finie de séries à termes positifs). **$\mu$ est une mesure.**`]},
    {q:'2)', s:[3], b:[R`$\mu(\Omega)=\sum\alpha_i\mu_i(\Omega)=\sum\alpha_i=1$ : **probabilité**.`]}
  ],
  concl:R`Toute combinaison linéaire positive de mesures est une mesure ; un mélange de probabilités à poids de somme 1 est une probabilité.`
},
{ id:'m-ex11', g:2, num:11, icon:'dice', title:'Somme dénombrable de mesures et lois discrètes', tags:['Mesure discrète','Dirac','Bernoulli, Poisson…'],
  idee:R`Même schéma que l'exercice 10 avec deux séries : on intervertit deux séries à termes positifs. Appliqué aux Dirac, on retrouve toutes les lois discrètes du cours de proba.`,
  intro:[R`Soit $(\Omega,\cT)$ un espace mesurable, $(\mu_n)$ une suite de mesures et $(p_n)$ une suite d'éléments de $[0,+\infty]$. Pour $A\in\cT$ on pose $\mu(A)=\sum_np_n\mu_n(A)$.`],
  qs:[{n:'1)', t:R`Montrer que $\mu$ est une mesure, notée $\mu=\sum_np_n\mu_n$.`},{n:'2)', t:R`Si les $\mu_n$ sont des probabilités et $\sum p_n=1$, vérifier que $\mu$ est une probabilité.`},{n:'3)', t:R`Soit $(a_n)$ une suite d'éléments de $\Omega$. Vérifier que $\mu=\sum_np_n\delta_{a_n}$ vérifie $\mu(A)=\sum_np_n\ind_A(a_n)$.`, s:[R`Application : Bernoulli $(1-p)\delta_0+p\delta_1$ ; binomiale $\sum_k\binom nkp^k(1-p)^{n-k}\delta_k$ ; Poisson $e^{-\lambda}\sum_k\frac{\lambda^k}{k!}\delta_k$ ; géométrique $\sum_{k\ge1}(1-p)^{k-1}p\,\delta_k$.`]}],
  cours:['usuelles','mesure'],
  methode:[
    K('Comme l\'exercice 10', R`Avec deux séries au lieu d'une somme finie et d'une série.`, R`L'interversion $\sum_n\sum_k=\sum_k\sum_n$ est permise **parce que** les termes sont positifs (TD2, exercice 4).`),
    K('Dirac', R`$\delta_a(A)=\ind_A(a)$.`)
  ],
  corrige:[
    {q:'1) et 2)', s:[1], b:[R`$\mu(\emptyset)=0$ et $\mu(A)\ge0$. Pour $(A_k)$ deux à deux disjoints : $$\mu\Big(\bigcup_kA_k\Big)=\sum_np_n\sum_k\mu_n(A_k)=\sum_k\sum_np_n\mu_n(A_k)=\sum_k\mu(A_k)$$ Si les $\mu_n$ sont des probabilités : $\mu(\Omega)=\sum p_n=1$.`]},
    {q:'3)', s:[2], b:[R`$\delta_{a_n}(A)=\ind_A(a_n)$, donc $\mu(A)=\sum_np_n\ind_A(a_n)$ : **on additionne les poids des points $a_n$ qui sont dans $A$**.`, R`Exemples : Bernoulli, $\mu(\{1\})=p$ ; Poisson, $\mu(A)=\sum_{k\in A}e^{-\lambda}\frac{\lambda^k}{k!}$, et $\mu(\N)=e^{-\lambda}e^{\lambda}=1$.`]}
  ],
  concl:R`Les lois discrètes sont des mesures discrètes $\sum_kp_k\delta_k$ : $\mu(A)$ = somme des poids des points de $A$.`
},
{ id:'m-ex12', g:2, num:12, icon:'ruler', title:'Mesurer Aₙ, Bₙ, Cₙ avec trois mesures', tags:['Comptage','Mesure Σ p δₚ','Lebesgue','Piège n = 1'],
  idee:R`Pour chaque ensemble : quelle longueur ($\lambda$) ? combien d'entiers ($\mu_1$) ? quelle somme d'entiers ($\mu_2$) ? Attention au cas $n=1$, où $\frac1{n^2}=1$.`,
  intro:[R`On considère les mesures suivantes sur $(\R,\cB(\R))$ : $\mu_1=\sum_{p\in\N}\delta_p$ ; $\mu_2=\sum_{p\in\N}p\,\delta_p$ et $\lambda$, où $\delta_p$ est la mesure de Dirac en $p$ et $\lambda$ la mesure de Lebesgue.`],
  qs:[{n:'1.', t:R`$\mu_1$ et $\mu_2$ sont deux mesures usuelles vues en cours, lesquelles ?`},{n:'2.', t:R`Pour chacune de ces trois mesures, calculer les mesures des ensembles suivants ($n\in\N^*$) : $$A_n=\left[n,n+1+\tfrac1{n^2}\right]\ ;\ B_n=\bigcup_{k=1}^nA_k\ ;\ C_n=\bigcap_{k=1}^nA_k\ ;\ B=\bigcup_{k\in\N^*}A_k\ ;\ C=\bigcap_{k\in\N^*}A_k$$`}],
  cours:['usuelles','lebesgue','continuite'],
  methode:[
    K('Identifier les mesures', R`$\mu_1(A)$ = nombre d'entiers naturels dans $A$ ; $\mu_2(A)$ = somme des entiers naturels dans $A$.`),
    K('Lister les entiers de Aₙ', R`$n$ et $n+1$ ; plus $n+2$ seulement si $\frac1{n^2}\ge1$.`, R`Pour $n=1$, $A_1=[1,3]$ contient **trois** entiers : 1, 2 et 3.`),
    K('Écrire Bₙ et Cₙ comme des intervalles', R`Les $A_k$ se chevauchent : $B_n=[1,n+1+\frac1{n^2}]$ ; $C_n$ devient vide dès $n=4$.`),
    K('B et C', R`$B=[1,+\infty[$ et $C=\emptyset$, cohérent avec la continuité monotone.`)
  ],
  corrige:[
    {q:'1.', s:[1], b:[R`$\mu_1$ est la **mesure de comptage** sur $\N$ : $\mu_1(A)=\mathrm{card}(A\cap\N)$. $\mu_2$ est la **mesure discrète de densité** $\varphi(p)=p$ sur $\N$ : $\mu_2(A)=\sum_{p\in A\cap\N}p$.`]},
    {q:'Aₙ', s:[2], b:[R`$\lambda(A_n)=1+\frac1{n^2}$.`, R`• $n=1$ : $A_1=[1,3]$, $\mu_1(A_1)=3$ et $\mu_2(A_1)=1+2+3=6$. • $n\ge2$ : $\frac1{n^2}<1$, les entiers de $A_n$ sont $n$ et $n+1$ : $\mu_1(A_n)=2$ et $\mu_2(A_n)=2n+1$.`]},
    {q:'Bₙ', s:[3], b:[R`$A_{k+1}$ commence en $k+1$, avant la fin de $A_k$, et les extrémités droites $k+1+\frac1{k^2}$ croissent : $B_n=\left[1,n+1+\frac1{n^2}\right]$, d'où $\lambda(B_n)=n+\frac1{n^2}$.`, R`• $n=1$ : $\mu_1(B_1)=3$, $\mu_2(B_1)=6$. • $n\ge2$ : entiers $1,\dots,n+1$, donc $\mu_1(B_n)=n+1$ et $\mu_2(B_n)=\frac{(n+1)(n+2)}2$.`]},
    {q:'Cₙ', s:[3], b:[R`$C_1=[1,3]$, $C_2=[1,3]\cap[2,\frac{13}4]=[2,3]$, $C_3=[2,3]\cap[3,\frac{37}9]=\{3\}$, et $C_n=\emptyset$ pour $n\ge4$ (car $A_4=[4,\dots]$).`, R`• $\lambda$ : $2$ ; $1$ ; $0$ ; puis $0$. • $\mu_1$ : $3$ ; $2$ ; $1$ ; puis $0$. • $\mu_2$ : $6$ ; $5$ ; $3$ ; puis $0$.`]},
    {q:'B et C', s:[4], b:[R`$B=[1,+\infty[$ : $\lambda(B)=\mu_1(B)=\mu_2(B)=+\infty$ (c'est la limite des $B_n$, croissants). $C=\emptyset$ : les trois mesures valent $0$.`]}
  ],
  concl:R`Ne jamais oublier le cas $n=1$ : $A_1=[1,3]$. Ensuite $\mu_1(A_n)=2$, $\mu_2(A_n)=2n+1$, $\lambda(A_n)=1+\frac1{n^2}$.`
},
{ id:'m-ex13', g:2, num:13, icon:'infinity', title:'Un ouvert de mesure finie mais non borné', tags:['Lebesgue','Série géométrique','Contre-exemple'],
  idee:R`On empile des petits intervalles de plus en plus loin et de plus en plus fins : l'ensemble part à l'infini, mais la somme des longueurs reste finie.`,
  intro:[R`On travaille dans l'espace mesuré $(\R,\cB(\R),\lambda)$. Un ouvert de $\R$ de mesure finie est-il nécessairement borné ? [Considérer les ensembles $A_n=]n,n+2^{-n}[$.]`], qs:[],
  cours:['lebesgue','mesure'],
  methode:[
    K('Construire', R`$U=\bigcup_{n\ge1}A_n$ : ouvert (union d'ouverts), non borné.`),
    K('Vérifier la disjonction', R`$n+2^{-n}<n+1$.`),
    K('σ-additivité', R`$\lambda(U)=\sum2^{-n}$.`)
  ],
  corrige:[
    {q:'Réponse', s:[1,2,3], b:[R`$U=\bigcup_{n\ge1}]n,n+2^{-n}[$ est ouvert (union d'ouverts) et non borné (il contient des points plus grands que tout $n$). Les $A_n$ sont deux à deux disjoints car $2^{-n}<1$, donc $$\lambda(U)=\sum_{n\ge1}2^{-n}=1<+\infty$$`, R`**Non**, un ouvert de mesure finie n'est pas forcément borné.`]}
  ],
  concl:R`$U=\bigcup]n,n+2^{-n}[$ : ouvert, non borné, $\lambda(U)=1$.`
},
{ id:'m-ex14', g:2, num:14, icon:'target', title:'λ(ℚ) = 0, λ(ℝ) = +∞ et le piège du non dénombrable', tags:['Négligeable','σ-additivité','Dirac δ₀'],
  idee:R`Un point a une longueur nulle ; une union **dénombrable** de points aussi. Mais on ne peut pas sommer sur $\R$, qui n'est pas dénombrable.`,
  intro:[R`On travaille dans $(\R,\cB(\R),\lambda)$. À partir de (a) $\cB(\R)=\sigma(\{]a,b[\})$ et (b) $\lambda(]a,b[)=b-a$ :`],
  qs:[{n:'1)', t:R`Montrer que l'ensemble des rationnels $\mathbb Q$ est un borélien de $\R$.`},{n:'2)', t:R`Soit $a\in\R$. Montrer que $\lambda(\{a\})=0$. En déduire que $\lambda(\mathbb Q)=0$.`},{n:'3)', t:R`Calculer $\lambda(\R)$, $\lambda(\R^*)$ et $\lambda(\R\setminus\mathbb Q)$.`},{n:'4)', t:R`On a : $\forall a\in\R,\ \lambda(\{a\})=0\Rightarrow\lambda(\R)=\lambda\Big(\biguplus_{a\in\R}\{a\}\Big)=\sum_{a\in\R}\lambda(\{a\})=0$. Où est le problème ?`},{n:'5)', t:R`Montrer que $\lambda\Big(\Big(\bigcup_{n\in\N^*}[n^3-5^{-n},n^3+5^{-n}]\Big)\cap(\R\setminus\mathbb Q)\Big)=\frac12$.`},{n:'Q)', t:R`Dans $(\R,\cB(\R),\delta_0)$, que vaut $\delta_0(\{0\})$ ? et $\delta_0(\R^*)$ ?`}],
  cours:['lebesgue','neglig','continuite'],
  methode:[
    K('Encadrer un point', R`$\{a\}\subset\,]a-\frac1n,a+\frac1n[$ et croissance de $\lambda$.`),
    K('ℚ dénombrable', R`$\sigma$-additivité sur les singletons.`),
    K('λ(ℝ)', R`Continuité croissante avec $]-n,n[$.`),
    K('Retirer un ensemble de mesure nulle', R`$\lambda(E\setminus N)=\lambda(E)$ si $\lambda(N)=0$ ($E$ de mesure finie pour pouvoir soustraire).`, R`La $\sigma$-additivité ne marche que pour une famille **dénombrable**.`)
  ],
  corrige:[
    {q:'1)', s:[1,2], b:[R`$\{q\}=\bigcap_n]q-\frac1n,q+\frac1n[\in\cB(\R)$ et $\mathbb Q=\bigcup_{q\in\mathbb Q}\{q\}$ est une union dénombrable : $\mathbb Q\in\cB(\R)$.`]},
    {q:'2)', s:[1,2], b:[R`$\{a\}\subset]a-\frac1n,a+\frac1n[$ donc $0\le\lambda(\{a\})\le\frac2n$ pour tout $n$ : $\lambda(\{a\})=0$. $\mathbb Q$ est une union dénombrable disjointe de singletons : $\lambda(\mathbb Q)=\sum_q0=0$.`]},
    {q:'3)', s:[3,4], b:[R`$]-n,n[\ \uparrow\R$ : $\lambda(\R)=\lim2n=+\infty$. $\R=\R^*\sqcup\{0\}$ : $\lambda(\R^*)+0=+\infty$, donc $\lambda(\R^*)=+\infty$. De même $\R=(\R\setminus\mathbb Q)\sqcup\mathbb Q$ : $\lambda(\R\setminus\mathbb Q)=+\infty$.`]},
    {q:'4)', s:[4], b:[R`$\R$ n'est **pas dénombrable** : la $\sigma$-additivité ne permet pas d'écrire $\lambda\big(\bigcup_{a\in\R}\{a\}\big)=\sum_{a\in\R}\lambda(\{a\})$. Le raisonnement est faux.`]},
    {q:'5)', s:[4], b:[R`$I_n=[n^3-5^{-n},n^3+5^{-n}]$ a pour longueur $2\cdot5^{-n}$ ; deux centres consécutifs sont à distance au moins 7, donc les $I_n$ sont disjoints : $$\lambda\Big(\bigcup I_n\Big)=\sum_{n\ge1}2\cdot5^{-n}=2\cdot\frac{1/5}{1-1/5}=\frac12$$`, R`On retire $\bigcup I_n\cap\mathbb Q$, de mesure $\le\lambda(\mathbb Q)=0$ : le résultat vaut $\frac12-0=\boxed{\frac12}$.`]},
    {q:'Q)', s:[], b:[R`$\delta_0(\{0\})=1$ et $\delta_0(\R^*)=0$. Avec $\delta_0$, c'est $\R^*$ qui est négligeable !`]}
  ],
  concl:R`$\lambda(\{a\})=\lambda(\mathbb Q)=0$ ; $\lambda(\R)=\lambda(\R^*)=\lambda(\R\setminus\mathbb Q)=+\infty$ ; on ne somme que sur du dénombrable.`
},
{ id:'m-ex15', g:2, num:15, icon:'ruler', title:'Une droite du plan est de mesure nulle', tags:['Lebesgue λ₂','Isométries','Rectangles plats'],
  idee:R`Une droite est une union dénombrable de rectangles « plats » d'aire nulle. On fait tourner puis translater pour traiter toutes les droites.`,
  intro:[R`On travaille dans $(\R^2,\cB(\R^2),\lambda_2)$. À partir de (a) $\cB(\R^d)$ est engendrée par les pavés $\prod[a_i,b_i]$ ; (b) $\lambda_d(\prod[a_i,b_i])=\prod(b_i-a_i)$ pour $a_i\le b_i$ ; (c) $\lambda_d$ est invariante par isométrie :`],
  qs:[{n:'1)', t:R`Soit $D_0$ la droite d'équation $y=0$. Montrer que $\lambda_2(D_0)=0$.`},{n:'2)', t:R`Soit $D_1$ la droite d'équation $y=ax$ avec $a\neq0$. Montrer que $\lambda_2(D_1)=0$.`},{n:'3)', t:R`En déduire que $\lambda_2(D)=0$ pour toute droite $D$ de $\R^2$.`}],
  cours:['lebesgue','continuite'],
  methode:[
    K('Rectangles plats', R`$D_0=\bigcup_n[-n,n]\times[0,0]$, d'aire $2n\times0=0$.`),
    K('Tourner', R`$D_1$ est l'image de $D_0$ par une rotation de centre $O$.`),
    K('Translater', R`Toute droite est la translatée d'une droite passant par $O$.`)
  ],
  corrige:[
    {q:'1)', s:[1], b:[R`$D_0=\bigcup_{n\ge1}[-n,n]\times[0,0]$ et $\lambda_2([-n,n]\times[0,0])=2n\times0=0$ par (b). Union croissante : $\lambda_2(D_0)=\lim0=0$.`]},
    {q:'2)', s:[2], b:[R`Soit $\theta=\arctan a$. La rotation $r_\theta$ de centre $O$ envoie $D_0$ sur $D_1$. Par (c) : $\lambda_2(D_1)=\lambda_2(D_0)=0$.`]},
    {q:'3)', s:[3], b:[R`Une droite $D$ est l'image par une translation d'une droite $D'$ passant par $O$ ; $D'$ est l'image de $D_0$ par une rotation (d'angle $\frac\pi2$ pour la droite verticale). Par (c) : $\lambda_2(D)=\lambda_2(D')=\lambda_2(D_0)=0$.`]}
  ],
  concl:R`Toute droite de $\R^2$ est $\lambda_2$-négligeable : c'est l'analogue en dimension 2 de « un point est de longueur nulle ».`
},
{ id:'m-ex16', g:3, num:16, icon:'filter', title:'Combinaisons d\'indicatrices', tags:['Fonction indicatrice','Union, intersection'],
  idee:R`Une indicatrice ne prend que les valeurs 0 et 1. On regarde ce que vaut chaque expression sur les quatre zones : $A\cap B$, $A\setminus B$, $B\setminus A$, hors de $A\cup B$.`,
  intro:[R`Soit $A,B\subset\Omega$. Les fonctions suivantes sont-elles nécessairement des indicatrices ? Si oui, de quelle partie de $\Omega$ ?`],
  qs:[{n:'', t:R`a) $\ind_A+\ind_B$ ; b) $\ind_A-\ind_B$ ; c) $\ind_A\ind_B$ ; d) $\ind_A+\ind_B-\ind_A\ind_B$ ; e) $\sup(\ind_A,\ind_B)$ ; f) $\inf(\ind_A,\ind_B)$`}],
  cours:['operations'],
  methode:[
    K('Chercher les valeurs prises', R`Une indicatrice ne vaut que 0 ou 1.`),
    K('Tableau sur les 4 zones', R`$A\cap B$, $A\setminus B$, $B\setminus A$, $(A\cup B)^c$.`)
  ],
  corrige:[
    {q:'Réponses', s:[1,2], b:[R`a) Vaut $2$ sur $A\cap B$ : indicatrice **seulement si $A\cap B=\emptyset$**, et alors c'est $\ind_{A\cup B}$.`, R`b) Vaut $-1$ sur $B\setminus A$ : indicatrice **seulement si $B\subset A$**, et alors c'est $\ind_{A\setminus B}$.`, R`c) $\ind_A\ind_B=\ind_{A\cap B}$. d) Sur $A\cap B$ : $1+1-1=1$ ; c'est $\ind_{A\cup B}$. e) $\sup(\ind_A,\ind_B)=\ind_{A\cup B}$. f) $\inf(\ind_A,\ind_B)=\ind_{A\cap B}$.`]}
  ],
  concl:R`Toujours des indicatrices : c, d, e, f. Pas toujours : a ($A\cap B=\emptyset$ requis) et b ($B\subset A$ requis).`
},
{ id:'m-ex17', g:3, num:17, icon:'filter', title:'L\'indicatrice de A est mesurable si et seulement si A l\'est', tags:['Proposition 4.2','Image réciproque'],
  idee:R`L'image réciproque par $\ind_A$ d'un borélien ne peut valoir que $\emptyset$, $A$, $A^c$ ou $\Omega$. Tout se joue donc sur $A$.`,
  intro:[R`Soit $(\Omega,\cA)$ un espace mesurable et $A\subset\Omega$. Montrer que $\ind_A$ est mesurable si et seulement si $A$ est mesurable.`], qs:[],
  cours:['mesurable'],
  methode:[
    K('Lister les images réciproques', R`Selon que $0$ et $1$ sont dans $B$ ou non.`),
    K('Sens ⇐', R`Si $A\in\cA$, les quatre ensembles possibles sont dans $\cA$.`),
    K('Sens ⇒', R`Prendre le borélien $B=\{1\}$.`)
  ],
  corrige:[
    {q:'Preuve', s:[1,2,3], b:[R`Pour $B\in\cB(\R)$ : $\ind_A^{-1}(B)=\emptyset$ si $0\notin B$ et $1\notin B$ ; $A$ si $1\in B$, $0\notin B$ ; $A^c$ si $0\in B$, $1\notin B$ ; $\Omega$ si les deux y sont.`, R`⇐ : si $A\in\cA$, alors $A^c\in\cA$ et les quatre cas sont dans $\cA$ : $\ind_A$ est mesurable.`, R`⇒ : $\{1\}$ est un borélien, donc $A=\ind_A^{-1}(\{1\})\in\cA$.`]}
  ],
  concl:R`$\ind_A$ mesurable $\iff A\in\cA$.`
},
{ id:'m-ex18', g:3, num:18, icon:'trend', title:'Quand une fonction étagée est-elle mesurable ?', tags:['Fonction étagée','CNS','Cas α = 0'],
  idee:R`$f$ vaut $\alpha_i$ sur $A_i$ et 0 ailleurs. L'image réciproque d'un borélien est une union de certains $A_i$ (et du reste, si $0$ est dedans).`,
  intro:[R`Soit $(\Omega,\cA)$ un espace mesurable, $A_1,\dots,A_n$ des parties de $\Omega$ deux à deux disjointes et $\alpha_1<\dots<\alpha_n$ des réels. On considère $f=\sum_{i=1}^n\alpha_i\ind_{A_i}$.`, R`Donner une condition nécessaire et suffisante sur les $A_i$ pour que $f$ soit mesurable de $(\Omega,\cA)$ dans $(\R,\cB(\R))$.`], qs:[],
  cours:['mesurable','operations'],
  methode:[
    K('Valeurs de f', R`$\alpha_i$ sur $A_i$, et 0 sur le reste $R=\big(\bigcup A_i\big)^c$.`),
    K('Image réciproque d\'un singleton', R`$f^{-1}(\{\alpha_i\})=A_i$ dès que $\alpha_i\neq0$.`),
    K('Image réciproque d\'un borélien', R`C'est une union finie de ces ensembles.`, R`Si un $\alpha_i$ vaut 0, alors $f^{-1}(\{0\})=A_i\cup R$ : on ne peut pas récupérer $A_i$ seul.`)
  ],
  corrige:[
    {q:'Réponse', s:[1,2,3], b:[R`Les $\alpha_i$ sont distincts. Pour $B$ borélien : $f^{-1}(B)=\bigcup_{i\,:\,\alpha_i\in B}A_i$, en ajoutant $R$ si $0\in B$.`, R`**CNS : $f$ est mesurable $\iff A_i\in\cA$ pour tout $i$ tel que $\alpha_i\neq0$.**`, R`⇒ : pour $\alpha_i\neq0$, $A_i=f^{-1}(\{\alpha_i\})\in\cA$. ⇐ : $f^{-1}(\{\alpha_i\})=A_i\in\cA$ pour $\alpha_i\neq0$, et $f^{-1}(\{0\})$ est le complémentaire de $\bigcup_{\alpha_i\neq0}A_i$, donc dans $\cA$. Toute image réciproque est une union finie de ces ensembles : $f$ est mesurable.`, R`Cas usuel (tous les $\alpha_i\neq0$, ou les $A_i$ forment une partition) : **$f$ mesurable $\iff$ tous les $A_i$ sont dans $\cA$**.`]}
  ],
  concl:R`$f=\sum\alpha_i\ind_{A_i}$ est mesurable $\iff$ les $A_i$ associés à des $\alpha_i$ non nuls sont mesurables.`
},
{ id:'m-ex19', g:3, num:19, icon:'scale', title:'La fonction troncature', tags:['sup et inf','Composée avec une fonction continue'],
  idee:R`On écrit la troncature avec un sup et un inf : $f_a=\sup(-a,\inf(f,a))$. Les opérations sup et inf préservent la mesurabilité.`,
  intro:[R`Soit $f:\Omega\to\R$ une fonction $(\cA,\cB(\R))$-mesurable, $a>0$ et $f_a(x)=-a$ si $f(x)<-a$ ; $f(x)$ si $|f(x)|\le a$ ; $a$ si $f(x)>a$. Montrer que $f_a$ est mesurable.`], qs:[],
  cours:['operations'],
  methode:[
    K('Écrire f_a avec sup et inf', R`Vérifier les trois cas.`),
    K('Théorème 4.11', R`Constantes, sup et inf de mesurables sont mesurables. Variante : composée avec une fonction continue.`)
  ],
  corrige:[
    {q:'Preuve', s:[1,2], b:[R`$f_a=\sup\big(-a,\inf(f,a)\big)$ : si $f(x)<-a$, $\inf(f,a)(x)=f(x)$ et le sup vaut $-a$ ; si $|f(x)|\le a$, on obtient $f(x)$ ; si $f(x)>a$, $\inf=a$ puis $\sup=a$.`, R`Les constantes $\pm a$ sont mesurables, et sup et inf de fonctions mesurables sont mesurables (Th. 4.11) : **$f_a$ est mesurable**.`, R`Variante : $f_a=h\circ f$ avec $h(t)=\max(-a,\min(t,a))$ continue, donc borélienne ; une composée de mesurables est mesurable.`]}
  ],
  concl:R`$f_a=\sup(-a,\inf(f,a))$, mesurable comme sup et inf de mesurables.`
},
{ id:'m-ex20', g:3, num:20, icon:'scale', title:'{f < g}, {f ≤ g} et {f = g} sont mesurables', tags:['Différence g − f','Image réciproque d\'un borélien'],
  idee:R`On ramène tout à une seule fonction, $g-f$, et à l'image réciproque d'un intervalle.`,
  intro:[R`Soit $f$ et $g$ deux fonctions mesurables de $(\Omega,\cA)$ dans $(\R,\cB(\R))$. Montrer que les ensembles $\{f<g\}$, $\{f\le g\}$ et $\{f=g\}$ sont mesurables.`], qs:[],
  cours:['operations','mesurable'],
  methode:[
    K('Poser h = g − f', R`Mesurable par le Th. 4.11.`),
    K('Écrire chaque ensemble comme h⁻¹(borélien)', R`$]0,+\infty[$, $[0,+\infty[$ et $\{0\}$.`)
  ],
  corrige:[
    {q:'Preuve', s:[1,2], b:[R`$h=g-f$ est mesurable. $$\{f<g\}=h^{-1}(]0,+\infty[)\qquad\{f\le g\}=h^{-1}([0,+\infty[)\qquad\{f=g\}=h^{-1}(\{0\})$$ Ce sont des images réciproques de boréliens par une fonction mesurable : **elles sont dans $\cA$**.`]}
  ],
  concl:R`Toujours passer par $g-f$.`
},
{ id:'m-ex21', g:3, num:21, icon:'trend', title:'La dérivée d\'une fonction dérivable est borélienne', tags:['Limite simple','Taux d\'accroissement'],
  idee:R`$f'$ n'est pas forcément continue, mais c'est une **limite simple** de taux d'accroissement continus.`,
  intro:[R`Soit $f:\R\to\R$ une fonction dérivable.`],
  qs:[{n:'1.', t:R`Montrer que $f$ est borélienne.`},{n:'2.', t:R`Montrer que $f'$ est borélienne. [On pourra utiliser $f_n(x)=n\big(f(x+\frac1n)-f(x)\big)$.]`}],
  cours:['operations'],
  methode:[
    K('Dérivable ⇒ continue ⇒ borélienne', R`Prop. 4.7.`),
    K('Les fₙ sont continues', R`Translation et différence de fonctions continues.`),
    K('Passer à la limite', R`$f_n(x)\to f'(x)$ ; Th. 4.12.`, R`On ne peut pas dire « $f'$ est continue donc borélienne » : $f'$ peut être discontinue.`)
  ],
  corrige:[
    {q:'1.', s:[1], b:[R`$f$ dérivable $\Rightarrow$ $f$ continue $\Rightarrow$ $f$ borélienne (Prop. 4.7).`]},
    {q:'2.', s:[2,3], b:[R`$x\mapsto x+\frac1n$ et $f$ sont continues, donc $x\mapsto f(x+\frac1n)$ aussi ; $f_n$ est continue donc borélienne. Pour tout $x$, $f_n(x)=\frac{f(x+1/n)-f(x)}{1/n}\to f'(x)$. Limite simple de boréliennes : **$f'$ est borélienne** (Th. 4.12).`]}
  ],
  concl:R`$f'=\lim f_n$ simplement, avec $f_n$ continues : $f'$ est borélienne.`
},
{ id:'m-ex22', g:3, num:22, icon:'zap', title:'Borélienne mais pas continue', tags:['Limite simple','Discontinuité en (0, 0)'],
  idee:R`Pour la non-continuité, on s'approche de $(0,0)$ le long de l'axe des $x$. Pour la mesurabilité, on régularise le dénominateur avec $\frac1n$.`,
  intro:[R`Soit $f:\R^2\to\R$ définie par $f(x,y)=\frac{x^2-y^2}{x^2+y^2}$ si $(x,y)\neq(0,0)$ et $f(0,0)=0$. Montrer que $f$ est borélienne mais qu'elle n'est pas continue. [On pourra utiliser $f_n(x,y)=\frac{x^2-y^2}{x^2+y^2+\frac1n}$.]`], qs:[],
  cours:['operations'],
  methode:[
    K('Non-continuité', R`Regarde $f(x,0)$ quand $x\to0$.`),
    K('Les fₙ sont continues', R`Le dénominateur est $\ge\frac1n>0$.`),
    K('Limite simple partout', R`Y compris en $(0,0)$.`)
  ],
  corrige:[
    {q:'Non continue', s:[1], b:[R`$f(x,0)=\frac{x^2}{x^2}=1$ pour $x\neq0$, donc $f(x,0)\to1\neq0=f(0,0)$ quand $x\to0$.`]},
    {q:'Borélienne', s:[2,3], b:[R`$f_n$ est continue sur $\R^2$ (quotient de polynômes, dénominateur $\ge\frac1n$) donc borélienne. Si $(x,y)\neq(0,0)$, $f_n(x,y)\to f(x,y)$ ; en $(0,0)$, $f_n(0,0)=0=f(0,0)$. Donc $f_n\to f$ simplement sur $\R^2$ : **$f$ est borélienne** (Th. 4.12).`]}
  ],
  concl:R`Limite simple de fonctions continues : borélienne, même sans être continue.`
},
{ id:'m-ex23', g:3, num:23, icon:'target', title:'Deux boréliens définis par des inégalités', tags:['Image réciproque','Fonction continue'],
  idee:R`Un ensemble défini par une inégalité sur une fonction continue, c'est l'image réciproque d'un intervalle par une fonction borélienne.`,
  intro:[R`Montrer que les ensembles $A=\{x\in\R\ :\ -1<x\sin x+x^3\le2\}$ et $B=\{(x,y)\in\R^2\ :\ x\sin(x+y)\le2\}$ sont des boréliens.`], qs:[],
  cours:['operations','mesurable'],
  methode:[
    K('Repérer la fonction', R`$g(x)=x\sin x+x^3$ et $h(x,y)=x\sin(x+y)$.`),
    K('Écrire l\'ensemble comme image réciproque', R`D'un intervalle.`),
    K('Continue ⇒ borélienne', R`Prop. 4.7.`)
  ],
  corrige:[
    {q:'Preuve', s:[1,2,3], b:[R`$g$ est continue sur $\R$ donc borélienne, et $A=g^{-1}(]-1,2])$ avec $]-1,2]\in\cB(\R)$ : $A\in\cB(\R)$.`, R`$h$ est continue sur $\R^2$ donc borélienne, et $B=h^{-1}(]-\infty,2])$ : $B\in\cB(\R^2)$.`]}
  ],
  concl:R`$\{a<g\le b\}=g^{-1}(]a,b])$ : borélien dès que $g$ est continue.`
},
{ id:'m-ex24', g:3, num:24, icon:'layers', title:'La mesure image est une mesure', tags:['Mesure image','Loi d\'une variable aléatoire'],
  idee:R`$f^{-1}$ transforme des ensembles disjoints en ensembles disjoints et une union en union : la $\sigma$-additivité de $\mu$ fait le reste.`,
  intro:[R`Soit $(\Omega,\cA,\mu)$ un espace mesuré, $(\Omega',\cA')$ un espace mesurable et $f:(\Omega,\cA)\to(\Omega',\cA')$ mesurable. Montrer que $\mu_f:A'\mapsto\mu\big(f^{-1}(A')\big)$ est une mesure sur $(\Omega',\cA')$.`], qs:[],
  cours:['image','recip'],
  methode:[
    K('Bien défini', R`$f^{-1}(A')\in\cA$ car $f$ est mesurable.`),
    K('Ensemble vide', R`$f^{-1}(\emptyset)=\emptyset$.`),
    K('σ-additivité', R`Disjonction et union préservées par $f^{-1}$.`)
  ],
  corrige:[
    {q:'Preuve', s:[1,2,3], b:[R`$\mu_f(A')=\mu(f^{-1}(A'))$ est bien défini car $f^{-1}(A')\in\cA$, et appartient à $[0,+\infty]$. $\mu_f(\emptyset)=\mu(\emptyset)=0$.`, R`Si les $A'_n$ sont deux à deux disjoints : $f^{-1}(A'_i)\cap f^{-1}(A'_j)=f^{-1}(A'_i\cap A'_j)=\emptyset$ et $f^{-1}\big(\bigcup A'_n\big)=\bigcup f^{-1}(A'_n)$. Donc $$\mu_f\Big(\bigcup A'_n\Big)=\mu\Big(\bigcup f^{-1}(A'_n)\Big)=\sum\mu\big(f^{-1}(A'_n)\big)=\sum\mu_f(A'_n)$$`, R`En proba : avec $\mu=P$ et $f=X$, $\mu_f=P_X$ est la **loi** de $X$.`]}
  ],
  concl:R`$\mu_f=\mu\circ f^{-1}$ est une mesure : c'est la loi de $f$.`
},
/* ---------- Exemples du cours ---------- */
{ id:'m-co1', g:4, ce:true, icon:'layers', title:'Tribus engendrées par des partitions de [0, 2]', tags:['Partition','Proposition 2.9'],
  idee:R`Avec une partition, la tribu engendrée, c'est toutes les unions de morceaux : $2^{\text{nombre de morceaux}}$ ensembles.`,
  intro:[R`Exercice du cours.`],
  qs:[{n:'1)', t:R`Donner la tribu sur $\Omega=[0,2]$ engendrée par $\cC=\{[0,1[,[1,2]\}$.`},{n:'2)', t:R`Donner la tribu sur $\Omega=[0,2]$ engendrée par $\cC=\{[0,1[,\{1\},]1,2]\}$.`}],
  cours:['engendree'],
  methode:[K('Vérifier que c\'est une partition', R`Morceaux non vides, disjoints, de réunion $[0,2]$.`), K('Lister toutes les unions', R`$2^2=4$ puis $2^3=8$ ensembles.`)],
  corrige:[
    {q:'1)', s:[1,2], b:[R`Partition en 2 morceaux : $\sigma(\cC)=\{\emptyset,\ [0,1[,\ [1,2],\ [0,2]\}$.`]},
    {q:'2)', s:[1,2], b:[R`Partition en 3 morceaux, donc $2^3=8$ ensembles : $\emptyset$, $[0,1[$, $\{1\}$, $]1,2]$, $[0,1]$, $[0,1[\,\cup\,]1,2]=[0,2]\setminus\{1\}$, $[1,2]$, $[0,2]$.`]}
  ],
  concl:R`Partition en $n$ morceaux : $2^n$ ensembles, toutes les unions de morceaux.`
},
{ id:'m-co2', g:4, ce:true, icon:'target', title:'Parties négligeables, mesurables ou non', tags:['Négligeable','Dirac δ₃'],
  idee:R`On calcule la mesure de chaque élément de la tribu ; les négligeables sont toutes les parties contenues dans un ensemble mesurable de mesure nulle.`,
  intro:[R`On considère $(\Omega,\cA,\mu)$ avec $\Omega=\{1,2,3\}$, $\cA=\{\Omega,\emptyset,\{1,2\},\{3\}\}$ et $\mu=\delta_3$.`],
  qs:[{n:'1)', t:R`Déterminer toutes les parties de $\Omega$ mesurables et négligeables.`},{n:'2)', t:R`Déterminer toutes les parties de $\Omega$ non mesurables et négligeables.`}],
  cours:['neglig','usuelles'],
  methode:[K('Mesurer les éléments de 𝒜', R`$\delta_3(A)=1$ si $3\in A$.`), K('Négligeables', R`Toutes les parties d'un mesurable de mesure nulle.`)],
  corrige:[
    {q:'1)', s:[1], b:[R`$\mu(\emptyset)=0$, $\mu(\{1,2\})=\delta_3(\{1,2\})=0$, $\mu(\{3\})=\mu(\Omega)=1$. Parties mesurables négligeables : $\emptyset$ et $\{1,2\}$.`]},
    {q:'2)', s:[2], b:[R`Les négligeables sont les parties de $\{1,2\}$ : $\emptyset$, $\{1\}$, $\{2\}$, $\{1,2\}$. Celles qui ne sont pas dans $\cA$ : $\{1\}$ et $\{2\}$.`]}
  ],
  concl:R`Mesurables négligeables : $\emptyset$, $\{1,2\}$. Non mesurables négligeables : $\{1\}$, $\{2\}$.`
}
];

var CH1 = {id:'mesure', label:'Théorie de la mesure', short:'Mesure', home:'accueil-mesure', EX:EX1, GROUPS:G1,
  kicker:'Chapitre 1',
  title:'Théorie de la mesure, exercice par exercice',
  sub:'Les 24 exercices de ta feuille de TD et 2 exemples du cours : tribus, mesures, applications mesurables. Pour chaque notion, l\'intuition d\'abord, puis l\'énoncé exact du cours.'};
