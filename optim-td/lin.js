/* =========================================================
   OPTIMISATION LINÉAIRE 
   ========================================================= */
Object.assign(C, {
  l_std:{k:'Forme standard, variable d\'écart', t:R`Forme standard d'un programme linéaire`, b:[
    R`Forme standard : $\max_{x\in\R^n}c^\top x$ sous la contrainte $Ax=b$, $x\ge0$.`,
    R`Le réel $y$ est appelé variable d'écart de l'inégalité $\alpha_1x_1+\dots+\alpha_nx_n\le\beta$ si $y\ge0$ et $\alpha_1x_1+\dots+\alpha_nx_n+y=\beta$.`]},
  l_tab:{k:'Méthode des tableaux', t:R`Algorithme du simplexe`, b:[
    R`Initialisation : tableau avec $A$, $b$, $c$ (ligne $f$ = coefficients de l'objectif, second membre $0$).`,
    R`Itération : variable entrante = colonne d'un coefficient strictement positif de la ligne $f$ (le plus grand) ; variable sortante = ligne du plus petit ratio $\frac{b_k}{a_{k,j}}$ avec $a_{k,j}>0$ ; puis $L_i\leftarrow L_i-\alpha L_j$.`,
    R`Terminaison : quand aucun coefficient de la ligne $f$ n'est strictement positif. **Attention : la valeur du critère final est l'opposé du second membre de la ligne $f$.**`]},
  l_2ph:{k:'Méthode des deux phases', t:R`Origine non admissible`, b:[
    R`L'origine n'est pas admissible si au moins un second membre est strictement négatif.`,
    R`Phase I : problème auxiliaire $(P_a)\ \max(-\delta)$ avec $Ax-\delta e\le b$, $x\ge0$, $\delta\ge0$. Premier pivot : $\delta$ entre, sort la variable de la ligne où $b_i$ est minimal. Si l'optimum vérifie $\delta_a=0$, $x_a$ est admissible pour (P) ; si $\delta_a>0$, (P) n'a aucune configuration admissible.`,
    R`Phase II : retirer la colonne de $\delta$, exprimer le critère en fonction des variables hors base, et résoudre (P) à partir de cette configuration.`]},
  l_dual:{k:'Dualité', t:R`Problème dual`, b:[
    R`$$(P)\ \begin{cases}\max_x c^\top x\\ Ax\le b,\ x\ge0\end{cases}\qquad(D)\ \begin{cases}\min_u b^\top u\\ A^\top u\ge c,\ u\ge0\end{cases}$$`]},
  l_thdual:{k:'Théorèmes de dualité', t:R`Dualité faible, forte, complémentarité`, b:[
    R`Dualité faible : $c^\top x\le b^\top u$ pour $x$ et $u$ admissibles ; si $c^\top x=b^\top u$, alors $x$ et $u$ sont optimaux.`,
    R`Dualité forte : si (P) admet un optimum, (D) en admet un aussi, et réciproquement (avec la même valeur).`,
    R`Complémentarité : $x^*$ et $u^*$ sont optimaux $\iff(A^\top u^*-c)^\top x^*=0$, c'est-à-dire $x^*_i\cdot\big((A^\top u^*)-c\big)_i=0$ pour tout $i$ (et symétriquement, une contrainte primale non saturée a un multiplicateur dual nul).`]},
  l_gomory:{k:'Méthode des coupes (Gomory, 1958)', t:R`Coupes de Gomory`, b:[
    R`On résout le problème relaxé (sans $x_i\in\N$). On pose $x^*_k=[x^*_k]+f_k$ et on choisit $j$ tel que $f_j=\max f_k$.`,
    R`On ajoute une ligne $\gamma$ dont les coefficients sont $-\{a_{j,k}\}$ (opposés des parties fractionnaires de la ligne de $x_j$) et le second membre $-f_j$. La variable qui entre minimise $\frac{\text{coef. de }f}{\text{coef. de la ligne }\gamma}$ (parmi les coefficients négatifs de la ligne $\gamma$). On recommence jusqu'à une solution entière.`]},
  l_bb:{k:'Séparation et évaluation (branch and bound)', t:R`Branch and bound`, b:[
    R`On choisit une coordonnée non entière $\bar x_i$ de l'optimum relaxé (règle : $|\{\bar x_i\}-0{,}5|$ minimum) et on sépare en deux sous-problèmes : $(P^-)$ avec $x_i\le\lfloor\bar x_i\rfloor$ et $(P^+)$ avec $x_i\ge\lfloor\bar x_i\rfloor+1$.`,
    R`On résout les relaxés ; une branche dont la valeur relaxée est inférieure ou égale au meilleur entier déjà trouvé est élaguée.`]}
});

Object.assign(CL, {
  geo:{nom:R`Méthode géométrique (2 variables)`, f:['l_std'],
    intu:R`La zone autorisée est un **polygone** (intersection de demi-plans). On fait glisser une droite de niveau $f=k$ dans le sens où $f$ augmente : le dernier point du polygone qu'elle touche est l'optimum. C'est toujours un **sommet** (ou toute une arête si la droite est parallèle à un côté).`,
    clair:R`1) Tracer chaque droite $a x_1+b x_2=c$ et garder le bon côté (tester l'origine). 2) Lister les sommets (intersection de deux droites qui respecte toutes les contraintes). 3) Évaluer $f$ en chaque sommet, ou faire glisser la droite de niveau.`,
    piege:R`Si le domaine n'est pas borné, l'optimum peut ne pas exister ($+\infty$) : vérifier dans quelle direction $f$ grandit.`},
  standard:{nom:R`Forme standard et variables d'écart`, f:['l_std'],
    intu:R`Une variable d'écart, c'est **le reste** de la ressource : si tu as 10 h de machine et que tu en utilises $2x_1+5x_2$, il te reste $y_1=10-2x_1-5x_2\ge0$.`,
    clair:R`Chaque contrainte $\le$ reçoit sa variable d'écart $y_i\ge0$ et devient une égalité. Une contrainte $\ge$ se multiplie d'abord par $-1$. L'objectif reçoit $0\,y_i$.`},
  simplexe:{nom:R`Le simplexe par la méthode des tableaux`, f:['l_tab'],
    intu:R`On part du sommet $(0,0)$ et on **saute de sommet voisin en sommet voisin** tant que l'objectif augmente. Ligne $f$ : combien je gagne si je fais entrer cette variable. Ratio : jusqu'où je peux aller avant qu'une contrainte ne casse.`,
    clair:R`1) Entrante : plus grand coefficient **positif** de la ligne $f$. 2) Sortante : plus petit ratio $\frac{\text{SM}}{\text{coef.}}$ parmi les coefficients **strictement positifs** de la colonne. 3) Pivot : diviser la ligne du pivot par le pivot, puis annuler le reste de la colonne (ligne $f$ comprise). 4) Stop quand la ligne $f$ n'a plus de coefficient $>0$.`,
    piege:R`La valeur optimale est **l'opposé** du second membre de la ligne $f$. Et on ignore les ratios avec un coefficient négatif ou nul.`},
  casparticuliers:{nom:R`Cas particuliers du simplexe`, f:['l_tab'],
    intu:R`Trois situations à reconnaître dans le dernier tableau : **plusieurs optima**, **pas d'optimum** (le problème est non borné), **dégénérescence** (un ratio nul : on change de base sans bouger).`,
    clair:R`Optima multiples : à l'optimum, une variable **hors base** a un coefficient $0$ sur la ligne $f$ ; on peut la faire entrer sans changer $f$. Non borné : la colonne entrante n'a **aucun** coefficient $>0$, donc aucun ratio : $f\to+\infty$. Infaisable : détecté par la phase I des deux phases.`},
  deuxphases:{nom:R`Méthode des deux phases`, f:['l_2ph'],
    intu:R`Si un second membre est négatif, $(0,0)$ n'est pas dans la zone autorisée : on ne peut pas démarrer. Phase I : on ajoute une variable « de triche » $\delta$ et on cherche à la ramener à $0$ (= trouver une porte d'entrée). Phase II : on optimise vraiment.`,
    clair:R`1) Écrire toutes les contraintes en $\le$ ; ajouter $-\delta$ dans chacune. 2) Tableau avec ligne $f$ : $-1$ sous $\delta$. 3) Premier pivot : $\delta$ entre, sort la ligne du second membre le plus négatif. 4) Simplexe normal. 5) Si $\delta=0$ : on retire la colonne $\delta$ et on recalcule la ligne $f$ avec le vrai objectif (en remplaçant les variables de base) ; si $\delta>0$ : problème infaisable.`},
  dualite:{nom:R`Dualité`, f:['l_dual','l_thdual'],
    intu:R`Primal : **que produire ?** Dual : **combien valent les ressources ?** À l'optimum, profit maximal = valeur minimale des ressources. La variable duale $u_i$ est le prix d'une unité supplémentaire de la ressource $i$.`,
    clair:R`Écrire le dual : on transpose $A$, on échange $\max\leftrightarrow\min$, $b\leftrightarrow c$, $\le\leftrightarrow\ge$. Lire le dual dans le tableau final du primal : $u_i=-(\text{coefficient de }y_i\text{ sur la ligne }f)$. Ou bien par complémentarité : $x_j>0\Rightarrow$ la $j$-ème contrainte duale est saturée ; contrainte primale non saturée $\Rightarrow u_i=0$.`,
    piege:R`Un min avec des contraintes $\ge$ (problème de coût) : son dual est un max avec des $\le$, qui se résout **sans** deux phases. C'est souvent le chemin le plus rapide.`},
  coupes:{nom:R`Méthode des coupes de Gomory`, f:['l_gomory'],
    intu:R`L'optimum continu tombe sur un sommet fractionnaire. Une coupe est une nouvelle contrainte qui **rabote** le polygone : elle enlève ce sommet sans enlever aucun point entier.`,
    clair:R`1) Simplexe sur le relaxé. 2) Prendre la variable de base de plus grande partie fractionnaire. 3) Nouvelle ligne : coefficients $-\{a_{jk}\}$ sous les variables hors base, $1$ sous $\gamma$, second membre $-\{b_j\}$. 4) Simplexe dual : $\gamma$ sort, entre la colonne qui minimise $\frac{\text{coef. de }f}{\text{coef. négatif de la ligne }\gamma}$. 5) Recommencer si ce n'est pas entier.`,
    piege:R`La partie fractionnaire d'un négatif : $\{-\frac13\}=\frac23$ (car $-\frac13=-1+\frac23$), pas $\frac13$.`},
  bb:{nom:R`Séparation et évaluation (branch and bound)`, f:['l_bb'],
    intu:R`Un **arbre de décision** : si $\bar x_1=\frac53$, l'entier est soit $\le1$, soit $\ge2$. On explore les deux branches, et on coupe toute branche dont la meilleure valeur possible (le relaxé) ne bat pas le meilleur entier déjà trouvé.`,
    clair:R`À chaque nœud : résoudre le relaxé (géométriquement suffit en 2D). Entier : candidat. Fractionnaire : séparer. Infaisable ou valeur $\le$ meilleur candidat : élaguer.`}
});

var GL = [
  {n:1, short:'Partie A', title:'Méthode géométrique', hero:'#0f766e'},
  {n:2, short:'Partie B', title:'Simplexe (tableaux)', hero:'#1d4ed8'},
  {n:3, short:'Partie C', title:'Méthode des deux phases', hero:'#6d28d9'},
  {n:4, short:'Partie D', title:'Dualité', hero:'#c2410c'},
  {n:5, short:'Partie E', title:'Nombres entiers', hero:'#0e7490'},
  {n:6, short:'Annale', title:'Examen de janvier 2026 (partie A)', hero:'#be123c'}
];

var EXL = [
{ id:'l-geo1', g:1, icon:'layers', title:'Représenter cinq domaines du plan', tags:['TD1 · Ex. 1','Demi-plans','Sommets'],
  idee:R`Chaque inégalité est un demi-plan. Le domaine est leur intersection : on trace les droites frontières, on garde le bon côté, et on liste les sommets.`,
  intro:[R`Représenter graphiquement les domaines suivants de $\R^2$ :`],
  qs:[{n:'', t:R`$A_1=\{2x_1+4x_2\le10,\ -3x_1+4x_2\le-2,\ -x_1-x_2\le0\}$ ; $A_2=\{2x_1+3x_2\le12,\ 3x_1+x_2\le9,\ -x_1-x_2\le0,\ x_2\ge0\}$ ; $A_3=\{2x_1+x_2\le9,\ x_1-x_2\le7,\ -x_1+2x_2\le0,\ x_2\ge0\}$ ; $A_4=\{x_1+x_2\le3,\ -x_1+3x_2\le4,\ x_1\ge0,\ x_2\ge0\}$ ; $A_5=\{|x_1+x_2|\le6,\ |x_1-2x_2|\le2\}$.`}],
  cours:['geo'],
  methode:[K('Tracer chaque droite frontière', R`Deux points suffisent (souvent les intersections avec les axes).`), K('Choisir le bon côté', R`Tester l'origine : si $(0,0)$ vérifie l'inégalité, on garde le côté de l'origine.`, R`Si la droite passe par l'origine, tester un autre point, par exemple $(1,0)$.`), K('Lister les sommets', R`Intersection de deux droites qui vérifie toutes les autres contraintes.`), K('Valeurs absolues', R`$|u|\le6\iff-6\le u\le6$ : deux contraintes.`)],
  corrige:[
    {q:'A₁', s:[1,2,3], b:[R`Sommets : $(\frac27,-\frac27)$ et $(\frac{12}5,\frac{13}{10})$. Le domaine **n'est pas borné** : il part vers le bas à droite, entre les droites $x_1+x_2=0$ et $2x_1+4x_2=10$.`, {dom:{id:'a1',title:'Domaine A₁ (non borné)',xr:[-1,6],yr:[-3,3],poly:[[3,-3],[6,-3],[6,-0.5],[2.4,1.3],[0.2857,-0.2857]],lines:[[2,4,10],[-3,4,-2],[-1,-1,0]],pts:[[0.2857,-0.2857,'(2/7, −2/7)',-6],[2.4,1.3,'(12/5, 13/10)']]}}]},
    {q:'A₂', s:[1,2,3], b:[R`Quadrilatère de sommets $(0,0)$, $(3,0)$, $(\frac{15}7,\frac{18}7)$ et $(-12,12)$ (intersection de $x_1+x_2=0$ et $2x_1+3x_2=12$).`, {dom:{id:'a2',title:'Domaine A₂',xr:[-13,4],yr:[-1,13],step:1,lab:4,poly:[[3,0],[2.1429,2.5714],[-12,12],[0,0]],lines:[[2,3,12],[3,1,9],[-1,-1,0],[0,-1,0]],pts:[[3,0,'(3, 0)'],[2.1429,2.5714,'(15/7, 18/7)',-6],[-12,12,'(−12, 12)']]}}]},
    {q:'A₃', s:[1,2,3], b:[R`Triangle de sommets $(0,0)$, $(\frac92,0)$ et $(\frac{18}5,\frac95)$. La contrainte $x_1-x_2\le7$ n'est jamais active.`, {dom:{id:'a3',title:'Domaine A₃',xr:[-1,6],yr:[-1,3],poly:[[4.5,0],[3.6,1.8],[0,0]],lines:[[2,1,9],[1,-1,7],[-1,2,0],[0,-1,0]],pts:[[4.5,0,'(9/2, 0)'],[3.6,1.8,'(18/5, 9/5)',-6]]}}]},
    {q:'A₄', s:[1,2,3], b:[R`Quadrilatère de sommets $(0,0)$, $(3,0)$, $(\frac54,\frac74)$ et $(0,\frac43)$.`, {dom:{id:'a4',title:'Domaine A₄',xr:[-0.5,3.5],yr:[-0.5,2],step:0.5,lab:2,poly:[[3,0],[1.25,1.75],[0,1.3333],[0,0]],lines:[[1,1,3],[-1,3,4]],pts:[[3,0,'(3, 0)'],[1.25,1.75,'(5/4, 7/4)'],[0,1.3333,'(0, 4/3)']]}}]},
    {q:'A₅', s:[4,3], b:[R`$-6\le x_1+x_2\le6$ et $-2\le x_1-2x_2\le2$ : deux bandes, dont l'intersection est un **parallélogramme** de sommets $(\frac{14}3,\frac43)$, $(\frac{10}3,\frac83)$, $(-\frac{14}3,-\frac43)$, $(-\frac{10}3,-\frac83)$.`, {dom:{id:'a5',title:'Domaine A₅',xr:[-6,6],yr:[-4,4],step:1,lab:2,poly:[[4.6667,1.3333],[3.3333,2.6667],[-4.6667,-1.3333],[-3.3333,-2.6667]],lines:[[1,1,6],[1,1,-6],[1,-2,2],[1,-2,-2]],pts:[[4.6667,1.3333,'(14/3, 4/3)'],[-4.6667,-1.3333,'(−14/3, −4/3)',-6]]}}]}
  ],
  concl:R`$A_1$ non borné ; $A_2$, $A_4$ quadrilatères ; $A_3$ triangle ; $A_5$ parallélogramme.`
},
{ id:'l-geo2', g:1, icon:'target', title:'Maximiser x₁ + 3x₂ graphiquement', tags:['TD1 · Ex. 2','Droite de niveau','Sommets'],
  idee:R`Le domaine est un quadrilatère ; on évalue $f$ en chacun de ses sommets, ou on fait glisser la droite $x_1+3x_2=k$ vers le haut.`,
  intro:[R`Résoudre en utilisant la méthode géométrique : $\max(x_1+3x_2)$ sous $2x_1+5x_2\le10$, $3x_1+4x_2\le12$, $x_1,x_2\ge0$.`], qs:[],
  cours:['geo'],
  methode:[K('Tracer le domaine', R`Droites $2x_1+5x_2=10$ (points $(5,0)$, $(0,2)$) et $3x_1+4x_2=12$ (points $(4,0)$, $(0,3)$).`), K('Sommets', R`$(0,0)$, $(4,0)$, $(0,2)$ et l'intersection des deux droites.`), K('Évaluer f', R`Le maximum est au sommet de plus grande valeur.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`Intersection : $2x_1+5x_2=10$ et $3x_1+4x_2=12$ donnent $x_1=\frac{20}7$, $x_2=\frac67$.`, R`$f(0,0)=0$ ; $f(4,0)=4$ ; $f(\frac{20}7,\frac67)=\frac{38}7\approx5{,}43$ ; $f(0,2)=6$.`, {dom:{id:'g2',title:'Domaine et droite de niveau x₁ + 3x₂ = 6 (pointillés)',xr:[-0.5,5],yr:[-0.5,3],step:0.5,lab:2,poly:[[4,0],[2.8571,0.8571],[0,2],[0,0]],lines:[[2,5,10],[3,4,12],[1,3,6,1]],pts:[[0,2,'optimum (0, 2)'],[2.8571,0.8571,'(20/7, 6/7)'],[4,0,'(4, 0)']]}}, R`**Optimum : $(x_1,x_2)=(0,2)$, valeur $6$.**`]}],
  concl:R`$\max=6$ en $(0,2)$.`
},
{ id:'l-geo3', g:1, icon:'infinity', title:'Min et max de 2x₁ + 3x₂ sur un domaine non borné', tags:['TD1 · Ex. 3','Domaine non borné','Pas de maximum'],
  idee:R`Le domaine est non borné dans la direction $(1,1)$, où $f$ augmente sans fin : pas de maximum. Le minimum, lui, est atteint en un sommet.`,
  intro:[R`Soit $f(x_1,x_2)=2x_1+3x_2$ et $C=\{2x_1+x_2\ge0,\ x_1+x_2\ge0,\ -5\le x_1-x_2\le3\}$. Résoudre géométriquement $\min_Cf$ et $\max_Cf$.`], qs:[],
  cours:['geo'],
  methode:[K('Sommets', R`Croiser les droites deux à deux et garder les points admissibles.`), K('Direction non bornée', R`Chercher $d$ avec $2d_1+d_2\ge0$, $d_1+d_2\ge0$, $d_1-d_2=0$ : $d=(t,t)$, $t\ge0$.`), K('Conclure', R`$f$ le long de $d$ : $5t\to+\infty$, donc pas de max ; le min est en un sommet.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`Sommets : $(0,0)$, $(-\frac53,\frac{10}3)$ (avec $2x_1+x_2=0$ et $x_1-x_2=-5$) et $(\frac32,-\frac32)$ (avec $x_1+x_2=0$ et $x_1-x_2=3$).`, R`$f(0,0)=0$ ; $f(-\frac53,\frac{10}3)=\frac{20}3$ ; $f(\frac32,-\frac32)=-\frac32$.`, {dom:{id:'g3',title:'Domaine C (non borné vers le haut à droite) et droite 2x₁ + 3x₂ = −3/2',xr:[-3,5],yr:[-3,6],poly:[[5,2],[5,6],[1,6],[-1.6667,3.3333],[0,0],[1.5,-1.5]],lines:[[-2,-1,0],[-1,-1,0],[1,-1,3],[1,-1,-5],[2,3,-1.5,1]],pts:[[1.5,-1.5,'min (3/2, −3/2)'],[-1.6667,3.3333,'(−5/3, 10/3)',-6],[0,0,'(0, 0)']]}}, R`**$\min f=-\frac32$ en $(\frac32,-\frac32)$ ; pas de maximum** ($f\to+\infty$ le long de $(t,t)$).`]}],
  concl:R`Min $-\frac32$ en $(\frac32,-\frac32)$ ; max $=+\infty$.`
},
{ id:'l-s4a', g:2, icon:'table', title:'Simplexe (a) : max x₁ + x₂/2', tags:['TD1 · Ex. 4a','Exemple du cours','3 tableaux'],
  idee:R`L'exemple du cours, à refaire seul : deux pivots suffisent.`,
  intro:[R`Résoudre par la méthode des tableaux : $\max(x_1+\frac{x_2}2)$ sous $x_1+x_2\le4$, $-3x_1+x_2\le3$, $x_1-\frac12x_2\le1$, $x_1,x_2\ge0$.`], qs:[],
  cours:['standard','simplexe'],
  methode:[K('Forme standard', R`Une variable d'écart par contrainte.`), K('Itérer', R`Entrante = plus grand coefficient positif de $f$ ; sortante = plus petit ratio positif.`), K('Lire la solution', R`Variables de base = second membre ; hors base = 0 ; valeur = opposé du SM de $f$.`)],
  corrige:[{q:'Tableaux', s:[1,2,3], b:[R`Forme standard : $x_1+x_2+y_1=4$, $-3x_1+x_2+y_2=3$, $x_1-\frac12x_2+y_3=1$.`, {tab:'4a'}, R`**Optimum : $(x_1,x_2)=(2,2)$, valeur $3$.**`]}],
  concl:R`$(2,2)$, valeur $3$.`
},
{ id:'l-s4b', g:2, icon:'table', title:'Simplexe (b) : max 10x₁ + 20x₂', tags:['TD1 · Ex. 4b','Un seul pivot'],
  idee:R`La plus forte pente est sur $x_2$ ; un seul pivot mène à l'optimum.`,
  intro:[R`$\max(10x_1+20x_2)$ sous $2x_1+2x_2\le30$, $x_1+4x_2\le64$, $5x_1+6x_2\le110$, $x_1,x_2\ge0$.`], qs:[],
  cours:['simplexe'],
  methode:[K('Forme standard', R`$y_1,y_2,y_3$.`), K('Itérer', R`$x_2$ entre (coefficient 20).`), K('Lire', R`Valeur = opposé du SM.`)],
  corrige:[{q:'Tableaux', s:[1,2,3], b:[{tab:'4b'}, R`**Optimum : $(0,15)$, valeur $300$.**`]}],
  concl:R`$(0,15)$, valeur $300$.`
},
{ id:'l-s4c', g:2, icon:'table', title:'Simplexe (c) : max x₁ + 2x₂, optima multiples', tags:['TD1 · Ex. 4c','Optima multiples','Coefficient nul'],
  idee:R`L'objectif $x_1+2x_2$ est parallèle à la contrainte $x_1+2x_2\le5$ : tout un segment est optimal. Ça se voit dans le dernier tableau (un $0$ sur la ligne $f$ sous une variable hors base).`,
  intro:[R`$\max(x_1+2x_2)$ sous $-3x_1+2x_2\le2$, $-2x_1+x_2\le4$, $x_1+2x_2\le5$, $x_1,x_2\ge0$.`], qs:[],
  cours:['simplexe','casparticuliers'],
  methode:[K('Simplexe', R`Comme d'habitude.`), K('Lire le dernier tableau', R`Un $0$ sur la ligne $f$ sous une variable hors base : optima multiples.`)],
  corrige:[{q:'Tableaux', s:[1,2], b:[{tab:'4c'}, R`Optimum $(\frac34,\frac{17}8)$, valeur $5$. Mais $y_1$ est **hors base avec un coefficient 0** sur la ligne $f$ : en la faisant entrer, on atteint l'autre sommet $(5,0)$ avec la même valeur. **Tous les points du segment $[(\frac34,\frac{17}8),(5,0)]$ sont optimaux, valeur $5$.**`]}],
  concl:R`Valeur $5$ sur tout le segment de $(\frac34,\frac{17}8)$ à $(5,0)$.`
},
{ id:'l-s5', g:2, icon:'scale', title:'Le fleuriste : modéliser puis résoudre', tags:['TD1 · Ex. 5','Modélisation','Simplexe'],
  idee:R`On traduit l'énoncé : variables = nombre de bouquets de chaque type, contraintes = fleurs disponibles, objectif = recette.`,
  intro:[R`Un fleuriste dispose de 50 lys, 80 roses et 80 jonquilles. Bouquet 1 : 10 lys, 10 roses, 20 jonquilles, vendu 40 €. Bouquet 2 : 10 lys, 20 roses, 10 jonquilles, vendu 50 €. Combien de bouquets de chaque type pour une recette maximale ?`], qs:[],
  cours:['standard','simplexe'],
  methode:[K('Modéliser', R`$x_1,x_2\ge0$ = nombres de bouquets ; une contrainte par type de fleur.`), K('Simplifier', R`Diviser chaque contrainte par 10.`), K('Simplexe', R`Puis vérifier que la solution est entière.`)],
  corrige:[{q:'Modèle', s:[1,2], b:[R`$\max(40x_1+50x_2)$ sous $10x_1+10x_2\le50$ (lys), $10x_1+20x_2\le80$ (roses), $20x_1+10x_2\le80$ (jonquilles), soit $x_1+x_2\le5$, $x_1+2x_2\le8$, $2x_1+x_2\le8$.`]},
    {q:'Tableaux', s:[3], b:[{tab:'5'}, R`**Optimum : 2 bouquets du type 1 et 3 du type 2, recette $230$ €** (solution entière, donc acceptable telle quelle).`]}],
  concl:R`$(2,3)$, recette $230$ €.`
},
{ id:'l-s6', g:2, icon:'table', title:'max 10x₁ + 30x₂ : objectif parallèle à une contrainte', tags:['TD1 · Ex. 6','Optima multiples'],
  idee:R`$10x_1+30x_2=10(x_1+3x_2)$ : parallèle à la contrainte $x_1+3x_2\le18$. Le simplexe s'arrête en un sommet, mais une arête entière est optimale.`,
  intro:[R`$\max(10x_1+30x_2)$ sous $x_1+3x_2\le18$, $x_1+x_2\le8$, $2x_1+x_2\le14$, $x_1,x_2\ge0$.`], qs:[],
  cours:['simplexe','casparticuliers'],
  methode:[K('Simplexe', R`$x_2$ entre.`), K('Repérer le 0', R`$x_1$ hors base avec coefficient $0$ sur la ligne $f$.`)],
  corrige:[{q:'Tableaux', s:[1,2], b:[{tab:'6'}, R`Optimum $(0,6)$, valeur $180$. $x_1$ est hors base avec un coefficient $0$ : en le faisant entrer, on obtient le sommet $(3,5)$, aussi de valeur $180$. **Tout le segment $[(0,6),(3,5)]$ est optimal, valeur $180$.**`]}],
  concl:R`Valeur $180$, atteinte sur le segment de $(0,6)$ à $(3,5)$.`
},
{ id:'l-s7', g:2, icon:'infinity', title:'Trois cas particuliers : non borné, rayon optimal, optimum unique', tags:['TD1 · Ex. 7','Non borné','Optima multiples'],
  idee:R`Même domaine, trois objectifs. Le domaine $\{x_1-x_2\le3,\ -x_1+x_2\le5\}$ est une bande infinie dans la direction $(1,1)$ : tout dépend du signe de l'objectif dans cette direction.`,
  intro:[R`Le domaine est : $x_1-x_2\le3$, $-x_1+x_2\le5$ (pour (c) : $-x_1-x_2\le3$, $-x_1+x_2\le5$), $x_1,x_2\ge0$.`],
  qs:[{n:'(a)', t:R`$\max(2x_1+3x_2)$`},{n:'(b)', t:R`$\max(-x_1+x_2)$`},{n:'(c)', t:R`$\max(-6x_1+5x_2)$ sous $-x_1-x_2\le3$, $-x_1+x_2\le5$.`}],
  cours:['simplexe','casparticuliers'],
  methode:[K('Simplexe', R`Faire tourner jusqu'au blocage.`), K('Diagnostiquer', R`Colonne entrante sans coefficient $>0$ : non borné. Coefficient $0$ hors base : optima multiples.`)],
  corrige:[
    {q:'(a)', s:[1,2], b:[{tab:'7a'}, R`$x_1$ devrait entrer (coefficient $5>0$), mais sa colonne n'a **aucun coefficient positif** : pas de ratio. **Problème non borné : $f\to+\infty$** (le long de $x=(t,t+5)$).`]},
    {q:'(b)', s:[1,2], b:[{tab:'7b'}, R`Optimum $(0,5)$, valeur $5$. $x_1$ est hors base avec coefficient $0$ et sa colonne n'a aucun coefficient positif : **tous les points $(t,t+5)$, $t\ge0$, sont optimaux** (une demi-droite d'optima).`]},
    {q:'(c)', s:[1], b:[{tab:'7c'}, R`**Optimum unique $(0,5)$, valeur $25$** (tous les coefficients hors base sont strictement négatifs).`]}
  ],
  concl:R`(a) non borné ; (b) valeur $5$ sur une demi-droite ; (c) $25$ en $(0,5)$.`
},
{ id:'l-s8', g:2, icon:'table', title:'max 2x₁ + x₂ : un seul pivot', tags:['TD1 · Ex. 8','Ratio négatif ignoré'],
  idee:R`La première ligne a un coefficient négatif dans la colonne de $x_1$ : on l'ignore dans le test des ratios.`,
  intro:[R`$\max(2x_1+x_2)$ sous $-x_1+x_2\le1$, $x_1+x_2\le1$, $x_1,x_2\ge0$.`], qs:[],
  cours:['simplexe'],
  methode:[K('Ratios', R`Seulement sur les coefficients strictement positifs.`), K('Lire', R`Valeur = opposé du SM.`)],
  corrige:[{q:'Tableaux', s:[1,2], b:[{tab:'8'}, R`**Optimum : $(1,0)$, valeur $2$.**`]}],
  concl:R`$(1,0)$, valeur $2$.`
},
{ id:'l-p9', g:3, icon:'route', title:'Deux phases : une contrainte « ≥ »', tags:['TD1 · Ex. 9','Phase I','Phase II'],
  idee:R`$x_1+x_2\ge2$ devient $-x_1-x_2\le-2$ : second membre négatif, l'origine n'est pas admissible. Phase I pour trouver un sommet, phase II pour optimiser.`,
  intro:[R`$\max(x_1+2x_2)$ sous $2x_1+3x_2\le12$, $3x_1+x_2\le9$, $x_1+x_2\ge2$, $x_1,x_2\ge0$.`], qs:[],
  cours:['deuxphases','simplexe'],
  methode:[K('Tout mettre en ≤', R`$-x_1-x_2\le-2$.`), K('Phase I', R`Ajouter $-\delta$ ; premier pivot sur $\delta$ dans la ligne du SM le plus négatif ; simplexe jusqu'à $\delta=0$.`), K('Phase II', R`Retirer $\delta$, recalculer la ligne $f$ avec $x_1+2x_2$ en remplaçant les variables de base.`, R`Ne pas oublier de recalculer la ligne $f$ : elle n'est pas simplement $(1,2,0,\dots)$.`), K('Conclure', R`Valeur = opposé du SM.`)],
  corrige:[{q:'Phase I et phase II', s:[1,2,3,4], b:[{tab:'9'}, R`**Optimum : $(x_1,x_2)=(0,4)$, valeur $8$.**`]}],
  concl:R`$(0,4)$, valeur $8$.`
},
{ id:'l-p10', g:3, icon:'alert', title:'Deux phases : un problème infaisable', tags:['TD1 · Ex. 10','δ > 0','Infaisable'],
  idee:R`La phase I s'arrête avec $\delta>0$ : impossible de ramener $\delta$ à $0$, donc aucune solution admissible.`,
  intro:[R`$\max(x_1-2x_2)$ sous $x_1+x_2\le3$, $-x_1+3x_2\le-4$, $x_1,x_2\ge0$. Que constatez-vous ? Comment l'expliquer ?`], qs:[],
  cours:['deuxphases'],
  methode:[K('Phase I', R`Comme à l'exercice 9.`), K('Lire δ', R`$\delta>0$ à l'optimum : infaisable.`), K('Expliquer', R`Combiner les contraintes pour trouver une contradiction.`)],
  corrige:[{q:'Phase I', s:[1,2], b:[{tab:'10'}, R`La phase I s'arrête (plus de coefficient positif) avec $\delta=\frac12>0$ : **(P) n'admet aucune solution admissible.**`]},
    {q:'Explication', s:[3], b:[R`$-x_1+3x_2\le-4$ impose $x_1\ge4+3x_2\ge4$, alors que $x_1+x_2\le3$ impose $x_1\le3$ : contradiction. Le domaine est vide.`]}],
  concl:R`Infaisable : $\delta^*=\frac12>0$ ; en effet $x_1\ge4$ et $x_1\le3$.`
},
{ id:'l-d1', g:4, icon:'scale', title:'Primal par tableaux, dual par complémentarité', tags:['TD2 · Ex. 1','Écarts complémentaires','Lecture du tableau'],
  idee:R`On résout le primal, puis on obtient le dual de deux façons : en lisant la ligne $f$ du tableau final, ou par les écarts complémentaires.`,
  intro:[R`$\max(x_1+2x_2)$ sous $-3x_1+2x_2\le2$, $-x_1+2x_2\le4$, $x_1+x_2\le5$, $x_1,x_2\ge0$.`],
  qs:[{n:'1.', t:R`Résoudre le primal par la méthode des tableaux.`},{n:'2.', t:R`Appliquer les théorèmes de dualité et de complémentarité pour en déduire l'optimum du dual.`}],
  cours:['simplexe','dualite'],
  methode:[K('Primal', R`Simplexe.`), K('Écrire le dual', R`$\min(2u_1+4u_2+5u_3)$ sous $A^\top u\ge c$, $u\ge0$.`), K('Complémentarité', R`$x_1,x_2>0$ : deux contraintes duales saturées ; contrainte primale non saturée : $u$ correspondant nul.`), K('Vérifier', R`Valeur duale = valeur primale.`)],
  corrige:[{q:'1.', s:[1], b:[{tab:'d1'}, R`**Optimum primal : $(2,3)$, valeur $8$.**`]},
    {q:'2.', s:[2,3,4], b:[R`Dual : $\min(2u_1+4u_2+5u_3)$ sous $-3u_1-u_2+u_3\ge1$, $2u_1+2u_2+u_3\ge2$, $u\ge0$.`, R`$x_1=2\neq0$ : $-3u_1-u_2+u_3=1$. $x_2=3\neq0$ : $2u_1+2u_2+u_3=2$. Première contrainte primale : $-6+6=0<2$, non saturée, donc $u_1=0$. On résout : $u_2=\frac13$, $u_3=\frac43$.`, R`Lecture directe : ligne $f$ finale $=(0,0,0,-\frac13,-\frac43)$ sous $(x_1,x_2,y_1,y_2,y_3)$, donc $u=(0,\frac13,\frac43)$. Valeur duale : $4\cdot\frac13+5\cdot\frac43=8$ ✓ (dualité forte).`]}],
  concl:R`Primal $(2,3)$, dual $(0,\frac13,\frac43)$, valeur commune $8$.`
},
{ id:'l-d2', g:4, icon:'coins', title:'Les mines d\'or : résoudre le dual pour éviter les deux phases', tags:['TD2 · Ex. 2','Modélisation','Dual plus facile'],
  idee:R`Le primal (minimiser un coût avec des contraintes $\ge$) demanderait les deux phases. Son dual est un max avec des $\le$ et des seconds membres positifs : simplexe direct.`,
  intro:[R`Mine A : 1 t d'or haute qualité, 3 t moyenne, 5 t basse par jour. Mine B : 2 t, 2 t, 2 t. Besoins : 80 t haute, 160 t moyenne, 200 t basse. Coût : 200 \$ par jour pour chaque mine. Nombre de jours pour atteindre la production à coût minimal ?`],
  qs:[{n:'1.', t:R`Formuler le problème d'optimisation linéaire.`},{n:'2.', t:R`(a) Résoudre le dual. (b) De deux manières, en déduire l'optimum du primal.`},{n:'3.', t:R`Montrer que le primal nécessite les deux phases et écrire le problème auxiliaire de la phase I.`}],
  cours:['dualite','deuxphases'],
  methode:[K('Modéliser', R`$x,y$ = jours de fonctionnement des mines A et B.`), K('Écrire le dual', R`Transposer ; max ; $\le$.`), K('Simplexe sur le dual', R`Seconds membres positifs : pas de deux phases.`), K('Revenir au primal', R`Ligne $f$ finale ou complémentarité.`)],
  corrige:[
    {q:'1.', s:[1], b:[R`$$\min\ 200x+200y\quad\text{sous}\quad x+2y\ge80,\ \ 3x+2y\ge160,\ \ 5x+2y\ge200,\ \ x,y\ge0$$`]},
    {q:'2. (a)', s:[2,3], b:[R`Dual : $\max(80u_1+160u_2+200u_3)$ sous $u_1+3u_2+5u_3\le200$, $2u_1+2u_2+2u_3\le200$, $u\ge0$ (variables d'écart $v_1,v_2$).`, {tab:'d2'}, R`**Optimum dual : $u=(50,50,0)$, valeur $12\,000$.**`]},
    {q:'2. (b)', s:[4], b:[R`Méthode 1 : ligne $f$ finale, coefficients sous $v_1,v_2$ : $-40$ et $-20$, donc $(x,y)=(40,20)$.`, R`Méthode 2 : $u_1>0$ et $u_2>0$, donc les contraintes primales 1 et 2 sont saturées : $x+2y=80$, $3x+2y=160$, d'où $x=40$, $y=20$. Coût : $200\cdot60=12\,000$ \$ ✓.`, R`**Il faut 40 jours pour la mine A et 20 jours pour la mine B, coût minimal $12\,000$ \$.**`]},
    {q:'3.', s:[], b:[R`En $\le$ : $-x-2y\le-80$, $-3x-2y\le-160$, $-5x-2y\le-200$ : seconds membres négatifs, l'origine n'est pas admissible, d'où les deux phases. Problème auxiliaire : $$\max(-\delta)\ \text{ sous }\ -x-2y-\delta\le-80,\ -3x-2y-\delta\le-160,\ -5x-2y-\delta\le-200,\ x,y,\delta\ge0$$`]}
  ],
  concl:R`$(x,y)=(40,20)$ jours, coût $12\,000$ \$ ; dual $(50,50,0)$.`
},
{ id:'l-d3', g:4, icon:'coins', title:'Le jardinier : même méthode', tags:['TD2 · Ex. 3','Modélisation','Dual'],
  idee:R`Un problème de coût minimal avec des besoins à couvrir : on passe par le dual.`,
  intro:[R`Besoins : 10 unités de A, 12 de B, 12 de C. Produit liquide : 3 \$ le litre, contient 5 A, 2 B, 1 C. Produit solide : 2 \$ la boîte, contient 1 A, 2 B, 4 C. Commande la moins chère ?`],
  qs:[{n:'1.', t:R`Formuler le problème.`},{n:'2.', t:R`(a) Résoudre le dual. (b) De deux manières, en déduire l'optimum du primal.`},{n:'3.', t:R`Montrer que le primal nécessite les deux phases ; écrire le problème auxiliaire.`}],
  cours:['dualite','deuxphases'],
  methode:[K('Modéliser', R`$x$ litres, $y$ boîtes.`), K('Dual', R`$\max(10u_1+12u_2+12u_3)$.`), K('Simplexe', R`Puis lecture du primal.`)],
  corrige:[
    {q:'1.', s:[1], b:[R`$$\min\ 3x+2y\quad\text{sous}\quad5x+y\ge10,\ \ 2x+2y\ge12,\ \ x+4y\ge12,\ \ x,y\ge0$$`]},
    {q:'2. (a)', s:[2,3], b:[R`Dual : $\max(10u_1+12u_2+12u_3)$ sous $5u_1+2u_2+u_3\le3$, $u_1+2u_2+4u_3\le2$, $u\ge0$.`, {tab:'d3'}, R`**Optimum dual : $u=(\frac14,\frac78,0)$, valeur $13$.**`]},
    {q:'2. (b)', s:[3], b:[R`Ligne $f$ : coefficients $-1$ et $-5$ sous $v_1,v_2$, donc $(x,y)=(1,5)$. Ou par complémentarité : $u_1,u_2>0$ donc $5x+y=10$ et $2x+2y=12$, d'où $x=1$, $y=5$. Coût : $3+10=13$ \$ ✓.`, R`**1 litre de liquide et 5 boîtes de solide, pour 13 \$.**`]},
    {q:'3.', s:[], b:[R`Contraintes $\ge$ avec seconds membres positifs : en $\le$, les seconds membres deviennent négatifs. Auxiliaire : $\max(-\delta)$ sous $-5x-y-\delta\le-10$, $-2x-2y-\delta\le-12$, $-x-4y-\delta\le-12$, $x,y,\delta\ge0$.`]}
  ],
  concl:R`$(x,y)=(1,5)$, coût $13$ \$.`
},
{ id:'l-e1a', g:5, icon:'filter', title:'Coupes de Gomory (a) : max x₁ + 2x₂', tags:['TD3 · Ex. 1a','Coupe de Gomory','Simplexe dual'],
  idee:R`Le relaxé donne $(\frac{11}4,\frac{27}8)$ ; une seule coupe suffit pour tomber sur un point entier.`,
  intro:[R`$\max(x_1+2x_2)$ sous $-3x_1+2x_2\le2$, $-x_1+2x_2\le4$, $3x_1+2x_2\le15$, $x_1,x_2\in\N$.`], qs:[],
  cours:['coupes','simplexe'],
  methode:[K('Relaxé', R`Simplexe sans l'intégrité.`), K('Choisir la coupe', R`Variable de base de plus grande partie fractionnaire.`), K('Simplexe dual', R`$\gamma$ sort ; entrante = plus petit rapport.`), K('Vérifier', R`Solution entière : fini.`)],
  corrige:[{q:'Tableaux', s:[1,2,3,4], b:[{tab:'e1a'}, R`**Optimum entier : $(3,3)$, valeur $9$** (relaxé : $\frac{19}2$).`]}],
  concl:R`$(3,3)$, valeur $9$.`
},
{ id:'l-e1b', g:5, icon:'filter', title:'Coupes de Gomory (b) : max 17x₁ + 12x₂', tags:['TD3 · Ex. 1b','Coupe de Gomory'],
  idee:R`Le relaxé donne $(\frac53,\frac{10}3)$ ; après une coupe on trouve $(4,0)$, loin du relaxé : arrondir aurait donné une mauvaise réponse.`,
  intro:[R`$\max(17x_1+12x_2)$ sous $10x_1+7x_2\le40$, $x_1+x_2\le5$, $x_1,x_2\in\N$.`], qs:[],
  cours:['coupes'],
  methode:[K('Relaxé', R`Simplexe.`), K('Coupe', R`Partie fractionnaire maximale.`), K('Simplexe dual', R`Jusqu'à l'intégrité.`)],
  corrige:[{q:'Tableaux', s:[1,2,3], b:[{tab:'e1b'}, R`**Optimum entier : $(4,0)$, valeur $68$.** Arrondir le relaxé $(\frac53,\frac{10}3)$ en $(2,3)$ serait **infaisable** ($10\cdot2+7\cdot3=41>40$) : il faut une vraie méthode.`]}],
  concl:R`$(4,0)$, valeur $68$.`
},
{ id:'l-e2', g:5, icon:'route', title:'Séparation et évaluation sur les deux problèmes', tags:['TD3 · Ex. 2','Branch and bound','Arbre'],
  idee:R`On sépare sur la coordonnée la plus « fractionnaire » et on résout chaque relaxé (géométriquement ou par simplexe). On élague dès qu'une branche ne peut plus battre le meilleur entier.`,
  intro:[R`Reprendre l'exercice 1 (a) et (b) en utilisant la méthode de séparation et évaluation.`], qs:[],
  cours:['bb'],
  methode:[K('Relaxé à la racine', R`Déjà calculé à l'exercice 1.`), K('Séparer', R`$x_i\le\lfloor\bar x_i\rfloor$ ou $x_i\ge\lfloor\bar x_i\rfloor+1$.`), K('Évaluer, élaguer', R`Infaisable, ou valeur relaxée $\le$ meilleur entier : on coupe la branche.`)],
  corrige:[
    {q:'(a)', s:[1,2,3], b:[R`Racine : $(\frac{11}4,\frac{27}8)$, $f=\frac{19}2$. On sépare sur $x_2$ (partie fractionnaire $\frac38$, la plus proche de $0{,}5$).`, R`• $x_2\le3$ : relaxé $(3,3)$, $f=9$, **entier** : candidat. • $x_2\ge4$ : $-x_1+8\le4$ impose $x_1\ge4$, et $3x_1+8\le15$ impose $x_1\le\frac73$ : **infaisable**.`, R`**Optimum : $(3,3)$, valeur $9$.**`]},
    {q:'(b)', s:[1,2,3], b:[R`Racine : $(\frac53,\frac{10}3)$, $f=\frac{205}3\approx68{,}33$. Séparation sur $x_1$.`, R`• $x_1\le1$ : $(1,4)$, $f=65$, entier : candidat. • $x_1\ge2$ : $(2,\frac{20}7)$, $f\approx68{,}29>65$ ; on sépare sur $x_2$.`, R`  ◦ $x_2\ge3$ : infaisable ($10\cdot2+21>40$). ◦ $x_2\le2$ : $(\frac{13}5,2)$, $f=68{,}2$ ; on sépare sur $x_1$ : $x_1\le2$ donne $(2,2)$, $f=58\le65$, élagué ; $x_1\ge3$ donne $(3,\frac{10}7)$, $f\approx68{,}14$.`, R`  ◦ Puis $x_2\ge2$ : infaisable ; $x_2\le1$ : $(\frac{33}{10},1)$, $f=68{,}1$ ; enfin $x_1\le3$ : $(3,1)$, $f=63$, élagué ; $x_1\ge4$ : $(4,0)$, $f=68$, **entier, meilleur candidat**.`, R`**Optimum : $(4,0)$, valeur $68$** (même résultat qu'avec les coupes).`]}
  ],
  concl:R`(a) $(3,3)$, $9$ ; (b) $(4,0)$, $68$.`
},
{ id:'l-e3', g:5, icon:'filter', title:'Coupes de Gomory : examen 2024-2025', tags:['TD3 · Ex. 3','Annale','Coupe de Gomory'],
  idee:R`Quatre contraintes, mais seules deux sont actives à l'optimum relaxé. Une coupe suffit.`,
  intro:[R`$\max(20x_1+30x_2)$ sous $x_1+2x_2\le20$, $x_1+x_2\le12$, $5x_1+x_2\le40$, $2x_1+x_2\le11$, $x_1,x_2\in\N$.`], qs:[],
  cours:['coupes'],
  methode:[K('Relaxé', R`Simplexe, 4 variables d'écart.`), K('Coupe', R`Partie fractionnaire maximale.`), K('Simplexe dual', R`Jusqu'à l'intégrité.`)],
  corrige:[{q:'Tableaux', s:[1,2,3], b:[{tab:'e3'}, R`**Optimum entier : $(0,10)$, valeur $300$** (relaxé : $(\frac23,\frac{29}3)$, $f=\frac{910}3$).`]}],
  concl:R`$(0,10)$, valeur $300$.`
},
{ id:'l-ann', g:6, icon:'flag', title:'Annale : simplexe, dual et coupes (10 points)', tags:['Examen janv. 2026','Forme standard','Dual','Coupes'],
  idee:R`L'exercice type de l'examen enchaîne tout le programme linéaire : forme standard, simplexe, dual lu dans le tableau, puis coupes de Gomory.`,
  intro:[R`Soit $f(x_1,x_2,x_3)=3x_1+2x_2+x_3$. (P) : $\max f$ sous $-x_1-x_2-x_3\ge-3$, $2x_1-x_2+x_3\le2$, $x_1,x_2,x_3\ge0$.`],
  qs:[{n:'1.', t:R`(1 pt) Réécrire (P) sous forme standard.`},{n:'2.', t:R`(3,5 pts) Résoudre (P) par la méthode des tableaux.`},{n:'3.', t:R`(1,5 pt) Énoncer le dual de (P).`},{n:'4.', t:R`(1,5 pt) Grâce à la question 2, déduire la solution du dual (D).`},{n:'5.', t:R`(2,5 pts) Avec $x_1,x_2,x_3\in\N$, résoudre $(P^\N)$ par la méthode des coupes.`}],
  cours:['standard','simplexe','dualite','coupes'],
  methode:[K('Forme standard', R`$-x_1-x_2-x_3\ge-3\iff x_1+x_2+x_3\le3$, puis variables d'écart.`, R`Multiplier par $-1$ **inverse** le sens de l'inégalité.`), K('Simplexe', R`3 variables, 2 contraintes.`), K('Dual', R`$\min(3u_1+2u_2)$ sous $A^\top u\ge c$.`), K('Lecture', R`$u_i=-$coefficient de $y_i$ sur la ligne $f$.`), K('Coupes', R`Partie fractionnaire maximale, simplexe dual.`)],
  corrige:[
    {q:'1.', s:[1], b:[R`$$\max\ 3x_1+2x_2+x_3+0y_1+0y_2\quad\text{sous}\quad\begin{cases}x_1+x_2+x_3+y_1=3\\2x_1-x_2+x_3+y_2=2\\x_1,x_2,x_3,y_1,y_2\ge0\end{cases}$$`]},
    {q:'2. à 5.', s:[2,4,5], b:[{tab:'ann'}]},
    {q:'Lecture des réponses', s:[2,3,4,5], b:[R`2. Optimum continu : $(x_1,x_2,x_3)=(\frac53,\frac43,0)$, valeur $\frac{23}3$ (c'est le 3ᵉ tableau ci-dessus, avant la coupe).`, R`3. Dual : $$(D)\quad\min\ 3u_1+2u_2\quad\text{sous}\quad u_1+2u_2\ge3,\ \ u_1-u_2\ge2,\ \ u_1+u_2\ge1,\ \ u_1,u_2\ge0$$`, R`4. Dans le tableau optimal (avant la coupe), la ligne $f$ vaut $-\frac73$ sous $y_1$ et $-\frac13$ sous $y_2$ : $u^*=(\frac73,\frac13)$. Vérification : $3\cdot\frac73+2\cdot\frac13=\frac{23}3$ ✓ ; $u_1+2u_2=3$, $u_1-u_2=2$ (saturées car $x_1,x_2>0$), $u_1+u_2=\frac83\ge1$.`, R`5. **Optimum entier : $(1,2,0)$, valeur $7$.** Vérification : $1+2+0=3\le3$ et $2-2+0=0\le2$.`]}
  ],
  concl:R`Continu $(\frac53,\frac43,0)$, $\frac{23}3$ ; dual $(\frac73,\frac13)$ ; entier $(1,2,0)$, $7$.`
}
];
EXL.forEach((e,i)=>{e.num=i+1});

var CHL = {id:'lineaire', label:'Optimisation linéaire', short:'Linéaire', home:'accueil-lineaire', EX:EXL, GROUPS:GL,
  kicker:'Partie I',
  title:'Optimisation linéaire, exercice par exercice',
  sub:'Les 16 exercices des TD1 à TD3 et la partie A de l\'annale : méthode géométrique, simplexe, deux phases, dualité, coupes et branch and bound. Tous les tableaux sont détaillés, pivot encadré.'};
