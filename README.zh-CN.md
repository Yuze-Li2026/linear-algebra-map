# MIT 18.06 线性代数知识图谱

> [English](README.md) · **中文** · [在线交互式 DAG 图谱与阅读器 (GitHub Pages)](https://yuze-li2026.github.io/linear-algebra-map/)

[![Interactive DAG](https://img.shields.io/badge/Interactive%20DAG-GitHub%20Pages%20(KaTeX)-0f766e.svg)](https://yuze-li2026.github.io/linear-algebra-map/)
[![CI](https://github.com/Yuze-Li2026/linear-algebra-map/actions/workflows/ci.yml/badge.svg)](https://github.com/Yuze-Li2026/linear-algebra-map/actions/workflows/ci.yml)
[Code: MIT](LICENSE) · [Notes: CC BY-NC-SA 4.0](LICENSE-CONTENT) · [Notices](NOTICE.md)
[![Concepts: 30](https://img.shields.io/badge/MIT%2018.06-30%20Concepts%20%C2%B7%2066%20Edges-9a3412.svg)](#依赖深度)

用 30 篇笔记学习 Gilbert Strang 的线性代数课程。每篇包含定义、公式、推导和可复算的例题，附上前置概念、后续概念和对应的课程视频。

无需安装即可直接打开[在线交互式 DAG 知识图谱](https://yuze-li2026.github.io/linear-algebra-map/)（支持点击任意概念高亮完整前置/后续依赖链、5 条学习路径高亮、KaTeX 公式阅读与掌握进度追踪）；也可在 GitHub 直接浏览或以 Obsidian 打开根目录使用局部图谱。

## 学习入口

本库为独立的 AI 辅助学习资料，并非 MIT 或 Gilbert Strang 的官方笔记，亦未获得其背书；内容不代表维护者已掌握全部知识。先查看[官方教学大纲](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/)，再从[独立练习与检查点](PRACTICE.md)的第一题开始，完成后对照[答案](SOLUTIONS.md)。[来源与许可范围](SOURCES.md)说明第三方材料权利。

## 从这里开始

| 学习目标 | 阅读顺序 |
| --- | --- |
| 解方程、判断有解与唯一 | [线性方程组的几何](concepts/geometry-of-linear-equations.md) → [高斯消元](concepts/gaussian-elimination.md) → [向量空间与子空间](concepts/vector-spaces-and-subspaces.md) → [列空间与零空间](concepts/column-space-and-nullspace.md) → [解的结构与秩](concepts/complete-solution-and-rank.md) → [线性无关、基与维数](concepts/independence-basis-and-dimension.md) → [四个基本子空间](concepts/four-fundamental-subspaces.md) |
| 理解误差、拟合与求解 | [正交性](concepts/orthogonality.md) → [投影](concepts/projections.md) → [最小二乘](concepts/least-squares.md) → [Gram-Schmidt正交化与QR分解](concepts/gram-schmidt-and-qr.md) → [左逆、右逆与伪逆](concepts/left-right-and-pseudoinverse.md) |
| 理解特征值、矩阵幂与演化 | [行列式](concepts/determinants.md) → [特征值与特征向量](concepts/eigenvalues-and-eigenvectors.md) → [对角化](concepts/diagonalization.md) → [微分方程与矩阵指数](concepts/differential-equations-and-exp-at.md) → [Markov矩阵与稳态](concepts/markov-matrices-and-steady-state.md) |
| 理解矩阵分解与低秩近似 | [LU分解](concepts/lu-decomposition.md) → [矩阵空间与秩一矩阵](concepts/matrix-spaces-and-rank-one.md) → [Gram-Schmidt正交化与QR分解](concepts/gram-schmidt-and-qr.md) → [对称矩阵与谱定理](concepts/symmetric-matrices-and-spectral-theorem.md) → [奇异值分解](concepts/singular-value-decomposition.md) → [左逆、右逆与伪逆](concepts/left-right-and-pseudoinverse.md) |
| 理解变换与坐标 | [线性无关、基与维数](concepts/independence-basis-and-dimension.md) → [线性变换](concepts/linear-transformations.md) → [基变换](concepts/change-of-basis.md) → [相似矩阵与Jordan标准形](concepts/similar-matrices-and-jordan-form.md) |

默认矩阵与向量取实数，向量用列表示，向量范数为欧氏范数。涉及特征值、Jordan 形、复内积或傅里叶变换时，各篇注明所用的数域和符号约定。矩阵范数用下标区分，例如谱范数 $\lVert A\rVert_2$ 和 Frobenius 范数 $\lVert A\rVert_F$。

## 课程视频索引

采用 MIT OCW Spring 2010 视频目录的编号，共 35 段视频。其中 13、24b、32、34 是复习视频，31 段内容视频对应本库的 30 篇笔记。教材章节可在指定阅读表中查找。 [MIT OCW 视频目录](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures/) · [指定阅读](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/readings/)

| 讲次 | 视频主题 | 知识点 |
| --- | --- | --- |
| 1 | [线性方程组的几何](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/) | [线性方程组的几何](concepts/geometry-of-linear-equations.md) |
| 2 | [矩阵消元](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-2-elimination-with-matrices/) | [高斯消元](concepts/gaussian-elimination.md) |
| 3 | [矩阵乘法与逆矩阵](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-3-multiplication-and-inverse-matrices/) | [矩阵乘法与逆矩阵](concepts/matrix-multiplication-and-inverses.md) |
| 4 | [LU 分解](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-4-factorization-into-a-lu/) | [LU分解](concepts/lu-decomposition.md) |
| 5 | [转置、置换与实向量空间](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-5-transposes-permutations-spaces-r-n/) | [转置与置换矩阵](concepts/transposes-and-permutations.md)、[向量空间与子空间](concepts/vector-spaces-and-subspaces.md) |
| 6 | [列空间与零空间](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-6-column-space-and-nullspace/) | [向量空间与子空间](concepts/vector-spaces-and-subspaces.md)、[列空间与零空间](concepts/column-space-and-nullspace.md) |
| 7 | [齐次方程的主元变量与特殊解](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-7-solving-ax-0-pivot-variables-special-solutions/) | [解的结构与秩](concepts/complete-solution-and-rank.md) |
| 8 | [非齐次方程与行最简形](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-8-solving-ax-b-row-reduced-form-r/) | [解的结构与秩](concepts/complete-solution-and-rank.md) |
| 9 | [线性无关、基与维数](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-9-independence-basis-and-dimension/) | [线性无关、基与维数](concepts/independence-basis-and-dimension.md) |
| 10 | [四个基本子空间](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-10-the-four-fundamental-subspaces/) | [四个基本子空间](concepts/four-fundamental-subspaces.md) |
| 11 | [矩阵空间、秩一与小世界图](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-11-matrix-spaces-rank-1-small-world-graphs/) | [矩阵空间与秩一矩阵](concepts/matrix-spaces-and-rank-one.md) |
| 12 | [图、网络与关联矩阵](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-12-graphs-networks-incidence-matrices/) | [图与网络](concepts/graphs-and-networks.md) |
| 13 | [第一次测验复习](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-13-quiz-1-review/) | 复习课 |
| 14 | [正交向量与正交子空间](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-14-orthogonal-vectors-and-subspaces/) | [正交性](concepts/orthogonality.md) |
| 15 | [向子空间投影](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-15-projections-onto-subspaces/) | [投影](concepts/projections.md) |
| 16 | [投影矩阵与最小二乘](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/) | [投影](concepts/projections.md)、[最小二乘](concepts/least-squares.md) |
| 17 | [正交矩阵与 Gram–Schmidt 正交化](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-17-orthogonal-matrices-and-gram-schmidt/) | [Gram-Schmidt正交化与QR分解](concepts/gram-schmidt-and-qr.md) |
| 18 | [行列式的性质](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-18-properties-of-determinants/) | [行列式](concepts/determinants.md) |
| 19 | [行列式公式与代数余子式](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-19-determinant-formulas-and-cofactors/) | [行列式](concepts/determinants.md) |
| 20 | [克拉默法则、逆矩阵与体积](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-20-cramers-rule-inverse-matrix-and-volume/) | [行列式](concepts/determinants.md) |
| 21 | [特征值与特征向量](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-21-eigenvalues-and-eigenvectors/) | [特征值与特征向量](concepts/eigenvalues-and-eigenvectors.md) |
| 22 | [对角化与矩阵幂](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-22-diagonalization-and-powers-of-a/) | [对角化](concepts/diagonalization.md) |
| 23 | [微分方程与矩阵指数](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-23-differential-equations-and-exp-at/) | [微分方程与矩阵指数](concepts/differential-equations-and-exp-at.md) |
| 24 | [Markov 矩阵与傅里叶级数](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-24-markov-matrices-fourier-series/) | [Markov矩阵与稳态](concepts/markov-matrices-and-steady-state.md)、[傅里叶级数与正交基](concepts/fourier-series-and-orthogonal-bases.md) |
| 24b | [第二次测验复习](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-24b-quiz-2-review/) | 复习课 |
| 25 | [对称矩阵与正定性](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-25-symmetric-matrices-and-positive-definiteness/) | [对称矩阵与谱定理](concepts/symmetric-matrices-and-spectral-theorem.md)、[正定矩阵](concepts/positive-definite-matrices.md) |
| 26 | [复数矩阵与快速傅里叶变换](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-26-complex-matrices-fast-fourier-transform/) | [复数矩阵与快速傅里叶变换](concepts/complex-matrices-and-fft.md) |
| 27 | [正定矩阵与极小值](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-27-positive-definite-matrices-and-minima/) | [正定矩阵](concepts/positive-definite-matrices.md) |
| 28 | [相似矩阵与 Jordan 形](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-28-similar-matrices-and-jordan-form/) | [相似矩阵与Jordan标准形](concepts/similar-matrices-and-jordan-form.md) |
| 29 | [奇异值分解](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-29-singular-value-decomposition/) | [奇异值分解](concepts/singular-value-decomposition.md) |
| 30 | [线性变换及其矩阵](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-30-linear-transformations-and-their-matrices/) | [线性变换](concepts/linear-transformations.md) |
| 31 | [基变换与图像压缩](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-31-change-of-basis-image-compression/) | [基变换](concepts/change-of-basis.md) |
| 32 | [第三次测验复习](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-32-quiz-3-review/) | 复习课 |
| 33 | [左逆、右逆与伪逆](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-33-left-and-right-inverses-pseudoinverse/) | [左逆、右逆与伪逆](concepts/left-right-and-pseudoinverse.md) |
| 34 | [期末复习](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-34-final-course-review/) | 复习课 |

完成对应笔记的例题后，可以继续做课程习题。 [18.06 作业与解答](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/assignments/) · [18.06SC 讲义、练习与解答](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/resource-index/)

## 依赖深度

深度为从起点到该知识点的最长前置链的边数。每条前置关系在两篇笔记的「逻辑依赖」与「后续概念」中互相链接。Obsidian 图谱也会显示正文中的交叉引用。

| 深度 | 知识点 |
| --- | --- |
| 0 | [线性方程组的几何](concepts/geometry-of-linear-equations.md) |
| 1 | [高斯消元](concepts/gaussian-elimination.md)、[矩阵乘法与逆矩阵](concepts/matrix-multiplication-and-inverses.md) |
| 2 | [LU分解](concepts/lu-decomposition.md)、[向量空间与子空间](concepts/vector-spaces-and-subspaces.md) |
| 3 | [转置与置换矩阵](concepts/transposes-and-permutations.md)、[列空间与零空间](concepts/column-space-and-nullspace.md) |
| 4 | [解的结构与秩](concepts/complete-solution-and-rank.md)、[行列式](concepts/determinants.md) |
| 5 | [线性无关、基与维数](concepts/independence-basis-and-dimension.md) |
| 6 | [四个基本子空间](concepts/four-fundamental-subspaces.md)、[正交性](concepts/orthogonality.md)、[特征值与特征向量](concepts/eigenvalues-and-eigenvectors.md) |
| 7 | [矩阵空间与秩一矩阵](concepts/matrix-spaces-and-rank-one.md)、[图与网络](concepts/graphs-and-networks.md)、[投影](concepts/projections.md)、[对角化](concepts/diagonalization.md)、[线性变换](concepts/linear-transformations.md) |
| 8 | [最小二乘](concepts/least-squares.md)、[Gram-Schmidt正交化与QR分解](concepts/gram-schmidt-and-qr.md)、[微分方程与矩阵指数](concepts/differential-equations-and-exp-at.md)、[对称矩阵与谱定理](concepts/symmetric-matrices-and-spectral-theorem.md)、[相似矩阵与Jordan标准形](concepts/similar-matrices-and-jordan-form.md)、[基变换](concepts/change-of-basis.md) |
| 9 | [Markov矩阵与稳态](concepts/markov-matrices-and-steady-state.md)、[傅里叶级数与正交基](concepts/fourier-series-and-orthogonal-bases.md)、[正定矩阵](concepts/positive-definite-matrices.md)、[奇异值分解](concepts/singular-value-decomposition.md) |
| 10 | [复数矩阵与快速傅里叶变换](concepts/complex-matrices-and-fft.md)、[左逆、右逆与伪逆](concepts/left-right-and-pseudoinverse.md) |

## 维护

在 `concepts/` 中编辑笔记。增删依赖时，同步更新两端笔记的链接和本页的依赖深度。提交前在仓库根目录运行检查，验证概念页结构、相对链接、依赖图和课程索引。

行内公式前留一个空格。矩阵和对齐环境放在独立公式块里，并用 `\cr` 换行，以便 GitHub 和 Obsidian 使用同一份公式源码。

```sh
node scripts/check-notes.mjs
node scripts/check-practice.mjs
```

## 关联开源 CS & AI 自学体系

以下开源项目共同构成从**数学基础 → 算法与数据结构 → 统计学习 → 现代机器学习与大模型核心**的完整自学路径：

| 学习阶段 | 开源仓库 | 核心内容与形态 |
| --- | --- | --- |
| 数学基础 | [discrete-mathematics](https://github.com/Yuze-Li2026/discrete-mathematics) | MIT 6.042J 离散数学 25 讲中文讲义、速查表、习题与 Python 校验脚本 |
| 数学基础 | [linear-algebra-map](https://github.com/Yuze-Li2026/linear-algebra-map) | MIT 18.06（Gilbert Strang）线性代数 30 篇 Obsidian 知识图谱与前置依赖有向图 |
| 算法与数据结构 | [algorithm-atlas](https://github.com/Yuze-Li2026/algorithm-atlas) | 交互式算法与数据结构知识图谱（12 分支、135 知识点、间隔复习、Web / Android / Windows） |
| 统计学习 | [stat-learning-numpy](https://github.com/Yuze-Li2026/stat-learning-numpy) | 李航《统计学习方法》（第 2 版）19 章纯 NumPy 从零复现、推导笔记与测试套件 |
| 现代 ML 与 LLM | [machine-learning-dojo](https://github.com/Yuze-Li2026/machine-learning-dojo) | 15 个递进式纯 NumPy 实操单元（线性回归至 Micro-GPT）与 Pyodide 在线计算可视化 |
