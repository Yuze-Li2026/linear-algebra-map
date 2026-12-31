# 对角化

## 一句话定义

若 $n\times n$ 矩阵有 $n$ 个线性无关的特征向量，则 $A=S\Lambda S^{-1}$：在以特征向量为基的坐标系里， $A$ 的作用就是沿各方向独立伸缩，幂次 $A^k=S\Lambda^kS^{-1}$ 因此唾手可得。

## 核心公式

$$
A S = S \Lambda\quad(S\enspace\text{可逆})
\qquad\Longleftrightarrow\qquad
A = S \Lambda S^{-1},
\qquad
\Lambda = \operatorname{diag}(\lambda_1,\dots,\lambda_n)
$$

$$
A^k = S \Lambda^k S^{-1}
\qquad (k\in\mathbb Z,\enspace k\ge1),\qquad A^0=I
$$

$$
n\text{ 个互异的特征值均在所选数域内}\quad\Longrightarrow\quad\text{可对角化}
$$

## 推导与说明

**从特征方程到分解。** 把 $n$ 个特征方程 $Ax_i=\lambda_i x_i$ 并排写成矩阵： $A[x_1\cdots x_n] = [x_1\cdots x_n]\operatorname{diag}(\lambda_i)$，即 $AS=S\Lambda$。若特征向量组 $x_1,\dots,x_n$ 线性无关， $S$ 可逆，便得 $A=S\Lambda S^{-1}$。可对角化的**充要条件**是有 $n$ 个线性无关的特征向量：在所选数域上，特征多项式必须完全分裂，并且每个特征值的几何重数等于代数重数。

**互异特征值对应的特征向量线性无关。** 设 $c_1x_1+\cdots+c_kx_k=0$。左乘 $(A-\lambda_k I)$ 消去 $x_k$ 项，其余各项为 $c_i(\lambda_i-\lambda_k)x_i$。因为 $\lambda_i-\lambda_k\ne0$，归纳假设给出 $c_1=\cdots=c_{k-1}=0$，代回原式又得 $c_k=0$。因此，只要在所选数域上有 $n$ 个互异特征值，便可用相应的特征向量构成基。有重根时应检查各特征空间的维数。

**幂次与极限。** $A^k=(S\Lambda S^{-1})^k=S\Lambda^kS^{-1}$，所以可逐个检查 $\lambda_i^k$。所有 $|\lambda_i|\lt 1$ 时， $A^k\to0$；存在 $|\lambda_i|\gt 1$ 时， $A^k$ 在矩阵范数下无界。单位圆上的 $1$ 分量保持不变，其余单位模特征值的分量会持续振荡。若要算负整数次幂，还需 $A$ 可逆。

**几何意义。** $A=S\Lambda S^{-1}$ 读作“换到特征向量基（ $S^{-1}$）→ 各方向独立伸缩（ $\Lambda$）→ 换回原基（ $S$）”。特征向量基是矩阵的“自然坐标系”，这与[基变换](change-of-basis.md)的语言完全一致：对角化就是找一个基，使线性变换的矩阵成为对角阵。

## 例题与检验

对下列矩阵 $A$，取 $x_1=(1,0)^T$ 和 $x_2=(-1,1)^T$，对应特征值 $2$ 和 $1$。令 $S$ 以 $x_1,x_2$ 为列。验证 $AS=S\operatorname{diag}(2,1)$ 后，便可算出右侧的矩阵幂。

$$
A=\begin{pmatrix}2&1 \cr 0&1\end{pmatrix},\qquad
A^k=\begin{pmatrix}2^k&2^k-1 \cr 0&1\end{pmatrix}.
$$

## 逻辑依赖

- **主要前置** [特征值与特征向量](eigenvalues-and-eigenvectors.md)
- **其他前置** [线性无关、基与维数](independence-basis-and-dimension.md)

## 后续概念

- [差分方程与矩阵指数](differential-equations-and-exp-at.md)
- [Markov矩阵与稳态](markov-matrices-and-steady-state.md)
- [基变换](change-of-basis.md)
- [相似矩阵与Jordan标准形](similar-matrices-and-jordan-form.md)

## 简要总结

对角化是特征值理论的“兑现”：它把矩阵幂、差分方程、微分方程都化为对角元上的初等运算。当对角化失败时，[相似矩阵与Jordan标准形](similar-matrices-and-jordan-form.md)给出退而求其次的标准形，思想一脉相承。

## 课程资料

MIT OCW 18.06 [第 22 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-22-diagonalization-and-powers-of-a/)
