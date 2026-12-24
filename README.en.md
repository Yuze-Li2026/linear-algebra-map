# MIT 18.06 Linear Algebra Knowledge Graph (Gilbert Strang)

> [中文 README](README.md) · **English** · [Interactive DAG Explorer (GitHub Pages)](https://yuze-li2026.github.io/linear-algebra-map/)

[![Interactive DAG](https://img.shields.io/badge/Interactive%20DAG-GitHub%20Pages%20(KaTeX)-0f766e.svg)](https://yuze-li2026.github.io/linear-algebra-map/)
[![CI](https://github.com/Yuze-Li2026/linear-algebra-map/actions/workflows/ci.yml/badge.svg)](https://github.com/Yuze-Li2026/linear-algebra-map/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-1b3b6f.svg)](LICENSE)

A structured **Obsidian knowledge graph**, **interactive web DAG explorer**, and **30 self-contained Chinese study notes** covering Gilbert Strang's classic **MIT 18.06 Linear Algebra (Spring 2010)** course. Explore it zero-install in your browser at https://yuze-li2026.github.io/linear-algebra-map/.

Every note includes a one-sentence definition, canonical formulas, mathematical derivations, verifiable worked examples, explicit prerequisite/successor graph links, and direct anchors to MIT OCW lecture videos and assignments.

![MIT 18.06 30-Concept Prerequisite DAG](assets/mit-1806-dag.svg)

## Five Study Tracks

1. **Solving Linear Systems & Subspaces**: Geometry of Linear Equations → Gaussian Elimination → Vector Spaces → Column Space & Nullspace → Rank & Complete Solution → Basis & Dimension → Four Fundamental Subspaces.
2. **Orthogonality & Least Squares**: Orthogonality → Projections → Least Squares → Gram-Schmidt & QR Decomposition → Pseudoinverse.
3. **Eigenvalues & Dynamical Systems**: Determinants → Eigenvalues & Eigenvectors → Diagonalization → Differential Equations & Matrix Exponential → Markov Matrices & Steady States.
4. **Matrix Factorizations & Low-Rank Approximation**: LU Decomposition → Rank-1 Matrices → QR Decomposition → Symmetric Matrices & Spectral Theorem → Singular Value Decomposition (SVD) → Pseudoinverse.
5. **Linear Transformations & Change of Basis**: Basis & Dimension → Linear Transformations → Change of Basis → Similar Matrices & Jordan Normal Form.

## Usage & Verification

- Browse directly on GitHub via [README.md](README.md) or open the repository root as an **Obsidian Vault** to explore the local dependency graph (`concepts/`).
- Verify all 30 notes, prerequisite DAG acyclicity, LaTeX delimiters, and MIT OCW video mappings:

```bash
node scripts/check-notes.mjs
```

## Related Open-Source CS & AI Self-Study Projects

Part of an interconnected open-source Computer Science & AI self-study curriculum:

| Stage | Repository | Topic & Format |
| --- | --- | --- |
| Math Foundation | [discrete-mathematics](https://github.com/Yuze-Li2026/discrete-mathematics) | MIT 6.042J (Fall 2010) 25-lecture Chinese notes, exercises, cheatsheet & Python verifier |
| Math Foundation | [linear-algebra-map](https://github.com/Yuze-Li2026/linear-algebra-map) | MIT 18.06 (Gilbert Strang) 30-concept Obsidian knowledge graph & prerequisite DAG |
| Algorithms & DS | [algorithm-atlas](https://github.com/Yuze-Li2026/algorithm-atlas) | DivCon interactive algorithm atlas (12 branches, 135 topics, spaced repetition, Web/Android/Windows) |
| Statistical ML | [stat-learning-numpy](https://github.com/Yuze-Li2026/stat-learning-numpy) | Pure-NumPy from-scratch implementations of Li Hang's *Statistical Learning Method* (19 chapters) |
| Modern ML & LLM | [machine-learning-dojo](https://github.com/Yuze-Li2026/machine-learning-dojo) | 15 interactive pure-NumPy ML & Transformer/Micro-GPT units with live computation visualizations |
