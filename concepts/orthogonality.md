# 正交性

## 一句话定义

两个向量正交指内积为零。非零的两两正交向量构成线性无关组，子空间与其正交补给出整个空间的唯一正交分解。

## 核心公式

$$
x \perp y \iff x^T y = 0,
\qquad
\lVert x\rVert^2 = x^T x
$$

$$
x \perp y \quad\Longrightarrow\quad \lVert x+y\rVert^2 = \lVert x\rVert^2 + \lVert y\rVert^2
\qquad (\text{勾股定理})
$$

$$
C(A^T) \perp N(A),\qquad C(A^T) \oplus N(A) = \mathbb{R}^n
$$

## 推导与说明

**正交与长度。** 内积 $x^Ty=\sum x_i y_i$ 把“角度”引入向量空间。勾股定理是正交的等价刻画： $\lVert x+y\rVert^2 = (x+y)^T(x+y) = \lVert x\rVert^2 + 2x^Ty + \lVert y\rVert^2$，故 $x^Ty=0$ 当且仅当 $\lVert x+y\rVert^2=\lVert x\rVert^2+\lVert y\rVert^2$。

**正交子空间与正交补。** 子空间 $V,W$ 正交指 $V$ 中任何向量与 $W$ 中任何向量正交。若 $z\in V\cap W$，则 $z^Tz=0$，所以 $z=0$。若 $V\perp W$ 且 $V\oplus W=\mathbb{R}^n$，则 $W$ 是 $V$ 的正交补 $V^{\perp}$，维数满足 $\dim V + \dim W = n$，且每个向量有**唯一**分解 $x = v + w$（ $v\in V,\enspace w\in W$）。

**行空间与零空间。** $Ax=0$ 的每个方程都是“ $x$ 与 $A$ 的某一行点积为零”，故 $N(A)$ 就是所有与行空间 $C(A^T)$ 正交的向量，即 $N(A)=C(A^T)^\perp$。同理 $N(A^T)=C(A)^{\perp}$。这就是[四个基本子空间](four-fundamental-subspaces.md)中“正交互补”的完整证明。

**正交基的优越性。** 若非零向量 $q_1,\dots,q_k$ 两两正交，则分解系数可以“逐个读取”： $x = c_1q_1+\cdots+c_kq_k$ 中 $c_i = \frac{q_i^T x}{q_i^T q_i}$，各系数互不干扰。这个性质正是[Gram-Schmidt正交化与QR分解](gram-schmidt-and-qr.md)与[傅里叶级数与正交基](fourier-series-and-orthogonal-bases.md)的核心动机。

## 例题与检验

令 $V=\operatorname{span}\lbrace(1,1,0)^T\rbrace$，则 $V^\perp=\lbrace(a,-a,b)^T\mid a,b\in\mathbb R\rbrace$。向量 $(3,1,5)^T$ 唯一分解为 $(2,2,0)^T+(1,-1,5)^T$。两项点积为零，平方长度分别为 $8$ 和 $27$，相加为原向量的平方长度 $35$。

## 逻辑依赖

- **主要前置** [向量空间与子空间](vector-spaces-and-subspaces.md)
- **其他前置** [线性无关、基与维数](independence-basis-and-dimension.md)

## 后续概念

- [投影](projections.md)
- [Gram-Schmidt正交化与QR分解](gram-schmidt-and-qr.md)
- [傅里叶级数与正交基](fourier-series-and-orthogonal-bases.md)
- [对称矩阵与谱定理](symmetric-matrices-and-spectral-theorem.md)

## 简要总结

正交性给向量空间装上“直角坐标系”：正交补实现空间的干净切分，正交基让系数计算独立化。它是[投影](projections.md)与[最小二乘](least-squares.md)的直接前提，也是[对称矩阵与谱定理](symmetric-matrices-and-spectral-theorem.md)（正交特征向量）与傅里叶分析（正交函数系）的统一语言。

## 课程资料

MIT OCW 18.06 [第 14 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-14-orthogonal-vectors-and-subspaces/)
