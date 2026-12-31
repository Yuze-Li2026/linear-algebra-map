# MIT 18.06 Linear Algebra Knowledge Graph

> **English** · [中文](README.zh-CN.md) · [Interactive Reader & DAG (GitHub Pages)](https://yuze-li2026.github.io/linear-algebra-map/)

[![Interactive Reader & DAG](https://img.shields.io/badge/Interactive%20Reader-GitHub%20Pages%20(KaTeX)-0f766e.svg)](https://yuze-li2026.github.io/linear-algebra-map/)
[![CI](https://github.com/Yuze-Li2026/linear-algebra-map/actions/workflows/ci.yml/badge.svg)](https://github.com/Yuze-Li2026/linear-algebra-map/actions/workflows/ci.yml)
[Code: MIT](LICENSE) · [Notes: CC BY-NC-SA 4.0](LICENSE-CONTENT) · [Notices](NOTICE.md)

30 structured study notes (Chinese prose, English filenames & bilingual interactive UI) for Gilbert Strang's **MIT 18.06 Linear Algebra (Spring 2010)**, organized as a verified 66-edge prerequisite DAG and Obsidian vault.

Open the zero-install split reader & live dependency graph at **https://yuze-li2026.github.io/linear-algebra-map/**, or open this repository root directly in Obsidian.

## Start here

Independent, AI-assisted supplementary notes. Not affiliated with or endorsed by MIT or Gilbert Strang. These notes do not represent the maintainer’s personal mastery. Read the [official syllabus](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/syllabus/), then work through the [practice and checkpoint sheet](PRACTICE.md), starting with the first exercise. [Answers](SOLUTIONS.md) are separate to support recall; [source and license scope](SOURCES.md) explains third-party rights.

## Study Tracks

| Goal | Sequence |
| --- | --- |
| Solve linear systems & subspaces | [Geometry of Linear Equations](concepts/geometry-of-linear-equations.md) → [Gaussian Elimination](concepts/gaussian-elimination.md) → [Vector Spaces & Subspaces](concepts/vector-spaces-and-subspaces.md) → [Column Space & Nullspace](concepts/column-space-and-nullspace.md) → [Complete Solution & Rank](concepts/complete-solution-and-rank.md) → [Independence, Basis & Dimension](concepts/independence-basis-and-dimension.md) → [Four Fundamental Subspaces](concepts/four-fundamental-subspaces.md) |
| Orthogonality, projections & least squares | [Orthogonality](concepts/orthogonality.md) → [Projections](concepts/projections.md) → [Least Squares](concepts/least-squares.md) → [Gram-Schmidt & QR Decomposition](concepts/gram-schmidt-and-qr.md) → [Left/Right Inverses & Pseudoinverse](concepts/left-right-and-pseudoinverse.md) |
| Eigenvalues, powers & dynamical systems | [Determinants](concepts/determinants.md) → [Eigenvalues & Eigenvectors](concepts/eigenvalues-and-eigenvectors.md) → [Diagonalization](concepts/diagonalization.md) → [Differential Equations & exp(At)](concepts/differential-equations-and-exp-at.md) → [Markov Matrices & Steady State](concepts/markov-matrices-and-steady-state.md) |
| Matrix factorizations & low-rank approximation | [LU Decomposition](concepts/lu-decomposition.md) → [Matrix Spaces & Rank-1 Matrices](concepts/matrix-spaces-and-rank-one.md) → [Gram-Schmidt & QR Decomposition](concepts/gram-schmidt-and-qr.md) → [Symmetric Matrices & Spectral Theorem](concepts/symmetric-matrices-and-spectral-theorem.md) → [Singular Value Decomposition (SVD)](concepts/singular-value-decomposition.md) → [Left/Right Inverses & Pseudoinverse](concepts/left-right-and-pseudoinverse.md) |
| Linear transformations & change of basis | [Independence, Basis & Dimension](concepts/independence-basis-and-dimension.md) → [Linear Transformations](concepts/linear-transformations.md) → [Change of Basis](concepts/change-of-basis.md) → [Similar Matrices & Jordan Form](concepts/similar-matrices-and-jordan-form.md) |

Conventions: matrices and vectors are real by default; vectors are columns; vector norms are Euclidean unless noted. Matrix norms carry subscripts such as $\lVert A\rVert_2$ and $\lVert A\rVert_F$.

## Lecture Video Index

Matches the 35 MIT OCW Spring 2010 lecture videos (lectures 13, 24b, 32, and 34 are review sessions; the remaining 31 map to all 30 concept notes). [MIT OCW Videos](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/video_galleries/video-lectures/) · [Readings](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/readings/) · [Assignments](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/pages/assignments/)

| # | Lecture | Concepts |
| --- | --- | --- |
| 1 | [The Geometry of Linear Equations](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/) | [Geometry of Linear Equations](concepts/geometry-of-linear-equations.md) |
| 2 | [Elimination with Matrices](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-2-elimination-with-matrices/) | [Gaussian Elimination](concepts/gaussian-elimination.md) |
| 3 | [Multiplication and Inverse Matrices](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-3-multiplication-and-inverse-matrices/) | [Matrix Multiplication & Inverses](concepts/matrix-multiplication-and-inverses.md) |
| 4 | [Factorization into A = LU](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-4-factorization-into-a-lu/) | [LU Decomposition](concepts/lu-decomposition.md) |
| 5 | [Transposes, Permutations, Spaces R^n](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-5-transposes-permutations-spaces-r-n/) | [Transposes & Permutations](concepts/transposes-and-permutations.md), [Vector Spaces & Subspaces](concepts/vector-spaces-and-subspaces.md) |
| 6 | [Column Space and Nullspace](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-6-column-space-and-nullspace/) | [Vector Spaces & Subspaces](concepts/vector-spaces-and-subspaces.md), [Column Space & Nullspace](concepts/column-space-and-nullspace.md) |
| 7 | [Solving Ax = 0: Pivot Variables, Special Solutions](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-7-solving-ax-0-pivot-variables-special-solutions/) | [Complete Solution & Rank](concepts/complete-solution-and-rank.md) |
| 8 | [Solving Ax = b: Row Reduced Form R](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-8-solving-ax-b-row-reduced-form-r/) | [Complete Solution & Rank](concepts/complete-solution-and-rank.md) |
| 9 | [Independence, Basis, and Dimension](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-9-independence-basis-and-dimension/) | [Independence, Basis & Dimension](concepts/independence-basis-and-dimension.md) |
| 10 | [The Four Fundamental Subspaces](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-10-the-four-fundamental-subspaces/) | [Four Fundamental Subspaces](concepts/four-fundamental-subspaces.md) |
| 11 | [Matrix Spaces; Rank 1; Small World Graphs](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-11-matrix-spaces-rank-1-small-world-graphs/) | [Matrix Spaces & Rank-1 Matrices](concepts/matrix-spaces-and-rank-one.md) |
| 12 | [Graphs, Networks, Incidence Matrices](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-12-graphs-networks-incidence-matrices/) | [Graphs & Networks](concepts/graphs-and-networks.md) |
| 13 | [Quiz 1 Review](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-13-quiz-1-review/) | Review |
| 14 | [Orthogonal Vectors and Subspaces](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-14-orthogonal-vectors-and-subspaces/) | [Orthogonality](concepts/orthogonality.md) |
| 15 | [Projections onto Subspaces](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-15-projections-onto-subspaces/) | [Projections](concepts/projections.md) |
| 16 | [Projection Matrices and Least Squares](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/) | [Projections](concepts/projections.md), [Least Squares](concepts/least-squares.md) |
| 17 | [Orthogonal Matrices and Gram-Schmidt](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-17-orthogonal-matrices-and-gram-schmidt/) | [Gram-Schmidt & QR Decomposition](concepts/gram-schmidt-and-qr.md) |
| 18 | [Properties of Determinants](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-18-properties-of-determinants/) | [Determinants](concepts/determinants.md) |
| 19 | [Determinant Formulas and Cofactors](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-19-determinant-formulas-and-cofactors/) | [Determinants](concepts/determinants.md) |
| 20 | [Cramer's Rule, Inverse Matrix, and Volume](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-20-cramers-rule-inverse-matrix-and-volume/) | [Determinants](concepts/determinants.md) |
| 21 | [Eigenvalues and Eigenvectors](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-21-eigenvalues-and-eigenvectors/) | [Eigenvalues & Eigenvectors](concepts/eigenvalues-and-eigenvectors.md) |
| 22 | [Diagonalization and Powers of A](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-22-diagonalization-and-powers-of-a/) | [Diagonalization](concepts/diagonalization.md) |
| 23 | [Differential Equations and exp(At)](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-23-differential-equations-and-exp-at/) | [Differential Equations & exp(At)](concepts/differential-equations-and-exp-at.md) |
| 24 | [Markov Matrices; Fourier Series](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-24-markov-matrices-fourier-series/) | [Markov Matrices & Steady State](concepts/markov-matrices-and-steady-state.md), [Fourier Series & Orthogonal Bases](concepts/fourier-series-and-orthogonal-bases.md) |
| 24b | [Quiz 2 Review](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-24b-quiz-2-review/) | Review |
| 25 | [Symmetric Matrices and Positive Definiteness](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-25-symmetric-matrices-and-positive-definiteness/) | [Symmetric Matrices & Spectral Theorem](concepts/symmetric-matrices-and-spectral-theorem.md), [Positive Definite Matrices](concepts/positive-definite-matrices.md) |
| 26 | [Complex Matrices; Fast Fourier Transform](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-26-complex-matrices-fast-fourier-transform/) | [Complex Matrices & FFT](concepts/complex-matrices-and-fft.md) |
| 27 | [Positive Definite Matrices and Minima](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-27-positive-definite-matrices-and-minima/) | [Positive Definite Matrices](concepts/positive-definite-matrices.md) |
| 28 | [Similar Matrices and Jordan Form](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-28-similar-matrices-and-jordan-form/) | [Similar Matrices & Jordan Form](concepts/similar-matrices-and-jordan-form.md) |
| 29 | [Singular Value Decomposition](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-29-singular-value-decomposition/) | [Singular Value Decomposition (SVD)](concepts/singular-value-decomposition.md) |
| 30 | [Linear Transformations and Their Matrices](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-30-linear-transformations-and-their-matrices/) | [Linear Transformations](concepts/linear-transformations.md) |
| 31 | [Change of Basis; Image Compression](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-31-change-of-basis-image-compression/) | [Change of Basis](concepts/change-of-basis.md) |
| 32 | [Quiz 3 Review](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-32-quiz-3-review/) | Review |
| 33 | [Left and Right Inverses; Pseudoinverse](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-33-left-and-right-inverses-pseudoinverse/) | [Left/Right Inverses & Pseudoinverse](concepts/left-right-and-pseudoinverse.md) |
| 34 | [Final Course Review](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-34-final-course-review/) | Review |

## Dependency Depth

Depth equals the longest prerequisite chain from the root concept. Every edge is mutually linked under `逻辑依赖` and `后续概念` inside each concept file.

| Depth | Concepts |
| --- | --- |
| 0 | [Geometry of Linear Equations](concepts/geometry-of-linear-equations.md) |
| 1 | [Gaussian Elimination](concepts/gaussian-elimination.md), [Matrix Multiplication & Inverses](concepts/matrix-multiplication-and-inverses.md) |
| 2 | [LU Decomposition](concepts/lu-decomposition.md), [Vector Spaces & Subspaces](concepts/vector-spaces-and-subspaces.md) |
| 3 | [Transposes & Permutations](concepts/transposes-and-permutations.md), [Column Space & Nullspace](concepts/column-space-and-nullspace.md) |
| 4 | [Complete Solution & Rank](concepts/complete-solution-and-rank.md), [Determinants](concepts/determinants.md) |
| 5 | [Independence, Basis & Dimension](concepts/independence-basis-and-dimension.md) |
| 6 | [Four Fundamental Subspaces](concepts/four-fundamental-subspaces.md), [Orthogonality](concepts/orthogonality.md), [Eigenvalues & Eigenvectors](concepts/eigenvalues-and-eigenvectors.md) |
| 7 | [Matrix Spaces & Rank-1 Matrices](concepts/matrix-spaces-and-rank-one.md), [Graphs & Networks](concepts/graphs-and-networks.md), [Projections](concepts/projections.md), [Diagonalization](concepts/diagonalization.md), [Linear Transformations](concepts/linear-transformations.md) |
| 8 | [Least Squares](concepts/least-squares.md), [Gram-Schmidt & QR Decomposition](concepts/gram-schmidt-and-qr.md), [Differential Equations & exp(At)](concepts/differential-equations-and-exp-at.md), [Symmetric Matrices & Spectral Theorem](concepts/symmetric-matrices-and-spectral-theorem.md), [Similar Matrices & Jordan Form](concepts/similar-matrices-and-jordan-form.md), [Change of Basis](concepts/change-of-basis.md) |
| 9 | [Markov Matrices & Steady State](concepts/markov-matrices-and-steady-state.md), [Fourier Series & Orthogonal Bases](concepts/fourier-series-and-orthogonal-bases.md), [Positive Definite Matrices](concepts/positive-definite-matrices.md), [Singular Value Decomposition (SVD)](concepts/singular-value-decomposition.md) |
| 10 | [Complex Matrices & FFT](concepts/complex-matrices-and-fft.md), [Left/Right Inverses & Pseudoinverse](concepts/left-right-and-pseudoinverse.md) |

## Verification

Check all 30 note structures, reciprocal DAG edges, acyclicity, LaTeX conventions, and lecture index consistency (not the mathematical truth of all notes or live availability of every external link). Run numerical checks for selected practice problems:

```bash
node scripts/check-notes.mjs
node scripts/check-practice.mjs
```

## Related Repositories

| Stage | Repository | Focus |
| --- | --- | --- |
| Discrete Math | [discrete-mathematics](https://github.com/Yuze-Li2026/discrete-mathematics) | MIT 6.042J (Fall 2010) — 25 lectures, 77 exercises, cheatsheet & Python verifiers |
| Linear Algebra | [linear-algebra-map](https://github.com/Yuze-Li2026/linear-algebra-map) | MIT 18.06 — 30 concepts, 66-edge prerequisite DAG & Obsidian vault |
| Algorithms & DS | [algorithm-atlas](https://github.com/Yuze-Li2026/algorithm-atlas) | Interactive algorithm atlas — 12 branches, 135 DSA topics & spaced repetition |
| Statistical ML | [stat-learning-numpy](https://github.com/Yuze-Li2026/stat-learning-numpy) | Li Hang (2nd Ed.) — 19 pure-NumPy implementations, 59 plots & tests |
| ML & LLM | [machine-learning-dojo](https://github.com/Yuze-Li2026/machine-learning-dojo) | 15 pure-NumPy units from linear regression to Micro-GPT (Pyodide) |
