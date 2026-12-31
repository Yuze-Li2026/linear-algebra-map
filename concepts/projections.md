# 投影

## 一句话定义

正交投影是把向量 $b$ “垂直放下”到子空间上得到最近点 $p$：误差 $e=b-p$ 与子空间垂直，投影矩阵 $P$ 满足 $P^2=P$ 且 $P^T=P$。

## 核心公式

$$
p = a \frac{a^T b}{a^T a},
\qquad
P = \frac{a a^T}{a^T a}
\qquad (\text{向由 }a\ne0\text{ 张成的直线投影})
$$

$$
P = A (A^T A)^{-1} A^T,
\qquad
p = P b
\qquad (\text{假设 }A\text{ 列满秩})
$$

$$
P^2 = P,
\qquad
P^T = P
$$

## 推导与说明

**向直线投影。** 求 $b$ 在过 $a$ 的直线上的投影：设 $p = a\hat{x}$，由误差 $e=b-p$ 垂直于 $a$ 得 $a^T(b-a\hat{x})=0$，解得 $\hat{x} = \frac{a^T b}{a^T a}$，于是

$$
p = a\thinspace\frac{a^T b}{a^T a} = \underbrace{\frac{a a^T}{a^T a}}_{P}\thinspace b
$$

$P$ 的秩为 $1$。它固定直线上的所有向量，并把与直线正交的向量映成零。只有非零的方向向量才是特征向量，因此对位于 $\mathbb R^1$ 中的整条直线做投影时， $P$ 只有特征值 $1$。

**向子空间投影。** 设 $a_1,\dots,a_n$ 是子空间 $V$ 的基（排成矩阵 $A$ 的列，列无关），要求 $p=A\hat{x}$ 使 $e=b-p$ 与 $V$ 的每个基向量正交： $A^T(b-A\hat{x})=0$，即

$$
A^T A \hat{x} = A^T b
\qquad (\text{正规方程})
$$

$A$ 列无关时 $A^TA$ 可逆（ $A^TA x=0 \Rightarrow x^T A^T A x = \lVert Ax\rVert^2 = 0 \Rightarrow Ax=0 \Rightarrow x=0$），故 $\hat{x}=(A^TA)^{-1}A^Tb$，投影矩阵 $P=A(A^TA)^{-1}A^T$。

**最近点与任意基。** 对任意 $w\in V$，勾股定理给出 $\lVert b-w\rVert^2=\lVert b-p\rVert^2+\lVert p-w\rVert^2$，所以最近点 $p$ 唯一。若 $Q$ 的列是 $V$ 的标准正交基，则 $P=QQ^T$。对于任意生成矩阵 $A$，包括秩亏矩阵，可用其列空间的一组基，或用[左逆、右逆与伪逆](left-right-and-pseudoinverse.md)给出的 $P=AA^+$。对零子空间取 $P=0$。

**正交投影的刻画。** 投影固定子空间内的向量，所以 $P^2=P$。由 $P=QQ^T$ 可见 $P^T=P$。反过来，若 $P$ 同时满足这两个条件，则 $Pb\in C(P)$，且对任意 $Py\in C(P)$ 有 $(Py)^T(b-Pb)=y^T(P-P^2)b=0$，因此 $Pb$ 就是到 $C(P)$ 的正交投影。

## 例题与检验

把 $b=(3,1)^T$ 投影到由 $a=(1,1)^T$ 张成的直线上，得 $p=a(4/2)=(2,2)^T$。残差 $(1,-1)^T$ 与 $a$ 的点积为零。用下面的投影矩阵还能验证 $Pb=p$ 及 $Pp=p$。

$$
P=\frac12\begin{pmatrix}1&1 \cr 1&1\end{pmatrix}.
$$

## 逻辑依赖

- **主要前置** [正交性](orthogonality.md)
- **其他前置** [线性无关、基与维数](independence-basis-and-dimension.md)

## 后续概念

- [最小二乘](least-squares.md)
- [Gram-Schmidt正交化与QR分解](gram-schmidt-and-qr.md)
- [对称矩阵与谱定理](symmetric-matrices-and-spectral-theorem.md)

## 简要总结

投影回答“空间外一点离空间内哪点最近”，答案由垂直条件唯一确定。它是[最小二乘](least-squares.md)（拟合数据）与 [Gram-Schmidt正交化与QR分解](gram-schmidt-and-qr.md)（逐段投影）的公共引擎，投影矩阵本身则是[特征值与特征向量](eigenvalues-and-eigenvectors.md)中最有几何感的例子。

## 课程资料

MIT OCW 18.06 [第 15 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-15-projections-onto-subspaces/)、[第 16 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/)
