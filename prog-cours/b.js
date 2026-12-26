var LB=[
{ id:'st', g:6, icon:'users', title:'Les structures', tags:[],
  phrase:R`Une {{struct}} regroupe plusieurs informations sur **une même chose** : un étudiant, un point, un nœud de liste.`,
  b:[
    {note:R`Le CM3 ne m'a pas été fourni. Les leçons 1 à 3 (structures, mémoire dynamique, chaînes) couvrent ce que le CM4 suppose connu : compare avec tes notes.`},
    {code:`#include <stdio.h>

typedef struct {
    char nom[20];
    double note;
} Etudiant;

void ajouter_point(Etudiant *e) {
    e->note += 1.0;                 /* e->note  est  (*e).note */
}

int main(void) {
    Etudiant a = {"Lina", 12.5};
    Etudiant b = a;                 /* copie complete, autorisee */
    ajouter_point(&a);
    printf("%s %.1f %.1f\\n", a.nom, a.note, b.note);  /* Lina 13.5 12.5 */
    return 0;
}`,lang:'C'},
    {tbl:{txt:1,h:['Tu as…','Tu écris…'],r:[['la structure','{{a.note}}'],['un pointeur vers elle','{{p->note}}']]}},
    {intu:R`{{->}} se lit « suis la flèche, puis prends le champ ». Tu vas l'utiliser partout avec les listes.`},
    {def:['Pourquoi passer un pointeur ?',R`Pour **modifier** la structure, ou pour éviter d'en copier une grosse. En lecture seule : {{const Etudiant *e}}.`]},
    {pg:R`Une {{struct}} s'affecte avec {{=}}, mais ne se compare pas avec {{==}} : il faut comparer champ par champ.`}
  ],
  q:[[R`{{Etudiant promo[30];}} : note du 3ᵉ étudiant ?`,R`{{promo[2].note}}.`]],
  td:'rubrique « Structures, allocation, chaînes »' },
{ id:'mal', g:6, icon:'box', title:'La mémoire dynamique : malloc et free', tags:[],
  phrase:R`{{malloc}} réserve de la mémoire **pendant l'exécution**. Elle vit jusqu'à ce que tu appelles {{free}}, même après la fin de la fonction.`,
  b:[
    {code:`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 4;
    int *t = malloc(n * sizeof *t);     /* n cases */
    if (t == NULL) return 1;            /* toujours tester */

    for (int i = 0; i < n; i++) t[i] = i * i;

    int *plus = realloc(t, 2 * n * sizeof *t);  /* agrandir */
    if (plus == NULL) { free(t); return 1; }
    t = plus;

    printf("%d\\n", t[3]);               /* 9 */
    free(t);                            /* un free par malloc */
    t = NULL;
    return 0;
}`,lang:'C'},
    {steps:[['Réserver',R`{{T *p = malloc(n * sizeof *p);}}`],['Tester',R`{{if (p == NULL)}} : plus de mémoire.`],['Utiliser','Comme un tableau. Le contenu de départ est quelconque.'],['Libérer',R`{{free(p);}} une fois, une seule, puis ne plus y toucher.`]]},
    {tbl:{txt:1,h:['Faute','Nom'],r:[['Oublier {{free}}, ou perdre le pointeur','Fuite mémoire'],['Utiliser après {{free}}','Use after free'],['{{free}} deux fois','Double libération'],['{{t = realloc(t, …)}}','Fuite si ça échoue : on perd l\'ancien t']]}},
    {intu:R`Une variable locale est une chambre d'hôtel : rendue automatiquement en partant. {{malloc}} est un garde-meuble : tu paies jusqu'à ce que tu le rendes.`},
    {code:`gcc -std=c17 -Wall -Wextra -g -fsanitize=address,undefined main.c -o main
./main`,lang:'Terminal'},
    R`Cette commande du cours signale les accès interdits à l'exécution. Utilise-la à chaque TP sur les pointeurs.`
  ],
  q:[[R`Pourquoi {{sizeof *t}} plutôt que {{sizeof(int)}} ?`,R`Si le type de {{t}} change, la ligne reste juste.`]],
  td:'rubrique « Structures, allocation, chaînes »' },
{ id:'ch', g:6, icon:'text', title:'Les chaînes de caractères', tags:[],
  phrase:R`Une chaîne est un tableau de {{char}} qui se termine par le caractère spécial {{'\0'}}.`,
  b:[
    {code:`char s[] = "chat";          /* 5 cases : c h a t \\0 */
size_t n = strlen(s);       /* 4 : sans compter le \\0 */
if (strcmp(s, "chat") == 0) /* 0 veut dire EGAL */
    printf("%s, %zu lettres\\n", s, n);`,lang:'C (extrait)'},
    {tbl:{txt:1,h:['Je veux','J\'écris','Pas'],r:[['Comparer','{{strcmp(a, b) == 0}}','{{a == b}} (compare les adresses)'],['Copier','{{strcpy(dest, src)}} si dest est assez grand','{{dest = src}}'],['La longueur','{{strlen(s)}}','{{sizeof}}'],['Lire un mot','{{scanf("%19s", s)}} pour {{char s[20]}}','{{&s}}']]}},
    {code:`size_t longueur(const char *s) {
    size_t n = 0;
    while (s[n] != '\\0') n++;
    return n;
}

int palindrome(const char *s) {
    size_t g = 0, d = longueur(s);
    while (g + 1 < d) {             /* d exclu */
        if (s[g] != s[d - 1]) return 0;
        g++;
        d--;
    }
    return 1;
}`,lang:'C'},
    {pg:R`Prévois **une case de plus** pour le {{'\0'}} : un mot de 19 lettres demande {{char s[20]}}.`},
    {pg:R`{{'a'}} est un caractère, {{"a"}} est une chaîne de deux cases. Les guillemets ne sont pas interchangeables.`}
  ],
  q:[[R`Que contient {{char s[10] = "abc";}} à partir de l'indice 3 ?`,R`Des {{'\0'}} : l'initialisation partielle met le reste à zéro.`]],
  td:'rubrique « Structures, allocation, chaînes »' },
{ id:'li', g:7, icon:'link', title:'La liste chaînée', tags:[],
  phrase:R`Des **nœuds** dispersés en mémoire, chacun connaissant l'adresse du suivant. On ne garde que la tête.`,
  b:[
    {code:`typedef struct Noeud {
    int valeur;
    struct Noeud *suivant;      /* adresse du prochain */
} Noeud;

Noeud *creer_noeud(int v) {
    Noeud *n = malloc(sizeof *n);
    if (!n) return NULL;
    n->valeur = v;
    n->suivant = NULL;
    return n;
}`,lang:'C'},
    {w:'liste'},
    {intu:R`Un **jeu de piste** : chaque étape contient un trésor (la valeur) et l'adresse de l'étape suivante. Pour atteindre la 5ᵉ, il faut passer par les 4 premières.`},
    {def:['Le parcours, à connaître par cœur',R`Un pointeur de parcours {{p}} part de {{head}} et avance jusqu'à {{NULL}}.`]},
    {code:`void afficher_liste(const Noeud *head) {
    for (const Noeud *p = head; p != NULL; p = p->suivant)
        printf("%d ", p->valeur);
    putchar('\\n');
}

const Noeud *rechercher(const Noeud *head, int v) {
    for (const Noeud *p = head; p != NULL; p = p->suivant)
        if (p->valeur == v) return p;
    return NULL;                /* absent */
}`,lang:'C'},
    {tbl:{txt:1,h:['','Tableau','Liste simple'],r:[['Accès à la case i','$\\Theta(1)$','$\\Theta(n)$'],['Insérer en tête','$\\Theta(n)$ : tout décaler','$\\Theta(1)$'],['Insérer en queue','$\\Theta(1)$ s\'il reste de la place','$\\Theta(n)$'],['Rechercher (non trié)','$\\Theta(n)$','$\\Theta(n)$'],['Taille','fixée ou à réallouer','évolue librement']]}},
    {pg:R`Boucler avec {{p->suivant != NULL}} pour afficher oublie le **dernier** nœud, et plante sur une liste vide. Pour parcourir : {{p != NULL}}.`}
  ],
  q:[[R`Dans la {{struct}}, pourquoi {{struct Noeud *}} et pas {{Noeud *}} ?`,R`À cet endroit, le nom court {{Noeud}} n'est pas encore défini par le {{typedef}}.`]],
  td:'rubrique « Listes, piles et files »' },
{ id:'ins', g:7, icon:'arrowR', title:'Insérer, et pourquoi Noeud **', tags:[],
  phrase:R`Insérer en tête **change head**. Pour qu'une fonction change une variable de {{main}}, il lui faut son adresse : {{Noeud **}}.`,
  b:[
    {code:`int inserer_tete(Noeud **head, int v) {
    Noeud *n = creer_noeud(v);
    if (!n) return 0;
    n->suivant = *head;     /* 1. accrocher l'ancienne liste */
    *head = n;              /* 2. puis deplacer la tete */
    return 1;
}

int inserer_queue(Noeud **head, int v) {
    Noeud *n = creer_noeud(v);
    if (!n) return 0;
    if (!*head) {           /* liste vide */
        *head = n;
        return 1;
    }
    Noeud *p = *head;
    while (p->suivant) p = p->suivant;  /* s'arreter SUR le dernier */
    p->suivant = n;
    return 1;
}`,lang:'C'},
    {intu:R`C'est exactement la leçon « modifier une variable depuis une fonction ». Pour modifier un {{int}}, on passe un {{int *}}. Pour modifier un {{Noeud *}}, on passe un {{Noeud **}}. Rien de plus.`},
    {tbl:{txt:1,h:['Écriture (dans la fonction)','C\'est'],r:[['{{head}}','l\'adresse de la variable head de main'],['{{*head}}','la variable head de main : adresse du 1ᵉʳ nœud'],['{{(*head)->valeur}}','la valeur du 1ᵉʳ nœud']]}},
    {ex:['Trace avec des adresses : head = 5000, nouveau nœud n = 7000',[R`{{n->suivant = *head;}} : le champ suivant du nœud 7000 vaut 5000.`,R`{{*head = n;}} : head vaut 7000. Liste : 7000 → 5000 → …`]]},
    {pg:R`**L'ordre compte.** Si tu fais {{*head = n;}} d'abord, puis {{n->suivant = *head;}}, le nœud pointe sur **lui-même** et toute l'ancienne liste est perdue.`},
    {pg:R`Avec un paramètre {{Noeud *head}} et {{head = n;}}, tu ne changes que la copie. À l'appel, rien n'a bougé.`}
  ],
  q:[[R`Dans {{main}}, {{Noeud *head = NULL;}}. Comment insérer 10 en tête ?`,R`{{inserer_tete(&head, 10);}}`]],
  td:'rubrique « Listes, piles et files »' },
{ id:'sup', g:7, icon:'x', title:'Supprimer, inverser, tout libérer', tags:[],
  phrase:R`**Lire avant de détruire** : on sauvegarde le lien suivant, on réaccroche, puis seulement {{free}}.`,
  b:[
    {code:`int supprimer_tete(Noeud **head, int *out) {
    if (!*head) return 0;           /* liste vide */
    Noeud *ancien = *head;
    if (out) *out = ancien->valeur;
    *head = ancien->suivant;        /* lire suivant AVANT free */
    free(ancien);
    return 1;
}

int supprimer_queue(Noeud **head, int *out) {
    if (!*head) return 0;
    if (!(*head)->suivant)          /* un seul noeud */
        return supprimer_tete(head, out);
    Noeud *p = *head;
    while (p->suivant->suivant)     /* s'arreter a l'AVANT-dernier */
        p = p->suivant;
    if (out) *out = p->suivant->valeur;
    free(p->suivant);
    p->suivant = NULL;
    return 1;
}`,lang:'C'},
    {def:['Les trois cas à tester, toujours',R`Liste **vide**, liste à **un** élément, liste à **plusieurs** éléments. Un code qui oublie l'un des trois est faux.`]},
    {h:'Inverser : trois pointeurs qui avancent'},
    {code:`void inverser_liste(Noeud **head) {
    Noeud *prev = NULL, *p = *head;
    while (p) {
        Noeud *suivant = p->suivant;    /* sauver la suite */
        p->suivant = prev;              /* retourner la fleche */
        prev = p;                       /* avancer */
        p = suivant;
    }
    *head = prev;
}

void vider(Noeud **head) {
    while (*head) supprimer_tete(head, NULL);
}`,lang:'C'},
    {tbl:{txt:1,h:['Liste 10, 20, 30','Déjà inversé (prev)','Reste (p)'],r:[['départ','∅','10 20 30'],['tour 1','10','20 30'],['tour 2','20 10','30'],['tour 3','30 20 10','∅']]}},
    {h:'L\'astuce du « pointeur vers un lien »'},
    {code:`int supprimer_valeur(Noeud **head, int v) {
    Noeud **lien = head;                /* le lien a modifier */
    while (*lien && (*lien)->valeur != v)
        lien = &(*lien)->suivant;
    if (!*lien) return 0;               /* absent */
    Noeud *ancien = *lien;
    *lien = ancien->suivant;            /* sauter par-dessus */
    free(ancien);
    return 1;
}`,lang:'C'},
    {intu:R`{{lien}} désigne « la flèche qu'il faudra changer » : soit {{head}}, soit le champ {{suivant}} d'un nœud. Plus besoin de traiter la tête à part.`},
    {pg:R`{{free(p); p = p->suivant;}} lit un nœud détruit. C'est **la** faute sanctionnée sur les listes.`}
  ],
  q:[[R`{{supprimer_queue}} sur 10 → 20 → 30, adresses 5000, 7000, 9000. Où s'arrête p, et que libère-t-on ?`,R`{{p}} s'arrête en 7000. On libère 9000, et le champ {{suivant}} de 7000 devient {{NULL}}.`]],
  td:'rubrique « Listes, piles et files »' },
{ id:'dbl', g:7, icon:'repeat', title:'Listes doubles et circulaires', tags:[],
  phrase:R`**Double** : un lien de plus, vers le précédent. **Circulaire** : le dernier pointe vers le premier.`,
  b:[
    {code:`typedef struct DNoeud {
    int valeur;
    struct DNoeud *prec, *suiv;
} DNoeud;

typedef struct { DNoeud *tete, *queue; } DListe;

int dsupprimer_queue(DListe *l, int *out) {
    DNoeud *n = l->queue;
    if (!n) return 0;
    if (out) *out = n->valeur;
    l->queue = n->prec;             /* acces direct au precedent */
    if (l->queue) l->queue->suiv = NULL;
    else l->tete = NULL;            /* c'etait le dernier noeud */
    free(n);
    return 1;
}`,lang:'C'},
    {def:['Invariants de la liste double',R`{{tete->prec == NULL}}, {{queue->suiv == NULL}}, et pour tout {{p}} : {{p->suiv->prec == p}}. {{tete}} et {{queue}} sont {{NULL}} **ensemble**.`]},
    {h:'La liste circulaire du cours'},
    R`On garde **seulement** un pointeur {{queue}}. La tête est {{queue->suivant}} : les deux bouts sont à portée.`,
    {code:`typedef struct { Noeud *queue; } CListe;

void cafficher(const CListe *l) {
    if (!l->queue) return;
    const Noeud *tete = l->queue->suivant;
    const Noeud *p = tete;
    do {                            /* do-while : on part de la tete */
        printf("%d ", p->valeur);
        p = p->suivant;
    } while (p != tete);            /* retour au depart, pas NULL */
    putchar('\\n');
}`,lang:'C'},
    {tbl:{txt:1,h:['Coût','Simple (tête)','Double (2 bouts)','Circulaire (queue)'],r:[['Insérer en tête','$\\Theta(1)$','$\\Theta(1)$','$\\Theta(1)$'],['Insérer en queue','$\\Theta(n)$','$\\Theta(1)$','$\\Theta(1)$'],['Supprimer en tête','$\\Theta(1)$','$\\Theta(1)$','$\\Theta(1)$'],['Supprimer en queue','$\\Theta(n)$','$\\Theta(1)$','$\\Theta(n)$']]}},
    {intu:R`Supprimer en queue demande l'**avant-dernier**. La liste double l'a directement ({{prec}}). La circulaire simple doit refaire le tour, d'où $\Theta(n)$.`},
    {pg:R`Chercher {{NULL}} dans une liste circulaire : boucle infinie. On teste le retour à la tête.`}
  ],
  q:[[R`Dans une liste circulaire à un seul nœud, que vaut {{queue->suivant}} ?`,R`{{queue}} elle-même.`]],
  td:'rubrique « Listes, piles et files »' },
{ id:'pf', g:7, icon:'stack', title:'Piles et files', tags:[],
  phrase:R`**Pile** : dernier arrivé, premier servi (LIFO). **File** : premier arrivé, premier servi (FIFO).`,
  b:[
    {w:'pilefile'},
    {tbl:{txt:1,h:['','Pile','File'],r:[['Image','Pile d\'assiettes','File au guichet'],['Ajouter','{{push}} au sommet','{{enqueue}} en queue'],['Retirer','{{pop}} au sommet','{{dequeue}} en tête'],['Regarder','{{peek}}','{{front}}'],['Usages','Annuler, parenthèses, parcours en profondeur','Impressions, requêtes, parcours en largeur']]}},
    {code:`typedef struct { Noeud *sommet; } Pile;

int push(Pile *p, int v)   { return inserer_tete(&p->sommet, v); }
int pop(Pile *p, int *out) { return supprimer_tete(&p->sommet, out); }

typedef struct { Noeud *tete, *queue; } File;

int enqueue(File *f, int v) {
    Noeud *n = creer_noeud(v);
    if (!n) return 0;
    if (f->queue) f->queue->suivant = n;
    else f->tete = n;                   /* file vide */
    f->queue = n;
    return 1;
}

int dequeue(File *f, int *out) {
    if (!supprimer_tete(&f->tete, out)) return 0;
    if (!f->tete) f->queue = NULL;      /* ne pas oublier ! */
    return 1;
}`,lang:'C'},
    {intu:R`Une pile est une liste où on ne touche qu'à la tête. Une file ajoute un pointeur {{queue}} pour ne pas parcourir. Toutes les opérations sont en $\Theta(1)$.`},
    {pg:R`Quand la file devient vide, remets **aussi** {{queue}} à {{NULL}}. Sinon elle pointe vers un nœud libéré.`},
    {ex:['Exercice du cours : ajouter 3, 5, 8, retirer, ajouter 12, retirer deux fois',[R`Pile : sortent 8, puis 12, puis 5. Il reste 3.`,R`File : sortent 3, puis 5, puis 8. Il reste 12.`]]}
  ],
  q:[[R`Vérifier que {{([)]}} est mal parenthésé : quelle structure ?`,R`Une pile. On empile {{(}} et {{[}}, puis {{)}} ne correspond pas au sommet {{[}}.`]],
  td:'rubrique « Listes, piles et files »' },
{ id:'cx', g:8, icon:'trend', title:'La complexité', tags:[],
  phrase:R`On compte combien de fois le travail est fait quand $n$ **grandit**, et on garde le terme dominant.`,
  b:[
    {w:'cout'},
    {def:['Les trois notations',R`$f\in O(g)$ : $f$ ne grandit **pas plus vite** que $g$ (majorant). $f\in\Omega(g)$ : pas moins vite. $f\in\Theta(g)$ : **même vitesse**, les deux à la fois.`]},
    {ex:['Prouver que $3n+2\\in\\Theta(n)$',[R`Pour $n\ge1$ : $3n\le3n+2\le5n$. On prend $c_1=3$, $c_2=5$, $n_0=1$.`]]},
    {h:'Lire le coût d\'une boucle'},
    {tbl:{txt:1,h:['Code','Tours','Coût'],r:[['{{for (i = 0; i < n; i++)}}','$n$','$\\Theta(n)$'],['deux boucles **à la suite**','$n+n$','$\\Theta(n)$'],['deux boucles **imbriquées**','$n\\times n$','$\\Theta(n^2)$'],['{{for (j = 0; j < i; j++)}} dans {{for (i…n)}}','$\\frac{n(n-1)}2$','$\\Theta(n^2)$'],['{{while (n > 1) n /= 2;}}','$\\lfloor\\log_2n\\rfloor$','$\\Theta(\\log n)$'],['{{for (j = 1; j < n; j *= 2)}} dans {{for (i…n)}}','$n\\lceil\\log_2n\\rceil$','$\\Theta(n\\log n)$'],['tailles $n$ et $m$ imbriquées','$n\\times m$','$\\Theta(nm)$']]}},
    {steps:[['Regarder la progression',R`{{i++}} : $n$ tours. {{i *= 2}} ou {{i /= 2}} : $\log n$ tours.`],['À la suite','On additionne, donc on garde le plus grand.'],['Imbriquées','On multiplie (ou on fait la somme si la borne dépend de i).'],['Nettoyer','Enlever constantes et petits termes.']]},
    {pg:R`Compter les boucles ne suffit pas : c'est leur **progression** qui décide. Et « $O$ » ne veut pas dire « pire cas » : meilleur, pire et moyen sont des **situations**, $O$, $\Omega$, $\Theta$ des façons de les encadrer.`},
    {def:['Espace auxiliaire',R`La mémoire **en plus** des données. Un maximum : $\Theta(1)$. Un tri fusion : $\Theta(n)$.`]}
  ],
  q:[[R`{{for (i=0;i<n;i++) for (j=i;j<n;j++) …}} ?`,R`$n+(n-1)+\dots+1=\frac{n(n+1)}2$ : $\Theta(n^2)$.`]],
  td:'rubrique « Complexité, récursivité, dichotomie »' },
{ id:'rec', g:8, icon:'layers', title:'La récursivité', tags:[],
  phrase:R`Une fonction qui s'appelle elle-même sur un problème **plus petit**, avec un **cas de base** qui s'arrête.`,
  b:[
    {w:'appels'},
    {code:`unsigned long long factorielle(unsigned n) {
    if (n == 0) return 1;               /* cas de base */
    return n * factorielle(n - 1);      /* plus petit */
}

long long somme_rec(const int *t, size_t n) {
    if (n == 0) return 0;
    return t[n - 1] + somme_rec(t, n - 1);
}`,lang:'C'},
    {steps:[['Cas de base','Le problème si petit que la réponse est évidente (0 élément, liste vide).'],['Réduction',R`« Supposons que la fonction marche pour $n-1$. Comment en déduire $n$ ? »`],['Terminaison','Vérifier que la taille diminue vraiment vers le cas de base.']]},
    {intu:R`Ne cherche pas à dérouler toute la récursion dans ta tête. **Fais confiance** à l'appel sur $n-1$, comme dans une preuve par récurrence : c'est exactement la même chose.`},
    {tbl:{txt:1,h:['Récurrence','Exemple','Coût'],r:[['$T(n)=T(n-1)+c$','factorielle, somme','$\\Theta(n)$'],['$T(n)=T(n/2)+c$','dichotomie','$\\Theta(\\log n)$'],['$T(n)=2T(n/2)+\\Theta(n)$','tri fusion','$\\Theta(n\\log n)$'],['$T(n)=T(n-1)+T(n-2)+c$','Fibonacci naïf','exponentiel']]}},
    {pg:R`Fibonacci naïf recalcule sans arrêt les mêmes valeurs : {{fib(50)}} demande des dizaines de milliards d'appels. En itératif, 50 tours suffisent.`},
    {code:`unsigned long long fib_iter(unsigned n) {
    unsigned long long a = 0, b = 1;
    for (unsigned i = 0; i < n; ++i) {
        unsigned long long c = a + b;
        a = b;
        b = c;
    }
    return a;
}`,lang:'C'},
    {def:['Le prix de la récursion',R`Chaque appel en attente occupe la pile : profondeur $n$, espace $\Theta(n)$. La version avec boucle est en $\Theta(1)$.`]}
  ],
  q:[[R`Longueur d'une liste chaînée en récursif ?`,R`{{if (!head) return 0; return 1 + longueur(head->suivant);}}`]],
  td:'rubrique « Complexité, récursivité, dichotomie »' },
{ id:'dic', g:8, icon:'search', title:'La recherche dichotomique', tags:[],
  phrase:R`Tableau **trié** : on compare au milieu et on jette la moitié. 1 000 000 de cases, 20 comparaisons.`,
  b:[
    {w:'dicho'},
    {code:`int dichotomie(const int *t, size_t n, int x, size_t *indice) {
    size_t g = 0, d = n;                /* candidats : [g, d[ */
    while (g < d) {
        size_t m = g + (d - g) / 2;
        if (t[m] == x) { *indice = m; return 1; }
        if (t[m] < x) g = m + 1;        /* m est elimine */
        else d = m;                     /* d est exclu */
    }
    return 0;                           /* absent */
}`,lang:'C'},
    {def:['Invariant',R`« Si {{x}} est dans le tableau, il est dans $[g,d[$. » Intervalle vide ($g\ge d$) : {{x}} est absent.`]},
    {ex:['Chercher 17 dans 2, 5, 8, 12, 16, 23, 38, 56, 72, 91',[R`$[0,10[$, $m=5$ : 23 > 17, donc $d=5$.`,R`$[0,5[$, $m=2$ : 8 < 17, donc $g=3$.`,R`$[3,5[$, $m=4$ : 16 < 17, donc $g=5$. $[5,5[$ est vide : absent.`]]},
    {def:['Pourquoi $\\log n$ ?',R`Après $k$ étapes, il reste au plus $\frac n{2^k}$ candidats. On s'arrête vers $k\approx\log_2n$.`]},
    {pg:R`{{g = m}} au lieu de {{g = m + 1}} : boucle infinie quand il reste une seule case. Et sur un tableau **non trié**, le résultat ne veut rien dire.`},
    {pg:R`Sur une liste chaînée, atteindre le milieu coûte déjà $\Theta(n)$ : la dichotomie n'y sert à rien.`}
  ],
  q:[[R`Tableau de 1000 cases : au pire, combien de comparaisons ?`,R`10, car $2^{10}=1024>1000$.`]],
  td:'rubrique « Complexité, récursivité, dichotomie »' },
{ id:'tri', g:9, icon:'sort', title:'Les tris élémentaires', tags:[],
  phrase:R`**Bulles** : échanger les voisins. **Sélection** : aller chercher le minimum. **Insertion** : ranger comme des cartes en main.`,
  b:[
    {w:'tris'},
    {code:`void tri_bulles(int *t, size_t n) {
    for (size_t fin = n; fin > 1; --fin) {
        int change = 0;
        for (size_t j = 1; j < fin; ++j) {
            if (t[j-1] > t[j]) {
                echanger(&t[j-1], &t[j]);
                change = 1;
            }
        }
        if (!change) break;             /* deja trie */
    }
}

void tri_selection(int *t, size_t n) {
    for (size_t i = 0; i + 1 < n; ++i) {
        size_t m = i;                   /* indice du minimum */
        for (size_t j = i + 1; j < n; ++j)
            if (t[j] < t[m]) m = j;
        if (m != i) echanger(&t[i], &t[m]);
    }
}

void tri_insertion(int *t, size_t n) {
    for (size_t i = 1; i < n; ++i) {
        int cle = t[i];
        size_t j = i;
        while (j > 0 && t[j-1] > cle) { /* j > 0 en premier ! */
            t[j] = t[j-1];              /* decaler */
            --j;
        }
        t[j] = cle;
    }
}`,lang:'C'},
    {ex:['Insertion sur 6, 3, 5, 2',[R`Clé 3 : {{3 6 5 2}}, 1 décalage. Clé 5 : {{3 5 6 2}}, 1 décalage. Clé 2 : {{2 3 5 6}}, 3 décalages.`,R`Total 5 : c'est le nombre d'**inversions**, les paires mal rangées (6-3, 6-5, 6-2, 3-2, 5-2).`]]},
    {def:['Stable',R`Un tri est stable s'il conserve l'ordre des éléments **égaux**. Utile pour trier par note, puis garder l'ordre alphabétique. Sélection ne l'est pas : {{2a 2b 1}} devient {{1 2b 2a}}.`]},
    {intu:R`Pour reconnaître un tri sur une trace : après une passe, le **max est à droite** = bulles. Le **min est à gauche**, le reste presque intact = sélection. Le **début est trié** mais pas définitif = insertion.`},
    {pg:R`{{while (t[j-1] > cle && j > 0)}} lit {{t[-1]}} quand {{j = 0}}. L'ordre des deux tests compte.`}
  ],
  q:[[R`Tableau presque trié de 10 000 cases : quel tri simple ?`,R`Insertion : peu de décalages, presque $\Theta(n)$. Sélection ferait $\frac{n(n-1)}2$ comparaisons quoi qu'il arrive.`]],
  td:'rubrique « Tris »' },
{ id:'fus', g:9, icon:'tree', title:'Le tri fusion, et le bilan', tags:[],
  phrase:R`Couper en deux, trier chaque moitié (récursivement), puis **fusionner** deux listes déjà triées.`,
  b:[
    {code:`void fusionner(int *t, int *tmp, size_t g, size_t m, size_t d) {
    size_t i = g, j = m, k = g;
    while (i < m && j < d) {
        if (t[i] <= t[j]) tmp[k++] = t[i++];   /* <= : stable */
        else tmp[k++] = t[j++];
    }
    while (i < m) tmp[k++] = t[i++];           /* restes */
    while (j < d) tmp[k++] = t[j++];
    for (k = g; k < d; ++k) t[k] = tmp[k];
}

void tri_fusion_rec(int *t, int *tmp, size_t g, size_t d) {
    if (d - g <= 1) return;                    /* 0 ou 1 element */
    size_t m = g + (d - g) / 2;
    tri_fusion_rec(t, tmp, g, m);
    tri_fusion_rec(t, tmp, m, d);
    fusionner(t, tmp, g, m, d);
}`,lang:'C'},
    {intu:R`Fusionner, c'est avoir deux paquets de cartes triés face visible : on prend toujours la plus petite des deux du dessus. Un seul passage suffit.`},
    {ex:['5 2 4 1',[R`On coupe : {{5 2 | 4 1}}, puis {{5 | 2 | 4 | 1}}.`,R`On fusionne : {{2 5 | 1 4}}, puis {{1 2 4 5}}.`]]},
    {def:['Coût',R`$\log_2n$ niveaux, et $n$ éléments fusionnés par niveau : $\Theta(n\log n)$, **toujours**. En échange : un tampon de $n$ cases.`]},
    {tbl:{txt:1,h:['Tri','Meilleur','Pire','Mémoire','Stable'],r:[['Bulles (optimisé)','$\\Theta(n)$','$\\Theta(n^2)$','$\\Theta(1)$','oui'],['Sélection','$\\Theta(n^2)$','$\\Theta(n^2)$','$\\Theta(1)$','**non**'],['Insertion','$\\Theta(n)$','$\\Theta(n^2)$','$\\Theta(1)$','oui'],['Fusion','$\\Theta(n\\log n)$','$\\Theta(n\\log n)$','$\\Theta(n)$','oui'],['Rapide (ouverture)','$\\Theta(n\\log n)$','$\\Theta(n^2)$','pile','non en général']]}},
    {h:'Avant le partiel'},
    {steps:[['Écrire sur papier, sans machine',R`{{inserer_tete}}, {{supprimer_queue}}, {{inverser_liste}}, la dichotomie, le tri par insertion.`],['Tracer','Un exercice de pointeurs et un tri, avec un tableau propre.'],['Donner le coût','De chaque fonction que tu écris, en une ligne.'],['Relire','Point-virgules, cas vide, free, bornes.']]}
  ],
  q:[[R`Pourquoi {{<=}} et pas {{<}} dans la fusion ?`,R`En cas d'égalité, on prend d'abord l'élément de gauche : l'ordre d'origine est gardé, le tri est stable.`]],
  td:'rubrique « Tris »' }
];
var CA={id:'bases',label:'Bases du C',short:'Bases',home:'cours-bases',EX:LA,GROUPS:[{n:1,short:'Partie 1',title:'Écrire un programme',hero:'#0f766e'},{n:2,short:'Partie 2',title:'Fonctions et portée',hero:'#1d4ed8'},{n:3,short:'Partie 3',title:'Compiler et organiser',hero:'#4338ca'},{n:4,short:'Partie 4',title:'Tableaux',hero:'#0e7490'},{n:5,short:'Partie 5',title:'Pointeurs',hero:'#7c3aed'}],kicker:'Partie I',title:'Le cours de C : les bases',sub:'Du premier programme aux pointeurs. Tous les programmes ont été compilés et exécutés. Si les pointeurs te bloquent, va directement à la leçon 11.'};
var CB={id:'algo',label:'Structures et algorithmes',short:'Algo',home:'cours-algo',EX:LB,GROUPS:[{n:6,short:'Partie 1',title:'Mémoire et structures',hero:'#0e7490'},{n:7,short:'Partie 2',title:'Listes, piles, files',hero:'#be123c'},{n:8,short:'Partie 3',title:'Complexité, récursivité, recherche',hero:'#15803d'},{n:9,short:'Partie 4',title:'Les tris',hero:'#c2410c'}],kicker:'Partie II',title:'Le cours de C : structures et algorithmes',sub:'Listes chaînées, piles, files, complexité, récursivité, dichotomie et tris. Manipule les animations avant de lire le code.'};
[LA,LB].forEach(L=>L.forEach((e,i)=>{e.num=i+1;}));
window.CHAPTERS=[CA,CB];window.LSKEY='c-cours-v1';window.BRAND='Programmation C · Cours';
