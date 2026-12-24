# 正定矩阵

## 一句话定义

实对称矩阵 $A$ 正定，指对每个非零向量 $x$ 都有 $x^TAx\gt 0$。这等价于全部特征值为正，也保证二次函数 $\frac12x^TAx-b^Tx$ 有唯一极小点。

## 核心公式

$$
\lambda_i \gt  0\enspace(\text{全部})
\iff x^T A x \gt  0\enspace(\forall\thinspace x \ne 0)
\iff \text{不换行消元的全部主元存在且为正}
\iff \text{左上主子式全正}
$$

$$
x^T A x = \sum_{i=1}^{n} \lambda_i y_i^2,
\qquad
y = Q^T x
\qquad (\text{特征坐标下的能量})
$$

$$
\frac{1}{2}x^T A x - x^T b
\quad\text{在}\quad
x = A^{-1} b
\quad\text{处取最小值}
$$

## 推导与说明

**四个等价条件。** 由[对称矩阵与谱定理](symmetric-matrices-and-spectral-theorem.md)， $A=Q\Lambda Q^T$，代入得 $x^TAx=\sum_i\lambda_i y_i^2$，其中 $y=Q^Tx$。正定性等价于所有 $\lambda_i\gt 0$。若 $A$ 正定，则任意左上角 $k\times k$ 子矩阵 $A_k$ 也正定（在输入后补零），故 $\det A_k\gt 0$。反过来，若这些行列式都为正，则不换行的消元可写成 $A=LDL^T$，且第 $k$ 个主元 $d_k=\det A_k/\det A_{k-1}\gt 0$（ $\det A_0=1$）。此时对非零 $x$ 有 $x^TAx=(L^Tx)^TD(L^Tx)\gt 0$。进一步可写成 Cholesky 分解 $A=GG^T$，其中 $G=LD^{1/2}$。

**二次型的几何。** 在二维中，正定二次型的图像是开口向上的椭圆抛物面。若 $A$ 非零、半正定且奇异，曲面沿零空间方向保持平坦。若 $A$ 有正有负两个特征值，图像为鞍面。正定时，对任意 $h\gt 0$，等高线 $x^TAx=h$ 是椭圆，主轴沿特征向量，半轴长为 $\sqrt{h/\lambda_i}$。 $h=0$ 时等高线只含原点， $h\lt 0$ 时为空集。

**二次型的最小值。** 令 $f(x)=\frac12x^TAx-x^Tb$，梯度 $\nabla f = Ax-b=0$ 给出唯一驻点 $x=A^{-1}b$（正定 ⇒ 可逆）。展开配方：

$$
f(x) = \frac12 (x-A^{-1}b)^T A (x-A^{-1}b) - \frac12 b^T A^{-1} b
$$

第一项恒 $\ge 0$，故 $x=A^{-1}b$ 是最小值点。求解正定系统因此等价于“找碗底”，这是共轭梯度法等优化算法的几何起点。注意 $A^TA$（列无关时）必为正定， $A^TA$ 半正定恒成立——[最小二乘](least-squares.md)的正规方程因此总有好的能量结构。

**半正定。** 实对称矩阵半正定，指 $x^TAx\ge0$ 对所有 $x$ 成立，等价于所有特征值非负，也等价于所有主子式（同一组行列指标，允许跳号）非负。证明后一个等价关系时，先注意半正定矩阵的每个主子矩阵都半正定，故其行列式非负。反过来，若所有主子式都非负，则 $\det(A+tI)$ 的每个系数都是同阶主子式的和（首项为 $t^n$），所以 $t\gt 0$ 时行列式为正。这排除了负特征值。只检查左上主子式会漏掉 $\operatorname{diag}(0,-1)$，它的两个左上主子式都是零。

## 例题与检验

给定下面的矩阵与右端。

$$
A=\begin{pmatrix}2&1 \cr 1&2\end{pmatrix},\qquad b=(1,0)^T.
$$

左上主子式依次为 $2,3$，所以消元主元是 $2,3/2$，矩阵正定。由 $Ax=b$ 得 $x_{\star}=(2/3,-1/3)^T$。代入配方公式，最小值为 $-\frac12b^Tx_{\star}=-1/3$。

## 逻辑依赖

- **主要前置** [对称矩阵与谱定理](symmetric-matrices-and-spectral-theorem.md)
- **其他前置** [特征值与特征向量](eigenvalues-and-eigenvectors.md)

## 后续概念

- 无

## 简要总结

正定矩阵把“正性”翻译成可检验的代数条件（特征值、主元、主子式、能量），并把最小值问题几何化为找碗底。它在优化、力学（刚度矩阵）、统计（协方差矩阵）中无处不在，是[对称矩阵与谱定理](symmetric-matrices-and-spectral-theorem.md)最富应用的一章。

## 课程资料

MIT OCW 18.06 [第 25 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-25-symmetric-matrices-and-positive-definiteness/)、[第 27 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-27-positive-definite-matrices-and-minima/)
