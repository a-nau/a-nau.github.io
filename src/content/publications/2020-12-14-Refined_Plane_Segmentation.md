---
title: "Refined Plane Segmentation for Cuboid-Shaped Objects by Leveraging Edge Detection"
slug: 2020-12-14-Refined_Plane_Segmentation
date: 2020-12-14
authors:
  - Alexander Naumann
  - Laura Dörr
  - Niels Ole Salscheider
  - Kai Furmans
venue: "ICMLA"
reference: "International Conference On Machine Learning And Applications, 2020, ISBN 978-1-7281-8471-5"
paper: https://ieeexplore.ieee.org/document/9356356
arxiv: https://arxiv.org/abs/2003.12870
doi: https://doi.org/10.1109/ICMLA51294.2020.00096
code: https://github.com/a-nau/Plane-Segmentation-Refinement
venueUrl: https://www.icmla-conference.org/icmla20/index.html
image: /assets/img/publications/plane_refinement.jpg
---

Recent advances in the area of plane segmentation from single RGB images show strong accuracy improvements and now allow a reliable segmentation of many indoor scenes into planes. Nonetheless, fine-grained details of these segmentation masks are still lacking accuracy, thus restricting the usability of such techniques on a larger scale in numerous applications, such as inpainting for Augmented Reality use cases. We propose to enhance deep learning based methods with classical model-based approaches by aligning the segmented plane masks with edges detected in the image. This allows us to increase the accuracy of state-of-the-art approaches, while limiting ourselves to cuboid-shaped objects. Our approach is motivated by logistics, where this assumption is valid and refined planes can be used to perform robust object detection without the need for supervised learning.Results for two baselines and our approach are reported on our own dataset, which we made publicly available. The results show a consistent improvement over the state-of-the-art. The influence of the prior segmentation and the edge detection is investigated and finally, areas for future research are proposed.
