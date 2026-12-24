# Markov矩阵与稳态

## 一句话定义

这里采用列随机约定。 $A$ 是非负方阵，每列和为 $1$， $a_{ij}$ 表示从状态 $j$ 到状态 $i$ 的转移概率。稳态是满足 $A\pi=\pi$ 的概率向量。

## 核心公式

$$
A \ge 0\enspace(\text{逐元素}),\qquad
\sum_{i} a_{ij} = 1\enspace\text{对每个}\enspace j
\qquad (\text{Markov 矩阵})
$$

$$
\lambda_1 = 1,
\qquad
|\lambda_i| \le 1\enspace\text{对全部特征值}
$$

$$
u_{k+1}=Au_k,\qquad
\mathbf1^Tu_k=\mathbf1^Tu_0,\qquad
A\pi=\pi,\quad \pi\ge0,\quad \mathbf1^T\pi=1
$$

## 推导与说明

**守恒与谱半径。** $\mathbf1^TA=\mathbf1^T$ 给出左特征值 $1$。转置保留特征多项式，所以 $1$ 也是 $A$ 的特征值。对任意实或复向量 $z$，按列求和可得

$$
\lVert Az\rVert_1\le \sum_{i,j}a_{ij}|z_j|=\sum_j|z_j|=\lVert z\rVert_1.
$$

将 $z$ 取为特征向量即得 $|\lambda|\le1$。稳态概率向量至少存在一个。对任意概率初值，迭代的平均 $\bar u_N=N^{-1}\sum_{k=0}^{N-1}u_k$ 仍在紧的概率单纯形中，且 $A\bar u_N-\bar u_N=(u_N-u_0)/N\to0$。任何收敛子列的极限都是稳态。

**何时收敛到唯一稳态。** 若存在整数 $q\ge1$ 使 $A^q$ 的每个元素都严格为正（ $A$ 为本原矩阵），取 $\varepsilon$ 为 $A^q$ 的最小元素。对分量和为零的 $z$，有 $A^qz=(A^q-\varepsilon\mathbf1\mathbf1^T)z$，右侧矩阵非负且列和为 $\rho=1-n\varepsilon\lt 1$。因此 $\lVert A^qz\rVert_1\le\rho\lVert z\rVert_1$。任意两个稳态的差被 $A^q$ 固定，故只能为零。对任意概率初值， $u_0-\pi$ 的分量和为零。反复使用收缩估计，并用 $\lVert Az\rVert_1\le\lVert z\rVert_1$ 处理剩余的不到 $q$ 步，就得到 $u_k\to\pi$。有限不可约且非周期的链满足这一本原条件。

## 例题与检验

比较三个列随机矩阵。

$$
A=\begin{pmatrix}0.9&0.2 \cr 0.1&0.8\end{pmatrix},\quad
B=\begin{pmatrix}0&1 \cr 1&0\end{pmatrix},\quad
C=\begin{pmatrix}1&1 \cr 0&0\end{pmatrix}.
$$

- 对 $A$，联立 $0.1\pi_1=0.2\pi_2$ 与 $\pi_1+\pi_2=1$，得 $\pi=(2/3,1/3)^T$。向量 $(1,-1)^T$ 对应特征值 $0.7$，因此 $u_k=\pi+0.7^k(u_0-\pi)$。
- 交换矩阵 $B$ 有唯一稳态 $(1/2,1/2)^T$。从 $(1,0)^T$ 出发时，分布在两个状态间交替。
- $C$ 把任意概率初值一步映到稳态 $(1,0)^T$。对所有 $q\ge1$ 都有 $C^q=C$，因此 $C$ 说明本原性只是一个充分条件。

单位矩阵有另一种行为。每个概率向量都是稳态。

## 逻辑依赖

- **主要前置** [特征值与特征向量](eigenvalues-and-eigenvectors.md)
- **其他前置** [对角化](diagonalization.md)、[差分方程与矩阵指数](differential-equations-and-exp-at.md)

## 后续概念

- 无

## 简要总结

列随机矩阵保持概率总量并保证至少一个稳态。若某个矩阵幂逐项为正，则所有概率初值收敛到同一个稳态。周期性或多个闭合状态类都可能改变长期行为。

## 课程资料

MIT OCW 18.06 [第 24 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-24-markov-matrices-fourier-series/) · [Strang 教材第 10.3 节](https://math.mit.edu/~gs/linearalgebra/ila5/linearalgebra5_10-3.pdf)
