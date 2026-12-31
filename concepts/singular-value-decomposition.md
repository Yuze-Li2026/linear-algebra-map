# 奇异值分解

## 一句话定义

每个实 $m\times n$ 矩阵都有奇异值分解（SVD） $A=U\Sigma V^T$。两侧的正交基分别属于输出空间和输入空间，中间的矩形对角矩阵给出各方向的非负伸缩倍数。

## 核心公式

$$
A = U \Sigma V^T,
\qquad
U^T U = I_m,\quad V^T V = I_n,\quad \Sigma\in\mathbb R^{m\times n}
$$

$$
\begin{aligned}
Av_i &=\sigma_i u_i,\quad A^Tu_i=\sigma_i v_i\quad(1\le i\le r), \cr
A^TA &= V\Sigma^T\Sigma V^T,\quad AA^T=U\Sigma\Sigma^T U^T.
\end{aligned}
$$

$$
A = \sigma_1 u_1 v_1^T + \sigma_2 u_2 v_2^T + \cdots + \sigma_r u_r v_r^T
\qquad (\text{秩一矩阵之和})
$$

## 推导与说明

**从 $A^TA$ 出发。** $A^TA$ 是 $n\times n$ 对称半正定矩阵，由[对称矩阵与谱定理](symmetric-matrices-and-spectral-theorem.md)存在正交的 $V$ 使 $A^TA=V\Lambda V^T$，特征值 $\lambda_i\ge0$。令 $p=\min(m,n)$、 $r=\operatorname{rank}(A)$，并按非增顺序取前 $p$ 个特征值的平方根作为 $\sigma_1,\ldots,\sigma_p$。前 $r$ 个为正，余下为零，因为 $N(A^TA)=N(A)$。取 $u_i = \frac{1}{\sigma_i}Av_i$（ $i\le r$）：这些 $u_i$ 两两正交且单位长（ $u_i^Tu_j = \frac{1}{\sigma_i\sigma_j}v_i^TA^TAv_j = \frac{\lambda_j}{\sigma_i\sigma_j}v_i^Tv_j = \delta_{ij}$），再补足 $U$ 的其余列（ $N(A^T)$ 的基，用 [Gram-Schmidt正交化与QR分解](gram-schmidt-and-qr.md) 或直接取正交补基）。

**四个基本子空间。** $v_1,\ldots,v_r$ 张成行空间，余下 $v_i$ 张成零空间。 $u_1,\ldots,u_r$ 张成列空间，余下 $u_i$ 张成左零空间。四组向量各自在相应的空间中构成标准正交基。只保存非零奇异值对应的列，可写成紧 SVD $U_r\Sigma_rV_r^T$，也就是上面的秩一分解。

**低秩近似。** 对 $0\le k\lt r$，截断前 $k$ 项得到 $A_k$。Eckart–Young 定理说，它在所有秩至多为 $k$ 的矩阵中达到最小误差。谱范数误差为 $\lVert A-A_k\rVert_2=\sigma_{k+1}$，Frobenius 范数误差为 $\lVert A-A_k\rVert_F=(\sum_{i\gt k}\sigma_i^2)^{1/2}$。谱范数的下界可直接验证：任何秩至多为 $k$ 的 $B$ 在 $\operatorname{span}(v_1,\ldots,v_{k+1})$ 上都有单位零向量 $z$，故 $\lVert A-B\rVert_2\ge\lVert(A-B)z\rVert=\lVert Az\rVert\ge\sigma_{k+1}$。 $k\ge r$ 时可直接保留 $A$。

**几何与条件数。** $V^T$ 和 $U$ 是正交坐标变换， $\Sigma$ 伸缩各方向并消去输入零空间。单位球体的像是在列空间中的椭球体，半轴为非零奇异值。最大的奇异值满足 $\sigma_1=\max_{\lVert x\rVert=1}\lVert Ax\rVert$。对满列秩或满行秩的非空矩阵，令 $p=\min(m,n)$，二范数条件数为 $\kappa_2(A)=\lVert A\rVert_2\lVert A^+\rVert_2=\sigma_1/\sigma_p$。这里的 $A^+$ 是伪逆；秩亏时最小奇异值为零，通常将满秩求解问题的条件数记为无穷大（不可逆方阵的情形尤其如此）。复矩阵也有 SVD，此时两侧矩阵为酉矩阵， $V^T$ 换成 $V^H$。

## 例题与检验

对下面的 $A$，可算得 $A^TA=\operatorname{diag}(4,9,0)$。取 $V$ 的列依次为 $e_2,e_1,e_3$，取 $U=I_2$。对应的 $\Sigma$ 将奇异值 $3,2$ 放在矩形对角线上。

$$
A=\begin{pmatrix}0&3&0 \cr 2&0&0\end{pmatrix},\qquad
\Sigma=\begin{pmatrix}3&0&0 \cr 0&2&0\end{pmatrix}.
$$

只保留第一项会舍掉 $2e_2e_1^T$，其谱范数和 Frobenius 范数均为 $2$。其中秩一项的左向量属于 $\mathbb R^2$，右向量属于 $\mathbb R^3$。

## 逻辑依赖

- **主要前置** [对称矩阵与谱定理](symmetric-matrices-and-spectral-theorem.md)
- **其他前置** [Gram-Schmidt正交化与QR分解](gram-schmidt-and-qr.md)、[四个基本子空间](four-fundamental-subspaces.md)、[矩阵空间与秩一矩阵](matrix-spaces-and-rank-one.md)

## 后续概念

- [左逆、右逆与伪逆](left-right-and-pseudoinverse.md)

## 简要总结

SVD 将输入空间的正交方向与输出空间的正交方向配对。保留最大的奇异值可做低秩近似，将非零奇异值逐个取倒数可构造[伪逆](left-right-and-pseudoinverse.md)。

## 课程资料

MIT OCW 18.06 [第 29 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-29-singular-value-decomposition/) · [MIT 18.065 第 7 讲 · Eckart–Young 定理](https://www.ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/resources/lecture-7-eckart-young-the-closest-rank-k-matrix-to-a/)
