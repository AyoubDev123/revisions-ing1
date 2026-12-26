window.FORM=[
  {t:'Simplexe (méthode des tableaux)', c:'#1d4ed8', r:[
    R`Forme standard : une variable d'écart $y_i\ge0$ par contrainte $\le$. Une contrainte $\ge$ : multiplier par $-1$.`,
    R`Entrante : plus grand coefficient **positif** de la ligne $f$. Sortante : plus petit ratio $\frac{\text{SM}}{a}$ avec $a>0$. Stop : plus aucun coefficient $>0$ sur la ligne $f$. **Valeur = $-$(SM de $f$).**`,
    R`Optima multiples : $0$ sous une variable hors base. Non borné : colonne entrante sans coefficient $>0$. SM négatif : deux phases ($\max-\delta$, premier pivot sur $\delta$ dans la ligne du SM minimal).`]},
  {t:'Dualité', c:'#c2410c', r:[
    R`$(P)\ \max c^\top x,\ Ax\le b,\ x\ge0\ \longleftrightarrow\ (D)\ \min b^\top u,\ A^\top u\ge c,\ u\ge0$. À l'optimum : $c^\top x^*=b^\top u^*$.`,
    R`Lire le dual : $u_i=-(\text{coefficient de }y_i\text{ sur la ligne }f\text{ finale})$. Complémentarité : $x_j>0\Rightarrow$ contrainte duale $j$ saturée ; contrainte primale non saturée $\Rightarrow u_i=0$.`]},
  {t:'Nombres entiers', c:'#0e7490', r:[
    R`Gomory : ligne de la variable de plus grande partie fractionnaire ; nouvelle ligne $-\{a_{jk}\}$, SM $-\{b_j\}$ ; entrante : $\min\frac{\text{coef. }f}{\text{coef. négatif}}$. Rappel : $\{-\frac13\}=\frac23$.`,
    R`Branch and bound : $x_i\le\lfloor\bar x_i\rfloor$ ou $x_i\ge\lfloor\bar x_i\rfloor+1$ ; élaguer si infaisable ou valeur relaxée $\le$ meilleur entier.`]},
  {t:'Convexité et sans contraintes', c:'#6d28d9', r:[
    R`Quadratique $\frac12x^\top Ax+b^\top x+c$ : $\nabla f=Ax+b$, $\nabla^2f=A$. En 2D : $A\succ0\iff a_{11}>0$ et $\det A>0$. Si $A\succ0$ : min unique en $A\hat x=-b$.`,
    R`$f$ convexe $\iff\nabla^2f\succeq0$. Somme positive de convexes : convexe. $g$ convexe croissante, $f$ convexe : $g\circ f$ convexe.`,
    R`Point critique $\nabla f=0$. En 2D : $\det H>0,\ \partial^2_{11}f>0$ : min local ; $\det H>0,\ \partial^2_{11}f<0$ : max local ; $\det H<0$ : selle ; $\det H=0$ : étude directe. $f$ convexe : point critique = min global.`]},
  {t:'Lagrange et KKT', c:'#be123c', r:[
    R`Égalités : $L=f+\sum\lambda_ih_i$ ; $\nabla_xL=0$, $h=0$. Régulier : $\nabla h_i$ indépendants. 2nd ordre : signe de $y^\top\nabla^2_{xx}Ly$ pour $y\in T=\ker\nabla h^\top$.`,
    R`Inégalités ($\min$, $g_i\le0$) : $\nabla f+\sum\lambda_i\nabla g_i=0$, $\lambda_i\ge0$, $\lambda_ig_i=0$. Cône tangent : $\nabla g_i^\top y\le0$ ($i$ saturées).`,
    R`$f$ et $g_i$ convexes + KKT $\Rightarrow$ minimum **global**. Sinon : $y^\top\nabla^2_{xx}Ly>0$ sur $T^+$ (saturées avec $\lambda_i>0$) $\Rightarrow$ minimum local.`]}
];
