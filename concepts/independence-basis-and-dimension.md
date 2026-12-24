# 线性无关、基与维数

## 一句话定义

线性无关指零向量只有全零系数这一种表示。基是张成整个空间的线性无关向量组，有限维空间的维数是任意一组基的向量个数。

## 核心公式

以下讨论有限维空间。零向量空间 $\lbrace0\rbrace$ 的基是空向量组，维数为 $0$。

$$
c_1 v_1 + \cdots + c_k v_k = 0 \quad\Longrightarrow\quad c_1 = \cdots = c_k = 0
\qquad (\text{线性无关})
$$

$$
v_1,\dots,v_d \enspace\text{是基} \iff \text{span}(v_1,\dots,v_d) = V \enspace\text{且}\enspace v_i\enspace\text{无关}
$$

$$
\dim C(A) = r,
\qquad
\dim N(A) = n - r
$$

## 推导与说明

**无关与相关。** 若存在不全为零的系数使 $c_1v_1+\cdots+c_kv_k=0$，则向量组相关；此时某个向量是其余向量的线性组合，可以删去而不缩小张成集合。无关意味着“每个向量都提供新方向”。

**基与维数的唯一性。** 基 = 张成 + 无关：基向量互相独立，又能组合出空间中任何向量。维数（基向量个数）不依赖基的选择：若 $v_1,\dots,v_d$ 与 $w_1,\dots,w_e$ 都是基，把每个 $v_i$ 在基 $w_1,\ldots,w_e$ 下的坐标按列排列得到 $e\times d$ 矩阵。该矩阵的齐次解会给出 $v_i$ 的线性关系，所以它列满秩，得到 $d\le e$。交换两组基又得 $e\le d$，因此 $d=e$。

**用秩识别无关性。** 把向量排成矩阵 $A$ 的列，则

$$
\text{列向量无关} \iff N(A)=\lbrace0\rbrace \iff r = n \iff \text{消元无自由列}
$$

这就是“线性无关”的算法化判定：消元后看有没有自由列即可。

**关键维数。** [解的结构与秩](complete-solution-and-rank.md)给出 $C(A)$ 的维数 $r$ 与 $N(A)$ 的维数 $n-r$。前者的基取自原矩阵的主元列，后者的基由齐次特殊解组成。在 $\mathbb{R}^n$ 中，任何 $n$ 个线性无关的向量都构成一组基。

## 例题与检验

设 $v_1=(1,1)^T$、 $v_2=(1,-1)^T$、 $v_3=(2,0)^T$。关系 $v_3=v_1+v_2$ 表明三者相关。若 $c_1v_1+c_2v_2=0$，两行给出 $c_1+c_2=0$ 与 $c_1-c_2=0$，因此只能有 $c_1=c_2=0$。前两个向量构成 $\mathbb R^2$ 的一组基。向量 $(3,1)^T=2v_1+v_2$ 在这组基下的坐标为 $(2,1)^T$。

## 逻辑依赖

- **主要前置** [向量空间与子空间](vector-spaces-and-subspaces.md)
- **其他前置** [列空间与零空间](column-space-and-nullspace.md)、[解的结构与秩](complete-solution-and-rank.md)

## 后续概念

- [四个基本子空间](four-fundamental-subspaces.md)
- [矩阵空间与秩一矩阵](matrix-spaces-and-rank-one.md)
- [正交性](orthogonality.md)
- [投影](projections.md)
- [对角化](diagonalization.md)
- [特征值与特征向量](eigenvalues-and-eigenvectors.md)
- [线性变换](linear-transformations.md)

## 简要总结

基让每个向量有唯一坐标，维数记录坐标所需的分量数。把候选向量排成矩阵后，可用秩判断它们是否线性无关。

## 课程资料

MIT OCW 18.06 [第 9 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-9-independence-basis-and-dimension/)
