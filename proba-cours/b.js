var LB=[
{ id:'mar', g:5, icon:'alert', title:'Les inégalités de Markov et de Tchebychev', tags:[],
  phrase:R`Majorer la probabilité d'être **loin**, en connaissant seulement l'espérance ou la variance.`,
  b:[
    {def:['Markov',R`Si $X\ge0$ et $\varepsilon>0$ : $$P(X>\varepsilon)\le\frac{E(X)}\varepsilon$$ Version générale : $P(|X|>\varepsilon)\le\dfrac{E(|X|^m)}{\varepsilon^m}$.`]},
    {def:['Tchebychev',R`Si $X$ a une variance : $$P(|X-E(X)|>\varepsilon)\le\frac{V(X)}{\varepsilon^2}$$`]},
    {intu:R`Markov : si le salaire moyen est de 2 000 €, au plus 10 % des gens gagnent plus de 20 000 €. Sinon, à eux seuls, ils feraient monter la moyenne.`},
    {w:'cheb'},
    {demo:['Les deux, en trois lignes',[R`Si $X\ge0$, alors $\varepsilon\,\ind_{\{X>\varepsilon\}}\le X$ : vrai dans les deux cas, $X>\varepsilon$ ou non.`,R`On prend l'espérance : $\varepsilon\,P(X>\varepsilon)\le E(X)$. C'est Markov.`,R`On applique Markov à $(X-E(X))^2$ avec le seuil $\varepsilon^2$ : c'est Tchebychev.`]]},
    {ex:['Utilisation',[R`Pièce lancée 1000 fois : $E=500$, $V=250$. $P(|S-500|>50)\le\frac{250}{2500}=0{,}1$. (La vraie valeur est bien plus petite.)`]]},
    {pg:R`Une borne n'est pas une approximation. Ne réponds jamais « $P=0{,}1$ », mais « $P\le0{,}1$ ».`},
    {intu:R`À quoi ça sert vraiment ? À **démontrer** la convergence en probabilité : si $V(X_n)\to0$, la borne tend vers 0.`}
  ],
  q:[[R`$E(X)=5$, $V(X)=4$. Minore $P(1\le X\le9)$.`,R`$P(|X-5|>4)\le\frac4{16}$, donc $P\ge0{,}75$.`]],
  td:'TD chapitre 6, ex. 9' },
{ id:'cl', g:6, icon:'trend', title:'Convergence en loi', tags:[],
  phrase:R`Les **fonctions de répartition** se rapprochent : $F_{X_n}(x)\to F_X(x)$ partout où $F_X$ est continue.`,
  b:[
    {def:['Définition',R`$X_n\xrightarrow{\mathcal L}X\iff F_{X_n}(x)\to F_X(x)$ en tout point $x$ **de continuité** de $F_X$.`]},
    {w:'loi'},
    {steps:[['Fixer $x$',R`Et étudier la suite de nombres $F_{X_n}(x)$ quand $n\to\infty$.`],['Séparer les cas',R`$x<0$, $x=0$, $x>0$, $x>1$… selon les morceaux.`],['Obtenir une fonction $F$',R`Limite simple.`],['Est-ce une f.r. ?',R`Limites 0 et 1 ? Si oui, reconnaître la loi. Sinon : pas de limite en loi.`],['Points de discontinuité',R`Un désaccord en un point de saut de $F$ ne compte pas.`]]},
    {ex:['$X_n\\sim U([0,\\frac1n])$',[R`$x\le0$ : $F_n(x)=0$. $x>0$ : dès que $\frac1n\le x$, $F_n(x)=1$.`,R`Limite : 0 pour $x\le0$, 1 pour $x>0$. La f.r. de la constante 0 vaut 1 en $x=0$, mais elle y est discontinue. Donc $X_n\xrightarrow{\mathcal L}0$.`]]},
    {def:['F.r. d\'une constante $c$',R`$F(x)=\ind_{[c,+\infty[}(x)$ : un seul saut, en $c$.`]},
    {intu:R`La convergence en loi compare des **lois**, pas des variables. $X_n$ et $X$ peuvent n'avoir aucun rapport, et même vivre sur des $\Omega$ différents.`},
    {pg:R`Limites utiles : $x^n\to0$ si $|x|<1$ ; $\big(1-\frac xn\big)^n\to e^{-x}$ ; $\big(\frac x{1+x}\big)^n\to0$.`}
  ],
  q:[[R`$F_n(x)=1-(1-x)^n$ sur $]0,1[$. Limite en loi ?`,R`Pour $x\in\,]0,1[$, $(1-x)^n\to0$, donc $F_n(x)\to1$ : limite constante 0.`]],
  td:'TD chapitre 6, ex. 1 à 5 et 10' },
{ id:'cp', g:6, icon:'target', title:'Convergence en probabilité', tags:[],
  phrase:R`La probabilité d'être **à plus de $\varepsilon$** de la limite tend vers 0, pour tout $\varepsilon>0$.`,
  b:[
    {def:['Définition',R`$$X_n\xrightarrow{P}X\iff\forall\varepsilon>0,\quad P(|X_n-X|>\varepsilon)\to0$$`]},
    {steps:[['Méthode 1 : direct',R`Calculer $P(|X_n-X|>\varepsilon)$ avec la loi, puis la limite.`],['Méthode 2 : Markov',R`$P(|X_n-X|>\varepsilon)\le\frac{E(|X_n-X|)}\varepsilon$.`],['Méthode 3 : Tchebychev',R`Si $E(X_n)\to a$ et $V(X_n)\to0$, alors $X_n\xrightarrow{P}a$.`],['Méthode 4 : par implication',R`Montrer la convergence $L^1$, $L^2$ ou p.s., plus fortes.`]]},
    {ex:['$X_n\\sim\\mathcal E(n)$',[R`$X_n\ge0$ donc $P(|X_n|>\varepsilon)=P(X_n>\varepsilon)=e^{-n\varepsilon}\to0$ ✓.`]]},
    {ex:['$X_n=(1+\\frac1n)X$, $X$ de Bernoulli de paramètre $\\frac13$',[R`$|X_n-X|=\frac Xn\le\frac1n$. Dès que $\frac1n\le\varepsilon$, la probabilité de dépasser $\varepsilon$ est **nulle** ✓.`]]},
    {def:['Passage au continu',R`Si $g$ est continue : $X_n\xrightarrow{P}X\Rightarrow g(X_n)\xrightarrow{P}g(X)$. Même chose pour la convergence en loi et p.s.`]},
    {def:['Lien avec la loi',R`$X_n\xrightarrow{P}X\Rightarrow X_n\xrightarrow{\mathcal L}X$. L'inverse est faux, **sauf** si la limite est une **constante**.`]},
    {pg:R`« Pour tout $\varepsilon>0$ » : commence ta rédaction par « Soit $\varepsilon>0$ ».`}
  ],
  q:[[R`$Y_n=\min(X_1,\dots,X_n)$, $X_i$ uniformes sur $[0,1]$ indépendantes. $Y_n\xrightarrow{P}0$ ?`,R`Pour $\varepsilon\in\,]0,1[$ : $P(Y_n>\varepsilon)=(1-\varepsilon)^n\to0$ ✓.`]],
  td:'TD chapitre 6, ex. 6, 8, 9 et 10' },
{ id:'lr', g:6, icon:'ruler', title:'Convergence en moyenne : L¹ et L²', tags:[],
  phrase:R`L'**écart moyen** tend vers 0. $L^1$ : $E|X_n-X|\to0$. $L^2$ : $E(|X_n-X|^2)\to0$.`,
  b:[
    {def:['Définition',R`$X_n\xrightarrow{L^r}X\iff E(|X_n-X|^r)\to0$, avec $X_n$ et $X$ dans $L^r$.`]},
    {def:['Hiérarchie',R`$s>r\ge1$ : $L^s\Rightarrow L^r$. En particulier $L^2\Rightarrow L^1\Rightarrow$ en probabilité.`]},
    {h:'La famille d\'exemples à maîtriser'},
    R`$X_n$ vaut $n$ avec probabilité $p_n$, et 0 sinon. Alors $E|X_n|=n\,p_n$ et $E(X_n^2)=n^2p_n$.`,
    {tbl:{txt:1,h:['$p_n$','En probabilité ($p_n\\to0$)','$L^1$ ($np_n\\to0$)','$L^2$ ($n^2p_n\\to0$)'],r:[['$\\frac1n$','oui','non : 1','non : $n$'],['$\\frac1{n^2}$','oui','oui : $\\frac1n$','non : 1'],['$\\frac1{n^3}$','oui','oui','oui : $\\frac1n$']]}},
    {intu:R`$X_n=n$ est **rare mais énorme**. La convergence en probabilité ne regarde que la rareté. La moyenne regarde rareté × taille. $L^2$ regarde rareté × taille², elle punit encore plus les grands écarts.`},
    {def:['Le raccourci $L^2$',R`$$E\big((X_n-a)^2\big)=V(X_n)+\big(E(X_n)-a\big)^2$$ Donc $E(X_n)\to a$ et $V(X_n)\to0$ donnent $X_n\xrightarrow{L^2}a$.`]},
    {demo:['Pourquoi $L^2\\Rightarrow L^1$ ?',[R`$V(|Y|)\ge0$ donne $E(|Y|)^2\le E(Y^2)$, avec $Y=X_n-X$. Si la droite tend vers 0, la gauche aussi.`]]},
    {note:R`Le théorème 4.4 du poly dit que si $g$ est continue, $X_n\xrightarrow{L^1}X$ entraîne $g(X_n)\xrightarrow{L^1}g(X)$. C'est **faux** sans hypothèse en plus. Contre-exemple avec $p_n=\frac1{n^2}$ et $g(x)=x^2$ : $X_n\xrightarrow{L^1}0$ mais $E(g(X_n))=1$. C'est vrai si $g$ est bornée, ou lipschitzienne. (Pour la loi, la probabilité et le p.s., pas de problème.)`}
  ],
  q:[[R`$X_n$ vaut $n^2$ avec probabilité $\frac1n$, 0 sinon. Quelles convergences vers 0 ?`,R`En probabilité : oui. $E|X_n|=n\to\infty$ : ni $L^1$, ni $L^2$.`]],
  td:'TD chapitre 6, ex. 6, 8, 9 et 10' },
{ id:'ps', g:6, icon:'check', title:'Convergence presque sûre', tags:[],
  phrase:R`On fixe $\omega$ : la suite de **nombres** $X_n(\omega)$ converge, sauf pour des $\omega$ de probabilité 0.`,
  b:[
    {def:['Définition',R`$$X_n\xrightarrow{p.s.}X\iff P\big(\{\omega:\ X_n(\omega)\to X(\omega)\}\big)=1$$`]},
    {intu:R`C'est la convergence **simple** de ton cours d'analyse, avec le droit d'ignorer un ensemble de probabilité nulle.`},
    {steps:[['Fixer $\\omega$','Et regarder une suite de nombres ordinaire.'],['Trouver les $\\omega$ où ça marche',''],['Montrer que les autres ont une probabilité 0','Souvent un seul point.']].map(s=>[s[0],s[1]||R`Noter $M$ cet ensemble.`])},
    {ex:['$\\Omega=[0,1]$, $P$ uniforme, $X_n(\\omega)=\\min(n\\omega,1)$',[R`Si $\omega>0$ : dès que $n\ge\frac1\omega$, $X_n(\omega)=1$. Donc $X_n(\omega)\to1$.`,R`Si $\omega=0$ : $X_n(0)=0$, pas de convergence vers 1. Mais $P(\{0\})=0$.`,R`Conclusion : $X_n\xrightarrow{p.s.}1$.`]]},
    {def:['Lien avec la probabilité',R`$X_n\xrightarrow{p.s.}X\Rightarrow X_n\xrightarrow{P}X$. L'inverse est **faux** :`]},
    {w:'bosse'},
    {intu:R`En probabilité : « à chaque instant $n$, il y a peu de monde en retard ». Presque sûrement : « chaque personne finit par arriver, et reste ». Dans l'exemple, ce n'est jamais les mêmes en retard, mais tout le monde l'est une infinité de fois.`}
  ],
  q:[[R`$\Omega=[0,1]$, $P$ uniforme, $X_n(\omega)=\omega^n$. Limite p.s. ?`,R`0 : vrai pour tout $\omega<1$, et $P(\{1\})=0$.`]],
  td:'TD chapitre 6, ex. 11' },
{ id:'dia', g:6, icon:'route', title:'Le diagramme des convergences', tags:[],
  phrase:R`$L^2\Rightarrow L^1\Rightarrow$ **probabilité** $\Rightarrow$ loi, et p.s. $\Rightarrow$ probabilité. Aucune flèche inverse en général.`,
  b:[
    {def:['À savoir dessiner',R`$$L^2\Rightarrow L^1\Rightarrow\ \text{Probabilité}\ \Rightarrow\ \text{Loi}$$ $$\text{Presque sûre}\ \Rightarrow\ \text{Probabilité}$$`]},
    {tbl:{txt:1,h:['Implication fausse','Contre-exemple'],r:[['Loi ⇏ probabilité','$X\\sim\\mathcal N(0,1)$, $X_n=-X$ : même loi, mais $|X_n-X|=2|X|$'],['Probabilité ⇏ $L^1$','$n$ avec probabilité $\\frac1n$, 0 sinon'],['$L^1$ ⇏ $L^2$','$n$ avec probabilité $\\frac1{n^2}$, 0 sinon'],['Probabilité (ou $L^1$) ⇏ p.s.','la bosse glissante'],['p.s. ⇏ $L^1$','$X_n=n\\,\\ind_{]0,1/n]}$ sur $[0,1]$']]}},
    {tbl:{txt:1,h:['Mode','Ce qu\'on calcule','Outil'],r:[['Loi','$\\lim F_{X_n}(x)$','fonction de répartition'],['Probabilité','$\\lim P(|X_n-X|>\\varepsilon)$','direct, Markov, Tchebychev'],['$L^1$, $L^2$','$\\lim E|X_n-X|^r$','transfert, variance + biais²'],['p.s.','$\\lim X_n(\\omega)$ à $\\omega$ fixé','analyse']]}},
    {def:['La limite est unique',R`Si $X_n$ converge vers $X$ et vers $Y$ en probabilité, dans $L^r$ ou p.s., alors $X=Y$ presque sûrement. En loi, seule la **loi** de la limite est unique.`]},
    {intu:R`Le dernier contre-exemple, $n\ind_{]0,1/n]}$, est exactement le **pic** du cours d'intégration : la masse s'échappe en hauteur. Le théorème de convergence dominée dit quand p.s. donne quand même $L^1$.`},
    {pg:R`Si on te demande de montrer plusieurs convergences, commence par la **plus forte** : les autres suivent en une ligne.`}
  ],
  q:[[R`On sait que $X_n\xrightarrow{L^2}X$. Que peux-tu affirmer d'autre ?`,R`$L^1$, en probabilité, en loi. Rien sur le p.s.`]],
  td:'TD chapitre 6, ex. 8 à 10' },
{ id:'lgn', g:7, icon:'users', title:'La loi des grands nombres', tags:[],
  phrase:R`La **moyenne** de beaucoup de tirages i.i.d. se rapproche de l'espérance.`,
  b:[
    {def:['Notations',R`$S_n=X_1+\dots+X_n$ et $M_n=\frac{S_n}n$, avec des $X_i$ **i.i.d.**`]},
    {tbl:{txt:1,h:['','Espérance','Variance'],r:[['$S_n$ (somme)','$n\\,E(X_1)$','$n\\,V(X_1)$'],['$M_n$ (moyenne)','$E(X_1)$','$\\dfrac{V(X_1)}n$']]}},
    {w:'lgn'},
    {def:['Loi faible',R`i.i.d. et $E(X_1^2)<\infty$ : $M_n\xrightarrow{P}E(X_1)$.`]},
    {def:['Loi forte',R`i.i.d. : $M_n$ converge **presque sûrement** $\iff E|X_1|<\infty$, et la limite est $E(X_1)$.`]},
    {demo:['La loi faible, en une ligne (à savoir)',[R`Tchebychev : $P(|M_n-E(X_1)|>\varepsilon)\le\frac{V(M_n)}{\varepsilon^2}=\frac{V(X_1)}{n\varepsilon^2}\to0$.`]]},
    {ex:['Dé équilibré',[R`$M_n\to\frac72$. Et la fréquence des 6 ? On pose $X_i=1$ si le $i$-ème lancer donne 6 : $M_n\to\frac16$. Une **fréquence** est une moyenne de Bernoulli.`]]},
    {pg:R`« Après 10 piles, face a plus de chances » est faux : les tirages sont indépendants. La moyenne se corrige par **dilution** dans les tirages suivants, pas par compensation.`},
    {pg:R`$M_n-E(X_1)\to0$, mais $S_n-nE(X_1)$ ne tend pas vers 0 : cet écart grandit même, comme $\sqrt n$.`}
  ],
  q:[[R`Limite p.s. de $\frac1n\sum X_i^2$ pour $X_i$ i.i.d. $\mathcal N(0,1)$ ?`,R`Les $X_i^2$ sont i.i.d. d'espérance $V(X_1)=1$ : la limite est 1.`]],
  td:'TD chapitre 6, ex. 12 à 14' },
{ id:'tcl', g:7, icon:'bars', title:'Le théorème central limite', tags:[],
  phrase:R`La somme de beaucoup de variables i.i.d. suit **à peu près une loi normale**, quelle que soit la loi de départ.`,
  b:[
    {w:'tcl'},
    {def:['Théorème (TCL)',R`$X_i$ i.i.d., $E(X_1^2)<\infty$, $V(X_1)>0$ : $$\frac{S_n-nE(X_1)}{\sqrt{nV(X_1)}}\xrightarrow{\mathcal L}\mathcal N(0,1)$$`]},
    {def:['En pratique ($n\\ge30$)',R`$$S_n\approx\mathcal N\big(nE(X_1),\ nV(X_1)\big)\qquad M_n\approx\mathcal N\Big(E(X_1),\ \frac{V(X_1)}n\Big)$$`]},
    {steps:[['Écrire la somme',R`« Soit $X_i$ le temps du client $i$. $S=X_1+\dots+X_{50}$. »`],['Hypothèses','i.i.d., variance finie et non nulle, n grand.'],['Espérance et variance de la somme',R`$nE(X_1)$ et $nV(X_1)$.`],['Centrer, réduire',R`Diviser par l'**écart-type** $\sqrt{nV(X_1)}$.`],['Lire Φ','Et conclure avec une phrase.']]},
    {ex:['La banque : 50 clients, moyenne 2 min, variance 1',[R`$E(S)=100$, $V(S)=50$, $\sigma=\sqrt{50}\approx7{,}07$.`,R`$P(90<S\le110)\approx\Phi(1{,}414)-\Phi(-1{,}414)=2\Phi(1{,}414)-1\approx0{,}843$.`]]},
    {h:'La question inverse : « combien de fois faut-il… ? »'},
    {ex:['Le dé : $P(|X-E(X)|\\le0{,}1E(X))\\ge0{,}99$, $X$ = nombre de 6 en $n$ lancers',[R`$E(X)=\frac n6$, $V(X)=\frac{5n}{36}$. Écart réduit : $\frac{0{,}1\,n/6}{\sqrt{5n}/6}=0{,}1\sqrt{\frac n5}$.`,R`$2\Phi(z)-1\ge0{,}99$, donc $\Phi(z)\ge0{,}995$, $z\ge2{,}576$.`,R`$\sqrt{\frac n5}\ge25{,}76$, d'où $n\ge5\times25{,}76^2\approx3318$.`]]},
    {intu:R`LGN et TCL se complètent : la LGN dit **où** va la moyenne, le TCL dit **à quelle vitesse** et avec quelle forme d'erreur, en $\frac\sigma{\sqrt n}$. Pour diviser l'erreur par 10, il faut 100 fois plus de tirages.`},
    {pg:R`Variance de la **somme** : $nV$. Variance de la **moyenne** : $\frac Vn$. Les confondre est l'erreur classique du partiel.`}
  ],
  q:[[R`100 Bernoulli de paramètre $\frac12$ : loi approchée de $M_{100}$ ?`,R`$\mathcal N\big(\frac12,\frac{1/4}{100}\big)=\mathcal N(0{,}5\,;\,0{,}0025)$, écart-type 0,05.`]],
  td:'TD chapitre 6, ex. 12 à 14' },
{ id:'app', g:7, icon:'calc', title:'Approcher binomiale et Poisson, correction de continuité', tags:[],
  phrase:R`Remplacer une loi **discrète** par une normale, en élargissant chaque entier d'un **demi** de chaque côté.`,
  b:[
    {tbl:{txt:1,h:['Loi','Approchée par','Quand'],r:[['$\\mathcal B(n,\\alpha)$','$\\mathcal N(n\\alpha,\\ n\\alpha(1-\\alpha))$','$n\\ge30$, $n\\alpha\\ge5$ et $n(1-\\alpha)\\ge5$'],['$\\mathcal P(\\lambda)$','$\\mathcal N(\\lambda,\\ \\lambda)$','$\\lambda\\ge15$']]}},
    {intu:R`Pourquoi ça marche : une binomiale est une somme de $n$ Bernoulli, une Poisson $\mathcal P(n\alpha)$ est une somme de $n$ Poisson $\mathcal P(\alpha)$. C'est le TCL.`},
    {w:'corr'},
    {h:'Traduire l\'inégalité : l\'étape où on se trompe'},
    {tbl:{txt:1,h:['Énoncé','Entiers concernés','Avec correction'],r:[['exactement 25','25','$24{,}5<X\\le25{,}5$'],['au plus 150 (inclus)','…, 149, 150','$X\\le150{,}5$'],['moins de 25 (strict)','…, 23, 24','$X\\le24{,}5$'],['au moins 28','28, 29, …','$X>27{,}5$'],['plus de 100 (strict)','101, 102, …','$X>100{,}5$'],['entre 20 et 25 inclus','20 à 25','$19{,}5<X\\le25{,}5$']]}},
    {steps:[['Lister les entiers','Écrire la liste avant toute formule.'],['Élargir de ½','Vers l\'extérieur, pour garder les barres entières.'],['Centrer, réduire, lire Φ','']].map(s=>[s[0],s[1]||R`Avec $\sigma=\sqrt{n\alpha(1-\alpha)}$ ou $\sqrt\lambda$.`])},
    {ex:['Au moins 205 faces en 400 lancers',[R`$E=200$, $\sigma=10$. $P(X>204{,}5)\approx1-\Phi(0{,}45)\approx0{,}326$. Valeur exacte : 0,326. Sans correction, on trouverait 0,309.`]]},
    {ex:['$X\\sim\\mathcal B(50\\,;\\,0{,}4)$, $P(X=20)$',[R`$E=20$, $\sigma=\sqrt{12}\approx3{,}464$. $2\Phi\big(\frac{0{,}5}{3{,}464}\big)-1\approx0{,}115$. Exact : 0,1146.`]]},
    {ex:['$X\\sim\\mathcal P(25)$, $P(X=20)$',[R`$\Phi(-0{,}9)-\Phi(-1{,}1)=0{,}1841-0{,}1357\approx0{,}048$. Exact : 0,052.`]]},
    {pg:R`La correction ne concerne que les variables à valeurs **entières**. Pour des durées ou des poids (la banque), aucune correction.`}
  ],
  q:[[R`$\mathcal P(100)$ : probabilité d'au moins 120 inscrits ?`,R`$1-\Phi\big(\frac{119{,}5-100}{10}\big)=1-\Phi(1{,}95)\approx0{,}026$. (Exact : 0,028.)`]],
  td:'TD chapitre 6, ex. 15 à 18' }
];
var CA={id:'varc',label:'Variables continues',short:'VARC',home:'cours-varc',EX:LA,GROUPS:[{n:1,short:'Partie 1',title:'Variable aléatoire et loi',hero:'#0f766e'},{n:2,short:'Partie 2',title:'Densité',hero:'#1d4ed8'},{n:3,short:'Partie 3',title:'Espérance et variance',hero:'#7c3aed'},{n:4,short:'Partie 4',title:'Lois usuelles',hero:'#c2410c'}],kicker:'Chapitre 5',title:'Le cours sur les variables continues',sub:'Fonction de répartition, densité, espérance, uniforme, exponentielle, normale. Les animations montrent où est la probabilité : dans l\'aire.'};
var CB={id:'convergence',label:'Convergence, LGN, TCL',short:'Convergence',home:'cours-convergence',EX:LB,GROUPS:[{n:5,short:'Partie 1',title:'Les inégalités',hero:'#0e7490'},{n:6,short:'Partie 2',title:'Les modes de convergence',hero:'#be123c'},{n:7,short:'Partie 3',title:'Grands nombres et TCL',hero:'#15803d'}],kicker:'Chapitre 6',title:'Le cours sur la convergence',sub:'Loi, probabilité, L¹, L², presque sûre : ce que chaque mot veut dire, comment le montrer, et pourquoi tout finit en cloche.'};
[LA,LB].forEach(L=>L.forEach((e,i)=>{e.num=i+1;}));
window.CHAPTERS=[CA,CB];window.LSKEY='proba-cours-v1';window.BRAND='Probabilités · Cours';
window.FORM=[
 {t:'Répartition et densité',c:'#1d4ed8',r:[R`$F(x)=P(X\le x)=\int_{-\infty}^xf$ ; $f=F'$. $P(a<X\le b)=F(b)-F(a)$ ; $P(X=a)=F(a)-F(a^-)$. Densité : $f\ge0$ et $\int f=1$.`,R`Loi de $g(X)$ : partir de $F_Y(y)=P(g(X)\le y)$, isoler $X$, dériver. Min : $P(\min>t)=\prod P(X_i>t)$. Max : $P(\max\le t)=\prod P(X_i\le t)$.`]},
 {t:'Espérance et variance',c:'#7c3aed',r:[R`$E(g(X))=\int gf$ ; $E(aX+b)=aE(X)+b$ ; $V(X)=E(X^2)-E(X)^2$ ; $V(aX+b)=a^2V(X)$. Indépendantes : $E(XY)=E(X)E(Y)$, $V(X\pm Y)=V(X)+V(Y)$.`]},
 {t:'Lois usuelles',c:'#c2410c',r:[R`$U([a,b])$ : $E=\frac{a+b}2$, $V=\frac{(b-a)^2}{12}$. $\mathcal E(\lambda)$ : $P(X>t)=e^{-\lambda t}$, $E=\frac1\lambda$, $V=\frac1{\lambda^2}$.`,R`$\mathcal N(\mu,\sigma^2)$ : $P(X\le x)=\Phi\big(\frac{x-\mu}\sigma\big)$ ; $\Phi(-z)=1-\Phi(z)$ ; $P(|Z|\le z)=2\Phi(z)-1$. $\Phi(1{,}645)=0{,}95$ ; $\Phi(1{,}96)=0{,}975$ ; $\Phi(2{,}576)=0{,}995$.`]},
 {t:'Inégalités',c:'#0e7490',r:[R`Markov ($X\ge0$) : $P(X>\varepsilon)\le\frac{E(X)}\varepsilon$. Tchebychev : $P(|X-E(X)|>\varepsilon)\le\frac{V(X)}{\varepsilon^2}$.`]},
 {t:'Convergences',c:'#be123c',r:[R`Loi : $F_{X_n}(x)\to F_X(x)$ aux points de continuité. Probabilité : $P(|X_n-X|>\varepsilon)\to0$. $L^r$ : $E|X_n-X|^r\to0$. p.s. : $X_n(\omega)\to X(\omega)$ sauf probabilité nulle.`,R`$L^2\Rightarrow L^1\Rightarrow P\Rightarrow\mathcal L$ et p.s. $\Rightarrow P$. $E(X_n)\to a$ et $V(X_n)\to0$ : $L^2$ vers $a$.`]},
 {t:'LGN et TCL',c:'#15803d',r:[R`$E(S_n)=nE$, $V(S_n)=nV$ ; $E(M_n)=E$, $V(M_n)=\frac Vn$. $M_n\to E(X_1)$. $S_n\approx\mathcal N(nE,nV)$ si $n\ge30$.`,R`$\mathcal B(n,\alpha)\approx\mathcal N(n\alpha,n\alpha(1-\alpha))$ ; $\mathcal P(\lambda)\approx\mathcal N(\lambda,\lambda)$. Correction : $P(i\le X\le j)\approx P(i-\frac12<N\le j+\frac12)$.`]}
];
