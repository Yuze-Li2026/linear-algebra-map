# 相似矩阵与Jordan标准形

## 一句话定义
相似矩阵 $B=M^{-1}AM$ 是“同一线性变换在不同基下的矩阵”，拥有相同的特征值；不可对角化的矩阵仍可化为几乎对角的 Jordan 标准形 $J=M^{-1}AM$。

## 核心公式

$$
B = M^{-1} A M
\qquad (\text{相似变换};\ M\ \text{可逆})
$$

$$
\det(B-\lambda I) = \det(A-\lambda I)
\;\Longrightarrow\;
\text{相似矩阵特征值相同}
$$

$$
J = \begin{pmatrix} J_1 & & \\ & \ddots & \\ & & J_s \end{pmatrix},
\qquad
J_k = \begin{pmatrix} \lambda_k & 1 & & \\ & \lambda_k & \ddots & \\ & & \ddots & 1 \\ & & & \lambda_k \end{pmatrix}
\qquad (\text{Jordan 块})
$$

## 推导与说明
**相似为什么重要。** $\det(M^{-1}AM-\lambda I)=\det(M^{-1}(A-\lambda I)M)=\det(A-\lambda I)$（用[[行列式]]的乘积规则与 $\det M^{-1}=1/\det M$），所以相似矩阵有相同的特征多项式、特征值、迹与行列式。反过来特征值相同**不保证**相似（如 $\begin{pmatrix}0&1\\0&0\end{pmatrix}$ 与零矩阵特征值都为 $0$ 但秩不同）。特征向量在相似下按 $x\mapsto M^{-1}x$ 变换。

**与对角化的关系。** [[对角化]] $A=S\Lambda S^{-1}$ 意味着 $A$ 与对角阵 $\Lambda$ 相似——对角化是“相似到最简”。当特征向量不足 $n$ 个（几何重数 < 代数重数）时，不能相似到对角阵，只能相似到 Jordan 标准形。

**Jordan 标准形。** 每个复方阵都相似于一个 Jordan 标准形：对角线上是特征值，某些块的主对角线上方有 $1$。Jordan 块 $J_k=\lambda_k I + N$，其中 $N$ 是“移位”矩阵，满足 $N^d=0$（幂零）。广义特征向量（$(A-\lambda I)^m x=0$ 的解）构成 Jordan 基。例如 $\begin{pmatrix} 5 & 1 \\ 0 & 5 \end{pmatrix}$ 就是特征值 $5$（二重）不可对角化时的 $2\times2$ Jordan 块。

**Jordan 形的用途。** 幂次 $J_k^m = \lambda_k^m I + m\lambda_k^{m-1}N + \cdots$（二项式展开到 $N$ 的幂零阶数为止），因此 $e^{Jt}$、$A^k$ 都能显式计算，[[差分方程与矩阵指数]]在不可对角化时仍可求解；同时它也精确回答了“两个矩阵何时相似”（有相同的 Jordan 块结构）。在[[基变换]]的语言里，Jordan 形说明即使找不到全特征向量基，也能找到让矩阵“几乎对角”的基。

## 逻辑依赖
- 前置：[[对角化]]
- 依赖：[[特征值与特征向量]]

## 后续概念
- 暂无（图谱终点节点）

## 简要总结
相似是线性代数的“等价关系”：它滤掉基的选择，只保留变换的本质（特征值、Jordan 结构）。Jordan 标准形为[[对角化]]画上句号——任何矩阵都有标准形，只是未必是对角阵。
