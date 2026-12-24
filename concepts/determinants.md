# 行列式

## 一句话定义

行列式是方阵的“体积缩放因子”：三条基本性质唯一确定它， $\det A \ne 0$ 当且仅当 $A$ 可逆， $|\det A|$ 等于列向量张成的平行多面体的体积。

## 核心公式

$$
\begin{aligned}
& (1)\enspace\det I = 1 \qquad (2)\enspace\text{交换两行，行列式变号} \cr
& (3)\enspace\text{行列式对每一行都是线性的}
\end{aligned}
$$

$$
\det A = \sum_{\sigma\in S_n} \operatorname{sgn}(\sigma)\thinspace a_{1\sigma(1)} a_{2\sigma(2)} \cdots a_{n\sigma(n)}
\qquad (\text{大公式，共}\enspace n!\enspace\text{项})
$$

$$
\det A = \sum_{j=1}^{n} a_{ij} C_{ij}
\qquad C_{ij}=(-1)^{i+j}\det A_{\widehat i,\widehat j}
$$

$$
\det AB = \det A \cdot \det B,
\qquad
\det A^{-1} = \frac{1}{\det A}
$$

## 推导与说明

**行变换与行列式。** 两行成比例时行列式为零。把某行乘以 $t$，行列式也乘以 $t$；把一行的倍数加到另一行，行列式保持不变；交换两行则改变符号。若只用加倍数到另一行和换行，把 $A$ 化为上三角矩阵 $U$，则 $\det A=(-1)^s\prod_i u_{ii}$，其中 $s$ 是换行次数。 $A_{\widehat i,\widehat j}$ 表示删去第 $i$ 行、第 $j$ 列后得到的矩阵。

**奇异与可逆。** 奇异方阵的行阶梯形有至少一行全零，所以 $\det A=0$。可逆方阵消元后有 $n$ 个非零主元，故 $\det A\ne0$。

**乘积与逆。** $\det AB=\det A\det B$ 的证明思路：固定 $B$，函数 $A\mapsto\det(AB)$ 对 $A$ 的各行分别线性，并在交换两行时变号，因为 $AB$ 的第 $i$ 行只由 $A$ 的第 $i$ 行乘 $B$ 得到。任何具有这两条性质的函数 $f$ 都满足 $f(A)=f(I)\det A$（按各行在标准基上的展开可得）。这里 $f(I)=\det B$，所以即使 $B$ 奇异，仍有 $\det(AB)=\det A\det B$。由此 $\det A^{-1}=1/\det A$，且相似变换不改变行列式： $\det(M^{-1}AM)=\det A$（见[相似矩阵与Jordan标准形](similar-matrices-and-jordan-form.md)）。转置也不改变： $\det A^T=\det A$（大公式中排列与逆排列配对），所以“行”与“列”的性质完全对称。

**克拉默法则、伴随矩阵与体积。** 设 $\det A\ne0$，用 $b$ 替换 $A$ 的第 $j$ 列得到 $B_j$。把 $b=\sum_i x_i a_i$ 代入 $\det B_j$ 并按该列的线性性展开，只有第 $j$ 项没有重复列，因此 $x_j=\det B_j/\det A$。余子式展开还给出 $A^{-1}=\operatorname{adj}(A)/\det A$，其中 $\operatorname{adj}(A)=(C_{ij})^T$。实矩阵的 $|\det A|$ 是列张成的平行多面体的体积，符号表示是否反转定向。

## 例题与检验

对下面的矩阵直接计算，得到 $\det A=-6$。

$$
A=\begin{pmatrix}0&2 \cr 3&1\end{pmatrix}.
$$

换一次行可得到对角元为 $3,2$ 的上三角矩阵，计入换行的符号也得到 $-6$。若 $b=(4,5)^T$，两次替换列的行列式分别为 $-6,-12$，所以 $x=(1,2)^T$。

## 逻辑依赖

- **主要前置** [高斯消元](gaussian-elimination.md)
- **其他前置** [矩阵乘法与逆矩阵](matrix-multiplication-and-inverses.md)、[LU分解](lu-decomposition.md)、[转置与置换矩阵](transposes-and-permutations.md)

## 后续概念

- [特征值与特征向量](eigenvalues-and-eigenvectors.md)

## 简要总结

行列式从“体积”出发，经三条公理长出完整理论，成为可逆性的代数判据。在[特征值与特征向量](eigenvalues-and-eigenvectors.md)中它以 $\det(A-\lambda I)=0$ 的身份登场，把特征值问题化为多项式求根，是课程前后呼应的枢纽。

## 课程资料

MIT OCW 18.06 [第 18 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-18-properties-of-determinants/)、[第 19 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-19-determinant-formulas-and-cofactors/)、[第 20 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-20-cramers-rule-inverse-matrix-and-volume/)
