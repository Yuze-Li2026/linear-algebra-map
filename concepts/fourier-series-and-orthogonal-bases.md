# 傅里叶级数与正交基

## 一句话定义

傅里叶级数用常数、正弦和余弦表示平方可积的周期函数。每个傅里叶系数由内积投影给出，级数首先在均方意义下收敛。

## 核心公式

$$
(f,g) = \int_{0}^{2\pi} f(x)\thinspace g(x)\thinspace dx
\qquad (\text{函数内积})
$$

$$
\begin{aligned}
a_0 &= \frac1{2\pi}\int_0^{2\pi} f(x)\thinspace dx, \cr
a_k &= \frac1\pi\int_0^{2\pi} f(x)\cos(kx)\thinspace dx,\qquad
b_k = \frac1\pi\int_0^{2\pi} f(x)\sin(kx)\thinspace dx,\quad k\ge1 .
\end{aligned}
$$

$$
S_N(x)=a_0+\sum_{k=1}^{N}\big(a_k\cos(kx)+b_k\sin(kx)\big),
\qquad \lVert f-S_N\rVert_{L^2}\longrightarrow0
$$

## 推导与说明

**函数空间。** 这里使用实空间 $L^2([0,2\pi])$。平方可积的函数按逐点规则相加和数乘，几乎处处相等的函数视为同一个元素。这样 $(f,g)=\int fg\thinspace dx$ 才给出正定的内积。

**正弦余弦系的正交性。** 用积化和差直接验证：对正整数 $j,k$，三种内积按如下规则消失。

$$
\int_0^{2\pi} \cos jx\cos kx\thinspace dx = 0,\quad
\int_0^{2\pi} \sin jx\sin kx\thinspace dx = 0,\quad
\int_0^{2\pi} \cos jx\sin kx\thinspace dx = 0
\quad(\text{前两式 }j\ne k,\enspace\text{第三式任意 }j,k)
$$

对 $k\ge1$， $\sin(kx)$ 和 $\cos(kx)$ 的平方积分均为 $\pi$，它们都与常函数 $1$ 正交，而 $\lVert1\rVert_{L^2}^2=2\pi$。完备性来自三角多项式在 $L^2$ 中稠密的定理，因此部分和趋于 $f$。若周期延拓分段 $C^1$（每段延拓到闭区间），级数逐点收敛到左右极限的平均，连续点处该值就是 $f(x)$。

**有限维投影。** 子空间 $V_N=\operatorname{span}\lbrace1,\cos x,\sin x,\ldots,\cos(Nx),\sin(Nx)\rbrace$ 有 $2N+1$ 个正交基函数。令 $f-S_N$ 与每个基函数正交即可得到各系数。由勾股定理， $S_N$ 唯一最小化 $V_N$ 上的平方误差积分。这里 $a_0$ 就是均值。有的教材用 $a_0/2$ 写同一个常数项，此时对 $a_0$ 的定义相应加倍。

## 例题与检验

取 $f(x)=2+3\cos(2x)-\sin x$，按正交关系得到 $a_0=2$、 $a_2=3$、 $b_1=-1$，其余系数为零。只保留一阶及以下频率时， $S_1(x)=2-\sin x$，平方误差为 $9\int_0^{2\pi}\cos^2(2x)\thinspace dx=9\pi$。

## 逻辑依赖

- **主要前置** [正交性](orthogonality.md)
- **其他前置** [Gram-Schmidt正交化与QR分解](gram-schmidt-and-qr.md)

## 后续概念

- [复数矩阵与快速傅里叶变换](complex-matrices-and-fft.md)

## 简要总结

傅里叶级数是线性代数思想“溢出”到函数空间的范例：正交基 + 投影 = 系数公式。它把[正交性](orthogonality.md)、[投影](projections.md)与 [Gram-Schmidt正交化与QR分解](gram-schmidt-and-qr.md) 串成一条线，并直接引出[复数矩阵与快速傅里叶变换](complex-matrices-and-fft.md)中的傅里叶矩阵与 FFT。

## 课程资料

MIT OCW 18.06 [第 24 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-24-markov-matrices-fourier-series/) · [MIT 18.03SC 傅里叶级数的收敛](https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/8e4435afa4190fbea3a462ee8f00a795_MIT18_03SCF11_s22_5text.pdf)
