# 矩阵空间与秩一矩阵

## 一句话定义

形状为 $m\times n$ 的实矩阵构成一个 $mn$ 维向量空间。秩 $r$ 矩阵可以分解成 $r$ 个秩一矩阵之和，且 $r$ 是所需的最少项数。

## 核心公式

$$
\dim \mathcal{M}_{m\times n} = mn
$$

$$
A = u v^T \quad (0\ne u\in\mathbb{R}^m,\enspace0\ne v\in\mathbb{R}^n) \quad\Longrightarrow\quad \text{rank}(A)=1
$$

$$
\operatorname{rank}(A)=\min\lbrace k\ge0\mid A=\text{至多 }k\text{ 个秩一矩阵之和}\rbrace
$$

## 推导与说明

**矩阵空间。** 矩阵逐元素做加法与数乘。每个位置对应一个基矩阵，它只在该位置取 $1$，其余为 $0$，所以 $\mathcal M_{m\times n}$ 的维数为 $mn$。在方阵空间中，上三角矩阵、对称矩阵和对角矩阵分别构成维数为 $n(n+1)/2$、 $n(n+1)/2$ 和 $n$ 的子空间。

**秩一矩阵。** 若非零矩阵 $A$ 的各列都是同一个 $u\ne0$ 的倍数，则 $A=uv^T$，其中 $v$ 的分量是各列的倍数。秩一矩阵的行空间是一维（由 $v^T$ 张成）、列空间是一维（由 $u$ 张成）。

**小世界图。** 课程接着以熟人网络引入[图与网络](graphs-and-networks.md)。节点表示人，边表示认识关系，距离取最短路径的边数。给长路径添一条跨越多个节点的边，可能同时缩短许多点对的距离。

**秩一分解。** 把秩 $r$ 矩阵按主元列拆分： $A$ 的 $r$ 个主元列分别乘以行最简形 $R$ 的 $r$ 个非零行，即

$$
A = \sum_{k=1}^{r} (\text{第}\enspace k\enspace\text{个主元列}) (\text{R 的第}\enspace k\enspace\text{行})
$$

每一项都是秩一矩阵。任意 $k$ 个秩一矩阵之和的列空间都包含在至多 $k$ 个向量张成的空间中，所以 $k\ge r$。零矩阵对应空和。[奇异值分解](singular-value-decomposition.md)给出的秩一项为 $\sigma_i u_i v_i^T$，其中左右两组向量各自标准正交。

## 例题与检验

下面的矩阵主元列为第 $1,3$ 列，秩为 $2$。

$$
A=\begin{pmatrix}1&2&3 \cr 0&0&1\end{pmatrix}.
$$

行最简形的两行分别是 $(1,2,0)$ 与 $(0,0,1)$。用原矩阵的主元列与这两行相乘，得到 $(1,0)^T(1,2,0)+(3,1)^T(0,0,1)$。每项非零且秩为 $1$，两项之和还原了原矩阵。

## 逻辑依赖

- **主要前置** [线性无关、基与维数](independence-basis-and-dimension.md)
- **其他前置** [四个基本子空间](four-fundamental-subspaces.md)

## 后续概念

- [奇异值分解](singular-value-decomposition.md)

## 简要总结

主元列与行最简形提供一种最短的秩一分解。秩一分解也可以由奇异值分解得到，并按奇异值大小选择要保留的项。

## 课程资料

MIT OCW 18.06 [第 11 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-11-matrix-spaces-rank-1-small-world-graphs/)
