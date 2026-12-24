# 线性方程组的几何

## 一句话定义

线性方程组 $Ax=b$ 有两种读法。行图像把解看成各行约束的交集，列图像把右端 $b$ 看成矩阵列向量的线性组合。

## 核心公式

$$
\begin{aligned}
a_{11}x_1 + a_{12}x_2 &= b_1 \cr
a_{21}x_1 + a_{22}x_2 &= b_2
\end{aligned}
\qquad\Longleftrightarrow\qquad
A x = b
$$

$$
x_1 a_1 + x_2 a_2 = b,
\qquad
a_1 = \begin{pmatrix} a_{11} \cr a_{21} \end{pmatrix},\quad
a_2 = \begin{pmatrix} a_{12} \cr a_{22} \end{pmatrix}
$$

## 推导与说明

**行图像。** 对 $A\in\mathbb R^{m\times n}$，未知量 $x$ 位于 $\mathbb R^n$。第 $i$ 行给出一个约束：非零系数行确定一个超平面，零系数行给出恒等式 $0=0$ 或矛盾 $0=b_i$。所有约束的公共部分就是解集。

**列图像。** 记 $A$ 的第 $j$ 列为 $a_j\in\mathbb R^m$。求 $Ax=b$ 就是在 $\mathbb R^m$ 中找系数 $x_j$ 使 $\sum_j x_j a_j=b$，所以有解等价于 $b\in\operatorname{span}(a_1,\ldots,a_n)$。这个张成集合就是[列空间与零空间](column-space-and-nullspace.md)中的列空间。

## 例题与检验

方程 $x+2y=3$ 与 $2x-y=1$ 的两条直线相交于 $(1,1)$。从列图像验证， $(1,2)^T+(2,-1)^T=(3,1)^T$。

改用两行分别为 $(1,2)$ 和 $(2,4)$ 的系数矩阵时，两列都在 $\operatorname{span}\lbrace(1,2)^T\rbrace$ 中。右端 $(3,6)^T$ 在这条直线上，有无穷多组解 $x=3-2y$。右端 $(3,7)^T$ 离开这条直线，两条行约束平行且无交点。

## 逻辑依赖

- 起点

## 后续概念

- [高斯消元](gaussian-elimination.md)
- [矩阵乘法与逆矩阵](matrix-multiplication-and-inverses.md)
- [向量空间与子空间](vector-spaces-and-subspaces.md)

## 简要总结

行图像看约束如何相交，列图像看右端能否用列组合出来。[高斯消元](gaussian-elimination.md)把这两种等价描述变成求解步骤。

## 课程资料

MIT OCW 18.06 [第 1 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/)
