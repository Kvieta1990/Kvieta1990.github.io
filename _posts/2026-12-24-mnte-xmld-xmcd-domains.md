---
layout: post
title: Seeing altermagnetic domains in MnTe -- XMLD, XMCD and how the film is prepared
date: 2026-12-24
tags: [altermagnet, measurement, learning notes]
author: Yuanpeng Zhang
comments: true
math: true
---

An altermagnet has two sublattices with opposite spins, $$\mathbf M_1$$ and $$\mathbf M_2$$, so there is (almost) no net magnetization. The order is described by the Néel vector $$\mathbf L=\mathbf M_1-\mathbf M_2$$ instead. Then how do we see the magnetic domains in such a material, and how do we tell $$+\mathbf L$$ from $$-\mathbf L$$?

This was done for MnTe in Ref. [[1]](#ref-1), where the domains were imaged with polarized X-rays, and were also *controlled*, by cutting the film into small shapes and cooling it in a magnetic field. This note goes through the experiment in two parts. The first part is about what is being measured, i.e., what the two techniques, XMLD and XMCD, tell about $$\mathbf L$$. The second part is about how the sample is prepared, where the cutting plays the key role.

## 1. What are we after?

The film is MnTe with the hexagonal $$c$$ axis pointing out of the film plane. The spins lie in the plane, and the crystal gives them three equivalent **easy lines**, at 0°, 60° and 120°. "Easy" means that the energy is the lowest when $$\mathbf L$$ lies along these lines. $$\mathbf L$$ can point either way along each line, so there are six possible directions:

$$
\phi = 0^\circ,\ 60^\circ,\ 120^\circ,\ 180^\circ,\ 240^\circ,\ 300^\circ
$$

Here $$\phi$$ is **the angle of $$\mathbf L$$ itself, measured from one of the easy lines of the crystal**. This is the only angle that matters for the rest of the discussion.

Different regions of the film pick different directions, and each region is a **domain**. The measurement asks, spot by spot, which of the six it is. The crystal decides the possible directions, and the measurement only reads which one was taken.

There is one exception. Between two domains, $$\mathbf L$$ cannot jump from one direction to another. It turns gradually over roughly 100 nm, and this region is the **domain wall**. Inside the wall, $$\mathbf L$$ passes through the angles in between, such as 30°. This will be important for reading the images later.

## 2. The camera: PEEM

The images are taken with **photoemission electron microscopy (PEEM)**. X-rays flood the sample and knock electrons out of its surface. The spots absorbing more X-rays emit more electrons and look brighter. Electron lenses then magnify the pattern onto a camera, with a resolution of tens of nanometers.

![PEEM with polarized X-rays](/assets/img/posts/mnte-xmld-xmcd/peem.svg)
*Figure 1. The principle of PEEM. The purple arrow is the X-ray beam and the orange arrows are the electrons leaving the surface. The two shades of green are domains with different absorption. More arrows mean more electrons, i.e., a brighter spot in the image.*

<div style="height:0.8em"></div>

By itself, PEEM only tells how much each spot absorbs. To see the magnetism, the absorption has to depend on the spins. This is arranged by tuning the X-ray energy to the Mn $$L_{2,3}$$ edges, where a $$2p$$ electron is excited into the magnetic $$3d$$ shell, and by controlling the **polarization** of the X-rays. So PEEM is the camera, and the polarization decides what the contrast means. The same approach was used earlier to image domains in the antiferromagnet LaFeO$$_3$$ [[2]](#ref-2).

## 3. XMLD: which line?

**X-ray magnetic linear dichroism (XMLD)** uses linearly polarized X-rays [[3]](#ref-3). The electric field of such a beam oscillates back and forth along a line. A back-and-forth line has no arrowhead, so it can only sense the *line* along which the spins lie, but not which way they point,

$$
I_{\rm XMLD}(\theta)=I_0+A\cos 2(\theta-\phi)
$$

where $$\theta$$ is the angle of the polarization, $$I_0$$ is the background and $$A$$ is the size of the effect. Replacing $$\phi$$ with $$\phi+180^\circ$$ changes nothing, i.e., $$+\mathbf L$$ and $$-\mathbf L$$ look identical.

In the experiment, images were taken while rotating the polarization in steps of 10°, and the curve above was fitted for each pixel. The outcome is a map with three colors, one for each easy line.

## 4. XMCD: which end of the line?

**X-ray magnetic circular dichroism (XMCD)** uses circularly polarized X-rays [[4]](#ref-4), which carry angular momentum and therefore have a handedness. One image is taken with each handedness and the two are compared,

$$
{\rm XMCD}=\frac{I_+-I_-}{I_++I_-}
$$

This quantity changes sign when all the spins are reversed. That is exactly what we need to tell $$+\mathbf L$$ from $$-\mathbf L$$.

### 4.1 Why is it not zero without a net magnetization?

Say, each Mn atom contributes $$+1$$ or $$-1$$ to the XMCD. Two things decide the sign for an atom: its **spin** and the orientation of the **cage** of Te atoms around it. Flipping the spin changes the sign. Turning the cage (by 60° in MnTe) also changes the sign. Now let's go from atom A to atom B,

- **Ordinary antiferromagnet:** the spin flips and the cage looks the same. That is one flip, and the two atoms cancel,

$$
(+1)+(-1)=0
$$

- **Altermagnet:** the spin flips *and* the cage is turned. Two flips undo each other, and the two atoms add up,

$$
(+1)+(-1)(-1)=+2
$$

![Why XMCD cancels or adds up](/assets/img/posts/mnte-xmld-xmcd/cage.svg)
*Figure 2. The contributions of the two sublattices to XMCD. The triangles stand for the cage of Te atoms and only show its orientation. Orange and blue arrows are opposite spins. The spins cancel in both cases, but the XMCD signals cancel only in the first one.*

<div style="height:0.8em"></div>

In the language of symmetry, the two sublattices in an altermagnet are connected by a rotation, but not by a translation or an inversion [[5]](#ref-5). XMCD in MnTe was demonstrated on this basis [[6]](#ref-6).

### 4.2 The $$\cos 3\phi$$ rule

The XMCD also depends on where $$\mathbf L$$ points in the plane. In the experiment, the X-ray beam comes straight down onto the film, along the $$c$$ axis. Then two rules follow from the symmetry,

- turning $$\mathbf L$$ by 120° changes nothing, since the crystal has a threefold symmetry about the $$c$$ axis;
- turning $$\mathbf L$$ by 180° flips the sign, since this is the time reversal.

The simplest function satisfying both is

$$
{\rm XMCD}\propto\cos 3\phi
$$

![The XMCD signal against the direction of L](/assets/img/posts/mnte-xmld-xmcd/xmcd-angle.svg)
*Figure 3. Top: the six easy directions of $$\mathbf L$$, seen from above. Orange means positive XMCD, blue means negative XMCD, and the dashed lines are the directions with zero XMCD. Bottom: the XMCD signal as a function of $$\phi$$. Filled dots are the easy directions and open circles are the zeros.*

<div style="height:0.8em"></div>

Two things can be read from the figure. First, the two ends of each line always have opposite signs, which is why XMCD can tell them apart. Second, the signal goes through zero halfway between the easy directions, at 30°, 90°, and so on. These are the **hard directions**, where the energy is the highest. It has to be so: the signal is $$+1$$ at 0° and $$-1$$ at 60°, and it cannot go from one to the other without crossing zero.

### 4.3 A gray spot does not always mean no magnetism

A spot with zero XMCD looks gray in the image. There are two very different reasons for that,

1. There is no magnetic order at all, e.g., above the ordering temperature.
2. The order is as strong as anywhere else, but $$\mathbf L$$ happens to point along one of the hard directions. This happens inside a domain wall, for example.

![Two domains and the wall in between](/assets/img/posts/mnte-xmld-xmcd/domain-wall.svg)
*Figure 4. Going from one domain to the next. Each square is a spot in the film. The arrow is $$\mathbf L$$ at that spot, with its angle given on top. The shade and the number at the bottom are the XMCD signal. The arrow has the same length everywhere, so the magnetism is equally strong. The middle spot is gray only because $$\cos(3\times30^\circ)=0$$.*

<div style="height:0.8em"></div>

XMLD can tell the two cases apart. It still sees a line in the second case and sees nothing in the first.

## 5. Putting the two together

Neither technique is enough on its own. XMLD gives the line but not the end. XMCD gives the sign, but 0°, 120° and 240° are all positive and cannot be distinguished from each other. Combining them gives the full answer:

| Spot | XMLD: which line? | XMCD: which end? | Direction of $$\mathbf L$$ |
|---|---|---|---|
| Domain 1 | 0° line | positive | 0° |
| Domain 2 | 60° line | negative | 60° |
| Domain 3 | 60° line | positive | 240° |
| Middle of a wall | 30° line | zero | turning, 30° or 210° |
| No order | none | zero | none |

Three lines times two signs give six colors, one for each direction. This is the vector map of $$\mathbf L$$ in Ref. [[1]](#ref-1), where the features range from vortices and domain walls of about 100 nm to single domains of about 10 μm.

## 6. Preparing the sample

So far, the sample was taken as it is, and we only looked at which domains formed. For a useful device, or simply for a clean experiment, we want a whole region to share *one* chosen direction. In other words, we want to go from six choices down to one. This takes two steps, as shown in Fig. 5.

![Cutting and cooling the film](/assets/img/posts/mnte-xmld-xmcd/cut-and-cool.svg)
*Figure 5. From six choices to one. Top row: the film seen from above. Bottom row: the same film seen from the side. Green is the MnTe film and gray is the substrate. Orange arrows are the allowed directions of $$\mathbf L$$, black lines are the cut edges, and purple arrows are the magnetic field.*

<div style="height:0.8em"></div>

An interactive version is given below. Dragging the figure rotates the film.

<iframe src="/assets/img/posts/mnte-xmld-xmcd/film-3d.html" title="Interactive 3D view of cutting and cooling the film" style="width:100%;height:562px;border:0;" loading="lazy"></iframe>
*Figure 6. The same steps in 3D. The black arrows are the tiny out-of-plane moment discussed in Section 6.3, and are strongly exaggerated.*

<div style="height:0.8em"></div>

### 6.1 What does "cutting" mean?

The starting point is a 30 nm thick film grown on an InP substrate. The film is covered with a resist, the shapes are drawn with an electron beam, and the uncovered MnTe is removed by argon ion milling. What is left are small islands of MnTe, e.g., strips, hexagons and triangles, a few micrometers in size.

One point can be confusing here. The strip in Fig. 5 is *not* the edge line of the film. It is still the film seen from above, only narrower. The **edges** are the two long sides where the film ends, and $$\mathbf L$$ lives in the film between them.

### 6.2 Step 1: the edge picks the line (six → two)

Near an edge, $$\mathbf L$$ prefers to lie parallel to it. The reason given in Ref. [[1]](#ref-1) is elastic. The film slightly changes its shape along the direction of $$\mathbf L$$ (magnetostriction), but it is clamped by the substrate. At an edge, the clamping is relaxed, and this favors $$\mathbf L$$ along the edge. The effect reaches up to about 1.7 μm into the film. So in a strip of 2 μm wide, the whole width is under the influence of the edges, and the strip can become one single domain. A wide film does not work, since its interior does not feel the edges.

**Does $$\mathbf L$$ then follow whichever direction we cut?** Two effects compete here: the crystal prefers its easy lines, and the edge prefers its own direction. A simple energy describes the competition,

$$
E(\phi)=-K_{\rm c}\cos 6\phi-K_{\rm e}\cos 2(\phi-\beta)
$$

where $$\beta$$ is the angle of the cut, and $$K_{\rm c}$$ and $$K_{\rm e}$$ are the strengths of the crystal and the edge effect. The first term is the lowest on the easy lines and the second one is the lowest along the cut.

- **Cut along an easy line.** The two agree, and $$\mathbf L$$ lies along the strip in any case.
- **Cut along a hard line.** The two disagree, and the stronger one wins.

This was tested in the experiment, by making hexagons with edges along the hard lines. The domain pattern was similar to that of the hexagons with easy edges. So **the edge wins** in these small structures, and $$\mathbf L$$ follows the cut. This holds only within the reach of the edge.

Then why bother cutting along the easy lines? One reason lies in the measurement. With $$\mathbf L$$ along a hard line, $$\cos3\phi=0$$ and the XMCD disappears. Indeed, the hexagons with hard edges showed a much weaker XMCD contrast.

![Cutting along an easy line and a hard line](/assets/img/posts/mnte-xmld-xmcd/cut-angle.svg)
*Figure 7. Two strips cut from the same film, seen from above. $$\mathbf L$$ (orange) follows the edges in both. The dashed line is an easy line of the crystal, from which $$\phi$$ is measured. The square is the shade in the XMCD image. Both strips are equally well ordered, but the one on the right is invisible to XMCD.*

<div style="height:0.8em"></div>

Two interactive figures are given below to go with Fig. 7. The first one is the competition between the crystal and the edge, using the energy $$E(\phi)$$ above. The slider turns the cut, and the buttons change the strength of the edge effect.

<iframe src="/assets/img/posts/mnte-xmld-xmcd/cut-angle-interactive.html" title="Interactive figure of the cut angle and the strength of the edge effect" style="width:100%;height:478px;border:0;" loading="lazy"></iframe>
*Figure 8. Which line does $$\mathbf L$$ choose? The strip is seen from above and the dashed lines are the easy lines of the crystal. The double-headed arrow is the line chosen by $$\mathbf L$$. Two arrows mean that two lines have the same energy. The three strengths ($$K_{\rm e}/K_{\rm c}=1$$, 6 and 30) are only for illustration and are not measured values. "Very strong" is the closest to what was seen near the edges in the experiment.*

<div style="height:0.8em"></div>

With the cut at 30°, the weak edge effect leaves $$\mathbf L$$ close to the easy lines, at about 3° or 57°. The medium one brings it to 15° or 45°, and the very strong one to 30°, i.e., along the strip. The cut is the same in all three cases but $$\phi$$ is not, and it is $$\phi$$ that goes into the XMCD. The second figure shows what each technique gives for a certain $$\phi$$.

<iframe src="/assets/img/posts/mnte-xmld-xmcd/xmcd-dial.html" title="Interactive dial showing the XMCD and XMLD readings for a given direction of L" style="width:100%;height:546px;border:0;" loading="lazy"></iframe>
*Figure 9. The readings of XMCD and XMLD for a given direction of $$\mathbf L$$. Dragging the orange arrow turns $$\mathbf L$$. The square on the top right is the shade in the XMCD image, the purple bar is the line seen by XMLD, and the orange dot marks the current position on the $$\cos3\phi$$ curve. At 30°, the XMCD is zero while XMLD still sees the line, just like the strip on the right in Fig. 7.*

<div style="height:0.8em"></div>

The figure also helps to separate three angles that are easily mixed up,

| Angle | Meaning | Role |
|---|---|---|
| $$\phi$$ | where $$\mathbf L$$ points | the one that XMCD depends on |
| $$\beta$$ | where the film is cut | only helps to decide $$\phi$$ |
| X-ray beam | straight down onto the film | fixed, no in-plane angle |

### 6.3 Step 2: the field picks the end (two → one)

The edge cannot choose between the two ends of a line, as both are parallel to it. A magnetic field can. The spins in MnTe are not perfectly compensated and there is a tiny net moment $$M_z$$ out of the plane [[7]](#ref-7), about $$10^{-3}$$ $$\mu_B$$ per Mn. It is tied to $$\mathbf L$$ and reverses together with it. So in a field $$B_z$$ along the $$c$$ axis, one end has a slightly lower energy than the other,

$$
E=-M_zB_z,\qquad M_z(-\mathbf L)=-M_z(\mathbf L)
$$

Since the moment is so small, the push is very weak. This is why the field is applied during **cooling**,

1. **Hot (350 K).** The film is above its ordering temperature (310 K) and the old domains are erased.
2. **Cooling in a field of about 0.4 T.** The order starts to form. It is still weak at this stage, and the small push is enough to decide the sign.
3. **Cold (100 K).** The choice is locked in, and the images are taken.

It is like softening the wax, pressing it gently, and letting it harden. Reversing the field reverses $$\mathbf L$$. No electrical current is involved here, so this should not be confused with electrical switching.

To summarize the preparation: **the edge chooses the line, the field chooses which way along it, and the cooling freezes the result.** The reader may notice that this mirrors the measurement, in which XMLD gives the line and XMCD gives the end.

## 7. From the image to the Hall signal

For $$\mathbf L$$ in the plane, the anomalous Hall conductivity $$\sigma_{xy}$$ obeys the same two symmetry rules as in Section 4.2, and therefore it also follows $$\cos3\phi$$. So the XMCD image tells which domains add to the Hall signal and which subtract from it. A Hall measurement collects the voltage from many domains at once, and roughly we have

$$
\sigma_{xy}^{\rm measured}\approx\sigma_0\,(f_+-f_-)
$$

where $$f_+$$ and $$f_-$$ are the area fractions with positive and negative XMCD, and $$\sigma_0$$ is the value for a single domain.

<iframe src="/assets/img/posts/mnte-xmld-xmcd/hall-domains.html" title="Interactive figure of the domains and the total Hall signal" style="width:100%;height:439px;border:0;" loading="lazy"></iframe>
*Figure 10. From domains to the Hall signal. Each square is one domain seen from above. The arrow is $$\mathbf L$$ in that domain and the shade is the sign of the XMCD. The green bar is the total Hall signal, $$f_+-f_-$$, with all the domains taken to have the same area. The buttons switch between mixed domains and domains cooled in a field, and clicking a square turns its $$\mathbf L$$ by 60°.*

<div style="height:0.8em"></div>

The case of mixed domains carries a useful warning. Positive and negative domains cancel, and the Hall signal is zero although every domain is fully ordered. So a missing Hall signal does not mean a missing altermagnet. After cooling in a field, $$\mathbf L$$ still points in three different directions (0°, 120° and 240° for the field up), but all of them have the same sign and they add up. So the cooling is enough to line up the *signs*, even without cutting. Reversing the field reverses the Hall signal. A spontaneous Hall signal has indeed been observed in MnTe films [[8]](#ref-8).

The word "roughly" is there for a reason. XMCD in PEEM only sees the top few nanometers while the Hall voltage comes from the whole thickness, and the current does not flow evenly through all the domains. Also, the common rule is about the sign and the angle, and it does not give the size of $$\sigma_0$$. For more about the symmetry of the Hall response, see [this earlier post](https://iris2020.net/2026-12-23-hall-vector-symmetry/).

## 8. What to remember

- The goal is the direction of $$\mathbf L$$ at each spot, which is one of six in MnTe, except inside the walls and vortices.
- PEEM is the camera. The polarization of the X-rays decides what the contrast means.
- XMLD (linear) gives the line. XMCD (circular) gives the end. Both are needed.
- XMCD follows $$\cos3\phi$$, with $$\phi$$ the angle of $$\mathbf L$$ from an easy line. A gray spot can be fully ordered.
- Cutting picks the line. The edges pull $$\mathbf L$$ parallel to them within about 1.7 μm, even along a hard line, but then the XMCD contrast is lost.
- Cooling in an out-of-plane field picks the end, through the tiny net moment.

## References

<a id="ref-1"></a>[1] O. J. Amin, A. Dal Din, E. Golias, *et al.*, [Nanoscale imaging and control of altermagnetism in MnTe](https://doi.org/10.1038/s41586-024-08234-x), Nature **636**, 348 (2024).

<a id="ref-2"></a>[2] A. Scholl, J. Stöhr, J. Lüning, *et al.*, [Observation of antiferromagnetic domains in epitaxial thin films](https://doi.org/10.1126/science.287.5455.1014), Science **287**, 1014 (2000).

<a id="ref-3"></a>[3] G. van der Laan, B. T. Thole, G. A. Sawatzky, J. B. Goedkoop, J. C. Fuggle, J.-M. Esteva, R. Karnatak, J. P. Remeika, and H. A. Dabkowska, [Experimental proof of magnetic x-ray dichroism](https://doi.org/10.1103/PhysRevB.34.6529), Phys. Rev. B **34**, 6529 (1986).

<a id="ref-4"></a>[4] G. Schütz, W. Wagner, W. Wilhelm, P. Kienle, R. Zeller, R. Frahm, and G. Materlik, [Absorption of circularly polarized x rays in iron](https://doi.org/10.1103/PhysRevLett.58.737), Phys. Rev. Lett. **58**, 737 (1987).

<a id="ref-5"></a>[5] L. Šmejkal, J. Sinova, and T. Jungwirth, [Emerging research landscape of altermagnetism](https://doi.org/10.1103/PhysRevX.12.040501), Phys. Rev. X **12**, 040501 (2022).

<a id="ref-6"></a>[6] A. Hariki, A. Dal Din, O. J. Amin, *et al.*, [X-ray magnetic circular dichroism in altermagnetic $$\alpha$$-MnTe](https://doi.org/10.1103/PhysRevLett.132.176701), Phys. Rev. Lett. **132**, 176701 (2024).

<a id="ref-7"></a>[7] K. P. Kluczyk, K. Gas, M. J. Grzybowski, *et al.*, [Coexistence of anomalous Hall effect and weak magnetization in a nominally collinear antiferromagnet MnTe](https://doi.org/10.1103/PhysRevB.110.155201), Phys. Rev. B **110**, 155201 (2024).

<a id="ref-8"></a>[8] R. D. Gonzalez Betancourt, J. Zubáč, R. Gonzalez-Hernandez, *et al.*, [Spontaneous anomalous Hall effect arising from an unconventional compensated magnetic phase in a semiconductor](https://doi.org/10.1103/PhysRevLett.130.036702), Phys. Rev. Lett. **130**, 036702 (2023).
