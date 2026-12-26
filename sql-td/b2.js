/* =========================================================
   BASES DE DONNÉES — Partie II : SQL
   ========================================================= */
Object.assign(C, {
  q_sel:{k:'SELECT', t:R`Structure d'une requête`, b:[
    R`Ordre d'écriture : {{SELECT}} … {{FROM}} … {{WHERE}} … {{GROUP BY}} … {{HAVING}} … {{ORDER BY}}.`,
    R`Ordre logique d'exécution : FROM (et jointures) → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY. Conséquence : un alias défini dans SELECT n'est pas utilisable dans WHERE.`,
    R`Conditions : {{=}}, {{<>}}, {{<}}, {{BETWEEN a AND b}} (bornes comprises), {{IN (…)}}, {{LIKE}} ({{%}} : n'importe quelle suite, {{_}} : exactement un caractère), {{IS NULL}}, {{AND}}, {{OR}}, {{NOT}}.`]},
  q_null:{k:'NULL', t:R`La valeur absente`, b:[
    R`{{NULL}} signifie « inconnu ». Toute comparaison avec NULL ({{= NULL}}, {{<> NULL}}) donne UNKNOWN, et WHERE ne garde que ce qui est VRAI. On teste avec {{IS NULL}} / {{IS NOT NULL}}.`,
    R`{{AVG}}, {{SUM}}, {{MIN}}, {{MAX}}, {{COUNT(col)}} **ignorent** les NULL ; {{COUNT(*)}} compte toutes les lignes.`]},
  q_agr:{k:'Agrégats', t:R`GROUP BY et HAVING`, b:[
    R`{{GROUP BY}} fait un paquet par valeur ; les fonctions d'agrégat ({{COUNT, SUM, AVG, MIN, MAX}}) donnent une valeur par paquet.`,
    R`Toute colonne du SELECT qui n'est pas dans une fonction d'agrégat doit être dans le GROUP BY. {{WHERE}} filtre les **lignes avant** le regroupement, {{HAVING}} filtre les **groupes après**.`]},
  q_join:{k:'Jointures', t:R`Relier des tables`, b:[
    R`{{A JOIN B ON condition}} (interne) : seulement les lignes qui ont une correspondance. {{LEFT JOIN}} : toutes les lignes de A, complétées par des NULL. {{RIGHT}} / {{FULL}} : idem à droite / des deux côtés.`,
    R`Sans condition : produit cartésien ($|A|\times|B|$ lignes). Pour relier $k$ tables, il faut au moins $k-1$ conditions de jointure.`]},
  q_imb:{k:'Requêtes imbriquées', t:R`Une requête dans une requête`, b:[
    R`**Scalaire** : renvoie une seule valeur, s'utilise avec {{=}}, {{>}}… **Liste** : une colonne, avec {{IN}}, {{NOT IN}}, {{> ALL}}, {{> ANY}}. **Table** : dans le FROM, avec un alias.`,
    R`{{EXISTS (…)}} est vrai si la sous-requête renvoie au moins une ligne. **Corrélée** : la sous-requête utilise une colonne de la requête externe, elle est réévaluée pour chaque ligne.`,
    R`Si la liste contient un NULL, {{NOT IN}} ne renvoie **aucune ligne**. {{NOT EXISTS}} n'a pas ce problème.`]},
  q_lmd:{k:'LMD et LDD', t:R`Modifier les données et les tables`, b:[
    R`{{INSERT INTO t (cols) VALUES (…)}} ; {{UPDATE t SET col = … WHERE …}} ; {{DELETE FROM t WHERE …}}. Sans WHERE : **toutes** les lignes.`,
    R`{{ALTER TABLE}}, {{DROP TABLE}}, {{CREATE VIEW}}, {{CREATE INDEX}}. Transaction : {{BEGIN}}, {{COMMIT}} (valider), {{ROLLBACK}} (annuler) ; propriétés ACID.`]},
  q_alg:{k:'Algèbre relationnelle', t:R`Les opérateurs`, b:[
    R`Sélection $\sigma_{cond}(R)$ (lignes, WHERE), projection $\pi_{A,B}(R)$ (colonnes, SELECT DISTINCT), jointure $R\bowtie_{cond}S$, produit $R\times S$, union $\cup$, différence $-$, intersection $\cap$, division $R\div S$ (« tous les »).`]}
});
Object.assign(CL, {
  sel:{nom:R`Requêtes simples`, f:['q_sel','q_null'],
    intu:R`Une requête décrit **ce que tu veux**, pas comment le calculer : quelles colonnes (SELECT), dans quelle table (FROM), pour quelles lignes (WHERE).`,
    clair:R`Lire l'énoncé en trois questions : qu'est-ce que j'affiche ? où c'est rangé ? quelles lignes je garde ? Puis : faut-il enlever les doublons (DISTINCT), trier (ORDER BY) ?`,
    ex:R`« Nom des étudiants de Cergy » : {{SELECT nom FROM Etudiant WHERE ville = 'Cergy';}}`,
    piege:R`{{ville = NULL}} ne marche jamais. Et une chaîne se met entre **apostrophes simples**.`},
  agr:{nom:R`Regrouper : GROUP BY, HAVING`, f:['q_agr','q_null'],
    intu:R`Dès que l'énoncé dit « **pour chaque** … » ou « **par** … », il y a un GROUP BY. On trie les lignes en paquets, et on calcule un nombre par paquet.`,
    clair:R`Condition sur une **ligne** (note ≥ 10) : WHERE. Condition sur un **groupe** (moyenne ≥ 12, au moins 2 cours) : HAVING.`,
    ex:R`« Moyenne de chaque cours » : {{SELECT id_cours, AVG(note) FROM Inscription GROUP BY id_cours;}}`,
    piege:R`{{WHERE AVG(note) >= 12}} est interdit : au moment du WHERE, les groupes n'existent pas encore.`},
  join:{nom:R`Jointures`, f:['q_join'],
    intu:R`Les informations sont réparties dans plusieurs tables pour éviter les répétitions. La jointure les **recolle**, en suivant la clé étrangère.`,
    clair:R`1) Lister les tables contenant les colonnes utiles. 2) Trouver le chemin de clés étrangères entre elles. 3) Un JOIN … ON par saut. « même ceux qui n'ont pas de … » → LEFT JOIN.`,
    ex:R`{{FROM Etudiant e JOIN Promo p ON e.id_promo = p.id_promo}}`,
    piege:R`Oublier le ON donne un produit cartésien. Et dans un LEFT JOIN, compter avec {{COUNT(*)}} donne 1 au lieu de 0 aux lignes sans correspondance : il faut {{COUNT(colonne de droite)}}.`},
  imb:{nom:R`Requêtes imbriquées`, f:['q_imb'],
    intu:R`On répond d'abord à une **petite question** (« quelle est la moyenne générale ? »), puis on utilise sa réponse dans la grande (« qui est au-dessus ? »).`,
    clair:R`Que renvoie la petite question ? **Une valeur** → {{=}}, {{>}}. **Une liste** → {{IN}}. **Existe-t-il ?** → {{EXISTS}}. **Un tableau** → dans le FROM.`,
    ex:R`{{WHERE note > (SELECT AVG(note) FROM Inscription)}}`,
    piege:R`{{=}} avec une sous-requête qui renvoie plusieurs lignes : erreur. {{NOT IN}} avec une liste contenant NULL : résultat vide, sans message.`},
  lmd:{nom:R`Modifier, contraindre, valider`, f:['q_lmd'],
    intu:R`Les contraintes sont des **garde-fous** : le SGBD refuse tout ce qui rendrait la base incohérente.`,
    clair:R`Avant un UPDATE ou un DELETE, exécuter le même WHERE dans un SELECT pour voir les lignes touchées.`,
    ex:R`{{UPDATE Inscription SET note = 11 WHERE id_etu = 2 AND id_cours = 4;}}`,
    piege:R`{{DELETE FROM Etudiant;}} sans WHERE vide toute la table.`},
  alg:{nom:R`Algèbre relationnelle`, f:['q_alg'],
    intu:R`C'est le SQL écrit en maths : chaque opérateur prend des tables et rend une table, donc on les enchaîne.`,
    clair:R`$\sigma$ choisit des **lignes**, $\pi$ des **colonnes**, $\bowtie$ recolle. On lit de l'intérieur vers l'extérieur.`,
    ex:R`$\pi_{nom}(\sigma_{ville='Cergy'}(Etudiant))$ : nom des étudiants de Cergy.`,
    piege:R`Une relation est un **ensemble** : $\pi$ supprime les doublons, alors que SELECT les garde sans DISTINCT.`}
});
var GS=[
  {n:4, short:'SQL', title:'Requêtes simples', hero:'#0e7490'},
  {n:5, short:'SQL', title:'Regroupements', hero:'#15803d'},
  {n:6, short:'SQL', title:'Jointures', hero:'#1d4ed8'},
  {n:7, short:'SQL', title:'Requêtes imbriquées', hero:'#be123c'},
  {n:8, short:'SQL', title:'Modifier, ensembles, algèbre', hero:'#b45309'},
  {n:9, short:'Synthèse', title:'Sujet type partiel', hero:'#4338ca'}
];
var EXS=[
{ id:'s-ce1', g:4, ce:true, icon:'db', title:'La base de l\'école et le premier SELECT', tags:['Cours','Les 5 tables','Ordre d\'exécution'],
  idee:R`Toutes les requêtes de cette partie portent sur ces cinq tables. Garde cette page ouverte dans un autre onglet.`,
  intro:[T('base_etu','Etudiant'),T('base_cours','Cours'),T('base_ins','Inscription'),T('base_promo','Promo'),T('base_prof','Prof'),R`1) Nom et prénom des étudiants qui habitent Cergy. 2) Dans quel ordre le SGBD lit-il la requête ?`], qs:[],
  cours:['sel'],
  methode:[K('Afficher quoi ?',R`SELECT nom, prenom.`),K('Où ?',R`FROM Etudiant.`),K('Quelles lignes ?',R`WHERE ville = 'Cergy'.`)],
  corrige:[{q:'1) La requête',s:[1,2,3],b:[{code:R`SELECT nom, prenom
FROM Etudiant
WHERE ville = 'Cergy';`},T('s1','Résultat')]},{q:'2) L\'ordre',s:[],b:[R`D'abord FROM (quelle table), puis WHERE (quelles lignes), et seulement ensuite SELECT (quelles colonnes). Le SGBD peut donc filtrer sur {{ville}} même si on ne l'affiche pas.`]}],
  concl:R`SELECT colonnes FROM table WHERE condition.`},
{ id:'s-1', g:4, icon:'filter', title:'DISTINCT, BETWEEN, IN, LIKE, ORDER BY', tags:['Exercice type','Filtres','Tri'],
  idee:R`Cinq petits outils qui couvrent presque toutes les requêtes à une table.`,
  intro:[R`Écrire : 1) les villes, sans doublon ; 2) nom et année des étudiants nés en 2004 ou 2005, du plus jeune au plus âgé, puis par ordre alphabétique ; 3) nom et ville des étudiants de Paris ou de Pontoise ; 4) nom et prénom des étudiants dont le nom commence par B ou dont la 2ᵉ lettre du prénom est n.`], qs:[],
  cours:['sel'],
  methode:[K('Sans doublon',R`DISTINCT.`),K('Entre deux valeurs',R`BETWEEN, bornes comprises.`),K('Liste de valeurs',R`IN.`),K('Motif',R`LIKE avec % et _.`)],
  corrige:[{q:'1) Villes',s:[1],b:[{code:R`SELECT DISTINCT ville FROM Etudiant;`},T('s2','NULL apparaît : c\'est la ville inconnue de Garcia')]},
    {q:'2) Années',s:[2],b:[{code:R`SELECT nom, annee_naiss
FROM Etudiant
WHERE annee_naiss BETWEEN 2004 AND 2005
ORDER BY annee_naiss DESC, nom ASC;`},T('s3','Le plus jeune = l\'année la plus grande, donc DESC')]},
    {q:'3) Liste',s:[3],b:[{code:R`SELECT nom, ville FROM Etudiant WHERE ville IN ('Paris', 'Pontoise');`},T('s6','Résultat')]},
    {q:'4) Motifs',s:[4],b:[{code:R`SELECT nom, prenom
FROM Etudiant
WHERE nom LIKE 'B%' OR prenom LIKE '_n%';`},T('s4','B% : commence par B ; _n% : un caractère quelconque, puis n')]}],
  concl:R`DISTINCT, BETWEEN, IN, LIKE, ORDER BY … DESC.`},
{ id:'s-2', g:4, icon:'alert', title:'Le piège de NULL', tags:['Exercice type','IS NULL','Logique à trois valeurs'],
  idee:R`NULL veut dire « je ne sais pas ». « Inconnu = inconnu ? » : on ne sait pas non plus, donc la ligne n'est pas gardée.`,
  intro:[R`1) Que renvoie {{SELECT nom FROM Etudiant WHERE ville = NULL}} ? Corriger. 2) Garcia (ville NULL) apparaît-elle dans {{WHERE ville <> 'Cergy'}} ? Comment l'inclure ?`], qs:[],
  cours:['sel'],
  methode:[K('Comparer à NULL',R`Toujours UNKNOWN, jamais VRAI.`),K('Tester',R`IS NULL.`)],
  corrige:[{q:'1) Égal NULL',s:[1,2],b:[T('s5b','ville = NULL : aucune ligne'),{code:R`SELECT nom FROM Etudiant WHERE ville IS NULL;`},T('s5','ville IS NULL')]},
    {q:'2) Différent de Cergy',s:[1,2],b:[T('s7','ville <> \'Cergy\' : Garcia n\'y est pas'),R`{{NULL <> 'Cergy'}} vaut UNKNOWN : Garcia disparaît. Pour l'inclure :`,{code:R`SELECT nom, ville FROM Etudiant
WHERE ville <> 'Cergy' OR ville IS NULL;`}]}],
  concl:R`On teste NULL avec IS NULL, et on y pense dès qu'une condition contient <>.`},
{ id:'g-ce1', g:5, ce:true, icon:'layers', title:'Compter, faire une moyenne, regrouper', tags:['Cours','COUNT, AVG','GROUP BY'],
  idee:R`Sans GROUP BY, toute la table forme un seul paquet. Avec, il y a une ligne de résultat par paquet.`,
  intro:[R`1) Nombre d'inscriptions, nombre de notes, moyenne, min et max. Pourquoi les deux premiers nombres diffèrent-ils ? 2) Pour chaque cours : nombre d'inscrits et moyenne.`], qs:[],
  cours:['agr'],
  methode:[K('Global',R`Pas de GROUP BY.`),K('« Pour chaque cours »',R`GROUP BY id_cours.`)],
  corrige:[{q:'1) Global',s:[1],b:[{code:R`SELECT COUNT(*), COUNT(note), ROUND(AVG(note), 2), MIN(note), MAX(note)
FROM Inscription;`},T('a1','14 inscriptions, 13 notes'),R`L'inscription de Martin en Programmation C n'a pas de note (NULL). {{COUNT(*)}} compte les lignes, {{COUNT(note)}} les notes connues, et {{AVG}} divise par 13.`]},
    {q:'2) Par cours',s:[2],b:[{code:R`SELECT id_cours, COUNT(*) AS nb, ROUND(AVG(note), 2) AS moyenne
FROM Inscription
GROUP BY id_cours;`},T('a2','Une ligne par cours')]}],
  concl:R`« Pour chaque X » → GROUP BY X.`},
{ id:'g-1', g:5, icon:'filter', title:'WHERE ou HAVING ?', tags:['Exercice type','HAVING'],
  idee:R`WHERE trie les lignes **avant** de faire les paquets, HAVING trie les paquets **après**.`,
  intro:[R`1) Étudiants dont la moyenne est d'au moins 12, du meilleur au moins bon. 2) Étudiants qui ont au moins deux notes supérieures ou égales à 10.`], qs:[],
  cours:['agr'],
  methode:[K('La condition porte sur…',R`une note (ligne) → WHERE ; une moyenne ou un nombre (groupe) → HAVING.`),K('Écrire',R`WHERE, GROUP BY, HAVING, ORDER BY dans cet ordre.`)],
  corrige:[{q:'1) Moyenne ≥ 12',s:[1,2],b:[{code:R`SELECT id_etu, ROUND(AVG(note), 2) AS moyenne
FROM Inscription
GROUP BY id_etu
HAVING AVG(note) >= 12
ORDER BY moyenne DESC;`},T('a3','Condition sur le groupe')]},
    {q:'2) Deux notes validées',s:[1,2],b:[{code:R`SELECT id_etu, COUNT(*) AS nb_valides
FROM Inscription
WHERE note >= 10            -- condition sur la ligne
GROUP BY id_etu
HAVING COUNT(*) >= 2;       -- condition sur le groupe`},T('a4','Les deux filtres ensemble')]}],
  concl:R`Ligne → WHERE. Groupe → HAVING.`},
{ id:'j-ce1', g:6, ce:true, icon:'link', title:'La première jointure', tags:['Cours','JOIN … ON','Produit cartésien'],
  idee:R`Etudiant contient {{id_promo}}, mais pas le libellé. On suit la clé étrangère pour aller le chercher.`,
  intro:[R`1) Nom de chaque étudiant et libellé de sa promo. 2) Combien de lignes renvoie {{SELECT * FROM Etudiant, Cours}} ?`], qs:[],
  cours:['join'],
  methode:[K('Tables',R`Etudiant et Promo.`),K('Lien',R`e.id_promo = p.id_promo.`)],
  corrige:[{q:'1) Jointure',s:[1,2],b:[{code:R`SELECT e.nom, p.libelle
FROM Etudiant e
JOIN Promo p ON e.id_promo = p.id_promo;`},T('j1','Une ligne par étudiant')]},{q:'2) Sans condition',s:[],b:[R`Produit cartésien : chaque étudiant est collé à chaque cours, soit $6\times5=30$ lignes sans aucun sens.`]}],
  concl:R`FROM A JOIN B ON A.cle_etrangere = B.cle.`},
{ id:'j-1', g:6, icon:'route', title:'Joindre trois tables', tags:['Exercice type','Table d\'association'],
  idee:R`Pour aller d'un étudiant à un cours, on passe **obligatoirement** par Inscription.`,
  intro:[R`1) Nom de l'étudiant, intitulé du cours et note, pour toutes les notes d'au moins 14, de la meilleure à la moins bonne. 2) Moyenne de chaque étudiant pondérée par les coefficients.`], qs:[],
  cours:['join','agr'],
  methode:[K('Chemin',R`Etudiant – Inscription – Cours.`),K('Deux sauts, deux ON',R`3 tables, 2 conditions.`),K('Moyenne pondérée',R`$\frac{\sum note\times coef}{\sum coef}$, en excluant les notes NULL.`)],
  corrige:[{q:'1) Bonnes notes',s:[1,2],b:[{code:R`SELECT e.nom, c.intitule, i.note
FROM Etudiant e
JOIN Inscription i ON e.id_etu = i.id_etu
JOIN Cours c ON c.id_cours = i.id_cours
WHERE i.note >= 14
ORDER BY i.note DESC;`},T('j2','Résultat')]},
    {q:'2) Moyenne pondérée',s:[3],b:[{code:R`SELECT e.nom,
       ROUND(SUM(i.note * c.coef) * 1.0 / SUM(c.coef), 2) AS moy_ponderee
FROM Etudiant e
JOIN Inscription i ON e.id_etu = i.id_etu
JOIN Cours c ON c.id_cours = i.id_cours
WHERE i.note IS NOT NULL
GROUP BY e.id_etu, e.nom
ORDER BY moy_ponderee DESC;`},T('j6','Résultat'),R`Sans {{WHERE i.note IS NOT NULL}}, le coefficient du cours sans note serait compté au dénominateur : la moyenne de Martin serait fausse. Le {{* 1.0}} évite une division entière.`]}],
  concl:R`k tables → au moins k − 1 conditions de jointure.`},
{ id:'j-2', g:6, icon:'eye', title:'LEFT JOIN : garder ceux qui n\'ont rien', tags:['Exercice type','LEFT JOIN','COUNT(colonne)'],
  idee:R`Leroy n'est inscrit à aucun cours. Avec un JOIN normal, il **disparaît**. Avec un LEFT JOIN, il reste, complété par des NULL.`,
  intro:[R`1) Nombre de cours suivis par chaque étudiant, y compris 0. 2) Effectif de chaque promo. 3) Professeurs qui n'enseignent aucun cours. 4) Pour chaque cours : intitulé, professeur (s'il existe) et nombre d'inscrits.`], qs:[],
  cours:['join','agr'],
  methode:[K('« y compris »',R`La table dont on veut toutes les lignes est à gauche.`),K('Compter',R`COUNT d'une colonne de droite.`),K('« aucun »',R`LEFT JOIN puis WHERE colonne de droite IS NULL.`)],
  corrige:[{q:'1) Nombre de cours',s:[1,2],b:[{code:R`SELECT e.nom, COUNT(i.id_cours) AS nb_cours
FROM Etudiant e
LEFT JOIN Inscription i ON e.id_etu = i.id_etu
GROUP BY e.id_etu, e.nom
ORDER BY nb_cours DESC;`},T('j3','Avec COUNT(i.id_cours) : Leroy a bien 0'),T('j3b','Avec COUNT(*) : Leroy aurait 1, car sa ligne pleine de NULL est comptée')]},
    {q:'2) Effectifs',s:[1,2],b:[{code:R`SELECT p.libelle, COUNT(e.id_etu) AS effectif
FROM Promo p
LEFT JOIN Etudiant e ON e.id_promo = p.id_promo
GROUP BY p.id_promo, p.libelle;`},T('j8','Résultat')]},
    {q:'3) Sans cours',s:[3],b:[{code:R`SELECT p.nom
FROM Prof p
LEFT JOIN Cours c ON c.id_prof = p.id_prof
WHERE c.id_cours IS NULL;`},T('j4','Résultat')]},
    {q:'4) Tableau complet',s:[1,2],b:[{code:R`SELECT c.intitule, pr.nom AS prof, COUNT(i.id_etu) AS inscrits
FROM Cours c
LEFT JOIN Prof pr ON pr.id_prof = c.id_prof
LEFT JOIN Inscription i ON i.id_cours = c.id_cours
GROUP BY c.id_cours, c.intitule, pr.nom;`},T('j9','Anglais n\'a pas de professeur, il reste dans le résultat')]}],
  concl:R`« même ceux qui n'ont pas » → LEFT JOIN + COUNT(colonne de droite).`},
{ id:'j-3', g:6, icon:'repeat', title:'Auto-jointure : comparer une table à elle-même', tags:['Exercice type','Deux alias'],
  idee:R`Pour comparer deux étudiants, il faut deux copies de la table, avec deux alias.`,
  intro:[R`Donner les paires d'étudiants qui habitent la même ville, sans répétition.`], qs:[],
  cours:['join'],
  methode:[K('Deux alias',R`e1 et e2.`),K('Éviter les doublons',R`e1.id_etu < e2.id_etu : ni (A, A), ni (B, A) après (A, B).`)],
  corrige:[{q:'Solution',s:[1,2],b:[{code:R`SELECT e1.nom AS etudiant1, e2.nom AS etudiant2, e1.ville
FROM Etudiant e1
JOIN Etudiant e2 ON e1.ville = e2.ville AND e1.id_etu < e2.id_etu;`},T('j5','Garcia (ville NULL) n\'est appariée avec personne')]}],
  concl:R`Même table, deux alias, et < pour ne garder chaque paire qu'une fois.`},
{ id:'i-ce1', g:7, ce:true, icon:'box', title:'Sous-requête qui renvoie une seule valeur', tags:['Cours','Scalaire','=, >'],
  idee:R`On ne peut pas écrire {{WHERE note > AVG(note)}}. On calcule d'abord la moyenne dans une sous-requête, puis on compare.`,
  intro:[R`1) Étudiants ayant au moins une note au-dessus de la moyenne générale. 2) Étudiants de la même promo que Benali (sauf lui).`], qs:[],
  cours:['imb'],
  methode:[K('Petite question',R`Quelle est la moyenne ? Quelle est la promo de Benali ?`),K('Une valeur',R`On peut utiliser = ou >.`)],
  corrige:[{q:'1) Au-dessus de la moyenne',s:[1,2],b:[{code:R`SELECT DISTINCT e.nom
FROM Etudiant e
JOIN Inscription i ON e.id_etu = i.id_etu
WHERE i.note > (SELECT AVG(note) FROM Inscription);`},T('i1','La sous-requête vaut 12,615'),R`DISTINCT évite de répéter un étudiant qui a plusieurs bonnes notes.`]},
    {q:'2) Même promo',s:[1,2],b:[{code:R`SELECT e.nom
FROM Etudiant e
WHERE e.id_promo = (SELECT id_promo FROM Etudiant WHERE nom = 'Benali')
  AND e.nom <> 'Benali';`},T('i11','Résultat'),R`S'il y avait deux Benali, la sous-requête renverrait deux valeurs et la requête échouerait dans la plupart des SGBD : on utiliserait {{IN}}.`]}],
  concl:R`Une valeur → =, <, >.`},
{ id:'i-1', g:7, icon:'layers', title:'IN : la sous-requête renvoie une liste', tags:['Exercice type','IN, NOT IN','Trois niveaux'],
  idee:R`On lit une requête imbriquée **de l'intérieur vers l'extérieur** : d'abord le numéro du cours, puis les étudiants inscrits, puis leurs noms.`,
  intro:[R`1) Nom et prénom des étudiants inscrits en Optimisation, **sans jointure**. 2) Étudiants inscrits à aucun cours.`], qs:[],
  cours:['imb'],
  methode:[K('Intérieur',R`Quel id_cours pour « Optimisation » ?`),K('Milieu',R`Quels id_etu ?`),K('Extérieur',R`Quels noms ?`)],
  corrige:[{q:'1) Optimisation',s:[1,2,3],b:[{code:R`SELECT nom, prenom
FROM Etudiant
WHERE id_etu IN (SELECT id_etu
                 FROM Inscription
                 WHERE id_cours IN (SELECT id_cours
                                    FROM Cours
                                    WHERE intitule = 'Optimisation'));`},T('i2','Résultat')]},
    {q:'2) Aucun cours',s:[],b:[{code:R`SELECT nom, prenom
FROM Etudiant
WHERE id_etu NOT IN (SELECT id_etu FROM Inscription);`},T('i3','Ici NOT IN est sûr : id_etu fait partie de la clé, il n\'est jamais NULL')]}],
  concl:R`Liste → IN / NOT IN.`},
{ id:'i-2', g:7, icon:'alert', title:'NOT IN et NULL : la requête qui renvoie zéro ligne', tags:['Exercice type','Piège classique','NOT EXISTS'],
  idee:R`Le cours d'Anglais n'a pas de professeur ({{id_prof}} NULL). Ce seul NULL suffit à vider le résultat d'un NOT IN.`,
  intro:[R`On cherche les professeurs qui n'enseignent aucun cours. Expliquer pourquoi {{SELECT nom FROM Prof WHERE id_prof NOT IN (SELECT id_prof FROM Cours)}} ne renvoie rien, et donner deux corrections.`], qs:[],
  cours:['imb','sel'],
  methode:[K('Développer NOT IN',R`4 NOT IN (1, 2, 3, NULL) = 4<>1 ET 4<>2 ET 4<>3 ET 4<>NULL.`),K('Corriger',R`Exclure les NULL, ou NOT EXISTS.`)],
  corrige:[{q:'Pourquoi ?',s:[1],b:[T('i4','La requête de l\'énoncé'),R`{{4 <> NULL}} vaut UNKNOWN. « VRAI et VRAI et VRAI et UNKNOWN » vaut UNKNOWN : la ligne de Petit n'est pas gardée.`]},
    {q:'Deux corrections',s:[2],b:[{code:R`-- 1. enlever les NULL
SELECT nom FROM Prof
WHERE id_prof NOT IN (SELECT id_prof FROM Cours WHERE id_prof IS NOT NULL);

-- 2. NOT EXISTS, jamais gene par les NULL
SELECT p.nom FROM Prof p
WHERE NOT EXISTS (SELECT * FROM Cours c WHERE c.id_prof = p.id_prof);`},T('i4b','Les deux donnent')]}],
  concl:R`Au moindre doute sur des NULL : NOT EXISTS.`},
{ id:'i-3', g:7, icon:'repeat', title:'EXISTS et requêtes corrélées', tags:['Exercice type','EXISTS','Corrélée'],
  idee:R`Une sous-requête **corrélée** parle de la ligne en cours de la requête externe : « pour CET étudiant, existe-t-il… ? », « pour CE cours, quel est le max ? »`,
  intro:[R`1) Étudiants ayant au moins une note inférieure à 10. 2) Pour chaque cours, l'étudiant qui a la meilleure note. 3) Cours dont la moyenne dépasse la moyenne générale.`], qs:[],
  cours:['imb'],
  methode:[K('Le lien',R`La sous-requête contient un alias de l'extérieur (e.id_etu, i.id_cours, c.id_cours).`),K('Dérouler',R`Imaginer la requête externe figée sur une ligne.`)],
  corrige:[{q:'1) EXISTS',s:[1],b:[{code:R`SELECT e.nom
FROM Etudiant e
WHERE EXISTS (SELECT *
              FROM Inscription i
              WHERE i.id_etu = e.id_etu AND i.note < 10);`},T('i5','Résultat')]},
    {q:'2) Meilleur de chaque cours',s:[1,2],b:[{code:R`SELECT c.intitule, e.nom, i.note
FROM Inscription i
JOIN Etudiant e ON e.id_etu = i.id_etu
JOIN Cours c ON c.id_cours = i.id_cours
WHERE i.note = (SELECT MAX(i2.note)
                FROM Inscription i2
                WHERE i2.id_cours = i.id_cours)
ORDER BY c.id_cours;`},T('i6','En cas d\'égalité, tous les premiers ressortent'),R`Erreur fréquente : {{SELECT nom, MAX(note) … GROUP BY id_cours}}. {{nom}} n'est pas dans le GROUP BY : requête refusée, ou nom pris au hasard selon le SGBD.`]},
    {q:'3) Cours au-dessus',s:[1,2],b:[{code:R`SELECT intitule
FROM Cours c
WHERE (SELECT AVG(note) FROM Inscription i WHERE i.id_cours = c.id_cours)
    > (SELECT AVG(note) FROM Inscription);`},T('i10','15,33 et 13 contre 12,615')]}],
  concl:R`« Le meilleur de chaque … » → MAX corrélé.`},
{ id:'i-4', g:7, icon:'table', title:'Sous-requête dans le FROM et dans le HAVING', tags:['Exercice type','Table dérivée','Meilleure moyenne'],
  idee:R`On ne peut pas écrire {{MAX(AVG(note))}}. On fabrique d'abord la table des moyennes, puis on en prend le maximum.`,
  intro:[R`1) Étudiant(s) ayant la meilleure moyenne. 2) Moyenne de chaque promo, calculée comme la moyenne des moyennes de ses étudiants.`], qs:[],
  cours:['imb','agr'],
  methode:[K('Table intermédiaire',R`SELECT AVG(note) … GROUP BY id_etu, avec un alias obligatoire.`),K('Utiliser',R`Dans HAVING ou FROM.`)],
  corrige:[{q:'1) Meilleure moyenne',s:[1,2],b:[{code:R`SELECT e.nom, ROUND(AVG(i.note), 2) AS moyenne
FROM Etudiant e
JOIN Inscription i ON e.id_etu = i.id_etu
GROUP BY e.id_etu, e.nom
HAVING AVG(i.note) = (SELECT MAX(m)
                      FROM (SELECT AVG(note) AS m
                            FROM Inscription
                            GROUP BY id_etu) t);`},T('i7','Résultat')]},
    {q:'2) Par promo',s:[1,2],b:[{code:R`SELECT p.libelle, ROUND(AVG(m.moy), 2) AS moy_promo
FROM (SELECT id_etu, AVG(note) AS moy
      FROM Inscription
      GROUP BY id_etu) m
JOIN Etudiant e ON e.id_etu = m.id_etu
JOIN Promo p ON p.id_promo = e.id_promo
GROUP BY p.id_promo, p.libelle;`},T('i9','ING2 MF est absente : Leroy n\'a aucune note')]}],
  concl:R`Agrégat d'agrégat → sous-requête dans le FROM.`},
{ id:'i-5', g:7, icon:'target', title:'« Tous les » : la division', tags:['Exercice type','Double NOT EXISTS','Comptage'],
  idee:R`« Inscrit à **tous** les cours » = « il n'existe **pas** de cours auquel il n'est **pas** inscrit ».`,
  intro:[R`Étudiants inscrits à tous les cours. Donner deux méthodes.`], qs:[],
  cours:['imb','alg'],
  methode:[K('Reformuler',R`Double négation.`),K('Ou compter',R`Nombre de cours suivis = nombre de cours.`)],
  corrige:[{q:'Méthode 1 : double NOT EXISTS',s:[1],b:[{code:R`SELECT e.nom
FROM Etudiant e
WHERE NOT EXISTS (
    SELECT * FROM Cours c
    WHERE NOT EXISTS (
        SELECT * FROM Inscription i
        WHERE i.id_etu = e.id_etu AND i.id_cours = c.id_cours));`},T('i8','Résultat')]},
    {q:'Méthode 2 : compter',s:[2],b:[{code:R`SELECT e.nom
FROM Etudiant e
JOIN Inscription i ON e.id_etu = i.id_etu
GROUP BY e.id_etu, e.nom
HAVING COUNT(*) = (SELECT COUNT(*) FROM Cours);`},R`Correct ici parce que (id_etu, id_cours) est une clé : pas de doublon possible. Sinon, {{COUNT(DISTINCT i.id_cours)}}.`]}],
  concl:R`« Tous les » → double NOT EXISTS, ou comptage.`},
{ id:'e-1', g:8, icon:'swap', title:'UNION, INTERSECT, EXCEPT', tags:['Exercice type','Opérations ensemblistes'],
  idee:R`On combine deux résultats qui ont **le même nombre de colonnes**, de types compatibles.`,
  intro:[R`1) Étudiants de Cergy **ou** inscrits au cours 2. 2) Numéros des inscrits au cours 1 **et** au cours 3. 3) Inscrits au cours 1 **mais pas** au cours 2.`], qs:[],
  cours:['alg','sel'],
  methode:[K('ou',R`UNION (sans doublon ; UNION ALL les garde).`),K('et',R`INTERSECT.`),K('mais pas',R`EXCEPT (MINUS sous Oracle).`)],
  corrige:[{q:'1) Union',s:[1],b:[{code:R`SELECT nom, prenom FROM Etudiant WHERE ville = 'Cergy'
UNION
SELECT e.nom, e.prenom
FROM Etudiant e JOIN Inscription i ON i.id_etu = e.id_etu
WHERE i.id_cours = 2;`},T('i12','Benali vérifie les deux conditions, il n\'apparaît qu\'une fois')]},
    {q:'2) Intersection',s:[2],b:[{code:R`SELECT id_etu FROM Inscription WHERE id_cours = 1
INTERSECT
SELECT id_etu FROM Inscription WHERE id_cours = 3;`},T('i14','Résultat'),R`Piège : {{WHERE id_cours = 1 AND id_cours = 3}} ne renvoie rien. Une même ligne ne peut pas avoir deux valeurs.`]},
    {q:'3) Différence',s:[3],b:[{code:R`SELECT id_etu FROM Inscription WHERE id_cours = 1
EXCEPT
SELECT id_etu FROM Inscription WHERE id_cours = 2;`},T('i13','Résultat')]}],
  concl:R`ou → UNION, et → INTERSECT, mais pas → EXCEPT.`},
{ id:'e-2', g:8, icon:'pencil', title:'INSERT, UPDATE, DELETE', tags:['Exercice type','LMD','ON DELETE CASCADE'],
  idee:R`Trois ordres pour ajouter, changer, supprimer. Le WHERE est la partie importante.`,
  intro:[R`1) Ajouter l'étudiante Jade Roy (n° 7, Paris, 2004, promo 1). 2) Mettre 11 à Martin en Programmation C. 3) Ajouter un point à toutes les notes d'Optimisation, sans dépasser 20. 4) Supprimer Garcia : que deviennent ses inscriptions ?`], qs:[],
  cours:['lmd'],
  methode:[K('Insérer',R`Nommer les colonnes : plus sûr.`),K('Modifier',R`WHERE sur la clé.`),K('Supprimer',R`Vérifier d'abord avec un SELECT.`)],
  corrige:[{q:'Requêtes',s:[1,2,3],b:[{code:R`INSERT INTO Etudiant (id_etu, nom, prenom, ville, annee_naiss, id_promo)
VALUES (7, 'Roy', 'Jade', 'Paris', 2004, 1);

UPDATE Inscription SET note = 11
WHERE id_etu = 2 AND id_cours = 4;

UPDATE Inscription SET note = note + 1
WHERE id_cours = 3 AND note <= 19;

DELETE FROM Etudiant WHERE id_etu = 6;`},T('u1','Cours 3 et 4 après les deux UPDATE'),R`4) {{ON DELETE CASCADE}} supprime aussi l'inscription de Garcia : on passe de 14 à 13 inscriptions.`]}],
  concl:R`Jamais d'UPDATE ni de DELETE sans relire le WHERE.`},
{ id:'e-3', g:8, icon:'alert', title:'Quelle contrainte est violée ?', tags:['Exercice type','Intégrité'],
  idee:R`Chaque ordre ci-dessous est refusé. Le nom de la contrainte violée est la réponse attendue.`,
  intro:[{code:R`-- a
INSERT INTO Inscription VALUES (1, 1, 12);
-- b
INSERT INTO Etudiant VALUES (7, 'Roy', 'Jade', 'Paris', 2004, 9);
-- c
INSERT INTO Inscription VALUES (3, 2, 25);
-- d
INSERT INTO Etudiant (id_etu, nom) VALUES (8, 'Roy');
-- e
DELETE FROM Cours WHERE id_cours = 1;`}], qs:[],
  cours:['lmd','passage'],
  methode:[K('Passer les contraintes en revue',R`Clé primaire, clé étrangère, CHECK, NOT NULL, UNIQUE.`)],
  corrige:[{q:'Réponses',s:[1],b:[{tbl:{h:['Ordre','Contrainte','Explication'],r:[['a','Clé primaire','(1, 1) existe déjà dans Inscription'],['b','Clé étrangère','La promo 9 n\'existe pas'],['c','CHECK','25 n\'est pas entre 0 et 20'],['d','NOT NULL','prenom et id_promo sont obligatoires'],['e','Clé étrangère','Des inscriptions référencent le cours 1, sans CASCADE de ce côté']]}}]}],
  concl:R`Intégrité d'entité (PK), référentielle (FK), de domaine (CHECK, NOT NULL).`},
{ id:'e-4', g:8, icon:'db', title:'Vue, index, transaction', tags:['Exercice type','CREATE VIEW','COMMIT, ROLLBACK','ACID'],
  idee:R`Une **vue** est une requête enregistrée, un **index** accélère les recherches, une **transaction** est un lot « tout ou rien ».`,
  intro:[R`1) Créer une vue donnant la moyenne de chaque étudiant, et l'utiliser. 2) À quoi sert un index sur Etudiant(ville) ? 3) Écrire un virement de 100 € du compte 1 au compte 2 sous forme de transaction, et expliquer ACID.`], qs:[],
  cours:['lmd'],
  methode:[K('Vue',R`CREATE VIEW nom AS SELECT …`),K('Transaction',R`BEGIN … COMMIT, ou ROLLBACK.`)],
  corrige:[{q:'1) Vue',s:[1],b:[{code:R`CREATE VIEW Moyennes AS
SELECT e.id_etu, e.nom, AVG(i.note) AS moyenne
FROM Etudiant e JOIN Inscription i ON i.id_etu = e.id_etu
GROUP BY e.id_etu, e.nom;

SELECT nom FROM Moyennes WHERE moyenne >= 12;`},R`Une vue ne stocke pas les données : elle est recalculée à chaque utilisation, donc toujours à jour.`]},
    {q:'2) Index',s:[],b:[{code:R`CREATE INDEX idx_etu_ville ON Etudiant(ville);`},R`Il évite de lire toute la table pour {{WHERE ville = …}}. En échange, il prend de la place et ralentit un peu les INSERT et UPDATE. La clé primaire est déjà indexée.`]},
    {q:'3) Transaction',s:[2],b:[{code:R`BEGIN;
UPDATE Compte SET solde = solde - 100 WHERE id = 1;
UPDATE Compte SET solde = solde + 100 WHERE id = 2;
COMMIT;        -- ou ROLLBACK; pour tout annuler`},R`**A**tomicité : tout ou rien. **C**ohérence : les contraintes restent vraies. **I**solation : les transactions simultanées ne se gênent pas. **D**urabilité : après COMMIT, c'est enregistré même en cas de panne.`]}],
  concl:R`Vue = requête nommée ; index = recherche rapide ; transaction = ACID.`},
{ id:'e-5', g:8, icon:'sigma', title:'Traduire en algèbre relationnelle', tags:['Exercice type','σ, π, ⋈, ÷'],
  idee:R`σ garde des lignes, π garde des colonnes, ⋈ recolle. On construit de l'intérieur vers l'extérieur.`,
  intro:[R`Écrire en algèbre : 1) nom des étudiants de Cergy ; 2) nom des étudiants inscrits en Optimisation ; 3) numéros des étudiants inscrits à aucun cours ; 4) numéros des étudiants inscrits à tous les cours.`], qs:[],
  cours:['alg'],
  methode:[K('Filtrer tôt',R`σ avant ⋈.`),K('« aucun »',R`Différence.`),K('« tous »',R`Division.`)],
  corrige:[{q:'Réponses',s:[1,2,3],b:[R`1) $\pi_{nom}\big(\sigma_{ville='Cergy'}(Etudiant)\big)$`,R`2) $\pi_{nom}\big(Etudiant\bowtie Inscription\bowtie\sigma_{intitule='Optimisation'}(Cours)\big)$`,R`3) $\pi_{id\_etu}(Etudiant)-\pi_{id\_etu}(Inscription)$`,R`4) $\pi_{id\_etu,\,id\_cours}(Inscription)\div\pi_{id\_cours}(Cours)$`]}],
  concl:R`WHERE = σ, SELECT DISTINCT = π, JOIN = ⋈, NOT IN = différence, « tous les » = ÷.`},
{ id:'x-1', g:9, icon:'file', title:'Sujet complet : la clinique vétérinaire', tags:['Type partiel','MCD → SQL','Requêtes'],
  idee:R`Un sujet de BDD classique : énoncé en français, MCD, MLD, création des tables, puis des requêtes de difficulté croissante. Compte 1 h 15.`,
  intro:[R`Une clinique suit des **propriétaires** (numéro, nom, ville) et leurs **animaux** (numéro, nom, espèce). Un animal a un seul propriétaire ; un propriétaire a au moins un animal. Les **vétérinaires** (numéro, nom) font des **consultations** : numéro, date, prix, pour un seul animal et par un seul vétérinaire. Un animal peut n'avoir jamais consulté, un vétérinaire peut n'avoir encore vu personne.`],
  qs:[{n:'1',t:R`MCD avec les cardinalités.`},{n:'2',t:R`MLD et formes normales.`},{n:'3',t:R`CREATE TABLE de Consultation.`},{n:'4',t:R`Nom des animaux et de leur propriétaire, pour les chats.`},{n:'5',t:R`Total dépensé par chaque propriétaire, y compris 0.`},{n:'6',t:R`Vétérinaires ayant fait plus de 2 consultations.`},{n:'7',t:R`Animaux jamais venus en consultation.`},{n:'8',t:R`Consultation(s) la (les) plus chère(s) de chaque vétérinaire.`}],
  cours:['mcd','passage','join','agr','imb'],
  methode:[K('Entité ou association ?',R`Consultation a son propre numéro : c'est une entité.`),K('« y compris 0 »',R`LEFT JOIN, et COALESCE pour remplacer NULL par 0.`),K('« jamais »',R`NOT EXISTS.`),K('« de chaque »',R`MAX corrélé.`)],
  corrige:[{q:'1) et 2) Modèle',s:[1],b:[R`PROPRIETAIRE **1,n** — POSSEDER — **1,1** ANIMAL ; ANIMAL **0,n** — CONCERNER — **1,1** CONSULTATION ; VETERINAIRE **0,n** — REALISER — **1,1** CONSULTATION.`,{code:R`Proprietaire (id_prop, nom, ville)
Animal       (id_animal, nom, espece, #id_prop)
Veterinaire  (id_vet, nom)
Consultation (id_consult, date_c, prix, #id_animal, #id_vet)`,lang:'MLD'},R`Clés à un seul attribut, donc 2FN ; aucun attribut non clé n'en détermine un autre, donc **3FN**.`]},
    {q:'3) Création',s:[],b:[{code:R`CREATE TABLE Consultation (
    id_consult INTEGER PRIMARY KEY,
    date_c     DATE NOT NULL,
    prix       DECIMAL(7,2) NOT NULL CHECK (prix >= 0),
    id_animal  INTEGER NOT NULL REFERENCES Animal(id_animal),
    id_vet     INTEGER NOT NULL REFERENCES Veterinaire(id_vet)
);`}]},
    {q:'4) Chats',s:[],b:[{code:R`SELECT a.nom AS animal, p.nom AS proprietaire
FROM Animal a
JOIN Proprietaire p ON p.id_prop = a.id_prop
WHERE a.espece = 'chat';`}]},
    {q:'5) Total par propriétaire',s:[2],b:[{code:R`SELECT p.nom, COALESCE(SUM(c.prix), 0) AS total
FROM Proprietaire p
LEFT JOIN Animal a ON a.id_prop = p.id_prop
LEFT JOIN Consultation c ON c.id_animal = a.id_animal
GROUP BY p.id_prop, p.nom;`},R`Il faut **deux** LEFT JOIN : un JOIN simple à la fin ferait de nouveau disparaître les propriétaires sans consultation.`]},
    {q:'6) Plus de 2 consultations',s:[],b:[{code:R`SELECT v.nom, COUNT(*) AS nb
FROM Veterinaire v
JOIN Consultation c ON c.id_vet = v.id_vet
GROUP BY v.id_vet, v.nom
HAVING COUNT(*) > 2;`}]},
    {q:'7) Jamais venus',s:[3],b:[{code:R`SELECT a.nom
FROM Animal a
WHERE NOT EXISTS (SELECT * FROM Consultation c
                  WHERE c.id_animal = a.id_animal);`}]},
    {q:'8) Plus chère de chaque vétérinaire',s:[4],b:[{code:R`SELECT v.nom, c.id_consult, c.prix
FROM Consultation c
JOIN Veterinaire v ON v.id_vet = c.id_vet
WHERE c.prix = (SELECT MAX(c2.prix)
                FROM Consultation c2
                WHERE c2.id_vet = c.id_vet);`}]}],
  concl:R`MCD → MLD → CREATE TABLE → SELECT : le même enchaînement dans tous les sujets.`}
];
var CHS={id:'sql', label:'SQL', short:'SQL', home:'accueil-sql', EX:EXS, GROUPS:GS, kicker:'Partie II', title:'SQL : des requêtes simples aux requêtes imbriquées',
  sub:'Une seule petite base (l\'école) pour toutes les requêtes. Chaque requête a été exécutée : les tableaux affichés sont les vrais résultats.'};
[EXC,EXS].forEach(L=>{ let a=0,b=0; L.forEach(e=>{ e.num = e.ce ? ++b : ++a; }); });
window.CHAPTERS=[CHC,CHS]; window.LSKEY='sql-maitrise-v1'; window.BRAND='Bases de données';
window.FORM=[
  {t:'MCD → MLD → MPD', c:'#0f766e', r:[R`Cardinalité près de E : « **un** E participe min… max… fois ». Entité → table. $(x,1)$–$(x,n)$ → clé étrangère côté max 1. $(x,n)$–$(x,n)$ → table avec les deux clés + propriétés du lien. 1–1 → clé étrangère UNIQUE.`,
    R`{{PRIMARY KEY}}, {{REFERENCES T(c)}}, {{NOT NULL}}, {{UNIQUE}}, {{CHECK (…)}}, {{DEFAULT}}, {{ON DELETE CASCADE}}. Créer d'abord les tables référencées.`]},
  {t:'Normalisation', c:'#7c3aed', r:[R`Clé : attributs jamais à droite, puis fermeture $X^+$ = tous les attributs.`,R`**1FN** : valeurs atomiques. **2FN** : rien ne dépend d'un morceau de clé. **3FN** : rien ne dépend d'un attribut non clé. **BCNF** : toute partie gauche est une super-clé.`]},
  {t:'Requête complète', c:'#0e7490', r:[R`{{SELECT … FROM … JOIN … ON … WHERE … GROUP BY … HAVING … ORDER BY …}}`,R`Exécution : FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. {{IS NULL}}, jamais {{= NULL}}. {{LIKE 'B%'}}, {{'_n%'}}. {{BETWEEN}} : bornes comprises.`]},
  {t:'Traduire l\'énoncé', c:'#1d4ed8', r:[R`« pour chaque » → GROUP BY. Condition sur ligne → WHERE, sur groupe → HAVING. « y compris ceux sans » → LEFT JOIN + {{COUNT(colonne)}}.`,R`« aucun, jamais » → NOT EXISTS (ou LEFT JOIN … IS NULL). « tous les » → double NOT EXISTS ou comptage. « le meilleur de chaque » → {{= (SELECT MAX … corrélé)}}.`]},
  {t:'Sous-requêtes', c:'#be123c', r:[R`Une valeur → {{=}}, {{>}}. Une liste → {{IN}}. Une existence → {{EXISTS}}. Une table → dans FROM, avec alias. {{NOT IN}} + NULL = résultat vide.`]},
  {t:'Modifier, algèbre', c:'#b45309', r:[R`{{INSERT INTO t (…) VALUES (…)}} ; {{UPDATE t SET … WHERE …}} ; {{DELETE FROM t WHERE …}} ; {{BEGIN … COMMIT / ROLLBACK}}.`,R`$\sigma$ lignes, $\pi$ colonnes (sans doublon), $\bowtie$ jointure, $\cup$, $\cap$, $-$, $\div$ « tous les ».`]}
];
