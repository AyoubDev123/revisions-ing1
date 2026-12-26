/* =========================================================
   DATA EXPLORATION — Partie II : ACP et clustering
   ========================================================= */
Object.assign(C, {
  a_obj:{k:'Objectif de l\'ACP', t:R`Nuage de points en dimension $p$`, b:[
    R`Chaque ligne du tableau est un point dont les coordonnées sont les valeurs des $p$ variables. Si $p>3$, impossible de visualiser le nuage. L'objectif de l'ACP est de trouver une projection du nuage en dimension 2 ou 3 de façon à **perdre le moins possible d'information**.`]},
  a_inertie:{k:'Inertie', t:R`Comment mesurer l'information ?`, b:[
    R`Centre de gravité : $g=(\bar x_1,\dots,\bar x_p)$. L'information contenue dans un nuage correspond à son **inertie** : $I=\frac1n\sum_{i=1}^n\|e_i-g\|^2$.`,
    R`L'inertie est la trace de la matrice de variance-covariance $V$ (somme des variances des variables), et aussi la somme de ses valeurs propres : $I=\text{tr}(V)=\sum_ks_k^2=\lambda_1+\dots+\lambda_p$. $V$ est symétrique définie positive.`]},
  a_norm:{k:'Centrer-réduire', t:R`ACP normée`, b:[
    R`Si les variables n'ont pas le même ordre de grandeur, certaines « disparaissent » du calcul des distances au profit de celles à fortes valeurs. Il est donc important de centrer et réduire : $x_i\leftarrow\frac{x_i-\bar x_i}{s_i}$.`,
    R`Produit scalaire $\langle x_i,x_j\rangle=\frac1n\sum_kx_{ki}x_{kj}$ ; pour des variables centrées $\langle x_i,x_j\rangle=c_{ij}$ et $\cos(x_i,x_j)=r_{ij}$. $|r|=1$ : colinéaires ; $r=0$ : orthogonales (non linéairement corrélées). Variables centrées-réduites : $I=p$.`]},
  a_sol:{k:'Solution de l\'ACP', t:R`Axes principaux et composantes`, b:[
    R`On cherche un sous-espace $F_q$ minimisant $\sum_i\|f_i-e_i\|^2$ ; par Pythagore cela revient à **maximiser l'inertie du nuage projeté** (garder un maximum de dispersion).`,
    R`$F_q=\text{vect}(u_1,\dots,u_q)$ où $u_k$ est le vecteur propre unitaire de $V$ associé à la $k$-ième plus grande valeur propre $\lambda_k$ (axes principaux). L'inertie projetée sur $u_k$ vaut $\lambda_k$.`,
    R`La projection des individus sur l'axe $u_k$ est la **composante principale** $c_k=\tilde Xu_k$ ; $\text{Var}(c_k)=\lambda_k$, et les composantes sont non corrélées entre elles. Nombre de composantes = nombre de variables.`]},
  a_axes:{k:'Nombre d\'axes', t:R`Combien d'axes retient-on ?`, b:[
    R`Garder un maximum d'information contenu dans ces axes (pourcentage cumulé d'inertie, $\frac{\lambda_1+\dots+\lambda_q}{\lambda_1+\dots+\lambda_p}$) ; couper sur le dernier grand saut d'information entre les axes (règle du coude).`]},
  a_var:{k:'Représentation des variables', t:R`Cercle des corrélations`, b:[
    R`Coordonnée d'une variable sur un axe = corrélation entre la variable et la composante. cos2 = qualité de représentation (somme sur tous les axes = 1). contrib = contribution de la variable à la construction de l'axe.`,
    R`Les variables sont bien représentées si elles sont proches du cercle ; celles proches de l'origine sont peu corrélées avec les axes : pas d'interprétation possible.`]},
  a_ind:{k:'Représentation des individus', t:R`Validité des représentations`, b:[
    R`La projection perd le moins d'information possible : vérifier le % d'inertie expliquée et conserver le nombre d'axes nécessaire.`,
    R`Les individus sont bien représentés s'ils ne sont pas trop éloignés de l'axe sur lequel on les projette : vérifier le cosinus entre l'individu et l'axe (proche de 1), valable si l'individu est loin du centre de gravité.`]},
  a_sup:{k:'Éléments supplémentaires', t:R`Ajout de variables ou d'observations`, b:[
    R`Il est possible d'ajouter des individus ou des variables aux représentations ; ils **ne participent pas à la construction des axes**. Variable qualitative : chaque modalité devient un point, centre de gravité des individus présentant cette modalité.`]},
  k_gen:{k:'Clustering', t:R`Généralités`, b:[
    R`Technique non supervisée : distinguer des groupes homogènes. Objectif : regrouper les observations aux caractéristiques similaires (**distance entre observations**) et construire des classes les plus dissemblables possibles (**distance entre classes**). Recherche exhaustive impossible (plus de $10^{23}$ partitions de 30 objets).`]},
  k_dist:{k:'Métriques', t:R`Distances entre observations et entre classes`, b:[
    R`Euclidienne $d_2=\big(\sum(x_i-y_i)^2\big)^{1/2}$ ; Manhattan $d_1=\sum|x_i-y_i|$ (atténue l'impact des individus hors norme) ; infinie $\max|x_i-y_i|$ ; Mahalanobis $\big((x-y)^\top\Sigma^{-1}(x-y)\big)^{1/2}$ (introduit la corrélation entre variables).`,
    R`Entre classes : **Ward** $\frac{n_1n_2}{n_1+n_2}d^2(g_1,g_2)$ (la plus utilisée, classes sphériques de même effectif) ; **minimum** (formes allongées, sensible à l'effet de chaîne) ; **moyenne** (moins sensible au bruit) ; **maximum** (très sensible aux atypiques).`]},
  k_iner:{k:'Inertie inter / intra', t:R`Qualité d'une partition`, b:[
    R`$I_{\text{tot}}=\frac1n\sum_id^2(x_i,g)=I_{\text{intra}}+I_{\text{inter}}$ avec $I_{\text{inter}}=\frac1n\sum_kn_kd^2(g_k,g)$ et $I_{\text{intra}}=\frac1n\sum_k\sum_{x_i\in C_k}d^2(x_i,g_k)$.`,
    R`$R^2=\frac{I_{\text{inter}}}{I_{\text{tot}}}$ : pourcentage d'inertie expliquée par les classes. Objectif : $R^2$ proche de 1 avec un minimum de classes ($R^2=1$ si autant de classes que d'individus). Sert à comparer deux partitions de même nombre de classes et à choisir le nombre de classes (dernier saut important).`]},
  k_km:{k:'k-means', t:R`Algorithme des k-means`, b:[
    R`1) Choisir $C$ individus au hasard comme centres initiaux. 2) Affecter chaque individu à la classe du centre le plus proche. 3) Remplacer les centres par les barycentres des classes. 4) Itérer à partir de 2) jusqu'à convergence.`,
    R`Dépend de l'initialisation (répéter l'algorithme) ; $C$ fixé à l'avance (tester plusieurs valeurs) ; un individu atypique forme en général une classe à lui seul ; complexité linéaire (grands volumes).`]},
  k_cah:{k:'CAH', t:R`Classification ascendante hiérarchique`, b:[
    R`1) Chaque individu forme une classe. 2) Regrouper les deux classes les plus proches. 3) Itérer jusqu'à une seule classe. 4) Choisir la partition sur le dendrogramme, en coupant là où la hauteur des branches est élevée (nombre et constitution des classes).`,
    R`Pas de dépendance à l'initialisation ; nombre de classes non fixé à l'avance ; formes diverses selon la distance ; chaque étape dépend de la précédente (optimum local) ; complexité élevée.`]}
});

Object.assign(CL, {
  acp:{nom:R`Le principe de l'ACP`, f:['a_obj','a_inertie','a_sol'],
    intu:R`Imagine un nuage de points en 3D que tu veux prendre en photo : tu tournes autour pour trouver **l'angle où il paraît le plus étalé**. L'ACP fait ça en dimension $p$ : le 1er axe est la direction où le nuage est le plus dispersé, le 2e la meilleure direction perpendiculaire, etc.`,
    clair:R`Axes = vecteurs propres de la matrice de corrélation (ACP normée) ; $\lambda_k$ = variance de la $k$-ième composante = inertie portée par l'axe. Part d'inertie de l'axe $k$ : $\frac{\lambda_k}{\sum\lambda}$ ; en ACP normée $\sum\lambda=p$.`,
    ex:R`Démographie (4 variables) : $\lambda_1=2{,}66$ (66,6 %), $\lambda_2=1{,}20$ (29,9 %) : le plan 1-2 garde 96,5 % de l'information.`,
    piege:R`Le signe d'un axe est arbitraire : deux logiciels (ou deux versions) peuvent donner des axes inversés. Seules les positions **relatives** comptent.`},
  normee:{nom:R`ACP normée et choix du nombre d'axes`, f:['a_norm','a_axes'],
    intu:R`Sans réduction, une variable en milliers (la population) écrase une variable en unités (un taux) : la distance ne verrait qu'elle. Centrer-réduire met **toutes les variables à égalité** (variance 1).`,
    clair:R`ACP normée : chaque variable compte pour 1, $\sum\lambda=p$. Nombre d'axes : pourcentage cumulé suffisant (souvent 70–80 %), coude de l'éboulis des valeurs propres, ou règle de Kaiser $\lambda>1$ en ACP normée.`,
    piege:R`Sur des variables de même unité et même ordre de grandeur (notes sur 20), ACP normée et non normée donnent presque la même chose ; sinon, toujours normer (scale.unit=TRUE, défaut de PCA()).`},
  cercle:{nom:R`Lire le cercle des corrélations`, f:['a_var'],
    intu:R`Chaque flèche est une variable. Sa **longueur** dit si elle est bien représentée sur ce plan (proche du cercle = oui). L'**angle** entre deux flèches longues donne leur corrélation : même direction = corrélées, opposées = corrélées négativement, à angle droit = pas de lien linéaire.`,
    clair:R`Coordonnée sur l'axe $k$ = $r(X_j,c_k)$. Pour deux variables bien représentées, $r(X_i,X_j)\approx\cos(\text{angle})$. Interpréter un axe = repérer les variables à fortes coordonnées (et fortes contributions), positives d'un côté, négatives de l'autre.`,
    ex:R`Si TNAT est à $-0{,}95$ et EV à $+0{,}97$ sur l'axe 1, l'axe oppose pays à forte natalité et pays à longue espérance de vie.`,
    piege:R`Deux flèches **courtes** proches l'une de l'autre ne prouvent rien : elles peuvent être très différentes sur d'autres axes. On n'interprète que les variables proches du cercle.`},
  individus:{nom:R`Lire le graphe des individus`, f:['a_ind'],
    intu:R`Un individu à droite sur l'axe 1 a de fortes valeurs pour les variables qui pointent à droite, et de faibles valeurs pour celles qui pointent à gauche. Au centre : un individu **moyen** (proche de la moyenne sur les variables des axes).`,
    clair:R`**cos2** : qualité de représentation de l'individu sur un axe (proche de 1 = bien représenté). **contrib** : part de l'individu dans la construction de l'axe ; contribution moyenne $=\frac{100}n$ %. Un individu qui contribue énormément « fabrique » l'axe à lui seul : on peut refaire l'ACP en le mettant en supplémentaire.`,
    piege:R`Deux individus proches sur le plan ne sont semblables que s'ils sont **bien représentés** (cos2 élevés). Et « proche du centre » signifie proche des moyennes, pas des valeurs nulles.`},
  supp:{nom:R`Individus et variables supplémentaires`, f:['a_sup'],
    intu:R`On veut **éclairer** les axes avec une information qui ne doit pas les fabriquer : le rang au décathlon, le continent, la zone euro. On les projette après coup.`,
    clair:R`PCA(X, quanti.sup=…, quali.sup=…, ind.sup=…). Une variable quantitative supplémentaire apparaît en pointillés sur le cercle ; une qualitative donne un point par modalité (barycentre) sur le graphe des individus ; v.test $>2$ en valeur absolue = modalité significativement éloignée du centre.`,
    piege:R`Oublier de déclarer une variable qualitative en quali.sup fait planter PCA() (elle n'est pas numérique). Et une variable comme « Points » mise en active fausserait l'analyse : c'est un résultat, pas une épreuve.`},
  facto:{nom:R`L'ACP avec FactoMineR`, f:['a_sol','a_var','a_ind'],
    intu:R`À l'examen sur machine, c'est toujours la même séquence : lire, choisir les colonnes actives, lancer PCA(), lire eig, var, ind, puis tracer.`,
    clair:R`library(FactoMineR) ; res <- PCA(X, scale.unit=TRUE, ncp=…, quanti.sup=…, quali.sup=…, graph=TRUE) ; res\$eig (valeurs propres et %) ; res\$var\$coord, \$cos2, \$contrib ; res\$ind\$coord, \$cos2, \$contrib ; plot(res, choix="var"), plot(res, choix="ind", habillage=…), barplot(res\$eig[,1]).`,
    piege:R`Par défaut ncp=5 : les cos2 n'affichent que 5 axes (leur somme vaut alors un peu moins de 1). Mettre ncp égal au nombre de variables pour tout voir.`},
  kmeans:{nom:R`k-means`, f:['k_km','k_iner'],
    intu:R`On lâche $k$ centres au hasard ; chaque point rejoint le centre le plus proche ; chaque centre se déplace au milieu de ses points ; on recommence jusqu'à ce que plus rien ne bouge.`,
    clair:R`kmeans(X, centers=k, nstart=20) ; km\$cluster, km\$centers, km\$size ; $R^2$ = km\$betweenss/km\$totss. Tracer $R^2$ en fonction de $k$ et prendre le dernier grand saut (coude).`,
    piege:R`Le résultat dépend des centres de départ (d'où nstart). k-means fabrique des classes **rondes** : il échoue sur des groupes allongés ou corrélés. Et il faut souvent réduire les variables avant (scale).`},
  cah:{nom:R`Classification ascendante hiérarchique`, f:['k_cah','k_dist'],
    intu:R`On part de $n$ classes d'un individu et on fusionne à chaque étape les deux classes les plus proches. Le dendrogramme garde l'historique : la hauteur d'une fusion = la distance entre les classes fusionnées. On coupe là où les branches sont longues.`,
    clair:R`h <- hclust(dist(X), method="ward.D2") (ou "single", "complete", "average") ; plot(h) ; cutree(h, k) ; rect.hclust(h, k). Ward : classes compactes ; lien minimum : suit les formes allongées mais effet de chaîne.`,
    piege:R`Le choix de la distance entre classes change tout : Ward absorbe un individu atypique dans un groupe, le lien minimum l'isole. Et la CAH devient lente sur de gros fichiers.`},
  r2clust:{nom:R`Inertie inter/intra et R² d'une partition`, f:['k_iner'],
    intu:R`C'est exactement la décomposition de la variance du chapitre 3, mais en dimension $p$ : l'inertie totale se coupe en « entre les classes » et « dans les classes ». Une bonne partition a beaucoup d'inter et peu d'intra.`,
    clair:R`$R^2=\frac{I_{\text{inter}}}{I_{\text{tot}}}$, avec $I_{\text{inter}}=\frac1n\sum n_kd^2(g_k,g)$. Le $R^2$ augmente toujours avec le nombre de classes : on compare des partitions **à nombre de classes égal**.`,
    ex:R`Points $1,2,9,12,20$ : $I_{\text{tot}}=48{,}56$ ; partition $\{1,2\},\{9,12,20\}$ : $I_{\text{inter}}=35{,}53$, $R^2=0{,}73$.`,
    piege:R`Ne pas oublier les poids $n_k$ dans l'inertie inter.`}
});

var GM = [
  {n:5, short:'Ch. 5', title:'ACP : lire les graphiques', hero:'#0e7490'},
  {n:6, short:'Ch. 5', title:'ACP avec R (FactoMineR)', hero:'#be123c'},
  {n:7, short:'Ch. 6', title:'Clustering : k-means et CAH', hero:'#15803d'}
];
