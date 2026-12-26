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
