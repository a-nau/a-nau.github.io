---
title: Computer Vision Resources
slug: 2020-06-14-Computer_Vision_Resources
description: "Computer vision is an exciting, but also very broad and fast-moving field. In this blog post I present some resources that can help you to get started, but also to improve your skills."
createdAt: 2020-06-14
image: ./assets/eye+computer.jpg
authors:
  - a-nau
---

*Cover image: [Image](https://pixabay.com/photos/eye-information-technology-digital-3374462/) by [TheDigitalArtist](https://pixabay.com/users/thedigitalartist-202249/)*

Computer vision is a very active area of research. The progress in this field is really fast and very exciting. There are many great resources online, you can definitely benefit from. However, since the amount of resources is huge, it is also difficult to find a starting point. This post targets people interested in machine learning and computer vision, who didn’t have deeper education on the topic and want to know where to start. I do not try to give a complete overview, but intend to present useful resources that I personally recommend or were recommended to me.

## Prerequisites
Solid mathematical foundations are not always needed for the sole application of computer vision and machine learning techniques, however, the deeper you want to dig in, the more they will benefit you. Areas of particular interest are linear algebra, calculus, optimization and probability theory.

The [Linear Algebra](https://ocw.mit.edu/courses/mathematics/18-06-linear-algebra-spring-2010/) lecture by Gilbert Strang is very well known. In addition to that, I think the explanations and visualizations by [3Blue1Brown](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) are very intuitive and give great additional insights and also Khan Academy has very helpful resources on [Linear Algebra](https://www.khanacademy.org/math/linear-algebra/).
For calculus, I recommend also checking [3Blue1Brown](https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr) and [Khan Academy](https://www.khanacademy.org/math/calculus-1) to brush up your knowledge.
The MIT course [Introduction to Probability](https://ocw.mit.edu/resources/res-6-012-introduction-to-probability-spring-2018/) is a very good resource to freshen up your knowledge, but also to start learning. It starts with the basics and the provided explanations are very comprehensive. Mathematical details are presented where necessary, however, very difficult and tedious proofs are skipped.
Also check out the two free books [Mathematics for Machine Learning](https://gwthomas.github.io/docs/math4ml.pdf) by Garrett Thomas and [Mathematics for Machine Learning](https://mml-book.github.io/) by Marc Peter Deisenroth, A. Aldo Faisal, and Cheng Soon Ong.

Basic knowledge in programming is also very important. For more information on this, check out
[my blog post](https://a-nau.github.io/blog/2020-05-10-software_development/) and the resource section at the end of this post.

## Classical methods
For many applications, classical methods (not associated with deep learning) are still your best option. In addition to that, many important ideas originated exactly there and it is crucial to grasp at least the fundamentals. The [Machine Learning](https://www.coursera.org/learn/machine-learning) course by Andrew Ng is a great point to start, if you have no prior knowledge. Note that this course already covers the basics of neural networks, however, focuses on classical techniques (regression and support vector machines). In addition to very comprehensive explanations, this course provides you with programming exercises that can be checked online.

There are many other great resources and small explanatory videos revolving around numerous methods. If you want to learn more, I recommend to start exploring using Christopher Bishop’s book [Pattern recognition and machine learning]( https://www.microsoft.com/en-us/research/uploads/prod/2006/01/Bishop-Pattern-Recognition-and-Machine-Learning-2006.pdf), which has been made freely available recently, and to check the resource lists I provided below.


## Computer vision
A comprehensive introduction to the image acquisition process, projective transformations, pose estimation and multi-view geometry can be found in the [Robotics: Perception](https://www.coursera.org/learn/robotics-perception) course (also as [YouTube Playlist]( https://www.youtube.com/playlist?list=PL_onPhFCkVQhuPiUxUW2lFHB39QsavEEA) in Chapter 4). I highly recommend this course to get started with concepts in “classical” computer vision. To dive in deeper, check out the book
[Multiple View Geometry in Computer Vision](http://www.robots.ox.ac.uk/~vgg/hzbook/) by Richard Hartley and Andrew Zisserman. It is a great resource to start exploring the area.

## Deep learning
To get started with deep learning, check out [CS230 Deep Learning](https://www.youtube.com/playlist?list=PLoROMvodv4rOABXSygHTsbvUz4G_YQhOb). If you prefer a more hands on approach, I highly recommend the book [Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow](https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/) by Aurélien Géron. The book itself is not free (but a very good investment), but you can check the [Colabs]( https://github.com/ageron/handson-ml2) of the book for free.

If you want to learn deep learning for computer vision, the Stanford course [CS 231N: Convolutional Neural Networks for Visual Recognition](https://www.youtube.com/playlist?list=PL3FW7Lu3i5JvHM8ljYj-zLfQRF3EO8sYv) is very popular and a great introduction to CNNs. Justin Johnson (one of the lecturers of the Stanford course), recently published a new course [EECS 498-007 / 598-005 Deep Learning for Computer Vision](https://web.eecs.umich.edu/~justincj/teaching/eecs498/) at the University of Michigan. The courses are similar, however, the content has been updated (e.g. transformers) and important additional insights are provided (e.g. back prop with matrices). I highly recommend both courses.

For more advanced topics check out [Advanced Deep Learning for Computer Vision](https://www.youtube.com/playlist?list=PLog3nOPCjKBnjhuHMIXu4ISE4Z4f2jm39&app=desktop)  from the Technical University Munich and [Deep Unsupervised Learning](https://sites.google.com/view/berkeley-cs294-158-sp20/home) from Berkeley for example.

## Robotics
Robotics is a very exciting area, where computer vision plays a crucial role. Approaches can be deployed and tested in the real world and create concrete benefits. There are also excellent resources in this area, for example:
- [Modern Robotics Specialization: Mechanics, Planning, and Control](https://www.coursera.org/specializations/modernrobotics)
- [CS 287: Advanced Robotics](https://people.eecs.berkeley.edu/~pabbeel/cs287-fa19/)
- [Reinforcement Learning Specialization]( https://www.ualberta.ca/admissions-programs/online-courses/reinforcement-learning/index.html)



## What next?
After reading all of this, you now need to decide what you want to focus on. I hope on your way the resources I provided will turn out to be useful, but make sure to check the resource list below and also my [blog post](https://a-nau.github.io/blog/2020-05-03-machine_learning_literature/) on machine learning research resources. Have fun!


## Resources
To find more resources, you can check out the following
- [Deep Learning Drizzle](https://deep-learning-drizzle.github.io/): maybe the most complete list of deep learning courses online
- [[D] Advanced courses update](https://www.reddit.com/r/MachineLearning/comments/fdw0ax/d_advanced_courses_update/): Reddit topic on advanced machine learning courses
- [AI Curriculum](https://github.com/Machine-Learning-Tokyo/AI_Curriculum): short list of course recommendations with summary for each course by Machine Learning Tokyo
- [fast.ai](https://www.fast.ai/), [deeplearning.ai](https://www.deeplearning.ai/) and [PyImageSearch](https://www.pyimagesearch.com/) are great places to learn

Some other resources you might find helpful are
- [Interactive Tools for ML, DL and Math](https://github.com/Machine-Learning-Tokyo/Interactive_Tools) by Machine Learning Tokyio
- [PyTorch image models](https://github.com/rwightman/pytorch-image-models) by Ross Wightman
- [Free Springer Books (COVID special)](https://link.springer.com/search?facet-content-type=%22Book%22&package=mat-covid19_textbooks&facet-discipline=%22Computer+Science%22)
- [Deep Learning Models](https://github.com/rasbt/deeplearning-models) by Sebastian Raschka
- [CNN Implementations](https://github.com/Machine-Learning-Tokyo/CNN-Architectures/tree/master/Implementations) by Machine Learning Tokyio
- [The Matrix Calculus You Need For Deep Learning](https://explained.ai/matrix-calculus/) by Terence Parr and Jeremy Howard
