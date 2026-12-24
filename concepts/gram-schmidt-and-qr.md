# Gram-Schmidt正交化与QR分解

## 一句话定义

Gram–Schmidt 从每个向量减去它在已有方向上的投影，再单位化。对满列秩矩阵 $A$，这给出薄 QR 分解 $A=QR$，其中 $Q$ 的列标准正交， $R$ 为上三角矩阵。

## 核心公式

$$
q_1 = \frac{a_1}{\lVert a_1\rVert},
\qquad
B = a_2 - (q_1^T a_2)\thinspace q_1,
\qquad
q_2 = \frac{B}{\lVert B\rVert}
$$

$$
A = Q R,
\qquad
Q^T Q = I,
\qquad
R = Q^T A
$$

$$
R\hat{x} = Q^T b
\qquad (\text{用 QR 解最小二乘})
$$

## 推导与说明

**逐步正交化。** 第一向量直接取 $q_1=a_1/\lVert a_1\rVert$。第二步把 $a_2$ 在 $q_1$ 方向上的投影减掉（见[投影](projections.md)）： $B = a_2 - (q_1^Ta_2)q_1$，则 $B\perp q_1$，单位化得 $q_2$。第三步减掉 $q_1,q_2$ 两个方向上的投影： $C = a_3 - (q_1^Ta_3)q_1 - (q_2^Ta_3)q_2$，得 $q_3$。每一步都保持 span 不变： $\text{span}(q_1,\dots,q_k)=\text{span}(a_1,\dots,a_k)$，这是“正交化但不改子空间”的关键。

**QR 分解。** 反向把 $a$ 用 $q$ 表出：

$$
a_1 = r_{11}q_1,\quad
a_2 = r_{12}q_1 + r_{22}q_2,\quad
a_3 = r_{13}q_1 + r_{23}q_2 + r_{33}q_3
$$

即 $A=QR$，其中 $R$ 上三角（第 $j$ 个 $a$ 只用到前 $j$ 个 $q$），第 $j$ 步残量为 $z_j=a_j-\sum_{i\lt j}(q_i^Ta_j)q_i$，所以 $r_{jj}=\lVert z_j\rVert\gt 0$。若 $A$ 为 $m\times n$，薄分解中 $Q$ 为 $m\times n$、 $R$ 为 $n\times n$。 $Q^TQ=I_n$，而 $QQ^T$ 是列空间的正交投影。由此 $R=Q^TA$。

**QR 解最小二乘。** 把[最小二乘](least-squares.md)的正规方程换成 $A\hat{x}=p$ 的投影形式： $Q^TA\hat{x}=Q^Tb$，即 $R\hat{x}=Q^Tb$。 $R$ 上三角，回代即可，且不需要构造条件数差的 $A^TA$，数值上更稳定。 $Q^Tb$ 给出 $b$ 在列空间上的投影坐标。浮点计算中，经典 Gram–Schmidt 可能损失正交性；改进 Gram–Schmidt 逐次更新残量，通用的稠密 QR 通常用 Householder 反射。若残量恰为零，该列已被此前方向张成，不能单位化。

## 例题与检验

令 $a_1=(1,1,0)^T$、 $a_2=(1,0,1)^T$。先得到 $q_1=(1,1,0)^T/\sqrt2$，再由残量 $(1/2,-1/2,1)^T$ 得到 $q_2=(1,-1,2)^T/\sqrt6$。由两列在正交基下的坐标得到

$$
R=\begin{pmatrix}\sqrt2&1/\sqrt2 \cr 0&\sqrt6/2\end{pmatrix}.
$$

检查 $q_1^Tq_2=0$，再乘回 $QR$ 即可恢复 $A$ 的两列。

## 逻辑依赖

- **主要前置** [正交性](orthogonality.md)
- **其他前置** [投影](projections.md)

## 后续概念

- [傅里叶级数与正交基](fourier-series-and-orthogonal-bases.md)
- [奇异值分解](singular-value-decomposition.md)

## 简要总结

Gram-Schmidt 把“任意基”改造成“正交基”，QR 是它的矩阵形式。正交基让系数独立、计算稳定，因而 QR 是数值线性代数的主力分解，也是[傅里叶级数与正交基](fourier-series-and-orthogonal-bases.md)（函数空间的正交化）与[奇异值分解](singular-value-decomposition.md)（正交的 $U,V$）的直接铺垫。

## 课程资料

MIT OCW 18.06 [第 17 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-17-orthogonal-matrices-and-gram-schmidt/)
