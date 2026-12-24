# 转置与置换矩阵

## 一句话定义

转置把矩阵的行列互换，置换矩阵用矩阵乘法完成行或列的重排。

## 核心公式

$$
(A^T)_{ij} = A_{ji},
\qquad
(AB)^T = B^T A^T,
\qquad
(A^{-1})^T = (A^T)^{-1}
$$

$$
A^T = A \quad (\text{对称矩阵}),\qquad
A^T A\enspace\text{必为对称：}\enspace(A^TA)^T = A^T A
$$

$$
P^T = P^{-1},
\qquad
P A = L U
$$

## 推导与说明

**乘积的转置顺序颠倒。** 比较两个矩阵在第 $i$ 行、第 $j$ 列的元素，可得

$$
\big((AB)^T\big)_{ij}=(AB)_{ji}
=\sum_k a_{jk}b_{ki}
=\sum_k (B^T)_{ik}(A^T)_{kj}
=(B^TA^T)_{ij}.
$$

特别地， $(Ax)^T=x^TA^T$ 把矩阵作用在列向量上的计算改写成了行向量右乘。

**逆与转置可交换。** 由 $AA^{-1}=I$ 取转置： $(A^{-1})^T A^T = I$，故 $(A^T)^{-1} = (A^{-1})^T$。

**对称矩阵。** 满足 $A^T=A$ 的矩阵称为对称矩阵。注意 $A^TA$ 无论 $A$ 形状如何总是方阵且对称，这一性质是[投影](projections.md)与[最小二乘](least-squares.md)中正规方程的基础。

**置换矩阵。** 单位矩阵经行交换得到置换矩阵 $P$。每行每列恰有一个 $1$，其余元素为零，因此 $n$ 阶置换矩阵共有 $n!$ 个。由 $P^TP=I$ 可得 $P^{-1}=P^T$。在[带行交换的 LU 分解](lu-decomposition.md)中，把消元途中按顺序执行的行交换合成 $P$，得到 $PA=LU$。

## 例题与检验

下列 $P$ 把三行按第 $2,3,1$ 行的顺序重排。

$$
A=\begin{pmatrix}1&2 \cr 3&4 \cr 5&6\end{pmatrix},\quad
P=\begin{pmatrix}0&1&0 \cr 0&0&1 \cr 1&0&0\end{pmatrix},\quad
PA=\begin{pmatrix}3&4 \cr 5&6 \cr 1&2\end{pmatrix}.
$$

用 $P^T$ 从左乘可恢复原行顺序。该置换满足 $P^TP=I_3$，且 $P^T\ne P$。

## 逻辑依赖

- **主要前置** [矩阵乘法与逆矩阵](matrix-multiplication-and-inverses.md)
- **其他前置** [LU分解](lu-decomposition.md)

## 后续概念

- [四个基本子空间](four-fundamental-subspaces.md)
- [行列式](determinants.md)

## 简要总结

转置把“列”的运算翻译成“行”的运算，让行空间 $C(A^T)$ 进入视野，是[四个基本子空间](four-fundamental-subspaces.md)的入口；置换矩阵则补齐了 LU 分解的最后一块拼图，并在[行列式](determinants.md)的交换规则中出现。

## 课程资料

MIT OCW 18.06 [第 5 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-5-transposes-permutations-spaces-r-n/)
