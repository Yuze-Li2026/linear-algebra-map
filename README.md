# MIT 18.06 线性代数知识点网络

## 项目简介

本项目用 Obsidian 构建 **MIT 18.06 线性代数**（Gilbert Strang）课程的知识点网络：每个知识点是一个 Markdown 文件，位于 `concepts/` 目录下，节点之间用 Obsidian 双向链接 `[[...]]` 连接，形成可交互的知识图谱。图谱重点展示知识点之间的**逻辑依赖**（前置 → 后续），同时每个节点都包含核心公式、推导与几何直觉，兼顾结构感与内容深度。

- 课程主页：[MIT OpenCourseWare 18.06（Spring 2010）](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/)
- 教材目录：[Strang《Introduction to Linear Algebra》](https://math.mit.edu/~gs/books/ila_toc.html)

## 目录结构

```text
linear-algebra-map/
├── README.md                 # 本文件：大纲、依赖图与使用说明
├── concepts/                 # 30 个知识点节点（每节点一个 .md）
│   ├── 线性方程组的几何.md
│   ├── 高斯消元.md
│   ├── 矩阵乘法与逆矩阵.md
│   ├── LU分解.md
│   ├── ...（共 30 个，完整清单见「知识点清单」）
│   └── 左逆、右逆与伪逆.md
```

## 大纲对照

**OCW 35 讲 ↔ 30 知识点对照**

MIT OCW 18.06（Spring 2010）共 35 讲，其中 4 讲为复习/习题课（13、25、33、35），31 讲内容课归并为 30 个知识点。

| 讲次 | 官方标题（English）                                  | 对应知识点                                   |
| ---- | ---------------------------------------------------- | -------------------------------------------- |
| 01   | `The Geometry of Linear Equations`                   | [[线性方程组的几何]]                         |
| 02   | `Elimination with Matrices`                          | [[高斯消元]]                                 |
| 03   | `Multiplication and Inverse Matrices`                | [[矩阵乘法与逆矩阵]]                         |
| 04   | `Factorization into A = LU`                          | [[LU分解]]                                   |
| 05   | `Transposes, Permutations, Spaces Rⁿ`                | [[转置与置换矩阵]]、[[向量空间与子空间]]     |
| 06   | `Column Space and Nullspace`                         | [[向量空间与子空间]]、[[列空间与零空间]]     |
| 07   | `Solving Ax = 0: Pivot Variables, Special Solutions` | [[解的结构与秩]]                             |
| 08   | `Solving Ax = b: Row Reduced Form R`                 | [[解的结构与秩]]                             |
| 09   | `Independence, Basis, and Dimension`                 | [[线性无关、基与维数]]                       |
| 10   | `The Four Fundamental Subspaces`                     | [[四个基本子空间]]                           |
| 11   | `Matrix Spaces; Rank 1; Small World Graphs`          | [[矩阵空间与秩一矩阵]]                       |
| 12   | `Graphs, Networks, Incidence Matrices`               | [[图与网络]]                                 |
| 13   | `Quiz 1 Review`                                      | —（复习课，无节点）                          |
| 14   | `Orthogonal Vectors and Subspaces`                   | [[正交性]]                                   |
| 15   | `Projections onto Subspaces`                         | [[投影]]                                     |
| 16   | `Projection Matrices and Least Squares`              | [[最小二乘]]                                 |
| 17   | `Orthogonal Matrices and Gram-Schmidt`               | [[Gram-Schmidt正交化与QR分解]]               |
| 18   | `Properties of Determinants`                         | [[行列式]]                                   |
| 19   | `Determinant Formulas and Cofactors`                 | [[行列式]]                                   |
| 20   | `Cramer's Rule, Inverse Matrix, and Volume`          | [[行列式]]                                   |
| 21   | `Eigenvalues and Eigenvectors`                       | [[特征值与特征向量]]                         |
| 22   | `Diagonalization and Powers of A`                    | [[对角化]]                                   |
| 23   | `Differential Equations and exp(At)`                 | [[差分方程与矩阵指数]]                       |
| 24   | `Markov Matrices; Fourier Series`                    | [[Markov矩阵与稳态]]、[[傅里叶级数与正交基]] |
| 25   | `Quiz 2 Review`                                      | —（复习课，无节点）                          |
| 26   | `Symmetric Matrices and Positive Definiteness`       | [[对称矩阵与谱定理]]、[[正定矩阵]]           |
| 27   | `Complex Matrices and Fast Fourier Transform`        | [[复数矩阵与快速傅里叶变换]]                 |
| 28   | `Positive Definite Matrices and Minima`              | [[正定矩阵]]                                 |
| 29   | `Similar Matrices and Jordan Form`                   | [[相似矩阵与Jordan标准形]]                   |
| 30   | `Singular Value Decomposition`                       | [[奇异值分解]]                               |
| 31   | `Linear Transformations and Their Matrices`          | [[线性变换]]                                 |
| 32   | `Change of Basis; Image Compression`                 | [[基变换]]                                   |
| 33   | `Quiz 3 Review`                                      | —（复习课，无节点）                          |
| 34   | `Left and Right Inverses; Pseudoinverse`             | [[左逆、右逆与伪逆]]                         |
| 35   | `Final Course Review`                                | —（复习课，无节点）                          |

### 归并与拆分说明（31 讲内容课 → 30 节点）

- **三讲合一**：18–20（行列式性质 / 行列式公式 / 克拉默法则与体积）→ 1 个 [[行列式]] 节点。
- **两讲合一**：07–08（齐次方程求解 / 非齐次方程与行最简形）→ 1 个 [[解的结构与秩]] 节点。
- **一讲拆二**：
  - 05 → [[转置与置换矩阵]] + [[向量空间与子空间]]（“Spaces Rⁿ”部分并入后者）；
  - 24 → [[Markov矩阵与稳态]] + [[傅里叶级数与正交基]]；
  - 26 → [[对称矩阵与谱定理]] + [[正定矩阵]]（正定性部分与 28 合并）。
- **跨讲合并**：[[向量空间与子空间]] 跨 05–06；[[正定矩阵]] 跨 26、28。

## 使用方法

1. 用 Obsidian 打开 `linear-algebra-map/` 文件夹（作为仓库根目录）。
2. 打开 **图谱视图（Graph view）** 即可看到完整知识网络，点击节点阅读内容。
3. 每个文件的「逻辑依赖」与「后续概念」两节给出该节点在依赖图（DAG）中的位置；沿链接可从第一讲一路走到 SVD 与伪逆。

## 节点模板

每个概念文件结构如下：

```markdown
# 概念名称

## 一句话定义
用一句话说明这是什么。

## 核心公式
$$ 公式1 $$
$$ 公式2 $$

## 推导与说明
必要的推导、解释或几何直觉。

## 逻辑依赖
- 前置：[[最主要的前置概念]]
- 依赖：[[其余前置概念]]

## 后续概念
- 被 [[后继概念]] 引用

## 简要总结
一段话概括该知识点的作用与位置。
```

链接约定：
- `[[...]]` 只指向 `concepts/` 中已存在的文件；「前置」列最主要的前置概念，「依赖」列其余前置概念；「后续概念」与前向链接一一对称。
- 正文（一句话定义、推导与说明、简要总结）中出现的 `[[...]]` 属于交叉引用（see-also），便于阅读时跳转，不进入依赖 DAG；图谱的依赖边以「逻辑依赖 / 后续概念」两节为准。

## 知识点清单（按课程推进顺序）

| 阶段 | 知识点 |
| --- | --- |
| 方程组与消元 | [[线性方程组的几何]]、[[高斯消元]]、[[矩阵乘法与逆矩阵]]、[[LU分解]]、[[转置与置换矩阵]] |
| 向量空间 | [[向量空间与子空间]]、[[列空间与零空间]]、[[解的结构与秩]]、[[线性无关、基与维数]]、[[四个基本子空间]]、[[矩阵空间与秩一矩阵]]、[[图与网络]] |
| 正交性 | [[正交性]]、[[投影]]、[[最小二乘]]、[[Gram-Schmidt正交化与QR分解]] |
| 行列式 | [[行列式]] |
| 特征值理论 | [[特征值与特征向量]]、[[对角化]]、[[差分方程与矩阵指数]]、[[Markov矩阵与稳态]]、[[傅里叶级数与正交基]]、[[对称矩阵与谱定理]]、[[正定矩阵]]、[[相似矩阵与Jordan标准形]]、[[复数矩阵与快速傅里叶变换]]、[[奇异值分解]] |
| 线性变换 | [[线性变换]]、[[基变换]]、[[左逆、右逆与伪逆]] |

## 依赖图（ASCII，按依赖深度分层）

图中的“层”是该节点最长前置链的深度；具体边见各文件「逻辑依赖 / 后续概念」两节。

```
第 0 层（起点）
└─ 线性方程组的几何
第 1 层
├─ 高斯消元 ─────────────────────── 矩阵乘法与逆矩阵
第 2 层
├─ LU分解 ───────────────────────── 向量空间与子空间
第 3 层
├─ 转置与置换矩阵 ───────────────── 列空间与零空间
第 4 层
├─ 行列式 ───────────────────────── 解的结构与秩
第 5 层
└─ 线性无关、基与维数
第 6 层
├─ 四个基本子空间 ─── 正交性 ────── 特征值与特征向量
第 7 层
├─ 矩阵空间与秩一矩阵 ─ 图与网络 ─ 投影 ─ 对角化 ─ 线性变换
第 8 层
├─ 最小二乘 ─ Gram-Schmidt正交化与QR分解 ─ 差分方程与矩阵指数
├─ 对称矩阵与谱定理 ─ 相似矩阵与Jordan标准形 ─ 基变换
第 9 层
├─ Markov矩阵与稳态 ─ 傅里叶级数与正交基 ─ 正定矩阵 ─ 奇异值分解
第 10 层（终点）
└─ 复数矩阵与快速傅里叶变换 ─────── 左逆、右逆与伪逆
```

主干脉络：**几何 → 消元 → 向量空间（四个基本子空间）→ 正交与投影 → 行列式 → 特征值与对角化 → 谱定理与 `SVD` → 线性变换与伪逆**；图中 Markdown 表内的 `[[...]]` 同样是可点击的双向链接。

## 推荐阅读路线

- **主线（直达 `SVD` 与伪逆）**：[[线性方程组的几何]] → [[高斯消元]] → [[行列式]] → [[特征值与特征向量]] → [[对称矩阵与谱定理]] → [[奇异值分解]] → [[左逆、右逆与伪逆]]
- **几何与数据拟合线**：[[线性方程组的几何]] → [[向量空间与子空间]] → [[线性无关、基与维数]] → [[正交性]] → [[投影]] → [[最小二乘]] → [[左逆、右逆与伪逆]]
- **抽象与变换线**：[[线性无关、基与维数]] → [[线性变换]] → [[基变换]]；以及 [[特征值与特征向量]] → [[对角化]] → [[相似矩阵与Jordan标准形]]
