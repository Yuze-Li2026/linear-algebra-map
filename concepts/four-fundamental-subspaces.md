# 四个基本子空间

## 一句话定义

对 $A\in\mathbb R^{m\times n}$，行空间与零空间在 $\mathbb R^n$ 中正交互补，列空间与左零空间在 $\mathbb R^m$ 中正交互补。

## 核心公式

$$
\mathbb{R}^n = C(A^T) \oplus N(A),
\qquad
\mathbb{R}^m = C(A) \oplus N(A^T)
$$

$$
\dim C(A) = \dim C(A^T) = r,
\qquad
\dim N(A) = n - r,
\qquad
\dim N(A^T) = m - r
$$

$$
A^T y = 0 \iff y \perp C(A)
$$

## 推导与说明

**四个空间的维数。** 行空间 $C(A^T)$ 是 $A^T$ 的列空间，即 $A$ 的行向量张成的空间。消元不改变行空间（行变换是行的线性组合），且行阶梯形的非零行构成其基，故 $\dim C(A^T)=r$。[列空间与零空间](column-space-and-nullspace.md)给出 $\dim C(A)=r$、 $\dim N(A)=n-r$；对 $A^T$ 应用同一定理（ $A^T$ 是 $n\times m$、秩 $r$）得 $\dim N(A^T)=m-r$。四个维数两两配对： $\mathbb{R}^n$ 被分成维数 $r$ 与 $n-r$ 的两块， $\mathbb{R}^m$ 被分成 $r$ 与 $m-r$ 的两块。

**正交性。** $y\in N(A^T)$ 即 $A^Ty=0$，其各分量是 $y$ 与 $A$ 各列的点积，所以 $y\perp C(A)$。同理 $x\in N(A)$ 意味着 $x\perp C(A^T)$。结合维数： $N(A^T)$ 恰是 $C(A)$ 的正交补（维数 $m-r$ 恰好补足）， $N(A)$ 恰是 $C(A^T)$ 的正交补。正交补的严格证明见[正交性](orthogonality.md)。

**限制到行空间。** $A$ 把行空间一一映到列空间。对任意 $Ax$，去掉 $x$ 的零空间分量后仍有同一个像。若行空间中的向量被映成零，它同时属于零空间，因此只能是零向量。

**求解的几何意义。** 每个 $b\in\mathbb{R}^m$ 唯一分解为 $b = p + e$，其中 $p\in C(A)$、 $e\in N(A^T)$。 $Ax=b$ 有解 $\iff e=0$；无解时 $p$ 是“离 $b$ 最近的列空间点”，这正是[投影](projections.md)与[最小二乘](least-squares.md)的出发点。每个 $x\in\mathbb{R}^n$ 分解为行空间分量与零空间分量，其中零空间分量对 $Ax$ 无贡献。

## 例题与检验

考虑秩为 $1$ 的矩阵

$$
A=\begin{pmatrix}1&2&0 \cr 2&4&0\end{pmatrix}.
$$

列空间和左零空间分别由 $(1,2)^T$ 和 $(-2,1)^T$ 张成。行空间由 $(1,2,0)^T$ 张成，零空间由 $(-2,1,0)^T$、 $(0,0,1)^T$ 张成。两对空间中的基向量交叉点积均为 $0$，维数分别加到 $2$ 和 $3$。

## 逻辑依赖

- **主要前置** [转置与置换矩阵](transposes-and-permutations.md)
- **其他前置** [列空间与零空间](column-space-and-nullspace.md)、[线性无关、基与维数](independence-basis-and-dimension.md)

## 后续概念

- [矩阵空间与秩一矩阵](matrix-spaces-and-rank-one.md)
- [图与网络](graphs-and-networks.md)
- [奇异值分解](singular-value-decomposition.md)
- [线性变换](linear-transformations.md)
- [左逆、右逆与伪逆](left-right-and-pseudoinverse.md)

## 简要总结

四个基本子空间是 Strang 课程的“中心定理”：它把矩阵的秩、可解性、正交性统一成一张图。这张图是[投影](projections.md)、[最小二乘](least-squares.md)、[奇异值分解](singular-value-decomposition.md)的共同舞台，也是[图与网络](graphs-and-networks.md)等应用的理论底座。

## 课程资料

MIT OCW 18.06 [第 10 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-10-the-four-fundamental-subspaces/)
