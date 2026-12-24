# 对称矩阵与谱定理

## 一句话定义

实对称矩阵的特征值全为实数，且特征向量可取为标准正交——谱定理断言 $A=Q\Lambda Q^T$：每个对称矩阵都由正交的特征方向与实的特征值完全确定。

## 核心公式

$$
A = A^T
\quad\Longrightarrow\quad
\lambda_i \in \mathbb{R},
\qquad
\text{特征向量可正交化}
$$

$$
A = Q \Lambda Q^T = \lambda_1 q_1 q_1^T + \cdots + \lambda_n q_n q_n^T
\qquad (\text{谱分解})
$$

$$
q_j^T A q_j = \lambda_j,
\qquad
x^T A x = \sum_{i=1}^{n} \lambda_i (q_i^T x)^2
$$

## 推导与说明

**特征值为实。** 对复特征对 $Ax=\lambda x$，取共轭转置得 $\bar{x}^TA=\bar{\lambda}\bar{x}^T$（ $A$ 实对称），分别将原式左乘 $\bar x^T$，将共轭转置后的式子右乘 $x$，得到

$$
\bar{x}^T A x = \lambda\thinspace\bar{x}^T x,
\qquad
\bar{x}^T A x = \bar{\lambda}\thinspace\bar{x}^T x
\quad\Longrightarrow\quad
(\lambda-\bar{\lambda})\thinspace\bar{x}^T x = 0
$$

而 $\bar{x}^Tx=\sum|x_i|^2\gt 0$，故 $\lambda=\bar{\lambda}$，特征值为实数。

**正交特征基的存在。** 取单位实特征向量 $q$。若先得到复特征向量，由于 $A$ 与 $\lambda$ 都是实的，取非零的实部或虚部即可。对 $z\perp q$，有 $q^TAz=(Aq)^Tz=\lambda q^Tz=0$，故 $q^\perp$ 在 $A$ 下不变，限制到该空间的矩阵在标准正交基下仍对称。对维数归纳，得到整个空间的一组标准正交特征基。不同特征值的特征向量也自动正交，因为 $(\lambda_1-\lambda_2)x_1^Tx_2=0$。在同一特征空间内，线性组合仍属于该空间，所以可以做[Gram–Schmidt 正交化](gram-schmidt-and-qr.md)。

**谱分解。** 由[对角化](diagonalization.md) $A=Q\Lambda Q^{-1}$，而 $Q^{-1}=Q^T$，得 $A=Q\Lambda Q^T$。按列展开即谱分解 $A=\sum\lambda_i q_iq_i^T$： $q_iq_i^T$ 是向特征方向 $q_i$ 的投影矩阵（见[投影](projections.md)），所以“对称矩阵 = 投影矩阵的加权和”，权重即特征值。

**能量的符号。** $x^TAx$ 称为二次型。在 $Q$ 的坐标系中 $x^TAx=\sum\lambda_i y_i^2$（ $y=Q^Tx$）：能量的正负完全由特征值符号决定——这直接引出[正定矩阵](positive-definite-matrices.md)的分类。 $\lambda_{\max} = \max_{\lVert x\rVert=1} x^TAx$（Rayleigh 商），在[奇异值分解](singular-value-decomposition.md)中 $\sigma_1^2=\lambda_{\max}(A^TA)$ 正用此结论。

## 例题与检验

考察下面的对称矩阵。

$$
A=\begin{pmatrix}2&1 \cr 1&2\end{pmatrix}.
$$

方向 $(1,1)^T$ 与 $(1,-1)^T$ 分别对应特征值 $3$ 和 $1$。以这两个向量单位化后的列构成 $Q$，便有 $A=Q\operatorname{diag}(3,1)Q^T$。当 $\lVert x\rVert=1$ 时， $x^TAx=3(q_1^Tx)^2+(q_2^Tx)^2$ 介于 $1$ 和 $3$ 之间，两端分别在 $q_2$ 和 $q_1$ 上取得。

## 逻辑依赖

- **主要前置** [特征值与特征向量](eigenvalues-and-eigenvectors.md)
- **其他前置** [正交性](orthogonality.md)、[投影](projections.md)

## 后续概念

- [正定矩阵](positive-definite-matrices.md)
- [奇异值分解](singular-value-decomposition.md)

## 简要总结

实对称矩阵的谱分解给出正交特征基和实特征值。二次型的符号由这些特征值决定，对 $A^TA$ 应用谱定理还可推出[奇异值分解](singular-value-decomposition.md)。

## 课程资料

MIT OCW 18.06 [第 25 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-25-symmetric-matrices-and-positive-definiteness/)
