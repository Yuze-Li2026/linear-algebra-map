# 特征值与特征向量

## 一句话定义

对方阵 $A$，若非零向量 $x$ 满足 $Ax=\lambda x$，则 $\lambda$ 是特征值， $x$ 是对应的特征向量。允许 $\lambda=0$，而实矩阵也可能具有复特征值。

## 核心公式

$$
A x = \lambda x
\qquad\Longleftrightarrow\qquad
(A - \lambda I) x = 0
\qquad(x\ne0)
$$

$$
\det(A - \lambda I) = 0
\qquad (\text{特征方程，}\enspace n\enspace\text{次多项式})
$$

$$
\sum_{i=1}^{n} \lambda_i = \operatorname{tr}(A),
\qquad
\prod_{i=1}^{n} \lambda_i = \det A
$$

## 推导与说明

**求解流程。** 把 $Ax=\lambda x$ 改写为 $(A-\lambda I)x=0$。要存在非零解 $x$，矩阵 $A-\lambda I$ 必须奇异，即 $\det(A-\lambda I)=0$。对于求得的每个 $\lambda$，用[零空间的求法](column-space-and-nullspace.md)解出对应的非零向量。特征值可以是复数，例如平面上逆时针旋转 $90^\circ$ 对应的特征值是 $\pm i$。代数重数是特征多项式中根的重数。几何重数是 $N(A-\lambda I)$ 的维数，至少为 $1$，且不超过代数重数。迹和行列式公式按代数重数计入全部复特征值。

**典型例子。** 投影矩阵 $P$： $P^2=P$，若 $Px=\lambda x$ 则 $\lambda x = P^2x = \lambda^2 x$，故 $\lambda\in\lbrace0,1\rbrace$——投影方向特征值 $1$，被压掉的方向特征值 $0$。关于过原点的超平面的线性反射在切向上作用为 $1$，在法向上作用为 $-1$。上三角矩阵的特征值就在对角线上（ $A-\lambda I$ 仍是三角，行列式为对角元乘积）。

**迹与行列式。** 取特征多项式 $p(\lambda)=\det(A-\lambda I)$。行列式展开中， $\lambda^{n-1}$ 的项只能来自主对角线乘积，系数为 $(-1)^{n-1}\operatorname{tr}(A)$。而从 $p(\lambda)=\prod_{i=1}^n(\lambda_i-\lambda)$ 读取同一个系数，得到 $(-1)^{n-1}\sum_i\lambda_i$。令 $\lambda=0$ 则得到 $\det A=\prod_i\lambda_i$。[相似变换](similar-matrices-and-jordan-form.md)保留特征多项式，因此保留特征值、迹和行列式。

**行操作与谱。** 消元一般会改变特征值，因为它只在左侧乘初等矩阵。若 $\mathbf 1^TA=c\mathbf 1^T$，则 $c$ 特别地是一个左特征值。例如[Markov矩阵与稳态](markov-matrices-and-steady-state.md)中的列和为 $1$，因此有特征值 $1$。

## 例题与检验

考虑下面的上三角矩阵。

$$
A=\begin{pmatrix}2&1 \cr 0&2\end{pmatrix}.
$$

特征多项式为 $(2-\lambda)^2$，唯一特征值 $2$ 的代数重数是 $2$。解 $(A-2I)x=0$ 得 $x_2=0$，故几何重数为 $1$， $e_1$ 是一个特征向量。迹 $4$ 和行列式 $4$ 分别与按重数计的特征值之和、积相符。

## 逻辑依赖

- **主要前置** [行列式](determinants.md)
- **其他前置** [解的结构与秩](complete-solution-and-rank.md)、[线性无关、基与维数](independence-basis-and-dimension.md)

## 后续概念

- [对角化](diagonalization.md)
- [Markov矩阵与稳态](markov-matrices-and-steady-state.md)
- [对称矩阵与谱定理](symmetric-matrices-and-spectral-theorem.md)
- [正定矩阵](positive-definite-matrices.md)
- [相似矩阵与Jordan标准形](similar-matrices-and-jordan-form.md)
- [复数矩阵与快速傅里叶变换](complex-matrices-and-fft.md)

## 简要总结

在特征向量方向上，矩阵只乘一个标量。若这些方向能组成一组基，[对角化](diagonalization.md)就能把矩阵幂和矩阵指数化为各特征值上的标量运算。

## 课程资料

MIT OCW 18.06 [第 21 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-21-eigenvalues-and-eigenvectors/)
