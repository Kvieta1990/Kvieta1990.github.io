---
layout: post
title: Writing a bit into Mn3Sn -- current pulses, the spin Hall effect and the cluster octupole
date: 2026-12-24
tags: [antiferromagnet, spintronics, learning notes]
author: Yuanpeng Zhang
comments: true
math: true
---

The noncollinear antiferromagnet Mn$$_3$$Sn often shows up next to altermagnets in the discussion of magnetic memory, usually through a sentence like the following,

> Mn$$_3$$Sn is the noncollinear analog: its cluster-octupole order is $$T$$-odd, gives a sign-switchable anomalous Hall effect, and has been switched electrically.

The sentence is short but quite a few things are packed in there. What are the two states being switched? What does it mean to switch them *electrically*? And what is a cluster octupole? This note unpacks them one by one. The writing comes first, i.e., how a current pulse flips the magnetic order with the help of the spin Hall effect in a heavy metal. Then comes the octupole, the quantity that tells which state has been written.

## 1. The bit: two copies of the same spin pattern

The Mn atoms in Mn$$_3$$Sn sit on kagome layers, i.e., layers built from corner-sharing triangles. Below the ordering temperature, the three spins on each triangle lie (almost) in the layer and point 120° away from each other. Now reverse every spin. The outcome is again a perfectly good 120° pattern, with exactly the same energy. These are the two states in Fig. 1.

![The two states of Mn3Sn](/assets/img/posts/mn3sn-octupole/two-states.svg)
*Figure 1. The two states, looking down on one Mn triangle. Every spin in state 1 is opposite to the corresponding spin in state 0. The purple arrow is the cluster octupole $$\mathbf g$$, to be introduced in Section 3. Which state gives the positive Hall voltage is only a choice of label here.*

Since the energies are the same, either state stays in place once it is written. One state can stand for 0 and the other for 1, and this is the **bit**. The two states are connected by time reversal $$T$$, which flips all spins. Any quantity that changes sign under $$T$$ can therefore tell them apart, and the anomalous Hall voltage is one such quantity. That is the readout. Indeed, Mn$$_3$$Sn shows a large anomalous Hall effect at room temperature despite its vanishingly small net magnetization [[1]](#ref-1).

## 2. Writing: a current pulse and the spin Hall effect

A magnetic field can flip Mn$$_3$$Sn from one state to the other. "Switched electrically" means that a **current pulse** does the job instead of the field sweep. The typical device is a bilayer, with a thin film of Mn$$_3$$Sn in contact with a heavy metal such as Pt or W [[2]](#ref-2), [[3]](#ref-3). The writing takes three steps.

### 2.1 The heavy metal turns a charge current into a spin current

An ordinary charge current carries no net spin, as it has as many spin-up as spin-down electrons. In a heavy metal, the spin–orbit coupling is strong, and it deflects electrons with opposite spins to opposite sides. This is the **spin Hall effect** [[4]](#ref-4). Opposite spins then arrive at the two faces of the film, as shown in Fig. 2.

![Spin Hall effect in a heavy metal](/assets/img/posts/mn3sn-octupole/spin-hall.svg)
*Figure 2. Spin Hall effect, looking at the heavy metal film from the side. The charge current flows along $$x$$ (gray arrow). The two spin species are deflected along $$+z$$ and $$-z$$ (curved lines). A circle with a dot is a spin pointing out of the page and a circle with a cross is a spin pointing into the page, i.e., both are along the $$y$$ axis.*

Three directions are involved and they are perpendicular to each other: the charge current ($$x$$), the flow of the spins ($$z$$), and the direction in which the spins point ($$y$$). The size of the spin current is

$$
j_s = \frac{\hbar}{2e}\,\theta_{\rm SH}\,j_c
$$

where $$j_c$$ is the charge current density, $$j_s$$ is the spin current density, and $$\theta_{\rm SH}$$ is the **spin Hall angle**, a number telling how efficiently the metal does the conversion. Its sign tells which spin goes to which face. It is positive for Pt, negative for W, and nearly zero for Cu.

### 2.2 The spin current exerts a torque on the Mn spins

The spins arriving at the top face enter Mn$$_3$$Sn. An incoming spin $$\boldsymbol\sigma$$ that is not aligned with the local Mn spin $$\mathbf m_i$$ hands over its angular momentum, and this acts as a torque,

$$
\boldsymbol\tau_i \propto \mathbf m_i\times(\boldsymbol\sigma\times\mathbf m_i),\qquad i=1,2,3
$$

with $$i$$ labelling the three Mn atoms of the triangle. This is called the **spin–orbit torque**, since the spin current was made by the spin–orbit coupling in the first place. All three spins feel it at the same time, so they turn together, and the whole pattern goes from one state to the other.

### 2.3 The direction of the pulse decides what is written

![Writing the two states](/assets/img/posts/mn3sn-octupole/write.svg)
*Figure 3. The bilayer from the side. Reversing the charge current (gray arrow) reverses the spins that enter Mn$$_3$$Sn (circles, with the small arrows showing their flow), and the opposite state is written. The purple arrow is the octupole after the pulse. The small bias field along the current, discussed below, is not drawn.*

Reversing $$j_c$$ reverses $$\boldsymbol\sigma$$, and with it the torque. So a pulse in one direction writes state 0 and a pulse in the other direction writes state 1. A small current, too weak to disturb the order, is then used to read the Hall voltage.

How do we know that it is really the spin Hall effect doing the work? A neat test was included in the first demonstration [[2]](#ref-2), simply by changing the metal:

| Metal | Spin Hall angle | Observation |
|---|---|---|
| Pt | positive | switches |
| W | negative | switches with the **opposite** polarity |
| Cu | nearly zero | no switching |

The switching follows the sign of the spin Hall angle, just as the picture above suggests.

**The bias field.** In most of these bilayer devices, a magnetic field along the current direction is also applied. The current alone does not always decide between up and down, and the field breaks the tie. Reversing the field at fixed current also reverses the outcome [[5]](#ref-5). So "switched electrically" does not automatically mean "field-free". The field only assists here, and it is the current pulse that triggers the switching.

## 3. The cluster octupole: one arrow for the whole pattern

We now have two states and a way to write them. It would be handy to have one single arrow telling which state we are in, just like the magnetization does for a ferromagnet. This arrow is the **cluster octupole** $$\mathbf g$$. The name sounds scary, so let's build it up slowly.

### 3.1 Why not simply use the magnetization?

The first thing to try is to add up the spins. But the three spins are 120° apart and they cancel,

$$
\mathbf m_1+\mathbf m_2+\mathbf m_3\approx 0
$$

This holds for state 0 and for state 1. So the sum cannot tell the two apart. (It is "approximately" zero because the real spins deviate slightly from 120°, which leaves about 0.002 $$\mu_B$$ per Mn [[5]](#ref-5).) The spins alone are not enough, and we need to use one more piece of information, namely **where each atom sits**.

### 3.2 What "octupole" means: add, and weigh by position

The idea can be seen with a few atoms on a line. Take $$m=+1$$ for spin up, $$m=-1$$ for spin down, and $$x$$ for the position of the atom.

![Multipole ladder on a line](/assets/img/posts/mn3sn-octupole/multipole-ladder.svg)
*Figure 4. Three spin patterns on a line. The gray dots are atoms, orange arrows are spins up and blue arrows are spins down. In pattern C, the two atoms in the middle are both taken to be at $$x=0$$ and are drawn side by side only to make them visible.*

For each of the patterns, we can add up the spins in three ways, by multiplying with the position zero, one or two times:

| Pattern | $$\sum m$$ | $$\sum m\,x$$ | $$\sum m\,x^2$$ |
|---|---|---|---|
| A | $$1+1=2$$ | $$-1+1=0$$ | not needed |
| B | $$-1+1=0$$ | $$1+1=2$$ | not needed |
| C | $$1-1-1+1=0$$ | $$-1+0+0+1=0$$ | $$1+0+0+1=2$$ |

- **Pattern A** is an ordinary magnet. Adding the spins is already enough, and this sum is the **dipole**.
- **Pattern B** has zero total spin. But the *left and right* atoms are different, and multiplying by the position once reveals that. This is the **quadrupole**.
- **Pattern C** gives zero for both of the sums above. The difference here is between the *ends and the middle*, and it takes the position twice to see it. This is the **octupole**.

So an octupole is not a new kind of magnetism. It is just the first sum on the ladder that does not vanish for such a pattern. As for the names, di-, quadru- and octu-pole refer to the 2, 4 and 8 poles that one would need to put together to build the simplest object of each kind.

### 3.3 The six Mn atoms of the cluster

Mn$$_3$$Sn is like pattern C. To see this, we need the full **cluster**, which is made of six Mn atoms, i.e., two triangles in neighboring kagome layers. This is where the word "cluster" comes from: the multipole belongs to a group of atoms, not to a single one [[6]](#ref-6).

![The six-atom cluster](/assets/img/posts/mn3sn-octupole/six-atoms.svg)
*Figure 5. The six-atom cluster seen from above. The two triangles belong to neighboring layers. Each atom has a partner on the opposite side of the center, and the two partners carry the same spin, e.g., the top and bottom atoms both point up.*

The key fact is: **an atom at $$+\mathbf r$$ and its partner at $$-\mathbf r$$ have the same spin $$\mathbf m$$**. With this, we can climb the ladder again.

**Spin only (dipole).** The three spins in each triangle cancel, so the sum is almost zero.

**Spin × position (quadrupole).** The two partners cancel because of the minus sign in the position,

$$
\mathbf m\,(+\mathbf r)+\mathbf m\,(-\mathbf r)=0
$$

One triangle alone would not give zero here. It is the second triangle that cancels the contribution of the first.

**Spin × position × position (octupole).** Using the position twice removes the minus sign, since $$(-1)\times(-1)=+1$$, and the partners add up,

$$
\mathbf m\,(+\mathbf r)(+\mathbf r)+\mathbf m\,(-\mathbf r)(-\mathbf r)=2\,\mathbf m\,\mathbf r\,\mathbf r
$$

Summing over the three pairs still leaves something finite. This is the first sum that notices the order in Mn$$_3$$Sn, apart from the tiny leftover magnetization.

| Name | What is added up | In Mn$$_3$$Sn |
|---|---|---|
| Dipole | spin | almost zero |
| Quadrupole | spin × position | zero, the two triangles cancel |
| **Octupole** | spin × position × position | **not zero** |

### 3.4 Turning it into an arrow: the mirror recipe

There is an easy way to get the arrow $$\mathbf g$$ from the spins. For each atom, draw the line from the center of the triangle to the atom, and mirror the spin in this line. Then add the mirrored spins.

![Building the octupole arrow by mirroring the spins](/assets/img/posts/mn3sn-octupole/mirror-recipe.svg)
*Figure 6. The recipe applied to state 0. Orange arrows are the original spins, purple arrows are the mirrored ones, and dashed lines run through the center and the atom (gray dot). For the top atom, the spin already lies along the line, so nothing changes, and the two arrows are drawn side by side only for visibility.*

The original spins form a closed loop and add up to zero. The mirrored spins all point in the same direction, so they add up to a long arrow. In formula,

$$
\mathbf g\;\propto\;\sum_{i}\Big[\,2\,(\mathbf m_i\cdot\hat{\mathbf r}_i)\,\hat{\mathbf r}_i-\mathbf m_i\Big]
$$

where $$\hat{\mathbf r}_i$$ is the unit vector from the center to atom $$i$$. The bracket is nothing but "mirror $$\mathbf m_i$$ in the line along $$\hat{\mathbf r}_i$$". The second triangle gives exactly the same arrow, so drawing one triangle is enough. Also, the position appears twice and the spin appears once, matching the "spin × position × position" rung of the ladder. We should mention that this is a simplified form. The rigorous definition uses the octupole tensor, whose relevant components transform in the same way as an arrow [[6]](#ref-6).

## 4. How the written bit shows up in $$\mathbf g$$

Now we can put the two parts together. The formula for $$\mathbf g$$ contains each spin once. So reversing all the spins reverses the arrow,

$$
\mathbf m_i\to-\mathbf m_i\quad\Rightarrow\quad \mathbf g\to-\mathbf g\quad\Rightarrow\quad \sigma_{xy}\to-\sigma_{xy}
$$

This is what "$$T$$-odd" means in the sentence at the very beginning. State 0 is $$\mathbf g$$ up, state 1 is $$\mathbf g$$ down, and the sign of the Hall conductivity $$\sigma_{xy}$$ follows. In this sense, **the bit is the octupole**.

The octupole is more than a convenient label. It has the same symmetry as a magnetization, and the anomalous Hall effect of Mn$$_3$$Sn can be described by the octupole in the same manner as that of iron by its magnetization [[6]](#ref-6). So $$\mathbf g$$ plays the role that $$\mathbf M$$ plays in a ferromagnet, and that the Néel vector $$\mathbf L$$ plays in an altermagnet like MnTe:

| Material | Arrow describing the order | Net magnetization |
|---|---|---|
| Ferromagnet | magnetization $$\mathbf M$$ | large |
| Altermagnet (e.g., MnTe) | Néel vector $$\mathbf L$$ | almost zero |
| Mn$$_3$$Sn | cluster octupole $$\mathbf g$$ | almost zero |

For the symmetry relations between the Hall vector, the Néel vector and the magnetization, see [this earlier post](https://iris2020.net/2026-12-23-hall-vector-symmetry/).

**Two states or six?** In a bulk crystal, $$\mathbf g$$ has six easy directions in the kagome plane [[5]](#ref-5), not two. The clean up/down bit needs some help. In Ref. [[3]](#ref-3), a tensile strain from the epitaxial growth singles out one line, perpendicular to the film, and exactly two states are left.

## 5. Is it only the torque? The role of heat

The picture in Section 2, in which the torque rotates the ordered spins from one state to the other, is not always the full story. A pulse strong enough for writing also heats up the film. Time-resolved Hall measurements on Mn$$_3$$Sn/Pt show a two-step process [[5]](#ref-5):

1. The pulse heats the film towards its ordering temperature (about 390 K in those films) within tens of nanoseconds. The order disappears and so does the Hall signal. The old bit is erased.
2. The film cools at the end of the pulse while there is still some current flowing. The order comes back in the presence of the spin–orbit torque, which selects the new state.

![Heat-assisted switching](/assets/img/posts/mn3sn-octupole/heat-assisted.svg)
*Figure 7. Heat-assisted writing. The question marks mean that the spin directions are not fixed, i.e., there is no magnetic order. In step 3 the order returns while the spin current is still acting, and the opposite state is locked in.*

A closely related mechanism is the "seeded" spin–orbit torque [[7]](#ref-7). The spin current only acts close to the interface, so it is hard to see how it could turn a thick film. With heating, it only has to set the state in a thin region next to the heavy metal. This region then acts as the seed for the rest of the film during cooling.

Say, we have a piece of wax with a stamp on it. Softening the wax erases the old stamp, and a gentle push during cooling is enough to leave a new one. The spin current is the gentle push.

## 6. What has been demonstrated

| Work | Film and spin source | Field | Result |
|---|---|---|---|
| Tsai *et al.*, 2020 [[2]](#ref-2) | polycrystalline Mn$$_3$$Sn on Pt, W or Cu | bias field along the current | first electrical switching, at $$10^{10}$$–$$10^{11}$$ A/m$$^2$$; about 30% of the full Hall signal |
| Higo *et al.*, 2022 [[3]](#ref-3) | 30 nm strained epitaxial film on W | 0.1 T, zero-field switching also reported | 100% switching of the perpendicular octupole, below 15 MA/cm$$^2$$ |
| Deng *et al.*, 2023 [[8]](#ref-8) | Mn$$_3$$Sn without a heavy metal | none | switching at about $$5\times10^{6}$$ A/cm$$^2$$, attributed to torques generated inside Mn$$_3$$Sn itself |

For comparing the numbers, 1 MA/cm$$^2$$ is $$10^{10}$$ A/m$$^2$$. The last row shows that the heavy metal is the common route but not the only one.

## 7. AHE without net magnetization

The anomalous Hall effect (AHE) in MnTe and Mn$$_5$$Si$$_3$$ is often described as an "AHE without net magnetization" [[9]](#ref-9), [[10]](#ref-10). Strictly speaking, the net magnetization is *very small* here, but it is not forbidden.

**Allowed together.** The Hall vector $$\mathbf h=(\sigma_{yz},\sigma_{zx},\sigma_{xy})$$ and the net magnetization $$\mathbf M$$ respond in the same way to every symmetry operation. Both flip under time reversal, both stay the same under inversion, and both rotate and reflect alike. So, with the spin–orbit coupling included, the magnetic symmetry gives the same verdict for the two,

$$
\mathbf h\ \text{allowed}\quad\Longleftrightarrow\quad\mathbf M\ \text{allowed}
$$

If the symmetry forbids $$\mathbf M$$, it forbids the spontaneous AHE as well. For example, in MnTe with the Néel vector $$\mathbf L$$ in the plane, both $$\sigma_{xy}$$ and $$M_z$$ follow the same $$\cos3\phi$$ rule, with $$\phi$$ being the angle of $$\mathbf L$$ from an easy line of the crystal.

**But the sizes have different origins.** Symmetry only tells what is allowed, and it says nothing about how large it is.

- $$\mathbf M$$ is small for a reason, not by accident. The exchange interaction keeps the two sublattices antiparallel and equal, so they would cancel exactly without the spin–orbit coupling. The spin–orbit coupling upsets the balance only slightly.
- $$\mathbf h$$ comes from the Berry curvature of the electronic bands. It also needs the spin–orbit coupling, but it acts on bands that are already strongly spin-split by the magnetic order. So the outcome can be sizable.

The reported net moments are about $$10^{-3}$$ $$\mu_B$$ per Mn in MnTe [[11]](#ref-11) and "vanishingly small" in the Mn$$_5$$Si$$_3$$ films [[10]](#ref-10). For MnTe, the weak moment was indeed found to coexist with the AHE [[12]](#ref-12).

**The small moment is not what causes the AHE.** Mn$$_3$$Sn itself makes a good example. The numbers for iron are rough textbook values,

| Material | Moment per magnetic atom | Anomalous Hall conductivity |
|---|---|---|
| Fe | about 2.2 $$\mu_B$$ | about 1000 S/cm |
| Mn$$_3$$Sn | about 0.002 $$\mu_B$$ [[5]](#ref-5) | about 20 S/cm at room temperature [[1]](#ref-1) |

If the AHE simply scaled with $$\mathbf M$$, Mn$$_3$$Sn should only give

$$
1000\times\frac{0.002}{2.2}\approx 1\ \text{S/cm}
$$

The measured value is about 20 times larger. So the AHE comes from the compensated magnetic order itself, and the weak moment only comes along because the same symmetry allows it. This also means that "allowed together" does not mean "proportional to each other". One can change with temperature or doping while the other barely does.

**In short,** a more precise statement is: *a spontaneous AHE with negligible net magnetization has been reported in MnTe and Mn$$_5$$Si$$_3$$. A weak moment is allowed by symmetry, but it is far too small to account for the AHE.*

## 8. What to remember

- The bit in Mn$$_3$$Sn is a 120° spin pattern and its fully reversed copy.
- To write it, a current pulse in a heavy metal is converted into a spin current by the spin Hall effect. The spin current exerts a torque on the Mn spins, and the direction of the pulse selects the state.
- The spins cancel, so the magnetization cannot label the state. Multiplying by the position once still gives zero because the two triangles cancel. Multiplying twice gives a finite result, and this is the cluster octupole.
- The octupole can be drawn as an arrow $$\mathbf g$$: mirror each spin in the line from the center to its atom, and add.
- Reversing all spins reverses $$\mathbf g$$ and the Hall voltage, which is how the written bit is read.
- In practice, heating by the pulse and a small bias field often take part in the switching.

So the sentence at the beginning can now be written in a longer but clearer way:

> Mn$$_3$$Sn is the noncollinear analog: its cluster-octupole order is $$T$$-odd and gives a sign-switchable anomalous Hall effect. The octupole has been reversed by current pulses through the spin–orbit torque, often assisted by Joule heating and a small bias field.

## References

<a id="ref-1"></a>[1] S. Nakatsuji, N. Kiyohara, and T. Higo, [Large anomalous Hall effect in a non-collinear antiferromagnet at room temperature](https://doi.org/10.1038/nature15723), Nature **527**, 212 (2015).

<a id="ref-2"></a>[2] H. Tsai, T. Higo, K. Kondou, T. Nomoto, A. Sakai, A. Kobayashi, T. Nakano, K. Yakushiji, R. Arita, S. Miwa, Y. Otani, and S. Nakatsuji, [Electrical manipulation of a topological antiferromagnetic state](https://doi.org/10.1038/s41586-020-2211-2), Nature **580**, 608 (2020).

<a id="ref-3"></a>[3] T. Higo, K. Kondou, T. Nomoto, M. Shiga, S. Sakamoto, X. Chen, D. Nishio-Hamane, R. Arita, Y. Otani, S. Miwa, and S. Nakatsuji, [Perpendicular full switching of chiral antiferromagnetic order by current](https://doi.org/10.1038/s41586-022-04864-1), Nature **607**, 474 (2022).

<a id="ref-4"></a>[4] J. Sinova, S. O. Valenzuela, J. Wunderlich, C. H. Back, and T. Jungwirth, [Spin Hall effects](https://doi.org/10.1103/RevModPhys.87.1213), Rev. Mod. Phys. **87**, 1213 (2015).

<a id="ref-5"></a>[5] G. K. Krishnaswamy, G. Sala, B. Jacot, C.-H. Lambert, R. Schlitz, M. D. Rossell, P. Noël, and P. Gambardella, [Time-dependent multistate switching of topological antiferromagnetic order in Mn$$_3$$Sn](https://doi.org/10.1103/PhysRevApplied.18.024064), Phys. Rev. Appl. **18**, 024064 (2022).

<a id="ref-6"></a>[6] M.-T. Suzuki, T. Koretsune, M. Ochi, and R. Arita, [Cluster multipole theory for anomalous Hall effect in antiferromagnets](https://doi.org/10.1103/PhysRevB.95.094406), Phys. Rev. B **95**, 094406 (2017).

<a id="ref-7"></a>[7] B. Pal, B. K. Hazra, B. Göbel, *et al.*, [Setting of the magnetic structure of chiral kagome antiferromagnets by a seeded spin-orbit torque](https://doi.org/10.1126/sciadv.abo5930), Sci. Adv. **8**, eabo5930 (2022).

<a id="ref-8"></a>[8] Y. Deng, X. Liu, Y. Chen, *et al.*, [All-electrical switching of a topological non-collinear antiferromagnet at room temperature](https://doi.org/10.1093/nsr/nwac154), Natl. Sci. Rev. **10**, nwac154 (2023).

<a id="ref-9"></a>[9] R. D. Gonzalez Betancourt, J. Zubáč, R. Gonzalez-Hernandez, *et al.*, [Spontaneous anomalous Hall effect arising from an unconventional compensated magnetic phase in a semiconductor](https://doi.org/10.1103/PhysRevLett.130.036702), Phys. Rev. Lett. **130**, 036702 (2023).

<a id="ref-10"></a>[10] H. Reichlova, R. Lopes Seeger, R. González-Hernández, *et al.*, [Observation of a spontaneous anomalous Hall response in the Mn$$_5$$Si$$_3$$ d-wave altermagnet candidate](https://doi.org/10.1038/s41467-024-48493-w), Nat. Commun. **15**, 4961 (2024).

<a id="ref-11"></a>[11] O. J. Amin, A. Dal Din, E. Golias, *et al.*, [Nanoscale imaging and control of altermagnetism in MnTe](https://doi.org/10.1038/s41586-024-08234-x), Nature **636**, 348 (2024).

<a id="ref-12"></a>[12] K. P. Kluczyk, K. Gas, M. J. Grzybowski, *et al.*, [Coexistence of anomalous Hall effect and weak magnetization in a nominally collinear antiferromagnet MnTe](https://doi.org/10.1103/PhysRevB.110.155201), Phys. Rev. B **110**, 155201 (2024).