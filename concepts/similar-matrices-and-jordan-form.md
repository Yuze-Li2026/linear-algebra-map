# 相似矩阵与Jordan标准形

## 一句话定义

相似矩阵 $B=M^{-1}AM$ 表示同一个线性算子在不同基下的矩阵。对复方阵，Jordan 标准形用特征值及其 Jordan 块大小描述相似类。

## 核心公式

$$
B = M^{-1} A M
\qquad (M\enspace\text{可逆})
$$

$$
\det(B-\lambda I) = \det(A-\lambda I)
\quad\Longrightarrow\quad
\text{相似矩阵特征值相同}
$$

$$
J = \begin{pmatrix} J_1 & & \cr & \ddots & \cr & & J_s \end{pmatrix},
\qquad
J_k = \begin{pmatrix} \lambda_k & 1 & & \cr & \lambda_k & \ddots & \cr & & \ddots & 1 \cr & & & \lambda_k \end{pmatrix}
\qquad (\text{Jordan 块})
$$

## 推导与说明

**相似不变量。** $\det(M^{-1}AM-\lambda I)=\det(M^{-1}(A-\lambda I)M)=\det(A-\lambda I)$（用[行列式](determinants.md)的乘积规则与 $\det M^{-1}=1/\det M$），所以相似矩阵有相同的特征多项式、特征值、迹与行列式。二阶矩阵 $e_1e_2^T$ 与二阶零矩阵的特征值都为 $0$，但秩不同，因此两者不相似。特征向量在相似下按 $x\mapsto M^{-1}x$ 变换。

**与对角化的关系。** [对角化](diagonalization.md) $A=S\Lambda S^{-1}$ 意味着 $A$ 与对角阵 $\Lambda$ 相似。对复方阵，若某个特征值的几何重数小于代数重数，则该特征值至少有一个大小大于 $1$ 的 Jordan 块。

**Jordan 链与数域。** 对大小为 $d$ 的块 $J_d(\lambda)=\lambda I+N$， $N$ 在紧邻主对角线的上方取 $1$，且 $N^d=0$。相应的基向量满足 $(A-\lambda I)v_1=0$、 $(A-\lambda I)v_j=v_{j-1}$（ $2\le j\le d$）。在给定数域内存在这种 Jordan 形的条件是特征多项式在该数域完全分裂。一般实矩阵可先扩张到复数域。

**块数和块大小。** 对固定的 $\lambda$， $\dim N((A-\lambda I)^k)-\dim N((A-\lambda I)^{k-1})$ 等于大小至少为 $k$ 的块数。取 $k=1$ 可得块数就是几何重数，各块大小之和等于代数重数。块的排列顺序可以改变，块的大小与特征值共同判定相似性。

**幂与指数。** 对非负整数 $m$， $J_d(\lambda)^m=\sum_{j=0}^{\min(m,d-1)}\binom{m}{j}\lambda^{m-j}N^j$，其中标量的零次幂取 $1$。矩阵指数为 $e^{J_d(\lambda)t}=e^{\lambda t}\sum_{j=0}^{d-1}t^jN^j/j!$。这些式子可直接用于[差分方程与矩阵指数](differential-equations-and-exp-at.md)。

## 例题与检验

取二阶矩阵 $A=5I_2+e_1e_2^T$。有 $(A-5I)e_2=e_1$ 和 $(A-5I)e_1=0$，所以 $(e_1,e_2)$ 是长度为 $2$ 的 Jordan 链。 $N(A-5I)$ 的维数为 $1$， $N((A-5I)^2)$ 的维数为 $2$，确有一个大小为 $2$ 的块。矩阵指数是

$$
e^{At}=e^{5t}\begin{pmatrix}1&t \cr 0&1\end{pmatrix}.
$$

令 $t=0$ 得到 $I_2$，求导则得到 $Ae^{At}$。

## 逻辑依赖

- **主要前置** [对角化](diagonalization.md)
- **其他前置** [特征值与特征向量](eigenvalues-and-eigenvectors.md)

## 后续概念

- 无

## 简要总结

相似保留线性算子的谱和 Jordan 块结构。对角化对应每个块都只有一个坐标，较大的 Jordan 块则由特征向量与相应的广义特征向量共同描述。

## 课程资料

MIT OCW 18.06 [第 28 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-28-similar-matrices-and-jordan-form/)
