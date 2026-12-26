window.FORM=[
  {t:'Univariée', c:'#0f766e', r:[
    R`$\bar x=\frac1n\sum n_ix_i$ ; $s^2=\frac1n\sum n_ix_i^2-\bar x^2$ ; médiane, $Q_1$, $Q_3$ ; IQR $=Q_3-Q_1$. Atypique : hors de $[Q_1-1{,}5\,\text{IQR};\,Q_3+1{,}5\,\text{IQR}]$.`,
    R`$y=ax+b$ : $\bar y=a\bar x+b$, $s_y=|a|s_x$. Classes : centres $c_i$ ; histogramme en densité $\frac{n_i}{\text{amplitude}}$. var() et sd() de R sont en $n-1$.`]},
  {t:'Quantitatif × quantitatif', c:'#1d4ed8', r:[
    R`$c_{xy}=\frac1n\sum x_iy_i-\bar x\bar y$ ; $r=\frac{c_{xy}}{s_xs_y}$ ; $\hat a=\frac{c_{xy}}{s_x^2}$ ; $\hat b=\bar y-\hat a\bar x$.`,
    R`$s_y^2=s_{\hat y}^2+s_e^2$, $R^2=r^2$. Résidus standardisés dans $[-2;2]$, sans forme. Courbe en puissance : $\ln y=\ln A+b\ln x$.`]},
  {t:'Quantitatif × qualitatif', c:'#7c3aed', r:[
    R`$s^2=\underbrace{\frac1n\sum n_k(\bar y_k-\bar y)^2}_{\text{inter}}+\underbrace{\frac1n\sum n_ks_k^2}_{\text{intra}}$ ; $\eta^2=\frac{\text{inter}}{s^2}\in[0,1]$. Graphique : boxplot(y ~ x).`]},
  {t:'Qualitatif × qualitatif', c:'#c2410c', r:[
    R`Profils : prop.table(tab,1) et prop.table(tab,2), à comparer aux profils moyens. $t_{ij}=\frac{n_{i\cdot}n_{\cdot j}}{n}$ ; $\chi^2=\sum\frac{(n_{ij}-t_{ij})^2}{t_{ij}}$ ; ddl $=(k-1)(l-1)$.`,
    R`Seuils : 3,84 (1) ; 5,99 (2) ; 7,82 (3) ; 9,49 (4) ; 11,07 (5) ; 12,59 (6). Effectifs théoriques $\ge5$, sinon regrouper.`]},
  {t:'ACP', c:'#0e7490', r:[
    R`Axes = vecteurs propres de la matrice des corrélations ; $\text{Var}(c_k)=\lambda_k$ ; ACP normée : $\sum\lambda=p$. Garder les axes avant le coude ou jusqu'à 70–80 % cumulés.`,
    R`Cercle : coordonnée = $r(X_j,c_k)$ ; n'interpréter que les flèches proches du cercle ; angle aigu = corrélées, opposées = corrélées négativement, droit = non corrélées.`,
    R`Individus : cos2 (qualité), contrib (moyenne $\frac{100}n$ %). Supplémentaires : quanti.sup, quali.sup, ind.sup (ne construisent pas les axes).`]},
  {t:'Clustering', c:'#15803d', r:[
    R`$I_{\text{tot}}=I_{\text{inter}}+I_{\text{intra}}$, $R^2=\frac{I_{\text{inter}}}{I_{\text{tot}}}$ ; choisir $k$ au coude. k-means : dépend de l'initialisation (nstart), classes rondes, isole les atypiques. CAH : dendrogramme, couper sur les grandes branches ; Ward (compact) ou lien minimum (formes allongées).`]},
  {t:'R : les commandes de l\'examen', c:'#334155', r:[
    R`read.table(f, header=TRUE, sep=";", dec=",", row.names=1) ; dim, str, summary ; as.factor ; subset ; table, prop.table, addmargins ; boxplot(y ~ x) ; plot, cor, lm, summary(m)\$r.squared, rstandard, predict ; chisq.test.`,
    R`PCA(X, quanti.sup=, quali.sup=, ind.sup=, ncp=) ; res\$eig, res\$var\$coord / cos2 / contrib, res\$ind\$… ; plot(res, choix="var") ; kmeans(X, k, nstart=20) ; hclust(dist(X), "ward.D2"), cutree.`]}
];
