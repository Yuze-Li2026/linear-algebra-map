# 线性代数练习与学习检查点

按 MIT 18.06 官方课程大纲的主线组织。以下例题为独立构造，并非课程原题。先自行推导，记录不理解的步骤，再对照[答案](SOLUTIONS.md)；不要以看懂答案或运行检查程序代替独立作答。

## 1. 消元、秩和四个子空间（第 1–12 讲）

阅读[高斯消元](concepts/gaussian-elimination.md)、[解的结构与秩](concepts/complete-solution-and-rank.md)、[四个基本子空间](concepts/four-fundamental-subspaces.md)。

令 A = [[1, 2, 3], [2, 4, 6]]，分别取 b = (2, 4) 与 b = (1, 3)。
- 对两个系统做消元，判断是否有解。
- 求秩、零空间的一组基，写出所有相容解并验证。
- 给出四个基本子空间的维数；解释为何秩亏不必然代表无解。

检查点：可不看提示地从主元识别自由变量，并验证解的残差。

## 2. 正交投影与最小二乘（第 14–17 讲）

阅读[投影](concepts/projections.md)、[最小二乘](concepts/least-squares.md)、[QR 分解](concepts/gram-schmidt-and-qr.md)。

拟合三个点 (0,1)、(1,2)、(2,4) 的直线 c+dt。
- 构造设计矩阵、推导正规方程，求 c,d。
- 检验残差与两列正交。解释为什么构造显式逆通常不是数值算法的首选。

检查点：分清投影点唯一与系数向量唯一的条件。

## 3. 特征值与 Markov 链（第 21–24 讲）

阅读[特征值](concepts/eigenvalues-and-eigenvectors.md)、[Markov 矩阵](concepts/markov-matrices-and-steady-state.md)。

A = [[0.8, 0.3], [0.2, 0.7]]，初始概率列向量 u0 = (1,0)。
- 求两个特征值，求归一化稳态；手算两步迭代。
- 比较交换矩阵 [[0,1],[1,0]]，说明唯一稳态与迭代收敛是否等价。

检查点：能解释概率守恒、周期性以及收敛前提。

## 4. 奇异值、低秩与伪逆（第 29–33 讲）

阅读[奇异值分解](concepts/singular-value-decomposition.md)、[伪逆](concepts/left-right-and-pseudoinverse.md)。

令 A = diag(4,2,0)，b = (4,6,7)。
- 写出一种 SVD；求秩 1 截断及谱范数、Frobenius 范数误差。
- 求最小二乘最小范数解；检验正规方程及任意零空间扰动的范数。

检查点：能说明为何零奇异值不取倒数，及数值阈值的意义。

补充官方练习：[MIT 18.06 course assignments](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/assignments/)。完成以上检查点后，继续官方习题、测验与期末复习。
