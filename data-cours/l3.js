var LS2 = [
/* ================= CHAPITRE 5 ================= */
{ id:'acp-idee', g:5, icon:'compass', title:'L\'ACP : pourquoi, et qu\'est-ce que « l\'information » ?', tags:['Projection','Centre de gravité','Inertie'],
  phrase:R`Avec 10 variables, impossible de dessiner le nuage. L'ACP en fait la **meilleure photo possible en 2D**.`,
  b:[
    R`2 variables : un nuage de points sur une feuille. 3 variables : un nuage en 3D. 4 variables ou plus : plus de dessin possible. L'ACP (analyse en composantes principales) **projette** le nuage sur un plan en déformant le moins possible.`,
    {intu:R`Tu photographies un vélo. De face, tu vois un trait : photo ratée. De profil, tu vois tout : c'est l'angle où il est **le plus étalé**. L'ACP cherche cet angle.`},
    {h:'Le nuage et son centre'},
    {def:['Centre de gravité',R`$$g=(\bar x_1,\dots,\bar x_p)$$ Le point « moyen partout ».`]},
    {h:'L\'information = l\'inertie'},
    {def:['Inertie du nuage',R`$$I=\frac1n\sum_{k=1}^n\|e_k-g\|^2$$ moyenne des distances au carré entre les individus et le centre`]},
    {sym:[['$e_k$','l\'individu $k$ : un point à $p$ coordonnées'],['$\\|\\cdot\\|$','distance euclidienne'],['$I$','grand = nuage étalé = beaucoup de différences entre individus']]},
    {intu:R`Pourquoi « information » ? Si tous les individus sont au même point, il n'y a rien à raconter : inertie nulle. Plus ils diffèrent, plus il y a à dire. C'est la **variance**, en dimension $p$.`},
    {def:['Trois écritures de la même inertie',R`$$I=\text{tr}(V)=\sum_{k=1}^ps_k^2=\lambda_1+\dots+\lambda_p$$ $V$ : matrice de variance-covariance, symétrique ; $\lambda_k$ : ses valeurs propres.`]},
    {demo:['Pourquoi l\'inertie est la somme des variances ?',[R`$\|e_k-g\|^2=\sum_{j=1}^p(x_{kj}-\bar x_j)^2$ (Pythagore en dimension $p$).`,R`On échange les deux sommes : $I=\sum_{j=1}^p\frac1n\sum_{k=1}^n(x_{kj}-\bar x_j)^2=\sum_{j=1}^ps_j^2$. Ce sont les termes diagonaux de $V$, donc sa trace.`]]},
    {note:R`Dans les slides et le cours manuscrit, l'inertie est écrite sans le $\frac1n$. Il le faut pour que $I=\text{tr}(V)$ soit vrai avec la variance en $\frac1n$. Ça ne change ni les axes ni les pourcentages.`}
  ],
  q:[[R`3 variables de variances 4, 9 et 2. Inertie du nuage ?`,R`$4+9+2=15$.`]],
  td:'TD5 : ex. 3 et 4' },

{ id:'acp-norm', g:5, icon:'ruler', title:'Centrer-réduire, et l\'angle qui vaut une corrélation', tags:['ACP normée','cos = r'],
  phrase:R`On met toutes les variables **à égalité** avant de commencer. Ensuite, une corrélation devient un **angle**.`,
  b:[
    {h:'Le problème des échelles'},
    {ex:['Argentine et Arménie',[
      R`Population (milliers) 41 050 et 3 099 ; natalité 16,87 et 15,47 ; espérance de vie 75,87 et 74,44 ; enfants 2,19 et 1,77.`,
      R`Distance² avec les 4 variables : 1 440 278 405. Avec la population **seule** : 1 440 278 401. Les trois autres variables ne pèsent **rien**.`]]},
    {def:['Solution : centrer et réduire',R`$$X_j\leftarrow\frac{X_j-\bar X_j}{s_j}$$ Chaque variable a alors une variance de 1, donc l'inertie totale vaut $I=p$, le **nombre de variables**.`]},
    R`On parle d'**ACP normée**. C'est ce que fait PCA() par défaut (scale.unit=TRUE).`,
    {h:'Une corrélation est un cosinus'},
    {def:['Produit scalaire entre variables centrées',R`$$\langle X_i,X_j\rangle=\frac1n\sum_kx_{ki}x_{kj}=c_{ij}\qquad\|X_i\|^2=s_i^2$$ $$\cos(X_i,X_j)=\frac{c_{ij}}{s_i\,s_j}=r_{ij}$$`]},
    {tbl:{txt:1, h:['Corrélation','Angle entre les flèches','Lecture'], r:[['$r=1$','0°, même direction','Disent la même chose'],['$r>0$','Aigu','Varient ensemble'],['$r=0$','90°','Pas de lien linéaire'],['$r<0$','Obtus','Varient en sens inverse'],['$r=-1$','180°, opposées','Exactement contraires']]}},
    {intu:R`C'est ce qui rend l'ACP lisible à l'œil : sur le cercle des corrélations, tu lis des **angles** et tu en déduis des corrélations.`},
    {note:R`Page 7 du cours manuscrit, deux lapsus : le dénominateur du cosinus est $s_i\,s_j$ (pas $s_i^2\,s_j^2$), et pour $r=0$ c'est l'**angle** qui vaut $\frac\pi2$ ; le cosinus, lui, vaut 0.`},
    {code:R`Z <- scale(X)      # centrer-réduire (écart-type en n-1)
round(cor(X), 2)   # matrice des corrélations`}
  ],
  q:[[R`ACP normée sur 8 variables. Que vaut la somme des valeurs propres ?`,R`**8** : c'est l'inertie totale, égale au nombre de variables.`],
     [R`Toutes les variables sont des notes sur 20. Faut-il réduire ?`,R`Ce n'est pas indispensable, l'unité et l'échelle sont les mêmes. Les deux ACP seront proches.`]],
  td:'TD5 : ex. 4' },

{ id:'acp-axe', g:5, icon:'target', title:'Trouver le bon axe', tags:['Pythagore','Inertie projetée'],
  phrase:R`Le meilleur axe est celui où les **projections sont le plus étalées**. C'est exactement celui dont les points sont le plus **proches**.`,
  b:[
    {h:'Trouve-le toi-même'},
    R`Les 10 enfants du chapitre 2, taille et poids centrés-réduits. Inertie totale : 2.`,
    {w:'axe'},
    {h:'Pourquoi « le plus étalé » = « le moins déformé »'},
    {def:['Pythagore',R`$$\underbrace{\|e_k-g\|^2}_{\text{fixe}}=\underbrace{\|f_k-g\|^2}_{\text{gardé}}+\underbrace{\|e_k-f_k\|^2}_{\text{perdu}}$$ $f_k$ : projection de l'individu $e_k$ sur l'axe`]},
    R`La distance de l'individu au centre ne dépend pas de l'axe. Donc **minimiser** ce qu'on perd revient à **maximiser** ce qu'on garde. L'ACP cherche donc la direction d'inertie projetée maximale.`,
    {h:'Puis on recommence'},
    {steps:[['1re composante','L\'axe qui capture le plus d\'inertie.'],['2e composante','Parmi les axes **perpendiculaires** au premier, celui qui capture le plus de ce qui reste.'],['Et ainsi de suite','Jusqu\'à $p$ axes : autant de composantes que de variables. Aucune information n\'est perdue tant qu\'on les garde toutes.']]},
    {intu:R`Une ACP n'invente rien : c'est un **changement de repère**. On fait tourner les axes pour que les premiers portent presque tout, puis on oublie les derniers.`},
    {note:R`La slide 8 dit « le sous-espace qui **minimise** l'inertie du nuage projeté » : c'est un lapsus, il la **maximise** (la slide 7 le démontre).`}
  ],
  q:[[R`Que vaut la corrélation entre les deux premières composantes ?`,R`**0**, toujours : les axes sont orthogonaux.`],
     [R`Les droites de l'ACP et de la régression sont-elles les mêmes ?`,R`Non. La régression minimise des écarts **verticaux**, l'ACP des distances **perpendiculaires** à l'axe, sans variable expliquée.`]],
  td:'TD5 : ex. 3' },

{ id:'acp-sol', g:5, icon:'sigma', title:'Valeurs propres, composantes et nombre d\'axes', tags:['λ, u, c','Pourcentage d\'inertie','Coude'],
  phrase:R`Les axes sont les **vecteurs propres** de la matrice des corrélations ; chaque **valeur propre** dit combien d'inertie porte son axe.`,
  b:[
    {def:['La solution',R`Axes principaux : $u_1,u_2,\dots$ vecteurs propres unitaires de $V$, rangés par valeurs propres décroissantes $\lambda_1\ge\lambda_2\ge\dots$ $$c_k=\tilde X\,u_k\qquad\text{Var}(c_k)=\lambda_k\qquad\%\text{ de l'axe }k=\frac{\lambda_k}{\lambda_1+\dots+\lambda_p}$$`]},
    {sym:[['$\\tilde X$','tableau des données centrées-réduites'],['$u_k$','**axe** : une direction, un vecteur de poids sur les variables'],['$c_k$','**composante** : une nouvelle variable, la position de chaque individu sur l\'axe'],['$\\lambda_k$','inertie portée par l\'axe $k$']]},
    {h:'Une ACP complète à la main'},
    R`Les 5 étudiants du cours : tailles 158, 169, 174, 155, 163 et poids 57, 70, 75, 52, 58.`,
    {steps:[
      ['Centrer-réduire',R`Moyennes 163,8 et 62,4 ; écarts-types 6,97 et 8,64. Sarah devient $(-0{,}83;\,-0{,}63)$, Paul $(1{,}46;\,1{,}46)$.`],
      ['Matrice des corrélations',R`$r=0{,}978$, donc $V=\begin{pmatrix}1&0{,}978\\0{,}978&1\end{pmatrix}$.`],
      ['Valeurs propres',R`$(1-\lambda)^2=r^2$ donne $\lambda_1=1+r=1{,}978$ et $\lambda_2=1-r=0{,}022$. Somme $=2=p$ ✓.`],
      ['Vecteurs propres',R`$u_1=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$ et $u_2=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}$.`],
      ['Part d\'inertie',R`Axe 1 : $\frac{1{,}978}2=98{,}9\,\%$. Un seul axe suffit.`],
      ['Composante',R`$c_1=\frac{\text{taille}+\text{poids}}{\sqrt2}$ (réduits) : Manon $-1{,}74$, Sarah $-1{,}03$, Serena $-0{,}44$, Olivier $1{,}15$, Paul $2{,}07$. L'axe 1 mesure la **corpulence générale**, de Manon à Paul.`]]},
    {h:'Combien d\'axes garder ?'},
    R`Exemple du cours : 196 pays, 4 variables (natalité TNAT, mortalité TMORT, espérance de vie EV, part des plus de 65 ans T65).`,
    {tbl:{h:['Axe','$\\lambda$','% d\'inertie','% cumulé'], r:[['1','2,663','66,6 %','66,6 %'],['2','1,198','29,9 %','**96,5 %**'],['3','0,127','3,2 %','99,7 %'],['4','0,012','0,3 %','100 %']]}},
    R`**Règle 1** : garder assez d'axes pour un pourcentage cumulé élevé. **Règle 2, le coude** : couper après le dernier grand saut. Ici les deux disent **2 axes**, qui gardent 96,5 % de l'information.`,
    {fig:'scree4'},
    {pg:R`Le **signe** d'un axe est arbitraire : R peut te donner une carte en miroir de celle du voisin. Seules les positions relatives comptent.`},
    {code:R`library(FactoMineR)
res <- PCA(X, graph=FALSE)
res$eig                                  # valeurs propres, %, % cumulé
barplot(res$eig[,1], names.arg=1:nrow(res$eig))   # éboulis`}
  ],
  q:[[R`ACP normée, 5 variables, $\lambda=3;\,1{,}25;\,0{,}5;\,0{,}2;\,0{,}05$. Part du plan 1-2 ?`,R`$\frac{3+1{,}25}5=85\,\%$.`],
     [R`Deux variables normées avec $r=0$. Que donne l'ACP ?`,R`$\lambda_1=\lambda_2=1$ : 50 % par axe, aucune direction n'est meilleure. L'ACP n'apporte rien quand les variables ne sont pas corrélées.`]],
  td:'TD5 : ex. 4 et 5' },

{ id:'acp-var', g:5, icon:'circle', title:'Lire le cercle des corrélations', tags:['Coordonnées','cos²','Contribution'],
  phrase:R`Chaque flèche est une variable. **Longueur** : est-elle bien représentée ? **Angle** : avec qui est-elle corrélée ? **Direction** : quel axe construit-elle ?`,
  b:[
    {fig:'circ4', cap:'196 pays : cercle des corrélations sur le plan 1-2'},
    {def:['Où se place une flèche',R`Coordonnée de la variable $X_j$ sur l'axe $k$ $=r(X_j,\,c_k)$, sa **corrélation avec la composante**.`]},
    {steps:[
      ['Regarde les longueurs','Près du cercle : bien représentée, on interprète. Près du centre : on **n\'en dit rien**.'],
      ['Regarde les angles',R`TNAT et EV sont opposées : les pays à forte natalité ont une espérance de vie courte. TMORT et T65 sont presque à angle droit : pas de corrélation linéaire.`],
      ['Donne un nom aux axes',R`Axe 1 : EV et T65 à droite, TNAT à gauche. C'est le **niveau de développement**. Axe 2 : TMORT vers le haut. C'est la **mortalité**.`]]},
    {h:'Les trois tableaux de R'},
    {tbl:{h:['Variable','coord axe 1','cos² axe 1','contrib axe 1','coord axe 2','cos² axe 2','contrib axe 2'], r:[['TNAT','−0,948','0,898','33,7 %','−0,141','0,020','1,7 %'],['TMORT','−0,467','0,218','8,2 %','0,881','0,777','64,9 %'],['EV','0,969','0,939','35,3 %','−0,197','0,039','3,2 %'],['T65','0,779','0,607','22,8 %','0,602','0,363','30,3 %']]}},
    {def:['cos² : la qualité',R`$$\cos^2_{jk}=r(X_j,c_k)^2$$ Part de la variable visible sur l'axe. Sur **tous** les axes, la somme vaut 1.`]},
    {def:['Contribution : la construction',R`$$\text{contrib}_{jk}=\frac{\cos^2_{jk}}{\lambda_k}\times100$$ Part de l'axe fabriquée par la variable. Pour un axe, la somme sur les variables vaut **100 %**.`]},
    {ex:['À la main pour TNAT',[R`cos² $=(-0{,}948)^2=0{,}898$ : 89,8 % de TNAT se voit sur l'axe 1.`,R`Contribution $=\frac{0{,}898}{2{,}663}=33{,}7\,\%$. La moyenne étant $\frac{100}4=25\,\%$, TNAT compte parmi les bâtisseuses de l'axe 1.`]]},
    {intu:R`**cos²** : « est-ce que je vois bien cette variable ? » **Contribution** : « est-ce elle qui a décidé de la direction de l'axe ? »`},
    {pg:R`Deux flèches **courtes** et superposées ne prouvent rien : elles peuvent partir dans des directions opposées sur les axes 3 et 4.`}
  ],
  q:[[R`Une variable a pour coordonnées 0,6 et 0,7 sur le plan 1-2. Est-elle bien représentée ?`,R`cos² sur le plan $=0{,}36+0{,}49=0{,}85$ : oui, 85 % de la variable est visible.`],
     [R`Deux flèches près du cercle, à 90°. Conclusion ?`,R`Elles sont **non corrélées** linéairement.`]],
  td:'TD5 : ex. 1 et 2' },

{ id:'acp-ind', g:5, icon:'users', title:'Lire les individus et ajouter des éléments supplémentaires', tags:['Graphe des individus','Supplémentaires'],
  phrase:R`On superpose mentalement les deux graphes : un individu placé **dans la direction d'une flèche** a une forte valeur pour cette variable.`,
  b:[
    {fig:'ind4', cap:'Chaque point est un pays, coloré par continent'},
    {ex:['Trois pays à lire',[
      R`**Niger**, tout à gauche : direction de TNAT, opposé à EV. Natalité 52 ‰, espérance de vie 53 ans.`,
      R`**Japon**, en haut à droite : EV et T65. Espérance de vie 83 ans, 23 % de plus de 65 ans.`,
      R`**Ukraine**, tout en haut : direction de TMORT. Mortalité 16 ‰. Le **Qatar** est à l'opposé : 2 ‰.`]]},
    {def:['Peut-on faire confiance à un point ?',R`**cos²** proche de 1 : le point est près de l'axe, bien représenté. **Contribution** moyenne : $\frac{100}n\,\%$. Très au-dessus, l'individu fabrique l'axe à lui seul.`]},
    R`Le Maroc est à 0,23 sur l'axe 1 avec un cos² de 0,06 : sur **cet axe**, on ne dit rien de lui. En revanche son cos² est de 0,92 sur l'axe 2 : là, on peut l'interpréter (mortalité faible, population jeune).`,
    {pg:R`Proche du centre = **moyen partout**, pas « valeurs nulles ». Et deux points voisins ne se ressemblent que s'ils sont tous les deux bien représentés.`},
    {h:'Éléments supplémentaires'},
    R`On peut ajouter après coup des variables ou des individus. Ils sont projetés sur le graphe mais **ne participent pas à la construction des axes**.`,
    {tbl:{txt:1, h:['On ajoute','Où ça apparaît','Pourquoi'], r:[['Variable **quantitative**','Flèche (pointillés) sur le cercle','Éclairer un axe sans l\'influencer'],['Variable **qualitative**','Un point par modalité, au **centre de gravité** de ses individus','Comparer des groupes'],['**Individu**','Un point sur le graphe des individus','Écarter un atypique qui faussait les axes']]}},
    {duo:[['circ4s','NBENF et TCR ajoutées en supplémentaires'],['bary4','Les continents ajoutés : Afrique à gauche, Europe à droite']]},
    {h:'Rédiger une ACP : le plan qui marche'},
    {steps:[['Inertie','« Le plan 1-2 porte 96,5 % de l\'inertie, on garde 2 axes. »'],['Variables','Lesquelles sont bien représentées, corrélations entre elles, sens de chaque axe.'],['Individus','Extrêmes, groupes, atypiques, avec leurs cos² et contributions.'],['Supplémentaires','Ce que les groupes ou variables ajoutés confirment.'],['Conclusion','Deux phrases en français, sans le mot « composante ».']]}
  ],
  q:[[R`Un individu contribue à 40 % de l'axe 1 sur 50 individus. Que fais-tu ?`,R`La moyenne est 2 % : il fabrique l'axe. On refait l'ACP en le mettant en **individu supplémentaire** (ind.sup) et on compare.`],
     [R`Au décathlon, pourquoi mettre « Points » en supplémentaire ?`,R`C'est un **résultat** calculé à partir des épreuves. En actif, il compterait deux fois la même information.`]],
  td:'TD5 : ex. 5 à 8' },

{ id:'acp-r', g:5, icon:'terminal', title:'L\'ACP avec R, et ses alternatives', tags:['FactoMineR','t-SNE'],
  phrase:R`À l'examen, c'est toujours la même séquence de commandes. Apprends-la une fois, elle sert à toutes les ACP.`,
  b:[
    {code:R`library(FactoMineR)
E <- read.table("EspVieACPData.txt", header=TRUE, sep="\t",
                row.names=1, stringsAsFactors=TRUE)
dim(E); str(E)                       # 196 pays, 7 colonnes : lecture OK

# TNAT, TMORT, EV, T65 actives ; NBENF, TCR et le continent en supplémentaires
res <- PCA(E, quanti.sup=5:6, quali.sup=7, graph=FALSE)

res$eig                              # 1. inertie
barplot(res$eig[,1])
plot(res, choix="var")               # 2. cercle
res$var$coord; res$var$cos2; res$var$contrib
plot(res, choix="ind", habillage=7)  # 3. individus, colorés par continent
res$ind$cos2["Japon",]
sort(res$ind$contrib[,1], decreasing=TRUE)[1:5]
plot(res, choix="ind", axes=c(1,3))  # autre plan`},
    {tbl:{txt:1, h:['Argument de PCA()','Rôle'], r:[['scale.unit','TRUE par défaut : ACP normée'],['ncp','Nombre d\'axes conservés dans les résultats (5 par défaut)'],['quanti.sup, quali.sup','**Numéros** des colonnes supplémentaires'],['ind.sup','**Numéros** des lignes supplémentaires']]}},
    {pg:R`Une colonne de texte non déclarée en quali.sup fait planter PCA() : l'ACP n'accepte que des variables **quantitatives** actives.`},
    {h:'À quoi d\'autre sert l\'ACP ?'},
    R`À **réduire la dimension** avant un modèle de machine learning : on remplace 100 variables corrélées par 10 composantes non corrélées. Le but n'est alors plus d'interpréter un graphique.`,
    {h:'Et si la structure n\'est pas linéaire ?'},
    R`**t-SNE** : méthode **non linéaire** qui place les points en 2D de façon que des voisins restent voisins. Très bon pour **voir** des groupes, mais les axes n'ont pas de sens. Le cours cite aussi l'ACP à noyaux et l'analyse en composantes indépendantes.`
  ],
  q:[[R`Tu veux le plan des axes 2 et 3 des individus. Commande ?`,R`plot(res, choix="ind", axes=c(2,3))`]],
  td:'TD5 : ex. 5 à 8' },

/* ================= CHAPITRE 6 ================= */
{ id:'clu', g:6, icon:'atom', title:'Le clustering et les distances', tags:['Non supervisé','Distances','Ward'],
  phrase:R`Former des groupes d'individus qui se ressemblent, **sans connaître les groupes à l'avance**.`,
  b:[
    R`Méthode **non supervisée** : personne ne donne la bonne réponse. On veut des classes **homogènes** (individus proches dedans) et **bien séparées** (classes éloignées entre elles).`,
    R`Pourquoi pas essayer toutes les partitions ? Pour 30 objets, il y en a plus de $10^{23}$. Il faut des algorithmes : **k-means** et **CAH**.`,
    {h:'Distance entre deux individus'},
    {tbl:{txt:1, h:['Distance','Formule','Particularité'], r:[['Euclidienne','$d_2=\\sqrt{\\sum(x_i-y_i)^2}$','La distance « à vol d\'oiseau », celle par défaut'],['Manhattan','$d_1=\\sum|x_i-y_i|$','Atténue les individus hors norme : pas de carré'],['Infinie','$d_\\infty=\\max|x_i-y_i|$','Ne regarde que le plus grand écart'],['Mahalanobis','$\\sqrt{(x-y)^\\top\\Sigma^{-1}(x-y)}$','Tient compte des corrélations entre variables']]}},
    {ex:['Entre (0 ; 0) et (3 ; 4)',[R`Euclidienne : $\sqrt{9+16}=5$. Manhattan : $3+4=7$. Infinie : $4$.`]]},
    {h:'Distance entre deux classes'},
    {fig:'liens', cap:'Quatre façons de mesurer l\'écart entre deux paquets de points (la 4e, la moyenne, prend toutes les paires)'},
    {tbl:{txt:1, h:['Critère','Définition','Effet'], r:[['**Ward** (la plus utilisée)','$\\frac{n_1n_2}{n_1+n_2}\\,d^2(g_1,g_2)$','Fusionne en perdant le moins d\'inertie inter ; classes rondes, de même taille'],['**Minimum**','Les deux points les plus proches','Suit les formes allongées ; **effet de chaîne**'],['**Maximum**','Les deux points les plus éloignés','Très sensible aux atypiques'],['**Moyenne**','Moyenne de toutes les paires','Moins sensible au bruit ; classes de même variance']]}},
    {intu:R`Effet de chaîne : deux groupes éloignés reliés par une file de points finissent dans la même classe, car chaque point est proche du suivant.`},
    {note:R`La slide 4 écrit la distance de Ward avec $d(g_1,g_2)$ ; il faut le **carré** de la distance pour qu'elle mesure bien une perte d'inertie.`},
    {pg:R`Comme pour l'ACP, si les variables n'ont pas la même échelle, il faut **réduire** avant : scale(X).`}
  ],
  q:[[R`Distance de Manhattan entre (1 ; 5) et (4 ; 1) ?`,R`$|1-4|+|5-1|=3+4=7$.`],
     [R`Deux croissants allongés et emboîtés : Ward ou minimum ?`,R`**Minimum** : il suit les formes allongées. Ward ferait des paquets ronds.`]],
  td:'TP6 : ex. 2' },

{ id:'clu-r2', g:6, icon:'pie', title:'Juger une partition : inertie et R²', tags:['Inter / intra','Coude'],
  phrase:R`Une bonne partition a beaucoup d'inertie **entre** les classes et peu **dans** les classes.`,
  b:[
    {def:['Décomposition de l\'inertie',R`$$\underbrace{\frac1n\sum_id^2(x_i,g)}_{I_{\text{tot}}}=\underbrace{\frac1n\sum_kn_k\,d^2(g_k,g)}_{I_{\text{inter}}}+\underbrace{\frac1n\sum_k\sum_{x_i\in C_k}d^2(x_i,g_k)}_{I_{\text{intra}}}$$`]},
    {sym:[['$g$','centre de gravité de tout le nuage'],['$g_k$','centre de la classe $C_k$'],['$n_k$','effectif de la classe $C_k$']]},
    {intu:R`« Ça ne vous rappelle rien ? » demande la slide. Si : c'est la décomposition de la variance du chapitre 3, avec des distances à la place des écarts.`},
    {def:['R² d\'une partition',R`$$R^2=\frac{I_{\text{inter}}}{I_{\text{tot}}}$$ Part de l'inertie expliquée par les classes, entre 0 et 1.`]},
    {ex:['Points 1, 2, 9, 12, 20',[
      R`Centre $g=8{,}8$, $I_{\text{tot}}=48{,}56$.`,
      R`Partition $\{1,2\},\{9,12\},\{20\}$ : centres 1,5 ; 10,5 ; 20.`,
      R`$I_{\text{inter}}=\frac{2(1{,}5-8{,}8)^2+2(10{,}5-8{,}8)^2+(20-8{,}8)^2}5=47{,}56$ et $R^2=\frac{47{,}56}{48{,}56}=0{,}98$.`]]},
    {h:'Choisir le nombre de classes'},
    R`Le $R^2$ augmente **toujours** quand on ajoute des classes, jusqu'à 1 quand chacun est seul. Le maximiser n'a donc pas de sens. On trace $R^2$ en fonction de $k$ et on garde le **dernier grand saut** (le coude).`,
    {fig:'r2_sim', cap:'« Distincts » : coude net à 3. « Random » : aucun coude, donc aucun vrai groupe'},
    {pg:R`Deux partitions ne se comparent au $R^2$ que si elles ont le **même nombre de classes**.`}
  ],
  q:[[R`$R^2=0{,}55;\,0{,}86;\,0{,}88;\,0{,}89$ pour $k=2,3,4,5$. Combien de classes ?`,R`**3** : dernier saut important (+0,31), ensuite presque rien.`]],
  td:'TP6 : ex. 1 et 2' },

{ id:'kmeans', g:6, icon:'target', title:'L\'algorithme des k-means', tags:['Centres','Convergence','Initialisation'],
  phrase:R`On place $k$ centres, chaque point rejoint le plus proche, les centres se recentrent, et on **recommence jusqu'à ce que plus rien ne bouge**.`,
  b:[
    {steps:[['Initialiser','Tirer $k$ individus au hasard : ce sont les premiers centres.'],['Affecter','Chaque individu va dans la classe du centre le plus proche.'],['Recentrer','Chaque centre devient le barycentre de sa classe.'],['Répéter','Retour à « Affecter » jusqu\'à ce qu\'aucun point ne change de classe.']]},
    {w:'kmeans'},
    {ex:['À la main : 1, 2, 9, 12, 20 avec centres 1 et 20',[
      R`**Affecter** : 1, 2 et 9 sont plus près de 1 ($|9-1|=8<11$) ; 12 et 20 plus près de 20.`,
      R`**Recentrer** : $\frac{1+2+9}3=4$ et $\frac{12+20}2=16$.`,
      R`**Affecter** : 9 reste avec 4 ($5<7$), 12 reste avec 16 ($4<8$). Rien ne change : fini.`,
      R`$\{1,2,9\}$ et $\{12,20\}$, $R^2=0{,}71$. En partant de 2 et 9, on obtient $\{1,2\}$ et $\{9,12,20\}$, $R^2=0{,}73$ : **le départ change l'arrivée**.`]]},
    {tbl:{txt:1, h:['Avantages','Limites'], r:[['Rapide (complexité linéaire), bon sur de gros fichiers','Il faut fixer $k$ à l\'avance : tester plusieurs valeurs'],['Un atypique finit en général seul dans sa classe : ça le révèle','Dépend du départ : relancer plusieurs fois (nstart)'],['Facile à interpréter : un centre = un profil type','Classes **rondes** seulement']]}},
    {fig:'corr_km', cap:'Deux bandes allongées : k-means les coupe en travers, le lien minimum les retrouve'},
    {code:R`km <- kmeans(X, centers=3, nstart=20)
km$cluster; km$centers; km$size
km$betweenss / km$totss                    # R²
r2 <- sapply(1:8, function(k){ m <- kmeans(X,k,nstart=20); m$betweenss/m$totss })
plot(1:8, r2, type="b")                    # chercher le coude
plot(X, col=km$cluster)`}
  ],
  q:[[R`À quoi sert nstart=20 ?`,R`R lance l'algorithme depuis 20 départs différents et garde la meilleure partition.`],
     [R`Points 0, 1, 10 et centres de départ 0 et 1. Résultat ?`,R`Affecter : $\{0\}$, $\{1,10\}$ ; centres 0 et 5,5. Puis 1 rejoint 0 ($1<4{,}5$) : $\{0,1\}$, $\{10\}$, centres 0,5 et 10. Stable.`]],
  td:'TP6 : ex. 1, 2 et 3' },

{ id:'cah', g:6, icon:'tree', title:'La CAH et le dendrogramme', tags:['Hiérarchique','Dendrogramme','Couper'],
  phrase:R`On part de $n$ classes d'un individu et on **fusionne à chaque étape les deux plus proches**. Le dendrogramme garde toute l'histoire.`,
  b:[
    R`CAH = classification **ascendante** (on part du bas) **hiérarchique**.`,
    {steps:[['Départ','Chaque individu est sa propre classe : $n$ classes.'],['Fusionner','Regrouper les deux classes les plus proches (selon Ward, minimum…).'],['Répéter','Jusqu\'à une seule classe.'],['Couper','Choisir où couper l\'arbre pour obtenir les classes.']]},
    {ex:['À la main avec la distance minimum : 1, 2, 9, 12, 20',[
      R`Écarts entre voisins : 1 (1-2), 7 (2-9), 3 (9-12), 8 (12-20). On fusionne du plus petit au plus grand.`,
      R`Hauteur **1** : $\{1,2\}$. Hauteur **3** : $\{9,12\}$. Hauteur **7** : $\{1,2,9,12\}$. Hauteur **8** : tout.`]]},
    {h:'Coupe le dendrogramme'},
    {w:'coupe'},
    {intu:R`La **hauteur** d'une fusion est le prix payé pour réunir deux classes. Une longue branche verticale signale une fusion chère, entre groupes vraiment différents : on coupe juste avant.`},
    {tbl:{txt:1, h:['Avantages','Limites'], r:[['Pas besoin de fixer $k$ à l\'avance','Lente sur de gros fichiers'],['Pas de hasard au départ : toujours le même résultat','Une fusion n\'est jamais remise en cause : **optimum local**'],['Formes variées selon la distance choisie','Le choix de la distance change tout']]}},
    {note:R`Les slides parlent d'une complexité « exponentielle ». Réponds comme le cours si on te le demande, mais en réalité elle est polynomiale (entre $n^2$ et $n^3$) : lente sur de gros volumes, pas exponentielle.`},
    {code:R`h <- hclust(dist(X), method="ward.D2")   # ou "single" (minimum), "complete", "average"
plot(h)                                  # dendrogramme
rev(h$height)[1:6]                       # dernières hauteurs : chercher le saut
rect.hclust(h, k=3)                      # encadrer 3 classes
cl <- cutree(h, k=3)                     # numéro de classe de chacun`}
  ],
  q:[[R`Hauteurs des dernières fusions : 474, 273, 41, 39. Combien de classes ?`,R`**3**. Les deux dernières fusions (273 et 474) sont chères : on les refuse. Refuser 2 fusions laisse 3 classes.`]],
  td:'TP6 : ex. 1 et 2' },

{ id:'choix', g:6, icon:'scale', title:'k-means ou CAH ? Et relier tout le cours', tags:['Comparer','Synthèse'],
  phrase:R`Quand c'est possible, on fait **les deux** : si elles tombent d'accord, les groupes sont sans doute réels.`,
  b:[
    {tbl:{txt:1, h:['','k-means','CAH'], r:[['Nombre de classes','Fixé avant','Choisi après, sur l\'arbre'],['Hasard','Oui, au départ','Non'],['Gros fichiers','Oui','Non'],['Formes','Rondes','Dépend de la distance'],['Pour choisir $k$','Coude du $R^2$','Grand saut du dendrogramme']]}},
    {code:R`table(cutree(h, 3), km$cluster)    # croiser les deux partitions
plot(PCA(X, graph=FALSE), choix="ind", col.ind=km$cluster)   # voir les classes sur l'ACP`},
    {ex:['TP6',[R`Fichier « Distincts » : les deux méthodes donnent exactement les mêmes 3 classes. « Random » : 50 % d'accord seulement, elles découpent du bruit.`]]},
    {h:'La même idée revient trois fois'},
    {tbl:{txt:1, h:['Chapitre','Total','= expliqué','+ reste','Rapport'], r:[['2. Régression','$s_y^2$','$s_{\\hat y}^2$','$s_e^2$','$R^2$'],['3. Groupes','$s^2(Y)$','inter','intra','$\\eta^2$'],['5. ACP','$\\sum\\lambda$','$\\lambda_1+\\lambda_2$','autres $\\lambda$','% d\'inertie'],['6. Clustering','$I_{\\text{tot}}$','$I_{\\text{inter}}$','$I_{\\text{intra}}$','$R^2$']]}},
    R`Total = expliqué + reste, et la qualité est la part expliquée. Si tu retiens une chose de ce module, c'est celle-là.`,
    {h:'Quel outil pour quelle question ?'},
    {tbl:{txt:1, h:['Tu as…','Graphique','Indicateur','Commande'], r:[['1 quantitative','Histogramme, boîte','Moyenne, médiane, écart-type','summary, boxplot'],['1 qualitative','Barres, secteurs','Fréquences, mode','table, barplot'],['Quanti × quanti','Nuage de points','$r$, $R^2$','cor, lm'],['Quanti × quali','Boîtes parallèles','$\\eta^2$','boxplot(y ~ g)'],['Quali × quali','Barres empilées','Profils, $\\chi^2$','prop.table, chisq.test'],['Beaucoup de quanti','Cercle, individus','% d\'inertie, cos²','PCA'],['Chercher des groupes','Dendrogramme','$R^2$','kmeans, hclust']]}}
  ],
  q:[[R`On te donne âge, salaire et catégorie. Quels croisements, avec quels indicateurs ?`,R`Âge × salaire : nuage, $r$, régression. Salaire × catégorie et âge × catégorie : boîtes parallèles et $\eta^2$.`]],
  td:'TP6 : ex. 2 et 3' },

{ id:'kitr', g:6, icon:'terminal', title:'Kit R pour l\'examen sur machine', tags:['2 h sur machine','Lecture de fichier','Erreurs fréquentes'],
  phrase:R`L'examen dure 2 h **sur machine**. Les points se perdent surtout à la lecture du fichier et dans les phrases manquantes.`,
  b:[
    {h:'1. Lire le fichier sans se tromper'},
    {code:R`setwd("...")                         # dossier de travail
D <- read.table("fichier.csv", header=TRUE, sep=";", dec=",",
                row.names=1, stringsAsFactors=TRUE)
dim(D); str(D); head(D)              # TOUJOURS vérifier
D$code <- as.factor(D$code)          # variables codées en chiffres
summary(D)`},
    {tbl:{txt:1, h:['Symptôme','Cause','Remède'], r:[['Une seule colonne','Mauvais séparateur','sep=";" , sep="," ou sep="\\t"'],['Nombres lus comme du texte','Virgule décimale','dec=","'],['Noms de colonnes V1, V2…','Entête non lue','header=TRUE'],['La colonne des noms gêne','Elle est lue comme une variable','row.names=1'],['Résultat NA','Valeurs manquantes','mean(x, na.rm=TRUE)']]}},
    {h:'2. Sélectionner'},
    {code:R`D$TEMP              # une colonne
D[3, ]              # la ligne 3
D["Brest", ]        # une ligne par son nom
D[, 1:4]            # colonnes 1 à 4
subset(D, TEMP > 12)
D[row.names(D) != "Error", ]   # tout sauf une ligne`},
    {h:'3. Les commandes par chapitre'},
    {tbl:{txt:1, h:['Chapitre','Commandes'], r:[['1','summary, sd, quantile, table, prop.table, hist, barplot, boxplot'],['2','plot, cor, lm, abline, summary(m)\\$r.squared, rstandard, predict'],['3','boxplot(y ~ g), tapply'],['4','table, addmargins, prop.table(t,1), chisq.test'],['5','PCA, res\\$eig, res\\$var, res\\$ind, plot(res, choix=…)'],['6','scale, dist, hclust, cutree, kmeans']]}},
    {h:'4. Rendre une bonne copie'},
    {steps:[['Une commande','Un bloc court et commenté.'],['Son résultat','Le chiffre ou le graphique utile, pas toute la sortie.'],['Une phrase','« 81 % de la variation du poids est expliquée par la taille. »'],['Une critique','Atypiques, échantillon petit, effectifs < 5, extrapolation…']]},
    {pg:R`Une aide de commande : ?boxplot. Un message d'erreur se lit de la fin : « object 'x' not found » = faute de frappe ou ligne pas encore exécutée.`}
  ],
  q:[[R`str(D) affiche « chr » pour une colonne de prix « 12,5 ». Que faire ?`,R`Relire le fichier avec dec="," pour que la virgule soit comprise comme séparateur décimal.`]],
  td:'TP1 : prise en main de R' }
];
var GL2 = [
  {n:5, short:'Ch. 5', title:'Analyse en composantes principales', hero:'#0e7490'},
  {n:6, short:'Ch. 6', title:'Clustering et synthèse', hero:'#15803d'}
];
var CB = {id:'multi', label:'ACP et clustering', short:'Ch. 5 et 6', home:'cours-multi', EX:LS2, GROUPS:GL2,
  kicker:'Chapitres 5 et 6', title:'Le cours : beaucoup de variables à la fois',
  sub:'Voir un nuage à plusieurs dimensions avec l\'ACP, puis former des groupes avec les k-means et la CAH. La dernière leçon réunit les commandes R utiles pour l\'examen sur machine.'};
[LS1,LS2].forEach(L=>L.forEach((e,i)=>{e.num=i+1;}));
window.CHAPTERS=[CA,CB]; window.LSKEY='dexp-cours-v1'; window.BRAND='Data exploration · Cours';
