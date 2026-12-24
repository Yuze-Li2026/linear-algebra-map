# 差分方程与矩阵指数

## 一句话定义

常系数齐次差分系统 $u_{k+1}=Au_k$ 由矩阵幂演化，常系数齐次微分系统 $u'=Au$ 由矩阵指数演化。 $A$ 可对角化时，两种演化都能按特征方向分别计算。

## 核心公式

$$
\begin{aligned}
u_{k+1} &= Au_k \quad\Longrightarrow\quad u_k=A^k u_0 \quad(k\ge0), \cr
u'(t) &= Au(t) \quad\Longrightarrow\quad u(t)=e^{At}u(0).
\end{aligned}
$$

$$
A=S\Lambda S^{-1}
\quad\Longrightarrow\quad
A^k=S\Lambda^kS^{-1},\qquad e^{At}=Se^{\Lambda t}S^{-1}
$$

$$
e^{\Lambda t} = \operatorname{diag}(e^{\lambda_1 t},\dots,e^{\lambda_n t}),
\qquad
e^{A} = I + A + \frac{A^2}{2!} + \frac{A^3}{3!} + \cdots
$$

## 推导与说明

**差分方程。** 逐项迭代 $u_k = A^k u_0$；若 $A$ 可对角化，把 $u_0$ 在特征向量基下展开 $u_0 = c_1x_1+\cdots+c_nx_n$，则

$$
u_k = c_1\lambda_1^k x_1 + \cdots + c_n\lambda_n^k x_n
$$

某个方向只有在其初始系数 $c_i$ 非零时才出现。 $|\lambda_i|\lt 1$ 的分量衰减， $|\lambda_i|\gt 1$ 的分量增长， $\lambda_i=1$ 的分量保持不变， $\lambda_i=-1$ 的分量交替变号。非实特征值使对应实不变平面上的分量发生振荡。

**微分方程。** 标量方程 $u'=\lambda u$ 的解是 $e^{\lambda t}u(0)$；对矩阵方程，每个特征方向同样满足标量方程。定义矩阵指数为幂级数（对任何方阵收敛）。以 $t$ 作为变量逐项求导可得 $(e^{At})'=Ae^{At}$，且 $e^{A0}=I$。当 $A=S\Lambda S^{-1}$ 可对角化时：

$$
e^{At} = S e^{\Lambda t} S^{-1},
\qquad
u(t) = c_1 e^{\lambda_1 t} x_1 + \cdots + c_n e^{\lambda_n t} x_n
$$

**渐近稳定。** 所有初值的连续时间解都趋于零，当且仅当所有特征值满足 $\operatorname{Re}\lambda_i\lt 0$。所有初值的离散时间解都趋于零，当且仅当所有 $|\lambda_i|\lt 1$。这两条结论也适用于不可对角化的矩阵。[Jordan 块](similar-matrices-and-jordan-form.md)会引入多项式因子，严格衰减的指数仍压过它，但位于稳定边界的较大 Jordan 块可使解无界。

**二阶方程降为一阶系统。** 对常数 $b,c$，令 $u=(y,y')^T$，就可以将 $y''+by'+cy=0$ 改写为

$$
u' = \begin{pmatrix} 0 & 1 \cr -c & -b \end{pmatrix} u,
\qquad
\text{特征方程}\enspace\lambda^2 + b\lambda + c = 0
$$

若 $AB=BA$，则 $e^{A+B}=e^Ae^B$。一般矩阵的指数乘法需要检查交换条件。

## 例题与检验

取初值 $u_0=(0,1)^T$，并令

$$
A=\begin{pmatrix}-1&1 \cr 0&-1\end{pmatrix}=-I+N,\qquad N^2=0.
$$

连续系统给出 $u(t)=e^{-t}(t,1)^T\to0$，直接求导可验证微分方程。离散系统给出 $u_k=(-1)^k(-k,1)^T$，代入递推可验证，且范数随 $k$ 增长。

## 逻辑依赖

- **主要前置** [对角化](diagonalization.md)

## 后续概念

- [Markov矩阵与稳态](markov-matrices-and-steady-state.md)

## 简要总结

差分系统用 $A^k$，微分系统用 $e^{At}$。判断所有初值的解是否趋于零，只需看特征值是否严格落在对应的稳定区域内。在单位圆或虚轴上，还要检查 Jordan 块的大小才能判断解是否有界。

## 课程资料

MIT OCW 18.06 [第 23 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-23-differential-equations-and-exp-at/)
