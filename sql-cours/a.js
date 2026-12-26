var LA=[
{ id:'pourquoi', g:1, icon:'db', title:'Pourquoi une base de données ?', tags:[],
  phrase:R`Une bonne base stocke chaque information **une seule fois**, et relie les tables entre elles par des **clés**.`,
  b:[
    {note:R`Tu n'as pas pu me donner de support de BDD. Ce cours suit le programme habituel d'ING1 avec les conventions Merise les plus courantes. Vérifie surtout la **notation des cardinalités** de ton prof.`},
    {h:'Le problème : tout dans une seule feuille'},
    {tbl:{txt:1,h:['nom','promo','cours','prof','note'],r:[['Benali','ING1 GM','Optimisation','Nguyen','17'],['Benali','ING1 GM','Bases de données','Durand','15'],['Koné','ING1 GI','Optimisation','Nguyen','14']]}},
    {tbl:{txt:1,h:['Anomalie','Exemple'],r:[['Mise à jour','Nguyen change de nom : il faut corriger partout, et on en oublie une'],['Insertion','Impossible d\'ajouter un cours sans étudiant'],['Suppression','Effacer le dernier inscrit fait disparaître le cours']]}},
    {h:'La solution : plusieurs tables reliées'},
    {sym:[['table (relation)','un type de chose : Etudiant, Cours'],['ligne (tuple)','une chose : Benali'],['colonne (attribut)','une information : la ville'],['clé primaire','la colonne qui identifie chaque ligne, unique et jamais vide'],['clé étrangère','une colonne qui contient la clé primaire d\'une autre table : c\'est le lien']]},
    {h:'Les quatre étapes d\'un projet, et d\'un sujet de partiel'},
    {steps:[['MCD, modèle conceptuel','Le dessin : des boîtes et des ovales. Aucune table.'],['MLD, modèle logique','La liste des tables, avec leurs clés.'],['MPD, modèle physique','Le SQL de création, avec les types.'],['Requêtes','On interroge.']]},
    {intu:R`Plan de l'architecte (MCD), plan coté (MLD), maison construite (MPD), et on y habite (SQL).`}
  ],
  q:[[R`Pourquoi le nom ne peut-il pas être la clé primaire d'Etudiant ?`,R`Deux étudiants peuvent s'appeler pareil. Il faut une valeur unique : un numéro.`]],
  td:'exemples du cours 1 et 2, partie Conception' },
{ id:'mcd', g:1, icon:'pencil', title:'Lire et construire un MCD', tags:[],
  phrase:R`**Boîte** = une chose qu'on gère (entité). **Ovale** = un verbe qui les relie (association).`,
  b:[
    {fig:'mcd_ecole',cap:'Le MCD de l\'école, utilisé dans tout le cours'},
    {sym:[['entité','une boîte : ETUDIANT, COURS'],['identifiant','sa propriété soulignée, qui la distingue'],['propriété','une information simple : nom, ville'],['association','un verbe : SUIVRE, ENSEIGNER'],['association porteuse','elle a sa propre propriété : la note']]},
    {steps:[['Souligner les noms',R`Un nom qui a un identifiant et plusieurs informations : **entité**. Sinon, c'est une propriété.`],['Entourer les verbes','« suit », « appartient à », « enseigne » : associations.'],['Placer chaque propriété',R`De quoi dépend-elle ? D'une entité, ou du **couple** ?`],['Poser les cardinalités','Phrase par phrase (leçon suivante).']]},
    {intu:R`Où mettre la **note** ? Pas dans ETUDIANT : il en a plusieurs. Pas dans COURS : elle change selon l'étudiant. Elle dépend des deux : sur l'association SUIVRE.`},
    {h:'Les fautes qui coûtent des points'},
    {tbl:{txt:1,h:['Faute','Exemple','Correction'],r:[['Propriété calculable','age, moyenne','année de naissance ; la moyenne se calcule en SQL'],['Propriété répétée','tel1, tel2, tel3','une entité TELEPHONE'],['Propriété composée','adresse','rue, code postal, ville'],['Clé étrangère dans un MCD','id_promo dans ETUDIANT','l\'association APPARTENIR suffit'],['Même information deux fois','nom du prof dans COURS','l\'association ENSEIGNER']]}}
  ],
  q:[[R`« Une commande contient des produits, chacun en une certaine quantité ». Où va la quantité ?`,R`Sur l'association CONTENIR entre COMMANDE et PRODUIT : elle dépend du couple.`]],
  td:'exemple du cours 1, ex. 2 et 4, partie Conception' },
{ id:'card', g:1, icon:'link', title:'Les cardinalités', tags:[],
  phrase:R`Pour **une** occurrence de l'entité : elle participe au **minimum** combien de fois, au **maximum** combien de fois ?`,
  b:[
    {tbl:{txt:1,h:['Cardinalité','Se lit','Mots de l\'énoncé'],r:[['0,1','au plus un','« peut avoir un », « au plus »'],['1,1','exactement un','« un seul », « obligatoirement un »'],['0,n','zéro, un ou plusieurs','« peut », « plusieurs ou aucun »'],['1,n','au moins un','« un ou plusieurs », « au moins un »']]}},
    {steps:[['Choisir un côté',R`« **Un** étudiant… »`],['Le minimum',R`Peut-il ne participer à aucune fois ? Oui : 0. Non : 1.`],['Le maximum',R`Peut-il participer plusieurs fois ? Oui : n. Non : 1.`],['Écrire à côté de cette entité','Puis refaire pour l\'autre côté.']]},
    {ex:['« Un étudiant appartient à une seule promo ; une promo peut être vide ou avoir plusieurs étudiants »',[R`Côté ETUDIANT : au moins 1, au plus 1, donc **1,1**.`,R`Côté PROMO : au moins 0, au plus plusieurs, donc **0,n**.`]]},
    {pg:R`En Merise, la cardinalité écrite près d'ETUDIANT parle d'**un étudiant**. En UML c'est l'inverse : la multiplicité est écrite de l'autre côté. Regarde la notation de ton cours.`},
    {h:'Deux cas particuliers'},
    {def:['Association réflexive',R`Une entité reliée à elle-même : SALARIE **0,1** (est encadré par) — ENCADRER — **0,n** (encadre) SALARIE. On écrit le **rôle** sur chaque patte.`]},
    {def:['Association ternaire',R`Trois entités reliées par un même ovale : un prof enseigne une matière dans une salle. À utiliser seulement si l'information dépend des trois **à la fois**.`]}
  ],
  q:[[R`« Un livre est écrit par un ou plusieurs auteurs ; un auteur a écrit au moins un livre ». Cardinalités ?`,R`LIVRE 1,n — ECRIRE — 1,n AUTEUR.`]],
  td:'ex. 1 et 3, partie Conception' },
{ id:'mld', g:2, icon:'route', title:'Du MCD aux tables (MLD)', tags:[],
  phrase:R`Tu ne regardes que les deux **max**. Un « 1 » : clé étrangère. Deux « n » : nouvelle table.`,
  b:[
    {w:'card'},
    {steps:[['Chaque entité → une table','Son identifiant devient la clé primaire.'],[R`Max 1 d'un côté, n de l'autre`,R`La clé du côté **n** devient clé étrangère dans la table du côté **1**.`],['Max n des deux côtés',R`Une **nouvelle table** : sa clé primaire est formée des deux clés. Les propriétés de l'association y vont.`],['Max 1 des deux côtés',R`Clé étrangère **UNIQUE**, plutôt du côté 1,1.`]]},
    {ex:['L\'école',[R`APPARTENIR (1,1 / 0,n) : {{#id_promo}} dans Etudiant.`,R`ENSEIGNER (0,1 / 0,n) : {{#id_prof}} dans Cours, éventuellement NULL.`,R`SUIVRE (0,n / 0,n, note) : table Inscription.`]]},
    {code:`Promo       (id_promo, libelle)
Etudiant    (id_etu, nom, prenom, ville, annee_naiss, #id_promo)
Prof        (id_prof, nom)
Cours       (id_cours, intitule, coef, #id_prof)
Inscription (#id_etu, #id_cours, note)      cle : (id_etu, id_cours)`,lang:'MLD'},
    {intu:R`Pourquoi la clé étrangère va du côté « 1 » ? Parce qu'une case contient **une** valeur. Un étudiant a une promo : une case suffit. Une promo a 30 étudiants : ça ne rentre pas dans une case.`},
    {pg:R`Le minimum ne change pas les tables, il décide du NULL : min 1 du côté qui reçoit la clé étrangère → {{NOT NULL}}, min 0 → NULL autorisé.`},
    {def:['Réflexive',R`SALARIE encadre SALARIE (0,1 / 0,n) : {{Salarie(id_sal, nom, #id_chef)}}, où {{id_chef}} référence la même table.`]}
  ],
  q:[[R`CLIENT 0,n — PASSER — 1,1 COMMANDE. Tables ?`,R`{{Client(num_client, …)}} et {{Commande(num_cmd, date, #num_client)}} avec {{NOT NULL}}.`]],
  td:'exemple du cours 2, ex. 3 et 5, partie Conception' },
{ id:'mpd', g:2, icon:'terminal', title:'Créer les tables (MPD) et les contraintes', tags:[],
  phrase:R`{{CREATE TABLE}} : pour chaque colonne, un **type** et des **règles** que la base fera respecter à ta place.`,
  b:[
    {code:`CREATE TABLE Etudiant (
    id_etu      INTEGER PRIMARY KEY,
    nom         VARCHAR(30) NOT NULL,
    prenom      VARCHAR(30) NOT NULL,
    ville       VARCHAR(30),
    annee_naiss INTEGER CHECK (annee_naiss > 1950),
    id_promo    INTEGER NOT NULL REFERENCES Promo(id_promo)
);

CREATE TABLE Inscription (
    id_etu    INTEGER REFERENCES Etudiant(id_etu) ON DELETE CASCADE,
    id_cours  INTEGER REFERENCES Cours(id_cours),
    note      DECIMAL(4,2) CHECK (note BETWEEN 0 AND 20),
    PRIMARY KEY (id_etu, id_cours)        -- cle composee : a la fin
);`,lang:'SQL'},
    {tbl:{txt:1,h:['Contrainte','Garantit'],r:[['{{PRIMARY KEY}}','unique et jamais NULL'],['{{REFERENCES T(c)}}','la valeur existe dans l\'autre table'],['{{NOT NULL}}','obligatoire'],['{{UNIQUE}}','pas de doublon'],['{{CHECK (…)}}','une condition sur la valeur'],['{{DEFAULT v}}','valeur mise si on n\'en donne pas']]}},
    {tbl:{txt:1,h:['Type','Pour'],r:[['{{INTEGER}}','entiers'],['{{DECIMAL(4,2)}}','4 chiffres dont 2 après la virgule : 19.75'],['{{VARCHAR(30)}}','texte de 30 caractères au plus'],['{{DATE}}','date, écrite \'2027-01-11\'']]}},
    {def:['Quand on supprime la ligne référencée',R`Par défaut : **refusé**. {{ON DELETE CASCADE}} : supprime aussi les lignes liées. {{ON DELETE SET NULL}} : met NULL.`]},
    {w:'sLmd'},
    {pg:R`**L'ordre** : crée d'abord les tables qui n'ont pas de clé étrangère (Promo, Prof), puis les autres. Pour supprimer ({{DROP TABLE}}), l'inverse.`}
  ],
  q:[[R`Que se passe-t-il si on supprime l'étudiant 6, qui a une inscription ?`,R`Son inscription est supprimée aussi, à cause de {{ON DELETE CASCADE}}.`]],
  td:'ex. 6, partie Conception, et ex. 13 de la partie SQL' },
{ id:'df', g:3, icon:'sigma', title:'Dépendances fonctionnelles et clés', tags:[],
  phrase:R`$X\to Y$ : « si je connais X, je connais Y ». Une **clé** détermine tout le reste, sans rien de superflu.`,
  b:[
    {ex:['Dans la vraie vie',[R`numéro d'étudiant → nom ✓. nom → numéro ✗ (homonymes).`,R`(étudiant, cours) → note ✓. étudiant seul → note ✗.`]]},
    {def:['Fermeture $X^+$',R`Tout ce qu'on peut déduire de X. On part de X, et on ajoute la partie droite de chaque DF dont on possède toute la partie gauche, jusqu'à ne plus rien gagner.`]},
    {w:'ferm'},
    {steps:[['Trouver une clé, étape 1',R`Prendre les attributs qui n'apparaissent **jamais à droite** : ils sont dans toute clé.`],['Étape 2','Calculer leur fermeture.'],['Étape 3',R`Elle contient tout ? C'est **la** clé. Sinon, ajouter un attribut et recommencer.`]]},
    {ex:['$A\\to B$, $B\\to C$, $CD\\to E$',[R`Jamais à droite : A et D. $\{A,D\}^+$ : avec A on a B, puis C, puis avec C et D on a E. Tout y est : la clé est **AD**.`]]},
    {def:['Règles d\'Armstrong',R`Réflexivité : $Y\subseteq X\Rightarrow X\to Y$. Augmentation : $X\to Y\Rightarrow XZ\to YZ$. Transitivité : $X\to Y$ et $Y\to Z\Rightarrow X\to Z$.`]},
    {pg:R`Une DF vient du **sens** des données, pas de l'échantillon. Si par hasard tes 5 étudiants ont des villes différentes, ça ne prouve pas ville → étudiant.`}
  ],
  q:[[R`$R(A,B,C)$, $A\to B$, $B\to A$, $A\to C$. Clés ?`,R`Deux clés candidates : A et B. Chacune détermine l'autre, et donc C.`]],
  td:'exemple du cours 3, partie Conception' },
{ id:'fn', g:3, icon:'filter', title:'Les formes normales : 1FN, 2FN, 3FN', tags:[],
  phrase:R`« **La clé, toute la clé, rien que la clé**. » Chaque forme normale chasse une redondance.`,
  b:[
    {tbl:{txt:1,h:['Forme','Exige','Interdit','Slogan'],r:[['1FN','valeurs atomiques, une clé','listes, adresses entières','la clé'],['2FN','1FN + dépendre de **toute** la clé','dépendre d\'un **morceau** de clé','toute la clé'],['3FN','2FN + dépendre **directement** de la clé','dépendre d\'un attribut non clé','rien que la clé'],['BCNF','toute partie gauche de DF est une super-clé','','(plus strict)']]}},
    {h:'Une facture, étape par étape'},
    R`Facture(num_fact, date, num_client, nom_client, ref_prod, libelle, prix, qte), où une facture contient plusieurs produits.`,
    {steps:[['Clé',R`num_fact et ref_prod ne sont jamais à droite : clé **(num_fact, ref_prod)**.`],['2FN ?',R`Non. num_fact → date, num_client et ref_prod → libelle, prix : des **morceaux** de clé. On sort Facture et Produit, il reste Ligne(num_fact, ref_prod, qte).`],['3FN ?',R`Dans Facture : num_client → nom_client, et num_client n'est pas une clé. On sort Client.`]]},
    {code:`Client  (num_client, nom_client)
Facture (num_fact, date, #num_client)
Produit (ref_prod, libelle, prix)
Ligne   (#num_fact, #ref_prod, qte)`,lang:'MLD en 3FN'},
    {def:['La règle pour découper',R`Pour une DF gênante $X\to Y$ : créer une table $(X,Y)$ de clé X, retirer Y de la table de départ, et **garder X** comme clé étrangère.`]},
    {pg:R`Si tu retires aussi X, tu ne peux plus recoller les morceaux : la décomposition **perd** de l'information.`},
    {intu:R`Raccourci : si la clé n'a **qu'un seul attribut**, la 2FN est automatique (une clé d'un attribut n'a pas de morceau). Passe directement à la question de la 3FN.`},
    {intu:R`Un MCD bien fait donne presque toujours des tables en 3FN. La normalisation sert surtout à vérifier, ou à réparer une vieille table.`}
  ],
  q:[[R`Employe(id_emp, nom, code_dept, nom_dept) : forme normale ?`,R`2FN (clé simple), pas 3FN : code_dept → nom_dept. On sort Departement(code_dept, nom_dept) et on garde #code_dept.`]],
  td:'ex. 7 à 11, partie Conception' }
];
