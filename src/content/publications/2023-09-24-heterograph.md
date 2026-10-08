---
title: "Heterogeneous Graph-based Trajectory Prediction using Local Map Context and Social Interactions"
slug: 2023-09-24-heterograph
date: 2023-09-24
authors:
  - Daniel Grimm
  - Maximilian Zipfl
  - Felix Hertlein
  - Alexander Naumann
  - Jürgen Lüttin
  - Steffen Thoma
  - Stefan Schmid
  - Lavdim Halilaj
  - Achim Rettinger
  - J. Marius Zöllner
venue: "ITSC"
reference: "Proceedings of the International Conference on Intelligent Transportation Systems (ITSC) 2023"
paper: https://ieeexplore.ieee.org/document/10422462
arxiv: https://arxiv.org/abs/2311.18553
doi: https://doi.org/10.1109/ITSC57777.2023.10422462
venueUrl: https://ieee-itsc.org/2024/
image: /assets/img/publications/hetereograph.png
---

Precisely predicting the future trajectories of surrounding traffic participants is a crucial but challenging problem in autonomous driving, due to complex interactions between traffic agents, map context and traffic rules. Vector-based approaches have recently shown to achieve among the best performances on trajectory prediction benchmarks. These methods model simple interactions between traffic agents but don’t distinguish between relation-type and attributes like their distance along the road. Furthermore, they represent lanes only by sequences of vectors representing center lines and ignore context information like lane dividers and other road elements. We present a novel approach for vector-based trajectory prediction that addresses these shortcomings by leveraging three crucial sources of information: First, we model interactions between traffic agents by a semantic scene graph, that accounts for the nature and important features of their relation. Second, we extract agent-centric image-based map features to model the local map context. Finally, we generate anchor paths to enforce the policy in multi-modal prediction to permitted trajectories only. Each of these three enhancements shows advantages over the baseline model HoliGraph.
