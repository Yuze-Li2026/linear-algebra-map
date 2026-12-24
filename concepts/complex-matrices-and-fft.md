# 复数矩阵与快速傅里叶变换

## 一句话定义

复向量空间用共轭转置定义内积。Hermitian 矩阵有实特征值，酉矩阵保持内积。快速傅里叶变换利用单位根结构计算离散傅里叶变换。

## 核心公式

$$
\langle x,y\rangle=x^Hy=\sum_i\bar x_i y_i,
\qquad
A^H = \bar{A}^T
\qquad (\text{共轭转置})
$$

$$
A^H = A
\quad\Longrightarrow\quad
\lambda \in \mathbb{R}
\qquad (\text{Hermitian 矩阵})
$$

$$
U^H U = I
\quad\Longrightarrow\quad
|\lambda| = 1
\qquad (\text{酉矩阵})
$$

$$
F_n = \big( \omega^{jk} \big)_{0\le j,k\le n-1},
\qquad
\omega = e^{2\pi i/n}
\qquad (\text{傅里叶矩阵})
$$

## 推导与说明

**为什么用共轭转置？** 复向量 $x$ 的长度必须定义为 $\lVert x\rVert^2=x^Hx=\sum|x_i|^2$，例如 $x=(1,i)^T$ 满足 $x^Tx=0$，但 $x^Hx=2$。这里取 $\langle x,y\rangle=x^Hy$，对第二个变量线性，对第一个变量共轭线性。投影和最小二乘中的内积运算应使用共轭转置。例如对列标准正交的 $Q$，投影矩阵为 $QQ^H$。

**Hermitian 与酉矩阵。** 与[对称矩阵与谱定理](symmetric-matrices-and-spectral-theorem.md)的证明几乎逐字相同： $Ax=\lambda x \Rightarrow x^HAx=\lambda x^Hx=\bar{\lambda}x^Hx \Rightarrow \lambda\in\mathbb{R}$。酉矩阵是满足 $U^{-1}=U^H$ 的方阵。 $U^HU=I$ 保持长度（ $\lVert Ux\rVert^2=x^HU^HUx=\lVert x\rVert^2$），其特征值满足 $|\lambda|=1$（ $Ux=\lambda x \Rightarrow x^HU^HUx=|\lambda|^2x^Hx=x^Hx$）。Hermitian 矩阵同样有谱定理 $A=U\Lambda U^H$（ $U$ 酉），实对称情形是其特例。

**傅里叶矩阵。** 用 $\omega_n=e^{2\pi i/n}$ 定义 $F_n=(\omega_n^{jk})$。本节取正指数约定，逆变换为 $F_n^H/n$。若前向变换取负指数，则两者的符号互换。单位根求和 $\sum_{j=0}^{n-1}\omega_n^{j(k-\ell)}$ 在 $k=\ell$ 时为 $n$，否则为零，因此 $F_n^HF_n=nI$，归一化后的 $F_n/\sqrt n$ 是酉矩阵。

**FFT 的偶奇拆分。** 对 $2n$ 个样本，先按偶数下标在前、奇数下标在后排列 $x$（下标从 $0$ 开始），记该置换为 $P$。利用 $\omega_{2n}^2=\omega_n$ 和 $\omega_{2n}^n=-1$，可将两个 $n$ 点变换的结果组合为

$$
F_{2n}=
\begin{pmatrix}I&D \cr I&-D\end{pmatrix}
\begin{pmatrix}F_n&0 \cr 0&F_n\end{pmatrix}P,\qquad
D=\operatorname{diag}\big(1,\omega_{2n},\ldots,\omega_{2n}^{n-1}\big).
$$

输入长度 $N$ 是 $2$ 的幂时，每层的组合运算合计 $O(N)$，共有 $\log_2 N$ 层，因此基二 FFT 的复杂度为 $O(N\log N)$。直接矩阵乘法的代价为 $O(N^2)$。

## 例题与检验

取 $x=(0,1,0,0)^T$，则 $F_4x=(1,i,-1,-i)^T$，正好是 $F_4$ 中下标为 $1$ 的那一列。按偶奇拆分，偶数项变换得到 $(0,0)^T$，奇数项变换得到 $(1,1)^T$。乘 $D=\operatorname{diag}(1,i)$ 后合并，仍得 $(1,i,-1,-i)^T$。

## 逻辑依赖

- **主要前置** [傅里叶级数与正交基](fourier-series-and-orthogonal-bases.md)
- **其他前置** [特征值与特征向量](eigenvalues-and-eigenvectors.md)、[矩阵乘法与逆矩阵](matrix-multiplication-and-inverses.md)

## 后续概念

- 无

## 简要总结

复数矩阵把正交性从 $\mathbb{R}^n$ 推广到 $\mathbb{C}^n$（共轭转置、Hermitian、酉），傅里叶矩阵则是两者的结晶：既是一组正交基（谱分析），又有递归结构（FFT 算法），是课程“结构 + 应用”风格的收官之笔。

## 课程资料

MIT OCW 18.06 [第 26 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-26-complex-matrices-fast-fourier-transform/)
