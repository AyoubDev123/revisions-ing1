var EXM = [
/* ================= ACP : lecture ================= */
{ id:'a-1', g:5, icon:'plane', title:'Cercle des corrélations de 50 avions', tags:['TD5 · Ex. 1','Cercle','Qualité de représentation'],
  idee:R`Tout se lit sur le dessin : la **longueur** d'une flèche (bien ou mal représentée), sa **projection** sur un axe (corrélation avec la composante) et l'**angle** entre deux flèches (corrélation entre variables).`,
  intro:[R`ACP normée sur 50 avions décrits par 10 variables (vitesse de croisière, rayon d'action, consommation, nombre de places, coût par passager-km…). Cercle des corrélations (positions reproduites d'après l'énoncé) :`, {fig:'circ_avions'}],
  qs:[{n:'1',t:R`Quelles variables aident à donner une signification à l'axe 1 ?`},{n:'2',t:R`Quelles variables ne doivent pas être interprétées ?`},{n:'3',t:R`Trois groupes de variables fortement corrélées positivement entre elles.`},{n:'4',t:R`Deux variables peu corrélées entre elles.`},{n:'5',t:R`Deux variables fortement corrélées négativement avec V4.`},{n:'6',t:R`Corrélation approximative entre V1 et la 1re composante ?`},{n:'7',t:R`Une variable dont la corrélation avec la 2e composante vaut presque 1.`},{n:'8',t:R`Que dire de la corrélation entre V3 et V7 ?`},{n:'9',t:R`Que vaut la corrélation entre la 1re et la 2e composante ?`}],
  cours:['cercle'],
  methode:[K('Repérer les flèches longues', R`Proches du cercle = interprétables.`), K('Axe 1', R`Flèches longues presque horizontales.`), K('Corrélations entre variables', R`Même sens, opposé, perpendiculaire.`), K('Corrélation avec un axe', R`= coordonnée de la flèche sur cet axe.`)],
  corrige:[{q:'Réponses', s:[1,2,3,4], b:[
    R`1) **V5, V7** (à droite) et **V6** (à gauche) : longues et proches de l'axe 1. L'axe 1 oppose V5 et V7 à V6.`,
    R`2) **V2 et V3** (et dans une moindre mesure V8) : trop proches du centre, mal représentées sur ce plan.`,
    R`3) $\{V1,V9\}$ (en haut), $\{V4,V10\}$ (en bas), $\{V5,V7\}$ (à droite).`,
    R`4) Par exemple **V5 et V9** : flèches longues à angle presque droit.`,
    R`5) **V1 et V9** : longues, dans la direction opposée à V4.`,
    R`6) La projection de V1 sur l'axe 1 : $r(V1,c_1)\approx-0{,}3$ (V1 est surtout liée à l'axe 2).`,
    R`7) **V9** : quasiment sur l'axe 2, près du cercle.`,
    R`8) Elles pointent dans la même direction, mais **V3 est mal représentée** (près du centre) : on ne peut rien conclure.`,
    R`9) $r(c_1,c_2)=0$ : les composantes principales sont **non corrélées par construction** (axes orthogonaux).`]}],
  concl:R`Flèche longue = interprétable ; angle = corrélation ; projection = corrélation avec l'axe ; $r(c_1,c_2)=0$.`
},
{ id:'a-2', g:5, icon:'compass', title:'Individus 1 à 4 face aux variables A à E', tags:['TD5 · Ex. 2','Individus + variables','Vrai / faux'],
  idee:R`On superpose mentalement les deux graphes : un individu placé dans la direction d'une variable bien représentée a une forte valeur pour cette variable.`,
  intro:[R`Plan 1-2 d'une ACP (axe 1 : 41,26 %, axe 2 : 25,24 %). Sur le graphe des individus, 3 est tout à droite près de l'axe 1, 2 tout en haut, 1 près du centre, 4 tout en bas. Cercle des corrélations :`, {fig:'circ_abcde'}],
  qs:[{n:'1',t:R`Valeurs de l'individu 3 pour B et D ? De l'individu 2 ?`},{n:'2',t:R`Corrélations entre A et B, C et D, A et E ?`},{n:'3',t:R`Vrai, faux ou ne sait pas : a) l'individu 1 prend des valeurs élevées pour C ; b) pour chaque variable, les individus 1 et 2 ont des valeurs similaires.`}],
  cours:['cercle','individus'],
  methode:[K('Traduire les directions', R`Droite = B haut, D bas ; haut = A haut, E bas.`), K('Placer les individus', R`Lire leur direction.`), K('Se méfier des flèches courtes', R`C est près du centre.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[
    R`1) Individu 3 (très à droite) : **valeur forte pour B**, **faible pour D**. Individu 2 (très haut, abscisse proche de 0) : valeurs moyennes pour B et D ; en revanche forte valeur pour A et faible pour E.`,
    R`2) A et B : flèches longues presque perpendiculaires → **non corrélées**. C et D : C est trop proche du centre → **on ne peut rien dire**. A et E : directions opposées → **fortement corrélées négativement**.`,
    R`3a) **Ne sait pas** : C est mal représentée sur ce plan. 3b) **Faux** : 1 est au centre, 2 très haut sur l'axe 2 ; ils diffèrent au moins sur A et E (qui définissent l'axe 2).`]}],
  concl:R`On n'interprète que ce qui est bien représenté ; deux individus éloignés sur un plan bien représenté sont vraiment différents.`
},
{ id:'a-3', g:5, icon:'check', title:'Vrai ou faux sur l\'ACP normée', tags:['TD5 · Ex. 3','Propriétés'],
  idee:R`Chaque affirmation se ramène à une définition : $\lambda_k$ = variance de la composante, contribution = poids d'un individu dans l'axe, cos2 = qualité.`,
  intro:[R`ACP normée, individus de même poids. Vrai ou faux, en justifiant :`],
  qs:[{n:'1',t:R`Plus les variables sont corrélées entre elles, plus le pourcentage d'inertie porté par les premiers axes est grand.`},{n:'2',t:R`Dans $\R^p$, les individus éloignés du centre de gravité jouent un rôle important dans l'analyse.`},{n:'3',t:R`La variance des coordonnées sur le premier axe est plus élevée que sur le second.`},{n:'4',t:R`Des variables superposées sur le graphe des corrélations sont nécessairement très corrélées.`},{n:'5',t:R`Un individu très proche du centre de gravité a des valeurs brutes proches de zéro.`}],
  cours:['acp','cercle','individus'],
  methode:[K('Revenir aux définitions', R`$\text{Var}(c_k)=\lambda_k$, contribution $\frac{c_{ik}^2}{n\lambda_k}$.`), K('Chercher un contre-exemple', R`Pour les « nécessairement ».`)],
  corrige:[{q:'Réponses', s:[1,2], b:[
    R`1) **Vrai.** Des variables très corrélées portent la même information : elle se concentre sur peu d'axes (cas extrême : toutes corrélées à 1, $\lambda_1=p$, 100 % sur l'axe 1).`,
    R`2) **Vrai.** La contribution de l'individu $i$ à l'axe $k$ est $\frac{c_{ik}^2}{n\lambda_k}$ : plus il est loin du centre, plus il pèse dans la construction des axes.`,
    R`3) **Vrai.** $\text{Var}(c_1)=\lambda_1\ge\lambda_2=\text{Var}(c_2)$ : les axes sont rangés par inertie décroissante.`,
    R`4) **Faux.** Superposées sur le plan, elles peuvent être mal représentées (près du centre) ou différer sur d'autres axes. Ce n'est vrai que si elles sont **proches du cercle**.`,
    R`5) **Faux.** Proche du centre de gravité = valeurs proches des **moyennes** (valeurs centrées-réduites proches de 0), pas des valeurs brutes nulles.`]}],
  concl:R`$\lambda_k$ = variance de $c_k$ ; proche du centre = moyen ; superposition = corrélation seulement près du cercle.`
},
{ id:'a-4', g:5, icon:'table', title:'Notes de 9 élèves : interpréter une ACP complète', tags:['TD5 · Ex. 4','Effet taille','Contributions, cos2'],
  idee:R`Toutes les notes sont corrélées positivement : l'axe 1 est un **effet taille** (le niveau général). L'axe 2 oppose les profils scientifiques et littéraires. Cet exercice est le modèle de toute interprétation d'ACP.`,
  intro:[{tbl:{h:['','MATH','PHYS','FRAN','ANGL'], r:[['jean','6','6','5','5,5'],['alan','8','8','8','8'],['anni','6','7','11','9,5'],['moni','14,5','14,5','15,5','15'],['didi','14','14','12','12,5'],['andr','11','10','5,5','7'],['pier','5,5','7','14','11,5'],['brig','13','12,5','8,5','9,5'],['evel','9','9,5','12,5','12']]}},
    R`Résultats fournis : moyennes (9,67 ; 9,83 ; 10,22 ; 10,06) et écarts-types (3,37 ; 2,99 ; 3,47 ; 2,81) ; corrélations MATH-PHYS 0,98, FRAN-ANGL 0,95, MATH-FRAN 0,23, MATH-ANGL 0,51, PHYS-FRAN 0,40, PHYS-ANGL 0,65 ; valeurs propres de la matrice de covariance 28,23 ; 12,03 ; 0,03 ; 0,01 (total 40,30).`,
    {tbl:{h:['$r(X_j,C_k)$','$C_1$','$C_2$','$C_3$','$C_4$'], r:[['MATH','0,81','−0,58','−0,01','0,02'],['PHYS','0,90','−0,43','0,03','−0,02'],['FRAN','0,75','0,66','0,02','0,01'],['ANGL','0,91','0,40','−0,05','−0,01']]}},
    {tbl:{h:['','FACT1','FACT2','CONT1','CONT2','COSC1','COSC2'], r:[['jean','−2,74','−0,43','29,07','1,81','0,98','0,02'],['alan','−1,24','−0,15','5,95','0,23','0,98','0,01'],['anni','−1,03','1,05','4,11','10,93','0,49','0,51'],['moni','3,14','0,19','38,05','0,34','0,00','0,00'],['didi','2,05','−0,63','16,26','3,91','0,91','0,09'],['andr','−0,97','−1,50','3,64','22,25','0,30','0,70'],['pier','−0,33','1,94','0,43','37,25','0,03','0,97'],['brig','0,62','−1,29','1,49','16,54','0,19','0,81'],['evel','0,51','0,82','1,01','6,74','0,27','0,02']]}}],
  qs:[{n:'A',t:R`Que remarquez-vous sur les statistiques élémentaires ?`},{n:'B',t:R`Sur la matrice des corrélations ?`},{n:'C',t:R`a) Relation entre $\lambda_i$ et $\text{Var}(C_i)$ ? b) Interpréter $\sum\text{Var}(X_i)=\sum\text{Var}(C_i)$.`},{n:'D',t:R`Interpréter les corrélations variables-composantes.`},{n:'E',t:R`Interpréter les résultats sur les individus.`}],
  cours:['acp','cercle','individus'],
  methode:[K('Échelles', R`Comparer moyennes et écarts-types.`), K('Corrélations', R`Repérer les blocs.`), K('Inertie', R`$\lambda_k$ et pourcentages.`), K('Axes', R`Signes et tailles des corrélations.`), K('Individus', R`Coordonnées, contributions ($>\frac{100}9\approx11$ %), cos2.`)],
  corrige:[
    {q:'A–B', s:[1,2], b:[R`A) Moyennes autour de 10 et écarts-types voisins (2,8 à 3,5) : variables **de même unité et de même dispersion**. ACP normée et non normée donneront presque les mêmes résultats. (Les écarts-types sont en $\frac1n$ ; sd() de R donne 3,58 ; 3,17 ; 3,68 ; 2,98.)`, R`B) Deux blocs très corrélés : **MATH-PHYS (0,98)** et **FRAN-ANGL (0,95)** ; entre les blocs, corrélations positives mais plus faibles (0,23 à 0,65). Toutes les corrélations sont positives.`]},
    {q:'C. Inertie', s:[3], b:[R`a) $\text{Var}(C_i)=\lambda_i$ : la valeur propre est la variance de la composante (en $\frac1n$).`, R`b) $\sum\text{Var}(X_i)=11{,}39+8{,}94+12{,}06+7{,}91=40{,}30=\sum\lambda_i$ : l'inertie totale (trace de $V$) est **conservée** par le changement de repère ; elle est seulement redistribuée, en concentrant le maximum sur les premiers axes : $\frac{28{,}23}{40{,}3}=70$ % sur $C_1$, 99,9 % sur le plan 1-2.`, {note:R`Ces valeurs propres viennent d'une ACP **non normée** (matrice de covariance). Le graphe des individus et le tableau E viennent de l'ACP normée de FactoMineR (71,89 % et 27,99 %). Les corrélations variables-composantes sont identiques dans les deux cas.`}]},
    {q:'D. Variables', s:[4], b:[R`Axe 1 : les 4 matières sont fortement et positivement corrélées à $C_1$ (0,75 à 0,91) : c'est un **effet taille**. À droite les bons élèves partout, à gauche les élèves en difficulté partout : $C_1$ mesure le **niveau général**.`, R`Axe 2 : MATH ($-0{,}58$) et PHYS ($-0{,}43$) s'opposent à FRAN ($+0{,}66$) et ANGL ($+0{,}40$) : $C_2$ oppose un **profil littéraire** (en haut) à un **profil scientifique** (en bas), à niveau égal.`, {fig:'circ_notes', cap:'Cercle des corrélations (ACP normée)'}]},
    {q:'E. Individus', s:[5], b:[{fig:'ind_notes', cap:'Plan 1-2 des individus'},
      R`**moni** (3,14) et **didi** (2,05) : bons partout ; **jean** ($-2{,}74$) et alan : faibles partout. moni (38 %) et jean (29 %) construisent l'essentiel de l'axe 1.`,
      R`**pier** (1,94 sur l'axe 2, contribution 37 %) et anni : nettement meilleurs en lettres qu'en sciences (pier : 5,5 en maths, 14 en français). **andr** et **brig** (en bas) : meilleurs en sciences.`,
      R`cos2 : jean, alan, moni, didi sont bien représentés par l'axe 1 ; pier, andr, brig par l'axe 2 ; anni est partagée (0,49/0,51). Coquilles de l'énoncé : le COSC1 de moni vaut **1,00** (pas 0,00) et le COSC2 d'evel vaut **0,71** (pas 0,02).`]}],
  concl:R`Axe 1 = niveau général (effet taille) ; axe 2 = littéraire contre scientifique ; 99,9 % de l'inertie sur le plan.`
},
/* ================= ACP : R ================= */
{ id:'a-5', g:6, icon:'terminal', title:'Espérance de vie dans 196 pays avec FactoMineR', tags:['TD5 · Ex. 5','PCA()','cos2, contrib'],
  idee:R`La séquence type à connaître par cœur pour l'examen : lire, explorer, PCA(), éboulis, cercle, individus, cos2, contributions, éléments supplémentaires.`,
  intro:[R`EspVieACPData.txt : 196 pays décrits par TNAT (natalité), TMORT (mortalité), EV (espérance de vie), T65 (% de plus de 65 ans), NBENF (enfants par femme), TCR (croissance) et CONT (continent).`],
  qs:[{n:'1–3',t:R`Charger FactoMineR, lire les données, nuages de points (atypiques ? corrélations ?), centrer-réduire.`},{n:'4',t:R`ACP sur les 6 variables quantitatives, diagramme des valeurs propres.`},{n:'5',t:R`a) Somme des cos2 de TNAT ; b) sur quel(s) axe(s) TMORT est-elle bien représentée ? c) quelles variables contribuent à l'axe 1 ?`},{n:'6',t:R`a) Quels axes pour le Bangladesh ? b) Contribution moyenne d'un pays ? c) Pays qui la dépassent largement ? d) Supprimer le plus contributeur : les axes changent-ils ? e) Ajouter le continent.`}],
  cours:['facto','normee','individus','supp'],
  methode:[K('Lire et explorer', R`pairs(), cor().`), K('PCA', R`ncp=6 pour voir tous les axes.`), K('Variables', R`cos2 (qualité), contrib (construction).`), K('Individus', R`cos2 par axe, contributions vs $\frac{100}n$.`), K('Supplémentaires', R`quali.sup pour le continent.`)],
  corrige:[
    {q:'Script', s:[1,2,3,4,5], b:[{code:R`library(FactoMineR)
E <- read.table("EspVieACPData.txt", header=TRUE, sep="\t", row.names=1, stringsAsFactors=TRUE)
dim(E)                                   # 196 7
pairs(E[,1:6]); round(cor(E[,1:6]),2)
Z <- scale(E[,1:6])                      # centrer-réduire (PCA le fait déjà)

res <- PCA(E, ncp=6, quali.sup=7, graph=FALSE)
res$eig
barplot(res$eig[,1], names.arg=1:6)
plot(res, choix="var"); plot(res, choix="ind", habillage=7, label="none")
rowSums(res$var$cos2)                    # 1 pour chaque variable
res$var$cos2[,1:2]; res$var$contrib[,1:2]
res$ind$cos2["Bangladesh",]
100/nrow(E)                              # contribution moyenne : 0.51 %
head(sort(res$ind$contrib[,1], decreasing=TRUE))
res2 <- PCA(E[rownames(E)!="Niger",], quali.sup=7, graph=FALSE); res2$eig[1:2,]
plot(res, choix="ind", habillage=7, invisible="ind")   # barycentres des continents`}]},
    {q:'3–4. Données et inertie', s:[1,2], b:[R`Corrélations fortes : TNAT-NBENF 0,98, TNAT-TCR 0,85, TNAT-EV $-0{,}85$, EV-TMORT $-0{,}63$. Les variables mesurent en partie la même chose : l'ACP va bien résumer.`,
      {tbl:{h:['Axe',1,2,3,4,5,6], r:[['$\\lambda$','4,22','1,37','0,29','0,10','0,01','0,01'],['% inertie','70,3','22,8','4,9','1,6','0,2','0,2'],['% cumulé','70,3','93,1','98,0','99,6','99,8','100']]}},
      {fig:'scree_esp', cap:'Coude après l\'axe 2 : on garde 2 axes (93 %)'},
      {note:R`Le cours montre l'ACP sur 4 variables seulement (TNAT, TMORT, EV, T65) : 66,6 % + 29,9 % = 96,5 %. Ici avec 6 variables actives, 70,3 % + 22,8 %.`}]},
    {q:'5. Variables', s:[3], b:[{fig:'circ_esp', cap:'Cercle des corrélations (6 variables actives)'},
      R`a) Somme des cos2 de TNAT sur les 6 axes $=1$ (sur les 5 affichés par défaut : 0,997).`,
      R`b) TMORT : cos2 $=0{,}89$ sur l'axe 2, $0{,}10$ sur l'axe 1 : bien représentée sur l'**axe 2** (c'est elle qui le construit : contribution 65 %).`,
      R`c) Axe 1 : TNAT (23 %), NBENF (21,9 %), EV (18,9 %), TCR (17,8 %), T65 (16,1 %) ; contribution moyenne $\frac{100}6=16{,}7$ %. L'axe 1 oppose les pays à **forte natalité, fécondité et croissance** aux pays à **longue espérance de vie et population âgée** : c'est un axe de transition démographique.`]},
    {q:'6. Individus', s:[4,5], b:[
      R`a) Bangladesh : cos2 $=0{,}004$ (axe 1), $0{,}46$ (axe 2), $0{,}50$ (axe 3) : il faut afficher le plan **2-3** (axes=c(2,3)).`,
      R`b) Contribution moyenne : $\frac{100}{196}\approx0{,}51$ %.`,
      R`c) Axe 1 : Niger 3,5 %, Afghanistan 3,3 % (6 à 7 fois la moyenne), puis Tchad, Somalie, RD Congo, Ouganda (2,2 %). Axe 2 : Ukraine 3,1 %, Qatar 2,9 %, Émirats 2,6 %. Mais aucun pays ne domine (tous sous 4 %).`,
      R`d) Sans le Niger : $\lambda_1=4{,}21$ (70,1 %), $\lambda_2=1{,}38$ (23,0 %), coordonnées des variables quasi identiques : **axes stables**.`,
      R`e) Continent en supplémentaire : Afrique à droite (2,36 ; forte natalité), Europe (−2,24 ; 1,11) et Amérique du Nord (−1,87) à gauche ; l'Europe monte sur l'axe 2 (mortalité plus élevée liée au vieillissement).`, {fig:'ind_esp', cap:'Pays colorés par continent'}]}],
  concl:R`2 axes (93 %) : transition démographique (axe 1) et mortalité (axe 2). Contributions individuelles modérées, axes stables.`
},
{ id:'a-6', g:6, icon:'run', title:'Décathlon : 41 athlètes, 10 épreuves', tags:['TD5 · Ex. 6','Variables supplémentaires','JO vs Décastar'],
  idee:R`Les temps (100 m, 400 m, 110 m haies) vont à **gauche** parce qu'un petit temps est une bonne performance. L'axe 1 est la performance globale (Points y est corrélé à 0,96) ; l'axe 2 oppose la force (lancers) à l'endurance.`,
  intro:[R`DecathlonData.txt : 41 athlètes, 13 colonnes. Colonnes 1 à 10 : performances aux 10 épreuves (dans ce fichier : centm, Longjump, Shotput, Highjump, quatrecentm, centdixhurdle, Discus, Polevault, Javeline, mille500m). Colonnes 11–12 : rang et points. Colonne 13 : compétition (JO 2004 ou Décastar 2004). ACP sur les colonnes 1 à 10.`],
  qs:[{n:'1',t:R`Inertie des 2 premières composantes ? Combien pour dépasser 70 % ?`},{n:'2',t:R`a) Pourquoi 100 m, 400 m, 110 m haies et 1500 m sont-ils à gauche ? b) Interpréter la corrélation 100 m / longueur. c) Groupes de variables ? d) Contributions aux axes 1 et 2, interprétation du plan.`},{n:'3',t:R`a) Lorenzo ? Pourquoi n'est-il pas dernier ? b) Karpov, Sebrle, Casarsa ? c) Rank et Points en supplémentaires. d) Comparer Karpov, Clay… aux JO et au Décastar ; ajouter Compétition en supplémentaire.`}],
  cours:['facto','cercle','supp'],
  methode:[K('PCA avec suppléments', R`quanti.sup=11:12, quali.sup=13.`), K('Lire le cercle', R`Penser au sens des unités (temps : petit = bon).`), K('Individus', R`Coordonnées et données brutes.`), K('Compétitions', R`Barycentres des modalités.`)],
  corrige:[
    {q:'Script', s:[1], b:[{code:R`D <- read.table("DecathlonData.txt", header=TRUE, sep="\t", dec=",", row.names=1, stringsAsFactors=TRUE)
dim(D)                                   # 41 13
res <- PCA(D, quanti.sup=11:12, quali.sup=13, graph=FALSE)
res$eig                                  # 32.7 %, 17.4 %, 14.1 %, 10.6 % ...
res$var$coord[,1:2]; res$var$contrib[,1:2]
res$quanti.sup$coord                     # Points : 0.956 sur l'axe 1
plot(res, choix="var"); plot(res, choix="ind", habillage=13)
res$ind$coord[c("Lorenzo","Karpov","Sebrle","Casarsa","KARPOV","SEBRLE"),1:2]
res$quali.sup$coord                      # Decastar -0.60, OlympicG 0.28`}]},
    {q:'1. Inertie', s:[1], b:[R`$32{,}7+17{,}4=50{,}1$ % sur le plan 1-2 ; il faut **4 composantes** pour dépasser 70 % (74,7 %). Les épreuves sont assez indépendantes : l'information est dispersée.`]},
    {q:'2. Variables', s:[2], b:[{fig:'circ_dec', cap:'Rank et Points en pointillés (supplémentaires)'},
      R`a) Ce sont des **temps** : plus ils sont petits, meilleur est l'athlète. Or l'axe 1 va dans le sens des bonnes performances (longueur, poids, Points à droite) : les temps sont du côté opposé. Le 1500 m est en fait presque sur l'axe 2 ($-0{,}06$ sur l'axe 1).`,
      R`b) $r(\text{100 m},\text{longueur})=-0{,}60$ : un athlète **rapide** (petit temps) saute **loin**. La vitesse sert aux deux épreuves.`,
      R`c) Un groupe **vitesse** (100 m, 400 m, 110 m haies, opposés à la longueur) le long de l'axe 1, un groupe **force** (poids, disque, hauteur) vers le haut à droite. Les deux groupes sont presque perpendiculaires : être rapide et être fort sont **peu corrélés**. Perche et 1500 m sont mal représentés (ils construisent l'axe 3).`,
      R`d) Axe 1 : 100 m (18,3 %), 110 m haies (17,0 %), longueur (16,8 %), 400 m (14,1 %), poids (11,8 %) : axe de **performance globale** (vitesse surtout). Axe 2 : disque (21,2 %), poids (20,6 %), 400 m (18,7 %), 1500 m (13,0 %) : en haut, des lanceurs puissants mais lents sur les courses longues ; en bas, des athlètes endurants mais moins forts.`]},
    {q:'3. Individus', s:[3,4], b:[{fig:'ind_dec', cap:'Athlètes colorés par compétition'},
      R`a) **Lorenzo** $(-2{,}41;-1{,}58)$ : faible sur les épreuves de l'axe 1, et en bas : peu puissant mais endurant (1500 m en 263,08 s, 2e meilleur temps du fichier). Il n'est pas dernier (24e sur 28 aux JO) parce que ses points au 1500 m et dans les épreuves mal représentées sur ce plan compensent ; le plan ne porte que 50 % de l'information.`,
      R`b) **Karpov** (4,62) et **Sebrle** (4,04) : les plus à droite, les meilleurs (3e et 1er aux JO, 8725 et 8893 points) ; Sebrle est aussi plus puissant (1,37 sur l'axe 2). **Casarsa** $(-2{,}86;3{,}80)$ : faible globalement mais très haut : puissant et lent, il est 28e et dernier des JO.`,
      R`c) Points : corrélation **0,96** avec l'axe 1, Rank $-0{,}67$ : l'axe 1 **est** le classement du décathlon.`,
      R`d) Les mêmes athlètes sont bien plus à droite aux JO (Karpov 4,62 contre 1,36 au Décastar ; Sebrle 4,04 contre 0,79 ; Clay 3,92 contre 1,23). Barycentres : OlympicG 0,28, Decastar $-0{,}60$ sur l'axe 1 (moyennes 8052 contre 7906 points). Les performances sont meilleures aux JO, mais pour les mêmes athlètes : c'est l'**enjeu** qui élève les performances, plus que le niveau des participants.`]}],
  concl:R`Axe 1 = performance (Points $r=0{,}96$), axe 2 = force contre endurance ; on performe mieux aux JO.`
},
{ id:'a-7', g:6, icon:'euro', title:'Économie de 20 pays européens : quand 2 pays font les axes', tags:['TD5 · Ex. 7','Individus supplémentaires','Contributions'],
  idee:R`Le Luxembourg (PIB par habitant hors norme) et la Slovaquie (croissance de la production à +9,8 %) contribuent tellement qu'ils fabriquent les axes. En les passant en supplémentaires, la structure change : il faut toujours vérifier les contributions.`,
  intro:[R`EconomieEuropData.txt : 20 pays ; colonnes TCProd (croissance de la production), Tchomage, TCPrix (inflation), PIB par habitant, DureeTravail, Population, ZoneEuro. ACP sur les 5 variables économiques, Population et ZoneEuro en supplémentaires.`],
  qs:[{n:'a–b',t:R`Inertie du plan 1-2 ? Combien de composantes pour dépasser 70 % ?`},{n:'c',t:R`Interpréter les axes et les liaisons entre variables.`},{n:'d',t:R`Luxembourg, Grèce, Slovaquie ? Peut-on caractériser la zone euro ?`},{n:'e',t:R`Contributions des pays ; refaire l'ACP avec Luxembourg (13) et Slovaquie (17) en supplémentaires.`}],
  cours:['individus','supp','facto'],
  methode:[K('Lire le fichier', R`sep=";".`), K('PCA', R`quanti.sup=6, quali.sup=7.`), K('Contributions', R`Comparer à $\frac{100}{20}=5$ %.`), K('ind.sup', R`ind.sup=c(13,17) et comparer.`)],
  corrige:[
    {q:'Script', s:[1,2,3,4], b:[{code:R`Ec <- read.table("EconomieEuropData.txt", header=TRUE, sep=";", row.names=1, stringsAsFactors=TRUE)
res <- PCA(Ec, quanti.sup=6, quali.sup=7, graph=FALSE)
res$eig; res$var$coord[,1:2]; res$ind$contrib[,1:2]
plot(res, choix="ind", habillage=7)
res2 <- PCA(Ec, quanti.sup=6, quali.sup=7, ind.sup=c(13,17), graph=FALSE)
res2$eig; res2$var$coord[,1:2]; res2$quali.sup$coord`}]},
    {q:'a–c', s:[2], b:[R`a) $38{,}6+29{,}7=68{,}3$ %. b) **3 composantes** (86,4 %).`, {fig:'circ_eco', cap:'Cercle des corrélations (avec les 20 pays)'},
      R`c) Axe 1 : PIB ($-0{,}84$) opposé à DureeTravail ($+0{,}82$) et Tchomage ($+0{,}70$) : à gauche les pays **riches** où l'on travaille moins et où le chômage est bas, à droite l'inverse. Axe 2 : TCProd ($0{,}79$) et TCPrix ($0{,}78$) : la **croissance** (production et prix). Liaisons : PIB-DureeTravail $-0{,}52$, Tchomage-DureeTravail $0{,}47$, TCProd-TCPrix $0{,}35$. La population (supplémentaire) est au centre : sans lien avec ces axes.`]},
    {q:'d. Pays et zone euro', s:[3], b:[{fig:'ind_eco', cap:'Pays colorés selon la zone euro'},
      R`**Luxembourg** $(-3{,}36;-2{,}35)$ : PIB par habitant de 86 269, plus du double des autres, production en baisse ($-5{,}3$) et inflation nulle. **Grèce** $(2{,}52;-1{,}60)$ : chômage 24,3 %, plus longue durée de travail (2032 h), récession. **Slovaquie** $(1{,}86;2{,}67)$ : croissance de la production record (+9,8 %).`,
      R`Zone euro : barycentres ZoneEuro $(-0{,}22;-0{,}04)$ et PasEuro $(0{,}42;0{,}07)$, tous deux près du centre : **pas de caractérisation nette** de la zone euro sur ce plan.`]},
    {q:'e. Contributions', s:[3,4], b:[R`Contribution moyenne 5 %. Le **Luxembourg** contribue à 29 % de l'axe 1 et 19 % de l'axe 2 ; la **Slovaquie** à 24 % de l'axe 2 (la Grèce 16 % de l'axe 1). Deux pays fabriquent l'essentiel de la structure.`,
      R`En supplémentaires : plan 1-2 à **77,0 %** (49,5 % + 27,5 %). Axe 1 : PIB (0,87) et TCPrix (0,62) contre DureeTravail ($-0{,}88$) et Tchomage ($-0{,}64$) (signe inversé, même idée de richesse). Axe 2 change : TCProd ($-0{,}81$) contre Tchomage ($0{,}65$). La zone euro se distingue maintenant sur l'axe 2 (ZoneEuro 0,54, PasEuro $-0{,}85$) : plus de chômage et moins de croissance dans la zone euro sur la période.`, {fig:'circ_eco2', cap:'Cercle sans Luxembourg ni Slovaquie (individus supplémentaires)'},
      R`Conclusion : les interprétations de l'axe 2 et de la zone euro étaient **dictées par deux pays atypiques**.`]}],
  concl:R`Toujours lire les contributions : un individu à 25–30 % d'un axe se met en supplémentaire, et on compare.`
},
{ id:'a-8', g:6, icon:'fish', title:'Mulets et radioactivité : l\'exposition change-t-elle la taille ?', tags:['TD5 · Ex. 8','Étude ouverte','Facteur supplémentaire'],
  idee:R`On fait l'ACP sur les 16 variables, on projette l'aquarium en supplémentaire, puis on regarde séparément la morphologie : l'aquarium sépare très bien la **contamination**, beaucoup moins la **taille**.`,
  intro:[R`23 mulets (le n° 17 est mort) répartis dans 3 aquariums A1, A2, A3, contaminés de manière identique mais avec des temps d'exposition différents. 16 variables : 9 de contamination (OEIL, BRAN, OPER, NAGE, FOIE, TUDI, REINS, ECAI, MUSC) et 7 de morphologie (Poids, Long, Lng, Tete, Larg, Muse, DOeil). Effectuer une ACP pour évaluer si le temps d'exposition a un effet sur la morphologie.`], qs:[],
  cours:['facto','supp','cercle'],
  methode:[K('ACP globale', R`16 actives, AQUA en quali.sup.`), K('Lire les axes', R`Contamination contre morphologie.`), K('Position des aquariums', R`Coordonnées et v.test.`), K('Vérifier sur la morphologie seule', R`ACP des 7 variables, ou $\eta^2$ par variable.`)],
  corrige:[
    {q:'Script', s:[1,3,4], b:[{code:R`P <- read.table("Poisson.txt", header=TRUE, row.names=1, stringsAsFactors=TRUE)
dim(P)                                    # 23 17
res <- PCA(P, quali.sup=17, graph=FALSE)
res$eig[1:3,]; res$var$coord[,1:2]
res$quali.sup$coord[,1:2]; res$quali.sup$v.test[,1:2]
plot(res, choix="ind", habillage=17)
morpho <- PCA(P[,c(10:16,17)], quali.sup=8, graph=FALSE)
morpho$eig[1:2,]; morpho$quali.sup$v.test[,1:2]
sapply(P[,1:16], function(z) tapply(z, P$AQUA, mean))`}]},
    {q:'ACP globale', s:[1,2,3], b:[R`Plan 1-2 : 47,0 % + 23,1 % = 70,1 %. Axe 1 : morphologie à droite (Poids 0,90, Long 0,87, Tete 0,87) contre contamination à gauche (OEIL $-0{,}70$, ECAI $-0{,}68$, NAGE $-0{,}65$). Axe 2 : contamination (OPER 0,74, NAGE 0,69, BRAN 0,67).`, {fig:'circ_poi'}, {fig:'ind_poi', cap:'Poissons colorés par aquarium'},
      R`Aquariums : A1 $(1{,}78;-1{,}24)$, A2 $(-0{,}18;-0{,}49)$, A3 $(-1{,}82;1{,}98)$, v.test de A1 et A3 supérieurs à 2 : les aquariums sont bien séparés.`]},
    {q:'Contamination contre morphologie', s:[4], b:[{tbl:{h:['Moyennes','NAGE','OPER','ECAI','OEIL','Poids','Long','Tete'], r:[['A1','91','52','144','8,2','92,2','197,1','44,8'],['A2','133','80','261','15,5','75,4','187,5','41,6'],['A3','285','208','487','23,6','78,1','186,3','41,9']]}},
      R`La contamination augmente nettement de A1 à A3 (rapports de corrélation $\eta^2$ de 0,71 à 0,88 pour OEIL, OPER, NAGE) : A3 a sans doute la plus longue exposition.`,
      R`La morphologie varie peu : $\eta^2$ entre 0,02 et 0,12 ; seuls les poissons de A1 sont un peu plus gros. L'ACP des 7 variables de morphologie (axe 1 = taille, 84 %) place les aquariums près du centre (v.test $\le1{,}3$).`,
      R`**Conclusion** : le temps d'exposition a un effet très net sur la contamination, mais **son effet sur la taille est faible et non significatif** avec 23 poissons (au mieux une tendance : poissons de A1 un peu plus gros).`]}],
  concl:R`L'aquarium explique la contamination, pas (ou peu) la morphologie.`
},
/* ================= Clustering ================= */
{ id:'k-1', g:7, icon:'tree', title:'5 points à la main : k-means et CAH', tags:['TP6 · Ex. 1','k-means','Dendrogramme'],
  idee:R`En dimension 1, tout se fait de tête : on affecte chaque point au centre le plus proche, on recalcule les moyennes, et on compare les partitions par leur $R^2$.`,
  intro:[R`Points $x_1=1$, $x_2=2$, $x_3=9$, $x_4=12$, $x_5=20$.`],
  qs:[{n:'1',t:R`k-means et pourcentage d'inertie expliquée avec : a) $k=2$, $g_1=1$, $g_2=20$ ; b) $k=2$, $g_1=2$, $g_2=9$ ; c) $k=3$, $g_1=1$, $g_2=9$, $g_3=12$ ; d) meilleur regroupement ?`},{n:'2',t:R`CAH avec la distance minimum ; dendrogramme ; quel regroupement retenir ?`}],
  cours:['kmeans','r2clust','cah'],
  methode:[K('Inertie totale', R`$\bar x=8{,}8$, $I_{\text{tot}}=\frac15\sum(x_i-8{,}8)^2$.`), K('Itérer k-means', R`Affecter, recalculer les centres, jusqu'à stabilité.`), K('R²', R`$I_{\text{inter}}=\frac15\sum n_k(g_k-8{,}8)^2$.`), K('CAH', R`Fusionner les deux classes les plus proches, noter la hauteur.`)],
  corrige:[
    {q:'Inertie totale', s:[1], b:[R`$\bar x=8{,}8$ ; $I_{\text{tot}}=\frac{60{,}84+46{,}24+0{,}04+10{,}24+125{,}44}5=\frac{242{,}8}5=48{,}56$.`]},
    {q:'1a. g = 1 et 20', s:[2,3], b:[R`Itération 1 : 1, 2, 9 vont vers 1 ($|9-1|=8<11$) ; 12 et 20 vers 20. Centres : $4$ et $16$. Itération 2 : 9 reste ($5<7$), 12 reste ($4<8$) : stable.`, R`$\{1,2,9\}$, $\{12,20\}$ : $I_{\text{inter}}=\frac{3(4-8{,}8)^2+2(16-8{,}8)^2}5=\frac{69{,}12+103{,}68}5=34{,}56$, $R^2=0{,}712$.`]},
    {q:'1b. g = 2 et 9', s:[2,3], b:[R`1, 2 vers 2 ; 9, 12, 20 vers 9. Centres $1{,}5$ et $13{,}67$ ; 9 reste ($4{,}67<7{,}5$) : stable.`, R`$\{1,2\}$, $\{9,12,20\}$ : $I_{\text{inter}}=\frac{2(7{,}3)^2+3(4{,}87)^2}5\approx35{,}53$, $R^2=0{,}732$.`]},
    {q:'1c. g = 1, 9, 12', s:[2,3], b:[R`Itération 1 : $\{1,2\}$, $\{9\}$, $\{12,20\}$ ; centres $1{,}5$ ; $9$ ; $16$. Itération 2 : 12 est plus près de 9 (3) que de 16 (4) : $\{1,2\}$, $\{9,12\}$, $\{20\}$, centres $1{,}5$ ; $10{,}5$ ; $20$. Itération 3 : stable.`, R`$I_{\text{inter}}=\frac{2(7{,}3)^2+2(1{,}7)^2+(11{,}2)^2}5=\frac{106{,}58+5{,}78+125{,}44}5=47{,}56$, $R^2=0{,}979$.`]},
    {q:'1d. Comparaison', s:[3], b:[R`À $k=2$, la partition **b** est meilleure (0,732 > 0,712) : l'initialisation change le résultat. Avec 3 classes, $R^2=0{,}98$ : presque toute l'inertie est expliquée, et le gain de 2 à 3 classes est énorme (+0,25) : **3 classes** est le bon choix.`]},
    {q:'2. CAH, lien minimum', s:[4], b:[R`Distances entre voisins : $1$ (1-2), $7$ (2-9), $3$ (9-12), $8$ (12-20). Fusions : $\{1,2\}$ à hauteur 1 ; $\{9,12\}$ à 3 ; $\{1,2,9,12\}$ à 7 ; tout à 8.`, {fig:'dendro', cap:'Le plus grand saut (de 3 à 7) donne 3 classes'}, R`Plus grand saut de hauteur entre 3 et 7 : on coupe là, d'où $\{1,2\}$, $\{9,12\}$, $\{20\}$, la même partition que 1c.`,
      {code:R`x <- c(1,2,9,12,20)
km <- kmeans(x, centers=c(1,9,12), algorithm="Lloyd"); km$cluster; km$betweenss/km$totss
h <- hclust(dist(x), method="single"); h$height   # 1 3 7 8
plot(h); cutree(h, 3)`}]}],
  concl:R`Meilleure partition : $\{1,2\},\{9,12\},\{20\}$ ($R^2=0{,}98$), trouvée par k-means (c) et par la CAH.`
},
{ id:'k-2', g:7, icon:'pie', title:'k-means sur des données simulées', tags:['TP6 · Ex. 2 · Partie 1','Courbe du R²','Initialisation'],
  idee:R`La courbe du $R^2$ en fonction de $k$ dit s'il existe de vrais groupes : un coude net (Distincts) ou une montée régulière sans coude (Random, pas de structure).`,
  intro:[R`Fichiers Test_Clusters_Distincts, Melanges, Random, Atypiques (1500 individus, 6 variables) et Test_Clusters_Corr (120 individus, 2 variables).`],
  qs:[{n:'a',t:R`Distincts : essayer plusieurs nombres de classes et choisir le meilleur.`},{n:'b',t:R`Distincts, Mélangés, Random : évolution de l'inertie expliquée.`},{n:'c',t:R`Corr : que faire pour améliorer le résultat ?`},{n:'d',t:R`Atypiques avec les individus 1 et 1499 pour initialisation.`}],
  cours:['kmeans','r2clust'],
  methode:[K('Boucle sur k', R`$R^2(k)$ pour $k=1..8$ avec nstart.`), K('Chercher le coude', R`Dernier grand saut.`), K('Regarder les données', R`plot() quand $p=2$.`), K('Initialisation imposée', R`centers = X[c(1,1499),].`)],
  corrige:[
    {q:'Script', s:[1,2,3,4], b:[{code:R`X <- read.table("Test_Clusters_Distincts.txt")
R2 <- function(X, k){ km <- kmeans(X, k, nstart=20); km$betweenss/km$totss }
r2 <- sapply(1:8, function(k) R2(X, k)); plot(1:8, r2, type="b")
km <- kmeans(X, 3, nstart=20); km$size; km$centers

Xc <- read.table("Test_Clusters_Corr.txt"); plot(Xc)
km <- kmeans(Xc, 2, nstart=20); plot(Xc, col=km$cluster)
W  <- scale(prcomp(Xc, scale.=TRUE)$x)          # décorrélé et réduit
plot(Xc, col=kmeans(W, 2, nstart=20)$cluster)   # les 2 bandes retrouvées

Xa <- read.table("Test_Clusters_Atypiques.txt")
km <- kmeans(Xa, centers=Xa[c(1,1499),]); km$size   # 1498 et 2`}]},
    {q:'a–b. Courbes du R²', s:[1,2], b:[{fig:'r2_sim', cap:'R² en fonction du nombre de classes'},
      R`**Distincts** : $R^2=0{,}70$ ($k=2$), $0{,}93$ ($k=3$), puis $0{,}935$ ; coude net à **3 classes** (3 groupes de 500 centrés vers $-5$, $0$ et $+5$).`,
      R`**Mélangés** : $0{,}39$ ; $0{,}48$ ; $0{,}52$… : montée lente, groupes qui se chevauchent. **Random** : $0{,}13$ ; $0{,}21$ ; $0{,}28$… : aucun coude, **pas de structure** ; le $R^2$ augmente seulement parce qu'on ajoute des classes.`, {fig:'dist_mel', cap:'Projection sur les 2 premières composantes principales'}]},
    {q:'c. Données corrélées', s:[3], b:[{fig:'corr_km', cap:'Deux bandes parallèles : k-means les coupe en travers'},
      R`Les deux groupes sont deux **bandes allongées et parallèles** ($r=-0{,}76$, variances très différentes). k-means, qui fabrique des classes rondes avec la distance euclidienne, les coupe en travers. Pour améliorer : **décorréler et réduire** (ACP puis réduction des composantes, ce qui revient à la distance de Mahalanobis), ou utiliser une CAH au **lien minimum** sur données réduites, qui suit les formes allongées. Les deux retrouvent exactement les 2 groupes de 60.`]},
    {q:'d. Atypiques', s:[4], b:[R`Avec les individus 1 et 1499 comme centres : classes de **1498 et 2** individus ; les individus 1499 et 1500 (valeurs 12 et 20, loin de tous les autres) forment leur propre classe. $R^2=0{,}045$ seulement. Illustration du cours : un individu atypique forme une classe à lui seul. Avec nstart=20, k-means choisit plutôt 751/749 et les atypiques sont absorbés.`]}],
  concl:R`Coude du $R^2$ = nombre de classes ; pas de coude = pas de groupes ; k-means échoue sur des groupes allongés et isole les atypiques.`
},
{ id:'k-3', g:7, icon:'tree', title:'CAH sur les mêmes données, puis comparaison', tags:['TP6 · Ex. 2 · Partie 2','hclust','ward.D2'],
  idee:R`La CAH ne demande pas $k$ à l'avance : on lit le dendrogramme. Sur des groupes nets, elle retrouve exactement k-means ; sur des groupes flous, les deux méthodes divergent.`,
  intro:[R`a) CAH sur Distincts, Mélangés et Random. b) CAH sur Atypiques avec « ward.D2 ». c) Comparer CAH et k-means sur Distincts, Mélangés et Random.`], qs:[],
  cours:['cah','kmeans'],
  methode:[K('hclust', R`dist() puis hclust(method="ward.D2").`), K('Couper', R`Repérer les grandes hauteurs : rev(h\$height).`), K('Comparer', R`table(cutree(h,k), km\$cluster).`)],
  corrige:[
    {q:'Script', s:[1,2,3], b:[{code:R`X <- read.table("Test_Clusters_Distincts.txt")
h <- hclust(dist(X), method="ward.D2")
plot(h, labels=FALSE); rev(h$height)[1:6]     # 473.6 273.4 40.6 ...
rect.hclust(h, 3); cl <- cutree(h, 3)
km <- kmeans(X, 3, nstart=20)
table(cl, km$cluster)                         # correspondance parfaite`}]},
    {q:'a. Hauteurs des dernières fusions', s:[1,2], b:[{tbl:{h:['Fichier','1re','2e','3e','4e'], r:[['Distincts','473,6','273,4','40,6','38,6'],['Mélangés','111,7','55,8','36,2','30,9'],['Random','11,7','9,9','8,7','8,5']]}},
      R`Distincts : deux très grandes branches puis un effondrement → **3 classes**. Mélangés : 2 ou 3 classes, moins net. Random : hauteurs qui décroissent doucement, aucun saut → pas de classes naturelles.`]},
    {q:'b. Atypiques (Ward)', s:[2], b:[R`Hauteurs 197,5 ; 104,9 ; 48,9 : 2 ou 3 classes (969/531 pour 2). Ward **n'isole pas** les deux atypiques : il minimise l'augmentation d'inertie et les rattache à un groupe. Avec le lien minimum, l'atypique le plus extrême est isolé seul dès la coupure en 2 classes.`]},
    {q:'c. CAH contre k-means (k = 3)', s:[3], b:[R`Distincts : partitions **identiques** (100 % d'accord). Mélangés : 81 % d'accord. Random : 50 %, autant dire des découpages arbitraires différents.`, R`Quand les groupes existent, les deux méthodes concordent : c'est la recommandation du cours (« confirmer les résultats par plusieurs méthodes »).`]}],
  concl:R`CAH + coupure sur le dendrogramme ; concordance avec k-means = groupes réels.`
},
{ id:'k-4', g:7, icon:'flower', title:'Iris : les clusters retrouvent-ils les espèces ?', tags:['TP6 · Ex. 3','Validation externe'],
  idee:R`On cherche des groupes sans regarder l'espèce, puis on croise avec l'espèce : setosa est parfaitement isolée, versicolor et virginica se chevauchent.`,
  intro:[R`Déterminer des clusters dans le jeu de données iris (150 fleurs, 4 mesures). Correspondent-ils aux trois espèces ?`], qs:[],
  cours:['kmeans','cah','r2clust'],
  methode:[K('Choisir k', R`Courbe du $R^2$.`), K('Classer', R`kmeans et hclust sur les 4 mesures.`), K('Croiser', R`table(cluster, iris\$Species).`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[
    {code:R`data(iris); X <- iris[,1:4]
sapply(1:6, function(k){ km <- kmeans(X,k,nstart=25); km$betweenss/km$totss })
km <- kmeans(X, 3, nstart=25); table(km$cluster, iris$Species)
h <- hclust(dist(X), method="ward.D2"); table(cutree(h,3), iris$Species)`},
    {fig:'r2_iris', cap:'Coude entre 2 et 3 classes'},
    R`$R^2$ : 0,78 ($k=2$), 0,88 ($k=3$), 0,92 ($k=4$) : le coude est à 2–3 classes.`,
    {tbl:{h:['k-means (k = 3)','setosa','versicolor','virginica'], r:[['Classe 1',0,48,14],['Classe 2',50,0,0],['Classe 3',0,2,36]]}},
    R`**Setosa est parfaitement retrouvée** (50/50). Versicolor et virginica se mélangent : 14 virginica sont classées avec les versicolor. Taux d'accord : $\frac{50+48+36}{150}=89$ %. CAH (Ward) : même taux (50 ; 49 ; 35). Le coude ambigu entre 2 et 3 classes le montrait déjà : deux espèces sur trois sont proches.`]}],
  concl:R`Les clusters correspondent aux espèces à 89 % ; setosa est à part, versicolor et virginica se chevauchent.`
}
];
var CHM = {id:'multi', label:'ACP et clustering', short:'ACP/clusters', home:'accueil-multi', EX:EXM, GROUPS:GM,
  kicker:'Partie II',
  title:'ACP et clustering, exercice par exercice',
  sub:'Le TD5 complet (lecture de graphiques, notes d\'élèves, FactoMineR sur l\'espérance de vie, le décathlon, l\'économie européenne et les poissons) et le TP6 de clustering (k-means et CAH à la main puis avec R).'};

[EXS, EXM].forEach(L=>{ let a=0,b=0; L.forEach(e=>{ e.num = e.ce ? ++b : ++a; }); });

window.CHAPTERS=[CHS,CHM];
window.LSKEY='dexp-maitrise-v1';
window.BRAND='Data exploration';
window.FORM=[
  {t:'Univariée', c:'#0f766e', r:[
    R`$\bar x=\frac1n\sum n_ix_i$ ; $s^2=\frac1n\sum n_ix_i^2-\bar x^2$ ; médiane, $Q_1$, $Q_3$ ; IQR $=Q_3-Q_1$. Atypique : hors de $[Q_1-1{,}5\,\text{IQR};\,Q_3+1{,}5\,\text{IQR}]$.`,
    R`$y=ax+b$ : $\bar y=a\bar x+b$, $s_y=|a|s_x$. Classes : centres $c_i$ ; histogramme en densité $\frac{n_i}{\text{amplitude}}$. var() et sd() de R sont en $n-1$.`]},
  {t:'Quantitatif × quantitatif', c:'#1d4ed8', r:[
    R`$c_{xy}=\frac1n\sum x_iy_i-\bar x\bar y$ ; $r=\frac{c_{xy}}{s_xs_y}$ ; $\hat a=\frac{c_{xy}}{s_x^2}$ ; $\hat b=\bar y-\hat a\bar x$.`,
    R`$s_y^2=s_{\hat y}^2+s_e^2$, $R^2=r^2$. Résidus standardisés dans $[-2;2]$, sans forme. Courbe en puissance : $\ln y=\ln A+b\ln x$.`]},
  {t:'Quantitatif × qualitatif', c:'#7c3aed', r:[
    R`$s^2=\underbrace{\frac1n\sum n_k(\bar y_k-\bar y)^2}_{\text{inter}}+\underbrace{\frac1n\sum n_ks_k^2}_{\text{intra}}$ ; $\eta^2=\frac{\text{inter}}{s^2}\in[0,1]$. Graphique : boxplot(y ~ x).`]},
  {t:'Qualitatif × qualitatif', c:'#c2410c', r:[
    R`Profils : prop.table(tab,1) et prop.table(tab,2), à comparer aux profils moyens. $t_{ij}=\frac{n_{i\cdot}n_{\cdot j}}{n}$ ; $\chi^2=\sum\frac{(n_{ij}-t_{ij})^2}{t_{ij}}$ ; ddl $=(k-1)(l-1)$.`,
    R`Seuils : 3,84 (1) ; 5,99 (2) ; 7,82 (3) ; 9,49 (4) ; 11,07 (5) ; 12,59 (6). Effectifs théoriques $\ge5$, sinon regrouper.`]},
  {t:'ACP', c:'#0e7490', r:[
    R`Axes = vecteurs propres de la matrice des corrélations ; $\text{Var}(c_k)=\lambda_k$ ; ACP normée : $\sum\lambda=p$. Garder les axes avant le coude ou jusqu'à 70–80 % cumulés.`,
    R`Cercle : coordonnée = $r(X_j,c_k)$ ; n'interpréter que les flèches proches du cercle ; angle aigu = corrélées, opposées = corrélées négativement, droit = non corrélées.`,
    R`Individus : cos2 (qualité), contrib (moyenne $\frac{100}n$ %). Supplémentaires : quanti.sup, quali.sup, ind.sup (ne construisent pas les axes).`]},
  {t:'Clustering', c:'#15803d', r:[
    R`$I_{\text{tot}}=I_{\text{inter}}+I_{\text{intra}}$, $R^2=\frac{I_{\text{inter}}}{I_{\text{tot}}}$ ; choisir $k$ au coude. k-means : dépend de l'initialisation (nstart), classes rondes, isole les atypiques. CAH : dendrogramme, couper sur les grandes branches ; Ward (compact) ou lien minimum (formes allongées).`]},
  {t:'R : les commandes de l\'examen', c:'#334155', r:[
    R`read.table(f, header=TRUE, sep=";", dec=",", row.names=1) ; dim, str, summary ; as.factor ; subset ; table, prop.table, addmargins ; boxplot(y ~ x) ; plot, cor, lm, summary(m)\$r.squared, rstandard, predict ; chisq.test.`,
    R`PCA(X, quanti.sup=, quali.sup=, ind.sup=, ncp=) ; res\$eig, res\$var\$coord / cos2 / contrib, res\$ind\$… ; plot(res, choix="var") ; kmeans(X, k, nstart=20) ; hclust(dist(X), "ward.D2"), cutree.`]}
];
