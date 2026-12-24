# 基变换

## 一句话定义

基变换矩阵把同一个向量从一组坐标转换到另一组坐标。对线性算子，若输入与输出同时从同一旧基换到同一新基，两个表示矩阵互为相似。

## 核心公式

$$
[x]_{\mathrm{old}}=M[x]_{\mathrm{new}},
\qquad M=\big[\thinspace [w_1]_{\mathrm{old}}\quad\cdots\quad [w_n]_{\mathrm{old}}\thinspace\big]
$$

$$
B=M^{-1}AM\qquad(\text{同一算子统一换基})
$$

$$
B=M_{\mathrm{out}}^{-1} A M_{\mathrm{in}}
\qquad (\text{输入空间和输出空间分别换基})
$$

## 推导与说明

**换基的方向。** 设 $w_1,\ldots,w_n$ 是新基。若新坐标为 $c$，原向量就是 $\sum_i c_i w_i$，它的旧坐标为 $Mc$。因此 $M$ 将新坐标转换为旧坐标， $M^{-1}$ 则做反向转换。旧基取标准基时， $M$ 的各列就是新基向量的标准坐标。

**输入和输出分别换基。** 对 $T:V\to W$，设 $A$ 是旧坐标下的矩阵。先将输入的新坐标 $c$ 换成旧坐标 $M_{\mathrm{in}}c$，再用 $A$ 计算输出的旧坐标，最后左乘 $M_{\mathrm{out}}^{-1}$ 得输出的新坐标。当 $V=W$ 且输入与输出使用同一个换基矩阵 $M$ 时，结果就是相似变换 $B=M^{-1}AM$。

**对角化的基变换解读。** 若新基取特征向量基 $M=S$（见[特征值与特征向量](eigenvalues-and-eigenvectors.md)、[对角化](diagonalization.md)），则 $S^{-1}AS=\Lambda$：在特征向量基下，变换的矩阵就是对角阵，作用简化为沿各基方向独立伸缩。可见[对角化](diagonalization.md)不过是基变换的特例——找一个让变换“看起来最简单”的基。

**图像压缩。** JPEG 对图像块做离散余弦变换（DCT），将像素值改写成余弦基的系数，再量化系数并编码。换基可让自然图像块的能量集中到少数低频系数，量化是有损步骤。

## 例题与检验

设旧基为标准基，新基为 $w_1=(1,0)^T$、 $w_2=(1,1)^T$，旧矩阵为 $A=\operatorname{diag}(2,3)$。换基矩阵和算子的新矩阵为

$$
M=\begin{pmatrix}1&1 \cr 0&1\end{pmatrix},\qquad
M^{-1}AM=\begin{pmatrix}2&-1 \cr 0&3\end{pmatrix}.
$$

检查第二列， $Aw_2=(2,3)^T=-w_1+3w_2$，所以它的新坐标确为 $(-1,3)^T$。

## 逻辑依赖

- **主要前置** [线性变换](linear-transformations.md)
- **其他前置** [对角化](diagonalization.md)

## 后续概念

- 无

## 简要总结

先确定矩阵把哪套坐标转换到哪一套，再把换坐标放到线性变换的两侧。输入输出使用同一个换基矩阵时，就得到[相似关系](similar-matrices-and-jordan-form.md)。

## 课程资料

MIT OCW 18.06 [第 31 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-31-change-of-basis-image-compression/)
