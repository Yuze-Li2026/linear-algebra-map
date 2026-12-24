# 向量空间与子空间

## 一句话定义

向量空间是在给定数域上定义了加法与数乘、并满足向量空间公理的集合。已有向量空间的非空子集，若对线性组合封闭，就是子空间。

## 核心公式

$$
W\ne\varnothing,\quad
u,v\in W,\enspace\alpha,\beta\in\mathbb R\enspace\Longrightarrow\enspace\alpha u+\beta v\in W
\quad(\text{实子空间判据})
$$

$$
C(A) = \lbrace\thinspace x_1 a_1 + \cdots + x_n a_n \mid x \in \mathbb{R}^n \thinspace\rbrace
\qquad (\text{列空间，}\mathbb{R}^m\enspace\text{的子空间})
$$

$$
A x = b\enspace\text{有解} \iff b \in C(A)
$$

## 推导与说明

**运算与公理。** 向量加法要求交换律、结合律、零向量和加法逆元。数乘还要求 $1v=v$、 $(ab)v=a(bv)$ 及两条分配律。子空间继承母空间的公理，所以只需检查非空与封闭性。对非空集合取系数 $0$ 可得到零向量。

**向量空间的例子。** $\mathbb{R}^2$、 $\mathbb{R}^3$、所有 $m\times n$ 矩阵的集合（加法与数乘逐元素进行）、定义在区间上的全体函数都是向量空间——关键在于“线性组合仍在集合内”。

**子空间的判定。** $\mathbb{R}^3$ 中过原点的直线与平面是子空间；不过原点的平面不是——它不含零向量，且两个解的“和”可能跑出集合。列空间 $C(A)$ 是子空间：若 $b_1,b_2\in C(A)$，即存在 $x_1,x_2$ 使 $b_1=Ax_1,\enspace b_2=Ax_2$，则 $b_1+b_2=A(x_1+x_2)\in C(A)$，数乘同理。

**列空间回答“可解性”。** 由[线性方程组的几何](geometry-of-linear-equations.md)的列图像， $Ax=b$ 有解当且仅当 $b$ 能写成 $A$ 的列的线性组合，即 $b\in C(A)$。因此 $C(A)$ 是整个 $\mathbb{R}^m$ 当且仅当每个 $b$ 都有解。列空间刻画了矩阵“能到达”的范围，零空间（见[列空间与零空间](column-space-and-nullspace.md)）则刻画“丢失的信息”。

**子空间的交与和。** 两个子空间的交仍是子空间（验证封闭性即可）；并集一般不是子空间，而“和” $V+W=\lbrace v+w\mid v\in V,\enspace w\in W\rbrace$ 是包含两者的最小子空间。

## 例题与检验

集合 $W=\lbrace(x,y,z)^T: x+2y-z=0\rbrace$ 是子空间。它包含零向量，且任意线性组合仍满足同一个齐次等式。取 $z=x+2y$ 可写出 $W=\operatorname{span}\lbrace(1,0,1)^T,(0,1,2)^T\rbrace$。若把等式右端改为 $1$，零向量就不满足约束。

## 逻辑依赖

- **主要前置** [线性方程组的几何](geometry-of-linear-equations.md)
- **其他前置** [矩阵乘法与逆矩阵](matrix-multiplication-and-inverses.md)

## 后续概念

- [列空间与零空间](column-space-and-nullspace.md)
- [线性无关、基与维数](independence-basis-and-dimension.md)
- [正交性](orthogonality.md)

## 简要总结

向量空间把“解方程”提升为“研究空间的几何结构”：列空间给出可解性的几何判定，子空间的语言贯穿全课——[线性无关、基与维数](independence-basis-and-dimension.md)衡量空间的大小，[正交性](orthogonality.md)引入角度，[线性变换](linear-transformations.md)则在空间之间建立映射。

## 课程资料

MIT OCW 18.06 [第 5 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-5-transposes-permutations-spaces-r-n/)、[第 6 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-6-column-space-and-nullspace/)
