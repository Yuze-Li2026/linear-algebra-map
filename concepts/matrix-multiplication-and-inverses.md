# 矩阵乘法与逆矩阵

## 一句话定义

矩阵乘法是“列向量线性组合”的批量运算；逆矩阵使 $Ax=b$ 的解可以写成 $x=A^{-1}b$，它仅对方阵且非奇异的矩阵存在。

## 核心公式

设 $A$ 为 $m\times n$， $B$ 为 $n\times p$，则 $AB$ 为 $m\times p$。以下逆矩阵公式设相关方阵可逆。

$$
Ax = x_1 a_1 + x_2 a_2 + \cdots + x_n a_n
\qquad (A\enspace\text{的第}\enspace j\enspace\text{列记为}\enspace a_j)
$$

$$
(AB)_{ij} = \sum_{k=1}^n a_{ik} b_{kj}
\qquad\text{(行}\times\text{列点积)}
$$

$$
A A^{-1} = I = A^{-1} A,
\qquad
(AB)^{-1} = B^{-1} A^{-1}
$$

$$
[A \mid I] \xrightarrow{\text{Gauss–Jordan}} [I \mid A^{-1}]
$$

## 推导与说明

**乘法的四种视角。** $AB$ 可以理解为：(1) 行 $\times$ 列的点积公式；(2) $AB$ 的第 $j$ 列是 $A$ 的列的线性组合（系数为 $B$ 的第 $j$ 列）；(3) $AB$ 的第 $i$ 行是 $B$ 的行的线性组合；(4) 外积求和： $AB=\sum_{k=1}^n A_{:k}B_{k:}$（ $A$ 的第 $k$ 列乘 $B$ 的第 $k$ 行）。其中视角 (2) 最重要——矩阵乘法就是逐列做“矩阵乘向量”。

**交换律一般不成立。** 例如

$$
\begin{pmatrix} 0 & 1 \cr 0 & 0 \end{pmatrix}
\begin{pmatrix} 0 & 0 \cr 1 & 0 \end{pmatrix}
= \begin{pmatrix} 1 & 0 \cr 0 & 0 \end{pmatrix}
\ne
\begin{pmatrix} 0 & 0 \cr 1 & 0 \end{pmatrix}
\begin{pmatrix} 0 & 1 \cr 0 & 0 \end{pmatrix}
= \begin{pmatrix} 0 & 0 \cr 0 & 1 \end{pmatrix}
$$

**逆矩阵的存在性。** $n\times n$ 方阵 $A$ 可逆 $\iff$ 消元（允许换行）得到 $n$ 个主元 $\iff$ 列向量线性无关 $\iff$ $N(A)=\lbrace0\rbrace$。若存在非零 $x$ 使 $Ax=0$，两边左乘 $A^{-1}$ 得 $x=0$，矛盾，故奇异矩阵必无逆。

一次 Gauss–Jordan 消元可同时求解 $AX=I$ 的各列。左块变成 $I$ 时，右块记录了全部行变换的乘积。实际求一个 $Ax=b$ 时，可以直接对增广矩阵消元。

## 例题与检验

用增广矩阵对 $A$ 求逆。初始的左块是 $A$，右块是 $I_2$。

$$
\left[ \begin{array}{cc|cc} 1 & 3 & 1 & 0 \cr 2 & 7 & 0 & 1 \end{array} \right]
\to
\left[ \begin{array}{cc|cc} 1 & 3 & 1 & 0 \cr 0 & 1 & -2 & 1 \end{array} \right]
\to
\left[ \begin{array}{cc|cc} 1 & 0 & 7 & -3 \cr 0 & 1 & -2 & 1 \end{array} \right]
$$

最终右块是 $A^{-1}$，两行依次为 $(7,-3)$ 和 $(-2,1)$。对于乘积的逆，可以直接验证 $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=I$。

## 逻辑依赖

- **主要前置** [线性方程组的几何](geometry-of-linear-equations.md)

## 后续概念

- [LU分解](lu-decomposition.md)
- [转置与置换矩阵](transposes-and-permutations.md)
- [向量空间与子空间](vector-spaces-and-subspaces.md)
- [行列式](determinants.md)
- [复数矩阵与快速傅里叶变换](complex-matrices-and-fft.md)

## 简要总结

矩阵乘法把列组合思想固化为代数工具，逆矩阵则给出 $Ax=b$ 的显式解。后续几乎每个节点都建立在这两种运算之上：[LU分解](lu-decomposition.md)是消元的乘法表达，[行列式](determinants.md)判断可逆性，而[复数矩阵与快速傅里叶变换](complex-matrices-and-fft.md)则把乘法结构推广到复数域。

## 课程资料

MIT OCW 18.06 [第 3 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-3-multiplication-and-inverse-matrices/)
