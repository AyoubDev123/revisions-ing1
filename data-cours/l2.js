LS1.push(
/* ================= CHAPITRE 3 ================= */
{ id:'souspop', g:3, icon:'users', title:'Couper la population en groupes', tags:['Sous-populations','Boîtes parallèles'],
  phrase:R`Une variable numérique et une variable à étiquettes : on fait **un groupe par étiquette** et on compare les groupes.`,
  b:[
    R`Question type : la taille dépend-elle du genre ? Le salaire dépend-il de la catégorie ? La variable qualitative a $p$ modalités, elle découpe donc la population en $p$ **sous-populations**.`,
    {tbl:{h:['Genre','Effectif','Moyenne','Écart-type'], r:[['Hommes',23,'162,30','14,21'],['Femmes',35,'149,29','10,52'],['Total',58,'154,45','13,61']]}},
    {h:'D\'abord, regarder'},
    R`Le bon graphique : **une boîte de Tukey par groupe**, côte à côte. Boîtes bien décalées : il y a sans doute un lien. Boîtes qui se recouvrent : probablement pas.`,
    {duo:[['box_sal_cat','Salaire selon la catégorie : lien évident'],['box_sal_etab','Salaire selon le site : presque rien']]},
    {h:'Recomposer la moyenne'},
    {def:['La moyenne générale',R`$$\bar y=\frac1n\sum_{k=1}^pn_k\,\bar y_k$$ C'est la moyenne des moyennes, **pondérée** par la taille des groupes.`]},
    {sym:[['$n_k$','effectif du groupe $k$'],['$\\bar y_k$','moyenne de $Y$ dans le groupe $k$'],['$s_k^2$','variance de $Y$ dans le groupe $k$']]},
    {ex:['Tailles',[R`$\frac{23\times162{,}30+35\times149{,}29}{58}=154{,}45$ ✓. La moyenne simple $\frac{162{,}30+149{,}29}2=155{,}8$ serait fausse : il y a plus de femmes.`]]},
    {pg:R`Pour la **variance**, ça ne marche pas : la variance générale n'est **pas** la moyenne des variances des groupes. Il manque un morceau, c'est la leçon suivante.`},
    {code:R`boxplot(Salaire ~ Categorie, data=S)      # une boîte par groupe
tapply(S$Salaire, S$Categorie, mean)      # moyenne par groupe
table(S$Categorie)                        # effectifs`}
  ],
  q:[[R`Groupe A : 10 élèves, moyenne 14. Groupe B : 30 élèves, moyenne 10. Moyenne générale ?`,R`$\frac{10\times14+30\times10}{40}=11$, pas 12.`]],
  td:'TD3 : ex. 1 et 2' },

{ id:'eta', g:3, icon:'pie', title:'Variance inter, intra et rapport de corrélation', tags:['Inter / intra','η²'],
  phrase:R`La variabilité totale se partage en deux : ce qui **sépare les groupes** (inter) et ce qui reste **à l'intérieur** (intra). La part de l'inter mesure le lien.`,
  b:[
    {def:['La décomposition',R`$$\underbrace{s^2(Y)}_{\text{totale}}=\underbrace{\frac1n\sum_kn_k(\bar y_k-\bar y)^2}_{\text{inter = expliquée}}+\underbrace{\frac1n\sum_kn_k\,s_k^2}_{\text{intra = résiduelle}}$$`]},
    {intu:R`**Inter** : on remplace chaque individu par la moyenne de son groupe et on regarde si ces moyennes sont éloignées. **Intra** : on entre dans chaque groupe et on regarde s'il est étalé. Groupes éloignés et serrés = la modalité dit presque tout.`},
    {def:['Rapport de corrélation',R`$$\eta^2=\frac{s^2_{\text{inter}}}{s^2(Y)}\in[0,1]$$ Part de la variabilité de $Y$ expliquée par $X$.`]},
    {h:'Manipule-le'},
    {w:'inter'},
    {ex:['Taille et genre, calcul complet',[
      R`**Intra** : $\frac{23\times193{,}3+35\times107{,}6}{58}=\frac{4444{,}9+3765{,}1}{58}=141{,}5$.`,
      R`**Inter** : $\frac{23(162{,}3-154{,}4)^2+35(149{,}3-154{,}4)^2}{58}=\frac{1419{,}5+932{,}8}{58}=40{,}6$ (calculé avec les moyennes non arrondies).`,
      R`**Vérification** : $141{,}5+40{,}6=182{,}1$ ✓.`,
      R`$\eta^2=\frac{40{,}6}{182{,}1}=0{,}22$ : **22 % de la variabilité de la taille est expliquée par le genre.**`]]},
    {tbl:{txt:1, h:['Valeur','Signification'], r:[['$\\eta^2=0$','Toutes les moyennes de groupes sont égales : aucun lien'],['$\\eta^2=1$','Dans chaque groupe tout le monde a la même valeur : $X$ détermine $Y$'],['TD3, salaire × catégorie','$\\eta^2=0{,}95$ : lien très fort'],['TD3, salaire × site','$\\eta^2=0{,}02$ : pratiquement aucun lien']]}},
    {demo:['Démontrer la décomposition (TD3, ex. 1)',[
      R`Astuce : on insère la moyenne du groupe. Pour un individu $j$ du groupe $k$ : $y_j-\bar y=(y_j-\bar y_k)+(\bar y_k-\bar y)$.`,
      R`On élève au carré et on somme sur tout le monde. Le double produit contient $\sum_{j\in k}(y_j-\bar y_k)=0$ : il disparaît.`,
      R`Il reste $\sum_k\sum_{j\in k}(y_j-\bar y_k)^2+\sum_kn_k(\bar y_k-\bar y)^2$. On divise par $n$ : intra + inter.`]]},
    {intu:R`C'est **exactement la même idée que $R^2$** au chapitre 2 (expliquée + résiduelle), et tu la reverras au chapitre 6 pour juger des classes. Une seule idée, trois chapitres.`},
    {pg:R`Prends les variances en $\frac1n$. Avec var() de R (en $n-1$), inter + intra ne retombe pas sur la variance totale.`},
    {code:R`eta2 <- function(y, g){
  m <- mean(y); n <- length(y)
  inter <- sum(tapply(y, g, function(z) length(z)*(mean(z)-m)^2))/n
  inter / mean((y-m)^2)
}
eta2(S$Salaire, S$Categorie)     # 0.95`}
  ],
  q:[[R`Deux groupes de 10, moyennes 8 et 12, variance 4 dans chacun. Calcule $\eta^2$.`,R`$\bar y=10$. Inter $=\frac{10\times4+10\times4}{20}=4$. Intra $=4$. $\eta^2=\frac48=0{,}5$.`],
     [R`Autant de groupes que d'individus : que vaut $\eta^2$ ? Est-ce une bonne nouvelle ?`,R`$\eta^2=1$ automatiquement (intra nulle), mais ça ne prouve rien : chaque groupe n'a qu'un individu.`]],
  td:'TD3 : ex. 1, 2 et 3' },

/* ================= CHAPITRE 4 ================= */
{ id:'conting', g:4, icon:'grid', title:'Le tableau de contingence', tags:['Effectifs conjoints','Marges'],
  phrase:R`Deux variables à étiquettes : on ne peut que **compter**. On croise les deux dans un tableau et on lit combien d'individus tombent dans chaque case.`,
  b:[
    R`Couleur des yeux (lignes) et des cheveux (colonnes) de 100 personnes :`,
    {tbl:{h:['Yeux','bruns','châtains','roux','blonds','Total'], r:[['bleus',11,10,1,8,'**30**'],['verts',5,8,1,4,'**18**'],['marrons',16,22,2,12,'**52**'],['Total','**32**','**40**','**4**','**24**','**100**']]}},
    {sym:[['$n_{i,j}$','effectif d\'une case : 11 personnes aux yeux bleus **et** cheveux bruns'],['$n_{i,\\cdot}$','total d\'une ligne : 30 personnes aux yeux bleus'],['$n_{\\cdot,j}$','total d\'une colonne : 32 personnes brunes'],['$n$','effectif total : 100']]},
    {intu:R`Le point remplace l'indice sur lequel on a **additionné**. $n_{i,\cdot}$ : j'ai fixé la ligne $i$ et additionné toutes les colonnes.`},
    {def:['Fréquences',R`$$f_{i,j}=\frac{n_{i,j}}n\qquad f_{i,\cdot}=\frac{n_{i,\cdot}}n\qquad f_{\cdot,j}=\frac{n_{\cdot,j}}n$$`]},
    R`Les **marges** (totaux) redonnent chaque variable toute seule : c'est l'analyse univariée du chapitre 1.`,
    {pg:R`Comparer 11 et 16 n'a pas de sens : il y a 30 yeux bleus et 52 yeux marrons. Des effectifs ne se comparent pas directement, des **pourcentages** oui.`},
    {code:R`tab <- table(L$Age, L$Recommendation)   # croiser deux colonnes
addmargins(tab)                         # avec les totaux
prop.table(tab)                         # fréquences`}
  ],
  q:[[R`Que vaut $f_{\text{marrons},\text{blonds}}$ et comment le lire ?`,R`$\frac{12}{100}=0{,}12$ : 12 % **de toutes les personnes** ont les yeux marrons et les cheveux blonds.`]],
  td:'TD4 : ex. 1' },

{ id:'profils', g:4, icon:'table', title:'Profils lignes et profils colonnes', tags:['Fréquences conditionnelles','Profil moyen'],
  phrase:R`Un profil, c'est la répartition **à l'intérieur d'une ligne ou d'une colonne**. Si tous les profils se ressemblent, il n'y a pas de lien.`,
  b:[
    {def:['Les deux profils',R`$$\text{ligne : }f_{j/i}=\frac{n_{i,j}}{n_{i,\cdot}}\qquad\text{colonne : }f_{i/j}=\frac{n_{i,j}}{n_{\cdot,j}}$$`]},
    R`Lis la barre comme « **parmi** » : $f_{j/i}$, c'est la part de $j$ **parmi** les individus de la ligne $i$.`,
    {tbl:{h:['Profils lignes','bruns','châtains','roux','blonds','Somme'], r:[['bleus','37 %','33 %','3 %','27 %','100 %'],['verts','28 %','44 %','6 %','22 %','100 %'],['marrons','31 %','42 %','4 %','23 %','100 %'],['**Profil moyen**','**32 %**','**40 %**','**4 %**','**24 %**','**100 %**']]}},
    {ex:['Lecture',[R`Parmi les personnes aux yeux verts, 28 % sont brunes ($\frac5{18}$). Dans toute la population, 32 % sont brunes. L'écart est faible.`]]},
    {fig:'prof_yeux', cap:'Les barres se ressemblent toutes : la couleur des yeux ne change rien à celle des cheveux'},
    {def:['Profil moyen',R`La ligne des fréquences marginales. C'est la **référence** : on compare chaque profil à elle.`]},
    {intu:R`« Savoir que tu as les yeux bleus change-t-il mes chances de deviner ta couleur de cheveux ? » Si le profil des yeux bleus est le même que celui de tout le monde, non : pas de lien.`},
    {h:'Trois phrases à ne pas confondre'},
    {tbl:{txt:1, h:['Écriture','Calcul','Phrase'], r:[['$f_{i,j}$','$\\frac5{100}=5\\,\\%$','5 % **des personnes** ont les yeux verts et sont brunes'],['profil ligne','$\\frac5{18}=28\\,\\%$','28 % **des yeux verts** sont bruns'],['profil colonne','$\\frac5{32}=16\\,\\%$','16 % **des bruns** ont les yeux verts']]}},
    {pg:R`Même case, trois dénominateurs, trois sens. Avant d'écrire, demande-toi : « pourcentage **de qui** ? »`},
    {code:R`prop.table(tab, 1)     # profils lignes (1 = lignes)
prop.table(tab, 2)     # profils colonnes
barplot(t(prop.table(tab,1)), legend=TRUE)   # barres empilées`}
  ],
  q:[[R`Dans le TD4, 4 femmes sur 65 sont Bac+8, et il y a 10 Bac+8. Que vaut le profil ligne « femme » de Bac+8 ? Le profil colonne ?`,R`Parmi les Bac+8 : $\frac4{10}=40\,\%$ de femmes. Parmi les femmes : $\frac4{65}=6\,\%$ de Bac+8.`]],
  td:'TD4 : ex. 1, 2 et 3' },

{ id:'chi2', g:4, icon:'scale', title:'Indépendance et khi-deux', tags:['Tableau théorique','χ²','Seuil'],
  phrase:R`On compare le tableau **observé** au tableau qu'on **aurait eu sans aucun lien**. Le $\chi^2$ mesure la distance entre les deux.`,
  b:[
    {h:'Étape 1 : le tableau théorique'},
    {def:['Effectif attendu s\'il n\'y a pas de lien',R`$$t_{i,j}=n\,f_{i,\cdot}\,f_{\cdot,j}=\frac{n_{i,\cdot}\times n_{\cdot,j}}n=\frac{\text{total ligne}\times\text{total colonne}}{\text{total général}}$$`]},
    R`Ça vient de $P(A\cap B)=P(A)P(B)$ pour des événements indépendants : sans lien, la part d'une case est le produit des parts de sa ligne et de sa colonne.`,
    {ex:['Yeux bleus et cheveux bruns',[R`$t=\frac{30\times32}{100}=9{,}6$. On a observé 11 : à peine plus que prévu.`]]},
    {tbl:{h:['Théorique','bruns','châtains','roux','blonds','Total'], r:[['bleus','9,6','12','1,2','7,2',30],['verts','5,76','7,2','0,72','4,32',18],['marrons','16,64','20,8','2,08','12,48',52]], cap:'Mêmes totaux que le tableau observé'}},
    {h:'Étape 2 : la distance du khi-deux'},
    {def:['χ²',R`$$\chi^2=\sum_{i}\sum_{j}\frac{(n_{i,j}-t_{i,j})^2}{t_{i,j}}$$ somme sur toutes les cases de (observé − attendu)² / attendu`]},
    {intu:R`Pourquoi diviser par l'attendu ? Un écart de 5 est énorme quand on attendait 2, et négligeable quand on attendait 500.`},
    {h:'Étape 3 : comparer au seuil'},
    R`Degrés de liberté : **ddl $=(k-1)(l-1)$**, avec $k$ lignes et $l$ colonnes (sans compter les totaux).`,
    {tbl:{h:['ddl',1,2,3,4,5,6,7,8,9], r:[['Seuil','3,84','5,99','7,82','9,49','11,07','12,59','14,07','15,51','16,92']]}},
    R`$\chi^2>$ seuil : les variables sont **liées**. $\chi^2<$ seuil : pas de lien mis en évidence.`,
    {ex:['Conclusion pour les yeux',[R`$\chi^2\approx1{,}10$, ddl $=(3-1)(4-1)=6$, seuil 12,59. $1{,}10<12{,}59$ : **pas de lien**.`,R`Tableau modifié du cours : les profils paraissent différents, mais $\chi^2=6{,}49$, toujours sous 12,59. Avec 100 personnes, l'écart n'est **pas suffisant** pour conclure à un lien, contrairement à l'impression visuelle.`]]},
    {h:'Le piège de la taille d\'échantillon'},
    {w:'chi'},
    {pg:R`**Trois règles.** 1) Le $\chi^2$ se calcule sur des **effectifs**, jamais sur des pourcentages. 2) Les effectifs **théoriques** doivent être $\ge5$ ; sinon on regroupe des modalités (ici la colonne « roux » est à regrouper). 3) Le $\chi^2$ grandit avec $n$ et avec le nombre de cases : on ne compare pas deux $\chi^2$ bruts.`},
    {h:'Où est le lien ?'},
    R`Quand il y a un lien, regarde la **contribution** de chaque case, $\frac{(n-t)^2}t$. Les plus grosses disent quelles modalités s'attirent (observé > attendu) ou se repoussent (observé < attendu).`,
    {code:R`ch <- chisq.test(tab, correct=FALSE)
ch$expected                                  # tableau théorique
ch$statistic; ch$parameter                   # chi-deux et ddl
round((tab-ch$expected)^2/ch$expected, 1)    # contributions`}
  ],
  q:[[R`Tableau 4 lignes × 3 colonnes, $\chi^2=182$. Conclusion ?`,R`ddl $=3\times2=6$, seuil 12,59 : lien très net. On regarde ensuite les contributions pour dire où. (C'est le TD4 sur le chômage.)`],
     [R`Que vaut le $\chi^2$ si tous les profils lignes sont identiques ?`,R`**0** : le tableau observé est exactement le tableau théorique.`]],
  td:'TD4 : ex. 1, 2 et 3' }
);
var GL1 = [
  {n:1, short:'Ch. 1', title:'Analyse univariée', hero:'#0f766e'},
  {n:2, short:'Ch. 2', title:'Quantitatif × quantitatif', hero:'#1d4ed8'},
  {n:3, short:'Ch. 3', title:'Quantitatif × qualitatif', hero:'#7c3aed'},
  {n:4, short:'Ch. 4', title:'Qualitatif × qualitatif', hero:'#c2410c'}
];
var CA = {id:'stats', label:'Uni- et bivariée', short:'Ch. 1 à 4', home:'cours-stats', EX:LS1, GROUPS:GL1,
  kicker:'Chapitres 1 à 4', title:'Le cours : décrire une variable, puis en croiser deux',
  sub:'Chaque leçon suit le même chemin : l\'idée en une phrase, la formule décodée, un exemple calculé, les pièges, le code R, puis deux ou trois questions pour vérifier.'};
