# 左逆、右逆与伪逆

## 一句话定义

矩阵有左逆当且仅当满列秩，有右逆当且仅当满行秩。任意矩阵都有唯一的 Moore–Penrose 伪逆，它给出欧氏范数最小的最小二乘解。

## 核心公式

$$
A_{\text{left}}^{-1} = (A^T A)^{-1} A^T
\qquad (r=n,\enspace A_{\text{left}}^{-1}A=I_n)
$$

$$
A_{\text{right}}^{-1} = A^T (A A^T)^{-1}
\qquad (r=m,\enspace AA_{\text{right}}^{-1}=I_m)
$$

$$
A^+ = V \Sigma^+ U^T,
\qquad
\Sigma^+\in\mathbb R^{n\times m},\quad
(\Sigma^+)_{ii}=\frac{1}{\sigma_i}\enspace(1\le i\le r)
$$

$$
x^+ = A^+ b
\qquad (\text{最小二乘问题的最小范数解})
$$

## 推导与说明

**单侧逆。** 若 $A\in\mathbb R^{m\times n}$ 满列秩，则 $A^TA$ 可逆， $(A^TA)^{-1}A^T$ 是一个左逆，乘在 $A$ 左边得到 $I_n$。反过来，若 $LA=I_n$，则 $Ax=0$ 蕴含 $x=0$，故 $A$ 满列秩。若 $A$ 满行秩，则 $A^T(AA^T)^{-1}$ 是一个右逆。若 $AR=I_m$，每个 $b$ 都可写成 $A(Rb)$，故 $A$ 满行秩。矩形矩阵的单侧逆通常有无穷多个。

**从 SVD 构造。** $\Sigma^+$ 与 $\Sigma^T$ 同形。把 $\Sigma$ 的正对角元取倒数放在相应位置，其余元素为零。所得 $A^+=V\Sigma^+U^T$ 唯一满足四个 Moore–Penrose 条件

$$
AA^+A=A,\quad A^+AA^+=A^+,\quad (AA^+)^T=AA^+,\quad (A^+A)^T=A^+A.
$$

其中 $AA^+$ 是到 $C(A)$ 的正交投影， $A^+A$ 是到行空间的正交投影。若 $B$ 也满足四个条件，则 $AB$ 同样是到 $C(A)$ 的正交投影，因为 $AB$ 对称、幂等，且 $ABA=A$。类似地， $BA$ 对称、幂等，且 $N(BA)=N(A)$，所以 $BA$ 投影到行空间。由 $BAB=B$， $Bb$ 属于行空间，而 $A(Bb)=ABb$ 已由列空间投影确定。 $A$ 在行空间上的限制是单射，故 $Bb=A^+b$ 对每个 $b$ 成立。

满列秩和满行秩时， $A^+$ 分别等于上面的左逆和右逆。方阵可逆时，两式都等于 $A^{-1}$。

**最小二乘与最小范数。** $x^+=A^+b$ 是行空间中的向量，且 $Ax^+=AA^+b$ 是拟合值。所有最小二乘解都可写成 $x^++z$，其中 $z\in N(A)$。两项正交， $\lVert x^++z\rVert^2=\lVert x^+\rVert^2+\lVert z\rVert^2$，所以 $z=0$ 时取得唯一的最小范数解。若 $Ax=b$ 有解，最小残差为零。实际浮点计算中应根据问题尺度选择判定奇异值为零的阈值，因为很小的正奇异值取倒数会放大误差。

## 例题与检验

取右端 $b=(1,0)^T$，系数矩阵为

$$
A=\begin{pmatrix}1&2 \cr 2&4\end{pmatrix}.
$$

令 $q=(1,2)^T/\sqrt5$，则 $A=5qq^T$，所以 $A^+=A/25$， $x^+=(1,2)^T/25$。拟合值为 $(1,2)^T/5$，残差 $(4,-2)^T/5$ 与列空间正交。加上任意非零的 $t(-2,1)^T$ 会保持拟合值，但增加解的平方范数。

## 逻辑依赖

- **主要前置** [四个基本子空间](four-fundamental-subspaces.md)
- **其他前置** [最小二乘](least-squares.md)、[奇异值分解](singular-value-decomposition.md)

## 后续概念

- 无

## 简要总结

伪逆先把右端投影到列空间，再在行空间中找对应的输入。这一个输入同时实现最小残差和最小范数。

## 课程资料

MIT OCW 18.06 [第 33 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-33-left-and-right-inverses-pseudoinverse/)
