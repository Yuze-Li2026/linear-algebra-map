# 列空间与零空间

## 一句话定义

列空间 $C(A)$ 是矩阵列向量张成的子空间（ $A$ 能“到达”的地方），零空间 $N(A)$ 是齐次方程 $Ax=0$ 的全部解（被 $A$ “压成零”的地方），二者是理解 $Ax=b$ 的两把钥匙。

## 核心公式

$$
C(A) = \lbrace\thinspace x_1 a_1 + \cdots + x_n a_n \mid x \in \mathbb{R}^n \thinspace\rbrace \subseteq \mathbb{R}^m
$$

$$
N(A) = \lbrace\thinspace x \in \mathbb{R}^n \mid A x = 0 \thinspace\rbrace \subseteq \mathbb{R}^n
$$

$$
r = \text{rank}(A) = \text{主元列个数},\qquad
\text{特殊解个数} = n - r
$$

## 推导与说明

**列空间与主元列。** 用[高斯消元](gaussian-elimination.md)确定主元列的编号，再到原矩阵 $A$ 取这些列作为 $C(A)$ 的基。若 $R=EA$ 且 $E$ 可逆， $Rx=0$ 与 $Ax=0$ 等价，所以同一组列之间的线性关系保留。直接取 $R$ 的主元列，得到的是 $C(R)$ 的基，而 $C(R)=E\thinspace C(A)$。两个列空间的维数都等于主元个数 $r$。

**零空间与特殊解。** 消元后，每种自由变量的取值都对应唯一一组主元变量。在自由变量中逐次选一个取 $1$，其余取 $0$，得到 $n-r$ 个特殊解。它们的自由坐标是标准基向量，所以特殊解线性无关。任意齐次解都可按自己的自由坐标把这些特殊解线性组合起来，因此

$$
N(A)=\operatorname{span}\lbrace s_1,\ldots,s_{n-r}\rbrace.
$$

零空间是 $\mathbb{R}^n$ 的子空间：若 $Ax=0$ 且 $Ax'=0$，则 $A(x+x')=0$。当 $b\ne0$ 且方程相容时，解集是由某个特解平移得到的仿射子空间。

## 例题与检验

对

$$
A = \begin{pmatrix} 1 & 1 & 2 & 3 \cr 2 & 2 & 8 & 10 \cr 3 & 3 & 10 & 13 \end{pmatrix}
$$

行最简形的非零行依次为 $(1,1,0,1)$ 和 $(0,0,1,1)$。主元列为 $1,3$，自由列为 $2,4$，故原矩阵中的 $(1,2,3)^T,(2,8,10)^T$ 构成列空间的基。由 $x_1=-x_2-x_4$、 $x_3=-x_4$，得到 $s_1=(-1,1,0,0)^T,\enspace s_2=(-1,0,-1,1)^T$，故 $N(A)$ 的维数是 $2$， $C(A)$ 的维数是 $2$（ $r=2$）。将两个特殊解代回 $A$ 可得到零向量。

## 逻辑依赖

- **主要前置** [向量空间与子空间](vector-spaces-and-subspaces.md)
- **其他前置** [高斯消元](gaussian-elimination.md)

## 后续概念

- [解的结构与秩](complete-solution-and-rank.md)
- [线性无关、基与维数](independence-basis-and-dimension.md)
- [四个基本子空间](four-fundamental-subspaces.md)
- [线性变换](linear-transformations.md)

## 简要总结

列空间判断指定右端能否由列向量组合出来。零空间给出所有使 $Ax$ 保持不变的增量方向。

## 课程资料

MIT OCW 18.06 [第 6 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-6-column-space-and-nullspace/)
