var LS1 = [
/* ================= CHAPITRE 1 ================= */
{ id:'voc', g:1, icon:'users', title:'De quoi on parle : population, individus, variables', tags:['Vocabulaire','Démarche'],
  phrase:R`Un jeu de données est un tableau : **une ligne = un individu**, **une colonne = une variable**. Tout le module consiste à résumer ce tableau et à y trouver des liens.`,
  b:[
    {h:'Le vocabulaire de base'},
    {tbl:{txt:1, h:['Mot','Sens','Exemple : notes d\'une promo'], r:[['Population','Tous les individus étudiés','Tous les ING1'],['Individu (unité statistique)','Ce que représente une ligne','Un étudiant'],['Échantillon','Une partie de la population','Ton groupe de TD'],['Variable (attribut)','Une colonne','La note, l\'âge, l\'option'],['Recensement','On observe toute la population','On relève les notes de tous les ING1'],['Sondage','On n\'en observe qu\'une partie','On relève celles de ton groupe']]}},
    {intu:R`Pour trouver l'unité statistique, lis **une** ligne du tableau à voix haute : « cette ligne, c'est… un pays / un salarié / un incident ». C'est elle.`},
    {h:'Explorer ou inférer ?'},
    R`**L'analyse exploratoire** (ce module) décrit ce qu'on a observé : tableaux, graphiques, moyennes, corrélations, groupes. **La statistique inférentielle** (ING2) utilise les probabilités pour passer de l'échantillon à toute la population.`,
    {h:'Trois niveaux d\'analyse'},
    {tbl:{txt:1, h:['Analyse','On regarde','Question type','Chapitre'], r:[['Univariée','1 variable','Comment se répartissent les salaires ?','1'],['Bivariée','2 variables','Le salaire dépend-il de l\'âge ?','2, 3, 4'],['Multivariée','$p$ variables à la fois','Quels pays se ressemblent ?','5, 6']]}},
    {h:'La démarche d\'une étude'},
    R`**1. Définir le problème** : les questions, la population (qui, où, quand), les variables et leur type, la source des données. **2. Faire les calculs** avec le bon outil pour chaque type de variable. **3. Rédiger** : rappel du contexte, résumés chiffrés et graphiques, puis **interprétation en français**.`,
    {pg:R`À l'examen, un chiffre sans phrase ne vaut presque rien. Après chaque sortie R, écris ce qu'elle veut dire pour les individus étudiés.`}
  ],
  q:[[R`Le tableau donne la superficie et la population de 19 pays. Quelle est l'unité statistique ? Combien de variables ?`,R`Un **pays**. Deux variables : superficie et population. Attention au piège : « population » est ici le nom d'une variable, pas la population statistique, qui est l'ensemble des 19 pays.`],
     [R`Interroger 1 000 électeurs avant une élection : recensement ou sondage ?`,R`Un **sondage** : on n'observe qu'une partie des électeurs. Passer de ces 1 000 à toute la population relève de la statistique inférentielle.`]],
  td:'TD1 : ex. 3' },

{ id:'types', g:1, icon:'layers', title:'Le type d\'une variable décide de tout', tags:['Quantitative','Qualitative','Graphique adapté'],
  phrase:R`Avant tout calcul, demande-toi le **type** de la variable : c'est lui qui dit quels calculs et quels graphiques sont permis.`,
  b:[
    {intu:R`Une seule question : **« faire la moyenne, ça a un sens ? »** L'âge moyen, oui : quantitative. La couleur des yeux moyenne, non : qualitative.`},
    {tbl:{txt:1, h:['Famille','Sous-type','Comment la reconnaître','Exemple','Graphique'], r:[
      ['Quantitative','Discrète','On **compte** (0, 1, 2…)','Nombre d\'enfants','Diagramme en bâtons'],
      ['Quantitative','Continue','On **mesure** (toute valeur possible)','Taille, température','Histogramme, boîte de Tukey'],
      ['Qualitative','Nominale','Des étiquettes **sans ordre**','Couleur, métier','Secteurs ou barres'],
      ['Qualitative','Ordinale','Des étiquettes **avec un ordre**','Mention au bac','Bâtons, dans l\'ordre'],
      ['Qualitative','Dichotomique','**Deux** étiquettes','Oui / non','Secteurs ou barres']]}},
    {h:'Passer du quantitatif au qualitatif'},
    R`On peut regrouper une variable quantitative en intervalles : l'âge devient « jeune / adulte / senior ». C'est plus lisible, mais on **perd de l'information** : on ne sait plus si « jeune » veut dire 16 ou 24 ans. L'inverse est impossible.`,
    {pg:R`Un nombre n'est pas toujours une quantité. Un climat codé 1, 2, 3, 4 ou un code postal est **qualitatif**. Si tu ne le dis pas à R avec as.factor(), il calculera la « moyenne des climats ».`},
    {code:R`str(Dataset)                                  # regarder le type de chaque colonne
Dataset$CLIMAT <- as.factor(Dataset$CLIMAT)   # dire à R : c'est qualitatif
levels(Dataset$CLIMAT)                        # les modalités`}
  ],
  q:[[R`Type de : nombre de pièces défectueuses ; poids ; mention au bac ; code postal ?`,R`Quantitative **discrète** ; quantitative **continue** ; qualitative **ordinale** ; qualitative **nominale** (un code postal ne se moyenne pas).`],
     [R`Peut-on calculer la médiane d'une variable nominale ?`,R`Non : il faut pouvoir ranger les valeurs. Pour une nominale, seul le **mode** a un sens.`]],
  td:'TD1 : ex. 1 et 2' },

{ id:'eff', g:1, icon:'bars', title:'Effectifs, fréquences et histogramme', tags:['n_i, f_i','Classes','Densité'],
  phrase:R`On commence toujours par **compter** : combien d'individus pour chaque valeur (effectif), puis en pourcentage (fréquence).`,
  b:[
    {def:['Effectif et fréquence',R`$$f_i=\frac{n_i}{n}$$`]},
    {sym:[['$n_i$','effectif : nombre d\'individus qui ont la valeur $x_i$'],['$n$','effectif total'],['$f_i$','fréquence : la part des individus, entre 0 et 1']]},
    {ex:['Pays de la zone euro',[R`Sur 20 pays, 13 ont l'euro : $f=\frac{13}{20}=0{,}65$, soit 65 %.`]]},
    R`Pourquoi des fréquences ? Pour **comparer des groupes de tailles différentes**. 13 pays sur 20 et 13 pays sur 200, ce n'est pas la même histoire.`,
    {h:'Variable continue : on fait des classes'},
    R`Avec des tailles comme 171,3 ou 168,9, chaque valeur n'apparaît qu'une fois. On regroupe donc en intervalles. Nombre de classes conseillé par le cours :`,
    {def:['Nombre de classes',R`$$k\approx E\!\left[1+\frac{10\log_{10}(n)}{3}\right]$$ ($E$ = partie entière)`]},
    {ex:['Pour n = 100',[R`$\log_{10}(100)=2$, donc $1+\frac{20}{3}=7{,}67$ : on prend **7 classes**.`]]},
    {h:'Histogramme : attention à la largeur des classes'},
    R`Dans un histogramme, c'est l'**aire** du rectangle qui représente l'effectif. Si toutes les classes ont la même largeur, la hauteur peut être l'effectif. Sinon, la hauteur doit être la **densité** : $\frac{n_i}{\text{largeur de la classe}}$.`,
    {fig:'hist_viti', cap:'Exploitations viticoles (TD1) : la classe [13 ; 14[ est la plus dense, même si [11 ; 13[ a plus d\'effectif'},
    {pg:R`Bâtons ≠ histogramme. Bâtons : variable discrète, des traits séparés. Histogramme : variable continue, des rectangles collés.`},
    {code:R`t <- table(x); t        # effectifs
prop.table(t)           # fréquences
cumsum(prop.table(t))   # fréquences cumulées
barplot(t)              # discret ou qualitatif
hist(x)                 # continu`}
  ],
  q:[[R`La classe [0 ; 10[ a 30 individus, la classe [10 ; 12[ en a 20. Laquelle est la plus haute dans l'histogramme ?`,R`La seconde. Densités : $\frac{30}{10}=3$ contre $\frac{20}{2}=10$.`],
     [R`Combien de classes pour $n=1000$ ?`,R`$1+\frac{10\times3}{3}=11$ classes.`]],
  td:'TD1 : ex. 4 et 5' },

{ id:'pos', g:1, icon:'target', title:'Le centre : mode, moyenne, médiane, quartiles', tags:['Position','Valeurs extrêmes'],
  phrase:R`Trois façons de dire « où est le centre » : la plus fréquente (**mode**), le point d'équilibre (**moyenne**), celle du milieu (**médiane**).`,
  b:[
    {def:['Moyenne',R`$$\bar x=\frac1n\sum_i n_i\,x_i$$`]},
    {sym:[['$x_i$','une valeur possible'],['$n_i$','combien de fois elle apparaît'],['$n$','nombre total d\'individus']]},
    {def:['Médiane et quartiles (série triée)',R`**Médiane** : 50 % des valeurs en dessous, 50 % au-dessus. $Q_1$ : 25 % en dessous. $Q_3$ : 75 % en dessous.`]},
    R`**Trouver la médiane à la main** : trie la série. Si $n$ est impair, prends la valeur de rang $\frac{n+1}2$. Si $n$ est pair, fais la moyenne des deux valeurs centrales.`,
    {ex:['Deux élèves, 7 notes',[R`Élève L trié : $7,8,9,\mathbf{9},10,10,11$. Moyenne $\frac{64}{7}=9{,}14$, médiane **9**.`,R`Élève P trié : $2,5,5,\mathbf{6},14,16,16$. Moyenne $\frac{64}{7}=9{,}14$, médiane **6**.`,R`Même moyenne, mais P est au-dessous de 7 plus d'une fois sur deux : ses trois très bonnes notes tirent la moyenne vers le haut.`]]},
    {h:'Moyenne ou médiane ? Essaie toi-même'},
    {w:'extreme'},
    {intu:R`La moyenne est une balançoire : un individu très loin la fait pencher. La médiane ne regarde que l'**ordre**, elle est **robuste**. Si moyenne et médiane sont très différentes, la distribution est asymétrique ou contient des valeurs extrêmes.`},
    {ex:['Salaires du TP1',[R`Moyenne 32 k€, médiane 23 k€. La moitié des salariés gagne au plus 23 k€ ; quelques cadres très payés font monter la moyenne.`]]},
    {h:'À quoi sert le mode ?'},
    R`Le mode est la valeur la plus fréquente. Deux bosses dans un histogramme (deux modes) font penser que la population **mélange deux groupes**, par exemple hommes et femmes pour les pointures. Pour du continu, on parle de classe modale.`,
    {code:R`mean(x); median(x)
quantile(x)                 # min, Q1, médiane, Q3, max
quantile(x, c(0.1, 0.9))    # déciles D1 et D9
summary(x)                  # tout d'un coup`},
    {note:R`R calcule les quartiles par interpolation : pour l'élève P il donne $Q_3=15$ alors que le cours prend 14. Les deux conviennent si tu dis ta méthode.`}
  ],
  q:[[R`On ajoute un milliardaire à une salle de 50 étudiants. Que deviennent la moyenne et la médiane des revenus ?`,R`La moyenne explose, la médiane bouge à peine.`],
     [R`Si on ajoute 10 à toutes les valeurs ? Si on les multiplie par 2 ?`,R`$+10$ : moyenne, médiane, quartiles augmentent de 10. $\times2$ : ils sont tous multipliés par 2.`]],
  td:'TD1 : ex. 5 · TP1 : exercice NO2 et salaires' },

{ id:'tukey', g:1, icon:'box', title:'La boîte de Tukey et les valeurs atypiques', tags:['Quartiles','Moustaches','Atypiques'],
  phrase:R`La boîte de Tukey résume toute une série en un dessin, et signale les valeurs **trop loin** pour être normales.`,
  b:[
    {def:['Moustaches',R`$$m=Q_1-1{,}5\,(Q_3-Q_1)\qquad M=Q_3+1{,}5\,(Q_3-Q_1)$$ Toute valeur hors de $[m;M]$ est **atypique**.`]},
    R`**Comment la lire :** la boîte va de $Q_1$ à $Q_3$, elle contient la moitié centrale des individus. Le trait épais est la médiane. Les moustaches montrent l'étendue « normale ». Les points isolés sont les atypiques.`,
    {ex:['Élèves L et P',[R`L : $Q_1=8$, $Q_3=10$, donc $m=8-1{,}5\times2=5$ et $M=13$. Toutes ses notes sont dedans.`,R`P : $Q_1=5$, $Q_3=14$, donc $m=5-1{,}5\times9=-8{,}5$ et $M=27{,}5$. Aucune note atypique non plus, mais une boîte plus de 4 fois plus haute.`]]},
    {fig:'box_eleves', cap:'Même moyenne (9,14), dispersions très différentes'},
    {h:'Que faire d\'une valeur atypique ?'},
    R`**Erreur de saisie** : on la supprime en le disant. Dans le TP1, la ville « Error » a une température moyenne de 0 °C : on l'enlève avec subset(). **Vraie valeur** : on la garde et on l'explique. Un salaire de directeur est atypique mais réel.`,
    {fig:'box_temp', cap:'TP1 : un seul point aberrant suffit à écraser le graphique'},
    {intu:R`Une boîte dont la médiane est collée à un bord, avec une longue moustache de l'autre côté, montre une distribution **asymétrique**.`},
    {code:R`boxplot(x)
boxplot.stats(x)$out      # les valeurs atypiques
D <- subset(D, TEMP > 0)  # retirer l'erreur`}
  ],
  q:[[R`$Q_1=3$, $Q_3=5$ jours d'absence. Une valeur de 9 est-elle atypique ?`,R`$M=5+1{,}5\times2=8$. Oui, $9>8$.`],
     [R`Quelle part des individus est dans la boîte ?`,R`Environ **50 %**, entre $Q_1$ et $Q_3$.`]],
  td:'TP1 : ville « Error »' },

{ id:'disp', g:1, icon:'ruler', title:'La dispersion : variance, écart-type, centrer-réduire', tags:['Variance','Écart-type','Série centrée-réduite'],
  phrase:R`Le centre ne suffit pas : il faut aussi dire si les valeurs sont **serrées ou étalées** autour de lui.`,
  b:[
    {def:['Variance et écart-type',R`$$s^2=\frac1n\sum_i n_i\,(x_i-\bar x)^2\qquad s=\sqrt{s^2}$$`]},
    R`On lit de l'intérieur vers l'extérieur : l'écart à la moyenne, **au carré** (sinon les plus et les moins s'annulent), puis la moyenne de ces carrés. L'écart-type prend la racine pour revenir à l'**unité de départ**.`,
    {def:['Calcul rapide à la main (König)',R`$$s^2=\frac1n\sum_i n_i\,x_i^2-\bar x^2$$ « moyenne des carrés moins carré de la moyenne »`]},
    {ex:['Élève L : 7, 8, 9, 9, 10, 10, 11',[R`$\bar x=\frac{64}7=9{,}143$. Somme des carrés : $49+64+81+81+100+100+121=596$.`,R`$s^2=\frac{596}7-9{,}143^2=85{,}14-83{,}59=1{,}55$, donc $s=1{,}25$ point.`,R`Pour l'élève P : $s^2=30{,}41$, $s=5{,}51$. Quatre fois plus irrégulier.`]]},
    {h:'Les autres mesures de dispersion'},
    {tbl:{txt:1, h:['Indicateur','Formule','Sensible aux extrêmes ?'], r:[['Écart-type','$s$','Oui, beaucoup'],['Étendue','$\\max-\\min$','Oui, totalement'],['Écart interquartile','$Q_3-Q_1$','Non, robuste'],['Écart médian','$e_m=\\frac1n\\sum n_i\\,|x_i-\\text{med}|$','Peu']]}},
    {pg:R`**R divise par $n-1$, le cours par $n$.** var() et sd() donnent 1,81 et 1,35 pour l'élève L au lieu de 1,55 et 1,25. Pour retrouver la version du cours : mean((x-mean(x))^2).`},
    {note:R`Dans la slide 15, la colonne $Q_3-Q_1$ est fausse : elle affiche 8 et 5 (ce sont les $Q_1$). Les bonnes valeurs sont $10-8=2$ pour L et $14-5=9$ pour P. Les variances de cette slide (1,81 et 35,48) sont en $n-1$.`},
    {h:'Centrer et réduire'},
    R`Comparer un taux de chômage (autour de 10) et un PIB (autour de 35 000) n'a pas de sens directement. On ramène tout à la même échelle.`,
    {def:['Série centrée-réduite',R`$$\tilde x_i=\frac{x_i-\bar x}{s_x}$$ Sa moyenne vaut **0**, sa variance vaut **1**, elle n'a plus d'unité.`]},
    {intu:R`$\tilde x_i$ répond à : « à **combien d'écarts-types** de la moyenne suis-je ? » $+2$ : très au-dessus. $0$ : pile dans la moyenne.`},
    {ex:['Espagne',[R`Chômage : moyenne 10,6, écart-type 5,77. L'Espagne est à 25,1 : $\frac{25{,}1-10{,}6}{5{,}77}=2{,}51$. Son chômage est 2,5 écarts-types au-dessus de la moyenne.`]]},
    {demo:['Pourquoi moyenne 0 et variance 1 ?',[R`Moyenne : $\frac1n\sum\frac{x_k-\bar x}{s_x}=\frac1{s_x}\Big(\frac1n\sum x_k-\bar x\Big)=\frac1{s_x}(\bar x-\bar x)=0$.`,R`Variance : comme la moyenne est nulle, $s^2_{\tilde x}=\frac1n\sum\tilde x_k^2=\frac1{s_x^2}\cdot\frac1n\sum(x_k-\bar x)^2=\frac{s_x^2}{s_x^2}=1$.`]]}
  ],
  q:[[R`On ajoute 10 à toutes les valeurs. Que devient l'écart-type ? Et si on les multiplie par $-2$ ?`,R`$+10$ : rien ne change, tout le monde se décale. $\times(-2)$ : écart-type $\times2$ (valeur absolue), variance $\times4$.`],
     [R`Un étudiant a une note centrée-réduite de $-1{,}5$. Interprète.`,R`Il est 1,5 écart-type **en dessous** de la moyenne de sa promo.`]],
  td:'TD1 : ex. 4 et 5 · TP1' },

/* ================= CHAPITRE 2 ================= */
{ id:'nuage', g:2, icon:'scatter', title:'Nuage de points, covariance et corrélation', tags:['r de Pearson','Nuage'],
  phrase:R`Deux variables numériques : on **dessine le nuage**, puis on mesure avec $r$ à quel point il ressemble à une droite.`,
  b:[
    R`Exemple qui servira pour tout le chapitre : taille $x$ (cm) et poids $y$ (kg) de 10 enfants de 6 ans.`,
    {tbl:{h:['Enfant',1,2,3,4,5,6,7,8,9,10], r:[['Taille',121,123,108,118,111,109,114,103,110,115],['Poids',25,22,19,24,19,18,20,15,20,21]]}},
    {h:'Étape 1 : la covariance'},
    {def:['Covariance',R`$$c_{xy}=\frac1n\sum_{i=1}^n(x_i-\bar x)(y_i-\bar y)=\frac1n\sum x_iy_i-\bar x\,\bar y$$`]},
    {intu:R`Pour chaque enfant, on multiplie « écart à la taille moyenne » par « écart au poids moyen ». Grand **et** lourd : produit positif. Petit **et** léger : positif aussi. Si presque tous les produits sont positifs, les deux variables montent ensemble.`},
    R`Problème : la covariance dépend des unités. En mètres au lieu de centimètres, elle est divisée par 100. On la normalise donc.`,
    {h:'Étape 2 : le coefficient de corrélation'},
    {def:['Corrélation de Pearson',R`$$r_{xy}=\frac{c_{xy}}{s_x\,s_y}\in[-1,1]$$ C'est la covariance des séries **centrées-réduites**.`]},
    {ex:['Les enfants',[R`$\bar x=113{,}2$, $\bar y=20{,}3$, $s_x^2=34{,}76$, $s_y^2=7{,}61$, $c_{xy}=14{,}64$.`,R`$r=\dfrac{14{,}64}{\sqrt{34{,}76\times7{,}61}}=\dfrac{14{,}64}{16{,}26}=0{,}90$ : lien linéaire fort, les plus grands sont les plus lourds.`]]},
    {fig:'gal_corr', cap:'Le quatrième nuage a un lien parfait… et r = 0'},
    {tbl:{txt:1, h:['Valeur de r','Ce que tu écris'], r:[['proche de $+1$','Lien linéaire fort : elles varient dans le même sens'],['proche de $-1$','Lien linéaire fort : elles varient en sens inverse'],['proche de $0$','On ne peut **rien conclure** : pas de lien linéaire, mais peut-être un lien courbe']]}},
    {h:'Manipule le nuage'},
    {w:'nuage'},
    {pg:R`**Corrélation n'est pas causalité.** Ventes de glaces et noyades montent ensemble : c'est la chaleur qui agit sur les deux. Et $r\approx0$ ne veut pas dire « aucun lien ».`},
    {note:R`Les slides affichent $s_x^2=38{,}62$, $s_y^2=8{,}46$, $c_{xy}=16{,}27$ : c'est la version $\frac1{n-1}$ (celle de R). Les facteurs se simplifient : $r$ et la droite sont **les mêmes** dans les deux conventions, à condition de ne pas les mélanger.`},
    {code:R`x <- c(121,123,108,118,111,109,114,103,110,115)
y <- c(25,22,19,24,19,18,20,15,20,21)
plot(x, y); cor(x, y)     # 0.90`}
  ],
  q:[[R`$r=-0{,}95$ entre prix et quantité vendue. Interprète.`,R`Lien linéaire très fort en sens inverse : quand le prix monte, la quantité vendue baisse.`],
     [R`On passe les tailles de cm en m. Que deviennent $c_{xy}$ et $r$ ?`,R`$c_{xy}$ est divisée par 100, $r$ **ne change pas** : il n'a pas d'unité.`]],
  td:'TP2 : ex. 1 et 2' },

{ id:'droite', g:2, icon:'trend', title:'La droite de régression', tags:['Moindres carrés','â et b̂'],
  phrase:R`La droite de régression est celle qui passe **le plus près possible** de tous les points, en mesurant les écarts **verticaux** au carré.`,
  b:[
    R`On suppose $y_i=ax_i+b+\varepsilon_i$ : le poids est une fonction affine de la taille, plus une erreur. On cherche $a$ et $b$ qui rendent l'erreur quadratique moyenne minimale.`,
    {def:['Ce qu\'on minimise',R`$$EQ(a,b)=\frac1n\sum_{i=1}^n\big(y_i-(ax_i+b)\big)^2$$ En machine learning, on l'appelle la fonction de coût.`]},
    {def:['La solution',R`$$\hat a=\frac{c_{xy}}{s_x^2}=r_{xy}\frac{s_y}{s_x}\qquad\hat b=\bar y-\hat a\,\bar x$$`]},
    R`Le **chapeau** signifie « estimé à partir de l'échantillon ».`,
    {ex:['Les enfants',[R`$\hat a=\frac{14{,}64}{34{,}76}=0{,}421$ et $\hat b=20{,}3-0{,}421\times113{,}2=-27{,}38$.`,R`**Poids $=0{,}42\times$ taille $-27{,}38$.** Un centimètre de plus correspond à 0,42 kg de plus en moyenne.`]]},
    {fig:'sc_taille', cap:'La droite passe toujours par le point moyen (113,2 ; 20,3)'},
    {demo:['D\'où viennent ces formules ? (à savoir refaire)',[
      R`On annule les deux dérivées partielles de $EQ$.`,
      R`$\frac{\partial EQ}{\partial b}=-\frac2n\sum(y_i-ax_i-b)=0$ donne $\bar y-a\bar x-b=0$, donc $\hat b=\bar y-\hat a\bar x$.`,
      R`$\frac{\partial EQ}{\partial a}=-\frac2n\sum x_i(y_i-ax_i-b)=0$ donne $\frac1n\sum x_iy_i-a\,\frac1n\sum x_i^2-b\,\bar x=0$.`,
      R`On remplace $b$ : $\underbrace{\frac1n\sum x_iy_i-\bar x\bar y}_{c_{xy}}=a\,\underbrace{\Big(\frac1n\sum x_i^2-\bar x^2\Big)}_{s_x^2}$, donc $\hat a=\frac{c_{xy}}{s_x^2}$.`]]},
    {h:'Y en X ou X en Y ?'},
    R`Pour prévoir la taille à partir du poids, il faut une **autre** droite, car on minimise d'autres écarts (horizontaux) : $x=1{,}92\,y+74{,}15$. Retourner la première droite donnerait une pente $\frac1{0{,}421}=2{,}37$, ce n'est pas la même.`,
    {note:R`La slide 4 écrit « $y=1{,}92x-74{,}15$ » pour la droite de X en Y : il faut lire $x=1{,}92\,y+74{,}15$ (vérifié dans R).`},
    {pg:R`Choisis bien qui explique qui : la variable **expliquée** est $Y$, à gauche du ~ dans R. lm(poids ~ taille), pas l'inverse.`},
    {code:R`m <- lm(y ~ x)            # Y expliquée par X
m$coef                    # -27.38  0.42
plot(x, y); abline(m, col="red")`}
  ],
  q:[[R`$c_{xy}=-20$, $s_x^2=4$, $\bar x=10$, $\bar y=50$. Donne la droite.`,R`$\hat a=-5$, $\hat b=50+5\times10=100$ : $y=-5x+100$.`],
     [R`Pourquoi des carrés dans $EQ$ et pas juste les écarts ?`,R`Sans carré, les écarts positifs et négatifs s'annuleraient. Le carré pénalise aussi plus fort les grosses erreurs.`]],
  td:'TP2 : ex. 1 et 2' },

{ id:'r2', g:2, icon:'pie', title:'Prévisions, résidus et R²', tags:['Résidus','R²','Validité du modèle'],
  phrase:R`$R^2$ dit **quelle part** de la variabilité de $Y$ la droite explique ; les résidus disent si le modèle est **honnête**.`,
  b:[
    {def:['Prévision et résidu',R`$$\hat y_i=\hat ax_i+\hat b\qquad e_i=y_i-\hat y_i$$ résidu = observé − prévu`]},
    {ex:['Enfant n° 1 (121 cm, 25 kg)',[R`$\hat y_1=0{,}4212\times121-27{,}38=23{,}6$ kg, donc $e_1=25-23{,}6=+1{,}4$ kg : il est plus lourd que prévu pour sa taille.`]]},
    {h:'La décomposition de la variance'},
    {def:['À connaître par cœur',R`$$\underbrace{s_y^2}_{\text{totale}}=\underbrace{s_{\hat y}^2}_{\text{expliquée}}+\underbrace{s_e^2}_{\text{résiduelle}}\qquad R^2=\frac{s_{\hat y}^2}{s_y^2}=r_{xy}^2$$`]},
    {intu:R`Les poids varient d'un enfant à l'autre. Une partie de cette variation vient de la taille : c'est la variance **expliquée**. Le reste (alimentation, morphologie…) est la variance **résiduelle**.`},
    {ex:['Les enfants',[R`Régression 6,17 + résidus 1,44 = total 7,61.`,R`$R^2=\frac{6{,}17}{7{,}61}=0{,}81$. **81 % de la variation des poids est expliquée par la taille.** C'est la phrase à écrire.`]]},
    {demo:['Pourquoi $s_{\\hat y}^2=r^2s_y^2$ et $s_e^2=s_y^2(1-r^2)$ ?',[
      R`$\hat y=\hat ax+\hat b$ donc $\bar{\hat y}=\bar y$ et $s_{\hat y}^2=\hat a^2s_x^2=\Big(r\frac{s_y}{s_x}\Big)^2s_x^2=r^2s_y^2$.`,
      R`$e=y-\hat ax-\hat b$ donc $s_e^2=s_y^2+\hat a^2s_x^2-2\hat ac_{xy}$. Avec $\hat ac_{xy}=\hat a^2s_x^2=r^2s_y^2$, on trouve $s_e^2=s_y^2-r^2s_y^2=s_y^2(1-r^2)$.`,
      R`On additionne : $s_{\hat y}^2+s_e^2=s_y^2$.`]]},
    {h:'Le modèle est-il valide ?'},
    R`S'il ne reste plus d'information dans les résidus, le modèle a fait son travail. On trace les résidus en fonction de $x_i$ ou de $\hat y_i$ et on vérifie **trois points** : moyenne nulle, pas de forme (non corrélés), dispersion constante.`,
    {fig:'gal_res', cap:'À gauche, on valide. Au milieu, la variance n\'est pas constante. À droite, les résidus sont corrélés : le lien est courbe.'},
    {pg:R`Un bon $R^2$ ne suffit **pas**. Un nuage courbé peut donner $R^2=0{,}75$ avec des résidus en U : le modèle est à rejeter quand même.`},
    {code:R`summary(m)$r.squared               # 0.81
m$fitted; m$residuals              # prévisions, résidus
plot(m$fitted, m$residuals); abline(h=0)
predict(m, data.frame(x=112))      # 19.8 kg`}
  ],
  q:[[R`$r=-0{,}6$. Quelle part de la variance de $Y$ est expliquée ?`,R`$R^2=0{,}36$ : **36 %**. Le signe disparaît au carré.`],
     [R`Que vaut la moyenne des résidus ?`,R`Toujours **0** avec les moindres carrés : $\bar e=\bar y-\bar{\hat y}=0$.`]],
  td:'TP2 : ex. 1, 2 et 3' },

{ id:'outliers', g:2, icon:'alert', title:'Observations influentes et outliers', tags:['Levier','Résidu standardisé','PRESS'],
  phrase:R`Un seul individu mal placé peut faire basculer toute la droite. Il faut savoir le **détecter**, puis comparer avec et sans lui.`,
  b:[
    {fig:'sc_edu', cap:'TP2 : PaysMagique tire toute la droite vers le bas (R² = 0,52 ; sans lui, 0,93)'},
    {h:'L\'idée : refaire le modèle sans lui'},
    R`Pour tester l'individu $i$ : on l'enlève, on refait la droite, on prévoit $y_i$ avec cette nouvelle droite. Si l'erreur devient énorme, la première droite s'était « tordue » pour lui.`,
    {def:['Pas besoin de tout recalculer',R`$$e_{(-i)}=\frac{e_i}{1-h_{ii}}\qquad h_{ii}=\frac1n+\frac1{n-1}\frac{(x_i-\bar x)^2}{s_x^2}$$`]},
    {sym:[['$e_{(-i)}$','erreur de prévision de $i$ par le modèle construit sans lui'],['$h_{ii}$','**levier** : entre $\\frac1n$ et 1, grand quand $x_i$ est loin de $\\bar x$'],['$s_x^2$','ici la version $\\frac1{n-1}$, celle de R']]},
    {intu:R`Pense à un vrai levier : plus un point est loin du centre sur l'axe horizontal, plus il a de force pour faire pivoter la droite.`},
    {def:['Résidu standardisé',R`$$\delta_i=\frac{e_i}{\hat\sigma\sqrt{1-h_{ii}}}$$ Si $|\delta_i|>2$, l'individu est suspect.`]},
    {ex:['Les enfants',[R`Enfant 2 (123 cm, 22 kg) : $e=-2{,}43$, levier $h=0{,}38$, $\delta=-2{,}29$. Il dépasse $-2$ : il est nettement trop léger pour sa taille.`,R`Sans lui, le modèle se tromperait sur lui de $\frac{-2{,}43}{1-0{,}38}=-3{,}9$ kg au lieu de $-2{,}43$.`]]},
    {def:['PRESS',R`$$\text{PRESS}=\frac1n\sum_{i=1}^ne_{(-i)}^2$$ Moyenne des erreurs quand on prévoit chaque point **sans l'avoir vu**. Petit = bon pour prédire.`]},
    R`Chez les enfants : erreur d'ajustement 1,44, PRESS 2,95. Le modèle prévoit donc deux fois moins bien un nouvel enfant qu'il ne colle aux 10 observés. C'est la différence entre **ajuster** et **prédire**.`,
    {fig:'res_edu', cap:'PaysMagique est à −4,6 : très loin des lignes ± 2'},
    {pg:R`On ne supprime pas un point juste parce qu'il gêne. On l'identifie, on cherche pourquoi, on refait le modèle sans lui et on **compare** $R^2$ et coefficients.`},
    {code:R`hatvalues(m)                        # leviers
r <- rstandard(m)                   # résidus standardisés
plot(m$fitted, r, ylim=range(-2,2,r)); abline(h=c(-2,2), col="red")
which(abs(r) > 2)
m2 <- lm(y ~ x, subset=-2)          # refaire sans l'individu 2`}
  ],
  q:[[R`Quel point a le plus petit levier possible, et combien vaut-il ?`,R`Un point avec $x_i=\bar x$ : $h_{ii}=\frac1n$.`],
     [R`Combien d'individus sur 100 peuvent dépasser $\pm2$ sans que ce soit anormal ?`,R`Environ 5, si les résidus suivent une loi normale (intervalle à 95 %).`]],
  td:'TP2 : ex. 3' },

{ id:'transfo', g:2, icon:'zap', title:'Quand le nuage est courbé : transformer', tags:['Logarithme','Linéariser'],
  phrase:R`La droite ne voit que le linéaire. Si le nuage est courbé, on **transforme** $x$ ou $y$ pour le redresser, puis on fait une régression normale.`,
  b:[
    {tbl:{txt:1, h:['Famille','Courbe','On pose','On obtient la droite'], r:[
      ['Exponentielle','$y=a\\,e^{bx}$','$y\'=\\ln y$','$y\'=\\ln a+b\\,x$'],
      ['Puissance','$y=a\\,x^b$','$y\'=\\ln y$, $x\'=\\ln x$','$y\'=\\ln a+b\\,x\'$'],
      ['Inverse','$y=a+\\frac bx$','$x\'=\\frac1x$','$y=a+b\\,x\'$'],
      ['Logistique','$y=\\dfrac1{1+e^{-(ax+b)}}$','$y\'=\\ln\\frac y{1-y}$','$y\'=ax+b$']]}},
    {intu:R`Le logarithme transforme les multiplications en additions. Une courbe qui « est multipliée par 2 à chaque pas » devient une ligne qui « monte de la même marche à chaque pas ».`},
    {ex:['TP2 : prix et quantité commandée',[R`Droite directe : $R^2=0{,}75$, mais résidus en U et quantité **négative** prévue à 330 €. Modèle rejeté.`,R`On pose $u=\ln(\text{prix})$, $v=\ln(\text{quantité})$ : $v=-2{,}62\,u+16{,}70$, $R^2=0{,}98$, résidus sans forme. Modèle validé.`,R`Retour aux vraies unités : quantité $=e^{16{,}70}\times\text{prix}^{-2{,}62}$. À 75 € : $e^{16{,}70-2{,}62\ln75}\approx215$ unités.`]]},
    {duo:[['sc_cmd','Avant : courbé'],['sc_cmd_log','Après log-log : aligné']]},
    {pg:R`N'oublie pas de **revenir en arrière** : le modèle donne $\ln y$, il faut prendre l'exponentielle. Et 75 € est hors de la plage observée (95 à 330 €) : c'est une extrapolation, à signaler.`},
    {demo:['Pourquoi $r=0$ pour une parabole ?',[R`Prenons $x\in\{-2,-1,0,1,2\}$ et $y=x^2$, un lien parfait. $\bar x=0$, donc $c_{xy}=\frac15\sum x_i\cdot x_i^2=\frac15\sum x_i^3=0$.`,R`Les produits à gauche et à droite se compensent : la covariance ne voit rien, alors que $y$ est entièrement déterminé par $x$.`]]},
    {code:R`m <- lm(log(Vente) ~ log(Prix), data=C); summary(m)
exp(predict(m, data.frame(Prix=75)))     # 214.6 : retour avec exp()`}
  ],
  q:[[R`Une population de bactéries double chaque heure. Quelle transformation ?`,R`Exponentielle : on prend $\ln y$ en gardant $x$.`],
     [R`$\ln y=2+0{,}5\ln x$. Donne $y$ en fonction de $x$.`,R`$y=e^2\,x^{0{,}5}\approx7{,}39\sqrt x$.`]],
  td:'TP2 : ex. 4' }
];
