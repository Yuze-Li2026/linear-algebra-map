# 解的结构与秩

## 一句话定义

若 $Ax=b$ 相容，全部解是特解 $x_p$ 加上零空间 $N(A)$。秩决定自由变量个数，相容性还取决于右端 $b$ 是否在列空间中。

## 核心公式

$$
x_{\text{完整}} = x_p + x_n, \qquad x_n \in N(A)
\qquad (\text{通解} = \text{特解} + \text{零空间})
$$

$$
\operatorname{rank}[A\mid b]=\operatorname{rank}A
\iff b\in C(A)
\iff Ax=b\enspace\text{有解}
$$

$$
r = \text{主元个数} = \dim C(A),
\qquad
\dim N(A) = n - r
$$

## 推导与说明

**为什么“通解 = 特解 + 零空间”？** 若 $Ax_p=b$ 且 $Ax=b$，则 $A(x-x_p)=0$，即 $x-x_p\in N(A)$；反之任何零空间向量加特解仍是解。因此 $Ax=b$ 的解集是零空间的一个“平移”（仿射子空间），解集的仿射维数为 $n-r$。在实数域上，相容时 $n-r=0$ 给出唯一解， $n-r\gt 0$ 给出无穷多解。

**完整求解流程。** 把增广矩阵 $[A\mid b]$ 化为行最简形。若最后一列出现主元，就出现矛盾行，系统无解。否则令所有自由变量为零，解出 $x_p$。再对同一系数矩阵求齐次特殊解 $s_i$，把自由变量坐标依次设为单位向量。用置换矩阵 $Q$ 把系数块 $R$ 的主元列排到前面，可以写成

$$
RQ=\begin{pmatrix}I_r&F \cr 0&0\end{pmatrix}.
$$

保持已经行变换过的右端，按新列顺序求出的解 $z$ 要用 $x=Qz$ 还原。最终通解为

$$
x = x_p + c_1 s_1 + \cdots + c_{n-r} s_{n-r}
$$

**秩与解的存在性、唯一性。** $A$ 是 $m\times n$、秩 $r$ 的矩阵，有四种典型情形：

| 情形 | 含义 | 解的情况 |
| --- | --- | --- |
| $r = m = n$ | 方阵满秩 | 恒有唯一解 |
| $r = m \lt  n$ | 满行秩 | 恒有解，且有无穷多解（ $n-r$ 个自由变量） |
| $r = n \lt  m$ | 满列秩 | 有解时唯一，或根本无解（0 或 1 个解） |
| $r \lt  m,\enspace r \lt  n$ | 秩亏损 | 无解，或有无穷多解 |

满行秩意味着 $C(A)=\mathbb{R}^m$（每个 $b$ 都可解）；满列秩意味着 $N(A)=\lbrace0\rbrace$（解若存在必唯一）。

## 例题与检验

考虑下列系数矩阵和右端。

$$
A=\begin{pmatrix}1&2 \cr 2&4\end{pmatrix},\qquad b=(3,6)^T.
$$

增广矩阵消元后只剩 $x_1+2x_2=3$，所以 $x=(3,0)^T+t(-2,1)^T$。代入原方程可验证参数项被 $A$ 消去。若右端改为 $(3,7)^T$，第二行约化成 $0=1$。

## 逻辑依赖

- **主要前置** [列空间与零空间](column-space-and-nullspace.md)
- **其他前置** [高斯消元](gaussian-elimination.md)

## 后续概念

- [线性无关、基与维数](independence-basis-and-dimension.md)
- [特征值与特征向量](eigenvalues-and-eigenvectors.md)

## 简要总结

先检查 $b\in C(A)$，再用 $n-r$ 判断解是否唯一。用同一方法检查 $(A-\lambda I)x=0$ 是否有非零解，就进入[特征值与特征向量](eigenvalues-and-eigenvectors.md)。

## 课程资料

MIT OCW 18.06 [第 7 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-7-solving-ax-0-pivot-variables-special-solutions/)、[第 8 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-8-solving-ax-b-row-reduced-form-r/)
