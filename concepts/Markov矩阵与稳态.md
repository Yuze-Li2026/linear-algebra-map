# Markov矩阵与稳态

## 一句话定义
Markov 矩阵的每列非负且和为 $1$，代表状态间的转移概率；$u_{k+1}=Au_k$ 的迭代最终收敛到稳态 $u_{\infty}=Au_{\infty}$，即特征值 $\lambda=1$ 的特征向量。

## 核心公式

$$
A \ge 0\ (\text{逐元素}),\qquad
\sum_{i} a_{ij} = 1\ \text{对每个}\ j
\qquad (\text{Markov 矩阵})
$$

$$
\lambda_1 = 1,
\qquad
|\lambda_i| \le 1\ \text{对全部特征值}
$$

$$
u_{k+1} = A u_k
\;\Longrightarrow\;
u_k = c_1 x_1 + c_2\lambda_2^k x_2 + \cdots + c_n\lambda_n^k x_n
\;\longrightarrow\;
u_{\infty}
$$

## 推导与说明
**为什么 $\lambda=1$ 必是特征值？** Markov 矩阵每列和为 $1$，即 $(1,1,\dots,1)A = (1,1,\dots,1)$，所以 $A^T$ 有特征值 $1$；而 $A$ 与 $A^T$ 特征值相同（$\det(A-\lambda I)=\det(A^T-\lambda I)$），故 $A$ 也有特征值 $1$。对应特征向量 $x_1$ 满足 $Ax_1=x_1$，是迭代的“不动点”。

**为什么其余 $|\lambda|\le 1$？** 若 $u$ 是特征向量，取绝对值最大的分量：设 $|u_i|$ 最大，则 $|\lambda||u_i| = |\sum_j a_{ij}u_j| \le \sum_j a_{ij}|u_j| \le |u_i|\sum_j a_{ij} = |u_i|$，故 $|\lambda|\le 1$。若矩阵还有“正性”（所有元素 $>0$），由 Perron–Frobenius 型论证可进一步得 $|\lambda|<1$（$\lambda\ne1$），迭代必收敛。

**收敛到稳态。** 由[[对角化]]（Markov 矩阵特征值互异时），$u_k = c_1x_1 + c_2\lambda_2^k x_2 + \cdots$，当 $k\to\infty$ 时除 $x_1$ 项外全部衰减到零，故 $u_k\to u_{\infty}=c_1x_1$，且 $Au_{\infty}=u_{\infty}$。**稳态只由 $\lambda=1$ 的特征向量决定，与初始状态 $u_0$ 无关**（$c_1$ 由“总量守恒”确定：$\sum_i(u_0)_i$ 在迭代中不变，因为各列和为 $1$）。

**例子。** 人口迁移：$A=\begin{pmatrix} 0.9 & 0.2 \\ 0.1 & 0.8 \end{pmatrix}$（每列和为 $1$），特征值 $1$ 与 $0.7$，稳态为 $x_1=(2/3,1/3)^T$——无论初始分布如何，长期都趋于 $\frac{2}{3}$ 在加州、$\frac{1}{3}$ 在外州。天气模型、PageRank 都是同一模式：这是一类特殊的[[差分方程与矩阵指数]]。

## 逻辑依赖
- 前置：[[特征值与特征向量]]
- 依赖：[[对角化]]、[[差分方程与矩阵指数]]

## 后续概念
- 暂无（图谱终点节点）

## 简要总结
Markov 矩阵把“概率演化”装进特征值框架：列和为 $1$ 保证 $\lambda=1$ 存在，非负性保证其余特征值不越出单位圆，于是任何初始状态都流向唯一的稳态。它是[[差分方程与矩阵指数]]在随机过程中的经典落地。
