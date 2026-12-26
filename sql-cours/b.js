var LB=[
{ id:'sel', g:4, icon:'search', title:'SELECT, FROM, WHERE', tags:[],
  phrase:R`Trois questions : **quelles colonnes** (SELECT), **dans quelle table** (FROM), **quelles lignes** (WHERE).`,
  b:[
    {w:'sSel'},
    {tbl:{txt:1,h:['Je veux','J\'écris'],r:[['toutes les colonnes','{{SELECT *}}'],['sans doublon','{{SELECT DISTINCT ville}}'],['renommer','{{SELECT nom AS etudiant}}'],['entre deux valeurs, comprises','{{BETWEEN 10 AND 15}}'],['parmi une liste','{{IN (\'Paris\', \'Cergy\')}}'],['commence par B','{{LIKE \'B%\'}}'],['2ᵉ lettre n','{{LIKE \'_n%\'}}'],['trier','{{ORDER BY note DESC, nom}}'],['les 3 premiers','{{LIMIT 3}} (selon le SGBD)']]}},
    {def:['L\'ordre d\'exécution',R`On écrit SELECT en premier, mais le SGBD l'exécute presque en dernier : **FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY**. Voilà pourquoi un alias du SELECT ne marche pas dans le WHERE, mais marche dans ORDER BY.`]},
    {pg:R`Le texte entre **apostrophes simples** : {{'Cergy'}}. Sans apostrophes, {{Cergy}} serait un nom de colonne.`},
    {pg:R`{{AND}} passe avant {{OR}}. {{a OR b AND c}} veut dire {{a OR (b AND c)}} : mets des parenthèses.`}
  ],
  q:[[R`Noms des étudiants de Paris ou Cergy nés après 2003 ?`,R`{{SELECT nom FROM Etudiant WHERE ville IN ('Paris', 'Cergy') AND annee_naiss > 2003;}}`]],
  td:'exemple du cours 1 et ex. 1, partie SQL' },
{ id:'nul', g:4, icon:'alert', title:'NULL, la valeur inconnue', tags:[],
  phrase:R`NULL veut dire « **je ne sais pas** ». Une comparaison avec NULL n'est jamais vraie. On teste avec {{IS NULL}}.`,
  b:[
    {tbl:{txt:1,h:['Expression','Résultat'],r:[['{{NULL = NULL}}','UNKNOWN'],['{{ville = NULL}}','UNKNOWN : aucune ligne'],['{{ville <> \'Cergy\'}} si ville est NULL','UNKNOWN : la ligne est **exclue**'],['{{ville IS NULL}}','vrai ou faux, enfin']]}},
    {intu:R`« Garcia habite-t-elle ailleurs qu'à Cergy ? » Je ne connais pas sa ville, donc je ne peux pas dire oui. WHERE ne garde que les « oui ».`},
    {tbl:{txt:1,h:['Logique à trois valeurs','Résultat'],r:[['VRAI et UNKNOWN','UNKNOWN'],['FAUX et UNKNOWN','FAUX'],['VRAI ou UNKNOWN','VRAI'],['FAUX ou UNKNOWN','UNKNOWN'],['NON UNKNOWN','UNKNOWN']]}},
    {def:['NULL et les calculs',R`{{note + 1}} vaut NULL si {{note}} est NULL. Les agrégats ignorent les NULL : la moyenne de 10, NULL, 20 vaut **15**, pas 10.`]},
    {def:['Remplacer NULL',R`{{COALESCE(ville, 'inconnue')}} renvoie la première valeur non NULL.`]},
    {pg:R`NULL n'est ni 0, ni la chaîne vide. Une note NULL veut dire « pas encore notée », pas « zéro ».`}
  ],
  q:[[R`Comment garder les étudiants hors de Cergy, y compris ceux de ville inconnue ?`,R`{{WHERE ville <> 'Cergy' OR ville IS NULL}}`]],
  td:'ex. 2, partie SQL' },
{ id:'agr', g:5, icon:'layers', title:'Regrouper : GROUP BY et HAVING', tags:[],
  phrase:R`« **Pour chaque…** » dans l'énoncé veut dire GROUP BY : on fait des paquets, puis un calcul par paquet.`,
  b:[
    {w:'sAgr'},
    {tbl:{txt:1,h:['Fonction','Donne','NULL'],r:[['{{COUNT(*)}}','nombre de lignes','comptés'],['{{COUNT(note)}}','nombre de notes connues','ignorés'],['{{COUNT(DISTINCT ville)}}','nombre de villes différentes','ignorés'],['{{SUM, AVG, MIN, MAX}}','somme, moyenne, min, max','ignorés']]}},
    {def:['WHERE ou HAVING ?',R`**WHERE** filtre les **lignes**, avant les paquets. **HAVING** filtre les **paquets**, après.`]},
    {code:`SELECT id_etu, COUNT(*) AS nb_valides
FROM Inscription
WHERE note >= 10            -- cette note compte-t-elle ?
GROUP BY id_etu
HAVING COUNT(*) >= 2;       -- ce paquet est-il assez gros ?`,lang:'SQL'},
    {intu:R`Tu tries des copies. WHERE : tu jettes les copies en dessous de 10. GROUP BY : tu fais une pile par étudiant. HAVING : tu ne gardes que les piles d'au moins 2 copies.`},
    {pg:R`**Règle d'or** : toute colonne du SELECT est soit dans le GROUP BY, soit dans une fonction d'agrégat. {{SELECT nom, MAX(note) … GROUP BY id_cours}} est faux : le nom de qui ?`},
    {note:R`La base de cette page est SQLite, plus permissive que les autres : elle accepte cette dernière requête et choisit un nom. PostgreSQL ou Oracle la refusent. Au partiel, elle est fausse.`},
    {pg:R`Groupe par la **clé** ({{e.id_etu, e.nom}}), pas seulement par le nom : deux homonymes seraient mélangés.`}
  ],
  q:[[R`Villes ayant au moins 2 étudiants ?`,R`{{SELECT ville, COUNT(*) FROM Etudiant GROUP BY ville HAVING COUNT(*) >= 2;}}`]],
  td:'exemple du cours 2 et ex. 3, partie SQL' },
{ id:'join', g:6, icon:'link', title:'Les jointures', tags:[],
  phrase:R`On **recolle** les tables en suivant les clés étrangères. JOIN garde les correspondances, LEFT JOIN garde aussi ceux qui n'en ont pas.`,
  b:[
    {w:'sJoin'},
    {steps:[['Lister les tables utiles','Où sont les colonnes à afficher, et celles des conditions ?'],['Tracer le chemin',R`Suivre les clés étrangères. D'Etudiant à Cours, il faut passer par Inscription.`],['Un JOIN … ON par saut',R`k tables : au moins k − 1 conditions.`],['Des alias',R`{{Etudiant e}}, puis {{e.nom}} : obligatoire dès que deux tables ont une colonne du même nom.`]]},
    {tbl:{txt:1,h:['Jointure','Garde'],r:[['{{JOIN}} (ou {{INNER JOIN}})','seulement les lignes qui ont une correspondance'],['{{LEFT JOIN}}','toutes les lignes de **gauche**, NULL à droite si rien'],['{{RIGHT JOIN}}','l\'inverse'],['{{FULL JOIN}}','tout, des deux côtés'],['sans condition','toutes les combinaisons : produit cartésien']]}},
    {h:'LEFT JOIN : deux usages à connaître'},
    {code:`-- 1. compter, y compris 0
SELECT e.nom, COUNT(i.id_cours) AS nb_cours
FROM Etudiant e LEFT JOIN Inscription i ON e.id_etu = i.id_etu
GROUP BY e.id_etu, e.nom;

-- 2. trouver ceux qui n'ont rien
SELECT p.nom
FROM Prof p LEFT JOIN Cours c ON c.id_prof = p.id_prof
WHERE c.id_cours IS NULL;`,lang:'SQL'},
    {pg:R`Avec un LEFT JOIN, {{COUNT(*)}} donne **1** à Leroy, qui n'a aucun cours : sa ligne remplie de NULL compte. Écris {{COUNT(i.id_cours)}}.`},
    {pg:R`Une condition sur la table de droite se met dans le **ON**. Dans le WHERE, elle élimine les lignes à NULL et ton LEFT JOIN redevient un JOIN.`},
    {def:['Auto-jointure',R`La même table deux fois, avec deux alias : {{FROM Etudiant e1 JOIN Etudiant e2 ON e1.ville = e2.ville AND e1.id_etu < e2.id_etu}}. Le {{<}} évite les paires en double.`]}
  ],
  q:[[R`Libellé des promos et nombre d'étudiants, même 0 ?`,R`{{SELECT p.libelle, COUNT(e.id_etu) FROM Promo p LEFT JOIN Etudiant e ON e.id_promo = p.id_promo GROUP BY p.id_promo, p.libelle;}}`]],
  td:'exemple du cours 3 et ex. 4 à 6, partie SQL' },
{ id:'imb', g:7, icon:'box', title:'Requêtes imbriquées', tags:[],
  phrase:R`On répond d'abord à une **petite question** entre parenthèses, puis on s'en sert dans la grande.`,
  b:[
    {w:'sImb'},
    {tbl:{txt:1,h:['La petite question renvoie…','On utilise','Exemple'],r:[['une seule valeur','{{=}}, {{>}}, {{<}}','la moyenne générale'],['une colonne (une liste)','{{IN}}, {{NOT IN}}, {{> ALL}}, {{> ANY}}','les numéros des inscrits'],['une table','dans le {{FROM}}, avec un alias','la moyenne de chaque étudiant'],['« est-ce qu\'il y en a ? »','{{EXISTS}}','leçon suivante']]}},
    {steps:[['Repérer la petite question',R`« les étudiants au-dessus **de la moyenne** » : quelle est la moyenne ?`],['L\'écrire et l\'exécuter seule','Regarder : une valeur ou plusieurs ?'],['Choisir l\'opérateur','Tableau ci-dessus.'],['Emboîter',R`Lire toujours de l'intérieur vers l'extérieur.`]]},
    {ex:['La meilleure moyenne',[R`{{MAX(AVG(note))}} est interdit. On fabrique la table des moyennes dans le FROM, puis on prend son maximum.`]]},
    {code:`SELECT e.nom, AVG(i.note) AS moyenne
FROM Etudiant e JOIN Inscription i ON e.id_etu = i.id_etu
GROUP BY e.id_etu, e.nom
HAVING AVG(i.note) = (SELECT MAX(m)
                      FROM (SELECT AVG(note) AS m
                            FROM Inscription
                            GROUP BY id_etu) t);`,lang:'SQL'},
    {pg:R`**NOT IN et NULL** : si la liste contient un seul NULL, le résultat est vide, sans erreur. Ajoute {{WHERE id_prof IS NOT NULL}} dans la sous-requête, ou utilise NOT EXISTS.`},
    {pg:R`{{=}} avec une sous-requête qui renvoie plusieurs lignes : erreur dans la plupart des SGBD. En cas de doute, {{IN}}.`},
    {intu:R`Jointure ou imbriquée ? Si tu dois **afficher** des colonnes de l'autre table : jointure. Si l'autre table sert seulement à **filtrer** : imbriquée. Souvent, les deux marchent.`}
  ],
  q:[[R`Étudiants de la même promo que Benali, sans lui ?`,R`{{SELECT nom FROM Etudiant WHERE id_promo = (SELECT id_promo FROM Etudiant WHERE nom = 'Benali') AND nom <> 'Benali';}}`]],
  td:'exemple du cours 4, ex. 7, 8 et 10, partie SQL' },
{ id:'cor', g:7, icon:'repeat', title:'Corrélées, EXISTS et « tous les »', tags:[],
  phrase:R`Une sous-requête **corrélée** dépend de la ligne en cours : « pour **cet** étudiant, existe-t-il… ? »`,
  b:[
    {w:'sCor'},
    {intu:R`Imagine une double boucle : pour chaque ligne de la requête externe, on lance la requête interne avec les valeurs de cette ligne.`},
    {def:['EXISTS',R`Vrai si la sous-requête renvoie **au moins une ligne**. Ce qu'elle affiche n'a aucune importance, d'où {{SELECT *}}. {{NOT EXISTS}} n'est jamais piégé par les NULL.`]},
    {tbl:{txt:1,h:['L\'énoncé dit','Tu écris'],r:[['au moins un','{{EXISTS}} (ou une jointure + DISTINCT)'],['aucun, jamais','{{NOT EXISTS}}'],['le meilleur **de chaque**','{{= (SELECT MAX(…) … corrélé)}}'],['**tous les**','double {{NOT EXISTS}}, ou compter']]}},
    {h:'« Inscrit à tous les cours »'},
    {ex:['La phrase magique',[R`« Inscrit à **tous** les cours » = « il n'existe **pas** de cours tel qu'il n'existe **pas** d'inscription de cet étudiant à ce cours ».`,R`Chaque « il n'existe pas » devient un {{NOT EXISTS}}.`]]},
    {code:`-- la version par comptage, plus facile a retrouver le jour J
SELECT e.nom
FROM Etudiant e JOIN Inscription i ON e.id_etu = i.id_etu
GROUP BY e.id_etu, e.nom
HAVING COUNT(DISTINCT i.id_cours) = (SELECT COUNT(*) FROM Cours);`,lang:'SQL'},
    {pg:R`Oublier le lien ({{WHERE i.id_etu = e.id_etu}}) dans la sous-requête : EXISTS devient vrai pour tout le monde.`}
  ],
  q:[[R`Cours n'ayant aucune note inférieure à 10 ?`,R`{{SELECT intitule FROM Cours c WHERE NOT EXISTS (SELECT * FROM Inscription i WHERE i.id_cours = c.id_cours AND i.note < 10);}}`]],
  td:'ex. 9 et 11, partie SQL' },
{ id:'ens', g:8, icon:'sigma', title:'Ensembles et algèbre relationnelle', tags:[],
  phrase:R`L'algèbre est le SQL écrit en maths : $\sigma$ choisit des **lignes**, $\pi$ des **colonnes**, $\bowtie$ recolle.`,
  b:[
    {tbl:{txt:1,h:['Algèbre','Nom','SQL'],r:[['$\\sigma_{cond}(R)$','sélection','{{WHERE}}'],['$\\pi_{A,B}(R)$','projection','{{SELECT DISTINCT A, B}}'],['$R\\bowtie_{cond}S$','jointure','{{JOIN … ON}}'],['$R\\times S$','produit','{{FROM R, S}}'],['$R\\cup S$','union','{{UNION}}'],['$R\\cap S$','intersection','{{INTERSECT}}'],['$R-S$','différence','{{EXCEPT}} (Oracle : {{MINUS}})'],['$R\\div S$','division, « tous les »','double {{NOT EXISTS}}']]}},
    {ex:['Traduire',[R`Noms des étudiants inscrits en Optimisation :`,R`$\pi_{nom}\big(Etudiant\bowtie Inscription\bowtie\sigma_{intitule='Optimisation'}(Cours)\big)$`,R`Inscrits à aucun cours : $\pi_{id\_etu}(Etudiant)-\pi_{id\_etu}(Inscription)$`]]},
    {def:['Condition pour ∪, ∩, −',R`Les deux résultats doivent avoir le même nombre de colonnes, de types compatibles. {{UNION}} enlève les doublons, {{UNION ALL}} les garde.`]},
    {pg:R`« Inscrits au cours 1 **et** au cours 3 » : {{WHERE id_cours = 1 AND id_cours = 3}} est toujours faux, une ligne n'a qu'un seul id_cours. Il faut {{INTERSECT}}, deux jointures, ou {{IN (1, 3)}} avec {{HAVING COUNT(*) = 2}}.`},
    {pg:R`$\pi$ supprime les doublons, pas {{SELECT}}. La traduction exacte est {{SELECT DISTINCT}}.`},
    {intu:R`Pour écrire une expression, pars de l'intérieur : la table, puis $\sigma$ (filtrer tôt), puis $\bowtie$, et $\pi$ en dernier, tout à l'extérieur.`}
  ],
  q:[[R`Numéros des inscrits au cours 1 mais pas au cours 2 ?`,R`$\pi_{id\_etu}(\sigma_{id\_cours=1}(I))-\pi_{id\_etu}(\sigma_{id\_cours=2}(I))$, où $I$ = Inscription.`]],
  td:'ex. 12 et 16, partie SQL' },
{ id:'lmd', g:8, icon:'pencil', title:'Modifier, vues, index, transactions', tags:[],
  phrase:R`{{INSERT}}, {{UPDATE}}, {{DELETE}}. Et la question à te poser à chaque fois : **ai-je mis le WHERE ?**`,
  b:[
    {code:`INSERT INTO Etudiant (id_etu, nom, prenom, id_promo)
VALUES (7, 'Roy', 'Jade', 1);

UPDATE Inscription SET note = note + 1
WHERE id_cours = 3 AND note <= 19;

DELETE FROM Inscription
WHERE id_etu = 2 AND id_cours = 4;

ALTER TABLE Etudiant ADD COLUMN email VARCHAR(60);`,lang:'SQL'},
    {pg:R`{{DELETE FROM Etudiant;}} vide la table. {{DROP TABLE Etudiant;}} supprime la table elle-même. Teste ton WHERE dans un SELECT avant.`},
    {def:['Vue',R`{{CREATE VIEW Moyennes AS SELECT …}} : une requête enregistrée, qu'on utilise comme une table. Elle ne stocke rien, donc elle est toujours à jour. Pratique pour simplifier ou cacher des colonnes.`]},
    {def:['Index',R`{{CREATE INDEX idx ON Etudiant(ville);}} : comme l'index d'un livre. Recherches plus rapides, écritures un peu plus lentes. La clé primaire est déjà indexée.`]},
    {def:['Transaction',R`Un lot « tout ou rien » : {{BEGIN;}} … {{COMMIT;}} pour valider, {{ROLLBACK;}} pour tout annuler.`]},
    {tbl:{txt:1,h:['ACID','Signifie','Dans un virement'],r:[['Atomicité','tout ou rien','jamais débité sans être crédité'],['Cohérence','les contraintes restent vraies','pas de solde interdit'],['Isolation','les transactions ne se gênent pas','deux virements en même temps donnent le bon solde'],['Durabilité','validé = enregistré','une panne n\'efface rien']]}},
    {def:['Les familles de commandes',R`**LDD** : CREATE, ALTER, DROP (la structure). **LMD** : INSERT, UPDATE, DELETE, et SELECT (les données). **LCD** : GRANT, REVOKE (les droits).`]}
  ],
  q:[[R`Différence entre DELETE et DROP ?`,R`DELETE enlève des lignes, la table reste. DROP supprime la table avec sa structure.`]],
  td:'ex. 13 à 15, partie SQL' },
{ id:'defis', g:9, icon:'target', title:'Entraînement : huit défis corrigés', tags:[],
  phrase:R`De l'énoncé en français à la requête. Écris, exécute, corrige : c'est comme ça que ça rentre.`,
  b:[
    {w:'sDefis'},
    {h:'Traduire l\'énoncé'},
    {tbl:{txt:1,h:['Tu lis','Tu penses'],r:[['« pour chaque », « par »','GROUP BY'],['« au moins 3 cours »','HAVING COUNT(*) >= 3'],['« y compris », « même ceux sans »','LEFT JOIN + COUNT(colonne)'],['« aucun », « jamais »','NOT EXISTS'],['« supérieur à la moyenne »','sous-requête scalaire'],['« le plus … de chaque »','MAX corrélé'],['« tous les »','double NOT EXISTS ou comptage'],['« sans doublon », « les différents »','DISTINCT']]}},
    {steps:[['Colonnes','Que dois-je afficher ?'],['Tables et chemin','FROM et JOIN.'],['Lignes','WHERE.'],['Paquets','GROUP BY, HAVING.'],['Présentation','ORDER BY, alias.']]},
    {intu:R`Au partiel, écris d'abord le FROM et les JOIN, **avant** le SELECT. Une fois le chemin juste, le reste suit.`},
    {pg:R`Relis chaque requête avec cette liste : apostrophes, IS NULL, ON pour chaque JOIN, colonnes du SELECT dans le GROUP BY, DISTINCT si besoin.`}
  ],
  q:[[R`« Nom des étudiants qui n'ont que des notes au moins égales à 10 » : quel piège ?`,R`{{NOT EXISTS}} (note < 10) garde aussi Leroy, qui n'a aucune note. À exclure si l'énoncé suppose au moins une note, par exemple avec un EXISTS en plus.`]],
  td:'ex. 17, partie SQL (sujet complet)' }
];
var CA={id:'conception',label:'Conception',short:'MCD/3FN',home:'cours-conception',EX:LA,GROUPS:[{n:1,short:'Partie 1',title:'Le MCD',hero:'#0f766e'},{n:2,short:'Partie 2',title:'Du dessin aux tables',hero:'#1d4ed8'},{n:3,short:'Partie 3',title:'Normaliser',hero:'#7c3aed'}],kicker:'Partie I',title:'Le cours de conception : MCD, MLD, 3FN',sub:'De l\'énoncé en français aux tables propres. Joue avec les cardinalités et les fermetures : les règles deviennent évidentes.'};
var CB={id:'sql',label:'SQL',short:'SQL',home:'cours-sql',EX:LB,GROUPS:[{n:4,short:'Partie 1',title:'Requêtes simples',hero:'#0e7490'},{n:5,short:'Partie 2',title:'Regroupements',hero:'#15803d'},{n:6,short:'Partie 3',title:'Jointures',hero:'#1d4ed8'},{n:7,short:'Partie 4',title:'Requêtes imbriquées',hero:'#be123c'},{n:8,short:'Partie 5',title:'Algèbre et modifications',hero:'#b45309'},{n:9,short:'Partie 6',title:'S\'entraîner',hero:'#4338ca'}],kicker:'Partie II',title:'Le cours de SQL, avec une vraie base dans la page',sub:'Tape tes requêtes et exécute-les directement ici, même sur ton téléphone. La dernière leçon corrige tes réponses toute seule.'};
[LA,LB].forEach(L=>L.forEach((e,i)=>{e.num=i+1;}));
window.CHAPTERS=[CA,CB];window.LSKEY='sql-cours-v1';window.BRAND='BDD et SQL · Cours';
