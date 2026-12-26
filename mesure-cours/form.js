window.FORM = [
  {t:'Mesures usuelles', c:'#0f766e', r:[
    R`$\delta_a(A)=\ind_A(a)$ ; $\mu_c(A)=\mathrm{card}(A)$ ; $\big(\sum p_x\delta_x\big)(A)=\sum_{x\in A}p_x$.`,
    R`$\lambda([a,b])=b-a$ ; $\lambda(\{a\})=0$ ; $\lambda(\text{dénombrable})=0$ ; $\lambda(\text{droite de }\R^2)=0$.`,
    R`Continuité : $\mu(\bigcup\uparrow A_n)=\lim\mu(A_n)$ ; $\mu(\bigcap\downarrow A_n)=\lim\mu(A_n)$ si $\mu(A_0)<\infty$. Boole : $\mu(\bigcup A_n)\le\sum\mu(A_n)$.`]},
  {t:'Montrer qu\'une fonction est mesurable', c:'#1d4ed8', r:[
    R`Continue $\Rightarrow$ borélienne. Somme, produit, quotient, $|f|$, sup, inf, composée de mesurables : mesurable.`,
    R`Limite simple (et sup, inf, lim sup, lim inf) d'une suite de mesurables : mesurable. $\ind_A$ mesurable $\iff A\in\cA$.`,
    R`Pour $f$ réelle : il suffit que $\{f\le a\}\in\cA$ pour tout $a$. Ensembles $\{f<g\}$, $\{f=g\}$ : passer par $g-f$.`]},
  {t:'Intégrales usuelles', c:'#c2410c', r:[
    R`$\int f\,d\delta_a=f(a)$ ; $\int f\,d\mu_c=\sum_nf(n)$ ; $\int f\,d\big(\sum p_x\delta_x\big)=\sum p_xf(x)$.`,
    R`$\int f\,d(\mu_1+\mu_2)=\int f\,d\mu_1+\int f\,d\mu_2$ ; $\int g\,d(f\cdot\mu)=\int gf\,d\mu$ ; $\int g\,d\mu_T=\int g\circ T\,d\mu$.`,
    R`$f$ continue sur $[a,b]$ : $\int_{[a,b]}f\,d\lambda=\int_a^bf(x)\,dx$. Sur $\R$ : convergence **absolue** exigée.`]},
  {t:'Les trois théorèmes : lim et ∫', c:'#6d28d9', r:[
    R`**Convergence monotone** : $f_n\ge0$ **croissantes** $\Rightarrow\lim\int f_n=\int\lim f_n$. Séries : $\int\sum f_n=\sum\int f_n$ si $f_n\ge0$.`,
    R`**Fatou** : $f_n\ge0\Rightarrow\int\liminf f_n\le\liminf\int f_n$.`,
    R`**Convergence dominée** : $f_n\to f$ p.p. et $|f_n|\le g$ avec $g$ intégrable **indépendante de $n$** $\Rightarrow\lim\int f_n=\int f$.`]},
  {t:'Réflexes « presque partout »', c:'#be123c', r:[
    R`$f=g$ p.p. $\Rightarrow\int f=\int g$. $f\ge0$ et $\int f=0\Rightarrow f=0$ p.p. $\int f<\infty\Rightarrow f<\infty$ p.p.`,
    R`$f$ intégrable $\iff\int|f|<\infty$, et alors $\int f=\int f^+-\int f^-$ et $\left|\int f\right|\le\int|f|$.`,
    R`Les ensembles négligeables dépendent de la mesure : pour $\delta_0$, $\{0\}$ pèse 1.`]}
];