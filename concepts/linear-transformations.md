# 线性变换

## 一句话定义

线性变换是保持线性组合的映射 $T(cv+dw)=cT(v)+dT(w)$。当输入和输出都是有限维空间时，选定两组基便得到它的矩阵表示。

## 核心公式

$$
T(cv + dw) = c\thinspace T(v) + d\thinspace T(w)
\qquad (\text{线性性})
$$

$$
T(x) = Ax,
\qquad
A = \begin{bmatrix} T(e_1) & \cdots & T(e_n) \end{bmatrix}
\qquad (\text{标准基下的矩阵})
$$

$$
(T_2 \circ T_1)(x) = (A_2 A_1)\thinspace x
\qquad (\text{复合对应矩阵乘法})
$$

## 推导与说明

**定义与例子。** 线性变换把直线映成直线（或点）、把原点映成原点。投影、旋转与伸缩都是线性变换。函数空间里的例子包括微分 $C^1([a,b])\to C([a,b])$ 和定积分 $C([a,b])\to\mathbb R$。反例：平移 $T(v)=v+v_0$（ $v_0\ne0$）不是线性变换—— $T(0)=v_0\ne0$。

**基决定矩阵。** 在 $\mathbb{R}^n$ 的标准基下， $x=\sum x_ie_i$，由线性性 $T(x)=\sum x_iT(e_i)$，把 $T(e_i)$ 排成矩阵 $A$ 的列即得 $T(x)=Ax$。因此**“线性变换 = 矩阵”**，前提是选定了输入与输出空间的基；换基则矩阵改变（见[基变换](change-of-basis.md)）。在选定坐标下， $T$ 的像由 $A$ 的列空间 $C(A)$ 表示， $T$ 的核由 $N(A)$ 表示——[四个基本子空间](four-fundamental-subspaces.md)于是有了“变换视角”的翻译：像空间的维数 = 秩，核的维数 = $n-r$。

**单射、满射与复合。** 若 $T:\mathbb R^n\to\mathbb R^m$，则 $T$ 为单射等价于 $N(A)=\lbrace0\rbrace$ 或 $r=n$，满射等价于 $C(A)=\mathbb R^m$ 或 $r=m$。 $T$ 可逆当且仅当 $r=m=n$。若两个线性变换的输入输出空间可接续，且给中间空间使用同一组坐标，则复合矩阵按 $A_2A_1$ 的顺序相乘。

**无穷维例子。** 在实光滑函数空间 $C^\infty(\mathbb R)$ 上，微分算子 $D=\frac{d}{dx}$ 保持加法和数乘。对任意实数 $\lambda$，非零函数 $f(x)=e^{\lambda x}$ 满足 $Df=\lambda f$，因此是对应于 $\lambda$ 的特征函数。

## 例题与检验

令 $T(x,y,z)=(x+y,y+z)$。三个标准基向量的像依次是 $(1,0)^T$、 $(1,1)^T$、 $(0,1)^T$，将它们作为列得到

$$
A=\begin{pmatrix}1&1&0 \cr 0&1&1\end{pmatrix}.
$$

秩为 $2$，故 $T$ 满射。核由 $(-1,1,-1)^T$ 张成，所以不同输入可以有相同的像。

## 逻辑依赖

- **主要前置** [线性无关、基与维数](independence-basis-and-dimension.md)
- **其他前置** [列空间与零空间](column-space-and-nullspace.md)、[四个基本子空间](four-fundamental-subspaces.md)

## 后续概念

- [基变换](change-of-basis.md)

## 简要总结

线性变换由一组基向量的像唯一决定。矩阵记录这些像的坐标，秩、核与像描述变换如何保留或丢失输入方向。

## 课程资料

MIT OCW 18.06 [第 30 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-30-linear-transformations-and-their-matrices/)
