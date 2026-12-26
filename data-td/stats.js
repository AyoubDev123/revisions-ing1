/* =========================================================
   DATA EXPLORATION — Partie I : statistique uni- et bivariée
   ========================================================= */
Object.assign(C, {
  u_nat:{k:'Nature des variables', t:R`Les variables sont classées suivant leur nature`, b:[
    R`**Quantitatives** (échelle numérique) : **discrètes** (nombre d'enfants, nombre de pièces défectueuses…) ou **continues** (taille, température…).`,
    R`**Qualitatives** (modalités) : **nominales** (couleurs, catégories socio-professionnelles…), **dichotomiques** (présence/absence d'un caractère), **ordinales** (mentions au bac, catégories de résistance fort/moyen/faible).`,
    R`Passage du quantitatif au qualitatif ordinal (regroupement par intervalle) : **perte d'information**.`]},
  u_pop:{k:'Population, échantillon', t:R`Population et échantillon`, b:[
    R`Population : ensemble des individus. Échantillon : sous-ensemble de la population. Recensement : étude de tous les individus d'une population. Sondage : étude d'une partie de la population.`,
    R`Un jeu de données est un tableau avec en ligne les individus/instances observés (unité statistique) et en colonne les variables/attributs étudiés.`]},
  u_eff:{k:'Effectif, fréquence', t:R`Représentation synthétique`, b:[
    R`Effectif : pour chaque variable, nombre d'individus ayant la même valeur/modalité $x_i$, noté $n_i$. Fréquence : $f_i=\frac{n_i}{n}$ où $n$ est l'effectif total. La fréquence permet de comparer des échantillons de tailles différentes.`,
    R`Une présentation synthétique des données commence par un tableau de contingence. Le tableau de contingence des variables continues nécessite un regroupement des valeurs (cf. histogramme).`]},
  u_graph:{k:'Représentations graphiques', t:R`Variables quantitatives : représentation graphique`, b:[
    R`Variable discrète : **diagramme en bâtons** (un bâton par valeur, hauteur proportionnelle à l'effectif).`,
    R`Variable continue : **histogramme** : regroupement des valeurs par intervalle (classe), nombre de classes $\approx E\left[1+\frac{10\log_{10}(n)}{3}\right]$, base du rectangle proportionnelle à la longueur de l'intervalle, hauteur proportionnelle à l'effectif.`,
    R`Variables qualitatives : nominales → diagramme en secteurs ou en barres ; ordinales → diagramme en bâtons. Seul le mode a un sens (pas de moyenne ni de variance).`]},
  u_pos:{k:'Indicateurs de position', t:R`Mode, moyenne, quartiles`, b:[
    R`Le **mode** est la valeur observée d'effectif maximum. Il sert notamment à détecter si la population est homogène ou constituée de plusieurs sous-populations. Dans le cas continu il faut tenir compte des classes adjacentes.`,
    R`La **moyenne** $\bar x=\frac1n\sum_i n_ix_i$. Cet indicateur est très sensible aux valeurs extrêmes de la série.`,
    R`La **médiane** sépare la population en deux groupes d'effectifs égaux (série rangée par ordre croissant). $Q_1$ sépare la série en $\frac14$ inférieur et $\frac34$ supérieur, $Q_3$ en $\frac34$ inférieur et $\frac14$ supérieur.`]},
  u_tukey:{k:'Boîte de Tukey', t:R`Représentation graphique des quartiles`, b:[
    R`La boîte de Tukey permet d'avoir un aperçu graphique rapide de la distribution. Les « moustaches » sont définies en général par $m=Q_1-1{,}5\times(Q_3-Q_1)$ et $M=Q_3+1{,}5\times(Q_3-Q_1)$.`,
    R`Toute valeur de la série en dehors des moustaches est considérée comme **atypique**.`]},
  u_disp:{k:'Indicateurs de dispersion', t:R`Variance, écart-type, écart-médian`, b:[
    R`La variance mesure l'écart au carré entre les valeurs et leur moyenne : $s^2=\frac1n\sum_in_i(x_i-\bar x)^2$. Écart-type : $s=\sqrt{s^2}$ (même unité que la variable). Ces deux indicateurs sont sensibles aux valeurs extrêmes.`,
    R`Écart-médian : $e_m=\frac1n\sum_in_i|x_i-\text{med}|$. On peut aussi utiliser l'étendue $\max\{x_i\}-\min\{x_i\}$ ou l'écart interquartile $Q_3-Q_1$.`]},
  u_cr:{k:'Série centrée-réduite', t:R`Variables centrées-réduites`, b:[
    R`$\tilde x_i=\dfrac{x_i-\bar x}{s_x}$. La série est dite **centrée** car de moyenne nulle et **réduite** car de variance égale à 1.`]},
  q_reg:{k:'Droite de régression', t:R`Moindres carrés`, b:[
    R`On cherche $f(x)=ax+b$ qui minimise l'erreur quadratique moyenne $EQ(a,b)=\frac1n\sum_{i=1}^n\big(y_i-(ax_i+b)\big)^2$. On résout $\frac{\partial EQ}{\partial a}=0$ et $\frac{\partial EQ}{\partial b}=0$.`,
    R`On obtient $\hat a=\dfrac{c_{xy}}{s_x^2}$ et $\hat b=\bar y-\hat a\bar x$, où $c_{xy}=\frac1n\sum(x_i-\bar x)(y_i-\bar y)$ est la covariance entre $X$ et $Y$.`,
    R`$y=\hat ax+\hat b$ est la droite de régression de $Y$ en $X$. La droite de régression de $X$ en $Y$ n'est pas nécessairement la même.`]},
  q_r:{k:'Coefficient de corrélation', t:R`Covariance et coefficient de Pearson`, b:[
    R`$r_{xy}=\dfrac{c_{xy}}{s_xs_y}\in[-1,1]$, et $\hat a=r_{xy}\dfrac{s_y}{s_x}$. Le coefficient de corrélation correspond à la covariance des séries centrées-réduites.`,
    R`$|r|$ proche de 1 : $X$ et $Y$ très liés par une droite affine. $r<0$ : variations en sens inverse ; $r>0$ : même sens. $|r|\simeq0$ : on ne peut rien dire sur un lien éventuel (**cela ne signifie pas qu'il n'y a pas de lien**).`]},
  q_prev:{k:'Prévisions, résidus', t:R`Prévisions et résidus`, b:[
    R`Prévisions : $\hat y_i=\hat ax_i+\hat b$. On a $\bar{\hat y}=\bar y$ mais $s_{\hat y}^2=s_y^2\,r_{xy}^2$ (variance expliquée plus petite que la variance de $Y$).`,
    R`Résidus : $e_i=y_i-\hat y_i$. Erreur globale : $EQ(\hat a,\hat b)=\frac1n\sum e_i^2=s_y^2(1-r_{xy}^2)$.`,
    R`Validité du modèle (graphiquement) : la moyenne des résidus est nulle, les résidus ne sont pas corrélés, la variance des résidus est constante.`]},
  q_dec:{k:'Décomposition de la variance', t:R`Coefficient de détermination`, b:[
    R`$s_y^2=s_{\hat y}^2+s_e^2$ (variance totale = variance expliquée + variance résiduelle).`,
    R`$R^2=\dfrac{s_{\hat y}^2}{s_y^2}=r_{xy}^2\in[0,1]$ : pourcentage de variance de $y$ expliquée par le modèle.`]},
  q_out:{k:'Observations influentes', t:R`Outliers`, b:[
    R`Résidu sans la $i$-ème observation : $e_{(-i)}=\dfrac{e_i}{1-h_{ii}}$ avec le levier $h_{ii}=\frac1n+\frac{1}{n-1}\frac{(x_i-\bar x)^2}{s_x^2}$, $\frac1n\le h_{ii}\le1$ ; un levier proche de 1 indique une observation influente.`,
    R`Sous l'hypothèse de normalité des résidus, les résidus standardisés $\delta_i=\dfrac{e_i}{\hat\sigma\sqrt{1-h_{ii}}}$ doivent être compris entre $\pm2$. Le PRESS $=\frac1n\sum e_{(-i)}^2$ indique les qualités prédictives du modèle.`]},
  q_tr:{k:'Transformations', t:R`Se ramener à une droite`, b:[
    R`Les droites de régression n'expliquent que les liaisons linéaires (si $Y=aX^2$ on peut avoir $r_{XY}=0$). On essaie par des transformations de se ramener à une droite affine.`,
    R`Exponentielle $y=ae^{bx}$ : $y'=\log y=\log a+bx$. Puissance $y=ax^b$ : $y'=\log y$, $x'=\log x$, $y'=\log a+bx'$. Inverse $y=a+\frac bx$ : $x'=\frac1x$. Logistique $y=\frac1{1+e^{-(ax+b)}}$ : $y'=\log\frac y{1-y}=ax+b$.`]},
  m_dec:{k:'Quanti × quali : décomposition', t:R`Sous-populations, moyenne et variance`, b:[
    R`On partitionne la population en $p$ sous-populations (une par modalité). $n_k$, $\bar y_k$, $s_k^2$ : effectif, moyenne, variance de $Y$ sur la $k$-ème. Moyenne : $\bar y=\frac1n\sum_kn_k\bar y_k$.`,
    R`Variance **intragroupes** : $s^2_{\text{intra}}=\frac1n\sum_kn_ks_k^2$. Variance **intergroupes** : $s^2_{\text{inter}}=\frac1n\sum_kn_k(\bar y_k-\bar y)^2$. Décomposition : $s^2(Y)=s^2_{\text{inter}}+s^2_{\text{intra}}$.`,
    R`**Rapport de corrélation** $\dfrac{s^2_{\text{inter}}}{s^2(Y)}\in[0,1]$ : pourcentage de variabilité de $Y$ expliquée par $X$. Nul : aucun lien ; égal à 1 : $Y$ entièrement expliquée par $X$.`]},
  c_tab:{k:'Tableau de contingence', t:R`Distributions conjointe et marginales`, b:[
    R`$n_{i,j}$ est le nombre d'individus tels que $X=x_i$ et $Y=y_j$. Effectifs marginaux : $n_{i,\cdot}=\sum_jn_{i,j}$, $n_{\cdot,j}=\sum_in_{i,j}$, $n=\sum_i\sum_jn_{i,j}$. Fréquences : $f_{i,j}=\frac{n_{i,j}}{n}$.`,
    R`Des effectifs ne sont pas directement comparables tandis que des fréquences sont toujours comparables.`]},
  c_prof:{k:'Profils ligne et colonne', t:R`Profils`, b:[
    R`Profil ligne : répartition en fréquence de $Y$ dans la sous-population $X=x_i$ : $f_{j/i}=\frac{n_{i,j}}{n_{i,\cdot}}$, comparable avec $f_{\cdot,j}$. Profil colonne : $f_{i/j}=\frac{n_{i,j}}{n_{\cdot,j}}$, comparable avec $f_{i,\cdot}$.`,
    R`La ligne des fréquences marginales de $Y$ est le **profil moyen**. Pour détecter un lien, on compare les profils ligne et colonne avec les profils moyens.`]},
  c_ind:{k:'Indépendance', t:R`Tableau théorique`, b:[
    R`$X$ et $Y$ ne sont pas liés $\iff$ les profils lignes sont égaux $\iff$ les profils colonnes sont égaux $\iff f_{i,j}=f_{i,\cdot}\times f_{\cdot,j}$ pour tous $i,j$.`,
    R`Effectif théorique sous indépendance : $t_{i,j}=n\,f_{i,\cdot}\,f_{\cdot,j}=\dfrac{n_{i,\cdot}\,n_{\cdot,j}}{n}$.`]},
  c_chi:{k:'Distance du khi-deux', t:R`Indépendance et khi-deux`, b:[
    R`$\chi^2=\displaystyle\sum_{i=1}^k\sum_{j=1}^l\frac{(n_{i,j}-t_{i,j})^2}{t_{i,j}}$. Elle est d'autant plus grande que $X$ et $Y$ sont liées, mais dépend aussi du nombre de modalités et du nombre d'individus.`,
    R`On la compare à un seuil, avec $\text{d.d.l.}=(s-1)(k-1)$ : $\chi^2>$ seuil → dépendance ; $\chi^2<$ seuil → indépendance. Seuils pour 1 à 9 ddl : 3,84 ; 5,99 ; 7,82 ; 9,49 ; 11,07 ; 12,59 ; 14,07 ; 15,51 ; 16,92.`,
    R`La comparaison est efficace si les effectifs théoriques sont $\ge5$, sinon on regroupe des modalités.`]}
});

Object.assign(CL, {
  types:{nom:R`Types de variables`, f:['u_nat','u_pop'],
    intu:R`Pose-toi deux questions. **Est-ce que faire une moyenne a un sens ?** Oui → quantitative, non → qualitative. Puis : **les valeurs se comptent-elles une à une** (0, 1, 2…) → discrète, ou **se mesurent-elles** (n'importe quel réel dans un intervalle) → continue.`,
    clair:R`Qualitative : nominale (pas d'ordre : couleur), ordinale (ordre : mention), dichotomique (2 modalités : oui/non). Quantitative : discrète (comptage) ou continue (mesure).`,
    ex:R`« Nombre d'enfants » : quantitative discrète. « Poids » : quantitative continue. « Mention au bac » : qualitative ordinale. Un code postal ou un code climat $1,2,3,4$ : **qualitative**, même écrit avec des chiffres.`,
    piege:R`Un chiffre n'est pas forcément une quantité : si R lit une variable codée $1,2,3$ comme numérique, il calcule des moyennes absurdes. Il faut la passer en factor.`},
  tableau:{nom:R`Tableau d'effectifs, fréquences, graphique adapté`, f:['u_eff','u_graph'],
    intu:R`Avant tout calcul, on **compte** : combien d'individus par valeur. Les fréquences permettent de comparer des groupes de tailles différentes. Le graphique dépend du type : bâtons pour du discret, histogramme pour du continu groupé en classes, secteurs ou barres pour du qualitatif.`,
    clair:R`$f_i=\frac{n_i}{n}$, fréquences cumulées $F_i=f_1+\dots+f_i$. Histogramme à classes d'amplitudes inégales : la **hauteur** est la densité $\frac{n_i}{\text{amplitude}}$ (c'est l'**aire** qui est proportionnelle à l'effectif).`,
    piege:R`Avec des classes d'amplitudes différentes, tracer l'effectif brut en hauteur déforme tout : une grosse classe paraît énorme juste parce qu'elle est large.`},
  position:{nom:R`Moyenne, médiane, mode, quartiles`, f:['u_pos'],
    intu:R`La **moyenne** est le point d'équilibre (elle se fait tirer par les valeurs extrêmes). La **médiane** est la valeur du milieu (elle s'en fiche des extrêmes). Les **quartiles** coupent la série triée en quatre paquets de même taille.`,
    clair:R`Données en tableau : $\bar x=\frac1n\sum n_ix_i$. Médiane : valeur de rang $\frac{n+1}2$ (moyenne des deux valeurs centrales si $n$ pair). $Q_1$ : 25 % des valeurs en dessous ; $Q_3$ : 75 %. Déciles $D_1$, $D_9$ : 10 % et 90 %.`,
    ex:R`Salaires $\{18,20,22,24,140\}$ : moyenne $44{,}8$, médiane $22$. Une seule valeur extrême double la moyenne.`,
    piege:R`R calcule les quartiles avec une interpolation (type 7) : tes quartiles « à la main » peuvent différer un peu de quantile(). Les deux sont acceptés si tu dis comment tu fais.`},
  dispersion:{nom:R`Variance, écart-type, écart interquartile`, f:['u_disp','u_cr'],
    intu:R`Deux classes avec la même moyenne peuvent être très différentes : l'une serrée autour de 10, l'autre avec des 2 et des 18. La dispersion mesure **à quel point les valeurs s'écartent du centre**.`,
    clair:R`$s^2=\frac1n\sum n_i(x_i-\bar x)^2=\frac1n\sum n_ix_i^2-\bar x^2$ (formule de König, la plus rapide à la main). Écart-type $s=\sqrt{s^2}$. Étendue $=\max-\min$. Écart interquartile $=Q_3-Q_1$ (robuste).`,
    ex:R`Effets d'une transformation : $y=x+c$ → moyenne $+c$, écart-type inchangé. $y=ax$ → moyenne $\times a$, écart-type $\times|a|$.`,
    piege:R`var() et sd() de R divisent par $n-1$, le cours par $n$ : multiplie par $\frac{n-1}n$ pour retrouver la version du cours. Sur un petit échantillon, la différence se voit.`},
  tukey:{nom:R`Boîte de Tukey et valeurs atypiques`, f:['u_tukey'],
    intu:R`La boîte montre la moitié centrale des données ($Q_1$ à $Q_3$), le trait est la médiane, et les moustaches s'arrêtent à $1{,}5$ fois la hauteur de la boîte. Tout ce qui dépasse est **suspect** : erreur de saisie ou individu vraiment à part.`,
    clair:R`Moustaches : $m=Q_1-1{,}5(Q_3-Q_1)$ et $M=Q_3+1{,}5(Q_3-Q_1)$ (dans R, elles s'arrêtent à la dernière donnée à l'intérieur). Valeur atypique : $x<m$ ou $x>M$.`,
    piege:R`Atypique ne veut pas dire « à supprimer ». On supprime une **erreur** (ville « Error » à 0 °C). Une vraie valeur extrême (un PDG dans une liste de salaires) se garde et s'explique.`},
  classes:{nom:R`Données groupées en classes`, f:['u_eff','u_pos','u_disp'],
    intu:R`Quand on n'a que des classes, on ne connaît plus les vraies valeurs. On fait comme si **tous les individus d'une classe étaient au centre de la classe** : c'est une approximation.`,
    clair:R`Centre $c_i=\frac{a_i+b_i}2$, puis $\bar x\approx\frac1n\sum n_ic_i$ et $s^2\approx\frac1n\sum n_ic_i^2-\bar x^2$. Médiane : on repère la classe où $F$ dépasse $0{,}5$, puis on interpole linéairement.`,
    piege:R`Une classe ouverte ou démesurée (du type « de 0 à 1793 ») donne un centre absurde. Prends des bornes réalistes (min et max observés).`},
  rbase:{nom:R`Prise en main de R`, f:['u_pop'],
    intu:R`L'examen est **sur machine** : il faut savoir lire un fichier, vérifier qu'il est bien lu, sélectionner, filtrer, typer les variables. Ce sont toujours les mêmes dix commandes.`,
    clair:R`read.table(fichier, header=TRUE, sep=";", dec=",", row.names=1) ; dim() et str() pour vérifier ; df\$var ou df[,"var"] pour une colonne ; df[i,] pour une ligne ; subset(df, condition) pour filtrer ; as.factor() pour une variable qualitative ; summary(), mean(), sd(), median(), quantile(), table(), prop.table().`,
    piege:R`Toujours vérifier le nombre de lignes et de colonnes après lecture : un mauvais sep ou dec fait tout lire comme une seule colonne de texte. Le nom des observations (row.names) n'est pas une variable.`},
  regression:{nom:R`Droite de régression (moindres carrés)`, f:['q_reg','q_prev'],
    intu:R`On cherche la droite qui passe « au plus près » du nuage, au sens où la somme des carrés des écarts **verticaux** est minimale. Elle passe toujours par le point moyen $(\bar x,\bar y)$.`,
    clair:R`$\hat a=\dfrac{c_{xy}}{s_x^2}$, $\hat b=\bar y-\hat a\bar x$. Prévision : $\hat y=\hat ax+\hat b$. Résidu : $e_i=y_i-\hat y_i$. Dans R : lm(Y ~ X, data=tab).`,
    ex:R`Taille/poids : $\hat a=\frac{14{,}64}{34{,}76}=0{,}42$, $\hat b=20{,}3-0{,}42\times113{,}2=-27{,}38$ : $\text{poids}=0{,}42\,\text{taille}-27{,}38$.`,
    piege:R`La droite de $Y$ en $X$ n'est pas la droite de $X$ en $Y$ (on ne minimise pas les mêmes écarts). Et attention aux dénominateurs $n$ ou $n-1$ : tant que covariance et variance utilisent le même, $\hat a$ ne change pas.`},
  correlation:{nom:R`Covariance, corrélation, R²`, f:['q_r','q_dec'],
    intu:R`$r$ mesure **à quel point le nuage est allongé le long d'une droite** : $\pm1$ = alignement parfait, $0$ = pas de tendance linéaire. $R^2=r^2$ est la part de la variance de $Y$ que la droite explique.`,
    clair:R`$r_{xy}=\dfrac{c_{xy}}{s_xs_y}$, $R^2=r_{xy}^2=\dfrac{s^2_{\hat y}}{s^2_y}$, et $s_y^2=s_{\hat y}^2+s_e^2$. Dans R : cor(x,y), summary(modele)\$r.squared.`,
    ex:R`$r=0{,}90$ → $R^2=0{,}81$ : 81 % de la variabilité du poids est expliquée par la taille.`,
    piege:R`$r\approx0$ n'exclut pas un lien **non linéaire** (une parabole symétrique donne $r=0$). Et un $r$ fort peut venir d'un seul point atypique : regarde toujours le nuage.`},
  residus:{nom:R`Validation : résidus et outliers`, f:['q_prev','q_out'],
    intu:R`Si le modèle a capté toute l'information, les résidus ne sont plus que du **bruit** : centrés en 0, sans forme, de dispersion constante. Un résidu standardisé au-delà de $\pm2$ signale un individu qui n'obéit pas au modèle.`,
    clair:R`Tracer rstandard(modele) en fonction de modele\$fitted, avec les lignes $\pm2$. On vérifie : moyenne nulle, pas de structure (courbe, entonnoir), pas de point hors $[-2,2]$. Un outlier : on le retire, on refait le modèle, on compare $R^2$ et coefficients.`,
    piege:R`Avec un point aberrant très loin (fort levier), le modèle est tiré vers lui : son propre résidu peut sembler modéré alors qu'il déforme tout. Toujours comparer avec et sans.`},
  transfo:{nom:R`Linéariser par une transformation`, f:['q_tr'],
    intu:R`Si le nuage est courbé, la droite est le mauvais outil. Mais une courbe de type puissance $y=Ax^b$ **devient une droite en échelle log-log** : $\ln y=\ln A+b\ln x$.`,
    clair:R`On pose $u=\ln x$, $v=\ln y$, on fait la régression de $v$ sur $u$ : pente $b$, ordonnée $\ln A$. Retour : $\hat y=e^{\hat v}=A\,x^b$.`,
    piege:R`Le $R^2$ du modèle transformé porte sur $\ln y$, pas sur $y$. Et une prévision hors de la plage observée (extrapolation) reste fragile.`},
  rapportcor:{nom:R`Rapport de corrélation (quanti × quali)`, f:['m_dec'],
    intu:R`On coupe la population en groupes (une modalité = un groupe). Si les **moyennes des groupes sont très différentes** et que chaque groupe est **serré**, la variable qualitative explique bien la quantitative.`,
    clair:R`$s^2_y=\underbrace{\tfrac1n\sum n_k(\bar y_k-\bar y)^2}_{\text{inter}}+\underbrace{\tfrac1n\sum n_ks_k^2}_{\text{intra}}$ et $\eta^2=\dfrac{s^2_{\text{inter}}}{s^2_y}\in[0,1]$. Graphique : boxplot(Y ~ X).`,
    ex:R`Taille et genre : inter $40{,}6$, total $182{,}1$, $\eta^2=0{,}22$ : 22 % de la variabilité de la taille est expliquée par le genre.`,
    piege:R`Ici les variances sont en $\frac1n$ (pas $n-1$), sinon la décomposition ne tombe pas juste. Et le rapport est sensible aux valeurs extrêmes, comme la variance.`},
  profils:{nom:R`Tableau de contingence et profils`, f:['c_tab','c_prof'],
    intu:R`Un profil ligne, c'est la question « **parmi les gens de cette ligne**, quelle répartition sur les colonnes ? ». Si tous les profils lignes ressemblent au profil moyen, la ligne ne change rien : pas de lien.`,
    clair:R`Profil ligne $f_{j/i}=\frac{n_{ij}}{n_{i\cdot}}$ (chaque ligne somme à 1), à comparer à $f_{\cdot j}$. Profil colonne $f_{i/j}=\frac{n_{ij}}{n_{\cdot j}}$, à comparer à $f_{i\cdot}$. Dans R : prop.table(tab,1) et prop.table(tab,2).`,
    ex:R`28 % des personnes aux yeux verts sont brunes, contre 32 % de bruns dans l'ensemble : écart faible.`,
    piege:R`Ne pas confondre $f_{3|1}$ (« parmi la colonne 1, part de la ligne 3 ») et $f_{31}$ (part de tout l'échantillon dans la case). Lis bien qui est la sous-population.`},
  chi2:{nom:R`Indépendance et distance du khi-deux`, f:['c_ind','c_chi'],
    intu:R`On construit le tableau qu'on **aurait** s'il n'y avait aucun lien ($t_{ij}=\frac{\text{total ligne}\times\text{total colonne}}{n}$), puis on mesure l'écart entre ce tableau et le tableau observé. Grand écart = lien.`,
    clair:R`$\chi^2=\sum\frac{(n_{ij}-t_{ij})^2}{t_{ij}}$, ddl $=(k-1)(l-1)$, comparer au seuil de la table. Les cases qui contribuent le plus montrent **où** se trouve le lien. Dans R : chisq.test(tab, correct=FALSE).`,
    piege:R`Le test n'est fiable que si les effectifs **théoriques** sont $\ge5$ ; sinon on regroupe des modalités (R affiche un avertissement). Et le $\chi^2$ se calcule sur des **effectifs**, jamais sur des pourcentages.`}
});

var GS = [
  {n:1, short:'Ch. 1', title:'Analyse univariée', hero:'#0f766e'},
  {n:2, short:'Ch. 2', title:'Quantitatif × quantitatif', hero:'#1d4ed8'},
  {n:3, short:'Ch. 3', title:'Quantitatif × qualitatif', hero:'#7c3aed'},
  {n:4, short:'Ch. 4', title:'Qualitatif × qualitatif', hero:'#c2410c'}
];
