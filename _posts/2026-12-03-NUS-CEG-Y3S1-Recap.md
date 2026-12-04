---
layout: single
title:  "NUS Computer Engineering Y3S1 Recap"
excerpt: NUS Computer Engineering Y3S1 Recap
header:
  teaser: posts/NUS_SOC.webp
tags:
  - NUS
---

{% include toc %}

> Education is not the filling of a pail but the lighting of a fire.
> <p style="text-align: right;">-- Yeats</p>

This is one of the quotes mentioned in the preface of the famous operating systems textbook, *Operating Systems: Three Easy Pieces (OSTEP)*. Later in the preface, the authors share another inspiring thought about the real purpose of education:

> to go forth, to study many new and fascinating topics, to learn, to learn, to mature, and most importantly, to find something that lights a fire for you!

I couldn't agree more with this! At this point in my undergraduate journey, I find myself increasingly fascinated by the brilliant ideas that have shaped the history of computer architecture in such profound ways.

And yeah, as the authors of OSTEP also mentioned in their preface, I'm genuinely grateful that I still had opportunities this semester to talk to my profs at NUS about all the exciting things happening in the field. I really feel that conversations with profs can teach me so much! (This actually happened last semester also LOL!)

With this in mind, I think it's a good time to begin with some of the interesting, and perhaps useful, things I've learned from my courses this semester!

# Studies

To be honest, I was a little disappointed at the beginning of this semester because I didn't have many courses directly related to computer architecture or digital design, the two areas I might be mostly interested in.

But looking at the famous abstraction diagram from DDCA, it's not hard to find out that most of the courses I was taking could actually be mapped onto different layers of a computing system. Each of them, in its own way, was helping me develop a deeper understanding of how the whole system works. But, at the beginning of this semester, I felt I just needed some time to figure this out LOL.

<p align="center">
  <img alt="DDCA's levels of abstraction with EE2211 at application software, CG2271 at operating systems, and EE3408C at analog circuits" loading="lazy" decoding="async" src="../images/posts/NUS-CEG-Y3S1-Recap/abstraction-updated.webp" width="80%"><br>
  <em style="font-size: 0.9em;">Figure: How my Y3S1 courses fit into DDCA's levels of abstraction.</em>
</p>

And thankfully, now that the semester has come to an end, I can say that I genuinely enjoyed taking these courses! Some of them even turned out to be much more interesting than I had initially expected.

## EE3408C

To be honest, this was probably the course I was most worried about at the beginning of the semester. I didn't have the prerequisite knowledge of small-signal models from EE2027, and my circuit analysis skills had become quite rusty since EPP1. As a result, the first half of this course was really challenging and took me an enormous amount of time!

### Intuitive Analysis

But thankfully, things eventually started to get better (always TRUST!). The turning point came in the second half of the semester, after I attended Prof. Jang's amazing recap lecture on the first half of the course. It was then that I realized, for the first time, that analog circuits could also be analyzed intuitively, thanks to Prof. Jang's amazing techniques of intuitive analysis! This reminded me of a sentence from Razavi's famous textbook:

> Analog design requires both intuition and rigor.

### Analog IC Design Flow

Another highlight of this course came from my conversation with Prof. Jang after the last lecture. Initially, I simply wanted to ask him for some general advice on IC design research. But unexpectedly, our conversation led me to learn more about the real-world analog IC design flow!

Having already learned a little about the digital ASIC design flow from EE4415 last semester, I found it incredibly exciting to discover its analog counterpart. More importantly, this conversation helped me connect what I had learned in EE3408C to the bigger picture of real-world IC design.

I really appreciate moments like this, when something I've been studying for an entire semester suddenly makes so much more sense because I can finally see where it fits into the bigger picture! (I've included a more detailed description of this mapping in my [EE3408C notes](https://wenbo-notes.gitbook.io/ee3408c-notes/lec/lec-1-module-introduction#analog-ic-design-flow)!)

## CG2271

To be honest, my experience with this course was really like riding a roller coaster :XD. But thankfully, one thing I can say with confidence is that Prof. Colin is definitely among the best professors I've encountered throughout my undergraduate journey!

I didn't quite realize this back in EPP2, but after taking CG2271 with him this semester, I genuinely feel that he might be another GOAT in SoC LOL! Perhaps it's also because he teaches CS2106, the CS version of Operating Systems, so he has a particularly deep understanding of the subject.

I feel that understanding operating systems is incredibly important for a computer engineer, especially topics like threads, which I believe will be useful for the project I'm planning to work on during the upcoming winter break.

And one thing I particularly enjoyed about Prof. Colin's lectures was how he would occasionally bring in interesting concepts from computer architecture! For example, he mentioned how compilers can perform instruction hoisting to improve Instruction-Level Parallelism (ILP) in a superscalar microprocessor, and even talked about his favorite AMD CPU, which supports out-of-order execution (OoO) and Simultaneous Multithreading (SMT)!

Another memorable moment came during one of his tutorials, when he emphasized how seemingly different concepts we had learned in CG2271, such as process scheduling and page faults, are actually connected. Building on this, he then emphasized the importance of "connecting everything" to us, which resonated with me so much LOL!

### Bare-Metal Programming: Finally Understanding Why It Matters

As Prof. Colin mentioned at the start of the CG2271 Lecture

> At the end of the day, after this course, yall should remember OS is nothing special but a program and ARM programming.

This brings me to another highlight of the course: finally understanding what exactly this "ARM programming" refers to! It's not necessarily about writing assembly code by hand (I'm pretty sure very few people do that nowadays). Rather, it's about understanding how, in an ARM-based Microcontroller Unit (MCU), we can use bare-metal programming to configure various I/O peripherals, such as UART, to perform exactly the operations we want. In modern operating systems, it's the device drivers that handle much of this low-level hardware interaction.

So, what makes this particularly meaningful to me is that I actually encountered bare-metal programming for the first time back in EPP2. But it wasn't until CG2271 that I finally understood why we were learning it in the first place, and how those seemingly simple programming exercises relate to the way modern operating systems interact with hardware!

It's such a satisfying feeling when something I learned a long time ago suddenly clicks into place and becomes part of a much bigger picture frfr. (For more details, feel free to refer to my [CG2271 notes](https://wenbo-notes.gitbook.io/cg2271-notes/ostep/i-o-devices)!)

### The Importance of Building a Mental Model

The last highlight from this OS course comes from a sentence in the [file system implementation section of OSTEP](https://wenbo-notes.gitbook.io/cg2271-notes/ostep/file-system/file-system-implementation):

> To understand how a file system works, it is helpful to first develop a mental model of it.

The textbook then introduces file systems from two perspectives: data structures, which describe how a file system organizes its data and metadata on disk, and access methods, which explain how system calls such as `read()`, `open()`, and `write()` are translated into operations on those data structures.

I really appreciate this approach of building a mental model before trying to understand all the implementation details! To me, it feels closely related to the idea of abstraction, which is widely used in both computer science and electrical engineering, particularly in IC design. By abstracting away unnecessary low-level details, we can focus on the higher-level properties and behavior of a system.

More specifically, I think this idea of developing a mental model will be incredibly helpful for improving my systems thinking. If I were given an unfamiliar system, I would want to first understand what the system does, how its major components interact, and why it is designed that way, before gradually working my way down to the low-level implementation and optimization details.

I hope this is a mindset I can continue to develop as I learn more about computer architecture and other complex systems!

# Life

Of course, EE3408C and CG2271 weren't the only courses I took this semester, and there were certainly other interesting things I learned along the way. But to keep this recap from becoming too long (although I think it's already getting quite long LOL), I think it's time to move on to another equally important part of my semester: life outside the classroom!

## PGP

This semester was my first semester living outside Temasek Hall, which had given me such an amazing residential experience during my undergraduate journey! Before moving into PGP, I had heard quite a few stereotypes about the place. People often described it as a very quiet residence with lots of international students, probably great for studying, but perhaps not the best place for having a social life.

But once again, my actual experience turned out to be quite different! Interestingly, this reminded me of how my experience at Temasek Hall was also very different from the stereotypes I had heard before entering Year 1. (And once again, this reminds me of a lesson I've been learning throughout my undergraduate journey: always TRUST!)

### Badminton

Honestly speaking, one of the biggest highlights of my stay at PGP this semester was definitely the badminton sessions! These sessions reminded me once again that one of the main reasons I enjoy playing sports is the opportunity to meet new people and make friends.

Through badminton, I was incredibly fortunate to become friends with two people living on the same floor as me, as well as many other wonderful PhD and undergraduate students at PGP!

And perhaps that's also why I feel a little sad as this semester comes to an end. Most of us will eventually move out, and I honestly don't know whether we'll have the chance to see one another again in the future. It's a strange feeling, isn't it? People who were complete strangers just a few months ago can somehow become such a meaningful part of your everyday life. And before you know it, the semester is already over.

But regardless of where we all end up, I'm really grateful that our paths crossed during these few months at PGP!

### Music Room

Another unexpected highlight of living at PGP was discovering that there is actually a dedicated music room where I can practice the piano! Back when I was living at Temasek Hall, I could only use the public piano in the Comm Hall, which sometimes felt a little embarrassing because my piano skills weren't exactly great LOL. So having access to a dedicated music room at PGP was something I genuinely didn't expect!

To me, this was truly a miracle! I still vividly remember the first time I booked the music room, not knowing whether there would even be a piano inside. I remember telling myself that if there was one, I would praise HIM for such a wonderful and unexpected gift. And amazingly, when I opened the door, there were not just one, but three electronic pianos! At that moment, my heart was filled with nothing but gratitude. Praise HIM!

## IEEE-HKN

When talking about my life this semester, I definitely can't leave out IEEE-HKN, the only NUS-wide CCA I've joined throughout my undergraduate journey! I still vividly remember how amazing my first year in IEEE-HKN was. I got to know so many wonderful and talented friends, many of whom are among the strongest students I've met in my cohort and in the EE/CEG community. The previous EXCO members were also incredibly friendly and welcoming, and I genuinely miss them a lot!

This year, I was very fortunate and grateful to be elected as one of the EXCO members myself. But to be honest, at the beginning, I didn't really know any of my fellow EXCO members that well. It felt a little strange, and perhaps even a bit sad, especially after having such wonderful memories of the previous batch.

But now, as I'm writing this semester recap, I can confidently say that this year's EXCO has become one of the most special groups of people in my heart! I don't think I'll ever forget all the laughter during our internal bonding sessions, the yummy pizzas we shared, and, most importantly, those incredibly heartwarming moments when we watched our members record their "Thank You" videos during Founder's Day.

And beyond the EXCO, I'm also incredibly grateful for all the new friends I've met through HKN this year! For example, I discovered that one of our members speaks Spanish, while another speaks really good French! I didn't even know they were HKN members before we met!

> HKN is seriously such a magical CCA LOL!

Another particularly memorable afternoon was when I went on a walk with two of my fellow EXCO members, and we ended up exploring the museums at NUS. Believe it or not, that was actually my first time visiting those museums, despite having studied at NUS for 3 years already! It was such a simple afternoon, but I felt genuinely happy just being able to explore somewhere new and spend time with good friends. The only regret is that we still haven't explored the Lee Kong Chian Natural History Museum, and I'm not sure whether we'll have another opportunity to do so together.

But perhaps what makes HKN most meaningful to me is seeing how the connections can bring people together in ways I never expected. During my visit to Kajima earlier today (3rd Dec 2026), I witnessed something that made me feel incredibly happy: two of my friends, who hadn't known each other before, suddenly discovered that they would be going to the same university for exchange! Seeing them make that connection reminded me of why I value HKN so much. Sometimes, all it takes is an opportunity for two people to meet, and that one connection might open the door to a new friendship, a new experience, or even something much greater in the future. And being part of a community that makes these connections possible is something I'm genuinely grateful for.

I really hope that, in the years to come, more and more of our members will find the same sense of friendship, belonging, and connectedness that I've been fortunate enough to experience through HKN!

# Epilogue

Finally, as this semester comes to an end, I think the feeling that stays with me most strongly is gratitude. Looking back, I feel incredibly blessed to have experienced, once again, that HIS grace is sufficient for me. All the uncertainties, stress, and worries that seemed so overwhelming at the beginning of the semester have gradually turned into memories that I can now look back on with a grateful heart. And I sincerely believe that none of this would have been possible without HIM!

Throughout this semester, I've also been reminded that reading and learning are meaningful only when I try to put what I've learned into practice in my own life. As James 1:22 reminds us:

> Do not merely listen to the word, and so deceive yourselves. Do what it says.

And for me, a great example is one particularly memorable sentence from a book I read this semester. This sentence challenged me to reflect on the invisible barriers that I might have unconsciously built between myself and the people around me. The author raised a question that really touched me:

> even if you never intended to create barriers that make you feel superior to others, have you ever actively tried to remove those barriers?

I remember being deeply moved by this question when I first read it. It made me realize that sometimes, even without realizing it, I might be keeping a certain distance from others simply because I'm too comfortable staying within my own circle. Or in other words, I want to be superior.

And perhaps being humble and loving others requires more than simply avoiding arrogance. It also means taking the initiative to reach out, to listen, and to genuinely care about the people around me. This was when I began to make a conscious effort to break down those invisible barriers and talk more openly with the people I meet, whether they are members of my CCA, friends from my residence, or simply people I happen to encounter in everyday life. My mentor also once encouraged me to "lower myself a little" when talking to people who are actually superior to me, and I think I'm gradually beginning to understand what that means.

Perhaps this is also why I've come to feel more strongly that one of my goals in life should be to live for others, to care for others, and to help others whenever I can. Most importantly, I want to keep remembering the words from Matthew 22:37-38:

> Love the Lord your God with all your heart and with all your soul and with all your mind. This is the first and greatest commandment.

As I prepare for my next semester exchange in Switzerland, I know that there will be many new experiences waiting for me, along with uncertainties and challenges that I cannot yet imagine. And beyond that, there is still so much about my future that I don't know. But looking back on this semester, and indeed on my undergraduate journey so far, I feel that HE has already given me so many reasons to trust HIM.

So wherever life takes me next, whether in Switzerland or somewhere I have yet to imagine, I sincerely hope that I will always remember HIS words, continue learning to love and serve the people around me, and, above all, let HIM always be my LORD!

<p style="text-align: right;">
  Dec 3rd 2026, National University of Singapore, Kent Ridge Campus
</p>
