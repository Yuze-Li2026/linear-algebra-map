# 图与网络

## 一句话定义

对无自环图的每条边任选方向，用边编号作行号、节点编号作列号，构成关联矩阵 $A$。 $Ax$ 给出沿边的电位降， $A^Ty$ 给出各节点的净流出量。

## 核心公式

$$
A_{ij} = \begin{cases} +1 & \text{边}\enspace i\enspace\text{从节点}\enspace j\enspace\text{出发} \cr -1 & \text{边}\enspace i\enspace\text{到达节点}\enspace j \cr 0 & \text{否则} \end{cases}
$$

$$
A x = \text{边的电位差向量},
\qquad
A^T y = \text{节点的净流量向量}
$$

$$
\operatorname{rank}A=n-c,
\qquad
\dim N(A^T)=m-n+c
\quad(c\text{ 个连通分量})
$$

## 推导与说明

**电位差与电流平衡。** 设图有 $n$ 个节点、 $m$ 条边。若边 $i$ 从节点 $s$ 指向节点 $t$，那么 $Ax$ 的第 $i$ 个分量是电位差 $x_s-x_t$。若 $y_i$ 是沿取定方向的电流，节点 $j$ 的净流出量是 $A^Ty$ 的第 $j$ 个分量。没有外加电流时，基尔霍夫电流定律写作 $A^Ty=0$。设 $C$ 是正电导对角矩阵、 $f$ 是外加注入电流，则 $y=CAx$ 给出

$$
A^T C A x=f.
$$

因为 $x^TA^TCAx=\lVert C^{1/2}Ax\rVert^2$，图拉普拉斯 $A^TCA$ 与 $A$ 有相同的零空间。故方程可解当且仅当 $f$ 在每个连通分量上的和为零。电位在每个分量内允许加一个常数。

**零空间与回路。** $Ax=0$ 当且仅当每个连通分量内电位相等，所以 $N(A)$ 有 $c$ 个独立常数方向。生成森林的 $n-c$ 条边对应关联矩阵的一组独立行。把一条非森林边加回森林会闭合一条基本回路，沿回路按方向取 $\pm1$ 得到 $N(A^T)$ 的一个基向量。基尔霍夫电压定律说沿任意回路的电位降代数和为零，这正是 $C(A)\perp N(A^T)$。

## 例题与检验

给三角形取边 $1\to2$、 $2\to3$、 $1\to3$，其关联矩阵为

$$
A=\begin{pmatrix}1&-1&0 \cr 0&1&-1 \cr 1&0&-1\end{pmatrix}.
$$

第三行等于前两行之和，故秩为 $2$，左零空间由回路向量 $(1,1,-1)^T$ 张成。对 $x=(3,2,0)^T$，电位降为 $(1,2,3)^T$，回路上的代数和 $1+2-3$ 为零。

## 逻辑依赖

- **主要前置** [高斯消元](gaussian-elimination.md)
- **其他前置** [四个基本子空间](four-fundamental-subspaces.md)

## 后续概念

- 无

## 简要总结

图与网络展示了四个基本子空间在真实问题中的威力：关联矩阵把拓扑（节点、边、回路）翻译成线性代数（秩、零空间、正交），KCL 与 KVL 不过是零空间与正交性的两个侧面。

## 课程资料

MIT OCW 18.06 [第 12 讲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-12-graphs-networks-incidence-matrices/)
