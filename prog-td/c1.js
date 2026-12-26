/* =========================================================
   PROGRAMMATION C — Partie I : bases, fonctions, pointeurs, tableaux
   ========================================================= */
Object.assign(C, {
  b_algo:{k:'Algorithme, pseudo-code', t:R`TP1 : algorithme et pseudo-code`, b:[
    R`Un algorithme est une suite finie d'instructions non ambiguës permettant de résoudre un problème. Le pseudo-code est une manière de l'écrire indépendamment d'un langage. Conventions : Lire x ; Afficher x ; x <- 5 ; DEBUT / FIN.`,
    R`Méthode à appliquer : identifier (1) les entrées, (2) les sorties, (3) les variables, (4) le traitement, (5) les cas de test.`]},
  b_var:{k:'Variables, printf, scanf', t:R`TP1 : variables et entrées-sorties`, b:[
    R`Une variable doit être initialisée avant que sa valeur soit lue. {{int}} : entier ; {{float}}, {{double}} : flottants ; {{char}} : caractère. En C, {{=}} est une affectation, pas une égalité mathématique.`,
    R`printf : {{%d}} entier int, {{%f}} flottant (argument double), {{%.2f}} deux décimales, {{%c}} caractère. scanf : {{%d}} avec int, {{%f}} avec float, {{%lf}} avec double. Le symbole {{&}} transmet l'adresse de la variable à remplir ; la valeur retournée par scanf permet de vérifier que la saisie a réussi.`,
    R`Attention à la division : {{7 / 2}} vaut 3 (division entière), tandis que {{7.0 / 2.0}} vaut 3.5.`]},
  f_def:{k:'Fonction, procédure', t:R`CM2 : sous-programmes`, b:[
    R`Un sous-programme est une partie nommée du programme. Une **fonction** calcule et peut retourner une valeur. Une **procédure** accomplit une action sans retourner de valeur. En C, les procédures sont des fonctions de type {{void}}.`,
    R`Paramètres formels : ceux de la définition. Arguments effectifs : ceux de l'appel. Le premier {{return}} exécuté termine l'appel. Si une fonction non void peut finir sans {{return}} et que l'appelant utilise le résultat, le comportement est indéfini.`,
    R`Le prototype ({{int maximum(int a, int b);}}) rend le type de la fonction connu avant son appel ; le compilateur vérifie le nombre de paramètres et les types compatibles.`]},
  f_val:{k:'Passage par valeur', t:R`CM2 : les arguments sont copiés`, b:[
    R`En C, tous les arguments sont transmis par valeur, y compris les pointeurs. Une fonction recevant un int reçoit une copie de cet entier ; une fonction recevant un {{int *}} reçoit une copie de l'adresse, et peut alors accéder à l'objet de l'appelant via cette adresse.`]},
  f_portee:{k:'Portée et durée de vie', t:R`CM2 : portée, durée de vie, static`, b:[
    R`La **portée** est la région du texte où un identificateur est visible. La **durée de vie** est la période d'exécution où un objet existe. Deux objets peuvent porter le même nom dans des portées différentes (le plus proche **masque** les autres).`,
    R`{{int x;}} dans f : portée bloc, durée automatique. {{static int x;}} dans f : portée bloc, durée **statique** (conserve sa valeur entre les appels). {{int x;}} hors fonction : portée fichier, durée statique.`,
    R`Limiter les variables globales : une fonction peut modifier un état non indiqué dans ses paramètres ; tests et débogage plus difficiles.`]},
  f_const:{k:'Constantes', t:R`CM2 : const, #define, enum`, b:[
    R`{{const double G = 9.81;}} : objet qualifié const (modification interdite). {{#define N 5}} : le préprocesseur substitue les tokens, pas de variable typée. {{enum { N = 5 };}} : vraie constante entière, utile pour une taille de tableau (en C17, un {{const int}} n'est pas une expression constante entière).`]},
  f_comp:{k:'Chaîne de compilation', t:R`CM2 : du source à l'exécutable`, b:[
    R`Prétraitement ({{gcc -E}}, fichier .i), compilation ({{gcc -S}}, .s), assemblage ({{gcc -c}}, .o), édition de liens ({{gcc main.o -o app}}).`,
    R`Erreur de compilation : syntaxe, type incompatible, identificateur inconnu. Erreur de liens : définition manquante ou définie plusieurs fois ({{undefined reference}}). Erreur à l'exécution : accès mémoire invalide. Erreur logique : le programme tourne mais le résultat est faux.`,
    R`Module : le .h contient les déclarations (avec garde {{#ifndef X_H / #define X_H / #endif}}), le .c les définitions et inclut son propre en-tête ; on compile chaque .c séparément puis on lie. Ne pas inclure un .c dans un autre.`]},
  p_def:{k:'Adresse, pointeur', t:R`CM2 : & et *`, b:[
    R`{{&x}} produit l'adresse de x, de type {{int *}}. {{int *p = &x;}} : p est un objet dont la valeur est une adresse de int. {{*p}} lit ou désigne l'objet pointé. Affichage d'une adresse : {{printf("%p", (void *)&x)}}.`,
    R`{{p = &b}} modifie le pointeur ; {{*p = 21}} modifie l'objet actuellement pointé. Deux pointeurs vers le même objet : aliasing. Dans {{int *r = &x, s = 4;}}, s est un int.`]},
  p_null:{k:'Pointeurs invalides', t:R`CM2 : pointeur nul, non initialisé, pendant`, b:[
    R`{{NULL}} ne désigne aucun objet ; le déréférencer est un comportement indéfini. Un pointeur non initialisé ne doit être ni lu ni déréférencé. Un pointeur non nul n'est pas nécessairement valide.`,
    R`Retourner l'adresse d'une variable locale : sa durée de vie se termine à la sortie de la fonction ; le pointeur ne permet plus d'y accéder. Retourner la valeur ou utiliser un objet fourni par l'appelant.`]},
  p_tab:{k:'Tableaux et pointeurs', t:R`CM2 : tableaux`, b:[
    R`Indices de 0 à N−1 ; le C ne vérifie pas les bornes ({{t[5]}} sur un tableau de 5 : comportement indéfini). Initialisation partielle : les éléments restants valent 0 ; tableau local non initialisé : valeurs indéterminées. Les tableaux ne sont pas affectables avec {{=}}.`,
    R`Dans la plupart des expressions, t est converti en pointeur vers t[0] ; {{t[i]}} équivaut à {{*(t + i)}}. Exceptions : {{sizeof t}} et {{&t}}. {{sizeof t / sizeof t[0]}} donne le nombre d'éléments seulement pour un vrai tableau, pas pour un paramètre.`,
    R`Un paramètre {{int t[]}} est ajusté en {{int *t}} : la fonction reçoit une copie de l'adresse de t[0] et peut modifier les éléments ; il faut passer la taille explicitement. {{const int t[]}} interdit la modification. {{const int *p}} : lecture seule via p ; {{int *const q}} : pointeur non réaffectable.`]}
});

Object.assign(CL, {
  algo:{nom:R`Écrire un algorithme`, f:['b_algo'],
    intu:R`Avant de coder, on répond à cinq questions sur papier : qu'est-ce qui entre, qu'est-ce qui sort, quelles variables, quel calcul, et sur quels exemples je vérifie. Le code n'est qu'une traduction.`,
    clair:R`ALGORITHME Nom / VARIABLES … / DEBUT / Lire … / calculs avec <- / Afficher … / FIN. Pour tracer un algorithme : un tableau avec une colonne par variable, une ligne par instruction.`,
    piege:R`Un échange de deux variables a besoin d'une troisième : {{a <- b ; b <- a}} perd l'ancienne valeur de a.`},
  bases:{nom:R`Types, opérateurs et entrées-sorties`, f:['b_var'],
    intu:R`Le **type** décide de tout : {{7/2}} entre deux int fait une division entière (3), dès qu'un des deux est réel on obtient 3.5. Et scanf a besoin de l'**adresse** de la variable pour pouvoir écrire dedans.`,
    clair:R`printf("%d %.2f %c", entier, reel, car). {{scanf("%lf", &x)}} pour un double. Tester le retour : {{if (scanf("%d", &n) != 1) return 1;}}. {{a % b}} : reste (même signe que a). {{i++}} renvoie l'ancienne valeur, {{++i}} la nouvelle.`,
    ex:R`{{9 / 5 * c}} vaut {{1 * c}} : il faut {{9.0 / 5.0 * c}}.`,
    piege:R`{{%f}} pour un double dans scanf est faux (il faut {{%lf}}) ; {{%2f}} n'est pas {{%.2f}} (le 2 sans point est une largeur minimale). Et {{if (x = 3)}} affecte au lieu de comparer : c'est toujours vrai.`},
  fonction:{nom:R`Fonctions, procédures, prototypes`, f:['f_def'],
    intu:R`Une fonction est une **boîte noire** : on lui donne des valeurs, elle rend un résultat. Le prototype en haut du fichier, c'est la promesse « cette boîte existe et voici ses entrées et sa sortie ».`,
    clair:R`Prototype avant main ({{double tva(double ht);}}), définition après. Fonction de calcul : retourne une valeur, n'affiche rien. Procédure d'affichage : {{void}}, ne calcule pas. Chaque sous-programme a une seule responsabilité.`,
    piege:R`Oublier un {{return}} dans une branche (comportement indéfini), ou ignorer la valeur retournée : {{calcul(x, y);}} seul calcule puis jette le résultat.`},
  valeur:{nom:R`Passage par valeur`, f:['f_val'],
    intu:R`Quand tu appelles {{f(a)}}, la fonction reçoit une **photocopie** de a. Elle peut gribouiller sa copie, l'original de l'appelant ne bouge pas. Pour modifier l'original, il faut lui donner l'**adresse** (ou récupérer le résultat).`,
    clair:R`Deux solutions pour « modifier » : retourner la nouvelle valeur ({{a = doubler(a);}}) ou passer l'adresse ({{doubler(&a);}} avec {{void doubler(int *x) { *x *= 2; } }}).`,
    piege:R`Même avec un pointeur, c'est un passage par valeur : c'est l'adresse qui est copiée. Affecter le paramètre pointeur ({{p = autre}}) ne change pas le pointeur de l'appelant.`},
  portee:{nom:R`Portée, masquage et static`, f:['f_portee','f_const'],
    intu:R`La **portée** répond à « où ce nom est-il visible dans le texte ? », la **durée de vie** à « quand cet objet existe-t-il pendant l'exécution ? ». Une variable {{static}} locale est cachée (portée bloc) mais immortelle (durée statique).`,
    clair:R`Pour un nom, on prend la déclaration la plus proche en remontant les blocs. Une variable automatique est recréée (et réinitialisée) à chaque appel ; une {{static}} n'est initialisée qu'une fois.`,
    ex:R`{{void f(void){ int a = 0; static int b = 0; a++; b++; } }} : après 3 appels, a vaut toujours 1, b vaut 3.`,
    piege:R`Un {{static}} local n'est pas accessible depuis main (portée bloc). Et masquer une globale par un paramètre du même nom est légal mais source d'erreurs (option {{-Wshadow}}).`},
  compilation:{nom:R`Compilation, modules et types d'erreurs`, f:['f_comp'],
    intu:R`gcc fait quatre métiers à la suite : le préprocesseur colle les #include et remplace les #define, le compilateur traduit en assembleur, l'assembleur en code machine (.o), l'éditeur de liens assemble les .o en exécutable. Chaque erreur appartient à une étape.`,
    clair:R`{{gcc -std=c17 -Wall -Wextra -c f.c}} produit f.o ; {{gcc main.o f.o -o app}} fait l'édition de liens. Le .h ne contient que des prototypes et des types, protégés par une garde d'inclusion.`,
    piege:R`« Ça compile » ne veut pas dire « c'est juste » : une moyenne tronquée par une division entière compile parfaitement.`},
  pointeur:{nom:R`Adresses et pointeurs`, f:['p_def','p_null'],
    intu:R`La mémoire est une rue de boîtes numérotées. Une variable est une boîte, son adresse est son numéro. Un pointeur est une boîte qui contient **le numéro d'une autre boîte**. {{*p}} veut dire « va à la boîte dont le numéro est dans p ».`,
    clair:R`Pour {{int x; int *p = &x;}} : {{x}} int, {{&x}} {{int *}}, {{p}} {{int *}}, {{*p}} int (c'est x), {{&p}} {{int * *}} (adresse du pointeur lui-même). Après {{p = &y}}, *p désigne y.`,
    ex:R`{{int a = 3, b = 7; int *p = &a, *q = &b; *p = *q + 1; q = p; *q = 4;}} : a vaut 4, b vaut 7.`,
    piege:R`Les trois erreurs classiques : déréférencer un pointeur non initialisé, déréférencer NULL, garder l'adresse d'une variable locale après le retour de sa fonction. Les trois compilent et sont des comportements indéfinis.`},
  tableau:{nom:R`Tableaux et parcours`, f:['p_tab'],
    intu:R`Un tableau est une rangée de boîtes **collées**. Son nom, dans une expression, devient l'adresse de la première boîte : c'est pour ça qu'une fonction qui reçoit un tableau peut modifier ses éléments, et qu'elle ne connaît pas sa taille.`,
    clair:R`Parcours : {{for (int i = 0; i < n; i++)}}. Maximum : initialiser avec {{t[0]}}, pas avec 0. Une seule boucle peut calculer plusieurs choses (somme, compteur, indice du max). Signature type : {{double moyenne(const int t[], int n);}}.`,
    piege:R`{{i <= n}} au lieu de {{i < n}} : accès hors limites. Et {{sizeof t}} dans une fonction qui reçoit t donne la taille d'un pointeur (8), pas du tableau.`}
});

var G1 = [
  {n:1, short:'TP1', title:'Bases et algorithmique', hero:'#0f766e'},
  {n:2, short:'TD/TP 2', title:'Fonctions, portée, durée de vie', hero:'#1d4ed8'},
  {n:3, short:'TD/TP 2', title:'Pointeurs', hero:'#7c3aed'},
  {n:4, short:'CM2', title:'Tableaux', hero:'#c2410c'}
];

var EX1 = [
/* ================= Bases ================= */
{ id:'b-ce1', g:1, ce:true, icon:'bug', title:'Relire tes propres programmes : calc_moy.c et mon_programme.C', tags:['Tes fichiers','printf/scanf','Revue de code'],
  idee:R`Tes deux programmes compilent et tournent, mais ils contiennent chacun des erreurs typiques que le correcteur repère tout de suite. Les voir sur ton propre code, c'est le meilleur entraînement.`,
  intro:[R`Ton fichier calc_moy.c :`, {code:R`#include <stdio.h>
#include <stdlib.h>

int main(void){
	int Nombre_notes;
	Nombre_notes = 10;

	float moyenne = 0.0;
	float Notes[Nombre_notes];
	for (int i=0; i<Nombre_notes;i++){
		printf("Entrez la note %d entre [0,20]\n",i);
		scanf("%f", & Notes[i]);
		moyenne = moyenne + Notes[i];
	}

	moyenne = moyenne/Nombre_notes;

	printf("Moyenne = %2f\n",moyenne);
	return 0;
}`}, R`Et mon_programme.C : {{int main(int charc, char * argv){ printf("Hello world !\n"); return 0; } }}`, R`Trouver les problèmes et proposer une version corrigée.`], qs:[],
  cours:['bases'],
  methode:[K('Compiler avec les avertissements', R`{{gcc -std=c17 -Wall -Wextra -Wpedantic}}.`), K('Vérifier chaque format', R`Un format par type, précision avec un point.`), K('Vérifier les entrées', R`Retour de scanf, plage de valeurs.`), K('Vérifier la taille du tableau', R`Constante plutôt que variable.`)],
  corrige:[
    {q:'calc_moy.c', s:[1,2,3,4], b:[
      R`1) {{printf("Moyenne = %2f\n", …)}} : {{%2f}} est une **largeur** de 2, pas 2 décimales ; ton programme affiche {{12.550000}}. Il faut {{%.2f}}.`,
      R`2) Le retour de {{scanf}} n'est pas testé : si on tape une lettre, la note reste indéterminée et la moyenne est fausse.`,
      R`3) Aucune vérification que la note est dans [0,20] alors que le message le demande.`,
      R`4) {{float Notes[Nombre_notes];}} avec une **variable** comme taille : tableau de longueur variable (VLA), que le cours évite ; utiliser {{enum { NB_NOTES = 10 };}} ou {{#define}}. Le tableau n'est d'ailleurs pas nécessaire pour une simple moyenne.`,
      R`5) Détails : {{i}} commence à 0 donc « note 0 » ; {{double}} est préférable à {{float}} ; {{stdlib.h}} est inutile ici.`,
      {code:R`#include <stdio.h>

enum { NB_NOTES = 10 };

int main(void) {
    double notes[NB_NOTES];
    double somme = 0.0;
    for (int i = 0; i < NB_NOTES; i++) {
        printf("Entrez la note %d entre [0,20] : ", i + 1);
        if (scanf("%lf", &notes[i]) != 1) {
            printf("Saisie invalide.\n");
            return 1;
        }
        if (notes[i] < 0 || notes[i] > 20) {
            printf("Note hors de [0,20], recommencez.\n");
            i--;                      /* on redemande la meme note */
            continue;
        }
        somme += notes[i];
    }
    printf("Moyenne = %.2f\n", somme / NB_NOTES);
    return 0;
}`}, R`Test : 12 14 **25** 16 8 10 11 9.5 13 15 17 → le 25 est refusé, puis {{Moyenne = 12.55}}.`]},
    {q:'mon_programme.C', s:[1], b:[R`1) L'extension **.C majuscule** fait compiler le fichier **en C++** par gcc (le diagnostic parle de {{int main(int, char*)}}). Un fichier C doit finir en {{.c}} minuscule.`, R`2) Signature de main fausse : le second paramètre est un **tableau de chaînes**, {{char *argv[]}} (ou {{char **argv}}), et le premier s'appelle par convention {{argc}}. Comme ils ne servent pas, écrire simplement {{int main(void)}}.`]}],
  concl:R`{{%.2f}} et pas {{%2f}} ; tester scanf ; taille de tableau constante ; fichier en {{.c}} ; {{int main(void)}}.`
},
{ id:'b-1', g:1, icon:'pencil', title:'Trois algorithmes sur papier', tags:['TP1 · Ex. papier 1–3','Pseudo-code','Trace'],
  idee:R`On applique la méthode en 5 points (entrées, sorties, variables, traitement, tests) avant d'écrire une seule ligne de C.`,
  intro:[R`1) Lire un prix unitaire et une quantité, afficher le montant total (test : 4 articles à 12,50 € → 50,00 €). 2) Lire un volume V (L) et une distance D (km), calculer $C=\frac{100V}{D}$ (test : 35 L pour 500 km → 7 L/100 km). 3) Échanger a = 10 et b = 25 avec une variable temp ; tableau de l'état des variables après chaque instruction.`], qs:[],
  cours:['algo'],
  methode:[K('Entrées / sorties', R`Lister ce qui est lu et affiché.`), K('Traitement', R`Une affectation par calcul.`), K('Tester', R`Dérouler sur l'exemple donné.`)],
  corrige:[
    {q:'1 et 2', s:[1,2,3], b:[{code:R`ALGORITHME Achat
VARIABLES prix, total : reels ; quantite : entier
DEBUT
  Lire prix
  Lire quantite
  total <- prix * quantite
  Afficher total
FIN

ALGORITHME Consommation
VARIABLES V, D, C : reels          (precondition : D > 0)
DEBUT
  Lire V
  Lire D
  C <- 100 * V / D
  Afficher C
FIN`, lang:'Pseudo-code'}, R`Tests : $4\times12{,}50=50{,}00$ ; $\frac{100\times35}{500}=7$.`]},
    {q:'3. Échange', s:[2,3], b:[{tbl:{h:['Instruction','a','b','temp'], r:[['a <- 10 ; b <- 25','10','25','—'],['temp <- a','10','25','10'],['a <- b','25','25','10'],['b <- temp','25','10','10']]}}]}],
  concl:R`Entrées, sorties, variables, traitement, tests ; échange = 3 affectations avec temp.`
},
{ id:'b-2', g:1, icon:'calc', title:'Calculatrice, Celsius/Fahrenheit, moyenne, distance, échange', tags:['TP1 · Ex. machine 1–5','Division entière','math.h'],
  idee:R`Cinq petits programmes qui testent chacun un piège : la division entière, le format d'affichage, la bibliothèque mathématique ({{-lm}}).`,
  intro:[R`1) Lire deux réels, afficher somme, différence, produit, quotient (12 et 4 → 16, 8, 48, 3). 2) $F=\frac95C+32$ avec deux décimales (0 → 32 ; 25 → 77 ; 100 → 212). 3) Moyenne de trois notes réelles ((10.5, 13, 17.5) → 13.67). 4) Distance $d=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$ (A(1,2), B(4,6) → 5). 5) Échange de a = 10 et b = 25 avec affichage avant/après.`], qs:[],
  cours:['bases'],
  methode:[K('Déclarer en double', R`Pour tout ce qui peut être décimal.`), K('Lire avec %lf et tester scanf', R`{{if (scanf(...) != n) return 1;}}`), K('Écrire les constantes en réel', R`{{9.0 / 5.0}}, {{3.0}}.`, R`{{9 / 5}} vaut 1 : F = C + 32 !`), K('Compiler avec -lm', R`Pour {{sqrt}} sous Linux.`)],
  corrige:[{q:'Programmes', s:[1,2,3,4], b:[
    {code:R`#include <stdio.h>
#include <math.h>   /* sqrt */

int main(void) {
    double a, b;
    printf("Deux reels : ");
    if (scanf("%lf %lf", &a, &b) != 2) return 1;
    printf("%.2f %.2f %.2f %.2f\n", a + b, a - b, a * b, a / b);  /* b non nul */

    double c;
    printf("Celsius : ");
    if (scanf("%lf", &c) != 1) return 1;
    printf("%.2f F\n", 9.0 / 5.0 * c + 32.0);

    double n1, n2, n3;
    printf("Trois notes : ");
    if (scanf("%lf %lf %lf", &n1, &n2, &n3) != 3) return 1;
    printf("Moyenne : %.2f\n", (n1 + n2 + n3) / 3.0);

    double xa, ya, xb, yb;
    printf("xA yA xB yB : ");
    if (scanf("%lf %lf %lf %lf", &xa, &ya, &xb, &yb) != 4) return 1;
    printf("d = %.2f\n", sqrt((xb - xa) * (xb - xa) + (yb - ya) * (yb - ya)));

    int x = 10, y = 25, temp;
    printf("Avant : a = %d, b = %d\n", x, y);
    temp = x; x = y; y = temp;
    printf("Apres : a = %d, b = %d\n", x, y);
    return 0;
}`},
    {code:R`gcc -std=c17 -Wall -Wextra tp1.c -o tp1 -lm
./tp1`, lang:'Terminal'},
    R`Résultats vérifiés : 16 8 48 3 ; 32.00, 77.00, 212.00 ; 14.00 et 13.67 ; d = 5.00 ; après échange a = 25, b = 10. Avec {{9 / 5 * c}} on obtiendrait 57.00 pour 25 °C au lieu de 77.00.`]}],
  concl:R`{{%lf}} pour lire un double, {{9.0/5.0}}, {{-lm}} pour sqrt.`
},
{ id:'b-3', g:1, icon:'zap', title:'Prévoir les affichages : opérateurs et contrôle', tags:['Complément CM1','Opérateurs','switch, boucles'],
  idee:R`Ton dossier ne contient pas le CM1 ; voici les pièges des bases (division, modulo, incrément, affectation dans un if, switch sans break) qui tombent typiquement en « prévoir l'affichage ».`,
  intro:[{code:R`int a = 7, b = 2;
printf("%d %d %d %d\n", a / b, a % b, -a / b, -a % b);
printf("%.2f %.2f\n", (double)a / b, (double)(a / b));
int i = 5; int j = i++; int k = ++i;
printf("%d %d %d\n", i, j, k);
int x = 0;
if (x = 3) printf("vrai x=%d\n", x);
int n = 2;
switch (n) { case 1: printf("un "); case 2: printf("deux ");
             case 3: printf("trois "); break; default: printf("autre"); }
int c = 0; while (c < 3) c++;
int d = 10; do d++; while (d < 3);
printf("\n%d %d\n", c, d);
int s = 0; for (int m = 1; m <= 10; m += 3) s += m;
printf("%d %d %d\n", s, 3 + 4 * 2, 5 > 3 && 2 > 4);`}, R`Que s'affiche-t-il ?`], qs:[],
  cours:['bases'],
  methode:[K('Types d\'abord', R`int / int = division entière, tronquée vers 0.`), K('Incréments', R`Post : valeur avant ; pré : valeur après.`), K('Contrôle', R`{{=}} dans un if ; switch sans break continue ; do-while s'exécute au moins une fois.`)],
  corrige:[{q:'Affichage', s:[1,2,3], b:[
    {code:R`3 1 -3 -1
3.50 3.00
7 5 7
vrai x=3
deux trois
3 11
22 11 0`, lang:'Sortie'},
    R`{{-7 / 2}} vaut −3 (troncature vers 0) et {{-7 % 2}} vaut −1 (le reste a le signe du dividende). {{(double)(a / b)}} convertit **après** la division entière : 3.00.`,
    R`{{j = i++}} : j reçoit 5 puis i passe à 6 ; {{k = ++i}} : i passe à 7 puis k reçoit 7.`,
    R`{{if (x = 3)}} affecte 3 à x, et 3 est « vrai » (non nul) : toujours exécuté. C'est un bug classique ; {{-Wall}} le signale.`,
    R`switch : on entre au {{case 2}}, et sans {{break}} on continue dans {{case 3}} jusqu'au break : « deux trois ».`,
    R`Le do-while s'exécute une fois même si la condition est fausse au départ : d passe à 11. La boucle for ajoute 1, 4, 7, 10 : 22. Priorité : {{3 + 4 * 2 = 11}}. {{5 > 3 && 2 > 4}} vaut 0.`]}],
  concl:R`Division entière tronquée vers 0 ; post/pré-incrément ; {{=}} n'est pas {{==}} ; break dans switch.`
},
/* ================= Fonctions ================= */
{ id:'f-ce1', g:2, ce:true, icon:'eye2', title:'Masquage, static et étape en défaut', tags:['CM2','Prévoir l\'affichage','Compilation'],
  idee:R`Deux exercices du cours : prévoir un affichage avec masquage et variable static, puis attribuer chaque erreur à la bonne étape de construction.`,
  intro:[{code:R`void f(void) {
    static int c = 0;
    printf("%d ", ++c);
}
int main(void) {
    int x = 3;
    { int x = 9; printf("%d ", x); }
    f(); f();
    printf("%d\n", x);
    return 0;
}`}, R`1) Qu'affiche ce programme ? 2) Pour chaque situation, identifier l'étape en défaut : un point-virgule manque après une déclaration ; une fonction est déclarée mais aucune définition n'est liée ; un programme de moyenne affiche une valeur tronquée.`], qs:[],
  cours:['portee','compilation'],
  methode:[K('Masquage', R`Le x du bloc interne cache celui de main, puis disparaît.`), K('static', R`Initialisé une seule fois, garde sa valeur.`), K('Étapes', R`Syntaxe = compilation ; symbole absent = liens ; résultat faux = logique.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[R`1) {{9 1 2 3}} : le bloc affiche son x (9), f affiche 1 puis 2 (c conserve sa valeur), puis le x de main (3).`, {tbl:{h:['Situation','Étape','Correction'], r:[['Point-virgule manquant','Compilation','Corriger la syntaxe'],['Fonction déclarée, non définie','Édition de liens (undefined reference)','Fournir le .o ou la bibliothèque qui la définit'],['Moyenne tronquée','Erreur logique','Division réelle : {{((double)a + b) / 2.0}}']]}}]}],
  concl:R`Masquage = objets distincts ; static = mémoire entre appels ; chaque erreur a son étape.`
},
{ id:'f-1', g:2, icon:'calc', title:'Facture : décomposer en sous-programmes', tags:['TD2 · Ex. 1','Décomposition','Fonctions de calcul'],
  idee:R`On sépare les **calculs** (fonctions qui retournent une valeur) de l'**affichage** (une procédure). Le programme principal ne fait qu'enchaîner les appels.`,
  intro:[R`Prix unitaire HT et quantité fournis. Remise de 10 % si le montant HT initial atteint 100 €. TVA de 20 % appliquée après la remise.`],
  qs:[{n:'1–3',t:R`Entrées, données intermédiaires, résultats ; sous-problèmes ; arbre de décomposition.`},{n:'4–5',t:R`Pseudo-code des fonctions de calcul, de la procédure d'affichage et de l'algorithme principal.`},{n:'6',t:R`Dérouler pour 3 × 25 €, 5 × 25 € et un montant de 100 €.`}],
  cours:['fonction'],
  methode:[K('Lister les données', R`Entrées : prix, quantité. Intermédiaires : HT, remise, HT remisé, TVA. Sortie : TTC.`), K('Un calcul = une fonction', R`montant_ht, remise, tva.`), K('Une procédure d\'affichage', R`Reçoit les valeurs, n'en calcule aucune.`), K('Tester les bornes', R`100 € pile : la remise s'applique (« atteint »).`, R`Condition {{>= 100}}, pas {{> 100}}.`)],
  corrige:[
    {q:'Décomposition', s:[1,2], b:[R`Arbre : **Calculer et afficher la facture** → {{montant_ht(prix, quantite)}}, {{remise(ht)}}, {{tva(ht_remise)}}, {{afficher_facture(ht, remise, tva, ttc)}}.`]},
    {q:'Code C', s:[2,3], b:[{code:R`#include <stdio.h>

double montant_ht(double prix, int quantite);
double remise(double ht);
double tva(double ht_remise);
void afficher_facture(double ht, double r, double t, double ttc);

int main(void) {
    double prix;
    int quantite;
    printf("Prix unitaire HT et quantite : ");
    if (scanf("%lf %d", &prix, &quantite) != 2) return 1;
    double ht = montant_ht(prix, quantite);
    double r = remise(ht);
    double t = tva(ht - r);
    afficher_facture(ht, r, t, ht - r + t);
    return 0;
}

double montant_ht(double prix, int quantite) { return prix * quantite; }
double remise(double ht) { return ht >= 100.0 ? 0.10 * ht : 0.0; }
double tva(double ht_remise) { return 0.20 * ht_remise; }
void afficher_facture(double ht, double r, double t, double ttc) {
    printf("HT : %.2f  Remise : %.2f  TVA : %.2f  TTC : %.2f\n", ht, r, t, ttc);
}`}]},
    {q:'6. Déroulements', s:[4], b:[{tbl:{h:['Achat','HT','Remise','HT remisé','TVA','TTC'], r:[['3 × 25 €','75,00','0,00','75,00','15,00','**90,00**'],['5 × 25 €','125,00','12,50','112,50','22,50','**135,00**'],['100 € (ex. 4 × 25)','100,00','10,00','90,00','18,00','**108,00**']]}}]}],
  concl:R`3 fonctions de calcul + 1 procédure d'affichage ; remise si HT ≥ 100.`
},
{ id:'f-2', g:2, icon:'clock', title:'Durée en heures, minutes, secondes', tags:['TD2 · Ex. 2','Division entière, modulo'],
  idee:R`Division entière et modulo font tout : {{/ 3600}} donne les heures, {{% 3600 / 60}} les minutes restantes, {{% 60}} les secondes.`,
  intro:[R`Une durée est donnée en secondes (entier positif ou nul). Proposer trois fonctions indépendantes recevant la durée totale, une procédure d'affichage, les prototypes C, et vérifier pour 59, 60, 3600 et 7385 s.`], qs:[],
  cours:['fonction'],
  methode:[K('Heures', R`{{total / 3600}}.`), K('Minutes', R`{{(total % 3600) / 60}}.`), K('Secondes', R`{{total % 60}}.`), K('Procédure', R`{{void afficher_duree(int total);}} : type de retour void.`)],
  corrige:[{q:'Code et tests', s:[1,2,3,4], b:[{code:R`#include <stdio.h>

int heures(int total);
int minutes(int total);
int secondes(int total);
void afficher_duree(int total);

int main(void) {
    int tests[] = {59, 60, 3600, 7385};
    for (int i = 0; i < 4; i++) afficher_duree(tests[i]);
    return 0;
}

int heures(int total)   { return total / 3600; }
int minutes(int total)  { return (total % 3600) / 60; }
int secondes(int total) { return total % 60; }
void afficher_duree(int total) {
    printf("%d s = %d h %d min %d s\n", total, heures(total), minutes(total), secondes(total));
}`}, {code:R`59 s = 0 h 0 min 59 s
60 s = 0 h 1 min 0 s
3600 s = 1 h 0 min 0 s
7385 s = 2 h 3 min 5 s`, lang:'Sortie'}]}],
  concl:R`h = t/3600, min = (t%3600)/60, s = t%60 ; la procédure est void.`
},
{ id:'f-3', g:2, icon:'table', title:'Tracer un appel : passage par valeur', tags:['TD2 · Ex. 3','Tableau de suivi'],
  idee:R`calcul reçoit des **copies** de x et y dans a et b. Modifier a et b ne touche pas à x et y.`,
  intro:[{code:R`int calcul(int a, int b) {
    a = a + 2;
    b = a * b;
    return b;
}
int main(void) {
    int x = 3, y = 4;
    int z = calcul(x, y);
    printf("%d %d %d\n", x, y, z);
    return 0;
}`}],
  qs:[{n:'1',t:R`Paramètres formels, arguments effectifs, résultat retourné.`},{n:'2',t:R`Tableau de suivi (tiret si la variable n'existe pas ou n'est pas initialisée).`},{n:'3',t:R`Affichage ? Pourquoi x et y ne changent-ils pas ?`},{n:'4',t:R`Si le résultat n'était pas affecté à z ?`}],
  cours:['valeur'],
  methode:[K('Repérer les rôles', R`Formels : dans la définition. Effectifs : dans l'appel.`), K('Tracer', R`Une colonne par variable ; a et b n'existent que pendant l'appel.`)],
  corrige:[{q:'Réponses', s:[1,2], b:[R`1) Formels : a, b. Effectifs : x, y. Résultat retourné : la valeur de b à la fin (20).`,
    {tbl:{h:['Étape','x','y','a','b','z'], r:[['Avant l\'appel','3','4','—','—','—'],['Entrée dans calcul','3','4','3','4','—'],['Après a = a + 2','3','4','5','4','—'],['Après b = a * b','3','4','5','20','—'],['Après le retour','3','4','—','—','20']]}},
    R`3) Affiche {{3 4 20}} : a et b sont des copies ; les modifier ne modifie pas x et y.`, R`4) La valeur retournée serait calculée puis **perdue** (ignorée) ; aucune variable ne la garde.`]}],
  concl:R`{{3 4 20}} : les paramètres sont des copies locales.`
},
{ id:'f-4', g:2, icon:'layers', title:'Portée des variables et masquage', tags:['TD2 · Ex. 4','Quatre déclarations de n'],
  idee:R`Quatre objets différents s'appellent n. Pour chaque printf, on remonte les blocs jusqu'à la déclaration la plus proche.`,
  intro:[{code:R`#include <stdio.h>
int n = 10;
void test(int n) {
    n = n + 1;
    printf("A: %d\n", n);
    {
        int n = 2;
        printf("B: %d\n", n);
    }
    printf("C: %d\n", n);
}
int main(void) {
    int n = 5;
    test(n);
    printf("D: %d\n", n);
    return 0;
}`}],
  qs:[{n:'1',t:R`Identifier les quatre déclarations de n et leurs portées.`},{n:'2',t:R`Valeurs affichées et déclaration correspondante.`},{n:'3',t:R`La globale est-elle modifiée ? Réécrire sans globale inutile ni masquage.`}],
  cours:['portee'],
  methode:[K('Numéroter', R`n1 global, n2 paramètre, n3 bloc interne, n4 local de main.`), K('Associer', R`Chaque printf → n le plus proche.`)],
  corrige:[{q:'Réponses', s:[1,2], b:[
    {tbl:{h:['Déclaration','Portée'], r:[['n1 : {{int n = 10;}} (globale)','fichier, mais masquée partout ici'],['n2 : paramètre de test','corps de test, sauf le bloc interne'],['n3 : {{int n = 2;}}','le bloc interne de test'],['n4 : {{int n = 5;}} dans main','corps de main']]}},
    {code:R`A: 6
B: 2
C: 6
D: 5`, lang:'Sortie'}, R`A et C : n2 (copie de 5, plus 1). B : n3. D : n4, inchangé (passage par valeur). La globale n'est **jamais** utilisée ni modifiée.`,
    {code:R`#include <stdio.h>
void test(int valeur) {
    valeur = valeur + 1;
    printf("A: %d\n", valeur);
    int deux = 2;
    printf("B: %d\n", deux);
    printf("C: %d\n", valeur);
}
int main(void) {
    int n = 5;
    test(n);
    printf("D: %d\n", n);
    return 0;
}`}]}],
  concl:R`A 6, B 2, C 6, D 5 ; globale intacte et inutile.`
},
{ id:'f-5', g:2, icon:'repeat', title:'Durée de vie : static et compteur d\'appels', tags:['TD2 · Ex. 5','TP2','static'],
  idee:R`a est recréée à 0 à chaque appel, b est créée une fois pour tout le programme. Sans static, b se comporte comme a.`,
  intro:[{code:R`void compteur(void) {
    int a = 0;
    static int b = 0;
    a++;
    b++;
    printf("%d %d\n", a, b);
}
int main(void) {
    compteur(); compteur(); compteur();
    return 0;
}`}],
  qs:[{n:'TD',t:R`Portée de a et b ; lignes affichées ; différence de durée de vie ; peut-on accéder à b depuis main ?`},{n:'TP2',t:R`Supprimer static ; écrire une version sans static ni globale où main garde le compteur ; tenter d'afficher a depuis main.`}],
  cours:['portee','valeur'],
  methode:[K('Même portée', R`Les deux sont visibles seulement dans compteur.`), K('Durées différentes', R`Automatique contre statique.`), K('Sans static', R`Le compteur vit dans main et passe par valeur / retour.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[
    {code:R`1 1
1 2
1 3`, lang:'Sortie'},
    R`Portée identique (bloc de compteur). Durée : a est automatique (créée et initialisée à chaque appel, détruite au retour) ; b est statique (initialisée une seule fois, existe pendant tout le programme). On ne peut pas écrire {{b}} dans main : le **nom** n'y est pas visible, même si l'objet existe encore.`,
    R`TP2 : sans {{static}}, on obtient trois fois {{1 1}}. Afficher a depuis main donne une erreur de compilation ({{'a' undeclared}}).`,
    {code:R`int compter(int c) { return c + 1; }

int main(void) {
    int c = 0;
    c = compter(c);
    c = compter(c);
    c = compter(c);
    printf("appels = %d\n", c);   /* 3 */
    return 0;
}`}]}],
  concl:R`Même portée, durées différentes ; sans static, on fait circuler le compteur par valeur et retour.`
},
{ id:'f-6', g:2, icon:'thermo', title:'TP1 : convertisseur de températures avec menu', tags:['TP2 · TP1','Menu do-while','Validation'],
  idee:R`Un programme complet : boucle de menu, lectures testées, validation, fonctions de conversion et procédure d'affichage. Et le piège {{9 / 5}}.`,
  intro:[R`Menu répété : 0 quitte, 1 convertit en Fahrenheit ($T_F=\frac95T_C+32$), 2 en kelvins ($T_K=T_C+273{,}15$). Une température inférieure à −273,15 °C est invalide. Prototypes imposés : {{void afficher_menu(void);}} {{int temperature_valide(double celsius);}} {{double vers_fahrenheit(double celsius);}} {{double vers_kelvin(double celsius);}} {{void afficher_resultat(double valeur, char unite);}}. Tester 0, 100, −40, −273,15, −300, puis remplacer {{9.0 / 5.0}} par {{9 / 5}}.`], qs:[],
  cours:['fonction','bases'],
  methode:[K('Boucle do-while', R`Le menu s'affiche au moins une fois ; condition {{choix != 0}}.`), K('Lire et tester', R`Échec de lecture : message et {{return 1}}.`), K('Valider avant de convertir', R`{{temperature_valide}}.`), K('Choix inconnu', R`Branche else.`)],
  corrige:[{q:'Programme', s:[1,2,3,4], b:[{code:R`#include <stdio.h>

void afficher_menu(void);
int temperature_valide(double celsius);
double vers_fahrenheit(double celsius);
double vers_kelvin(double celsius);
void afficher_resultat(double valeur, char unite);

int main(void) {
    int choix;
    double c;
    do {
        afficher_menu();
        if (scanf("%d", &choix) != 1) {
            printf("Saisie invalide.\n");
            return 1;
        }
        if (choix == 1 || choix == 2) {
            printf("Temperature en Celsius : ");
            if (scanf("%lf", &c) != 1) {
                printf("Saisie invalide.\n");
                return 1;
            }
            if (!temperature_valide(c)) {
                printf("Temperature invalide (< -273.15).\n");
            } else if (choix == 1) {
                afficher_resultat(vers_fahrenheit(c), 'F');
            } else {
                afficher_resultat(vers_kelvin(c), 'K');
            }
        } else if (choix != 0) {
            printf("Choix inconnu.\n");
        }
    } while (choix != 0);
    return 0;
}

void afficher_menu(void) {
    printf("0 : quitter, 1 : Fahrenheit, 2 : Kelvin\nVotre choix : ");
}
int temperature_valide(double celsius) { return celsius >= -273.15; }
double vers_fahrenheit(double celsius) { return 9.0 / 5.0 * celsius + 32.0; }
double vers_kelvin(double celsius) { return celsius + 273.15; }
void afficher_resultat(double valeur, char unite) { printf("Resultat : %.2f %c\n", valeur, unite); }`},
    {tbl:{h:['Saisie','Résultat'], r:[['1 puis 0','32.00 F'],['1 puis 100','212.00 F'],['1 puis −40','−40.00 F'],['2 puis −273.15','0.00 K'],['2 puis −300','Température invalide'],['7','Choix inconnu']]}},
    R`Avec {{9 / 5}} : division **entière**, qui vaut 1, donc $T_F=T_C+32$ : 100 °C donne 132 au lieu de 212.`]}],
  concl:R`do-while + scanf testé + validation + fonctions ; {{9.0/5.0}}.`
},
/* ================= Pointeurs ================= */
{ id:'p-ce1', g:3, ce:true, icon:'pointer', title:'Suivre deux pointeurs', tags:['CM2','Schéma mémoire'],
  idee:R`À chaque instruction, se demander : est-ce que je change **la flèche** (p = …) ou **la boîte pointée** (*p = …) ?`,
  intro:[R`{{int a = 3, b = 7; int *p = &a; int *q = &b;}} puis {{*p = *q + 1; q = p; *q = 4;}}. Donner a, b, *p, *q et les destinations des pointeurs après chaque instruction.`], qs:[],
  cours:['pointeur'],
  methode:[K('*p = …', R`Écrit dans l'objet pointé.`), K('q = p', R`q pointe désormais au même endroit (aliasing).`)],
  corrige:[{q:'Trace', s:[1,2], b:[{tbl:{h:['Instruction','a','b','p pointe','q pointe'], r:[['Initialisation','3','7','a','b'],['{{*p = *q + 1}}','8','7','a','b'],['{{q = p}}','8','7','a','**a**'],['{{*q = 4}}','4','7','a','a']]}}, R`À la fin *p et *q valent 4 ; b est resté 7.`]}],
  concl:R`{{p = …}} déplace la flèche ; {{*p = …}} écrit dans la boîte.`
},
{ id:'p-1', g:3, icon:'cpu', title:'Adresses et déréférencement (adresses fictives)', tags:['TD2 · Ex. 6','Types','Schéma'],
  idee:R`a est à 1000, b à 1004, p à 2000. Les **adresses** ne changent jamais ; seuls les **contenus** changent.`,
  intro:[{code:R`int a = 8, b = 12;
int *p = &a;
*p = *p + 3;
p = &b;
*p = a * 2;
a = 4;`}, R`1) Types de a, &a, p, *p, &p. 2–3) Compléter le tableau après chaque instruction. Les adresses de a, b, p changent-elles ?`], qs:[],
  cours:['pointeur'],
  methode:[K('Types', R`Chaque & ajoute une étoile, chaque * en enlève une.`), K('Tracer', R`Colonnes a, b, p (contenu), *p.`)],
  corrige:[{q:'Réponses', s:[1,2], b:[
    {tbl:{h:['Expression','a','&a','p','*p','&p'], r:[['Type','{{int}}','{{int *}}','{{int *}}','{{int}}','{{int * *}}']]}},
    {tbl:{h:['Instruction','a','b','p','*p'], r:[['{{int *p = &a;}}','8','12','1000','8'],['{{*p = *p + 3;}}','11','12','1000','11'],['{{p = &b;}}','11','12','1004','12'],['{{*p = a * 2;}}','11','22','1004','22'],['{{a = 4;}}','4','22','1004','22']]}},
    R`Les adresses (1000, 1004, 2000) ne changent pas : une variable reste à la même place pendant toute sa vie. Ce qui change, c'est le **contenu** de p (1000 puis 1004). Vérifié à l'exécution : {{11 12 11}}, {{11 12 12}}, {{11 22 22}}, {{4 22 22}}.`]}],
  concl:R`a = 4, b = 22, p = 1004 (pointe vers b), *p = 22.`
},
{ id:'p-2', g:3, icon:'swap', title:'Modifier une variable depuis une procédure : incrementer et echanger', tags:['TD2 · Ex. 7','Passage d\'adresse'],
  idee:R`{{incrementer1(a)}} reçoit une copie de 5. {{incrementer2(&a)}} reçoit une copie de **l'adresse** de a : en suivant cette adresse, elle atteint le vrai a.`,
  intro:[{code:R`void incrementer1(int x)  { x++; }
void incrementer2(int *x) { (*x)++; }
int main(void) {
    int a = 5;
    incrementer1(a);
    incrementer2(&a);
    return 0;
}`}],
  qs:[{n:'1–3',t:R`Valeur de a avant, après le 1er appel, après le 2e ; schéma des copies ; pourquoi seul le 2e modifie a ?`},{n:'4',t:R`Pseudo-code et code C de {{echanger}}, exemple d'appel.`},{n:'5',t:R`Pourquoi le C fait-il toujours un passage par valeur, même avec une adresse ?`}],
  cours:['valeur','pointeur'],
  methode:[K('Dessiner deux cadres', R`main : a ; fonction : x (copie).`), K('echanger', R`Trois affectations avec tmp, sur *a et *b.`), K('Parenthèses', R`{{(*x)++}} et pas {{*x++}}.`, R`{{*x++}} incrémente le pointeur, pas l'entier.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[
    R`1) a vaut 5 avant, **5** après incrementer1, **6** après incrementer2.`,
    R`2–3) incrementer1 : x est une copie de la valeur 5 ; x passe à 6 puis disparaît. incrementer2 : x est une copie de l'adresse de a ; {{(*x)++}} modifie l'objet à cette adresse, c'est-à-dire a.`,
    {code:R`/* Procedure echanger(pa, pb)
     tmp <- valeur(pa)
     valeur(pa) <- valeur(pb)
     valeur(pb) <- tmp            */
void echanger(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}
/* appel : int x = 3, y = 8;  echanger(&x, &y);  -> x = 8, y = 3 */`},
    R`5) Ce qui est transmis, c'est la **valeur du pointeur** (l'adresse), copiée dans le paramètre. Si la fonction fait {{x = NULL;}}, le pointeur de l'appelant n'est pas modifié. On simule un passage par référence en copiant une adresse.`]}],
  concl:R`a : 5, 5, 6. Pour modifier une variable de l'appelant, on passe son adresse.`
},
{ id:'p-3', g:3, icon:'bug', title:'Analyser et corriger 5 erreurs de pointeurs', tags:['TD2 · Ex. 8','Contrainte / UB / logique','Ton exercice8.c'],
  idee:R`Trois familles : **violation de contrainte** (le compilateur doit protester), **comportement indéfini** (compile, mais tout peut arriver), **erreur logique** (marche mais résultat faux). Ton fichier exercice8.c les traite bien.`,
  intro:[R`a) {{int a = 10; int *p = a;}} b) {{int *p; *p = 10;}} c) {{int a = 3; int *p = &a; p = NULL; *p = 7;}} d) {{void doubler(int x) { x = x * 2; } }} puis {{doubler(a);}} pour doubler a = 4. e) {{int *adresse_locale(void) { int a = 15; return &a; } }}`], qs:[],
  cours:['pointeur','valeur'],
  methode:[K('Types compatibles ?', R`int vers int * : contrainte violée.`), K('Le pointeur désigne-t-il un objet vivant ?', R`Non initialisé, NULL, local mort : UB.`), K('Le code fait-il ce qu\'on veut ?', R`Sinon : logique.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[
    {tbl:{h:['Extrait','Catégorie','Conséquence','Correction'], r:[['a) {{int *p = a;}}','Violation de contrainte','Diagnostic obligatoire (erreur avec GCC ≥ 14)','{{int *p = &a;}}'],['b) {{*p = 10}} sans init','Comportement indéfini','Plantage, corruption, ou « semble marcher »','{{int x; int *p = &x;}} ou malloc'],['c) {{*p = 7}} avec p NULL','Comportement indéfini','Souvent un segfault','Tester {{if (p != NULL)}} ; ne pas écraser p'],['d) doubler(a)','Erreur logique','a vaut toujours 4','{{void doubler(int *x)}} ou {{a = doubler(a)}}'],['e) {{return &a;}}','Comportement indéfini (si utilisé)','Pointeur pendant','static, malloc, ou retourner la valeur']]}},
    R`e) a est une variable **automatique** : sa durée de vie se termine au {{return}}, sa zone de pile est réutilisée par les appels suivants. Le pointeur retourné désigne une zone qui n'appartient plus à rien ; le lire peut donner 15 « par chance » puis n'importe quoi.`,
    {note:R`Ton exercice8.c compile sans avertissement avec {{-Wall -Wextra -pedantic}} et tourne correctement (a = 8 pour doubler, 15 pour les trois corrections de l'extrait 5). Seule remarque : dans l'extrait 3, tu gardes le {{if (p != NULL)}} **et** la réaffectation {{p = &a}} : à l'examen, présente bien les deux comme des corrections alternatives.`}]}],
  concl:R`Contrainte → le compilateur refuse ; UB → compile mais interdit ; logique → résultat faux.`
},
{ id:'p-4', g:3, icon:'cpu', title:'TP3 : observer les adresses en mémoire', tags:['TP2 · TP3','%p','sizeof'],
  idee:R`On affiche les vraies adresses : elles changent d'une exécution à l'autre, mais les relations (p contient l'adresse de a) restent.`,
  intro:[R`À partir de {{int a = 10, b = 20; int *p = &a;}} : afficher valeurs et adresses ; modifier a via *p ; faire pointer p vers b ; afficher {{sizeof(int)}} et {{sizeof(int *)}} ; exécuter plusieurs fois.`], qs:[],
  cours:['pointeur'],
  methode:[K('%p avec (void *)', R`Format obligatoire pour une adresse.`), K('%zu pour sizeof', R`Le type est size_t.`)],
  corrige:[{q:'Programme', s:[1,2], b:[{code:R`#include <stdio.h>
int main(void) {
    int a = 10, b = 20;
    int *p = &a;
    printf("a=%d b=%d *p=%d\n", a, b, *p);
    printf("&a=%p &b=%p &p=%p p=%p\n", (void *)&a, (void *)&b, (void *)&p, (void *)p);
    *p = 50;
    printf("a=%d\n", a);                          /* 50 */
    p = &b;
    *p = 70;
    printf("a=%d b=%d p=%p\n", a, b, (void *)p);  /* 50 70, p = &b */
    printf("sizeof(int)=%zu sizeof(int*)=%zu\n", sizeof(int), sizeof(int *));
    return 0;
}`}, {code:R`a=10 b=20 *p=10
&a=0x7fffb8ecf744 &b=0x7fffb8ecf748 &p=0x7fffb8ecf768 p=0x7fffb8ecf744
a=50
a=50 b=70 p=0x7fffb8ecf748
sizeof(int)=4 sizeof(int*)=8`, lang:'Sortie (une exécution)'},
    R`{{sizeof(int)}} : taille d'un entier (4 octets ici) ; {{sizeof(int *)}} : taille d'une adresse (8 sur une machine 64 bits). Elles ne sont pas égales en général et dépendent de la machine.`,
    R`Les adresses changent d'une exécution à l'autre (randomisation de l'espace d'adressage) : ne jamais les supposer fixes. **Contenu** du pointeur = l'adresse de a (p) ; **adresse** du pointeur = l'endroit où p est rangé (&p) : deux choses différentes.`]}],
  concl:R`{{%p}} + {{(void *)}} ; p ≠ &p ; tailles et adresses dépendent de la machine.`
},
{ id:'p-5', g:3, icon:'swap', title:'TP4 : doubler par valeur, par adresse, échanger', tags:['TP2 · TP4','NULL','Aliasing'],
  idee:R`Prédire avant d'exécuter : un appel par valeur dont on ignore le retour ne fait rien ; échanger une variable avec elle-même ne doit rien changer.`,
  intro:[R`{{int doubler_valeur(int x);}} {{void doubler_adresse(int *x);}} {{void echanger(int *a, int *b);}} Avec a = 6, b = 9, exécuter dans l'ordre : {{doubler_valeur(a);}} {{a = doubler_valeur(a);}} {{doubler_adresse(&b);}} {{echanger(&a, &b);}} {{echanger(&a, &a);}} puis protéger les procédures contre NULL.`], qs:[],
  cours:['valeur','pointeur'],
  methode:[K('Prédire', R`Tableau a, b après chaque ligne.`), K('Protéger', R`{{if (x == NULL) return;}} avant tout déréférencement.`)],
  corrige:[{q:'Résultats', s:[1,2], b:[
    {tbl:{h:['Opération','a','b'], r:[['Départ','6','9'],['{{doubler_valeur(a);}}','6','9'],['{{a = doubler_valeur(a);}}','12','9'],['{{doubler_adresse(&b);}}','12','18'],['{{echanger(&a, &b);}}','18','12'],['{{echanger(&a, &a);}}','18','12']]}},
    R`Les deux premiers appels calculent la même chose, mais le premier **jette** le résultat. {{echanger(&a, &a)}} : tmp = 18, *a = *a, *a = tmp : rien ne change, comme il se doit (avec la version à variable tmp ; une version « astucieuse » par XOR mettrait a à 0).`,
    {code:R`int doubler_valeur(int x) { return 2 * x; }

void doubler_adresse(int *x) {
    if (x != NULL) *x = 2 * *x;
}

void echanger(int *a, int *b) {
    if (a == NULL || b == NULL) return;
    int tmp = *a;
    *a = *b;
    *b = tmp;
}`}]}],
  concl:R`a = 18, b = 12 ; tester NULL avant de déréférencer.`
},
{ id:'p-6', g:3, icon:'calc', title:'TP5 : division euclidienne avec code de retour', tags:['TP2 · TP5','Paramètres de sortie','Préconditions'],
  idee:R`Deux résultats (q et r) → deux paramètres de sortie par adresse ; le **retour** sert à dire si ça a marché. On vérifie tout **avant** d'écrire quoi que ce soit.`,
  intro:[R`{{int division_euclidienne(int a, int b, int *q, int *r);}} avec a ≥ 0, b > 0, a = bq + r, 0 ≤ r < b. Retourne 1 si succès, 0 si erreur ; en cas d'erreur, ne pas modifier les sorties. Les pointeurs doivent être non nuls et distincts. Tester (17,5), (20,4), (3,7), (0,3), (15,0), (−4,3), un pointeur nul et deux pointeurs identiques, les sorties étant réinitialisées à −1.`], qs:[],
  cours:['pointeur'],
  methode:[K('Entrées / sorties / retour', R`a, b en entrée ; q, r en sortie ; int de statut.`), K('Vérifier d\'abord', R`a ≥ 0, b > 0, q et r non NULL, q ≠ r.`), K('Calculer ensuite', R`{{*q = a / b; *r = a % b;}}`)],
  corrige:[{q:'Code et tableau', s:[1,2,3], b:[{code:R`int division_euclidienne(int a, int b, int *q, int *r) {
    if (a < 0 || b <= 0 || q == NULL || r == NULL || q == r) return 0;
    *q = a / b;
    *r = a % b;
    return 1;
}

int main(void) {
    int q = -1, r = -1;
    if (division_euclidienne(17, 5, &q, &r)) {
        printf("q = %d, r = %d\n", q, r);
    } else {
        printf("Erreur\n");
    }
    return 0;
}`},
    {tbl:{h:['a','b','Retour','q final','r final'], r:[['17','5','1','3','2'],['20','4','1','5','0'],['3','7','1','0','3'],['0','3','1','0','0'],['15','0','0','−1','−1'],['−4','3','0','−1','−1']]}},
    R`Pointeur nul ou {{&q, &q}} : retour 0, sorties inchangées (−1).`]}],
  concl:R`Paramètres de sortie par adresse + code de retour ; valider avant d'écrire.`
},
{ id:'p-7', g:3, icon:'thermo', title:'TP6 : suivi de mesures de température, en modules', tags:['TP2 · TP6','État par adresses','main.c / mesures.c / .h'],
  idee:R`Sans tableau : on garde seulement 4 variables d'état (n, somme, min, max) dans main, et une procédure les met à jour **par leurs adresses**.`,
  intro:[R`Mesures valides dans [−40, 125] ; 999 termine. Prototypes : {{int mesure_valide(double mesure);}} {{void ajouter_mesure(double mesure, int *n, double *somme, double *minimum, double *maximum);}} {{double calculer_moyenne(double somme, int n);}} {{void afficher_bilan(int n, double somme, double minimum, double maximum);}} Tester : (20, 25, 15), (−10, −5, −20), (−40, 125, 150), (rien), (7), (150, −50). Puis découper en trois fichiers.`], qs:[],
  cours:['valeur','compilation'],
  methode:[K('Tester 999 avant la validation', R`999 est hors de [−40,125] !`, R`Sinon 999 serait « ignorée » au lieu de terminer.`), K('Première mesure', R`Initialise min et max (cas n == 0).`), K('Pas de moyenne si n = 0', R`calculer_moyenne exige n > 0.`), K('Modules', R`Prototypes dans le .h, définitions dans mesures.c.`)],
  corrige:[
    {q:'mesures.h', s:[4], b:[{code:R`#ifndef MESURES_H
#define MESURES_H

int mesure_valide(double mesure);
void ajouter_mesure(double mesure, int *n, double *somme,
                    double *minimum, double *maximum);
double calculer_moyenne(double somme, int n);
void afficher_bilan(int n, double somme, double minimum, double maximum);

#endif`}]},
    {q:'mesures.c', s:[2,3], b:[{code:R`#include <stdio.h>
#include "mesures.h"

int mesure_valide(double mesure) {
    const double MIN = -40.0;
    const double MAX = 125.0;
    return mesure >= MIN && mesure <= MAX;
}

void ajouter_mesure(double mesure, int *n, double *somme,
                    double *minimum, double *maximum) {
    if (*n == 0) {                 /* premiere mesure : initialise min et max */
        *minimum = mesure;
        *maximum = mesure;
    } else {
        if (mesure < *minimum) *minimum = mesure;
        if (mesure > *maximum) *maximum = mesure;
    }
    *somme += mesure;
    (*n)++;
}

double calculer_moyenne(double somme, int n) {   /* precondition : n > 0 */
    return somme / n;
}

void afficher_bilan(int n, double somme, double minimum, double maximum) {
    printf("Mesures valides : %d\n", n);
    if (n > 0) {
        printf("Moyenne : %.2f  Min : %.2f  Max : %.2f\n",
               calculer_moyenne(somme, n), minimum, maximum);
    } else {
        printf("Aucune mesure valide.\n");
    }
}`}]},
    {q:'main.c et compilation', s:[1,4], b:[{code:R`#include <stdio.h>
#include "mesures.h"

int main(void) {
    int n = 0;
    double somme = 0.0, minimum = 0.0, maximum = 0.0;
    double m;
    for (;;) {
        printf("Mesure (999 pour finir) : ");
        if (scanf("%lf", &m) != 1) {
            printf("Lecture impossible.\n");
            return 1;
        }
        if (m == 999) break;              /* tester 999 AVANT la validation */
        if (!mesure_valide(m)) {
            printf("Mesure %.2f ignoree (hors [-40, 125]).\n", m);
            continue;
        }
        ajouter_mesure(m, &n, &somme, &minimum, &maximum);
    }
    afficher_bilan(n, somme, minimum, maximum);
    return 0;
}`}, {code:R`gcc -c main.c
gcc -c mesures.c
gcc main.o mesures.o -o mesures
./mesures`, lang:'Terminal'}]},
    {q:'Tests et questions', s:[2,3], b:[{tbl:{h:['Saisie','Nombre','Moyenne','Min.','Max.'], r:[['20, 25, 15, 999','3','20,00','15','25'],['−10, −5, −20, 999','3','−11,67','−20','−5'],['−40, 125, 150, 999','2','42,50','−40','125'],['999','0','—','—','—'],['7, 999','1','7,00','7','7'],['150, −50, 999','0','—','—','—']]}},
      R`7) ajouter_mesure doit **modifier** les quatre variables de main : elle reçoit leurs adresses. calculer_moyenne et afficher_bilan ne font que **lire** : des copies suffisent (et protègent les données).`]}],
  concl:R`État dans main, mis à jour par adresses ; 999 testé avant la validation ; modules .h/.c.`
},
/* ================= Tableaux ================= */
{ id:'t-ce1', g:4, ce:true, icon:'bars', title:'Analyser des notes en un seul parcours', tags:['CM2','Somme, compteur, indice du max'],
  idee:R`Une seule boucle peut tenir plusieurs « accumulateurs » en parallèle : la somme, le compteur, l'indice du maximum.`,
  intro:[R`Tableau {{ {8, 14, 11, 6, 16, 10} }}. Calculer la moyenne, le nombre de notes ≥ 10 et la première position de la note maximale, en un seul parcours.`], qs:[],
  cours:['tableau'],
  methode:[K('Initialiser', R`s = 0, nb = 0, imax = 0.`), K('Une boucle', R`Mettre à jour les trois à chaque i.`), K('Division réelle', R`{{(double)s / N}}.`)],
  corrige:[{q:'Solution', s:[1,2,3], b:[{code:R`int t[] = {8, 14, 11, 6, 16, 10};
enum { N = 6 };
int s = 0, nb = 0, imax = 0;
for (int i = 0; i < N; i++) {
    s += t[i];
    if (t[i] >= 10) nb++;
    if (t[i] > t[imax]) imax = i;    /* > strict : garde le premier maximum */
}
double m = (double)s / N;`}, R`Moyenne $\frac{65}6\approx10{,}83$ ; nb = 4 ; imax = 4 (la note 16).`]}],
  concl:R`Un parcours, trois résultats ; {{>}} strict garde le premier maximum.`
},
{ id:'t-1', g:4, icon:'table', title:'Fonctions sur tableaux : recherche, inversion, extrema', tags:['CM2','Paramètre tableau','sizeof'],
  idee:R`Une fonction reçoit l'adresse du premier élément **et** la taille. Pour lire seulement : {{const}}. Pour plusieurs résultats : des pointeurs de sortie.`,
  intro:[R`Écrire : 1) {{int chercher(const int t[], int n, int x);}} (premier indice ou −1) ; 2) une fonction qui inverse un tableau sur place ; 3) {{void extrema(const int t[], int n, int *min, int *max);}}. Tester sur {{ {12, 8, 15, 9, 11} }} (chercher 9) et sur les mesures {{ {18, 22, 19, 25, 21} }}. 4) Que vaut {{sizeof t / sizeof t[0]}} dans main, puis dans une fonction qui reçoit t ?`], qs:[],
  cours:['tableau'],
  methode:[K('Recherche', R`Retour anticipé dès qu'on trouve ; −1 à la fin.`), K('Inversion', R`Échanger t[i] et t[n−1−i] pour i < n/2.`), K('Extrema', R`Initialiser avec t[0] (n > 0).`, R`Initialiser le max à 0 est faux pour des valeurs négatives.`)],
  corrige:[{q:'Code', s:[1,2,3], b:[{code:R`int chercher(const int t[], int n, int x) {
    for (int i = 0; i < n; i++)
        if (t[i] == x) return i;
    return -1;
}

void inverser(int t[], int n) {
    for (int i = 0; i < n / 2; i++) {
        int j = n - 1 - i;
        int tmp = t[i];
        t[i] = t[j];
        t[j] = tmp;
    }
}

void extrema(const int t[], int n, int *min, int *max) {   /* n > 0 */
    *min = *max = t[0];
    for (int i = 1; i < n; i++) {
        if (t[i] < *min) *min = t[i];
        if (t[i] > *max) *max = t[i];
    }
}`}, R`{{chercher(t, 5, 9)}} renvoie 3 (4 comparaisons). Inversion de {{12 8 15 9 11}} : {{11 9 15 8 12}} en 2 échanges (le milieu ne bouge pas). Extrema de {{18 22 19 25 21}} : min 18, max 25 ; moyenne 21,0.`,
    R`4) Dans main, {{sizeof t / sizeof t[0]}} = 5. Dans la fonction, t est un **pointeur** : {{sizeof t}} vaut 8, le résultat (2) est faux. D'où le paramètre n.`]}],
  concl:R`Toujours passer la taille ; const pour la lecture seule ; extrema initialisés à t[0].`
}
];

var CH1 = {id:'bases', label:'Bases, fonctions, pointeurs', short:'Bases/pointeurs', home:'accueil-bases', EX:EX1, GROUPS:G1,
  kicker:'Partie I',
  title:'Programmation C : bases, fonctions, pointeurs et tableaux',
  sub:'Le TP1, le TD/TP « fonctions, portée et pointeurs » en entier, les exercices du CM2 et une revue de tes propres programmes. Tout le code des corrigés a été compilé avec -Wall -Wextra et testé.'};
