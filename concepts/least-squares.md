# 最小二乘

## 一句话定义

最小二乘求使残差的平方长度 $\lVert Ax-b\rVert^2$ 最小的系数向量 $\hat x$。拟合值 $A\hat x$ 是 $b$ 在列空间上的正交投影。

## 核心公式

$$
A^T A \hat{x} = A^T b
\qquad (\text{正规方程})
$$

$$
\hat{x} = (A^T A)^{-1} A^T b
\qquad (A\enspace\text{列无关时})
$$

$$
e = b - A\hat{x} \perp C(A),
\qquad
\lVert e\rVert^2 = \lVert b\rVert^2 - \lVert p\rVert^2
$$

## 推导与说明

**为什么是投影。** 设 $A$ 是任意实 $m\times n$ 矩阵。对任意 $x$， $Ax\in C(A)$；由[投影](projections.md)，列空间中离 $b$ 最近的点是投影 $p=A\hat{x}$，误差 $e\perp C(A)$，即 $A^T(b-A\hat{x})=0$，展开即得正规方程。反之，任何满足正规方程的 $\hat x$ 都有正交残差，所以 $A\hat x$ 必等于 $p$。投影点总存在且唯一，所有最小二乘解组成 $\hat x+N(A)$；系数向量唯一当且仅当 $A$ 列满秩。若原系统有解，则残差最小值为零。

**拟合直线。** 数据点 $(t_i,b_i)$ 拟合成直线 $b=C+Dt$，代入得方程组

$$
\begin{pmatrix} 1 & t_1 \cr \vdots & \vdots \cr 1 & t_m \end{pmatrix}
\begin{pmatrix} C \cr D \end{pmatrix}
= \begin{pmatrix} b_1 \cr \vdots \cr b_m \end{pmatrix}
$$

以 $\sum_i (b_i-C-Dt_i)^2$ 为目标函数可求出最佳拟合的 $C,D$。若至少两个 $t_i$ 不同，拟合系数唯一。正规方程变为

$$
\begin{pmatrix} m & \sum t_i \cr \sum t_i & \sum t_i^2 \end{pmatrix}
\begin{pmatrix} C \cr D \end{pmatrix}
= \begin{pmatrix} \sum b_i \cr \sum t_i b_i \end{pmatrix}
$$

**误差的几何。** $b = p + e$， $p\in C(A)$、 $e\in N(A^T)$ 是[四个基本子空间](four-fundamental-subspaces.md)中的正交分解，故 $\lVert b\rVert^2=\lVert p\rVert^2+\lVert e\rVert^2$。拟合质量可用 $\lVert e\rVert$ 衡量；误差向量的每个分量是各数据点的“残差”。

**数值计算。** 满列秩时有 $\kappa_2(A^TA)=\kappa_2(A)^2$。可用 Householder [QR 分解](gram-schmidt-and-qr.md)求解三角系统 $R\hat x=Q^Tb$，避免显式形成 $A^TA$。秩亏时可用 SVD 和[左逆、右逆与伪逆](left-right-and-pseudoinverse.md)取最小范数解。

## 例题与检验

对数据 $(0,1),(1,2),(2,2)$ 拟合 $C+Dt$。正规方程为 $3C+3D=5$ 与 $3C+5D=6$，解为 $C=7/6$、 $D=1/2$。残差 $(-1/6,1/3,-1/6)^T$ 的分量和为零，与时间列 $(0,1,2)^T$ 的点积也为零，因而满足正规方程。

## 逻辑依赖

- **主要前置** [投影](projections.md)

## 后续概念

- [左逆、右逆与伪逆](left-right-and-pseudoinverse.md)

## 简要总结

最小二乘拟合值由列空间的正交投影决定，系数的唯一性由列秩决定。满列秩时可用 QR 求解，秩亏时伪逆给出唯一的最小范数解。

## 课程资料

MIT OCW 18.06 [第 16 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/)
