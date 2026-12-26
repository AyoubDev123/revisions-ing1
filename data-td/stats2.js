var EXS = [
/* ================= Ch. 1 : univariée ================= */
{ id:'u-ce1', g:1, ce:true, icon:'box', title:'Élèves L et P : même moyenne, profils opposés', tags:['Cours CM1','Position vs dispersion','Boîte de Tukey'],
  idee:R`Deux élèves ont exactement la même moyenne. Pourtant l'un est régulier et l'autre fait les montagnes russes : seule la **dispersion** permet de les distinguer.`,
  intro:[R`Notes de deux élèves sur 7 devoirs :`,
    {tbl:{h:['Devoir',1,2,3,4,5,6,7], r:[['Élève L',9,10,8,7,10,9,11],['Élève P',14,2,16,5,6,5,16]]}},
    R`Calculer pour chaque élève moyenne, médiane, quartiles, moustaches, variance, écart-type, écart-médian, puis comparer.`], qs:[],
  cours:['position','dispersion','tukey'],
  methode:[K('Trier les séries', R`L : $7,8,9,9,10,10,11$. P : $2,5,5,6,14,16,16$.`), K('Position', R`Moyenne, médiane (4e valeur sur 7), quartiles.`), K('Dispersion', R`Variance, écart-type, $Q_3-Q_1$, écart-médian.`), K('Conclure', R`Comparer les boîtes.`)],
  corrige:[{q:'Calculs', s:[1,2,3], b:[
    {tbl:{h:['','Moyenne','Médiane','$Q_1$','$Q_3$','$m$','$M$'], r:[['Élève L','9,14','9','8','10','5','13'],['Élève P','9,14','6','5','14','−8,5','27,5']], cap:'Valeurs du cours (quartiles pris sur les données, au plus proche)'}},
    {tbl:{h:['','Variance ($n-1$)','Écart-type','$e_m$','$Q_3-Q_1$'], r:[['Élève L','1,81','1,34','1','2'],['Élève P','35,48','5,96','4,86','9']]}},
    R`Les moyennes sont **identiques** ($\frac{64}7\approx9{,}14$). Pour P, la médiane (6) est très en dessous de la moyenne : quelques très bonnes notes tirent la moyenne vers le haut.`,
    {note:R`Le cours affiche la variance en $n-1$ (1,81 et 35,48) et la moustache basse de P ramenée à 0 (pas de note négative) ; son tableau de dispersion inverse aussi les écarts interquartiles (2 pour L, 9 pour P). Avec la formule en $\frac1n$ : $1{,}55$ et $30{,}41$. quantile() de R donne $Q_1=8{,}5$ pour L et $Q_3=15$ pour P (interpolation).`},
    {fig:'box_eleves', cap:'Même moyenne, dispersions très différentes'}]}],
  concl:R`La moyenne seule ne résume pas une série : il faut **toujours** un indicateur de dispersion à côté.`
},
{ id:'u-1', g:1, icon:'layers', title:'Donner le type et les modalités de 7 variables', tags:['TD1 · Ex. 1','Nature des variables'],
  idee:R`Pour chaque variable : peut-on en faire une moyenne ? Si oui, on compte ou on mesure ? Si non, y a-t-il un ordre naturel ?`,
  intro:[R`Donner pour chacune des variables suivantes son type et, si cela est possible, ses modalités : 1) état matrimonial ; 2) couleur des yeux ; 3) taux de cholestérol ; 4) âge ; 5) poids ; 6) région de naissance ; 7) mention au baccalauréat.`], qs:[],
  cours:['types'],
  methode:[K('Quanti ou quali ?', R`La moyenne a-t-elle un sens ?`), K('Sous-type', R`Discrète/continue, ou nominale/ordinale.`), K('Modalités', R`Les lister pour les qualitatives.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[
    {tbl:{h:['Variable','Type','Modalités'], r:[['État matrimonial','Qualitative nominale','célibataire, marié, pacsé, divorcé, veuf'],['Couleur des yeux','Qualitative nominale','bleus, verts, marrons, …'],['Taux de cholestérol','Quantitative continue','—'],['Âge','Quantitative continue (discrète si en années révolues)','—'],['Poids','Quantitative continue','—'],['Région de naissance','Qualitative nominale','les régions'],['Mention au bac','Qualitative **ordinale**','sans, AB, B, TB']]}}]}],
  concl:R`Ordre naturel entre modalités → ordinale ; aucun ordre → nominale ; mesure → continue ; comptage → discrète.`
},
{ id:'u-2', g:1, icon:'ruler', title:'Discret ou continu ? 8 caractères quantitatifs', tags:['TD1 · Ex. 2','Discret / continu'],
  idee:R`Discret = on **compte** des unités entières. Continu = on **mesure**, toute valeur d'un intervalle est possible.`,
  intro:[R`Parmi les caractères suivants, lesquels sont discrets, lesquels continus ? 1) chiffre d'affaires des PME agro-alimentaires ; 2) taille des entreprises du tertiaire ; 3) nombre de places d'une salle de cinéma ; 4) nombre d'enfants par ménage ; 5) surfaces cultivées des exploitations ; 6) nombre de voix aux élections ; 7) taux de chômage des régions ; 8) durée d'incubation d'un œuf.`], qs:[],
  cours:['types'],
  methode:[K('Compter ou mesurer ?', R`« Nombre de… » est discret ; montant, surface, taux, durée sont continus.`), K('Cas ambigus', R`Justifier en une phrase.`)],
  corrige:[{q:'Réponses', s:[1,2], b:[
    R`**Discrets** : 2) taille des entreprises (nombre de salariés), 3) nombre de places, 4) nombre d'enfants, 6) nombre de voix.`,
    R`**Continus** : 1) chiffre d'affaires (le centime est si petit qu'on le traite comme continu), 5) surfaces, 7) taux de chômage, 8) durée d'incubation.`]}],
  concl:R`Une variable discrète à très nombreuses valeurs (CA en euros) se traite en pratique comme continue : histogramme et classes.`
},
{ id:'u-3', g:1, icon:'table', title:'Europe occidentale en 1992 : population et variables', tags:['TD1 · Ex. 3','Population','Unité statistique'],
  idee:R`L'unité statistique est ce que représente **une ligne** du tableau ; les variables sont les **colonnes**.`,
  intro:[R`Le tableau 1 donne, pour 19 pays d'Europe occidentale en 1992, la superficie (milliers de km²), la population (millions d'habitants) et l'appartenance à la C.E.E. (O/N).`, R`1) Quelle est la population étudiée ? Sa taille ? 2) Quelles sont les variables ? Leur type ?`], qs:[],
  cours:['types'],
  methode:[K('Lire une ligne', R`Une ligne = un pays.`), K('Typer chaque colonne', R`Comme dans l'exercice 1.`)],
  corrige:[{q:'Réponses', s:[1,2], b:[
    R`1) Population : les **pays d'Europe occidentale en 1992** ; taille $n=19$ (Allemagne, Autriche, …, Suisse).`,
    R`2) Superficie : quantitative continue. Population : quantitative continue (un effectif énorme, traité comme continu). Appartenance à la C.E.E. : qualitative **dichotomique** (modalités O et N ; 12 O, 7 N).`]}],
  concl:R`Toujours commencer une étude par : unité statistique, taille, liste typée des variables.`
},
{ id:'u-4', g:1, icon:'bars', title:'Exploitations viticoles : classes inégales', tags:['TD1 · Ex. 4','Données groupées','Histogramme'],
  idee:R`Les données sont déjà regroupées en classes d'amplitudes **différentes** : on calcule avec les centres de classes, et l'histogramme doit utiliser la densité.`,
  intro:[R`Répartition des exploitations viticoles d'un canton selon leur superficie (ha) :`,
    {tbl:{h:['Superficie (ha)','[0;5[','[5;8[','[8;11[','[11;13[','[13;14[','[14;17[','[17;25['], r:[['Effectif',15,18,17,30,27,19,24]]}}],
  qs:[{n:'1',t:R`Quelle est la variable étudiée ? Son type ?`},{n:'2',t:R`Quelles sont ses valeurs possibles ?`},{n:'3',t:R`Population étudiée ? Taille ?`},{n:'4',t:R`Tableau des fréquences.`},{n:'5',t:R`Moyenne, variance, écart-type.`},{n:'6',t:R`Que peut-on dire de la classe $[11;13[$ ?`}],
  cours:['tableau','classes'],
  methode:[K('Identifier', R`Variable, type, population, $n=\sum n_i$.`), K('Fréquences', R`$f_i=\frac{n_i}{n}$ et cumulées.`), K('Centres de classes', R`$c_i=\frac{a_i+b_i}2$, puis $\bar x$ et $s^2$ par König.`), K('Densités', R`$d_i=\frac{n_i}{\text{amplitude}}$ pour l'histogramme.`, R`Comparer les effectifs bruts de classes d'amplitudes différentes n'a pas de sens.`)],
  corrige:[
    {q:'1 à 3', s:[1], b:[R`Variable : la **superficie** d'une exploitation, quantitative **continue**. Valeurs possibles : tout réel de $[0;25[$ (ha). Population : les exploitations viticoles du canton, $n=15+18+17+30+27+19+24=150$.`]},
    {q:'4. Fréquences', s:[2,4], b:[
      {tbl:{h:['Classe','$c_i$','$n_i$','$f_i$','$F_i$','Amplitude','Densité $n_i/a_i$'], r:[['[0;5[','2,5',15,'0,100','0,100',5,'3'],['[5;8[','6,5',18,'0,120','0,220',3,'6'],['[8;11[','9,5',17,'0,113','0,333',3,'5,67'],['[11;13[','12',30,'0,200','0,533',2,'15'],['[13;14[','13,5',27,'0,180','0,713',1,'**27**'],['[14;17[','15,5',19,'0,127','0,840',3,'6,33'],['[17;25[','21',24,'0,160','1',8,'3']]}}]},
    {q:'5. Moyenne et variance', s:[3], b:[R`$\bar x=\frac{1}{150}\sum n_ic_i=\frac{1839}{150}=12{,}26$ ha.`, R`$\frac1n\sum n_ic_i^2=\frac{26\,778}{150}=178{,}52$, donc $s^2=178{,}52-12{,}26^2\approx28{,}21$ et $s\approx5{,}31$ ha.`]},
    {q:'6. La classe [11;13[', s:[4], b:[R`C'est la classe de **plus grand effectif** (30), mais elle est 2 fois plus large que $[13;14[$. Ramené à 1 ha, $[13;14[$ est la plus dense (27 exploitations par ha contre 15) : la **classe modale** au sens de l'histogramme est $[13;14[$.`, R`C'est aussi la **classe médiane** : $F$ passe de $0{,}333$ à $0{,}533$. Par interpolation, $\text{Me}\approx11+2\times\frac{0{,}5-0{,}333}{0{,}2}\approx12{,}67$ ha.`, {fig:'hist_viti', cap:'Histogramme en densité : la hauteur est n/amplitude'}]}],
  concl:R`$\bar x\approx12{,}26$ ha, $s\approx5{,}31$ ha. Classes inégales → raisonner en **densité**.`
},
{ id:'u-5', g:1, icon:'bars', title:"Jours d'absence de 50 salariés", tags:['TD1 · Ex. 5','Variable discrète','Quartiles, IQR'],
  idee:R`Variable discrète avec peu de valeurs : on fait le tableau des effectifs, puis tout se calcule à partir de lui.`,
  intro:[R`Nombre de journées d'absence des 50 salariés d'une entreprise sur une année :`,
    {tbl:{rh:false, r:[['2,4,4,7,6','4,5,2,4,4','4,3,5,5,4','3,4,3,5,8','5,9,3,5,1'],['4,0,6,6,6','7,5,4,3,4','4,4,1,8,4','7,3,2,1,2','1,3,11,7,3']]}},
    R`On sait que la médiane est 4, $Q_1=3$, $Q_3=5$ et le 9e décile $D_9=7$.`],
  qs:[{n:'1–2',t:R`Variable, type, population, taille.`},{n:'3',t:R`Tableau des effectifs et des fréquences.`},{n:'4–6',t:R`Moyenne ; mode, min, max ; variance et écart-type.`},{n:'7',t:R`Interpréter médiane, quartiles et $D_9$.`},{n:'8',t:R`Étendue et écart interquartile.`}],
  cours:['tableau','position','dispersion','tukey'],
  methode:[K('Compter', R`Effectif de chaque valeur de 0 à 11.`), K('Moyenne et variance', R`$\bar x=\frac1n\sum n_ix_i$ ; $s^2=\frac1n\sum n_ix_i^2-\bar x^2$.`), K('Interpréter', R`« 50 % des salariés ont au plus … jours ».`), K('Dispersion robuste', R`Étendue, $Q_3-Q_1$, moustaches.`)],
  corrige:[
    {q:'1 à 3', s:[1], b:[R`Variable : nombre de jours d'absence, quantitative **discrète**. Population : les 50 salariés de l'entreprise.`,
      {tbl:{h:['$x_i$',0,1,2,3,4,5,6,7,8,9,11], r:[['$n_i$',1,4,4,8,14,7,4,4,2,1,1],['$f_i$','0,02','0,08','0,08','0,16','0,28','0,14','0,08','0,08','0,04','0,02','0,02'],['$N_i$ cumulé',1,5,9,17,31,38,42,46,48,49,50]]}}]},
    {q:'4 à 6', s:[2], b:[R`$\bar x=\frac{215}{50}=4{,}3$ jours. Mode : **4** (14 salariés). Minimum 0, maximum 11.`, R`$\frac1n\sum n_ix_i^2=\frac{1161}{50}=23{,}22$, donc $s^2=23{,}22-4{,}3^2=4{,}73$ et $s\approx2{,}17$ jours.`]},
    {q:'7. Interprétation', s:[3], b:[R`Médiane 4 : la moitié des salariés a été absente **4 jours ou moins**. $Q_1=3$ : un quart a au plus 3 jours ; $Q_3=5$ : trois quarts ont au plus 5 jours. $D_9=7$ : 90 % des salariés ont au plus 7 jours (seuls 10 % dépassent 7 jours).`]},
    {q:'8. Étendue, IQR', s:[4], b:[R`Étendue $=11-0=11$. Écart interquartile $=5-3=2$ : la moitié centrale des salariés tient dans un intervalle de 2 jours.`, R`Moustaches : $3-1{,}5\times2=0$ et $5+3=8$ : les valeurs **9 et 11 sont atypiques**.`, {fig:'bat_abs', cap:'Diagramme en bâtons (variable discrète)'}, {fig:'box_abs', cap:'Boîte de Tukey : 9 et 11 sortent des moustaches'},
      {code:R`x <- c(2,4,4,7,6,4,5,2,4,4,4,3,5,5,4,3,4,3,5,8,5,9,3,5,1,
       4,0,6,6,6,7,5,4,3,4,4,4,1,8,4,7,3,2,1,2,1,3,11,7,3)
table(x); prop.table(table(x)); cumsum(table(x))
mean(x)                       # 4.3
mean((x-mean(x))^2)           # 4.73 (variance du cours, en 1/n)
quantile(x); quantile(x,0.9)  # 3, 4, 5 et 7
barplot(table(x)); boxplot(x)`}]}],
  concl:R`$\bar x=4{,}3$, mode 4, $s\approx2{,}17$, IQR $=2$ ; 9 et 11 jours sont atypiques.`
},
{ id:'u-6', g:1, icon:'terminal', title:'Prise en main de R avec FrenchCities', tags:['TP1','read.table','factor'],
  idee:R`Lire, vérifier, typer : 80 % des erreurs à l'examen viennent d'un fichier mal lu ou d'une variable qualitative laissée en numérique.`,
  intro:[R`Le jeu FrenchCities.csv décrit 32 villes françaises par 34 variables (CLIMAT codé 1 à 4, NO2, DENSITY, pluies mensuelles, TEMP, SUNSHINE, LATITUDE, LONGITUDE…). Importer le fichier, vérifier les dimensions, sélectionner des lignes et des colonnes, puis transformer CLIMAT en variable qualitative et faire son tableau d'effectifs.`], qs:[],
  cours:['rbase','types'],
  methode:[K('Importer', R`read.table avec header, sep, row.names.`), K('Vérifier', R`dim(), str(), names().`), K('Sélectionner', R`Colonnes, lignes, subset().`), K('Typer', R`as.factor() puis levels().`, R`Sans cela, summary() calcule la moyenne de CLIMAT, ce qui n'a aucun sens.`)],
  corrige:[{q:'Script', s:[1,2,3,4], b:[
    {code:R`Dataset <- read.table("FrenchCities.csv", header=TRUE, sep=";", row.names=1)
dim(Dataset)          # 32 34  -> 32 villes, 34 variables : OK
str(Dataset)          # types des variables
names(Dataset); row.names(Dataset)

Dataset$NO2           # une colonne (ou Dataset[,"NO2"], ou Dataset[,2])
Dataset[10:12,]       # lignes 10 à 12
Dataset[-c(1,4,7),]   # tout sauf les lignes 1, 4, 7
subset(Dataset, NO2>50)
Dataset["Brest",]     # une ville par son nom

Dataset$CLIMAT <- as.factor(Dataset$CLIMAT)
levels(Dataset$CLIMAT) <- c("CONT","MED","OCEAN","SEMI_OCEAN")
tab <- table(Dataset$CLIMAT); tab
prop.table(tab); addmargins(tab)
barplot(tab); pie(tab)`},
    {tbl:{h:['CLIMAT','CONT','MED','OCEAN','SEMI_OCEAN','Total'], r:[['Effectif',9,8,9,6,32]], cap:'Avec la ligne « Error » (climat 2) ; sans elle, MED passe à 7'}},
    R`Après as.factor, summary() donne des **effectifs** pour CLIMAT au lieu d'une moyenne. Pour une variable qualitative, on utilise barplot(as.matrix(tab), legend=TRUE) pour une barre empilée, ou pie().`]}],
  concl:R`Réflexe : read.table → dim/str → as.factor des codes → summary.`
},
{ id:'u-7', g:1, icon:'trend', title:'NO2 : ajouter 10, multiplier par 2, ajouter une valeur', tags:['TP1 · Exercice','Transformations affines','Robustesse'],
  idee:R`On vérifie sur des vraies données les propriétés de la moyenne et de l'écart-type, puis on voit que la médiane bouge très peu quand on ajoute une valeur.`,
  intro:[R`Calculer moyenne, écart-type, médiane et quartiles de NO2. Refaire en ajoutant 10 à la série, puis en la multipliant par 2, puis en ajoutant la valeur supplémentaire 25. Conclusion.`], qs:[],
  cours:['position','dispersion'],
  methode:[K('Calculer', R`mean, sd, median, quantile.`), K('Comparer', R`Ce qui bouge et ce qui ne bouge pas.`), K('Généraliser', R`$y=ax+b$ : moyenne $a\bar x+b$, écart-type $|a|s_x$.`)],
  corrige:[{q:'Résultats', s:[1,2,3], b:[
    {code:R`x <- Dataset$NO2
c(mean(x), sd(x), median(x)); quantile(x)
y <- x+10;     c(mean(y), sd(y), median(y))
y <- 2*x;      c(mean(y), sd(y), median(y))
y <- c(x,25);  c(mean(y), sd(y), median(y))`},
    {tbl:{h:['Série','Moyenne','Écart-type','Médiane'], r:[['NO2','29,68','10,92','28,75'],['NO2 + 10','39,68','10,92','38,75'],['2 × NO2','59,36','21,84','57,5'],['NO2 et 25','29,54','10,78','28,5']]}},
    R`**+10** : tous les indicateurs de position sont décalés de 10, la dispersion ne change pas. **×2** : position et dispersion sont multipliées par 2. **Ajout de 25** (valeur proche du centre) : la moyenne baisse un peu, la médiane passe de 28,75 à 28,5, l'écart-type diminue légèrement.`]}],
  concl:R`$\overline{ax+b}=a\bar x+b$ et $s_{ax+b}=|a|s_x$ ; la médiane se transforme de la même façon.`
},
{ id:'u-8', g:1, icon:'alert', title:'La ville « Error » : détecter et retirer un atypique', tags:['TP1 · Exercice','Boxplot','subset'],
  idee:R`Une « ville » à 0 °C de moyenne annuelle, c'est une erreur de saisie : la boîte de Tukey la repère tout de suite, et on la retire avant toute analyse.`,
  intro:[R`Tracer l'histogramme et la boîte de Tukey de TEMP. Une observation atypique apparaît : la ville « Error », seule à avoir une température moyenne nulle. La supprimer, recalculer les indicateurs et comparer.`], qs:[],
  cours:['tukey','rbase'],
  methode:[K('Repérer', R`boxplot() puis l'individu correspondant.`), K('Supprimer', R`subset(Dataset, TEMP>0).`), K('Comparer', R`Moyenne, écart-type, quartiles, boîtes.`)],
  corrige:[{q:'Résultats', s:[1,2,3], b:[
    {code:R`hist(Dataset$TEMP, main="Histogram of TEMP", xlab="TEMP", col="blue")
boxplot(Dataset$TEMP, main="Boxplot of TEMP", ylab="TEMP", col="grey")
Dataset0 <- Dataset                 # on garde une copie avec Error
Dataset  <- subset(Dataset, TEMP>0) # 31 villes
summary(Dataset0$TEMP); sd(Dataset0$TEMP)
summary(Dataset$TEMP);  sd(Dataset$TEMP)`},
    {tbl:{h:['TEMP','Min','$Q_1$','Médiane','Moyenne','$Q_3$','Max','Écart-type'], r:[['Avec Error (32)','0','10,49','11,20','11,48','13,39','15,28','2,74'],['Sans Error (31)','9,50','10,52','11,22','11,85','13,46','15,28','1,80']]}},
    R`La médiane et les quartiles ne bougent presque pas (indicateurs **robustes**) ; la moyenne remonte de 0,37 °C et l'écart-type chute de 2,74 à 1,80 (indicateurs **sensibles** aux valeurs extrêmes). Sans Error, plus aucun point ne sort des moustaches.`,
    {fig:'box_temp', cap:'Le point à 0 °C écrase la boîte de gauche'}]}],
  concl:R`Supprimer une **erreur** se justifie ; on vérifie avant/après avec summary() et boxplot().`
},
{ id:'u-9', g:1, icon:'filter', title:'Ensoleillement en 3 classes : estimer la moyenne', tags:['TP1 · Exercice','Discrétisation','Perte d\'information'],
  idee:R`Passer du quantitatif au qualitatif fait perdre l'information. Pour retrouver une moyenne approximative, on remplace chaque classe par son centre.`,
  intro:[R`On crée SUN : « PEU » si SUNSHINE $<1793$, « MODERE » entre 1793 et 2085, « TRES » au-delà. Proposer une méthode pour estimer la moyenne d'ensoleillement à partir de SUN seule.`], qs:[],
  cours:['classes'],
  methode:[K('Compter', R`Effectifs des trois classes.`), K('Bornes réalistes', R`Utiliser min et max observés comme bornes extrêmes.`), K('Moyenne pondérée des centres', R`$\bar x\approx\frac1n\sum n_ic_i$.`, R`Avec la borne 0 de hist(), le centre de la première classe vaut 896 h : absurde.`)],
  corrige:[{q:'Estimation', s:[1,2,3], b:[
    {code:R`SUN <- hist(Dataset$SUNSHINE, breaks=c(0,1793,2085,2917))$counts
SUN                                   # 7 16 8
barplot(SUN, names.arg=c("PEU","MODERE","TRES"))
range(Dataset$SUNSHINE)               # 1633 2917
centres <- c((1633+1793)/2, (1793+2085)/2, (2085+2917)/2)
sum(SUN*centres)/sum(SUN)             # 2033
mean(Dataset$SUNSHINE)                # 2068.7`},
    R`Centres : 1713, 1939 et 2501 h. Estimation : $\frac{7\times1713+16\times1939+8\times2501}{31}\approx2033$ h, contre **2068,7** h réellement : erreur d'environ 2 %. Avec la borne 0, on obtiendrait 1849 h (très mauvais).`]}],
  concl:R`Moyenne de données groupées = moyenne des centres pondérée par les effectifs, avec des bornes réalistes.`
},
{ id:'u-10', g:1, icon:'db', title:'WineQuality : 6 497 vins à décrire', tags:['TP1 · Exercice','Gros jeu de données','Variable dérivée'],
  idee:R`Même démarche que pour FrenchCities, mais avec 6 497 lignes : on vérifie la lecture, on type la couleur en factor, on regarde les boîtes, puis on crée une variable qualitative à partir d'un seuil.`,
  intro:[R`WineQuality.csv : vins rouges (codés 1) et blancs (codés 0) « Vinho Verde », décrits par des caractéristiques chimiques et un score de qualité entre 0 et 10.`],
  qs:[{n:'1',t:R`Combien de variables, d'observations ?`},{n:'2',t:R`Nature des variables ? Transformations ?`},{n:'3',t:R`Résumés numériques et graphiques ; valeurs aberrantes ?`},{n:'4',t:R`Créer QualSup = « SUP » si le score est supérieur à 8, « INF » sinon, et donner son tableau de contingence.`}],
  cours:['rbase','tukey','tableau'],
  methode:[K('Lire et vérifier', R`dim, str.`), K('Typer', R`color en factor ; quality est discrète (0 à 10).`), K('Explorer', R`summary, boxplot de chaque variable.`), K('Variable dérivée', R`ifelse() puis table().`)],
  corrige:[{q:'Script et résultats', s:[1,2,3,4], b:[
    {code:R`W <- read.table("WineQuality.csv", header=TRUE, sep=";")
dim(W)                       # 6497 13
str(W)
W$color <- factor(W$color, labels=c("blanc","rouge"))
table(W$color)               # 4898 blancs, 1599 rouges
table(W$quality)             # 3:30 4:216 5:2138 6:2836 7:1079 8:193 9:5
summary(W)
boxplot(W$residual.sugar); boxplot(scale(W[,1:11]), las=2)
W$QualSup <- ifelse(W$quality>8, "SUP", "INF")
table(W$QualSup)             # INF 6492, SUP 5`},
    R`13 variables, 6 497 vins. Les 11 variables chimiques sont quantitatives continues ; quality est quantitative discrète (on peut la traiter en ordinale) ; color est **qualitative** codée 0/1 : à transformer en factor.`,
    R`Valeurs extrêmes : sucre résiduel jusqu'à 65,8 g/L (médiane 3), dioxyde de soufre libre jusqu'à 289 (médiane 29), chlorures… Beaucoup de points hors moustaches : avec 6 497 vins, c'est normal pour des distributions asymétriques ; on ne supprime que ce qui est manifestement faux.`,
    R`QualSup : seulement **5 vins** ont une note $>8$ (tous notés 9). Le seuil « $>8$ » crée une modalité presque vide ; un seuil à 7 ($\ge7$ : 1 277 vins) serait plus exploitable.`]}],
  concl:R`dim/str, factor pour color, summary + boxplot, puis ifelse() pour une variable qualitative dérivée.`
},
{ id:'u-11', g:1, icon:'euro', title:'Salaires : moyenne contre médiane', tags:['TP1 · Exercice','Asymétrie','Déciles'],
  idee:R`Quelques cadres supérieurs très bien payés tirent la moyenne vers le haut : la médiane décrit mieux le salaire « typique ».`,
  intro:[R`SalariesData.csv : 130 salariés d'une entreprise à 3 sites (A, B, C), avec sexe, salaire annuel (k€), catégorie (CS cadre supérieur, CM cadre moyen, OE ouvrier-employé), âge et site.`],
  qs:[{n:'1',t:R`Salaire moyen et médian. Que signifie leur différence ?`},{n:'2',t:R`$Q_1$, $Q_3$, $D_1$, $D_9$.`},{n:'3',t:R`Lesquels mettre en avant lors d'une négociation salariale ?`},{n:'4',t:R`Effectifs et fréquences des catégories et des établissements, graphique adapté.`},{n:'5',t:R`Représenter salaire et âge. Est-ce adapté ?`},{n:'6',t:R`Regrouper en classes (5 au plus), recalculer la moyenne.`}],
  cours:['position','tableau','classes'],
  methode:[K('Position', R`mean, median, quantile(x, c(.1,.25,.75,.9)).`), K('Interpréter', R`Moyenne $\gg$ médiane → asymétrie à droite.`), K('Qualitatives', R`table, prop.table, barplot.`), K('Classes', R`cut() puis centres.`)],
  corrige:[
    {q:'1 à 3', s:[1,2], b:[
      {code:R`S <- read.table("SalariesData.csv", header=TRUE, sep=";")
s <- S$Salaire
mean(s); median(s)                  # 32.04 et 23
quantile(s, c(.1,.25,.5,.75,.9))    # 18 21 23 26 55.1`},
      R`Moyenne **32,0 k€**, médiane **23 k€** : la moitié des salariés gagne au plus 23 k€. L'écart vient d'une petite minorité de très hauts salaires (jusqu'à 140 k€) : distribution très **asymétrique à droite**.`,
      R`$D_1=18$, $Q_1=21$, $Q_3=26$, $D_9=55{,}1$ k€. 75 % des salariés gagnent au plus 26 k€.`,
      R`3) Les **salariés** ont intérêt à mettre en avant la médiane (et $Q_1$, $D_1$) : le salaire typique est bas. La **direction** mettra en avant la moyenne, gonflée par les cadres supérieurs. Le rapport $D_9/D_1\approx3$ résume les inégalités.`]},
    {q:'4. Catégories et sites', s:[3], b:[
      {tbl:{h:['','OE','CM','CS','','A','B','C'], r:[['Effectif',100,20,10,'',60,40,30],['Fréquence','76,9 %','15,4 %','7,7 %','','46,2 %','30,8 %','23,1 %']]}},
      R`Catégorie : qualitative ordinale → diagramme en bâtons/barres. Établissement : nominale → barres ou secteurs.`]},
    {q:'5–6. Salaire et âge', s:[4], b:[
      R`Diagramme en bâtons du salaire : beaucoup de valeurs différentes et un énorme trou entre 60 et 90 k€ : **peu lisible**. Un histogramme (classes) ou une boîte de Tukey est plus adapté.`, {fig:'bat_sal', cap:'Bâtons du salaire : la queue à droite saute aux yeux'},
      {code:R`cl <- cut(s, breaks=c(0,20,30,40,60,160), right=FALSE)
table(cl)   # [0,20):23 [20,30):82 [30,40):4 [40,60):10 [60,160):11`},
      R`Avec ces 5 classes et leurs centres (10, 25, 35, 50, 110) : $\bar x\approx\frac{23\times10+82\times25+4\times35+10\times50+11\times110}{130}=\frac{4130}{130}\approx31{,}8$ k€, contre 32,0 réellement. Le centre de la grande classe $[60;160[$ pèse beaucoup : les petites approximations s'y concentrent.`]}],
  concl:R`Distribution asymétrique → médiane et quartiles décrivent mieux ; la moyenne reste utile pour la masse salariale.`
},
/* ================= Ch. 2 : quanti × quanti ================= */
{ id:'q-ce1', g:2, ce:true, icon:'scatter', title:'Taille et poids de 10 enfants de 6 ans', tags:['Cours CM2','Régression','R²'],
  idee:R`L'exemple fil rouge du cours : on vérifie qu'il y a un lien (nuage allongé, $r$ proche de 1), on calcule la droite, puis la part de variance expliquée.`,
  intro:[{tbl:{h:['Enfant',1,2,3,4,5,6,7,8,9,10], r:[['Taille $x$',121,123,108,118,111,109,114,103,110,115],['Poids $y$',25,22,19,24,19,18,20,15,20,21]]}},
    R`Calculer $r$, la droite de régression du poids en fonction de la taille, la décomposition de la variance et $R^2$.`], qs:[],
  cours:['regression','correlation'],
  methode:[K('Moyennes, variances, covariance', R`$c_{xy}=\frac1n\sum x_iy_i-\bar x\bar y$.`), K('Corrélation', R`$r=\frac{c_{xy}}{s_xs_y}$.`), K('Droite', R`$\hat a=\frac{c_{xy}}{s_x^2}$, $\hat b=\bar y-\hat a\bar x$.`), K('Décomposition', R`$s^2_{\hat y}=r^2s_y^2$, $s_e^2=(1-r^2)s_y^2$.`)],
  corrige:[{q:'Calculs', s:[1,2,3,4], b:[
    {tbl:{h:['$\\bar x$','$\\bar y$','$s_x^2$','$s_y^2$','$c_{xy}$'], r:[['113,2','20,3','34,76','7,61','14,64']], rh:false, cap:'En $\\frac1n$ (le cours affiche 38,62 ; 8,46 ; 16,27 en $\\frac1{n-1}$ : même $r$, même droite)'}},
    R`$r=\dfrac{14{,}64}{\sqrt{34{,}76\times7{,}61}}=0{,}90$ : lien linéaire fort et positif.`,
    R`$\hat a=\dfrac{14{,}64}{34{,}76}=0{,}421$, $\hat b=20{,}3-0{,}421\times113{,}2=-27{,}38$ : **poids $=0{,}42\times$ taille $-27{,}38$**. Droite de $X$ en $Y$ : $x=1{,}92\,y+74{,}15$ (ce n'est pas la même droite).`,
    R`Décomposition : $s^2_{\hat y}=0{,}81\times7{,}61=6{,}17$ et $s^2_e=1{,}44$ ; $6{,}17+1{,}44=7{,}61$. $R^2=\frac{6{,}17}{7{,}61}=0{,}81$ : **81 %** de la variabilité des poids est expliquée par la taille.`,
    {fig:'sc_taille', cap:'Nuage et droite de régression'},
    {code:R`x <- c(121,123,108,118,111,109,114,103,110,115)
y <- c(25,22,19,24,19,18,20,15,20,21)
cor(x,y)                       # 0.90
m <- lm(y ~ x); m$coef         # -27.38  0.42
summary(m)$r.squared           # 0.81
plot(x,y); abline(m, col="red")`}]}],
  concl:R`$r=0{,}90$, poids $=0{,}42\,$taille$-27{,}38$, $R^2=0{,}81$.`
},
{ id:'q-1', g:2, icon:'compass', title:'Un peu de géométrie : covariance = produit scalaire', tags:['TP2 · Ex. 1','Produit scalaire','Démonstrations'],
  idee:R`Avec $\langle x,y\rangle=\frac1n\sum x_ky_k$, une série devient un vecteur de $\R^n$ : la covariance est un produit scalaire, l'écart-type une norme et $r$ un **cosinus**. Toutes les propriétés de la régression deviennent du Pythagore.`,
  intro:[R`Sur une population de taille $n$, on observe $x=(x_k)$ et $y=(y_k)$, de moyennes $\bar x$, $\bar y$ et variances $s_x^2$, $s_y^2$. On pose $\langle x,y\rangle=\frac1n\sum_{k=1}^nx_ky_k$ et on note $\mathbf 1=(1,\dots,1)$.`],
  qs:[{n:'1',t:R`Montrer que la covariance est le produit scalaire des vecteurs centrés $x-\bar x$ et $y-\bar y$. Exprimer $\langle x,y\rangle$ en fonction de $c_{xy}$ et des moyennes.`},{n:'2',t:R`Norme de $x-\bar x$, puis de $x$.`},{n:'3',t:R`Écrire $\bar x$ avec le produit scalaire.`},{n:'4–5',t:R`Que représente géométriquement $r_{xy}$ ? Et $r_{xy}=0$, $r_{xy}=\pm1$ ?`},{n:'6',t:R`Montrer : a) $\bar{\hat y}=\bar y$ ; b) les résidus sont de moyenne nulle ; c) les résidus sont non corrélés avec $x$.`},{n:'8',t:R`Montrer $s_y^2=s_E^2+s_R^2$ et $R^2=r_{xy}^2$.`}],
  cours:['correlation','regression'],
  methode:[K('Développer', R`Tout se ramène à $\frac1n\sum$ et à la bilinéarité.`), K('Interpréter', R`$\langle u,v\rangle=\|u\|\|v\|\cos\theta$.`), K('Orthogonalité', R`Montrer qu'un produit scalaire est nul.`), K('Pythagore', R`$y-\bar y=(\hat y-\bar y)+e$ avec deux termes orthogonaux.`)],
  corrige:[
    {q:'1 à 3', s:[1], b:[R`$\langle x-\bar x\mathbf1,y-\bar y\mathbf1\rangle=\frac1n\sum(x_k-\bar x)(y_k-\bar y)=c_{xy}$. En développant : $\langle x,y\rangle=c_{xy}+\bar x\bar y$.`, R`$\|x-\bar x\mathbf1\|^2=\frac1n\sum(x_k-\bar x)^2=s_x^2$, donc $\|x-\bar x\mathbf1\|=s_x$ ; et $\|x\|^2=s_x^2+\bar x^2$ (formule de König).`, R`$\bar x=\frac1n\sum x_k\cdot1=\langle x,\mathbf1\rangle$.`]},
    {q:'4–5. Interprétation', s:[2], b:[R`$r_{xy}=\dfrac{\langle x-\bar x\mathbf1,y-\bar y\mathbf1\rangle}{\|x-\bar x\mathbf1\|\,\|y-\bar y\mathbf1\|}=\cos\theta$, où $\theta$ est l'angle entre les vecteurs centrés.`, R`$r=0$ : vecteurs centrés **orthogonaux**. $r=\pm1$ : vecteurs **colinéaires** : $y-\bar y=\lambda(x-\bar x)$, tous les points sont sur une droite (pente $>0$ si $r=1$, $<0$ si $r=-1$).`]},
    {q:'6. Propriétés', s:[1,3], b:[R`a) $\hat y=\hat ax+\hat b\mathbf1$, donc $\langle\hat y,\mathbf1\rangle=\hat a\bar x+\hat b=\bar y$ (car $\hat b=\bar y-\hat a\bar x$).`, R`b) $\bar e=\langle y-\hat y,\mathbf1\rangle=\bar y-\bar y=0$.`, R`c) $e=(y-\bar y\mathbf1)-\hat a(x-\bar x\mathbf1)$, donc $c_{ex}=\langle e,x-\bar x\mathbf1\rangle=c_{xy}-\hat as_x^2=0$ puisque $\hat a=\frac{c_{xy}}{s_x^2}$. Le modèle a capté **toute** l'information linéaire de $x$.`]},
    {q:'8. Décomposition', s:[4], b:[R`$y-\bar y\mathbf1=\underbrace{\hat a(x-\bar x\mathbf1)}_{\hat y-\bar y\mathbf1}+e$, et ces deux vecteurs sont orthogonaux (question 6c). Par Pythagore : $s_y^2=s_E^2+s_R^2$ avec $s_E^2=\hat a^2s_x^2$.`, R`$R^2=\dfrac{s_E^2}{s_y^2}=\dfrac{c_{xy}^2}{s_x^4}\cdot\dfrac{s_x^2}{s_y^2}=\dfrac{c_{xy}^2}{s_x^2s_y^2}=r_{xy}^2$.`]}],
  concl:R`$c_{xy}=\langle x-\bar x,y-\bar y\rangle$, $s_x=\|x-\bar x\|$, $r=\cos\theta$ ; résidus $\perp$ $x$ ⇒ Pythagore ⇒ $R^2=r^2$.`
},
{ id:'q-2', g:2, icon:'trend', title:'Chômage en 1982 : offres et demandes d\'emploi', tags:['TP2 · Ex. 2','Calcul à la main','Prévision'],
  idee:R`Toutes les quantités sont données : on applique les formules. Le $r$ très proche de $-1$ dit que plus il y a d'offres, moins il y a de demandes.`,
  intro:[{tbl:{h:['Mois',1,2,3,4,5,6], r:[['Offres $x_i$',61,'66,7','75,8','78,6','82,8','87,2'],['Demandes $y_i$',2034,'2003,8','1964,5','1928,2','1885,3','1867,1']], cap:'En milliers, premier semestre 1982'}},
    R`On donne $\bar x=75{,}35$, $\bar y=1947{,}15$, $s_x^2=97{,}49$, $s_y^2=4329{,}14$, $c_{xy}=-639{,}90$.`],
  qs:[{n:'1',t:R`Coefficient de corrélation. Conclusion.`},{n:'2',t:R`Droite de régression.`},{n:'3',t:R`Prévision pour 61 milliers d'offres ; comparer à la demande réelle.`},{n:'4',t:R`Vérifier la décomposition de la variance ; coefficient de détermination.`}],
  cours:['correlation','regression'],
  methode:[K('r', R`$\frac{c_{xy}}{s_xs_y}$.`), K('Droite', R`$\hat a$, $\hat b$.`), K('Prévision et résidu', R`$\hat y(61)$ puis $y-\hat y$.`), K('Décomposition', R`$s^2_{\hat y}=\hat a^2s_x^2$.`, R`Ici les variances sont en $\frac1{n-1}$ ; c'est cohérent tant que tout est dans la même convention.`)],
  corrige:[{q:'Solution', s:[1,2,3,4], b:[
    R`1) $r=\dfrac{-639{,}90}{\sqrt{97{,}49\times4329{,}14}}=\dfrac{-639{,}90}{649{,}65}\approx-0{,}985$ : lien linéaire **très fort et négatif**.`,
    R`2) $\hat a=\dfrac{-639{,}90}{97{,}49}=-6{,}564$ et $\hat b=1947{,}15+6{,}564\times75{,}35=2441{,}7$ : $\hat y=-6{,}56\,x+2441{,}7$. Chaque millier d'offres en plus correspond à environ 6 560 demandes en moins.`,
    R`3) $\hat y(61)=2441{,}7-6{,}564\times61\approx2041{,}3$, pour une demande réelle de 2034 : résidu $-7{,}3$ (erreur de 0,4 %).`,
    R`4) $s^2_{\hat y}=6{,}564^2\times97{,}49\approx4200{,}2$ et $s^2_e=(1-r^2)s_y^2\approx128{,}9$ ; $4200{,}2+128{,}9=4329{,}1=s_y^2$. $R^2=r^2\approx0{,}970$ : 97 % de la variation des demandes est expliquée par les offres.`,
    {fig:'sc_chom82', cap:'Points presque alignés sur la droite'}]}],
  concl:R`$r=-0{,}985$, $\hat y=-6{,}56x+2441{,}7$, $R^2=0{,}97$.`
},
{ id:'q-3', g:2, icon:'scatter', title:'Dépenses d\'éducation en Europe : le pays atypique', tags:['TP2 · Ex. 3','lm()','Résidus standardisés'],
  idee:R`Un seul pays (« PaysMagique ») déforme complètement la droite. Les résidus standardisés le désignent ; sans lui, le $R^2$ passe de 0,52 à 0,93.`,
  intro:[R`DepensesEduData.csv recense les dépenses publiques d'éducation et le nombre d'élèves (milliers) de 26 « pays » (Eurostat 2008).`],
  qs:[{n:'1–3',t:R`Nuage de points, corrélation, droite de régression tracée sur le nuage.`},{n:'4',t:R`Vérifier les hypothèses sur les résidus. Quel pays semble atypique ?`},{n:'5–6',t:R`Le supprimer et recommencer. Quel pourcentage de variabilité est expliqué ? Valider le modèle.`},{n:'7',t:R`Budgets prédits pour 1000, 6000 et 9500 milliers d'élèves.`}],
  cours:['regression','residus'],
  methode:[K('Explorer', R`plot + text pour nommer les points.`), K('Modèle', R`lm, summary, abline.`), K('Résidus standardisés', R`rstandard vs fitted, lignes $\pm2$.`), K('Refaire sans l\'atypique', R`Comparer coefficients et $R^2$.`), K('Prévoir', R`predict(modele, newdata).`, R`Le nom de colonne de newdata doit être exactement celui du modèle (nbEleves).`)],
  corrige:[
    {q:'Script', s:[1,2,3,4,5], b:[{code:R`tab <- read.table("DepensesEduData.csv", header=TRUE, sep=";", dec=",")
plot(tab$nbEleves, tab$Depenses); text(tab$nbEleves, tab$Depenses, row.names(tab), cex=0.8)
cor(tab)                                  # 0.724
modele <- lm(Depenses ~ nbEleves, data=tab); summary(modele)
abline(modele$coef[1], modele$coef[2], col="red", lwd=2)
restd <- rstandard(modele)
plot(modele$fitted, restd, ylim=range(-2,2,restd)); abline(h=c(-2,2), col="red")
text(modele$fitted, restd, row.names(tab))

tab2 <- tab[row.names(tab)!="PaysMagique",]
modele2 <- lm(Depenses ~ nbEleves, data=tab2); summary(modele2)   # R2 = 0.933
newx <- data.frame(nbEleves=c(1000,6000,9500))
predict(modele2, newdata=newx)`}]},
    {q:'1 à 4. Avec les 26 pays', s:[1,2,3], b:[R`$r=0{,}724$ ; droite $\widehat{\text{Dép}}=3{,}125\,\text{nbEleves}+10\,250$, $R^2=0{,}52$.`, R`Résidus standardisés : **PaysMagique** est à $-4{,}56$ (35 millions d'élèves pour seulement 62 milliards de dépenses). Il tire la droite vers le bas à droite ; Allemagne ($+2{,}43$) et France ($+2{,}18$) sortent au-dessus parce que la droite est faussée.`, {fig:'sc_edu', cap:'Avec PaysMagique : la droite (rouge) est aplatie'}, {fig:'res_edu', cap:'Résidus standardisés du premier modèle'}]},
    {q:'5–6. Sans PaysMagique', s:[4], b:[R`$\widehat{\text{Dép}}=7{,}154\,\text{nbEleves}-2094$, $R^2=0{,}933$ : **93 %** de la variabilité des dépenses est expliquée par le nombre d'élèves. La pente est plus de deux fois plus forte.`, R`Résidus : tous dans $[-2;2]$ sauf la **Pologne** ($-3{,}82$), qui dépense nettement moins que prévu pour son nombre d'élèves (la Roumanie est limite, $-1{,}97$). Pas de forme particulière ailleurs : modèle acceptable, à condition de signaler la Pologne (sans elle, $R^2=0{,}976$).`, {fig:'sc_edu2', cap:'Sans PaysMagique'}, {fig:'res_edu2', cap:'La Pologne reste en dessous de −2'}]},
    {q:'7. Prévisions', s:[5], b:[{tbl:{h:['Élèves (milliers)',1000,6000,9500], r:[['Budget prédit','5 060','40 828','65 866']], cap:'Modèle sans PaysMagique, unité du fichier (millions d\'euros)'}}, R`Le code du TP utilise $6500$ et $9000$ : on obtient alors 44 405 et 62 289.`]}],
  concl:R`Un point aberrant peut diviser le $R^2$ par deux : toujours regarder rstandard() et refaire le modèle sans lui.`
},
{ id:'q-4', g:2, icon:'trend', title:'Prix et quantités commandées : passer en log-log', tags:['TP2 · Ex. 4','Transformation','Élasticité'],
  idee:R`Le nuage est **courbé** : une droite donne un $r$ correct (−0,87) mais des résidus structurés et des prévisions négatives. En passant aux logarithmes, le nuage devient une droite quasi parfaite.`,
  intro:[{tbl:{h:['Prix $x$ (€)',95,130,148,210,250,330], r:[['Quantité $y$',104,58,42,12,8,5]]}}],
  qs:[{n:'1–4',t:R`Nuage, $r$, droite de $Y$ en $X$, pourcentage de variation expliqué.`},{n:'5',t:R`Résidus : vérifier les hypothèses. Conclusion.`},{n:'6',t:R`On pose $u=\log x$, $v=\log y$. Relation entre $u$ et $v$ ?`},{n:'7–10',t:R`$r_{uv}$, droite de $v$ sur $u$, $R^2$, validation.`},{n:'11',t:R`Quantité commandée pour un prix de 75 €.`}],
  cours:['correlation','residus','transfo'],
  methode:[K('Modèle linéaire', R`lm(Vente ~ Prix).`), K('Lire les résidus', R`Signes et forme.`), K('Transformer', R`$v=\ln y$, $u=\ln x$ : $y=Ax^b\iff v=\ln A+bu$.`), K('Revenir à y', R`$\hat y=e^{\hat v}$.`)],
  corrige:[
    {q:'1 à 5. Modèle linéaire', s:[1,2], b:[R`$r=-0{,}869$ ; $\hat y=-0{,}385\,x+112{,}7$ ; $R^2=0{,}754$.`, R`Résidus : $+27{,}8$ ; $-4{,}7$ ; $-13{,}8$ ; $-20{,}0$ ; $-8{,}6$ ; $+19{,}2$. Positifs aux extrémités, négatifs au milieu : forme en **U**, les résidus ne sont pas du bruit. Pire : à 330 € la droite prévoit $-14$ commandes. **Modèle rejeté.**`, {fig:'sc_cmd', cap:'Le nuage est courbé : la droite passe mal'}]},
    {q:'6 à 10. Modèle log-log', s:[3], b:[R`6) $v=\ln y$ et $u=\ln x$ : une relation $y=Ax^b$ devient $v=\ln A+b\,u$, **affine**.`, R`7–8) $r_{uv}=-0{,}992$ ; $\hat v=-2{,}624\,u+16{,}70$.`, R`9) $R^2=0{,}984$ : 98,4 % de la variation de $\ln y$ est expliquée.`, R`10) Résidus : $-0{,}10$ ; $+0{,}13$ ; $+0{,}15$ ; $-0{,}18$ ; $-0{,}13$ ; $+0{,}13$ : petits, signes alternés, pas de forme ; résidus standardisés dans $[-1{,}2;1{,}1]$. **Modèle validé.**`, {fig:'sc_cmd_log', cap:'En log-log, les points sont alignés'},
      R`Interprétation : $y=e^{16{,}70}x^{-2{,}62}\approx1{,}79\times10^7\,x^{-2{,}62}$. L'exposant est une **élasticité** : $+1$ % de prix fait baisser la quantité d'environ 2,6 %.`]},
    {q:'11. Prix de 75 €', s:[4], b:[R`$\hat v=16{,}70-2{,}624\ln75=5{,}369$, donc $\hat y=e^{5{,}369}\approx215$ unités.`, R`Attention : 75 € est **en dehors** de la plage observée (95 à 330 €) : c'est une extrapolation, à prendre avec prudence.`,
      {code:R`C <- read.table("Commandes.csv", header=TRUE, sep=";")
m1 <- lm(Vente ~ Prix, data=C); summary(m1); m1$residuals
m2 <- lm(log(Vente) ~ log(Prix), data=C); summary(m2)   # pente -2.624, R2 0.984
rstandard(m2)
exp(predict(m2, data.frame(Prix=75)))                     # 214.6`}]}],
  concl:R`Nuage courbé + résidus en U → transformer. Ici $y\approx1{,}79\cdot10^7\,x^{-2{,}62}$, $R^2=0{,}98$, environ 215 unités à 75 €.`
},
/* ================= Ch. 3 : quanti × quali ================= */
{ id:'m-ce1', g:3, ce:true, icon:'users', title:'Taille selon le genre : variance inter et intra', tags:['Cours','Rapport de corrélation'],
  idee:R`On coupe la population en deux groupes (hommes, femmes). La variance totale se partage entre ce qui **sépare les groupes** (inter) et ce qui **reste à l'intérieur** (intra).`,
  intro:[{tbl:{h:['Genre','Effectif','Moyenne','Variance'], r:[['Hommes',23,'162,3','193,3'],['Femmes',35,'149,3','107,6'],['Total',58,'154,4','182,1']]}}, R`Calculer les variances intra et inter, vérifier la décomposition, calculer le rapport de corrélation.`], qs:[],
  cours:['rapportcor'],
  methode:[K('Intra', R`Moyenne pondérée des variances des groupes.`), K('Inter', R`Variance des moyennes de groupes, pondérée.`), K('Vérifier et conclure', R`intra + inter = totale ; $\eta^2=\frac{\text{inter}}{\text{totale}}$.`)],
  corrige:[{q:'Calculs', s:[1,2,3], b:[
    R`Intra : $\frac{23\times193{,}3+35\times107{,}6}{58}=\frac{4444{,}9+3765{,}1}{58}\approx141{,}5$.`,
    R`Inter : $\frac{23\,(162{,}3-154{,}4)^2+35\,(149{,}3-154{,}4)^2}{58}\approx\frac{1419{,}5+932{,}8}{58}\approx40{,}6$ (valeurs du cours, à l'arrondi près).`,
    R`$141{,}5+40{,}6=182{,}1$ ✓. $\eta^2=\frac{40{,}6}{182{,}1}\approx0{,}22$ : **22 %** de la variabilité de la taille est expliquée par le genre. Le reste (78 %) vient des différences à l'intérieur de chaque sexe.`]}],
  concl:R`$s^2=s^2_{\text{inter}}+s^2_{\text{intra}}$ ; $\eta^2=0{,}22$.`
},
{ id:'m-1', g:3, icon:'sigma', title:'Démontrer la décomposition de la variance', tags:['TD3 · Ex. 1','Démonstration'],
  idee:R`On insère la moyenne du groupe : $y_k-\bar y=(y_k-\bar y_i)+(\bar y_i-\bar y)$, on développe le carré, et le double produit s'annule parce que les écarts à la moyenne d'un groupe somment à 0.`,
  intro:[R`$x$ qualitative à $p$ modalités définissant des sous-populations $\Omega_1,\dots,\Omega_p$ disjointes de tailles $n_1,\dots,n_p$ ; $y$ quantitative. On note $\bar y_i$ et $s_i^2$ la moyenne et la variance de $y$ sur $\Omega_i$.`],
  qs:[{n:'1',t:R`Montrer que $\bar y=\frac1n\sum_{i=1}^pn_i\bar y_i$.`},{n:'2',t:R`Montrer $s_y^2=\frac1n\sum n_i(\bar y_i-\bar y)^2+\frac1n\sum n_is_i^2=s_E^2+s_R^2$. À quoi correspondent $s_E^2$ et $s_R^2$ ?`},{n:'3',t:R`On pose $S_{y/x}=\frac{s_E^2}{s_y^2}$. Encadrer $S_{y/x}$ ; que signifient $S=0$ et $S=1$ ?`},{n:'4',t:R`Que se passe-t-il si $n=p$ ?`}],
  cours:['rapportcor'],
  methode:[K('Regrouper la somme par groupe', R`$\sum_{k=1}^n=\sum_{i=1}^p\sum_{k\in\Omega_i}$.`), K('Insérer la moyenne du groupe', R`Développer $(a+b)^2$.`), K('Annuler le double produit', R`$\sum_{k\in\Omega_i}(y_k-\bar y_i)=0$.`), K('Interpréter les cas limites', R`$s_R^2=0$ ou $s_E^2=0$.`)],
  corrige:[{q:'Démonstration', s:[1,2,3,4], b:[
    R`1) $\bar y=\frac1n\sum_k y_k=\frac1n\sum_i\sum_{k\in\Omega_i}y_k=\frac1n\sum_in_i\bar y_i$.`,
    R`2) $ns_y^2=\sum_i\sum_{k\in\Omega_i}\big[(y_k-\bar y_i)+(\bar y_i-\bar y)\big]^2=\sum_i\sum_{k\in\Omega_i}(y_k-\bar y_i)^2+\sum_in_i(\bar y_i-\bar y)^2+2\sum_i(\bar y_i-\bar y)\underbrace{\sum_{k\in\Omega_i}(y_k-\bar y_i)}_{=0}$.`,
    R`Or $\sum_{k\in\Omega_i}(y_k-\bar y_i)^2=n_is_i^2$, d'où le résultat. $s_E^2$ (inter) est la variance **expliquée** par $x$ (celle des moyennes de groupes) ; $s_R^2$ (intra) est la variance **résiduelle** (à l'intérieur des groupes).`,
    R`3) $0\le S_{y/x}\le1$. $S=0$ : toutes les moyennes de groupe sont égales à $\bar y$, $x$ n'explique rien. $S=1$ : $s_R^2=0$, dans chaque groupe $y$ est constant : $y$ est entièrement déterminé par $x$.`,
    R`4) Si $n=p$, chaque groupe contient un seul individu : $s_i^2=0$, donc $S=1$ **automatiquement**, sans que cela prouve quoi que ce soit (autant de modalités que d'individus). Le rapport n'a de sens que si les groupes sont assez peuplés.`]}],
  concl:R`$s^2_y=s^2_{\text{inter}}+s^2_{\text{intra}}$ grâce à $\sum_{k\in\Omega_i}(y_k-\bar y_i)=0$.`
},
{ id:'m-2', g:3, icon:'euro', title:'Salaires par catégorie et par site', tags:['TD3 · Ex. 2','boxplot(y ~ x)','η²'],
  idee:R`Les boîtes par catégorie sont complètement séparées : la catégorie explique presque tout le salaire. Par site, les boîtes se superposent : le site n'explique presque rien.`,
  intro:[R`Fichier des 130 salariés (sexe, salaire, catégorie CS/CM/OE, âge, établissement A/B/C).`],
  qs:[{n:'1–2',t:R`Boîtes de Tukey du salaire par catégorie. Y a-t-il une différence ? La justifier par un indicateur numérique.`},{n:'3',t:R`Même étude pour âge × catégorie et âge × établissement.`},{n:'4',t:R`Boîtes du salaire par établissement. Est-il pertinent de calculer le rapport de corrélation ?`}],
  cours:['rapportcor','tukey'],
  methode:[K('Boîtes parallèles', R`boxplot(Salaire ~ Categorie, data=S).`), K('Moyennes et variances par groupe', R`tapply().`), K('Rapport de corrélation', R`$\eta^2=\frac{\text{inter}}{\text{totale}}$ (variances en $\frac1n$).`), K('Critiquer', R`Valeurs extrêmes, effectifs, effet de structure.`)],
  corrige:[
    {q:'Script', s:[1,2,3], b:[{code:R`S <- read.table("SalariesData.csv", header=TRUE, sep=";", stringsAsFactors=TRUE)
boxplot(Salaire ~ Categorie, data=S)
eta2 <- function(y, g){
  m <- mean(y); n <- length(y)
  inter <- sum(tapply(y, g, function(z) length(z)*(mean(z)-m)^2))/n
  inter / mean((y-m)^2)
}
eta2(S$Salaire, S$Categorie)        # 0.952
eta2(S$Age, S$Categorie)            # 0.468
eta2(S$Age, S$Etablissement)        # 0.016
eta2(S$Salaire, S$Etablissement)    # 0.017`}]},
    {q:'1–2. Salaire × catégorie', s:[1,2,3], b:[{tbl:{h:['Catégorie','Effectif','Moyenne','Variance'], r:[['OE',100,'21,7','5,98'],['CM',20,'41,4','128,9'],['CS',10,'116,4','105,2'],['Total',130,'32,0','675,2']]}},
      R`Inter $=642{,}7$, intra $=32{,}5$, $\eta^2=\frac{642{,}7}{675{,}2}\approx0{,}95$ : **95 %** de la variabilité des salaires est expliquée par la catégorie. Lien très fort.`, {fig:'box_sal_cat', cap:'Trois boîtes disjointes'}]},
    {q:'3. Âge', s:[3], b:[R`Âge × catégorie : moyennes 28,8 (OE), 45,8 (CM), 52,1 (CS) ; $\eta^2=0{,}47$ : lien **moyen** (les cadres sont plus âgés).`, {fig:'box_age_cat'}, R`Âge × établissement : moyennes 33,0 (A), 31,6 (B), 35,7 (C) ; $\eta^2=0{,}016$ : **aucun lien**.`]},
    {q:'4. Salaire × établissement', s:[4], b:[{fig:'box_sal_etab', cap:'Boîtes presque identiques, valeurs extrêmes partout'}, R`Médianes 22 ; 21,5 ; 24 k€ et $\eta^2=0{,}017$. Le calcul est **peu pertinent** : les distributions sont très asymétriques, avec des valeurs extrêmes (les CS) qui dominent la variance, et la moyenne plus élevée de C (38,1 k€) vient surtout de sa composition (4 CS sur 30). Mieux vaut comparer les médianes, ou les salaires **à catégorie égale**.`]}],
  concl:R`Catégorie : $\eta^2=0{,}95$ ; site : $\eta^2\approx0{,}02$, et sur des séries aussi asymétriques, les boîtes parlent mieux que $\eta^2$.`
},
{ id:'m-3', g:3, icon:'users', title:'Étudiants du supérieur par sexe en Europe', tags:['TD3 · Ex. 3','Effet taille','Taux pour 1000'],
  idee:R`En nombre brut, la variabilité vient surtout de la **taille des pays** (la Turquie contre le Liechtenstein) : le sexe n'explique rien. Ramené à la population, on voit enfin l'effet du sexe.`,
  intro:[R`EnsSuperieur : nombre d'étudiants hommes et femmes (1er et 2e cycles) et population totale de 33 pays (Eurostat 2008). Illustrer et commenter, d'abord en nombre d'étudiants, puis en taux pour 1000 habitants.`], qs:[],
  cours:['rapportcor'],
  methode:[K('Mettre en forme', R`Une variable quantitative (nombre ou taux) et une qualitative (sexe), $2\times33$ observations.`), K('Boîtes et η²', R`Sur les nombres, puis sur les taux.`), K('Exploiter l\'appariement', R`Comparer F et H **dans chaque pays**.`)],
  corrige:[{q:'Analyse', s:[1,2,3], b:[
    {code:R`E <- read.table("EnsSuperieurData.csv", header=TRUE, sep=";", row.names=1, check.names=FALSE)
E[] <- lapply(E, function(z) as.numeric(gsub("[^0-9]", "", z)))  # "180 609" -> 180609
E$tH <- 1000*E$Homme/E[,3];  E$tF <- 1000*E$Femme/E[,3]
y <- c(E$Homme, E$Femme); g <- factor(rep(c("H","F"), each=nrow(E)))
boxplot(y ~ g); eta2(y, g)                    # 0.004
boxplot(c(E$tH,E$tF) ~ g); eta2(c(E$tH,E$tF), g)  # 0.12
sum(E$Femme > E$Homme)                        # 27 pays sur 33`},
    R`En nombres : $\eta^2\approx0{,}004$. La variance est écrasée par les écarts de taille entre pays ; le sexe semble ne rien expliquer.`,
    R`En taux pour 1000 habitants : femmes **22,5 ‰** en moyenne contre **17,7 ‰** pour les hommes, $\eta^2\approx0{,}12$ : le sexe explique 12 % de la variabilité ; le reste vient des différences entre pays (Luxembourg 3 ‰, Lituanie ou Lettonie plus de 36 ‰ chez les femmes).`,
    R`Pays par pays : **27 pays sur 33** comptent plus d'étudiantes ; au total 53,9 % de femmes. Exceptions : Turquie (43 %), Liechtenstein (33 %), Luxembourg, Chypre, Suisse et Allemagne (proches de 50 %).`]}],
  concl:R`Comparer des groupes de tailles différentes : ramener à un **taux**. Les femmes sont majoritaires dans le supérieur dans la plupart des pays.`
},
/* ================= Ch. 4 : quali × quali ================= */
{ id:'c-ce1', g:4, ce:true, icon:'grid', title:'Couleur des yeux et des cheveux (100 personnes)', tags:['Cours','Profils','Khi-deux'],
  idee:R`Les profils lignes sont presque identiques au profil moyen : pas de lien. Le $\chi^2$ le confirme, et l'exemple modifié montre qu'un écart visuel n'est pas forcément significatif.`,
  intro:[{tbl:{h:['Yeux \\ cheveux','bruns','châtains','roux','blonds','Total'], r:[['bleus',11,10,1,8,30],['verts',5,8,1,4,18],['marrons',16,22,2,12,52],['Total',32,40,4,24,100]]}}, R`Profils lignes, tableau théorique, distance du $\chi^2$.`], qs:[],
  cours:['profils','chi2'],
  methode:[K('Profils lignes', R`Diviser chaque ligne par son total.`), K('Théorique', R`$t_{ij}=\frac{n_{i\cdot}n_{\cdot j}}{n}$.`), K('Khi-deux', R`Somme des $\frac{(n-t)^2}{t}$, ddl $=2\times3=6$.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[
    {fig:'prof_yeux', cap:'Profils lignes : la répartition des cheveux est la même quelle que soit la couleur des yeux'},
    {tbl:{h:['Théorique','bruns','châtains','roux','blonds'], r:[['bleus','9,6','12','1,2','7,2'],['verts','5,76','7,2','0,72','4,32'],['marrons','16,64','20,8','2,08','12,48']]}},
    R`$\chi^2\approx1{,}10$, ddl $=6$, seuil $12{,}59$ : **indépendance**. Attention, la colonne roux a des effectifs théoriques $<5$ : il faudrait la regrouper avec une autre.`,
    R`Exemple modifié du cours (bleus 8,10,1,8 ; verts 3,10,2,4 ; marrons 21,20,1,12) : les profils semblent différer, mais $\chi^2\approx6{,}49<12{,}59$ : sur 100 personnes, l'écart n'est **pas suffisant** pour conclure à un lien.`]}],
  concl:R`Profils ≈ profil moyen et $\chi^2<$ seuil : variables indépendantes.`
},
{ id:'c-1', g:4, icon:'grid', title:'Niveau de diplôme selon le sexe', tags:['TD4 · Ex. 1','Profils','Khi-deux'],
  idee:R`Petit tableau $3\times2$ : on fait tout à la main. Les profils s'écartent un peu (plus de femmes à Bac+5, plus d'hommes à Bac+8) mais sur des effectifs trop faibles pour être significatifs.`,
  intro:[{tbl:{h:['X \\ Y','F','H'], r:[['Bac+3',45,49],['Bac+5',16,11],['Bac+8',4,6]]}}],
  qs:[{n:'1',t:R`Quels calculs sont possibles ? Tableau complet avec marges. Que représentent $n_{3\bullet}$ et $n_{\bullet1}$ ?`},{n:'2–3',t:R`Fréquences observées, profils lignes et colonnes.`},{n:'4',t:R`Interpréter $f_{31}$, $f_{3|1}$, $f_{1|3}$, $f_{3\bullet}$, $f_{\bullet1}$.`},{n:'5–6',t:R`Comparer profils et profils moyens.`},{n:'7',t:R`Distance du khi-deux.`}],
  cours:['profils','chi2'],
  methode:[K('Marges', R`Totaux de lignes et colonnes.`), K('Fréquences et profils', R`$\div n$, $\div n_{i\bullet}$, $\div n_{\bullet j}$.`), K('Phrases', R`Toujours dire « parmi … ».`), K('Khi-deux', R`ddl $=(3-1)(2-1)=2$, seuil $5{,}99$.`)],
  corrige:[
    {q:'1 à 3', s:[1,2], b:[R`Variables qualitatives : seuls des **effectifs et fréquences** ont un sens.`,
      {tbl:{h:['','F','H','Total'], r:[['Bac+3',45,49,94],['Bac+5',16,11,27],['Bac+8',4,6,10],['Total',65,66,131]]}},
      R`$n_{3\bullet}=10$ : nombre de salariés Bac+8. $n_{\bullet1}=65$ : nombre de femmes.`,
      {tbl:{h:['Fréquences','F','H','Total'], r:[['Bac+3','0,344','0,374','0,718'],['Bac+5','0,122','0,084','0,206'],['Bac+8','0,031','0,046','0,076'],['Total','0,496','0,504','1']]}},
      {fig:'prof_dipl_l', cap:'Profils lignes (répartition F/H par diplôme)'}, {fig:'prof_dipl_c', cap:'Profils colonnes (répartition des diplômes par sexe)'}]},
    {q:'4. Phrases', s:[3], b:[R`$f_{31}=\frac4{131}=3{,}1$ % des salariés sont des femmes Bac+8. $f_{3|1}=\frac4{65}=6{,}2$ % **des femmes** sont Bac+8. $f_{1|3}=\frac4{10}=40$ % **des Bac+8** sont des femmes. $f_{3\bullet}=7{,}6$ % des salariés sont Bac+8. $f_{\bullet1}=49{,}6$ % des salariés sont des femmes.`]},
    {q:'5 à 7', s:[2,4], b:[R`Profils lignes à comparer au profil moyen $(49{,}6\ \%;50{,}4\ \%)$ : Bac+3 très proche (47,9/52,1) ; Bac+5 plus féminin (59,3 % de F) ; Bac+8 plus masculin (40 % de F). Profils colonnes : à comparer à $(71{,}8;20{,}6;7{,}6)$ : les femmes sont un peu plus souvent Bac+5 (24,6 % contre 16,7 % des hommes).`,
      {tbl:{h:['Théorique','F','H'], r:[['Bac+3','46,64','47,36'],['Bac+5','13,40','13,60'],['Bac+8','4,96','5,04']]}},
      R`$\chi^2=\frac{(45-46{,}64)^2}{46{,}64}+\dots\approx1{,}49<5{,}99$ : **pas de lien significatif** entre diplôme et sexe. (Effectifs théoriques de Bac+8 juste autour de 5 : le test est à la limite de validité.)`,
      {code:R`M <- matrix(c(45,16,4,49,11,6), 3, dimnames=list(c("Bac+3","Bac+5","Bac+8"), c("F","H")))
addmargins(M); prop.table(M); prop.table(M,1); prop.table(M,2)
chisq.test(M, correct=FALSE)        # X-squared = 1.49, df = 2`}]}],
  concl:R`$\chi^2=1{,}49<5{,}99$ : diplôme et sexe indépendants ici, malgré de petits écarts de profils.`
},
{ id:'c-2', g:4, icon:'grid', title:'Durée du chômage selon l\'âge (et le sexe)', tags:['TD4 · Ex. 2','Grand khi-deux','Contributions'],
  idee:R`Ici le $\chi^2$ explose (182 pour un seuil de 12,6) : le lien est massif. Les **contributions** des cases disent où : les jeunes sont sur-représentés au chômage court, les 50 ans et plus au chômage de 2 ans et plus.`,
  intro:[R`Chômeurs (BIT) en mars 1997, en milliers, selon l'âge et l'ancienneté de chômage (INSEE), tous sexes confondus (on écarte la ligne « non renseigné ») :`,
    {tbl:{h:['Ancienneté \\ âge','15–24','25–49','50 et +','Total'], r:[['< 3 mois','136,0','364,9','41,3','542,2'],['3 mois à 1 an','307,2','787,0','107,9','1202,1'],['1 à 2 ans','83,2','413,7','97,7','594,6'],['2 ans et +','47,2','427,4','155,2','629,8'],['Total','573,6','1993,0','402,1','2968,7']]}}],
  qs:[{n:'1',t:R`Établir que l'âge et la durée de chômage sont fortement liés.`},{n:'2',t:R`Profils lignes : quelles durées s'écartent le plus du profil moyen ?`},{n:'3',t:R`Profils colonnes : quels âges s'écartent le plus ?`},{n:'4',t:R`Même étude par sexe.`}],
  cours:['profils','chi2'],
  methode:[K('Khi-deux', R`ddl $=3\times2=6$, seuil $12{,}59$.`), K('Contributions', R`Repérer les plus grands $\frac{(n-t)^2}{t}$ et le signe de $n-t$.`), K('Profils', R`Comparer chaque profil au profil moyen.`), K('Par sexe', R`Refaire sur chaque tableau.`)],
  corrige:[
    {q:'1. Lien', s:[1,2], b:[R`$\chi^2\approx182{,}4$ pour 6 ddl (seuil 12,59) : lien **très fort** (en effectifs : milliers de personnes).`,
      {tbl:{h:['Contribution','15–24','25–49','50 et +'], r:[['< 3 mois','9,3 (+)','0,0','14,1 (−)'],['3 mois à 1 an','24,2 (+)','0,5','18,5 (−)'],['1 à 2 ans','8,7 (−)','0,5','3,7 (+)'],['2 ans et +','**45,6 (−)**','0,0','**57,3 (+)**']], cap:'Le signe indique observé > ou < théorique'}},
      R`Les 25–49 ans contribuent presque nul : ils suivent le profil moyen. Tout le lien vient des **extrêmes d'âge**.`]},
    {q:'2–3. Profils', s:[3], b:[{fig:'prof_chom_l', cap:'Profils lignes : répartition par âge selon la durée'}, R`Durée « 2 ans et plus » : 24,6 % de 50 ans et plus contre 13,5 % en moyenne, et seulement 7,5 % de jeunes contre 19,3 %. C'est la modalité qui s'écarte le plus, suivie de « 1 à 2 ans ».`,
      {fig:'prof_chom_c', cap:'Profils colonnes : répartition des durées selon l\'âge'}, R`Âge : les **50 ans et plus** s'écartent le plus (38,6 % au chômage depuis 2 ans et plus, contre 21,2 % en moyenne) ; les **15–24 ans** aussi, dans l'autre sens (53,6 % entre 3 mois et 1 an, 8,2 % seulement au-delà de 2 ans).`]},
    {q:'4. Par sexe', s:[4], b:[R`Hommes : $\chi^2\approx93{,}3$ ; femmes : $\chi^2\approx93{,}0$ (6 ddl) : même conclusion pour chaque sexe, même structure (chômage long des 50 ans et plus). Différence : chez les femmes, les 25–49 ans sont plus touchées par le chômage long (23,4 % au-delà de 2 ans contre 19,3 % chez les hommes).`,
      {code:R`A <- matrix(c(136,307.2,83.2,47.2, 364.9,787,413.7,427.4, 41.3,107.9,97.7,155.2), 4,
            dimnames=list(c("<3m","3m-1an","1-2ans","2ans+"), c("15-24","25-49","50+")))
ch <- chisq.test(A); ch$statistic       # 182.4
round((A-ch$expected)^2/ch$expected,1)  # contributions
round(100*prop.table(A,1),1); round(100*prop.table(A,2),1)`}]}],
  concl:R`$\chi^2=182\gg12{,}6$ : lien fort, porté par les jeunes (chômage court) et les 50 ans et plus (chômage long).`
},
{ id:'c-3', g:4, icon:'eye', title:'Lenses : recommandation selon l\'âge, avec R', tags:['TD4 · Ex. 3','prop.table','Effectifs < 5'],
  idee:R`24 patients seulement : tous les effectifs théoriques des modalités hard et soft sont sous 5. Le $\chi^2$ est faible et, de toute façon, peu fiable : il faut regrouper.`,
  intro:[R`Jeu Lenses : 24 patients, 5 variables qualitatives (Age, Prescription, Astigmatic, Tears, Recommendation hard/soft/none). Étudier le lien entre Recommendation et Age (tableau de contingence, profils lignes et colonnes avec graphiques, tableau théorique, $\chi^2$, conclusion).`], qs:[],
  cours:['profils','chi2','rbase'],
  methode:[K('Tableau', R`table(Age, Recommendation), addmargins.`), K('Profils', R`prop.table(tab,1) ; rowSums = 1 ; barplot.`), K('Théorique et khi-deux', R`À la main puis chisq.test.`, R`Vérifier les effectifs théoriques avant de conclure.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[
    {code:R`L <- read.table("lenses.txt", header=TRUE, stringsAsFactors=TRUE)
tab <- table(L$Age, L$Recommendation); addmargins(tab)
P <- prop.table(tab, 1); rowSums(P)         # profils lignes, sommes = 1
barplot(t(P), legend=TRUE)                   # un bâton empilé par âge
barplot(t(rbind(P, Moyen=prop.table(table(L$Recommendation)))), legend=TRUE)
prop.table(tab, 2)                           # profils colonnes
theo <- outer(rowSums(tab), colSums(tab))/sum(tab); theo
sum((tab-theo)^2/theo)                       # 1.3`},
    {tbl:{h:['','hard','none','soft','Total'], r:[['pre-presbyopic',1,5,2,8],['presbyopic',1,6,1,8],['young',2,4,2,8],['Total',4,15,5,24]], cap:'Le fichier contient 3 âges (8 patients chacun)'}},
    {fig:'prof_lens_l', cap:'Profils lignes et profil moyen'},
    R`Les jeunes reçoivent un peu plus souvent des lentilles (50 % contre 37,5 % en moyenne), les presbytes un peu moins (25 %). Tableau théorique : $1{,}33$ / $5$ / $1{,}67$ sur chaque ligne.`,
    R`$\chi^2=1{,}3$, ddl $=4$, seuil $9{,}49$ : **pas de lien mis en évidence**. Mais les effectifs théoriques de hard et soft sont $<5$ : en regroupant hard + soft en « lentilles », $\chi^2\approx1{,}07$ pour 2 ddl (seuil 5,99), même conclusion. Avec 24 individus, on ne peut pas conclure grand-chose.`]}],
  concl:R`Pas de lien détecté ; échantillon trop petit pour un test fiable.`
}
];
var CHS = {id:'stats', label:'Uni- et bivariée', short:'Uni/bivariée', home:'accueil-stats', EX:EXS, GROUPS:GS,
  kicker:'Partie I',
  title:'Statistique uni- et bivariée, exercice par exercice',
  sub:'Les TD et TP des chapitres 1 à 4 et les exemples du cours : description d\'une variable, régression, rapport de corrélation, profils et khi-deux. Chaque corrigé donne les calculs et le code R à taper à l\'examen.'};
