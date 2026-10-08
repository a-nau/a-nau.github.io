---
title: "TetraPackNet - Four-Corner-Based Object Detection in Logistics Use-Cases"
slug: 2021-09-28-TetraPackNet
date: 2021-09-28
authors:
  - Laura Dörr
  - Felix Brandt
  - Alexander Naumann
  - Martin Pouls
venue: "GCPR"
reference: "DAGM German Conference on Pattern Recognition, 2021"
paper: https://dl.acm.org/doi/abs/10.1007/978-3-030-92659-5_35
arxiv: https://arxiv.org/abs/2104.09123
doi: https://doi.org/10.1007/978-3-030-92659-5_35
venueUrl: http://dagm-gcpr.de/
image: /assets/img/publications/tetrapacknet_Laura.jpg
---

While common image object detection tasks focus on bounding boxes or segmentation masks as object representations, we consider the problem of finding objects based on four arbitrary vertices. We propose a novel model, named TetraPackNet, to tackle this problem. TetraPackNet is based on CornerNet and uses similar algorithms and ideas. It is designated for applications requiring high-accuracy detection of regularly shaped objects, which is the case in the logistics use-case of packaging structure recognition. We evaluate our model on our specific real-world dataset for this use-case. Baselined against a previous solution, consisting of a Mask R-CNN model and suitable post-processing steps, TetraPackNet achieves superior results (9% higher in accuracy) in the sub-task of four-corner based transport unit side detection.
