/* =========================================================
   BASES DE DONNÉES — Partie I : conception (MCD, MLD, MPD, normalisation)
   ========================================================= */
Object.assign(C, {
  m_voc:{k:'MCD : vocabulaire', t:R`Modèle conceptuel de données (Merise)`, b:[
    R`**Entité** : objet du monde réel décrit par des **propriétés** (attributs) ; son **identifiant** (souligné) distingue chaque occurrence. **Association** : lien sémantique entre entités, nommée par un verbe ; elle peut porter des propriétés (association porteuse).`,
    R`**Cardinalités** (min, max) écrites près de chaque entité : pour **une** occurrence de l'entité, combien de fois elle participe à l'association. min ∈ {0, 1}, max ∈ {1, n}.`,
    R`Règles : pas de propriété calculable, pas de propriété répétée ou composée, chaque propriété dépend de tout l'identifiant de son entité ou association, pas de clé étrangère dans un MCD.`]},
  m_pass:{k:'Passage MCD → MLD', t:R`Règles de traduction`, b:[
    R`Chaque **entité** devient une relation (table) ; son identifiant devient la **clé primaire**.`,
    R`Association **« un à plusieurs »** (max 1 d'un côté, n de l'autre) : l'identifiant de l'entité côté n migre comme **clé étrangère** dans la relation côté (x,1). Les propriétés de l'association suivent. 1,1 → clé étrangère NOT NULL ; 0,1 → clé étrangère pouvant être NULL.`,
    R`Association **« plusieurs à plusieurs »** (max n des deux côtés) ou ternaire : elle devient une relation dont la clé primaire est la **concaténation** des identifiants (chacun clé étrangère), plus ses propriétés.`,
    R`Association « un à un » (0,1)–(1,1) : clé étrangère côté 1,1, avec une contrainte UNIQUE. Notation du MLD : Relation(<u>clé</u>, attribut, #clé_étrangère).`]},
  m_mpd:{k:'MPD', t:R`Modèle physique : le SQL de création`, b:[
    R`Le MPD traduit le MLD dans un SGBD précis : types (INTEGER, VARCHAR(n), DECIMAL(p,s), DATE…), {{PRIMARY KEY}}, {{FOREIGN KEY … REFERENCES}}, {{NOT NULL}}, {{UNIQUE}}, {{CHECK}}, {{DEFAULT}}, et le comportement à la suppression ({{ON DELETE CASCADE / SET NULL / RESTRICT}}).`,
    R`Ordre de création : d'abord les tables référencées (sans clé étrangère), puis celles qui les référencent. Ordre de suppression : l'inverse.`]},
  n_df:{k:'Dépendance fonctionnelle', t:R`DF et clés`, b:[
    R`$X\to Y$ (X détermine Y) : deux lignes qui ont la même valeur de X ont forcément la même valeur de Y.`,
    R`Axiomes d'Armstrong : réflexivité (si $Y\subseteq X$ alors $X\to Y$), augmentation ($X\to Y\Rightarrow XZ\to YZ$), transitivité ($X\to Y$ et $Y\to Z\Rightarrow X\to Z$). Fermeture $X^+$ : tous les attributs déterminés par X.`,
    R`**Clé** (candidate) : ensemble minimal d'attributs qui détermine tous les autres ($X^+$ = tous les attributs). DF **élémentaire** : aucune partie stricte de X ne détermine Y. DF **directe** : non obtenue par transitivité.`]},
  n_fn:{k:'Formes normales', t:R`1FN, 2FN, 3FN, BCNF`, b:[
    R`**1FN** : tous les attributs sont **atomiques** (une seule valeur, pas de liste ni d'attribut composé) et la relation a une clé.`,
    R`**2FN** : 1FN et tout attribut **non clé** dépend de **toute** la clé (pas de dépendance partielle d'une partie de clé). Une relation 1FN dont la clé n'a qu'un attribut est automatiquement 2FN.`,
    R`**3FN** : 2FN et tout attribut non clé dépend **directement** de la clé (pas de dépendance transitive entre attributs non clés). **BCNF** : pour toute DF non triviale $X\to Y$, X est une super-clé.`,
    R`Normaliser = décomposer sans perte (jointure naturelle des morceaux = relation initiale) en préservant les dépendances, pour éviter redondances et anomalies d'insertion, de mise à jour et de suppression.`]}
});

Object.assign(CL, {
  mcd:{nom:R`Le MCD (entités, associations, cardinalités)`, f:['m_voc'],
    intu:R`Le MCD, c'est le **dessin du métier** avant de penser aux tables : des boîtes (les choses qu'on gère : étudiants, cours) reliées par des ovales (les verbes : suivre, enseigner). Les cardinalités répondent pour chaque côté à « au minimum / au maximum, combien de fois ? ».`,
    clair:R`Pour poser une cardinalité près d'une entité E : « **un** E participe au minimum … et au maximum … fois ». Min 0 = facultatif, 1 = obligatoire. Max 1 = au plus une fois, n = plusieurs.`,
    ex:R`« Un étudiant appartient à une seule promo ; une promo a 0 ou plusieurs étudiants » : ETUDIANT **1,1** — APPARTENIR — **0,n** PROMO.`,
    piege:R`Ne pas inverser les côtés : la cardinalité écrite près d'ETUDIANT parle d'**un étudiant**. Et ne jamais mettre {{id_promo}} dans ETUDIANT au niveau MCD : c'est l'association qui porte le lien.`},
  passage:{nom:R`Passer du MCD au MLD puis au MPD`, f:['m_pass','m_mpd'],
    intu:R`Deux règles font 90 % du travail : « **un à plusieurs** → la clé du côté n descend comme clé étrangère côté 1 » et « **plusieurs à plusieurs** → nouvelle table avec les deux clés ».`,
    clair:R`Regarder les **max** des deux côtés : (?,1)–(?,n) → clé étrangère dans la table du côté (?,1) ; (?,n)–(?,n) → table d'association, clé primaire composée ; les propriétés de l'association vont là où va le lien. MPD : CREATE TABLE avec types et contraintes.`,
    ex:R`APPARTENIR (ETUDIANT 1,1 / PROMO 0,n) → Etudiant(<u>id_etu</u>, …, #id_promo). SUIVRE (0,n / 0,n, note) → Inscription(<u>#id_etu, #id_cours</u>, note).`,
    piege:R`Mettre la clé étrangère du mauvais côté (dans Promo, il faudrait une liste d'étudiants : impossible en 1FN). Et oublier que la propriété « note » de SUIVRE part dans la table d'association, pas dans Etudiant.`},
  df:{nom:R`Dépendances fonctionnelles et clés`, f:['n_df'],
    intu:R`« Si je connais X, je connais Y » : le numéro d'étudiant donne son nom, le code postal donne la ville. Une **clé**, c'est le plus petit ensemble qui permet de tout retrouver.`,
    clair:R`Pour trouver une clé : partir des attributs qui n'apparaissent **jamais à droite** d'une DF (ils sont forcément dans toute clé), calculer leur fermeture, ajouter le minimum d'attributs jusqu'à obtenir tous les attributs.`,
    ex:R`R(A,B,C,D,E), $A\to B$, $B\to C$, $CD\to E$ : A et D ne sont jamais à droite ; $\{A,D\}^+=\{A,D,B,C,E\}$ : la clé est AD.`,
    piege:R`Une DF se lit dans un sens : code_postal → ville ne veut pas dire ville → code_postal.`},
  fn:{nom:R`Normaliser : 1FN, 2FN, 3FN`, f:['n_fn','n_df'],
    intu:R`Chaque forme normale chasse une **redondance**. 1FN : une case = une valeur. 2FN : rien ne dépend d'un **morceau** de clé. 3FN : rien ne dépend d'un attribut **non clé**. Le slogan : « la clé, toute la clé, rien que la clé ».`,
    clair:R`Méthode : 1) rendre atomique (éclater les listes en une table) ; 2) pour chaque DF partielle $K_1\to Y$ ($K_1$ partie de la clé), sortir $(K_1, Y)$ dans une table ; 3) pour chaque DF transitive $A\to B$ (A non clé), sortir $(A, B)$ et garder A comme clé étrangère.`,
    ex:R`Employe(id, nom, code_dept, nom_dept) : id → code_dept → nom_dept, transitive. On sort Departement(<u>code_dept</u>, nom_dept) et on garde Employe(<u>id</u>, nom, #code_dept).`,
    piege:R`Une décomposition doit être **sans perte** : la table qui garde l'attribut commun (clé étrangère) est indispensable pour pouvoir refaire la jointure.`}
});

var GC = [
  {n:1, short:'Merise', title:'Le MCD', hero:'#0f766e'},
  {n:2, short:'Merise', title:'MCD → MLD → MPD', hero:'#1d4ed8'},
  {n:3, short:'Normalisation', title:'Dépendances et formes normales', hero:'#7c3aed'}
];

var EXC = [
{ id:'m-ce1', g:1, ce:true, icon:'book', title:'Vocabulaire du MCD sur une bibliothèque', tags:['Cours','Entité, association','Cardinalités'],
  idee:R`Avant tout exercice, savoir nommer chaque élément d'un MCD et lire une cardinalité dans le bon sens.`,
  intro:[R`MCD d'une bibliothèque :`, {fig:'mcd_biblio'}, R`Identifier entités, identifiants, propriétés, associations, propriété d'association, et lire chaque cardinalité en français.`], qs:[],
  cours:['mcd'],
  methode:[K('Boîtes et ovales', R`Boîte = entité ; ovale = association.`), K('Identifiant', R`Souligné, premier attribut.`), K('Lire', R`« Un ADHERENT emprunte au minimum 0, au maximum n livres. »`)],
  corrige:[{q:'Lecture', s:[1,2,3], b:[R`Entités : ADHERENT (identifiant num_adh), LIVRE (isbn), AUTEUR (id_auteur). Associations : EMPRUNTER (porteuse de date_emprunt) et ECRIRE.`,
    R`EMPRUNTER : un adhérent emprunte **0 à n** livres ; un livre est emprunté **0 à n** fois. ECRIRE : un livre est écrit par **1 à n** auteurs ; un auteur a écrit **1 à n** livres.`,
    R`date_emprunt est une propriété de l'association : elle ne dépend ni du seul adhérent, ni du seul livre, mais du couple (adhérent, livre).`,
    {note:R`Ton dossier ne contenait aucun cours de BDD : cette fiche suit les conventions Merise les plus courantes en France (cardinalités près de l'entité concernée). Si ton prof utilise la notation UML (multiplicités de l'autre côté) ou « pattes de corbeau », les règles sont les mêmes mais **la position des nombres s'inverse** : vérifie sur ton cours.`}]}],
  concl:R`Entité, identifiant, propriété, association (porteuse ou non), cardinalités (min,max) près de l'entité.`
},
{ id:'m-1', g:1, icon:'pencil', title:'Traduire des phrases en cardinalités', tags:['Exercice type','Cardinalités'],
  idee:R`Chaque phrase de gestion donne une cardinalité : « au plus un » → max 1, « plusieurs » → max n, « obligatoirement » → min 1, « peut ne pas » → min 0.`,
  intro:[R`Donner les cardinalités : 1) Un client passe 0 ou plusieurs commandes ; une commande est passée par un seul client. 2) Un salarié travaille dans un seul service ; un service emploie au moins un salarié. 3) Une personne possède au plus un passeport ; un passeport appartient à une seule personne. 4) Un étudiant s'inscrit à au moins un cours ; un cours peut n'avoir aucun inscrit. 5) Un livre a un ou plusieurs auteurs ; un auteur a écrit au moins un livre. Préciser le type de lien (un à plusieurs, plusieurs à plusieurs, un à un).`], qs:[],
  cours:['mcd'],
  methode:[K('Un côté à la fois', R`Une phrase par entité.`), K('Min puis max', R`Obligatoire ? Plusieurs ?`), K('Type de lien', R`Comparer les deux max.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[{tbl:{h:['Phrase','Côté 1','Association','Côté 2','Lien'], r:[['1','CLIENT 0,n','PASSER','COMMANDE 1,1','un à plusieurs'],['2','SALARIE 1,1','TRAVAILLER','SERVICE 1,n','un à plusieurs'],['3','PERSONNE 0,1','POSSEDER','PASSEPORT 1,1','un à un'],['4','ETUDIANT 1,n','S\'INSCRIRE','COURS 0,n','plusieurs à plusieurs'],['5','LIVRE 1,n','ECRIRE','AUTEUR 1,n','plusieurs à plusieurs']]}}]}],
  concl:R`max 1 / max n décident du type de lien, et donc de la traduction en tables.`
},
{ id:'m-2', g:1, icon:'layers', title:'Construire le MCD de l\'école', tags:['Exercice type','Énoncé → MCD','Association porteuse'],
  idee:R`On souligne les **noms** (entités ou propriétés) et les **verbes** (associations) de l'énoncé, puis on pose les cardinalités phrase par phrase. Ce MCD sert ensuite à toute la partie SQL.`,
  intro:[R`Une école veut gérer ses étudiants (numéro, nom, prénom, ville, année de naissance), regroupés en promotions (numéro, libellé) : chaque étudiant appartient à une seule promo. Les cours ont un numéro, un intitulé et un coefficient ; un étudiant peut suivre plusieurs cours et obtient une note dans chacun. Chaque cours est assuré par au plus un professeur (numéro, nom) ; un professeur peut assurer plusieurs cours, ou aucun.`], qs:[],
  cours:['mcd'],
  methode:[K('Entités', R`Noms qui ont un identifiant propre.`), K('Associations', R`Verbes reliant ces noms.`), K('Propriétés d\'association', R`Ce qui dépend de deux entités à la fois (la note).`), K('Cardinalités', R`Phrase par phrase.`, R`Un cours « assuré par au plus un professeur » : min 0, max 1.`)],
  corrige:[{q:'MCD', s:[1,2,3,4], b:[{fig:'mcd_ecole', cap:'MCD de l\'école'},
    R`APPARTENIR : un étudiant appartient à **1,1** promo ; une promo a **0,n** étudiants. SUIVRE (porte **note**) : **0,n** des deux côtés. ENSEIGNER : un cours a **0,1** professeur ; un professeur assure **0,n** cours.`,
    R`La **note** ne peut pas être dans ETUDIANT (elle dépend aussi du cours) ni dans COURS : elle va sur l'association SUIVRE.`]}],
  concl:R`4 entités, 3 associations dont une porteuse (note).`
},
{ id:'m-3', g:1, icon:'repeat', title:'Association réflexive et ternaire', tags:['Exercice type','Réflexive','Ternaire'],
  idee:R`Une association peut relier une entité à **elle-même** (un salarié encadre d'autres salariés) ou relier **trois** entités (un prof enseigne une matière dans une salle à un créneau).`,
  intro:[R`1) Chaque salarié a au plus un supérieur hiérarchique, qui est lui-même un salarié ; un salarié peut encadrer plusieurs salariés. Modéliser et passer au MLD. 2) Un professeur enseigne une matière dans une salle à un créneau donné ; un même professeur peut enseigner plusieurs matières, dans plusieurs salles. Modéliser et passer au MLD.`], qs:[],
  cours:['mcd','passage'],
  methode:[K('Réflexive', R`Deux pattes vers la même entité, chacune avec un rôle (chef, subordonné).`), K('Ternaire', R`Un seul ovale relié aux trois entités ; table dont la clé combine les trois clés.`)],
  corrige:[{q:'Réponses', s:[1,2], b:[R`1) SALARIE — ENCADRER — SALARIE : rôle « chef » **0,n**, rôle « subordonné » **0,1** (le directeur n'a pas de chef). C'est un « un à plusieurs » : MLD **Salarie(<u>id_sal</u>, nom, #id_chef)**, où id_chef référence Salarie(id_sal) et peut être NULL.`,
    R`2) PROFESSEUR, MATIERE, SALLE reliés par ENSEIGNER (porteuse de créneau), 0,n de chaque côté. MLD : **Enseigner(<u>#id_prof, #id_matiere, #id_salle, creneau</u>)** (le créneau entre dans la clé si un même trio peut se répéter à plusieurs créneaux).`,
    {code:R`CREATE TABLE Salarie (
    id_sal   INTEGER PRIMARY KEY,
    nom      VARCHAR(30) NOT NULL,
    id_chef  INTEGER REFERENCES Salarie(id_sal)   -- NULL pour le directeur
);`}]}],
  concl:R`Réflexive « un à plusieurs » → clé étrangère vers la même table ; ternaire → table à clé triple.`
},
{ id:'m-4', g:1, icon:'alert', title:'Trouver les erreurs d\'un MCD', tags:['Exercice type','Règles du MCD'],
  idee:R`Un correcteur repère toujours les mêmes fautes : propriété calculée, propriété répétée, clé étrangère dans une entité, propriété mal placée.`,
  intro:[R`On propose : ETUDIANT(<u>id_etu</u>, nom, age, tel1, tel2, adresse, id_promo, moyenne, note) relié à COURS par SUIVRE. Corriger.`], qs:[],
  cours:['mcd','fn'],
  methode:[K('Calculable ?', R`age, moyenne.`), K('Répété ou composé ?', R`tel1, tel2, adresse.`), K('Lien déguisé ?', R`id_promo.`), K('Bonne place ?', R`note.`)],
  corrige:[{q:'Corrections', s:[1,2,3,4], b:[{tbl:{h:['Propriété','Problème','Correction'], r:[['age','Calculable (change chaque année)','Stocker annee_naiss ou date_naiss'],['moyenne','Calculable à partir des notes','À calculer par requête (AVG)'],['tel1, tel2','Propriété répétée','Entité TELEPHONE ou limiter à un seul numéro'],['adresse','Composée (rue, CP, ville)','Éclater en rue, code_postal, ville'],['id_promo','Clé étrangère dans un MCD','Association APPARTENIR vers PROMO'],['note','Dépend de l\'étudiant ET du cours','Propriété de SUIVRE']]}}]}],
  concl:R`Pas de calculé, pas de répété, pas de clé étrangère, chaque propriété à sa place.`
},
{ id:'t-ce1', g:2, ce:true, icon:'route', title:'Les règles de passage MCD → MLD', tags:['Cours','Un à plusieurs','Plusieurs à plusieurs'],
  idee:R`On regarde seulement les **max** des deux côtés de chaque association. Le reste suit.`,
  intro:[R`Appliquer les règles aux associations de l'exercice 1 (client/commande, salarié/service, personne/passeport, étudiant/cours, livre/auteur).`], qs:[],
  cours:['passage'],
  methode:[K('Entités → tables', R`Identifiant → clé primaire.`), K('max 1 / max n', R`Clé étrangère du côté max 1.`), K('max n / max n', R`Table d'association.`), K('un à un', R`Clé étrangère côté 1,1 + UNIQUE.`)],
  corrige:[{q:'Traductions', s:[1,2,3,4], b:[{tbl:{h:['Association','Traduction'], r:[['CLIENT 0,n / COMMANDE 1,1','Commande(<u>num_cmd</u>, date, #num_client) — NOT NULL'],['SALARIE 1,1 / SERVICE 1,n','Salarie(<u>id_sal</u>, nom, #id_service) — NOT NULL'],['PERSONNE 0,1 / PASSEPORT 1,1','Passeport(<u>num_passeport</u>, date_exp, #id_personne) — NOT NULL UNIQUE'],['ETUDIANT 1,n / COURS 0,n','Inscription(<u>#id_etu, #id_cours</u>)'],['LIVRE 1,n / AUTEUR 1,n','Ecrire(<u>#isbn, #id_auteur</u>)']]}},
    R`Le minimum 1 côté n (« un service emploie au moins un salarié », « un étudiant a au moins un cours ») ne se traduit pas par une simple contrainte de table : il faudrait un déclencheur (trigger) ou un contrôle applicatif. On le signale en commentaire.`]}],
  concl:R`max 1 → clé étrangère ; n–n → table ; 1–1 → clé étrangère UNIQUE.`
},
{ id:'t-1', g:2, icon:'table', title:'MLD de l\'école', tags:['Exercice type','Clés primaires et étrangères'],
  idee:R`On applique les règles au MCD de l'école (exercice 2) : 4 entités → 4 tables, et SUIVRE (n–n) → 1 table de plus.`,
  intro:[{fig:'mcd_ecole'}, R`Écrire le MLD (clé primaire soulignée, clé étrangère précédée de #).`], qs:[],
  cours:['passage'],
  methode:[K('Entités', R`Promo, Etudiant, Cours, Prof.`), K('APPARTENIR (1,1 / 0,n)', R`#id_promo dans Etudiant.`), K('ENSEIGNER (0,1 / 0,n)', R`#id_prof dans Cours, peut être NULL.`), K('SUIVRE (n / n, note)', R`Table Inscription.`)],
  corrige:[{q:'MLD', s:[1,2,3,4], b:[{code:R`Promo       (id_promo, libelle)
Etudiant    (id_etu, nom, prenom, ville, annee_naiss, #id_promo)
Prof        (id_prof, nom)
Cours       (id_cours, intitule, coef, #id_prof)
Inscription (#id_etu, #id_cours, note)

Cles primaires : id_promo ; id_etu ; id_prof ; id_cours ; (id_etu, id_cours)
#id_promo -> Promo, NOT NULL (1,1) ; #id_prof -> Prof, NULL autorise (0,1)`, lang:'MLD'}]}],
  concl:R`5 tables ; Inscription a une clé primaire composée.`
},
{ id:'t-2', g:2, icon:'db', title:'MPD : créer les tables de l\'école en SQL', tags:['Exercice type','CREATE TABLE','Contraintes'],
  idee:R`Le MPD, c'est le MLD écrit en SQL avec des **types** et des **contraintes**. C'est cette base qu'on interroge dans toute la partie SQL.`,
  intro:[R`Écrire les CREATE TABLE : libellé de promo unique, coefficient entre 1 et 5, note entre 0 et 20, année de naissance après 1950, suppression d'un étudiant entraînant celle de ses inscriptions.`], qs:[],
  cours:['passage'],
  methode:[K('Ordre', R`Tables sans clé étrangère d'abord.`), K('Types', R`INTEGER, VARCHAR(n), DECIMAL(4,2).`), K('Contraintes', R`PK, FK, NOT NULL, UNIQUE, CHECK, ON DELETE.`)],
  corrige:[{q:'Script', s:[1,2,3], b:[{code:R`CREATE TABLE Promo (
    id_promo  INTEGER PRIMARY KEY,
    libelle   VARCHAR(30) NOT NULL UNIQUE
);
CREATE TABLE Prof (
    id_prof   INTEGER PRIMARY KEY,
    nom       VARCHAR(30) NOT NULL
);
CREATE TABLE Etudiant (
    id_etu      INTEGER PRIMARY KEY,
    nom         VARCHAR(30) NOT NULL,
    prenom      VARCHAR(30) NOT NULL,
    ville       VARCHAR(30),
    annee_naiss INTEGER CHECK (annee_naiss > 1950),
    id_promo    INTEGER NOT NULL REFERENCES Promo(id_promo)
);
CREATE TABLE Cours (
    id_cours  INTEGER PRIMARY KEY,
    intitule  VARCHAR(40) NOT NULL,
    coef      INTEGER NOT NULL CHECK (coef BETWEEN 1 AND 5),
    id_prof   INTEGER REFERENCES Prof(id_prof)
);
CREATE TABLE Inscription (
    id_etu    INTEGER REFERENCES Etudiant(id_etu) ON DELETE CASCADE,
    id_cours  INTEGER REFERENCES Cours(id_cours),
    note      DECIMAL(4,2) CHECK (note BETWEEN 0 AND 20),
    PRIMARY KEY (id_etu, id_cours)
);`},
    R`Forme longue équivalente pour une clé étrangère : {{CONSTRAINT fk_etu_promo FOREIGN KEY (id_promo) REFERENCES Promo(id_promo)}}. Ce script a été exécuté tel quel pour produire tous les résultats de la partie SQL.`]}],
  concl:R`CREATE TABLE dans l'ordre des dépendances, avec PK, FK, NOT NULL, UNIQUE, CHECK.`
},
{ id:'n-ce1', g:3, ce:true, icon:'sigma', title:'Dépendances fonctionnelles, fermeture et clé', tags:['Cours','Armstrong','Fermeture'],
  idee:R`On trouve une clé avec la fermeture : on part des attributs indispensables et on regarde tout ce qu'on en déduit par les DF.`,
  intro:[R`R(A, B, C, D, E) avec $F=\{A\to B,\ B\to C,\ CD\to E\}$. 1) Calculer $A^+$ et $\{A,D\}^+$. 2) Trouver la (les) clé(s). 3) $A\to C$ est-elle dans $F^+$ ?`], qs:[],
  cours:['df'],
  methode:[K('Fermeture', R`Partir de X, ajouter la partie droite de toute DF dont la partie gauche est incluse, jusqu'à stabilité.`), K('Attributs jamais à droite', R`Ils sont dans toute clé.`)],
  corrige:[{q:'Réponses', s:[1,2], b:[R`1) $A^+$ : $A\to B$ donne B, $B\to C$ donne C ; $CD\to E$ impossible sans D : $A^+=\{A,B,C\}$. $\{A,D\}^+=\{A,D,B,C\}$ puis $CD\to E$ : $\{A,B,C,D,E\}$.`,
    R`2) A et D n'apparaissent jamais à droite : ils sont dans toute clé. Comme $\{A,D\}^+$ contient tout et qu'aucun des deux seul ne suffit, **AD est l'unique clé**.`,
    R`3) Oui, par transitivité : $A\to B$ et $B\to C$ donnent $A\to C$.`]}],
  concl:R`$\{A,D\}^+$ = tous les attributs : clé AD.`
},
{ id:'n-1', g:3, icon:'filter', title:'Mettre en 1FN', tags:['Exercice type','Atomicité'],
  idee:R`Une case = une seule valeur. Une liste de téléphones dans une case se transforme en une table à part, une ligne par téléphone.`,
  intro:[{tbl:{h:['id_etu','nom','telephones','adresse'], r:[['1','Benali','06 11 22 33 44, 07 55 66 77 88','12 rue des Lilas 95000 Cergy'],['2','Martin','06 99 88 77 66','3 av. Foch 75016 Paris']]}}, R`Cette table est-elle en 1FN ? La normaliser.`], qs:[],
  cours:['fn'],
  methode:[K('Repérer', R`Liste (telephones) et attribut composé (adresse).`), K('Éclater', R`Liste → nouvelle table ; composé → plusieurs colonnes.`)],
  corrige:[{q:'Solution', s:[1,2], b:[R`Non : telephones contient une **liste**, adresse est **composée**. On ne peut pas chercher simplement « tous les étudiants de Cergy » ni « qui a tel numéro ».`,
    {code:R`Etudiant  (id_etu, nom, rue, code_postal, ville)
Telephone (#id_etu, numero)          -- cle primaire (id_etu, numero)`, lang:'MLD'}]}],
  concl:R`Liste → table à part ; composé → colonnes atomiques.`
},
{ id:'n-2', g:3, icon:'filter', title:'Passer en 2FN : dépendance partielle', tags:['Exercice type','Clé composée'],
  idee:R`Avec une clé composée (commande, produit), la désignation du produit ne dépend que du **produit** : c'est une dépendance partielle, elle provoque des redondances.`,
  intro:[R`LigneCommande(<u>num_cmd, ref_prod</u>, designation, prix_unitaire, quantite), avec ref_prod → designation, prix_unitaire et (num_cmd, ref_prod) → quantite. Quelle forme normale ? Quelles anomalies ? Décomposer.`], qs:[],
  cours:['fn','df'],
  methode:[K('Clé', R`(num_cmd, ref_prod).`), K('Chercher les DF partielles', R`Une partie de la clé détermine un attribut non clé.`), K('Sortir', R`(ref_prod, designation, prix_unitaire).`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`1FN mais **pas 2FN** : designation et prix_unitaire dépendent de ref_prod seul.`,
    R`Anomalies : la désignation est recopiée dans chaque ligne de commande (mise à jour : changer un prix = modifier des centaines de lignes) ; on ne peut pas enregistrer un produit jamais commandé (insertion) ; supprimer la seule commande d'un produit fait disparaître le produit (suppression).`,
    {code:R`Produit       (ref_prod, designation, prix_unitaire)
LigneCommande (#num_cmd, #ref_prod, quantite)`, lang:'MLD'}, R`Les deux tables sont en 3FN. La jointure sur ref_prod redonne la table initiale (décomposition sans perte).`]}],
  concl:R`DF d'une partie de la clé → table à part avec cette partie comme clé.`
},
{ id:'n-3', g:3, icon:'filter', title:'Passer en 3FN : dépendance transitive', tags:['Exercice type','Transitivité'],
  idee:R`Le nom du département dépend du **code** du département, qui dépend lui-même de l'employé : la clé ne détermine le nom qu'à travers un intermédiaire non clé.`,
  intro:[R`Employe(<u>id_emp</u>, nom, code_dept, nom_dept, ville_dept) avec id_emp → nom, code_dept et code_dept → nom_dept, ville_dept. Forme normale ? Décomposer.`], qs:[],
  cours:['fn','df'],
  methode:[K('2FN ?', R`Clé à un attribut : oui.`), K('Transitive ?', R`code_dept (non clé) → nom_dept.`), K('Sortir', R`Departement(code_dept, …).`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`2FN (clé simple) mais **pas 3FN** : id_emp → code_dept → nom_dept, ville_dept. Le nom du département est répété pour chaque employé.`,
    {code:R`Departement (code_dept, nom_dept, ville_dept)
Employe     (id_emp, nom, #code_dept)`, lang:'MLD'}]}],
  concl:R`Attribut non clé qui en détermine d'autres → il devient clé d'une nouvelle table.`
},
{ id:'n-4', g:3, icon:'calc', title:'Normaliser une facture jusqu\'en 3FN', tags:['Exercice type complet','1FN → 3FN'],
  idee:R`Le cas d'examen classique : une grosse table « tout-en-un ». On liste les DF, on trouve la clé, puis on découpe étape par étape.`,
  intro:[R`Facture(num_fact, date_fact, num_client, nom_client, ville_client, ref_prod, libelle, prix, qte). Une facture concerne un client et contient plusieurs produits. DF : num_fact → date_fact, num_client ; num_client → nom_client, ville_client ; ref_prod → libelle, prix ; (num_fact, ref_prod) → qte.`],
  qs:[{n:'1',t:R`Clé de la relation.`},{n:'2',t:R`Forme normale actuelle, justifier.`},{n:'3',t:R`Décomposer en 2FN puis en 3FN. Donner le MLD final.`}],
  cours:['fn','df'],
  methode:[K('Clé', R`Attributs jamais à droite : num_fact, ref_prod.`), K('2FN', R`Sortir ce qui dépend de num_fact seul, de ref_prod seul.`), K('3FN', R`Dans la partie facture, num_client → nom, ville.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`1) $\{num\_fact, ref\_prod\}^+$ = tous les attributs : clé **(num_fact, ref_prod)**.`,
    R`2) 1FN (valeurs atomiques), **pas 2FN** : date_fact, num_client, … dépendent de num_fact seul ; libelle, prix de ref_prod seul.`,
    R`3) 2FN : FactureEntete(<u>num_fact</u>, date_fact, num_client, nom_client, ville_client), Produit(<u>ref_prod</u>, libelle, prix), Ligne(<u>num_fact, ref_prod</u>, qte). FactureEntete n'est pas 3FN (num_client → nom_client, ville_client) : on sort Client.`,
    {code:R`Client  (num_client, nom_client, ville_client)
Facture (num_fact, date_fact, #num_client)
Produit (ref_prod, libelle, prix)
Ligne   (#num_fact, #ref_prod, qte)`, lang:'MLD final (3FN, et même BCNF)'}]}],
  concl:R`Client, Facture, Produit, Ligne : la clé, toute la clé, rien que la clé.`
},
{ id:'n-5', g:3, icon:'sigma', title:'Décomposer R(A,B,C,D,E) en 3FN', tags:['Exercice type','Synthèse','BCNF'],
  idee:R`Version abstraite du même travail : une table par DF (après avoir regroupé les mêmes parties gauches), plus une table contenant la clé si aucune ne la contient.`,
  intro:[R`R(A, B, C, D, E), $F=\{A\to B,\ B\to C,\ CD\to E\}$ (clé AD, voir l'exemple du cours). Quelle forme normale ? Décomposer en 3FN sans perte et en préservant les DF.`], qs:[],
  cours:['fn','df'],
  methode:[K('Forme normale', R`$A\to B$ : A est une partie de la clé AD.`), K('Une relation par DF', R`(A,B), (B,C), (C,D,E).`), K('Clé présente ?', R`Sinon ajouter (A,D).`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[R`$A\to B$ est une dépendance partielle (A ⊂ AD) : R est seulement en **1FN**.`,
    R`Synthèse : R1(<u>A</u>, B), R2(<u>B</u>, C), R3(<u>C, D</u>, E) ; aucune ne contient la clé AD, on ajoute R4(<u>A, D</u>).`,
    R`Chaque partie gauche est clé de sa relation : la décomposition est en 3FN et même en BCNF ; elle préserve les trois DF et est sans perte grâce à R4.`]}],
  concl:R`R1(A,B), R2(B,C), R3(C,D,E), R4(A,D).`
}
];

var CHC = {id:'conception', label:'Conception', short:'MCD/3FN', home:'accueil-conception', EX:EXC, GROUPS:GC,
  kicker:'Partie I',
  title:'Conception : MCD, MLD, MPD et formes normales',
  sub:'Construire un MCD à partir d\'un énoncé, le traduire en tables (MLD) puis en SQL (MPD), et normaliser jusqu\'en 3FN. Le MCD de l\'école construit ici sert de base à toute la partie SQL.'};
