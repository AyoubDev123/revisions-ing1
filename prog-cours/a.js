var LA=[
{ id:'prog', g:1, icon:'terminal', title:'Un programme C, et comment lui parler', tags:[],
  phrase:R`Tout commence dans {{main}}. On déclare des variables **typées**, on lit avec {{scanf}}, on affiche avec {{printf}}.`,
  b:[
    {note:R`Tu n'as pas pu me donner le CM1 : les leçons 1 à 3 reprennent les bases habituelles d'un premier cours de C, recoupées avec ton TP1 et tes fichiers. Compare avec tes notes.`},
    {code:`#include <stdio.h>          /* pour printf et scanf */

int main(void) {
    int age;
    printf("Ton age ? ");
    if (scanf("%d", &age) != 1) {   /* & : l'adresse ou ecrire */
        printf("Saisie invalide\\n");
        return 1;                   /* 1 : echec */
    }
    printf("Dans 10 ans : %d\\n", age + 10);
    return 0;                       /* 0 : tout va bien */
}`,lang:'C'},
    {tbl:{txt:1,h:['Type','Pour','printf','scanf'],r:[['{{int}}','entiers','{{%d}}','{{%d}}'],['{{double}}','réels','{{%f}}, {{%.2f}}','{{%lf}}'],['{{char}}','un caractère','{{%c}}','{{" %c"}}'],['{{size_t}}','tailles','{{%zu}}','{{%zu}}'],['adresse','pointeurs','{{%p}}','']]}},
    {pg:R`Les trois oublis du débutant : le {{&}} dans {{scanf}}, {{%lf}} pour lire un {{double}} (mais {{%f}} pour l'afficher), et le point-virgule.`},
    {def:['Une variable non initialisée',R`contient n'importe quoi. La lire est une erreur, même si « ça marche » chez toi. Réflexe : {{int s = 0;}}.`]},
    {intu:R`{{scanf}} retourne le **nombre de valeurs lues**. Le comparer au nombre attendu est la façon propre de valider une saisie.`}
  ],
  q:[[R`{{double x; scanf("%f", &x);}} : problème ?`,R`Il faut {{%lf}} pour un {{double}}. {{%f}} attend l'adresse d'un {{float}} : comportement indéfini.`]],
  td:'rubrique « Bases et algorithmique »' },
{ id:'op', g:1, icon:'calc', title:'Opérateurs et division entière', tags:[],
  phrase:R`Entier divisé par entier donne un **entier** : {{7 / 2}} vaut {{3}}. C'est le piège le plus rentable à connaître.`,
  b:[
    {tbl:{txt:1,h:['Expression','Valeur','Pourquoi'],r:[['{{7 / 2}}','3','les deux sont entiers : troncature'],['{{7 % 2}}','1','le reste'],['{{7.0 / 2}}','3.5','un réel suffit'],['{{(double)7 / 2}}','3.5','conversion avant la division'],['{{(double)(7 / 2)}}','3.0','trop tard, la division est déjà faite'],['{{-7 / 2}}','-3','troncature vers zéro'],['{{-7 % 2}}','-1','le reste a le signe de -7']]}},
    {ex:['Quotient et reste, l\'outil à tout faire',[R`{{3725}} secondes : heures {{3725 / 3600}} = 1, reste {{3725 % 3600}} = 125, minutes {{125 / 60}} = 2, secondes {{125 % 60}} = 5.`,R`{{n % 2 == 0}} : pair. {{n % 10}} : dernier chiffre. {{n / 10}} : on l'enlève.`]]},
    {def:['Comparer et combiner',R`{{==}} {{!=}} {{<}} {{<=}} {{&&}} (et) {{||}} (ou) {{!}} (non). Le résultat est un {{int}} : 1 ou 0. Tout ce qui n'est pas 0 est « vrai ».`]},
    {def:['Court-circuit',R`Dans {{a && b}}, si {{a}} est faux, {{b}} **n'est pas évalué**. C'est ce qui rend {{j > 0 && t[j-1] > cle}} correct.`]},
    {pg:R`{{if (x = 5)}} **affecte** 5 à {{x}}, puis teste 5 : toujours vrai. On voulait {{x == 5}}. Et {{0 < x < 10}} ne fait pas ce que tu crois : écris {{0 < x && x < 10}}.`},
    {def:['{{i++}} et {{++i}}',R`Les deux ajoutent 1. {{y = i++}} donne à {{y}} l'**ancienne** valeur, {{y = ++i}} la **nouvelle**. Seuls sur une ligne, aucune différence.`]}
  ],
  q:[[R`{{int a = 5; int b = a++ * 2;}} : a et b ?`,R`{{b}} = 10 (ancienne valeur), {{a}} = 6.`],[R`Moyenne exacte de {{int a, b}} ?`,R`{{(a + b) / 2.0}}.`]],
  td:'rubrique « Bases et algorithmique »' },
{ id:'ctl', g:1, icon:'repeat', title:'Conditions et boucles', tags:[],
  phrase:R`{{if}} choisit, {{for}} répète un nombre connu de fois, {{while}} répète **tant que**, {{do while}} au moins une fois.`,
  b:[
    {code:`for (int i = 1; i <= n; i++) {   /* depart ; condition ; pas */
    somme += i;
}

while (n > 0) {                  /* nombre de tours inconnu */
    chiffres++;
    n /= 10;
}

do {                             /* au moins un tour : menus, saisies */
    printf("Choix (1 a 3) ? ");
    if (scanf("%d", &choix) != 1) return 1;
} while (choix < 1 || choix > 3);`,lang:'C (extrait)'},
    {steps:[['Initialiser',R`La variable du résultat **avant** la boucle : {{0}} pour une somme, {{1}} pour un produit, {{t[0]}} pour un maximum.`],['Condition',R`Elle est vraie tant qu'on **continue**. L'inverse de « jusqu'à ce que ».`],['Progresser','Quelque chose doit changer à chaque tour, sinon boucle infinie.'],['Tracer',R`Vérifier à la main avec {{n = 0}}, {{1}} et {{3}}.`]]},
    {tbl:{txt:1,h:['Tracer la somme de 1 à 4','i','somme avant','somme après'],r:[['tour 1','1','0','1'],['tour 2','2','1','3'],['tour 3','3','3','6'],['tour 4','4','6','10']]}},
    {pg:R`Dans un {{switch}}, sans {{break}}, l'exécution **continue** dans le cas suivant. Et {{for (...);}} avec un point-virgule en trop répète… rien.`},
    {intu:R`Le jour du partiel, le **tableau de suivi** est l'arme principale : une colonne par variable, une ligne par tour. Il rapporte des points même si le code est imparfait.`}
  ],
  q:[[R`Combien de tours fait {{for (int i = 0; i <= n; i++)}} ?`,R`{{n + 1}} tours : de 0 à n inclus.`]],
  td:'rubrique « Bases et algorithmique »' },
{ id:'fct', g:2, icon:'box', title:'Les fonctions', tags:[],
  phrase:R`Une fonction reçoit des **paramètres**, fait une chose, et **retourne** un résultat (ou rien : {{void}}).`,
  b:[
    {code:`#include <stdio.h>

int maximum(int a, int b);          /* prototype : avec ; */

int main(void) {
    int m = maximum(7, 12);         /* appel : arguments effectifs */
    printf("%d\\n", m);              /* 12 */
    return 0;
}

int maximum(int a, int b) {         /* definition : parametres formels */
    if (a > b) {
        return a;                   /* return arrete la fonction */
    }
    return b;
}`,lang:'C'},
    {sym:[['prototype','annonce le nom et les types, pour que le compilateur vérifie les appels'],['définition','le code, une seule fois'],['paramètre formel','la variable dans la définition'],['argument effectif','la valeur donnée à l\'appel'],['procédure','une fonction {{void}} : elle agit, elle ne retourne rien']]},
    {intu:R`Pourquoi découper ? Chaque morceau se teste seul, se réutilise, et {{main}} se lit comme un sommaire : lire, calculer, afficher.`},
    {def:['Le contrat',R`**Précondition** : ce que l'appelant garantit ({{n >= 0}}, tableau non vide). **Postcondition** : ce que la fonction garantit en retour. Écris-les en commentaire : c'est attendu.`]},
    {pg:R`**Tous** les chemins doivent retourner une valeur. Un {{if (a > b) return a;}} sans rien après : si {{a <= b}}, le résultat utilisé est indéfini.`},
    {pg:R`Afficher n'est pas retourner. Si l'énoncé dit « une fonction qui **calcule** », il faut {{return}}, et le {{printf}} va dans {{main}}.`}
  ],
  q:[[R`Prototype d'une procédure qui affiche une ligne de {{n}} tirets ?`,R`{{void ligne(int n);}}`]],
  td:'rubrique « Fonctions, portée, durée de vie »' },
{ id:'val', g:2, icon:'copy', title:'Passage par valeur : la fonction reçoit une copie', tags:[],
  phrase:R`En C, les arguments sont **toujours copiés**. Modifier le paramètre ne modifie **jamais** la variable de l'appelant.`,
  b:[
    {code:`#include <stdio.h>

void incrementer(int x) {
    x = x + 1;              /* modifie la copie */
}

int main(void) {
    int n = 5;
    incrementer(n);
    printf("%d\\n", n);      /* affiche 5 */
    return 0;
}`,lang:'C'},
    {intu:R`Tu envoies une **photocopie** de ta feuille. On peut gribouiller dessus : ton original ne change pas.`},
    {h:'Deux façons d\'y arriver quand même'},
    {tbl:{txt:1,h:['Méthode','Fonction','Appel'],r:[['Retourner la valeur','{{int inc(int x) { return x + 1; } }}','{{n = inc(n);}}'],['Passer l\'adresse','{{void inc(int *p) { *p = *p + 1; } }}','{{inc(&n);}}']]}},
    R`Une seule valeur à rendre : retourne-la. Plusieurs : passe des adresses (leçon 12).`,
    {pg:R`Écrire {{incrementer(n);}} avec la version qui retourne, sans récupérer le résultat, ne change rien non plus.`}
  ],
  q:[[R`{{void f(int a) { a = 0; } }}, puis dans main {{int a = 9; f(a);}}. Que vaut a ?`,R`9. Même nom, mais deux variables différentes.`]],
  td:'rubrique « Fonctions, portée, durée de vie »' },
{ id:'port', g:2, icon:'eye', title:'Portée et durée de vie', tags:[],
  phrase:R`**Portée** : où le nom est visible. **Durée de vie** : quand la case mémoire existe. Ce sont deux questions différentes.`,
  b:[
    {tbl:{txt:1,h:['Déclaration','Portée','Durée de vie'],r:[['{{int x;}} dans une fonction','le bloc','le temps du bloc'],['{{static int x;}} dans une fonction','le bloc','**tout le programme**'],['{{int x;}} hors fonction (globale)','la fin du fichier','tout le programme']]}},
    {code:`#include <stdio.h>

void f(void) {
    static int c = 0;       /* initialise UNE seule fois */
    printf("%d ", ++c);
}

int main(void) {
    int x = 3;
    { int x = 9; printf("%d ", x); }   /* masque le x externe */
    f(); f();
    printf("%d\\n", x);
    return 0;
}`,lang:'C'},
    R`Affiche {{9 1 2 3}}. Sans {{static}}, ce serait {{9 1 1 3}} : une nouvelle variable à chaque appel.`,
    {def:['Masquage',R`Un nom redéclaré dans un bloc intérieur **cache** celui de l'extérieur. Les deux cases existent. À la sortie du bloc, on retrouve l'ancien {{x}}, intact.`]},
    {steps:[['Question « que vaut x ici ? »',R`Partir de la ligne et remonter : prendre la déclaration du bloc **le plus proche**.`],['Variable static ?','Se souvenir de sa valeur entre les appels.'],['Fonction appelée ?','Elle ne voit pas les variables locales de main.']]},
    {pg:R`Une variable globale peut être modifiée par n'importe qui : difficile à tester. Préfère les paramètres.`},
    {def:['Trois sortes de constantes',R`{{#define N 5}} : remplacement de texte avant la compilation. {{const int N = 5;}} : variable qu'on ne peut pas modifier. {{enum { N = 5 };}} : vraie constante entière, idéale pour une taille de tableau.`]}
  ],
  q:[[R`Une fonction contient {{int n = 0; n++;}} puis affiche {{n}}. Trois appels ?`,R`1, 1, 1. Avec {{static}} : 1, 2, 3.`]],
  td:'rubrique « Fonctions, portée, durée de vie »' },
{ id:'comp', g:3, icon:'layers', title:'Du fichier .c à l\'exécutable', tags:[],
  phrase:R`Quatre étapes : **prétraitement, compilation, assemblage, édition de liens**. Savoir laquelle échoue, c'est savoir quoi corriger.`,
  b:[
    {steps:[['Prétraitement : {{gcc -E}} → .i',R`Traite {{#include}} et {{#define}}. Le résultat est encore du C.`],['Compilation : {{gcc -S}} → .s','Analyse le C et produit de l\'assembleur.'],['Assemblage : {{gcc -c}} → .o','Produit du code machine. Pas encore exécutable.'],['Édition de liens : {{gcc main.o -o app}}','Relie les .o et les bibliothèques. On obtient l\'exécutable.']]},
    {code:`gcc -std=c17 -Wall -Wextra -Wpedantic main.c -o app
./app`,lang:'Terminal'},
    {tbl:{txt:1,h:['Erreur','Étape','Exemple'],r:[['Point-virgule oublié, variable inconnue','Compilation','{{expected \';\'}}'],['Fonction déclarée mais jamais définie','**Édition de liens**','{{undefined reference to carre}}'],['Division par 0, mauvais pointeur','Exécution','{{Segmentation fault}}'],['Moyenne 10.0 au lieu de 10.5','Logique','Aucun message !']]}},
    {intu:R`{{undefined reference}} ne veut pas dire « faute de syntaxe » : le compilateur t'a cru sur parole (le prototype), et l'éditeur de liens n'a pas trouvé le code. Il manque un fichier dans la commande.`},
    {pg:R`Lis toujours la **première** erreur. Les suivantes en découlent souvent, et la ligne indiquée peut être celle **d'après** la vraie faute.`}
  ],
  q:[[R`{{gcc -c main.c}} réussit alors que {{carre}} n'est définie nulle part. Normal ?`,R`Oui : le prototype suffit pour compiler. L'erreur arrivera à l'édition de liens.`]],
  td:'rubrique « Fonctions, portée, durée de vie »' },
{ id:'mod', g:3, icon:'file', title:'Découper en modules : .h et .c', tags:[],
  phrase:R`Le {{.h}} dit **ce qui existe** (prototypes), le {{.c}} dit **comment** c'est fait (définitions).`,
  b:[
    {code:`/* calcul.h */
#ifndef CALCUL_H
#define CALCUL_H

int maximum(int a, int b);

#endif`,lang:'calcul.h'},
    {code:`/* calcul.c */
#include "calcul.h"

int maximum(int a, int b) {
    return a > b ? a : b;
}`,lang:'calcul.c'},
    {code:`/* main.c */
#include <stdio.h>
#include "calcul.h"

int main(void) {
    printf("%d\\n", maximum(4, 9));
    return 0;
}`,lang:'main.c'},
    {code:`gcc -std=c17 -Wall -Wextra -c calcul.c -o calcul.o
gcc -std=c17 -Wall -Wextra -c main.c -o main.o
gcc main.o calcul.o -o app`,lang:'Terminal'},
    {def:['La garde d\'inclusion',R`{{#ifndef … #define … #endif}} : si le fichier est inclus deux fois, la deuxième est ignorée.`]},
    {intu:R`Le {{.h}} est le **menu** du restaurant, le {{.c}} est la cuisine. Le client ({{main.c}}) n'a besoin que du menu.`},
    {pg:R`Jamais {{#include "calcul.c"}}. Et {{< >}} pour les bibliothèques du système, {{" "}} pour tes fichiers.`}
  ],
  q:[[R`Tu modifies seulement {{calcul.c}}. Que recompiler ?`,R`{{calcul.c}}, puis refaire l'édition de liens. {{main.o}} est toujours bon, l'interface n'a pas changé.`]],
  td:'rubriques « Fonctions, portée, durée de vie » et « Pointeurs » (TP6)' },
{ id:'tab', g:4, icon:'table', title:'Les tableaux', tags:[],
  phrase:R`{{n}} cases de même type, numérotées de **0 à n − 1**. Le C ne vérifie jamais que tu restes dedans.`,
  b:[
    {code:`int t[5] = {12, 8, 15, 9, 11};
int z[5] = {0};                     /* tout a zero */
for (int i = 0; i < 5; i++) {       /* < et pas <= */
    printf("%d ", t[i]);
}
int n = sizeof t / sizeof t[0];     /* 5, dans la fonction ou t est declare */`,lang:'C (extrait)'},
    {pg:R`{{t[5]}} n'existe pas. {{for (i = 0; i <= 5; …)}} écrit **en dehors** : comportement indéfini. Parfois ça plante, parfois non, et c'est pire.`},
    {h:'Les quatre schémas à connaître par cœur'},
    {tbl:{txt:1,h:['But','Départ','Dans la boucle'],r:[['Somme','{{s = 0}}','{{s += t[i];}}'],['Compter','{{c = 0}}','{{if (t[i] >= seuil) c++;}}'],['Maximum','{{m = t[0]}}, {{i = 1}}','{{if (t[i] > m) m = t[i];}}'],['Chercher','','{{if (t[i] == x) return i;}} puis {{return -1;}} **après** la boucle']]}},
    {pg:R`Initialiser le maximum à 0 est faux : pour {{ {-8, -2, -5} }} tu trouverais 0. Pars de {{t[0]}}.`},
    {pg:R`Dans la recherche, un {{else return -1;}} **dans** la boucle s'arrête dès la première case différente. Le {{-1}} va après la boucle.`},
    {def:['Copier, comparer',R`{{b = a;}} est interdit, {{a == b}} compare des adresses. Il faut une boucle, case par case.`]},
    {def:['Deux dimensions',R`{{int m[2][3] = { {1,2,3}, {4,5,6} };}} : 2 lignes, 3 colonnes. {{m[i][j]}}, boucle externe sur les lignes.`]}
  ],
  q:[[R`Notes {{ {8, 14, 11, 6, 16, 10} }}. Moyenne, nombre de notes ≥ 10 et indice du max ?`,R`$65/6\approx10{,}83$ ; 4 ; indice 4. Un seul parcours suffit pour les trois.`]],
  td:'rubrique « Tableaux »' },
{ id:'inv', g:4, icon:'swap', title:'Raisonner sur une boucle : invariant et trace', tags:[],
  phrase:R`L'**invariant** est la phrase vraie à chaque tour. Si tu sais la dire, ton algorithme est juste.`,
  b:[
    {def:['Exemples',R`Somme : « avant le tour $i$, {{s}} est la somme des $i$ premières cases ». Maximum : « {{m}} est le plus grand des cases déjà vues ».`]},
    {ex:['Inverser un tableau sur place',[R`On échange la case {{i}} avec la case {{n-1-i}}, jusqu'au milieu : {{n/2}} échanges.`,R`{{12 8 15 9 11}} → {{11 8 15 9 12}} → {{11 9 15 8 12}}. L'élément central ne bouge pas.`]]},
    {code:`void inverser(int t[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int j = n - 1 - i;
        int tmp = t[i];
        t[i] = t[j];
        t[j] = tmp;
    }
}`,lang:'C'},
    {pg:R`Aller jusqu'à {{n}} au lieu de {{n/2}} échange tout deux fois : le tableau revient à son état de départ.`},
    {steps:[['Écrire l\'algorithme en français','Deux ou trois lignes, avant de coder.'],['Choisir les variables','Laquelle parcourt ? Laquelle accumule ? Valeur de départ ?'],['Coder la boucle',''],['Tester les bords','Tableau d\'une seule case, valeurs égales, maximum en premier, maximum en dernier.']].map(s=>[s[0],s[1]||R`Avec la bonne borne : {{i < n}}.`])},
    {def:['Coût',R`Un parcours : proportionnel à $n$, noté $O(n)$. Deux boucles imbriquées sur le tableau : $O(n^2)$.`]}
  ],
  q:[[R`Invariant de la recherche linéaire au tour {{i}} ?`,R`« {{x}} n'est dans aucune des cases 0 à {{i-1}} ». C'est pour ça qu'on peut retourner -1 à la fin.`]],
  td:'rubrique « Tableaux »' },
{ id:'ptr', g:5, icon:'pointer', title:'Les pointeurs, enfin clairs', tags:[],
  phrase:R`Un pointeur est une variable qui contient une **adresse**. {{&x}} : « l'adresse de x ». {{*p}} : « la case au bout de la flèche ».`,
  b:[
    {code:`int x = 42;
int *p = &x;        /* p contient l'adresse de x */
int y = *p;         /* y = 42 : on suit la fleche pour lire */
*p = 99;            /* on suit la fleche pour ecrire : x vaut 99 */`,lang:'C (extrait)'},
    {w:'memoire'},
    {tbl:{txt:1,h:['Expression','Type','C\'est'],r:[['{{x}}','{{int}}','la valeur'],['{{&x}}','{{int *}}','l\'adresse de x'],['{{p}}','{{int *}}','la même adresse'],['{{*p}}','{{int}}','x lui-même'],['{{&p}}','{{int **}}','l\'adresse de p']]}},
    {intu:R`{{p = …}} **déplace la flèche**. {{*p = …}} **modifie la case** au bout. Tout exercice de trace se résout en se posant cette question à chaque ligne.`},
    {pg:R`Dans {{int *p = &x;}}, l'étoile fait partie du **type**. On initialise {{p}}, pas {{*p}}. Et {{int *r, s;}} : seul {{r}} est un pointeur.`},
    {h:'Les pointeurs dangereux'},
    {tbl:{txt:1,h:['Faute','Pourquoi','Remède'],r:[['{{int *p; *p = 5;}}','p pointe n\'importe où','{{int *p = NULL;}} ou {{= &x}}'],['{{*p}} avec {{p == NULL}}','ne désigne rien','tester {{if (p != NULL)}}'],['{{return &local;}}','la case disparaît à la sortie','retourner la valeur'],['utiliser après {{free}}','la case n\'est plus à toi','{{p = NULL}} après free']]}}
  ],
  q:[[R`{{int a=1,b=2; int *p=&a; p=&b; *p=7;}} : a et b ?`,R`{{a}} = 1, {{b}} = 7. {{p}} a changé de cible avant l'écriture.`]],
  td:'rubrique « Pointeurs »' },
{ id:'adr', g:5, icon:'link', title:'Modifier une variable depuis une fonction', tags:[],
  phrase:R`On passe l'**adresse** : la fonction reçoit une copie de l'adresse, mais au bout de la flèche, c'est **ta** variable.`,
  b:[
    {code:`#include <stdio.h>

void echanger(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

/* deux resultats + un code de retour */
int division(int a, int b, int *q, int *r) {
    if (b == 0) return 0;           /* echec */
    *q = a / b;
    *r = a % b;
    return 1;                       /* succes */
}

int main(void) {
    int x = 3, y = 8, q, r;
    echanger(&x, &y);               /* & a l'appel */
    printf("%d %d\\n", x, y);        /* 8 3 */
    if (division(17, 5, &q, &r))
        printf("%d reste %d\\n", q, r);  /* 3 reste 2 */
    return 0;
}`,lang:'C'},
    {steps:[['Dans la fonction',R`Paramètre {{int *p}}, et **toujours** {{*p}} dans le corps pour lire ou écrire la valeur.`],['À l\'appel',R`{{&variable}}.`],['Plusieurs résultats','Un pointeur par résultat, et le return sert à dire si ça a marché.']]},
    {intu:R`Voilà pourquoi {{scanf("%d", &x)}} veut un {{&}} : elle doit **écrire** dans {{x}}. {{printf}} n'a besoin que de lire.`},
    {pg:R`{{*p++}} avance le pointeur. Pour ajouter 1 à la valeur, mets les parenthèses : {{(*p)++}}.`},
    {pg:R`Échanger {{a}} et {{b}} au lieu de {{*a}} et {{*b}} n'échange que les copies des adresses : dans {{main}}, rien ne change.`}
  ],
  q:[[R`Prototype d'une fonction qui calcule min **et** max d'un tableau ?`,R`{{void extrema(const int t[], int n, int *min, int *max);}}`]],
  td:'rubrique « Pointeurs »' },
{ id:'tp', g:5, icon:'ruler', title:'Tableaux et pointeurs', tags:[],
  phrase:R`Dans presque toute expression, le nom d'un tableau devient l'**adresse de sa première case**. D'où : {{t[i]}} = {{*(t + i)}}.`,
  b:[
    {code:`int t[5] = {12, 8, 15, 9, 11};
int *p = t;             /* pareil que &t[0] */
printf("%d\\n", *(p + 2));  /* 15 */
p++;                    /* avance d'une CASE, pas d'un octet */
printf("%d\\n", *p);     /* 8 */`,lang:'C (extrait)'},
    {def:['Conséquence n° 1',R`Une fonction qui reçoit un tableau reçoit une adresse : elle **peut modifier** ton tableau. Pas besoin de {{&}}.`]},
    {def:['Conséquence n° 2',R`Elle ne connaît **pas la taille**. Il faut toujours passer {{n}}. {{sizeof t}} dans la fonction donne la taille d'un pointeur.`]},
    {code:`int somme(const int t[], int n) {   /* const : promesse de ne pas modifier */
    int s = 0;
    for (int i = 0; i < n; i++) s += t[i];
    return s;
}

void doubler(int t[], int n) {      /* int t[] veut dire int *t */
    for (int i = 0; i < n; i++) t[i] *= 2;
}`,lang:'C'},
    {tbl:{txt:1,h:['Écriture','Je peux changer p ?','Je peux changer *p ?'],r:[['{{const int *p}}','oui','non'],['{{int *const p}}','non','oui']]}},
    {intu:R`Lis de droite à gauche : {{int *const p}}, « p est constant, pointeur vers int ». {{const int *p}}, « p est un pointeur vers un int constant ».`},
    {pg:R`Tableau et pointeur ne sont pas la même chose : {{t++}} est interdit, et {{sizeof t}} vaut tout le tableau là où il est déclaré.`}
  ],
  q:[[R`Adresse de {{t[0]}} : 1000, {{int}} sur 4 octets. Que vaut {{t + 3}} ?`,R`1012 : trois cases de 4 octets.`]],
  td:'rubriques « Pointeurs » et « Tableaux »' }
];
