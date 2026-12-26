/* =========================================================
   PROGRAMMATION C — Partie II : structures de données et algorithmique
   ========================================================= */
Object.assign(C, {
  s_struct:{k:'Structures (complément)', t:R`struct et typedef`, b:[
    R`Une structure regroupe des champs de types différents : {{typedef struct { double x, y; } Point;}}. Accès : {{p.x}} sur une variable, {{q->x}} (équivaut à {{(*q).x}}) via un pointeur.`,
    R`Une structure se copie avec {{=}} et se passe **par valeur** (copie de tous les champs) ; pour la modifier dans une fonction, passer son adresse. Structure autoréférente : {{typedef struct Noeud { int valeur; struct Noeud *suivant; } Noeud;}}.`]},
  s_malloc:{k:'Allocation dynamique (complément)', t:R`malloc, realloc, free`, b:[
    R`{{malloc(n * sizeof *t)}} réserve un bloc non initialisé sur le tas et renvoie NULL en cas d'échec ; {{calloc}} le met à zéro ; {{realloc}} change la taille (peut déplacer le bloc) ; {{free}} le libère. Inclure {{stdlib.h}}.`,
    R`Règles : tester le retour ; chaque bloc est libéré **exactement une fois** ; ne plus utiliser un bloc libéré (mettre le pointeur à NULL) ; ne jamais perdre la dernière adresse d'un bloc (fuite). Avec realloc, utiliser un pointeur temporaire.`]},
  s_chaine:{k:'Chaînes (complément)', t:R`Chaînes de caractères`, b:[
    R`Une chaîne est un tableau de {{char}} terminé par le caractère nul {{'\0'}}. {{char m[] = "radar";}} occupe 6 octets. {{strlen}} compte les caractères avant {{'\0'}} ; {{strcpy}}, {{strcmp}} (0 si égales), {{strcat}} sont dans {{string.h}}.`,
    R`On ne compare pas deux chaînes avec {{==}} (ce sont des adresses) ; on ne copie pas avec {{=}}. Le tableau destination doit être assez grand, {{'\0'}} compris.`]},
  l_simple:{k:'Liste simplement chaînée', t:R`CM4 : liste simple`, b:[
    R`Un tableau stocke des éléments contigus (accès indexé direct). Une liste chaînée stocke des nœuds reliés par des adresses, alloués indépendamment. La liste est représentée par le pointeur sur son premier nœud ; liste vide : {{head == NULL}} ; le dernier lien vaut NULL.`,
    R`Pour modifier la tête de l'appelant, la fonction reçoit l'**adresse de head** (type {{Noeud **}}). Insertion en tête : d'abord {{n->suivant = *head}}, ensuite {{*head = n}}. Suppression : sauvegarder le nœud et lire son suivant **avant** {{free}}.`,
    R`Un pointeur vers un lien ({{Noeud **lien}}) désigne soit head, soit le champ suivant d'un nœud : le même code traite la tête, le milieu et la fin (insertion à un indice, suppression par valeur).`]},
  l_autres:{k:'Double, circulaire', t:R`CM4 : liste double et circulaire`, b:[
    R`Liste double : chaque nœud a {{prec}} et {{suiv}} ; on garde tête et queue. Invariants : {{tete->prec == NULL}}, {{queue->suiv == NULL}}, {{p->suiv->prec == p}}. Insertions et suppressions aux deux bouts en O(1).`,
    R`Liste circulaire simple : le dernier nœud pointe vers le premier ; on garde seulement {{queue}} (tête = {{queue->suivant}}). Liste vide : queue NULL ; un élément : {{queue->suivant == queue}}. Parcours avec do-while jusqu'au retour à la tête, jamais jusqu'à NULL.`]},
  l_pile:{k:'Pile et file', t:R`CM4 : types abstraits`, b:[
    R`**Pile** (LIFO) : push et pop au sommet ; implémentée par insertion et suppression en tête d'une liste ; O(1).`,
    R`**File** (FIFO) : enqueue en queue, dequeue en tête ; on garde tête et queue. Si on retire le dernier élément, remettre aussi la queue à NULL. O(1).`]},
  k_def:{k:'Notations asymptotiques', t:R`CM4 : complexité`, b:[
    R`$f(n)\in O(g(n))\iff\exists c>0,n_0:\forall n\ge n_0,\ 0\le f(n)\le c\,g(n)$ (borne supérieure). $\Omega$ : borne inférieure. $\Theta(g)=O(g)\cap\Omega(g)$ : croissance exacte.`,
    R`On compte les opérations élémentaires en fonction de la taille n. Boucles successives : on additionne ; imbriquées : on multiplie ; une variable divisée par 2 à chaque tour : $\Theta(\log n)$. Espace auxiliaire : mémoire en plus des données d'entrée.`]},
  k_rec:{k:'Récursivité', t:R`CM4 : fonctions récursives`, b:[
    R`Une fonction récursive s'appelle elle-même. **Cas de base** : problème assez simple résolu sans appel récursif. **Cas récursif** : réduire la taille. La taille doit progresser vers le cas de base, sinon pas de terminaison.`,
    R`Chaque appel a ses propres variables ; la profondeur des appels coûte de la mémoire (pile) : factorielle récursive $\Theta(n)$ en temps et en espace, itérative $\Theta(1)$ en espace. Fibonacci naïf : temps exponentiel (sous-problèmes répétés).`]},
  k_dicho:{k:'Recherche dichotomique', t:R`CM4 : dichotomie`, b:[
    R`Précondition : tableau **trié** croissant. On maintient un intervalle de candidats $[g,d[$ ; $m=g+\frac{d-g}2$ ; si $t[m]<x$ alors $g=m+1$, sinon $d=m$ ; intervalle vide : absent. Pire cas $\Theta(\log n)$. Sur liste chaînée, aucun gain (accès au milieu en O(n)).`]},
  k_tri:{k:'Tris', t:R`CM4 : tris élémentaires et tri fusion`, b:[
    R`**Bulles** : échanger les voisins mal ordonnés ; après une passe le plus grand est à droite ; arrêt si aucune permutation. Meilleur $\Theta(n)$, pire $\Theta(n^2)$, stable.`,
    R`**Sélection** : chercher le minimum de la partie non triée et l'échanger avec son premier élément. Toujours $\Theta(n^2)$ comparaisons, au plus $n-1$ échanges, **non stable**.`,
    R`**Insertion** : mémoriser t[i], décaler à droite les éléments strictement plus grands, insérer. Meilleur $\Theta(n)$, pire $\Theta(n^2)$, nombre de décalages = nombre d'inversions, stable.`,
    R`**Fusion** : diviser en deux, trier récursivement, fusionner. $T(n)=2T(n/2)+\Theta(n)$ donc $\Theta(n\log n)$ dans tous les cas, tampon $\Theta(n)$, stable.`]}
});

Object.assign(CL, {
  struct:{nom:R`Structures`, f:['s_struct'],
    intu:R`Une structure, c'est une **fiche** avec plusieurs cases nommées (nom, moyenne…). Le point lit une case de la fiche, la flèche lit une case de la fiche **dont on a l'adresse**.`,
    clair:R`{{Point A = {1, 2};}} ; {{A.x}} ; {{Point *q = &A; q->x = 5;}}. Tableau de structures : {{t[i].moyenne}}. Fonction qui modifie : {{void translater(Point *p, double dx, double dy) { p->x += dx; p->y += dy; } }}`,
    piege:R`{{*q.x}} se lit {{*(q.x)}} : il faut {{(*q).x}} ou {{q->x}}. Et passer une grosse structure par valeur la copie entièrement.`},
  dynamique:{nom:R`malloc et free`, f:['s_malloc'],
    intu:R`Le tas est un entrepôt : malloc te loue un emplacement et te donne son adresse, free le rend. Si tu perds l'adresse sans rendre l'emplacement, il est perdu jusqu'à la fin du programme : c'est une **fuite**.`,
    clair:R`{{int *t = malloc(n * sizeof *t); if (t == NULL) return …;}} … {{free(t); t = NULL;}} Agrandir : {{int *nt = realloc(t, nc * sizeof *nt); if (!nt) { … } t = nt;}}`,
    piege:R`Lire après free, libérer deux fois, oublier free, ou {{t = realloc(t, …)}} (en cas d'échec, l'ancien bloc est perdu). {{-fsanitize=address}} détecte la plupart de ces erreurs à l'exécution.`},
  chaines:{nom:R`Chaînes de caractères`, f:['s_chaine'],
    intu:R`Une chaîne n'a pas de longueur enregistrée : on sait qu'elle finit parce qu'on tombe sur le caractère {{'\0'}}. Toutes les fonctions de chaînes avancent jusqu'à ce marqueur.`,
    clair:R`Longueur à la main : {{while (s[n] != '\0') n++;}}. {{sizeof m}} (tableau) compte le {{'\0'}}, {{strlen}} non. Comparer : {{strcmp(a, b) == 0}}.`,
    piege:R`Oublier la place du {{'\0'}} dans la destination, ou comparer avec {{==}}.`},
  liste:{nom:R`Liste simplement chaînée`, f:['l_simple'],
    intu:R`Une chasse au trésor : chaque nœud contient une valeur et l'adresse du suivant ; head est l'adresse du premier ; NULL veut dire « fin ». Insérer ou supprimer = **refaire des flèches**, jamais déplacer des valeurs.`,
    clair:R`Toujours traiter trois cas : liste vide, un seul élément, plusieurs. Pour toucher head, la fonction reçoit {{Noeud **head}} et écrit {{*head}}. Ordre des opérations : relier le nouveau nœud **avant** de changer l'ancien lien ; lire {{suivant}} **avant** free.`,
    ex:R`Insertion en tête de 5 dans 10 → 20 : {{n->suivant = *head;}} (5 → 10) puis {{*head = n;}} (head → 5).`,
    piege:R`Inverser ces deux affectations crée un nœud qui pointe sur lui-même et perd la liste. Passer {{Noeud *head}} (copie) au lieu de son adresse ne modifie pas la tête de l'appelant.`},
  variantes:{nom:R`Listes double et circulaire`, f:['l_autres'],
    intu:R`La liste double ajoute une flèche **retour** : on peut reculer, et supprimer la queue sans chercher l'avant-dernier. La circulaire boucle la fin sur le début : avec la seule queue, on a aussi la tête.`,
    clair:R`Double : à chaque modification, mettre à jour **les deux** liens des voisins et, si la liste devient vide ou était vide, tête et queue. Circulaire : parcours do-while jusqu'au retour à la tête.`,
    piege:R`Sur une liste circulaire, une boucle {{while (p != NULL)}} ne s'arrête jamais.`},
  pilefile:{nom:R`Pile et file`, f:['l_pile'],
    intu:R`Pile = pile d'assiettes : on pose et on reprend **sur le dessus** (dernier arrivé, premier sorti). File = file d'attente : on entre **derrière**, on sort **devant** (premier arrivé, premier sorti).`,
    clair:R`Pile : {{push = inserer_tete}}, {{pop = supprimer_tete}}. File : {{enqueue}} en queue grâce au pointeur queue, {{dequeue}} en tête ; si la file devient vide, queue = NULL. Toutes en O(1).`,
    piege:R`Oublier de remettre la queue de la file à NULL après avoir retiré le dernier élément : la queue pointe alors vers un nœud libéré.`},
  complexite:{nom:R`Complexité`, f:['k_def'],
    intu:R`On ne mesure pas des secondes, on regarde **comment le travail grandit** quand n grandit. Doubler n double le travail : linéaire. Le quadruple : quadratique. Ajoute juste un pas : logarithmique.`,
    clair:R`Boucle for de 0 à n : $\Theta(n)$. Deux boucles imbriquées de n : $\Theta(n^2)$. Boucle triangulaire ($j<i$) : $\frac{n(n-1)}2$, encore $\Theta(n^2)$. {{j *= 2}} ou {{n /= 2}} : $\Theta(\log n)$. n fois une boucle log : $\Theta(n\log n)$.`,
    piege:R`Compter les boucles ne suffit pas : il faut regarder **comment** la variable progresse. Et deux boucles **successives** de n restent $\Theta(n)$.`},
  recursivite:{nom:R`Récursivité`, f:['k_rec'],
    intu:R`On résout le problème en supposant résolu un problème **plus petit** du même type, et on donne la réponse directe pour le plus petit cas. Chaque appel attend la réponse du suivant : la pile s'empile puis se dépile.`,
    clair:R`Squelette : {{if (cas de base) return valeur; return combinaison(appel sur plus petit);}} Coût : écrire la récurrence ($T(n)=T(n-1)+c\Rightarrow\Theta(n)$ ; $T(n)=2T(n/2)+n\Rightarrow\Theta(n\log n)$).`,
    piege:R`Pas de cas de base, ou un appel qui ne réduit pas ({{boucle(n)}} au lieu de {{boucle(n - 1)}}) : récursion infinie et débordement de pile.`},
  dicho:{nom:R`Recherche dichotomique`, f:['k_dicho'],
    intu:R`Le jeu « plus grand / plus petit » : à chaque question on élimine la moitié des candidats. Sur 1000 éléments, une dizaine de questions suffisent.`,
    clair:R`Intervalle semi-ouvert $[g,d[$ avec $g=0$, $d=n$ ; tant que $g<d$ ; $m=g+(d-g)/2$ ; trouvé → retour ; $t[m]<x$ → $g=m+1$ ; sinon $d=m$.`,
    piege:R`Le tableau doit être trié. {{(g + d) / 2}} peut déborder sur de très grands indices, d'où {{g + (d - g) / 2}}.`},
  tris:{nom:R`Tris`, f:['k_tri'],
    intu:R`Bulles : les gros éléments remontent comme des bulles. Sélection : on va chercher le plus petit et on le met devant. Insertion : comme ranger des cartes dans sa main. Fusion : couper en deux, trier chaque moitié, puis fusionner deux paquets triés.`,
    clair:R`Pour tracer à l'examen : écrire l'état du tableau **après chaque passe** (bulles), **après chaque échange** (sélection), **après chaque insertion** (insertion). Stabilité : deux clés égales gardent leur ordre relatif.`,
    piege:R`Dans le tri par insertion, le test {{j > 0}} doit être **avant** {{t[j-1] > cle}} (court-circuit), sinon on lit t[−1].`}
});

var G2 = [
  {n:5, short:'Complément', title:'Structures, allocation, chaînes', hero:'#0e7490'},
  {n:6, short:'CM4', title:'Listes, piles et files', hero:'#be123c'},
  {n:7, short:'CM4', title:'Complexité, récursivité, dichotomie', hero:'#15803d'},
  {n:8, short:'CM4', title:'Tris', hero:'#b45309'}
];

var EX2 = [
/* ================= Complément CM3 ================= */
{ id:'s-1', g:5, icon:'users', title:'Structures : points et étudiants', tags:['Complément (CM3 non fourni)','struct, ->','Tableau de structures'],
  idee:R`Ton CM4 utilise {{typedef struct}} et {{->}} partout sans les réexpliquer : ils viennent du CM3, absent de ton dossier. Voici l'essentiel à savoir manipuler.`,
  intro:[R`1) Définir {{Point}} (x, y réels), une fonction {{double distance(Point a, Point b);}} et une procédure {{void translater(Point *p, double dx, double dy);}}. Tester avec A(1, 2), B(4, 6) puis translater A de (1, −1). 2) Définir {{Etudiant}} (nom sur 32 caractères, moyenne) et une fonction qui renvoie l'indice du meilleur dans un tableau de n étudiants.`], qs:[],
  cours:['struct'],
  methode:[K('typedef struct', R`Nommer le type pour écrire {{Point}} au lieu de {{struct Point}}.`), K('Lecture : par valeur', R`distance reçoit des copies.`), K('Modification : par adresse', R`translater utilise {{p->x}}.`)],
  corrige:[{q:'Code', s:[1,2,3], b:[{code:R`#include <stdio.h>
#include <math.h>

typedef struct { double x, y; } Point;
typedef struct { char nom[32]; double moyenne; } Etudiant;

double distance(Point a, Point b) {
    return sqrt((b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y));
}

void translater(Point *p, double dx, double dy) {
    p->x += dx;          /* equivaut a (*p).x += dx */
    p->y += dy;
}

int meilleur(const Etudiant *t, int n) {      /* n > 0 */
    int im = 0;
    for (int i = 1; i < n; i++)
        if (t[i].moyenne > t[im].moyenne) im = i;
    return im;
}

int main(void) {
    Point A = {1, 2}, B = {4, 6};
    printf("d = %.2f\n", distance(A, B));        /* 5.00 */
    translater(&A, 1, -1);
    printf("A = (%.1f, %.1f)\n", A.x, A.y);      /* (2.0, 1.0) */
    Etudiant cl[3] = {{"Ines", 13.5}, {"Ayoub", 15.25}, {"Lea", 14}};
    int im = meilleur(cl, 3);
    printf("%s %.2f\n", cl[im].nom, cl[im].moyenne);   /* Ayoub 15.25 */
    return 0;
}`}, R`Compiler avec {{-lm}}. {{sizeof(Point)}} vaut 16 (deux double).`]}],
  concl:R`{{.}} sur une structure, {{->}} sur un pointeur de structure ; adresse pour modifier.`
},
{ id:'s-2', g:5, icon:'db', title:'Allocation dynamique : tableau qui grandit', tags:['Complément (CM3 non fourni)','malloc, realloc, free','Fuites'],
  idee:R`Quand la taille n'est connue qu'à l'exécution, on alloue sur le tas. Pour un tableau qui grandit, on double la capacité avec realloc : coût amorti O(1) par ajout.`,
  intro:[R`1) Écrire {{int *creer_tableau(size_t n, int v);}} qui alloue n entiers initialisés à v (NULL en cas d'échec). 2) Écrire {{int ajouter(int **t, size_t *n, size_t *cap, int v);}} qui ajoute v en fin, en doublant la capacité si besoin. Ajouter les carrés de 1 à 10 en partant d'un tableau vide. 3) Repérer les erreurs : {{int *p = malloc(sizeof(int)); free(p); *p = 3;}} ; {{free(p); free(p);}} ; {{t = realloc(t, 100 * sizeof *t);}}`], qs:[],
  cours:['dynamique'],
  methode:[K('Allouer et tester', R`{{if (t == NULL)}}.`), K('Agrandir prudemment', R`realloc dans un pointeur temporaire.`), K('Libérer une fois', R`free puis NULL.`)],
  corrige:[{q:'Code', s:[1,2,3], b:[{code:R`#include <stdio.h>
#include <stdlib.h>

int *creer_tableau(size_t n, int v) {
    int *t = malloc(n * sizeof *t);
    if (t == NULL) return NULL;
    for (size_t i = 0; i < n; i++) t[i] = v;
    return t;
}

int ajouter(int **t, size_t *n, size_t *cap, int v) {
    if (*n == *cap) {
        size_t nc = *cap ? 2 * *cap : 1;
        int *nt = realloc(*t, nc * sizeof *nt);  /* pointeur temporaire */
        if (nt == NULL) return 0;                /* *t reste valide */
        *t = nt;
        *cap = nc;
    }
    (*t)[(*n)++] = v;
    return 1;
}

int main(void) {
    int *v = NULL;
    size_t n = 0, cap = 0;
    for (int i = 1; i <= 10; i++) {
        if (!ajouter(&v, &n, &cap, i * i)) { free(v); return 1; }
    }
    printf("n=%zu cap=%zu dernier=%d\n", n, cap, v[n - 1]);  /* 10 16 100 */
    free(v);
    v = NULL;
    return 0;
}`},
    R`Capacités successives : 1, 2, 4, 8, 16. Le programme passe {{-fsanitize=address}} sans erreur.`,
    {tbl:{h:['Erreur','Nom','Correction'], r:[['{{free(p); *p = 3;}}','Utilisation après libération (UB)','Écrire avant free ; mettre p à NULL après'],['{{free(p); free(p);}}','Double libération (UB)','{{free(p); p = NULL;}} ({{free(NULL)}} ne fait rien)'],['{{t = realloc(t, …)}}','Fuite si realloc échoue (t devient NULL)','Passer par un pointeur temporaire']]}}]}],
  concl:R`malloc testé, realloc via temporaire, un free par bloc, puis NULL.`
},
{ id:'s-3', g:5, icon:'text', title:'Chaînes : longueur, copie, palindrome', tags:['Complément','\\0','strlen, strcmp'],
  idee:R`Toutes les fonctions sur les chaînes avancent caractère par caractère jusqu'au {{'\0'}}. Les réécrire à la main est un exercice classique de partiel.`,
  intro:[R`Écrire {{size_t longueur(const char *s);}}, {{void copier(char *dst, const char *src);}} et {{int palindrome(const char *s);}}. Pour {{char m[] = "radar";}}, que valent {{longueur(m)}}, {{strlen(m)}}, {{sizeof m}} ? Et pour {{char *p = "texte";}}, {{sizeof p}} ?`], qs:[],
  cours:['chaines','tableau'],
  methode:[K('Longueur', R`Compter jusqu'au {{'\0'}}.`), K('Copie', R`Copier aussi le {{'\0'}}.`), K('Palindrome', R`Comparer s[i] et s[n−1−i] pour i < n/2.`)],
  corrige:[{q:'Code', s:[1,2,3], b:[{code:R`#include <stddef.h>

size_t longueur(const char *s) {
    size_t n = 0;
    while (s[n] != '\0') n++;
    return n;
}

void copier(char *dst, const char *src) {   /* dst assez grand */
    size_t i = 0;
    while ((dst[i] = src[i]) != '\0') i++;
}

int palindrome(const char *s) {
    size_t n = longueur(s);
    for (size_t i = 0; i < n / 2; i++)
        if (s[i] != s[n - 1 - i]) return 0;
    return 1;
}`}, R`{{longueur(m)}} = {{strlen(m)}} = 5 ; {{sizeof m}} = 6 (le {{'\0'}} compte) ; {{palindrome("radar")}} = 1, {{palindrome("data")}} = 0. Pour {{char *p}}, {{sizeof p}} = 8 : la taille du pointeur, pas du texte.`]}],
  concl:R`Une chaîne finit par {{'\0'}} ; sizeof d'un tableau le compte, strlen non.`
},
/* ================= Listes ================= */
{ id:'l-1', g:6, icon:'link', title:'Suivre les adresses : suppression en queue', tags:['CM4 · exercice','Avant-dernier','free'],
  idee:R`Pour supprimer le dernier nœud d'une liste simple, il faut s'arrêter sur l'**avant-dernier** : c'est son champ suivant qu'on remet à NULL.`,
  intro:[{tbl:{h:['Adresse','valeur','suivant'], r:[['5000','10','7000'],['7000','20','9000'],['9000','30','NULL']]}}, R`head vaut 5000. Suivre p dans {{while (p->suivant->suivant) p = p->suivant;}}. Quel champ suivant modifier (dans quel nœud) ? Quelle adresse donner à free ? Quelle valeur renvoyer ?`], qs:[],
  cours:['liste'],
  methode:[K('Cas', R`Liste non vide, plus d'un élément : on parcourt.`), K('Boucle', R`Tant que le suivant du suivant existe.`), K('Détacher puis libérer', R`Lire la valeur avant free.`)],
  corrige:[{q:'Trace', s:[1,2,3], b:[{tbl:{h:['p','p->suivant','p->suivant->suivant','Boucle ?'], r:[['5000','7000','9000','oui → p = 7000'],['7000','9000','NULL','non, arrêt']]}},
    R`On modifie le champ **suivant du nœud 7000** (il passe de 9000 à NULL). On transmet **9000** à free. On renvoie la valeur **30** (via out). Liste finale : 10 → 20 → NULL.`,
    {code:R`int supprimer_queue(Noeud **head, int *out) {
    if (!*head) return 0;                       /* liste vide */
    if (!(*head)->suivant)                      /* un seul element */
        return supprimer_tete(head, out);
    Noeud *p = *head;
    while (p->suivant->suivant)
        p = p->suivant;
    Noeud *dernier = p->suivant;
    if (out) *out = dernier->valeur;
    p->suivant = NULL;
    free(dernier);
    return 1;
}`}]}],
  concl:R`Nœud 7000 modifié, free(9000), valeur 30 ; coût O(n).`
},
{ id:'l-2', g:6, icon:'link', title:'Opérations sur la liste 7, 12, 4', tags:['CM4 · exercice corrigé','Insertion, suppression, inversion'],
  idee:R`On enchaîne toutes les opérations de base sur un même exemple en dessinant l'état après chacune.`,
  intro:[R`Liste initiale 7, 12, 4. Insérer 9 en tête, puis 6 en queue. Supprimer en tête puis en queue. Rechercher 12. Inverser la liste. Indiquer les nœuds libérés.`], qs:[],
  cours:['liste'],
  methode:[K('Dessiner', R`head → … → NULL après chaque opération.`), K('Inversion', R`Trois pointeurs : prev, p, suivant.`, R`Sauvegarder {{p->suivant}} avant de le modifier.`)],
  corrige:[{q:'États', s:[1,2], b:[{tbl:{h:['Opération','Liste','Remarque'], r:[['Initiale','7 → 12 → 4',''],['inserer_tete(9)','9 → 7 → 12 → 4','O(1)'],['inserer_queue(6)','9 → 7 → 12 → 4 → 6','O(n)'],['supprimer_tete','7 → 12 → 4 → 6','renvoie 9, nœud 9 libéré'],['supprimer_queue','7 → 12 → 4','renvoie 6, nœud 6 libéré'],['rechercher(12)','inchangée','2e nœud'],['inverser','4 → 12 → 7','liens inversés, pas les valeurs']]}},
    {code:R`void inverser(Noeud **head) {
    Noeud *prev = NULL, *p = *head;
    while (p) {
        Noeud *suivant = p->suivant;   /* sauvegarder AVANT */
        p->suivant = prev;
        prev = p;
        p = suivant;
    }
    *head = prev;
}`}, R`Résultats vérifiés à l'exécution (avec {{-fsanitize=address}} : aucune fuite ni accès invalide).`]}],
  concl:R`9 7 12 4 6 → 7 12 4 → inversée 4 12 7.`
},
{ id:'l-3', g:6, icon:'pointer', title:'Pourquoi Noeud ** ? Insertion à un indice et suppression par valeur', tags:['CM4','Pointeur vers un lien'],
  idee:R`Le lien à modifier est soit la variable head, soit le champ suivant d'un nœud. Un pointeur vers un lien ({{Noeud **lien}}) peut désigner les deux : plus besoin de traiter la tête à part.`,
  intro:[R`1) Expliquer pourquoi {{void mauvais(Noeud *head, Noeud *n) { n->suivant = head; head = n; } }} ne modifie pas la liste de l'appelant. 2) Dérouler {{inserer_indice(&head, 1, 99)}} sur 4 → 12 → 7, puis {{inserer_indice(&head, 4, 5)}} et {{inserer_indice(&head, 9, 1)}}. 3) Écrire {{supprimer_valeur}} avec un pointeur vers un lien, et l'appliquer pour supprimer 4.`], qs:[],
  cours:['liste','valeur'],
  methode:[K('Copie de head', R`Un paramètre Noeud * est une copie.`), K('Avancer le lien', R`{{lien = &(*lien)->suivant;}}`), K('Réécrire le lien', R`{{*lien = n}} ou {{*lien = ancien->suivant}}.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[R`1) head est une **copie** du pointeur de l'appelant : {{head = n}} ne change que la copie. La tête réelle ne bouge pas et, si personne d'autre ne garde n, le nouveau nœud est perdu (fuite).`,
    R`2) Indice 1 : lien avance une fois (vers le champ suivant du nœud 4) ; on insère : 4 → **99** → 12 → 7. Indice 4 = longueur : insertion en fin, 4 → 99 → 12 → 7 → **5**, retour 1. Indice 9 > longueur : la boucle s'arrête sur NULL avec i ≠ 0, **retour 0**, liste inchangée.`,
    {code:R`int inserer_indice(Noeud **head, size_t i, int v) {
    Noeud **lien = head;
    while (i > 0 && *lien) {
        lien = &(*lien)->suivant;
        --i;
    }
    if (i != 0) return 0;
    Noeud *n = creer_noeud(v);
    if (!n) return 0;
    n->suivant = *lien;
    *lien = n;
    return 1;
}

int supprimer_valeur(Noeud **head, int v) {
    Noeud **lien = head;
    while (*lien && (*lien)->valeur != v)
        lien = &(*lien)->suivant;
    if (!*lien) return 0;           /* absent : liste inchangee */
    Noeud *ancien = *lien;
    *lien = ancien->suivant;
    free(ancien);
    return 1;
}`}, R`3) Supprimer 4 (en tête) : lien reste égal à head, et {{*lien = ancien->suivant}} change directement la tête : 99 → 12 → 7 → 5. Le **même** code traite la tête, le milieu et la fin.`]}],
  concl:R`Pour modifier un pointeur de l'appelant, on passe son adresse : {{Noeud **}}.`
},
{ id:'l-4', g:6, icon:'repeat', title:'Listes double et circulaire : cas limites', tags:['CM4','Invariants','do-while'],
  idee:R`Chaque opération doit garder les invariants. Les bugs sont presque toujours dans les cas « liste vide » et « un seul élément ».`,
  intro:[R`1) Dans {{dinserer_tete}} d'une liste double, que faut-il faire si la liste était vide ? Et dans {{dsupprimer_tete}} si elle devient vide ? 2) Liste circulaire gardée par sa queue : comment obtenir la tête ? Que vaut {{queue->suivant}} pour un seul élément ? 3) Pourquoi la suppression en queue reste-t-elle O(n) dans une circulaire simple ? 4) Qu'est-ce qui ne va pas dans un parcours {{while (p != NULL)}} sur une circulaire ?`], qs:[],
  cours:['variantes'],
  methode:[K('Double', R`Mettre à jour prec et suiv des voisins, tête et queue.`), K('Circulaire', R`Tête = queue->suivant ; do-while.`)],
  corrige:[{q:'Réponses', s:[1,2], b:[
    {code:R`int dinserer_tete(DListe *l, int v) {
    DNoeud *n = dcreer(v);
    if (!n) return 0;
    n->suiv = l->tete;
    if (l->tete) l->tete->prec = n;
    else l->queue = n;          /* liste vide : le nouveau est aussi la queue */
    l->tete = n;
    return 1;
}
int dsupprimer_tete(DListe *l, int *out) {
    DNoeud *n = l->tete;
    if (!n) return 0;
    if (out) *out = n->valeur;
    l->tete = n->suiv;
    if (l->tete) l->tete->prec = NULL;
    else l->queue = NULL;       /* liste devenue vide */
    free(n);
    return 1;
}`},
    R`2) Tête = {{l->queue ? l->queue->suivant : NULL}}. Un seul élément : {{queue->suivant == queue}} (il pointe sur lui-même).`,
    R`3) Pour supprimer la queue, il faut modifier le suivant de **son prédécesseur**, et on ne peut l'atteindre qu'en faisant le tour : O(n). Une liste **double** circulaire le donne directement.`,
    R`4) Sur un cycle valide, on ne rencontre jamais NULL : boucle infinie. Il faut s'arrêter quand on **revient à la tête** :`,
    {code:R`void cafficher(const CListe *l) {
    if (!l->queue) return;
    const Noeud *tete = l->queue->suivant;
    const Noeud *p = tete;
    do {
        printf("%d ", p->valeur);
        p = p->suivant;
    } while (p != tete);
    putchar('\n');
}`}]}],
  concl:R`Double : deux liens et deux bouts à maintenir. Circulaire : tête = queue->suivant, arrêt au retour à la tête.`
},
{ id:'l-5', g:6, icon:'stack', title:'Pile et file : insérer 3, 5, 8', tags:['CM4 · exercice','LIFO / FIFO'],
  idee:R`Même suite d'opérations, résultats différents : la pile rend le **dernier** arrivé, la file le **premier**.`,
  intro:[R`Insérer successivement 3, 5, 8. Retirer un élément, insérer 12, retirer deux éléments. Donner les valeurs retirées et l'état final pour une pile, puis pour une file. Écrire enqueue et dequeue.`], qs:[],
  cours:['pilefile'],
  methode:[K('Pile', R`Tout se passe au sommet.`), K('File', R`On ajoute derrière, on retire devant.`), K('File vide', R`Remettre la queue à NULL.`)],
  corrige:[{q:'Déroulement', s:[1,2,3], b:[{tbl:{h:['Étape','Pile (sommet à droite)','File (tête à gauche)'], r:[['push/enqueue 3, 5, 8','3 5 8','3 5 8'],['retirer','retire **8** → 3 5','retire **3** → 5 8'],['insérer 12','3 5 12','5 8 12'],['retirer deux','retire **12** puis **5** → 3','retire **5** puis **8** → 12']]}},
    R`Valeurs retirées : pile 8, 12, 5 ; file 3, 5, 8. État final : pile [3], file [12]. Nœuds libérés : ceux des valeurs retirées (vérifié à l'exécution).`,
    {code:R`typedef struct { Noeud *tete; Noeud *queue; } File;

int enqueue(File *f, int v) {
    Noeud *n = creer_noeud(v);
    if (!n) return 0;
    if (f->queue) f->queue->suivant = n;
    else f->tete = n;               /* file vide */
    f->queue = n;
    return 1;
}

int dequeue(File *f, int *out) {
    if (!supprimer_tete(&f->tete, out)) return 0;
    if (!f->tete) f->queue = NULL;  /* on a retire le dernier */
    return 1;
}`}]}],
  concl:R`Pile : 8, 12, 5, reste 3. File : 3, 5, 8, reste 12.`
},
/* ================= Complexité, récursivité, dichotomie ================= */
{ id:'k-1', g:7, icon:'clock', title:'Déterminer le coût de boucles', tags:['CM4','O, Θ','n log n'],
  idee:R`On multiplie le nombre de tours de chaque boucle imbriquée, en regardant comment chaque variable progresse (+1 ou ×2).`,
  intro:[{code:R`/* (a) */ for (int i = 0; i < n; ++i) compteur++;
/* (b) */ for (int i = 0; i < n; ++i) travail();
          for (int j = 0; j < n; ++j) travail();
/* (c) */ for (int i = 0; i < n; ++i) for (int j = 0; j < i; ++j) travail();
/* (d) */ while (n > 1) n = n / 2;
/* (e) */ for (int i = 0; i < n; ++i) for (int j = 1; j < n; j *= 2) travail();
/* (f) */ for (int i = 0; i < n; ++i) for (int j = 0; j < m; ++j) travail();`}, R`Donner le coût de chaque fragment. Pour (a), compter précisément les opérations ; pour (d), le nombre de tours pour n = 20 ; pour (e), le nombre d'appels pour n = 8. Montrer que $3n+2\in\Theta(n)$.`], qs:[],
  cours:['complexite'],
  methode:[K('Successives', R`On additionne.`), K('Imbriquées', R`On multiplie (ou on somme si la borne dépend de i).`), K('Variable ×2 ou /2', R`$\log_2 n$ tours.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[
    {tbl:{h:['Fragment','Coût','Détail'], r:[['(a)','$\\Theta(n)$','1 initialisation + (n+1) tests + n incréments + n corps : $T(n)=3n+2$'],['(b)','$\\Theta(n)$','$an+bn+c$ : successives, on additionne'],['(c)','$\\Theta(n^2)$','$\\sum_{i=0}^{n-1}i=\\frac{n(n-1)}2$'],['(d)','$\\Theta(\\log n)$','20, 10, 5, 2, 1 : 4 tours'],['(e)','$\\Theta(n\\log n)$','j = 1, 2, 4 : 3 appels par tour, 24 pour n = 8'],['(f)','$\\Theta(nm)$','ne pas remplacer m par n']]}},
    R`$3n+2\le5n$ et $3n+2\ge3n$ pour $n\ge1$ : avec $c_1=3$, $c_2=5$, $n_0=1$, on a $3n+2\in\Theta(n)$. Espace auxiliaire de tous ces fragments : $\Theta(1)$.`]}],
  concl:R`Additionner les successives, multiplier les imbriquées, log quand on double ou divise par 2.`
},
{ id:'k-2', g:7, icon:'tree', title:'Récursivité : factorielle, somme, Fibonacci', tags:['CM4','Pile des appels','Coût'],
  idee:R`Écrire une fonction récursive : un cas de base, un appel sur un problème plus petit. Puis estimer temps et mémoire à partir de la récurrence.`,
  intro:[R`1) Écrire la factorielle récursive et dessiner la pile d'appels de fact(4). 2) Écrire {{long long somme_rec(const int *t, size_t n);}} (cas de base n = 0, retirer le dernier élément). Quel espace en plus par rapport à une boucle ? 3) Pourquoi Fibonacci naïf est-il si lent ? Combien d'appels pour fib(10) ? 4) Qu'est-ce qui ne va pas dans {{void boucle(int n) { if (n == 0) return; boucle(n); } }} ?`], qs:[],
  cours:['recursivite'],
  methode:[K('Cas de base', R`n == 0.`), K('Réduction', R`n − 1.`), K('Coût', R`Récurrence et profondeur.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[{code:R`unsigned long long factorielle(unsigned n) {      /* n <= 20 */
    if (n == 0) return 1;
    return n * factorielle(n - 1);
}

long long somme_rec(const int *t, size_t n) {
    if (n == 0) return 0;
    return t[n - 1] + somme_rec(t, n - 1);
}`},
    {tbl:{h:['Descente','Remontée'], r:[['fact(4) attend 4 × fact(3)','retourne 24'],['fact(3) attend 3 × fact(2)','retourne 6'],['fact(2) attend 2 × fact(1)','retourne 2'],['fact(1) attend 1 × fact(0)','retourne 1'],['fact(0) : cas de base','retourne 1']]}},
    R`2) {{somme_rec({1,2,3,4,5}, 5)}} = 15. Temps $\Theta(n)$, mais **espace $\Theta(n)$** (n + 1 appels en attente) contre $\Theta(1)$ pour une boucle.`,
    R`3) fib(n) appelle fib(n−1) et fib(n−2), qui recalculent les mêmes valeurs : temps exponentiel $\Theta(\varphi^n)$. fib(10) = 55 demande **177 appels** (fib(20) : 21 891). La version itérative avec deux variables est $\Theta(n)$.`,
    R`4) L'appel ne réduit pas n : pour n ≠ 0, le cas de base n'est jamais atteint ; récursion infinie, débordement de pile. Il faut {{boucle(n - 1)}} (et n ≥ 0).`]}],
  concl:R`Cas de base + réduction ; récursif = pile $\Theta(n)$ ; Fibonacci naïf exponentiel.`
},
{ id:'k-3', g:7, icon:'search', title:'Recherche dichotomique de 16 puis de 17', tags:['CM4 · exercice','[g, d[','log n'],
  idee:R`À chaque étape on compare au milieu et on jette la moitié impossible. Pour un absent, on s'arrête quand l'intervalle est vide.`,
  intro:[R`Tableau trié {{2, 5, 8, 12, 16, 23, 38, 56, 72, 91}} (n = 10). Dérouler la dichotomie pour x = 16, puis pour x = 17 : intervalles $[g,d[$, indice m, comparaison.`], qs:[],
  cours:['dicho'],
  methode:[K('Départ', R`$g=0$, $d=10$.`), K('Milieu', R`$m=g+\frac{d-g}2$ (division entière).`), K('Réduire', R`$t[m]<x\Rightarrow g=m+1$ ; $t[m]>x\Rightarrow d=m$.`)],
  corrige:[{q:'Déroulements', s:[1,2,3], b:[{tbl:{h:['Étape','[g, d[','m','t[m]','x = 16','x = 17'], r:[['1','[0, 10[','5','23','23 > 16 → d = 5','23 > 17 → d = 5'],['2','[0, 5[','2','8','8 < 16 → g = 3','8 < 17 → g = 3'],['3','[3, 5[','4','16','**trouvé, indice 4**','16 < 17 → g = 5'],['4','[5, 5[','—','—','','vide : **absent**']]}},
    {code:R`int dichotomie(const int *t, size_t n, int x, size_t *indice) {
    size_t g = 0, d = n;
    while (g < d) {
        size_t m = g + (d - g) / 2;
        if (t[m] == x) { *indice = m; return 1; }
        if (t[m] < x) g = m + 1;
        else d = m;
    }
    return 0;
}`}, R`3 comparaisons de candidats pour 10 éléments ; au pire $\lfloor\log_2 n\rfloor+1$. Tester aussi le tableau vide (boucle jamais exécutée), un élément, des doublons (renvoie **une** occurrence, pas forcément la première).`]}],
  concl:R`16 trouvé à l'indice 4 en 3 étapes ; 17 absent quand [5, 5[ est vide.`
},
/* ================= Tris ================= */
{ id:'r-1', g:8, icon:'sort', title:'Tri par insertion de 6, 3, 5, 2', tags:['CM4 · exercice','Décalages'],
  idee:R`On prend la clé suivante et on la fait glisser à gauche tant que le voisin est plus grand. Le nombre de décalages est le nombre d'inversions.`,
  intro:[R`Données {{6, 3, 5, 2}}. Tracer les états après chaque insertion, compter les décalages, donner la complexité au pire. Écrire le tri en C.`], qs:[],
  cours:['tris'],
  methode:[K('Clé', R`cle = t[i], j = i.`), K('Décaler', R`Tant que j > 0 et t[j−1] > cle.`, R`{{j > 0}} en premier.`), K('Poser', R`t[j] = cle.`)],
  corrige:[{q:'Trace', s:[1,2,3], b:[{tbl:{h:['i','Clé','État après','Décalages'], r:[['1','3','3, 6, 5, 2','1'],['2','5','3, 5, 6, 2','1'],['3','2','2, 3, 5, 6','3']]}}, R`Total : **5 décalages** (= nombre d'inversions : (6,3), (6,5), (6,2), (3,2), (5,2)). Pire cas (tableau décroissant) $\Theta(n^2)$, meilleur cas (déjà trié) $\Theta(n)$.`,
    {code:R`void tri_insertion(int *t, size_t n) {
    for (size_t i = 1; i < n; ++i) {
        int cle = t[i];
        size_t j = i;
        while (j > 0 && t[j-1] > cle) {
            t[j] = t[j-1];
            --j;
        }
        t[j] = cle;
    }
}`}]}],
  concl:R`3,6,5,2 → 3,5,6,2 → 2,3,5,6 ; 5 décalages.`
},
{ id:'r-2', g:8, icon:'sort', title:'Bulles et sélection sur 5, 2, 4, 1, 3', tags:['CM4','Passes','Stabilité'],
  idee:R`Même tableau, deux mécanismes : la bulle échange des voisins et pousse le maximum à droite ; la sélection va chercher le minimum et le place devant.`,
  intro:[R`Trier {{5, 2, 4, 1, 3}} par bulles (version optimisée) puis par sélection, en donnant l'état après chaque passe. Compter les comparaisons et les échanges des bulles. Expliquer pourquoi la sélection n'est pas stable (exemple 2a, 2b, 1).`], qs:[],
  cours:['tris'],
  methode:[K('Bulles', R`Passe = comparer tous les voisins de la zone non triée.`), K('Sélection', R`Itération = trouver le min, un échange.`), K('Stabilité', R`Un échange à distance peut faire sauter une clé égale.`)],
  corrige:[{q:'Traces', s:[1,2,3], b:[
    {tbl:{h:['Passe','Bulles','Sélection'], r:[['Départ','5 2 4 1 3','5 2 4 1 3'],['1','2 4 1 3 **5**','**1** 2 4 5 3 (échange 5 et 1)'],['2','2 1 3 **4 5**','**1 2** 4 5 3 (2 déjà en place)'],['3','1 2 **3 4 5**','**1 2 3** 5 4 (échange 4 et 3)'],['4','1 2 3 4 5 : aucun échange → arrêt','**1 2 3 4** 5 (échange 5 et 4)']]}},
    R`Bulles : 4 + 3 + 2 + 1 = **10 comparaisons**, **7 échanges** (= inversions). Sur un tableau déjà trié, une seule passe de 4 comparaisons ($\Theta(n)$) ; décroissant : 10 échanges ($\Theta(n^2)$).`,
    R`Sélection : toujours $\frac{n(n-1)}2=10$ comparaisons, ici 3 échanges. **Non stable** : sur 2a, 2b, 1, le minimum 1 est échangé avec 2a : 1, 2b, 2a. Les deux 2 ont changé d'ordre.`,
    {code:R`void tri_bulles(int *t, size_t n) {
    for (size_t fin = n; fin > 1; --fin) {
        int change = 0;
        for (size_t j = 1; j < fin; ++j) {
            if (t[j-1] > t[j]) {
                echanger(&t[j-1], &t[j]);
                change = 1;
            }
        }
        if (!change) break;
    }
}

void tri_selection(int *t, size_t n) {
    for (size_t i = 0; i + 1 < n; ++i) {
        size_t m = i;
        for (size_t j = i + 1; j < n; ++j)
            if (t[j] < t[m]) m = j;
        if (m != i) echanger(&t[i], &t[m]);
    }
}`}]}],
  concl:R`Bulles : 10 comparaisons, 7 échanges, stable. Sélection : 10 comparaisons, 3 échanges, non stable.`
},
{ id:'r-3', g:8, icon:'tree', title:'Tri fusion et comparaison des tris', tags:['CM4','Diviser pour régner','Tableau récapitulatif'],
  idee:R`On coupe jusqu'à des morceaux d'un élément (déjà triés), puis on fusionne deux à deux. Chaque niveau coûte n, il y a $\log_2 n$ niveaux.`,
  intro:[R`1) Dessiner l'arbre du tri fusion de {{5, 2, 4, 1}}. 2) Écrire la fusion de deux moitiés triées. 3) Justifier $\Theta(n\log n)$ et l'espace $\Theta(n)$. 4) Récapituler meilleur cas, pire cas, espace et stabilité des quatre tris.`], qs:[],
  cours:['tris','recursivite'],
  methode:[K('Diviser', R`[g, m[ et [m, d[.`), K('Fusionner', R`Prendre le plus petit des deux têtes ; à égalité, celui de gauche (stabilité).`), K('Coût', R`$T(n)=2T(n/2)+\Theta(n)$.`)],
  corrige:[{q:'Réponses', s:[1,2,3], b:[
    R`1) {{5 2 4 1}} → {{5 2}} | {{4 1}} → {{5}} {{2}} {{4}} {{1}} → fusions : {{2 5}} et {{1 4}} → {{1 2 4 5}}.`,
    {code:R`void fusionner(int *t, int *tmp, size_t g, size_t m, size_t d) {
    size_t i = g, j = m, k = g;
    while (i < m && j < d) {
        if (t[i] <= t[j]) tmp[k++] = t[i++];   /* <= : stable */
        else tmp[k++] = t[j++];
    }
    while (i < m) tmp[k++] = t[i++];
    while (j < d) tmp[k++] = t[j++];
    for (k = g; k < d; ++k) t[k] = tmp[k];
}

void tri_fusion_rec(int *t, int *tmp, size_t g, size_t d) {
    if (d - g <= 1) return;
    size_t m = g + (d - g) / 2;
    tri_fusion_rec(t, tmp, g, m);
    tri_fusion_rec(t, tmp, m, d);
    fusionner(t, tmp, g, m, d);
}`},
    R`3) Chaque niveau de l'arbre fusionne au total n éléments ; il y a $\log_2 n$ niveaux : $\Theta(n\log n)$ dans **tous** les cas. Tampon tmp de n cases (alloué une fois avec malloc) + pile de récursion $\Theta(\log n)$ : espace $\Theta(n)$.`,
    {tbl:{h:['Tri','Meilleur','Pire','Auxiliaire','Stable'], r:[['Bulles optimisé','$\\Theta(n)$','$\\Theta(n^2)$','$\\Theta(1)$','Oui'],['Sélection','$\\Theta(n^2)$','$\\Theta(n^2)$','$\\Theta(1)$','Non'],['Insertion','$\\Theta(n)$','$\\Theta(n^2)$','$\\Theta(1)$','Oui'],['Fusion','$\\Theta(n\\log n)$','$\\Theta(n\\log n)$','$\\Theta(n)$','Oui']]}}]}],
  concl:R`Fusion : $\Theta(n\log n)$ toujours, mais $\Theta(n)$ de mémoire en plus.`
}
];

var CH2 = {id:'algo', label:'Structures de données', short:'Listes/tris', home:'accueil-algo', EX:EX2, GROUPS:G2,
  kicker:'Partie II',
  title:'Structures de données et algorithmique en C',
  sub:'Le CM4 complet (listes simple, double et circulaire, piles, files, complexité, récursivité, dichotomie, tris) et, en complément, les bases du CM3 absent de ton dossier : structures, malloc/free, chaînes.'};

[EX1, EX2].forEach(L=>{ let a=0,b=0; L.forEach(e=>{ e.num = e.ce ? ++b : ++a; }); });

window.CHAPTERS=[CH1,CH2];
window.LSKEY='cprog-maitrise-v1';
window.BRAND='Programmation C';
window.FORM=[
  {t:'Bases', c:'#0f766e', r:[
    R`{{%d}} int, {{%f}} / {{%.2f}} double (printf), {{%lf}} double (scanf), {{%c}} char, {{%p}} adresse avec {{(void *)}}, {{%zu}} size_t. Tester {{scanf(...) != n}}.`,
    R`{{7/2 = 3}}, {{-7/2 = -3}}, {{-7%2 = -1}}, {{7.0/2 = 3.5}}. {{i++}} : ancienne valeur ; {{++i}} : nouvelle. {{=}} affecte, {{==}} compare. switch sans break continue.`]},
  {t:'Fonctions, portée, compilation', c:'#1d4ed8', r:[
    R`Prototype avant main, définition après. Passage **toujours par valeur** (copie). Pour modifier : retourner la valeur ou passer l'adresse.`,
    R`Local : portée bloc, durée automatique. {{static}} local : portée bloc, durée statique. Global : portée fichier, durée statique.`,
    R`Prétraitement ({{-E}}) → compilation ({{-S}}) → assemblage ({{-c}}, .o) → liens. Erreur de liens : {{undefined reference}}. Module : .h (prototypes + garde) / .c (définitions).`]},
  {t:'Pointeurs et tableaux', c:'#7c3aed', r:[
    R`{{&x}} : adresse ({{int *}}) ; {{*p}} : objet pointé. {{p = &y}} change la flèche ; {{*p = 5}} change l'objet. {{(*p)++}}, pas {{*p++}}.`,
    R`UB : pointeur non initialisé, NULL déréférencé, adresse d'une locale retournée, indice hors bornes. {{t[i] == *(t + i)}} ; paramètre tableau = pointeur → passer la taille ; {{const}} pour la lecture seule.`]},
  {t:'Mémoire dynamique, structures, chaînes', c:'#0e7490', r:[
    R`{{T *p = malloc(n * sizeof *p); if (!p) …; free(p); p = NULL;}} ; realloc via un pointeur temporaire. {{s.champ}}, {{ptr->champ}}. Chaîne = char terminés par {{'\0'}} ; {{strcmp}} pour comparer.`]},
  {t:'Listes, piles, files', c:'#be123c', r:[
    R`Insertion en tête : {{n->suivant = *head; *head = n;}} (dans cet ordre). Suppression : lire suivant avant free. Cas : vide, un élément, plusieurs. {{Noeud **}} pour modifier head.`,
    R`Simple : tête O(1), queue O(n). Double (tête+queue) : tout O(1) aux bouts. Circulaire (queue) : tête = queue->suivant ; suppression en queue O(n). Pile = tête ; file = enqueue en queue, dequeue en tête.`]},
  {t:'Complexité, récursivité, recherche, tris', c:'#15803d', r:[
    R`Successives : $+$ ; imbriquées : $\times$ ; ×2 ou /2 : $\log n$. Récursion : cas de base + réduction ; $T(n)=T(n-1)+c\Rightarrow\Theta(n)$ ; $2T(n/2)+n\Rightarrow\Theta(n\log n)$.`,
    R`Dichotomie (tableau trié) : $[g,d[$, $m=g+(d-g)/2$, $\Theta(\log n)$. Bulles $\Theta(n)$ à $\Theta(n^2)$, stable ; sélection $\Theta(n^2)$, non stable ; insertion $\Theta(n)$ à $\Theta(n^2)$, stable ; fusion $\Theta(n\log n)$, espace $\Theta(n)$, stable.`]}
];
