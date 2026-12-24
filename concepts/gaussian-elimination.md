# 高斯消元

## 一句话定义

高斯消元逐列选取非零主元，用初等行变换把增广矩阵化为行阶梯形，再判断相容性并回代。

## 核心公式

$$
l_{21} = \frac{a_{21}}{a_{11}},
\quad(a_{11}\ne0),
\qquad
E_{21} = \begin{pmatrix} 1 & 0 & 0 \cr -l_{21} & 1 & 0 \cr 0 & 0 & 1 \end{pmatrix}
$$

$$
E_{21} A = \begin{pmatrix} a_{11} & a_{12} & a_{13} \cr 0 & * & * \cr a_{31} & a_{32} & a_{33} \end{pmatrix}
$$

$$
E_{32} E_{31} E_{21} A = U \quad (\text{此处假设无须换行且每列都有主元})
$$

## 推导与说明

在每一步，只在还未确定主元的行中寻找当前列的非零项。需要时交换行，并对增广矩阵的右端执行同样的行变换。若候选项全为零，就跳到下一列。每个初等行变换可逆，因此保持解集。阶梯形中若出现 $[0\enspace\cdots\enspace0\mid c]$ 且 $c\ne0$，方程组无解。否则无主元的未知量可自由选取，再回代求主元变量。

## 例题与检验

考虑以下方程组。

$$
\begin{cases}
2x + 4y - 2z = 2 \cr
4x + 9y - 3z = 8 \cr
-2x - 3y + 7z = 10
\end{cases}
$$

**第一步（用主元 $a_{11}=2$ 清除第一列）。** 第二行减去 $l_{21}=4/2=2$ 倍的第一行，第三行减去 $l_{31}=-2/2=-1$ 倍的第一行，得到

$$
\begin{pmatrix} 2 & 4 & -2 \cr 0 & 1 & 1 \cr 0 & 1 & 5 \end{pmatrix}
\begin{pmatrix} x \cr y \cr z \end{pmatrix}
= \begin{pmatrix} 2 \cr 4 \cr 12 \end{pmatrix}
$$

这两次行操作合起来相当于左乘 $E_{31}E_{21}$，其中 $E_{ij}=I-l_{ij}e_i e_j^T$。

**第二步（用新主元 $a_{22}=1$ 清除第二列）。** 第三行减去 $l_{32}=1$ 倍的第二行：

$$
U = \begin{pmatrix} 2 & 4 & -2 \cr 0 & 1 & 1 \cr 0 & 0 & 4 \end{pmatrix},
\qquad
c = \begin{pmatrix} 2 \cr 4 \cr 8 \end{pmatrix}
$$

三个主元依次为 $2,1,4$。

**回代。** 从最后一个方程向上： $4z=8 \Rightarrow z=2$； $y+z=4 \Rightarrow y=2$； $2x+4y-2z=2 \Rightarrow x=-1$。解为 $(-1,2,2)$。

将 $(-1,2,2)$ 代回原左端，依次得到 $2,8,10$。再考虑首行是 $(0,1)$、次行是 $(1,0)$ 的二阶矩阵。它首行的第一项是零，交换两行就得到单位矩阵，仍有两个主元。

## 逻辑依赖

- **主要前置** [线性方程组的几何](geometry-of-linear-equations.md)

## 后续概念

- [LU分解](lu-decomposition.md)
- [列空间与零空间](column-space-and-nullspace.md)
- [解的结构与秩](complete-solution-and-rank.md)
- [图与网络](graphs-and-networks.md)
- [行列式](determinants.md)

## 简要总结

消元找出主元和自由变量，并把相容性判断与回代分开。记录消元乘数和换行过程就得到[LU分解](lu-decomposition.md)。

## 课程资料

MIT OCW 18.06 [第 2 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-2-elimination-with-matrices/)
