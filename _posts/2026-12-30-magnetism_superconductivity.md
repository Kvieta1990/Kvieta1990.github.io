---
layout: post
title: Magnetic Symmetry, Superconductivity and Energy Gaps
subtitle: From magnetic space groups to the Meissner effect, the pseudogap and the superconducting diode
tags: [physics]
author: Yuanpeng Zhang
comments: true
use_math: true
---

This post collects a series of notes that started from three simple questions -- what are the different types of magnetic space groups, antiferromagnetic orderings, and superconductors? One question led to another, and the discussion went through how superconductivity is verified in experiment (and how it can be faked), why things levitate, where diamagnetism comes from, and finally what an energy gap really does to electrons.

A single idea connects the first few topics: time reversal, $$\mathcal{T}$$. A magnetic moment behaves like a tiny current loop, so running time backwards reverses the current and flips the moment, i.e., $$\mathcal{T}\mathbf{m} = -\mathbf{m}$$. Magnetic space groups classify crystals by how they combine $$\mathcal{T}$$ with ordinary symmetry. Antiferromagnets are among the spin patterns those groups describe. Superconductors are classified partly by whether their electron pairs keep or break $$\mathcal{T}$$.

## Magnetic space groups

Start from an ordinary space group $$G$$ and ask how the "flip all spins" operation $$\mathcal{T}$$ can enter. There are only four answers, giving 1651 groups in total [1].

| Type | Construction | Count | Plain meaning | Example |
|---|---|---|---|---|
| I (colorless) | $$M = G$$ | 230 | The flip never appears, not even combined with something else | Hematite ($$\alpha$$-Fe<sub>2</sub>O<sub>3</sub>) at low temperature |
| II (grey) | $$M = G + \mathcal{T}G$$ | 230 | The flip alone is a symmetry, so no moment can be ordered | Any nonmagnetic or paramagnetic crystal |
| III (black-white) | $$M = H + \mathcal{T}(G \setminus H)$$ | 674 | The flip works only when paired with a rotation, a mirror or similar | MnF<sub>2</sub>, Cr<sub>2</sub>O<sub>3</sub> |
| IV (black-white lattice) | $$M = G + \mathcal{T}\{E \vert \mathbf{t}_0\}G$$ | 517 | The flip works when paired with a pure shift $$\mathbf{t}_0$$ | NiO |

In type III, $$H$$ is the half of $$G$$ that works without a flip, and it keeps all the lattice translations. The figure below shows the idea for each type. In type III, neighboring atoms sit in differently oriented surroundings, so a shift alone cannot match them. In type IV, they are identical, so it can.

<p align='center'><a href="/assets/img/posts/sc_01_msg_types.png"><img src="/assets/img/posts/sc_01_msg_types.png" width="800"/></a></p>

The type matters for physical properties. For types II and IV, the magnetic point group contains $$\mathcal{T}$$ itself, which forbids a net moment and a spontaneous anomalous Hall effect. Types I and III can allow both, depending on the remaining symmetry.

**Hematite’s type I magnetic space group**

It may sound strange that a group without any spin flip can describe an antiferromagnet. Hematite is a clean example. Below the Morin transition at around 250--265 K, the Fe moments point along the $$c$$ axis [2], and the magnetic space group is $$R\bar{3}c$$ (No. 167.103 in the Belov--Neronova--Smirnova notation), the same as the crystal space group.

<p align='center'><a href="/assets/img/posts/sc_02_hematite.png"><img src="/assets/img/posts/sc_02_hematite.png" width="800"/></a></p>

The key is that a moment is an axial vector (again, like a current loop), so it transforms differently from an ordinary arrow. For a moment $$m_z$$ along $$c$$,

| Operation in $$R\bar{3}c$$ | Atom goes from $$z$$ to | Effect on $$m_z$$ | Spin found there | Match? |
|---|---|---|---|---|
| Threefold axis along $$c$$ | $$z$$ | Unchanged | Same | Yes |
| Inversion $$\bar{1}$$ | $$-z$$ (0.355 → 0.645) | Unchanged | Same | Yes |
| $$c$$-glide | $$z + \tfrac12$$ (0.355 → 0.855) | Reversed | Opposite | Yes |
| Twofold axis perpendicular to $$c$$ | $$\tfrac12 - z$$ (0.355 → 0.145) | Reversed | Opposite | Yes |

So, the glide and the twofold axis flip the moment by themselves, creating the up/down pattern without needing $$\mathcal{T}$$.

Cr<sub>2</sub>O<sub>3</sub> has the same crystal structure but a different order, down-up-down-up along $$c$$. Atoms related by inversion now carry opposite spins. Inversion leaves $$m_z$$ unchanged, so it fails alone and must be paired with $$\mathcal{T}$$. The same happens with the glide, giving the type III group $$R\bar{3}^{\prime}c^{\prime}$$. That broken inversion is what allows the linear magnetoelectric effect in Cr<sub>2</sub>O<sub>3</sub>, which $$R\bar{3}c$$ forbids for hematite.

Two things to note. First, the group depends on the moment direction. Above the Morin transition, the moments of hematite turn into the basal plane, which breaks the threefold axis, lowers the symmetry to monoclinic, and allows the small canting behind its weak ferromagnetism. Second, type I does not guarantee a net moment. In the low-temperature phase, the twofold axes cancel any net moment along $$c$$ and the threefold axis cancels any in the plane. The same symmetry rules out a spontaneous anomalous Hall effect.

## Antiferromagnetic ordering

In an antiferromagnet, neighboring moments prefer to point opposite ways, so they cancel overall. With the convention

$$
\mathcal{H} = \sum_{\langle ij \rangle} J_{ij}\, \mathbf{S}_i \cdot \mathbf{S}_j,
$$

a positive $$J$$ favors antiparallel neighbors. The pattern is labeled by a propagation vector $$\mathbf{k}$$, which tells how the moment changes from cell to cell. For simple up/down patterns,

$$
\mathbf{m}(\mathbf{R}) = \mathbf{m}_0 \cos(2\pi\, \mathbf{k} \cdot \mathbf{R}).
$$

On a simple cubic lattice, the most common collinear patterns are,

| Type | Within a plane | Between planes | $$\mathbf{k}$$ | Example |
|---|---|---|---|---|
| A | Parallel | Antiparallel | $$(0, 0, \tfrac12)$$ | LaMnO<sub>3</sub> |
| C | Antiparallel | Parallel (chains) | $$(\tfrac12, \tfrac12, 0)$$ | LaVO<sub>3</sub> |
| G | Antiparallel | Antiparallel | $$(\tfrac12, \tfrac12, \tfrac12)$$ | LaFeO<sub>3</sub> |

<p align='center'><a href="/assets/img/posts/sc_03_afm_patterns.png"><img src="/assets/img/posts/sc_03_afm_patterns.png" width="800"/></a></p>

:::info
Why the names A, C and G? The letters are just catalog labels and do not stand for any words. In 1955, Wollan and Koehler at Oak Ridge used neutron diffraction to study the La<sub>1-x</sub>Ca<sub>x</sub>MnO<sub>3</sub> series and labeled the possible spin arrangements alphabetically, A through G [3]. B is the ferromagnetic one, usually just called FM (or F-type) today. E is a zigzag pattern, seen in HoMnO<sub>3</sub>, and CE is a mix of C and E blocks, seen in half-doped manganites such as La<sub>0.5</sub>Ca<sub>0.5</sub>MnO<sub>3</sub>. One way to remember the main three is to count how many of the six nearest neighbors are antiparallel -- A has 2, C has 4 and G has 6. The later the letter, the more antiferromagnetic the pattern.
:::

Beyond these, there are a few other families. In **noncollinear** order, e.g., on triangles, three spins cannot all be antiparallel (frustration), so they often settle at 120° to each other, as in Mn<sub>3</sub>Sn. In **spiral or incommensurate** order, the moments rotate, or change size, with a period that does not fit the lattice. The spin-density wave in chromium is a classic case. **Altermagnets** are collinear with zero net moment (without spin--orbit coupling), but the opposite sublattices are linked by a rotation or a mirror, not by a shift or inversion. The electron bands are therefore spin-split, as in MnTe and CrSb [4].

**Cell choice and the propagation vector**

The $$\mathbf{k}$$ values in the table above refer to the simple (pseudo)cubic cell. In the real LaMnO<sub>3</sub> and LaFeO<sub>3</sub>, the very same A- and G-type orders have $$\mathbf{k} = 0$$. The spins are the same in both descriptions. What changes is the size of the box they are measured against, since $$\mathbf{k}$$ only tells how the spin changes in stepping from one cell to the next.

<p align='center'><a href="/assets/img/posts/sc_04_k_cell_choice.png"><img src="/assets/img/posts/sc_04_k_cell_choice.png" width="800"/></a></p>

In the ideal cubic case (top row), all the atoms are equivalent and the cell holds one magnetic atom. Step one cell over and the spin flips, so two steps are needed to get back to the start, meaning $$k = \tfrac12$$. In the real perovskite (bottom row), the oxygen octahedra tilt in alternating directions, so neighboring atoms are no longer equivalent. The crystal itself needs a bigger cell, even before considering spins. That cell already holds both an up and a down spin, so stepping one cell over changes nothing, and $$k = 0$$.

The same thing happens in three dimensions. The real cell axes are combinations of the simple cubic ones,

$$
\mathbf{a} = \mathbf{a}_1 + \mathbf{a}_2, \qquad \mathbf{b} = -\mathbf{a}_1 + \mathbf{a}_2, \qquad \mathbf{c} = 2\mathbf{a}_3.
$$

For G-type order with $$\mathbf{k} = (\tfrac12, \tfrac12, \tfrac12)$$, the components along the new axes are

$$
k_a = \tfrac12 + \tfrac12 = 1, \qquad k_b = -\tfrac12 + \tfrac12 = 0, \qquad k_c = 2 \times \tfrac12 = 1.
$$

All are whole numbers, meaning a whole number of spin cycles per cell, which is the same as $$\mathbf{k} = (0,0,0)$$. In the same way, the A-type $$(0,0,\tfrac12)$$ becomes $$(0,0,1)$$, also equivalent to 0. So, $$\mathbf{k} = 0$$ does not mean "ferromagnetic". It means that every crystal cell has the same spin arrangement, and that arrangement can be up/down inside the cell.

This also links back to the magnetic space groups. For a simple up/down antiferromagnet with a nonzero $$\mathbf{k}$$ (e.g., $$\tfrac12$$), the magnetic cell is larger than the crystal cell and a lattice shift can undo the flip. This gives type IV, and new magnetic Bragg peaks appear in neutron diffraction. When $$\mathbf{k} = 0$$, no such shift exists. The group is type I or III, and the magnetic intensity falls on reciprocal-lattice points of the original cell. Mn<sub>3</sub>Sn is an example of the latter. It has $$\mathbf{k} = 0$$ and a type III group. Its moments almost completely cancel, yet the symmetry allows a large anomalous Hall effect [5].

:::info
Magnetic space groups rotate spin and lattice together, as spin--orbit coupling requires. Altermagnets are usually classified with spin space groups instead, which let the two rotate separately.
:::

## Types of superconductors

In a superconductor, electrons bind into Cooper pairs that move together without resistance and push magnetic field out (the Meissner effect). There are three common ways to sort them [6].

**By response to a magnetic field.** Compare how far a field leaks in (the penetration depth $$\lambda$$) with the length over which the superconducting state can change (the coherence length $$\xi$$),

$$
\kappa = \frac{\lambda}{\xi}, \qquad \text{type I: } \kappa < \frac{1}{\sqrt{2}}, \qquad \text{type II: } \kappa > \frac{1}{\sqrt{2}}.
$$

Type I (Pb, Al, Sn) expels the field completely, then loses superconductivity abruptly at the critical field $$H_c$$. Type II (Nb, Nb<sub>3</sub>Sn, cuprates) lets the field in gradually between $$H_{c1}$$ and $$H_{c2}$$, as thin tubes called vortices, each carrying one flux quantum, $$\Phi_0 = h/2e$$.

<p align='center'><a href="/assets/img/posts/sc_05_type_i_ii_phase.png"><img src="/assets/img/posts/sc_05_type_i_ii_phase.png" width="800"/></a></p>

**By pair symmetry.** The total wavefunction of the two electrons must be antisymmetric, so in the simplest case the spin and the orbital shape are linked,

| Pairing | Spin | Energy gap | Example |
|---|---|---|---|
| $$s$$-wave | Singlet | Nonzero everywhere | Al, Nb |
| $$d$$-wave | Singlet | $$\Delta_{\mathbf{k}} \propto \cos k_x a - \cos k_y a$$, zero along lines | Cuprates |
| $$p$$-wave or $$f$$-wave | Triplet | Often has zeros | UTe<sub>2</sub> (candidate) |

**By what glues the pairs.** In conventional superconductors, it is lattice vibrations (Nb, MgB<sub>2</sub> at 39 K, high-pressure hydrides). In unconventional ones, such as the cuprates, iron-based and heavy-fermion materials, it is widely thought to be linked to spin fluctuations, though this is not settled. Many of these sit right next to an antiferromagnetic phase. The undoped parent compound of a cuprate, for example, is an antiferromagnetic insulator. Adding charge carriers suppresses that order, and superconductivity then appears.

## Superconductivity and magnetic order

It is tempting to say that superconductivity is incompatible with magnetic order, and that only the unconventional ones are the exception. This is only partly right.

A conventional pair joins two electrons that are time-reversed partners, $$(\mathbf{k}\uparrow, -\mathbf{k}\downarrow)$$. Magnetism can break the pair in three ways. A uniform field or a ferromagnetic exchange favors one spin direction, while a singlet pair needs one of each. For a simple weak-coupling superconductor, the pair breaks above roughly $$\mu_0 H_P\,[\mathrm{T}] \approx 1.84\, T_c\,[\mathrm{K}]$$, and exchange fields in ferromagnets can be far larger than this. A field also bends the paths of the two electrons in opposite directions. Finally, scattered magnetic impurities flip one electron and not the other, and about 1% of them can be enough to kill superconductivity.

Antiferromagnetism is gentler because a Cooper pair is large. The pair size $$\xi$$ is often tens to hundreds of ångströms, so the up and down moments average out.

<p align='center'><a href="/assets/img/posts/sc_06_pair_averaging.png"><img src="/assets/img/posts/sc_06_pair_averaging.png" width="800"/></a></p>

Symmetry says the same thing. In a type IV antiferromagnet, time reversal plus a lattice shift is still a symmetry, so each electron still has an equal-energy partner to pair with. In practice, coexistence is found on both sides [7, 8],

| Superconductor | With antiferromagnetism | With ferromagnetism |
|---|---|---|
| Conventional | Yes: ErNi<sub>2</sub>B<sub>2</sub>C, some RRh<sub>4</sub>B<sub>4</sub> and RMo<sub>6</sub>S<sub>8</sub> compounds (R = rare earth) | Rarely. In ErRh<sub>4</sub>B<sub>4</sub>, ferromagnetism destroys superconductivity on cooling |
| Unconventional | Yes: UPd<sub>2</sub>Al<sub>3</sub>, CeRhIn<sub>5</sub> under pressure, some doped BaFe<sub>2</sub>As<sub>2</sub> | Yes: UGe<sub>2</sub>, URhGe, UCoGe |

In the conventional cases, the magnetism comes from localized rare-earth $$4f$$ electrons while other electrons form the pairs, so the two barely disturb each other. In the uranium ferromagnets, the pairs are thought to be spin-triplet ($$\uparrow\uparrow$$), which exchange does not pull apart.

What is special about unconventional superconductors is that magnetism is not just tolerated. Its *fluctuations* are widely thought to help form the pairs. Static order still often competes, because both want the same electrons, which is why superconductivity is typically strongest where the magnetic order has been weakened by doping or pressure. So, a better rule is that uniform magnetism is usually incompatible with spin-singlet pairs, while antiferromagnetism can coexist with either kind of superconductor.

## Experimental signatures

**Resistance.** Below $$T_c$$, the resistance drops sharply to zero within the noise, not just to a small value. It is measured with four contacts, two carrying the current and two reading the voltage, so the contact resistance drops out. Applying a magnetic field should shift the drop to lower temperature.

**Meissner effect.** The sample pushes the magnetic field out of its interior,

$$
\mathbf{B} = \mu_0(\mathbf{H} + \mathbf{M}) = 0 \;\Rightarrow\; \chi = \frac{M}{H} = -1 \ \text{(SI, by volume)}.
$$

This value is enormous. Pyrolytic graphite, one of the strongest ordinary diamagnets, reaches only about $$-4 \times 10^{-4}$$.

The susceptibility is measured in two ways. For zero-field cooled (ZFC), cool first, then apply the field. This shows *shielding*, meaning the field is kept out. For field cooled (FC), apply the field, then cool. This shows *expulsion*, which is the true Meissner effect. The FC signal is often weaker because some vortices get stuck (pinned) inside. The sketch below shows both signatures for a typical type II sample.

<p align='center'><a href="/assets/img/posts/sc_07_signatures.png"><img src="/assets/img/posts/sc_07_signatures.png" width="800"/></a></p>

**Why zero resistance isn’t enough**

Say, there is a "perfect conductor", a metal with zero resistance but no superconductivity. Faraday's law says the field inside it cannot change,

$$
\mathbf{E} = 0 \;\Rightarrow\; \frac{\partial \mathbf{B}}{\partial t} = -\nabla \times \mathbf{E} = 0.
$$

It would keep out a field applied after cooling, but it would trap a field that was already there. A superconductor actively throws it out. So, field expulsion on cooling is the more telling test.

<p align='center'><a href="/assets/img/posts/sc_08_perfect_conductor.png"><img src="/assets/img/posts/sc_08_perfect_conductor.png" width="800"/></a></p>

**Type I and type II phase diagrams**

For resistance, both types drop to zero. In a type II material, the resistance is also zero in the vortex region, as long as the vortices are held in place. If the current pushes them so that they move, a small resistance returns.

For susceptibility, $$\chi = -1$$ belongs to the Meissner region only. In the vortex region, some field gets inside, so the signal is weaker and shrinks to zero at $$H_{c2}$$. This is why the test is done in a tiny field (around 1 mT), which keeps the sample in the Meissner region. One catch is that $$H_{c1}$$ shrinks to zero at $$T_c$$. A type II sample cooled in a field therefore passes through the vortex region first and some vortices get stuck, which is what weakens the FC curve. In a clean type I sample, ZFC and FC are nearly the same.

To tell the two types apart, one can sweep the field at a fixed temperature below $$T_c$$. In this case it is common to plot $$-M$$, i.e., how strongly the sample pushes back, instead of $$\chi$$. The two are directly linked through $$\chi = M/H$$, with $$\chi$$ being the response per unit of applied field.

<p align='center'><a href="/assets/img/posts/sc_10_field_sweep.png"><img src="/assets/img/posts/sc_10_field_sweep.png" width="800"/></a></p>

Type I rises in a straight line and jumps to normal at $$H_c$$. Type II follows the same line up to $$H_{c1}$$ and then weakens gradually up to $$H_{c2}$$. The right panel shows the same type II data plotted as $$\chi$$. Take some made-up numbers with $$H_{c1} = 10$$ and $$H_{c2} = 50$$,

| Applied field $$H$$ | Response $$M$$ | $$\chi = M/H$$ | What is happening |
|---|---|---|---|
| 5 | $$-5$$ | $$-1$$ | Meissner: all the field is expelled |
| 10 | $$-10$$ | $$-1$$ | Meissner: still all of it, just more to push back |
| 20 | $$-4$$ | $$-0.2$$ | Vortex state: most of the field gets in |
| 50 | 0 | 0 | Normal: no expulsion |

In the Meissner region, $$M$$ keeps growing because there is more field to push out, but the fraction pushed out stays at 100%. That is why $$-M$$ is a sloped line while $$\chi$$ is a flat line at $$-1$$.

:::info
The temperature sweep and the field sweep answer different questions. In the former, the field is fixed at a tiny value, so $$\chi$$ and $$M$$ have the same shape, and $$\chi$$ is handy because it can be compared directly with $$-1$$. It tells whether the sample is superconducting and what $$T_c$$ is. In the latter, the temperature is fixed and $$M$$ is the usual choice, since it is what the instrument measures and the type I and type II curves look clearly different.
:::

## False positives

**Resistance**

**A sharp drop that is not zero.** A structural or electronic transition can cut the resistance by orders of magnitude. LK-99 in 2023 is the well-known example. Its sharp drop was traced to an impurity, Cu<sub>2</sub>S, which goes through a first-order structural transition at around 400 K with a resistivity drop of its own [9].

**Bad contacts or uneven current flow.** In a cracked, mixed or strongly anisotropic sample, the current may bypass the voltage contacts. They then read zero, or even negative, while the sample is still resistive.

**Below the noise floor.** With 1 mA and 10 nV of noise, anything under $$10\ \text{nV}/1\ \text{mA} = 10\ \mu\Omega$$ looks like zero. A thick piece of ordinary copper would pass. The upper limit on the resistivity should always be quoted and compared with a good metal.

**A thin superconducting thread.** One continuous filament of an impurity can short the whole sample. The zero is real, but it does not belong to the main phase.

<p align='center'><a href="/assets/img/posts/sc_09_lookalikes.png"><img src="/assets/img/posts/sc_09_lookalikes.png" width="800"/></a></p>

**Magnetization**

**A negative but tiny signal.** Ordinary diamagnetism is negative too. The signal needs to be converted to volume susceptibility and compared with $$-1$$.

**Trapped field in the magnet.** The "magnet" here is the coil of the measuring instrument, not the sample. After running at high field, the coil keeps a little leftover field even when the display says 0. Say, the true field is $$-0.2$$ mT when the sample is cooled in what is believed to be zero field. A bit of ferromagnetic impurity orders on cooling, and its moment locks downward along that hidden field. Then a field of $$+1$$ mT is applied upward for the measurement. If that is too weak to flip the impurity, its moment stays down, and

$$
\chi = \frac{M}{H} = \frac{\text{negative}}{\text{positive}} = \text{negative}.
$$

It looks like a superconductor, but it is a ferromagnet pointing the wrong way.

<p align='center'><a href="/assets/img/posts/sc_14_trapped_field.png"><img src="/assets/img/posts/sc_14_trapped_field.png" width="800"/></a></p>

A superconductor would give the same picture as the right panel, but for a different reason. Its moment is a response to the applied field, while the moment of the impurity is left over from cooling. The simple check is to measure again with the field reversed. The superconductor always opposes the field, so its moment reverses too and $$\chi$$ stays negative. The locked impurity stays put, now pointing along the field, and $$\chi$$ becomes positive, which exposes the fake.

**Small impurities.** The sample may contain a little of a different, already known superconductor. For example, crystals are often grown in molten tin, and some tin stays stuck to them. Tin superconducts below 3.7 K, so a drop at 3.7 K may only be the leftover tin. A transition sitting right on a known one is suspicious -- Sn (3.7 K), Pb (7.2 K), Nb (9.3 K) or NbN (about 16 K). The size helps too. If tin fills 1% of the volume, the signal is roughly $$\chi \approx -0.01$$, not $$-1$$ (more if the tin coats the crystal and shields what is inside). Oxygen is a different case. It is not a superconductor, but if air leaks into the sample chamber, the oxygen freezes at about 54 K. It is magnetic, so it makes a bump or a step near 50 K that can be mistaken for a transition in the sample.

**Background subtraction.** A diamond anvil cell squeezes a sample between two diamonds to reach enormous pressure. The sample is a speck thinner than a hair, while the cell around it weighs grams. The instrument measures both together,

$$
M_{\text{measured}} = M_{\text{cell}} + M_{\text{sample}}.
$$

It is like finding the weight of a captain by weighing the ship with and without the captain. With made-up units,

| | Above $$T_c$$ | Below $$T_c$$ | Change |
|---|---|---|---|
| Real superconductor: total signal | 1000 | 999 | $$-1$$ from the sample |
| No superconductor, but the cell drifts by 0.1% | 1000 | 999 | $$-1$$, fake |

The two look identical, and the answer depends entirely on what is assumed for the cell. The 2020 room-temperature claim in a carbon--sulfur--hydrogen compound was retracted in 2022 over this issue, since the background had been subtracted with a non-standard procedure that the paper did not explain [10]. The good practice is to measure the empty cell separately and to publish the raw data as well as the subtracted data.

**Sample shape.** A superconductor pushes field lines out, and they have to go around it. They bunch up at its sides, so the field there is stronger than the applied one. The sample responds to that stronger field, but the result is divided by the weaker applied one, so the answer comes out too big. The demagnetization factor $$N$$ (from 0 to 1) says how much the shape gets in the way of the field. For a perfect superconductor,

$$
H_{\text{actual}} = \frac{H_{\text{applied}}}{1 - N}, \qquad \chi_{\text{meas}} = \frac{-1}{1 - N}.
$$

<p align='center'><a href="/assets/img/posts/sc_15_sample_shape.png"><img src="/assets/img/posts/sc_15_sample_shape.png" width="800"/></a></p>

All three samples in the figure are equally perfect superconductors. The correction simply undoes the effect,

$$
\chi = \frac{\chi_{\text{meas}}}{1 - N\chi_{\text{meas}}}.
$$

For the sphere, a measured $$-1.5$$ is really $$-1$$, and for the plate, $$-10/(1 + 0.9 \times 10) = -1$$. Without the correction, one can report a "shielding fraction" of 150%. Or, if only 10% of the sample is superconducting, in the form of thin plates lying across the field, each plate reads about $$-10$$ and the average over the whole sample looks like full shielding. An easy way to reduce the problem is to lay flat samples parallel to the field so that $$N$$ is close to 0.

**Reading the volume fraction.** ZFC can overestimate it, because a thin superconducting shell shields everything inside. FC can underestimate it, because of pinned vortices. So, a small FC signal alone does not rule out bulk superconductivity.

**Checklist**

| Check | What to look for | What it rules out |
|---|---|---|
| Four-probe resistance | Zero within a stated limit, in several contact layouts | Bad contacts, structural transitions |
| Applied field and current | $$T_c$$ falls as either one increases | Most non-superconducting transitions |
| ZFC and FC susceptibility | Both diamagnetic below the same $$T_c$$, with a large shielding fraction | Filaments, tiny impurities |
| Heat capacity | A jump at $$T_c$$, about $$\Delta C / \gamma T_c = 1.43$$ in the weak-coupling Bardeen--Cooper--Schrieffer (BCS) theory | Filaments and surface layers |
| Diffraction vs. temperature | Known phases, no structural change that explains the drop | Mistakes of the LK-99 kind |
| Reproducibility | Several samples, other labs, raw data shared | Processing errors, one-off artifacts |

Heat capacity is especially valuable because it counts the whole sample. A 1% impurity gives only about 1% of the jump. It is hard to measure in high-pressure cells, which is one reason those claims are so often debated. In short, zero resistance shows that *some* continuous path superconducts. A large Meissner signal together with a heat-capacity jump shows that *the material itself* does.

## Levitation

A superconductor can levitate in two different ways. In **Meissner repulsion**, it refuses to let the field of the magnet in, so the field lines are squeezed between them and push the two apart. Over a flat surface this is slippery, and the magnet tends to slide off sideways. In **flux pinning** (type II only), some field passes through as vortices, which get stuck on defects, and the superconductor is locked in place.

<p align='center'><a href="/assets/img/posts/sc_11_levitation.png"><img src="/assets/img/posts/sc_11_levitation.png" width="800"/></a></p>

**Hanging below a magnet**

With flux pinning, a superconductor can even hang *below* a magnet, with an air gap and nothing touching. Inside a vortex, superconductivity is destroyed, which costs energy. A defect is a spot where the material is already non-superconducting, so a vortex sitting there destroys nothing extra. It is like a ball resting in a dip. The field of the magnet gets weaker with distance, so if the superconductor moves closer or farther, the amount of field through it has to change and vortices must climb out of their dips. That costs energy, and the superconductor resists the move in either direction.

<p align='center'><a href="/assets/img/posts/sc_12_pinning_forces.png"><img src="/assets/img/posts/sc_12_pinning_forces.png" width="800"/></a></p>

It behaves as if held by an invisible spring. Push it closer and it pushes back, pull it away and it pulls back. That pull is what holds it up against gravity. Meissner repulsion alone could never do this, because it can only push. In practice, the superconductor is held near the magnet while being cooled. The vortices freeze in for that position, which becomes its resting height.

**Partial levitation and graphite**

The LK-99 videos showed something else, a flake with one edge up and one edge still touching the magnet. This was reproduced and explained by soft ferromagnetism together with the flat shape of the fragments [11]. A flat ferromagnetic flake prefers to be magnetized along its length, while the field above the magnet points up. So, the flake tries to stand up like a compass needle, and gravity pulls the raised end back down. It is a balance of torques (turning effects) rather than of upward and downward forces,

$$
\underbrace{mB\sin\phi}_{\text{magnetic: turns it upright}} = \underbrace{Mg\,\frac{L}{2}\cos\theta}_{\text{gravity: turns it flat}},
$$

where $$m$$ is the magnetic moment of the flake, $$\phi$$ the angle between $$m$$ and the field $$B$$, $$M$$ the mass, $$L$$ the length, and $$\theta$$ the tilt above the surface. Overall, the magnet is actually attracting the flake. The touching edge is pressed against the magnet and acts as a hinge. That is why it matters that one edge always touched -- the flake was tilted, not floated.

<p align='center'><a href="/assets/img/posts/sc_13_flake_graphite.png"><img src="/assets/img/posts/sc_13_flake_graphite.png" width="800"/></a></p>

Even full floating is not a proof, since a thin piece of graphite floats over strong magnets at room temperature. Graphite is diamagnetic, so it is pushed toward weaker field, which means up and away from the magnet. It floats where the push equals its weight [12],

$$
\frac{\vert\chi\vert}{\mu_0}\, B\,\frac{dB}{dz} = \rho g.
$$

For graphite ($$\vert\chi\vert \approx 4.5 \times 10^{-4}$$, $$\rho \approx 2200\ \text{kg/m}^3$$), this needs $$B\,dB/dz \approx 60\ \text{T}^2/\text{m}$$. Small neodymium magnets reach that very close to their surface, so the piece must be thin to sit entirely in that zone, and it floats only about a millimeter up.

## Origins of diamagnetism

**Weak magnetic repulsion**

Is a diamagnet pushed away by the same mechanism as a superconductor? Yes, only far weaker. In both cases, the field of the magnet sets up currents in the material, and those currents make their own field pointing the opposite way. The difference is how much of the field they cancel,

$$
B_{\text{inside}} = \mu_0 (1 + \chi) H.
$$

For a superconductor ($$\chi = -1$$), all the field is pushed out. For graphite, about 99.95% of the field still goes through. So, the lines are pushed out and crowd together outside in both cases, only very slightly for graphite. The figure below exaggerates the graphite effect hugely.

<p align='center'><a href="/assets/img/posts/sc_16_diamagnet_expulsion.png"><img src="/assets/img/posts/sc_16_diamagnet_expulsion.png" width="800"/></a></p>

For a small, weakly diamagnetic piece of volume $$V$$, the force is

$$
F = \frac{\chi V}{\mu_0}\, B\, \frac{dB}{dz}.
$$

Because $$\chi$$ is negative, the force points away from the magnet. Because it is tiny, graphite needs a strong, rapidly changing field and a thin, light piece to float.

As for where the currents are, a superconductor has one large current running around the surface. In an ordinary diamagnet, one can picture many tiny loops throughout the material. Neighboring loops cancel where they meet, because their currents run in opposite directions there. Only the outer edges are left over, which adds up to a weak surface current, just like that of the superconductor.

<p align='center'><a href="/assets/img/posts/sc_17_current_loops.png"><img src="/assets/img/posts/sc_17_current_loops.png" width="800"/></a></p>

:::info
The arrows show the conventional current, i.e., the direction in which positive charge would flow. Electrons are negative, so they move the opposite way, counterclockwise in the figure. The figure is viewed *facing* the field, with the applied field coming out of the screen toward the viewer. Looking along the field instead, the same current would appear counterclockwise, just as the hands of a glass clock seem to turn backwards when watched from behind.
:::

The direction can be checked with the right-hand rule. Curl the right-hand fingers along the clockwise current and the thumb points into the screen, opposite to the applied field.

<p align='center'><a href="/assets/img/posts/sc_18_opposing_field.png"><img src="/assets/img/posts/sc_18_opposing_field.png" width="800"/></a></p>

In a diamagnet, this cancels only a tiny part of the applied field. In a superconductor, the current grows until the cancellation is complete inside, apart from a thin surface layer (the penetration depth $$\lambda$$, often around 100 nm). Just outside, the field gets stronger. Magnetic field lines always form closed loops, so the field of the current that goes into the screen inside the sample has to come back out around it, where it adds to the applied field. That is the crowding of field lines that pushes against the magnet. If the current ran the other way, its field would add to the applied one inside. This is what happens in a paramagnet or a ferromagnet, which are pulled toward a magnet instead.

**Quantum origins**

Diamagnetism is a quantum effect. Classically, one might imagine the field simply bending electrons into small loops. But a magnetic force always acts sideways to the motion, so it does no work and does not change the energy of the electrons. In thermal equilibrium, classical physics then predicts that the bulk loops are exactly cancelled by electrons bouncing along the edges. This is the Bohr--van Leeuwen theorem -- classically, there is no equilibrium magnetism of any kind [13].

In quantum mechanics, an electron in an atom is a spread-out wave with a fixed lowest-energy shape. A weak field barely changes that shape, but it does set up a small circulating current. How can there be a current if the shape does not change? The answer is that the cloud starts to rotate. A perfectly round, smooth wheel looks the same whether it is still or spinning, and the electron cloud is similar.

<p align='center'><a href="/assets/img/posts/sc_19_rotating_cloud.png"><img src="/assets/img/posts/sc_19_rotating_cloud.png" width="800"/></a></p>

While the magnetic field is being switched on, it is changing, and a changing magnetic field creates a circular electric field (Faraday's law). That gives the electron a sideways kick around the circle. At distance $$r$$ from the center, it gains the speed

$$
v = \frac{eB}{2m}\, r,
$$

so the whole cloud turns together like a solid wheel. By Lenz's law, the resulting current opposes the field that caused it. Once the field is steady the kick stops, but the atom is already in its lowest-energy state for that field and there is no friction to slow the rotation. In ordinary copper, by contrast, induced currents quickly fade because of resistance. When the field is switched off, the reverse kick stops the rotation.

The rotation is extremely slow by atomic standards. For hydrogen in a 1 T field, the extra speed is about 5 m/s, compared with about 2,000,000 m/s for the typical electron speed in the atom. This is far too gentle to distort the cloud noticeably, and it is also why ordinary diamagnetism is so weak.

:::info
In quantum language, the velocity of the electron in a magnetic field is not just its momentum $$\mathbf{p}$$ divided by the mass. The field adds an extra piece through the vector potential $$\mathbf{A}$$ (with $$\mathbf{B} = \nabla \times \mathbf{A}$$), giving $$\mathbf{v} = (\mathbf{p} + e\mathbf{A})/m$$. The shape of the wave stays the same, so the average $$\mathbf{p}$$ stays at zero. But $$\mathbf{A}$$ is no longer zero, so $$\mathbf{v} = e\mathbf{A}/m$$ is not either. For a uniform field, $$A = Br/2$$ around the circle, which gives exactly the speed above.
:::

The current raises the energy of the atom by

$$
\Delta E = \frac{e^2 B^2}{8m}\,\langle x^2 + y^2 \rangle.
$$

The energy grows with $$B^2$$, so the atom "prefers" weaker field, and that is diamagnetism. Two consequences follow. Every material has some diamagnetism, often hidden by stronger paramagnetism or ferromagnetism. And, bigger electron orbits give a bigger effect through $$\langle x^2 + y^2 \rangle$$. In graphite, electrons moving through the carbon layers respond far more strongly than those bound to single atoms, although the full explanation needs its band structure.

The current has the same form in an atom and in a superconductor,

$$
\mathbf{j} = -\frac{n e^2}{m}\,\mathbf{A}.
$$

In an atom, this holds only across the tiny width of the atom. In a superconductor, the paired electrons share one quantum wave across the whole sample, so the same response acts over centimeters and can cancel the field completely. In that sense, a superconductor behaves like one giant diamagnetic atom.

## Gap and pseudogap

**The superconducting gap**

A superconducting gap means that low-energy electron levels are cleared out, i.e., there are no allowed levels left there for electrons to sit in. The levels are not destroyed. They are pushed up and down in energy, leaving an empty window in the middle. Think of a bookcase with closely spaced shelves. In a normal metal, there are shelves at every height, so a book (an electron) can always move up a tiny step. In a superconductor, the shelves near one special height, the Fermi level, have been moved away and piled up just above and below it. Pairing causes this. An electron that had energy $$\xi$$ measured from the Fermi level (not to be confused with the coherence length earlier) now has

$$
E = \pm\sqrt{\xi^2 + \Delta^2}.
$$

Even when $$\xi = 0$$, the energy is $$\pm\Delta$$, so nothing is left between $$-\Delta$$ and $$+\Delta$$.

<p align='center'><a href="/assets/img/posts/sc_22_available_states.png"><img src="/assets/img/posts/sc_22_available_states.png" width="800"/></a></p>

In a normal metal, an electron can pick up a tiny amount of energy from a bump or a vibration because there is always a free level just above it. With a full gap, the smallest allowed step is $$2\Delta$$ (breaking one pair). At low temperature, small disturbances cannot supply that, so the paired state is left undisturbed.

The size of the gap can depend on the direction in which the electron is moving. For $$s$$-wave, the gap is open in every direction. For $$d$$-wave,

$$
\Delta_{\mathbf{k}} \propto \cos k_x a - \cos k_y a,
$$

which is largest along $$x$$ and $$y$$ and exactly zero along the diagonals, where $$k_x = \pm k_y$$ and the two cosines cancel. On the Fermi surface, this happens at four points called nodes. Electrons moving in those directions feel no gap, so low-energy levels survive there.

<p align='center'><a href="/assets/img/posts/sc_23_gap_directions.png"><img src="/assets/img/posts/sc_23_gap_directions.png" width="800"/></a></p>

Why does a $$d$$-wave superconductor still have zero resistance, even with nodes? The paired electrons carry the current as one shared wave, and that wave shorts out the few unpaired electrons near the nodes.

**The pseudogap above $$T_c$$**

The pseudogap is a state found *above* $$T_c$$, mainly in the cuprates. It shows one sign of superconductivity, part of an energy gap, but the resistance is not zero and there is no full Meissner effect. Its cause is still not settled [14, 15]. To see where it fits, note that superconductivity needs two things,

$$
\Delta = \underbrace{\vert\Delta\vert}_{\text{1. electrons pair up}} \; \underbrace{e^{i\theta}}_{\text{2. all pairs share one phase}}.
$$

Pairing opens an energy gap, because breaking a pair costs energy. The shared phase makes all the pairs move as one wave, and that gives zero resistance and the Meissner effect. In conventional superconductors, both happen together at $$T_c$$. One idea is that in the cuprates, pairs form first and lock together only at a lower temperature.

<p align='center'><a href="/assets/img/posts/sc_20_pairs_and_phase.png"><img src="/assets/img/posts/sc_20_pairs_and_phase.png" width="800"/></a></p>

It is called "pseudo" because the low-energy states are only partly cleared out. Some directions of electron motion are gapped, while others still behave like a metal. What is left are disconnected pieces of the Fermi surface called Fermi arcs. Compared with the $$d$$-wave picture above, it is as if each of the four nodes had been smeared out into a short arc. An $$s$$-wave superconductor has no gapless place, a $$d$$-wave one has four points, and the pseudogap state has four arcs. It appears below a temperature called $$T^{\ast}$$, which can be far above $$T_c$$.

<p align='center'><a href="/assets/img/posts/sc_21_cuprate_diagram.png"><img src="/assets/img/posts/sc_21_cuprate_diagram.png" width="800"/></a></p>

The main ideas about its origin are,

| Idea | What it says | Points for | Points against |
|---|---|---|---|
| Preformed pairs | Electrons pair at higher temperature, then lock phases at $$T_c$$ | The gap has a similar $$d$$-wave-like pattern, and weak diamagnetism is seen above $$T_c$$ | Signs of pairing usually fade well below $$T^{\ast}$$ |
| Competing order | A different order opens the gap and competes for the same electrons | Charge-density waves and other broken symmetries are seen in this region | No single order clearly explains it in every cuprate |
| Leftover antiferromagnetism | Strong electron repulsion and short-range spin correlations remove states | It lies next to the antiferromagnetic insulator | Hard to calculate and prove directly |

These may not exclude each other. A common view is that pairing fluctuations matter in a narrower band just above $$T_c$$, while something else sets in at $$T^{\ast}$$.

The pseudogap is also a good example of why one signature is not enough to claim superconductivity,

| Signature | Pseudogap | Superconductor |
|---|---|---|
| Energy gap | Partial | Yes |
| Zero resistance | No | Yes |
| Diamagnetism | Weak at most, nearer $$T_c$$ | Full Meissner effect at low field |
| Sharp heat-capacity jump | No | Yes, though smeared in underdoped samples |

A gap by itself does not prove superconductivity, as charge-density waves and ordinary insulators have gaps too. In short, the pseudogap is either superconductivity that is half-formed, a rival state that takes electrons away from it, or some mix of both.

## Why gapped superconductors conduct

An insulator has a gap and does not conduct. A superconductor has a gap and conducts perfectly. The two gaps are of different kinds.

To have a current, more electrons need to move one way than the other, so the whole group of electrons has to shift sideways in momentum. In an insulator, the gap comes from the crystal lattice, so it is fixed in place. Below it, every level is full. For each electron moving right, another moves left, and there are no free levels nearby to change that. In a superconductor, the gap comes from the electrons themselves pairing up. When the pairs start to drift, the gap moves along with them, and nobody has to jump across it.

<p align='center'><a href="/assets/img/posts/sc_24_fixed_vs_moving_gap.png"><img src="/assets/img/posts/sc_24_fixed_vs_moving_gap.png" width="800"/></a></p>

Say, there is a ballroom full of couples. In the insulator, every spot on the floor is taken and nailed down. Nobody can move unless they jump to the balcony, and that jump is the gap. In the superconductor, all the couples glide across the floor together. The gap is the energy needed to split up a couple, and gliding does not require splitting anyone. In equation form, each electron gets the same small extra momentum $$\hbar\mathbf{q}$$,

$$
(\mathbf{k}, -\mathbf{k}) \;\rightarrow\; (\mathbf{k}+\mathbf{q},\, -\mathbf{k}+\mathbf{q}),
$$

so every pair carries momentum $$2\hbar\mathbf{q}$$ in the same direction and no pair has been broken.

**Current direction**

In the right panel of the figure above, more dots are on the right side, so the electrons move right. Counting the seven dots in steps from the dashed line, the sum is $$-3-2-1+0+1+2+3 = 0$$ at rest and $$-2-1+0+1+2+3+4 = +7$$ when flowing. The conventional current points left, but only because electrons are negatively charged, $$\mathbf{j} = -en\mathbf{v}$$. It has nothing to do with the left side being lower in energy. The curve is not a hill in real space that electrons roll down. It shows how much energy an electron has at each momentum, and the direction of motion comes from the slope of the curve, not its height,

$$
v = \frac{1}{\hbar}\frac{dE}{dk}.
$$

**Persistent supercurrents**

The lower energy on the left does matter for another question, whether the flow lasts. The electrons on the higher right side would "like" to drop into the empty, lower levels on the left.

<p align='center'><a href="/assets/img/posts/sc_25_relax_or_persist.png"><img src="/assets/img/posts/sc_25_relax_or_persist.png" width="800"/></a></p>

In a normal metal, a bump from a defect or a vibration knocks electrons across. The dots even out, the net flow drops to zero and the lost energy becomes heat. That is resistance, and a battery has to keep pushing to maintain the current. In a superconductor, the flowing state does have slightly more energy than the state at rest. But electrons cannot drop across one at a time, because that means breaking pairs, which costs more energy than the drop gives back. All the pairs would have to slow down together, which is extremely unlikely at small currents. So, the gap actually *helps*, and together with all the pairs sharing one wave, the current can persist for years.

There is a limit. If the pairs move too fast, the tilt between the two sides becomes big enough to pay for breaking pairs. That happens at roughly

$$
v_c \approx \frac{\Delta}{\hbar k_F},
$$

which is one reason why superconductors have a maximum current.

The pseudogap state conducts for a more ordinary reason. The gap covers only part of the Fermi surface, and electrons on the ungapped arcs move as in a normal metal, bumping into things as they go. So, it conducts, but with resistance.

## Why currents cancel in a full band

For a completely full band, the cancellation is exact, guaranteed by three facts working together [13].

First, every right-mover has a matching left-mover. Normally the energy curve is symmetric, $$E(k) = E(-k)$$, so the slope, and therefore the velocity, is opposite at $$k$$ and $$-k$$. Second, the two ends of the band, $$k = \pi/a$$ and $$k = -\pi/a$$, describe the same electron wave, so the axis is really a loop, like a clock face where 12 follows 11. Third, each level holds only one electron per spin (the Pauli principle), so electrons cannot pile up on one side.

When an electric field is switched on, it does push every electron along the axis. But as one leaves at one edge, it reappears at the other, and the band is still completely full. Everything moved, yet nothing changed.

<p align='center'><a href="/assets/img/posts/sc_26_full_vs_partial_band.png"><img src="/assets/img/posts/sc_26_full_vs_partial_band.png" width="800"/></a></p>

Jumping across the gap does not make a current by itself. It creates room to move. The upper band then has a few electrons and the lower band a few empty spots (holes). Neither is full any more, so an electric field can make both lopsided, and then a net current flows. At any temperature above zero, a few electrons do jump thanks to heat, with the number roughly proportional to $$e^{-E_g/2k_BT}$$. With $$2k_BT \approx 0.05$$ eV at room temperature, the factor is about $$10^{-9}$$ for silicon ($$E_g = 1.1$$ eV) and about $$10^{-46}$$ for diamond ($$5.5$$ eV). So, "no current" is exact only at zero temperature. A strong enough field can also force electrons across the gap, which is called breakdown.

:::info
The guarantee has its limits. Each band holds two electrons per unit cell (spin up and down), so an odd number per cell leaves a band partly full, and this picture predicts a metal. Mott insulators break that rule. The undoped cuprates have an odd number, yet they insulate, because strong repulsion between electrons stops them from hopping. Topological bands add another twist. The cancellation is for current *along* the electric field. In a Chern insulator, a full band can still carry a current *sideways*, because the Berry curvature adds a velocity that is not in the slope $$dE/dk$$. This is the quantized anomalous Hall effect.
:::

The superconductor also has a gap, but its levels were never a full band. They come from a partly full metal band, so there is always room to shift.

**Asymmetric bands**

The energy curve is "normally" symmetric because either one of two symmetries is enough to keep it even. Inversion gives $$E_\uparrow(k) = E_\uparrow(-k)$$, and time reversal gives $$E_\uparrow(k) = E_\downarrow(-k)$$.

| Broken | Is the total still balanced? | Example |
|---|---|---|
| Neither | Yes | Silicon, copper |
| Inversion only | Yes. With spin--orbit coupling, the curve of each spin can be lopsided, but up and down are mirror images | GaAs, BiTeI |
| Time reversal only | Yes | Iron |
| Both | Can be truly lopsided | CuMnAs, and Cr<sub>2</sub>O<sub>3</sub> by symmetry |

Even with both broken, another symmetry, such as a suitable rotation, can still force the balance along some directions. Cr<sub>2</sub>O<sub>3</sub> appeared earlier. Its group $$R\bar{3}^{\prime}c^{\prime}$$ breaks inversion alone and time reversal alone, and keeps only the two combined. That combination does not link $$k$$ to $$-k$$, so lopsided bands are allowed. And yet, Cr<sub>2</sub>O<sub>3</sub> is still a good insulator. The full-band cancellation never needed the symmetry in the first place.

To see this, recall that the speed of an electron is the steepness of the curve at its dot. Going down, the electron moves left (negative). Going up, it moves right (positive). Steeper means faster. The figure below shows a simplified band made of straight lines, with 6 electrons filling it completely, and the number next to each dot is its speed.

<p align='center'><a href="/assets/img/posts/sc_27_six_electrons.png"><img src="/assets/img/posts/sc_27_six_electrons.png" width="800"/></a></p>

In the lopsided band, the left part is narrow, so only 2 electrons fit, but it is steep, so each is fast ($$-6$$). The right part is wide, so 4 electrons fit, but it is gentle, so each is slow ($$+3$$). The total is $$2 \times (-6) + 4 \times (+3) = 0$$. It is like 2 people pulling a rope hard to the left and 4 people pulling gently to the right -- the rope does not move.

This is not luck. In each part, the number of electrons times the speed is simply the total height dropped or climbed, 12 in both cases. The two ends of the band are the same state, so the curve must finish at the height where it started, and the total drop equals the total climb whatever the shape. It is like walking a loop trail that ends where it began. In equation form,

$$
\sum v \;\propto\; \int_{-\pi/a}^{\pi/a} \frac{dE}{dk}\, dk = E\!\left(\tfrac{\pi}{a}\right) - E\!\left(-\tfrac{\pi}{a}\right) = 0.
$$

So, the symmetry gives an easy one-to-one pairing, but the loop is the real guarantee.

**Directional transport**

A lopsided curve matters once electrons can flow. **In a metal**, the resistance can differ slightly depending on whether the current runs left or right, which is called nonreciprocal transport [16]. The trail rule makes this easy to see for a partly filled band. Adding up the speeds of the electrons in the filled part, the middle heights cancel, and what is left is the height at the right end minus the height at the left end.

<p align='center'><a href="/assets/img/posts/sc_28_heights_and_speeds.png"><img src="/assets/img/posts/sc_28_heights_and_speeds.png" width="800"/></a></p>

In the figure, the orange numbers are heights, i.e., energy in made-up units. The blue numbers are the speeds, i.e., the change of height over each step. For "Pushed right", the heights go $$0 \to 1 \to 4 \to 7$$, so the three speeds are $$+1$$, $$+3$$ and $$+3$$, and

$$
(1 - 0) + (4 - 1) + (7 - 4) = 7 - 0 = +7.
$$

With no push, both ends sit at the same height and there is no current, even though the curve is lopsided. With the same strength of push, the flow is 7 to the right and 9 to the left. More flow for the same push means lower resistance in that direction. In a symmetric curve, the two numbers would be equal. The numbers here are exaggerated, and in real metals the difference is usually tiny. Also, since electrons are negative, the conventional current points opposite to the sign shown.

**In a superconductor**, the lopsidedness changes how much current it can carry before superconductivity breaks. This is the superconducting diode effect, reported in 2020 for a Nb/V/Ta superlattice without an inversion center [17].

<p align='center'><a href="/assets/img/posts/sc_29_diode.png"><img src="/assets/img/posts/sc_29_diode.png" width="800"/></a></p>

The two green dots are the same size of current sent in opposite directions. To the right, the dot is still within the limit, so the voltage is zero and there is no resistance. To the left, the same current is past the smaller limit. Superconductivity has broken, a voltage appears, and there is resistance. An ordinary diode works in a similar spirit, letting current through easily one way and blocking it the other way. Here, one way is perfect and the other way is an ordinary resistive metal.

As before, both inversion and time reversal need to be broken. In practice, inversion is often broken by the crystal or by stacking different layers, and time reversal by a magnetic field or a magnetic material. Vortices and uneven sample edges can also make the two limits differ, so seeing a diode effect does not by itself prove that the bands are lopsided.

To sum up what a gap does in the different cases,

| | What the gap does | Result |
|---|---|---|
| Insulator | Fixed to the lattice, blocks all shifting | No current at low temperature |
| Pseudogap | Blocks only some directions | Current with resistance |
| Superconductor | Moves with the pairs and protects them | Current without resistance |

N.B. All the curves in the figures are schematic and not measured data.

## References

[1] C. J. Bradley and A. P. Cracknell, *The Mathematical Theory of Symmetry in Solids*, Oxford University Press (1972).

[2] A. Rodríguez-Fernández et al., Chiral properties of hematite ($$\alpha$$-Fe<sub>2</sub>O<sub>3</sub>) inferred from resonant Bragg diffraction using circularly polarized x-rays, [arXiv:1306.4923](https://arxiv.org/abs/1306.4923).

[3] E. O. Wollan and W. C. Koehler, [Phys. Rev. 100, 545 (1955)](https://doi.org/10.1103/PhysRev.100.545).

[4] L. Šmejkal, J. Sinova and T. Jungwirth, [Phys. Rev. X 12, 031042 (2022)](https://doi.org/10.1103/PhysRevX.12.031042).

[5] S. Nakatsuji, N. Kiyohara and T. Higo, [Nature 527, 212 (2015)](https://doi.org/10.1038/nature15723).

[6] M. Tinkham, *Introduction to Superconductivity*, 2nd edition, Dover (2004).

[7] K.-H. Müller and V. N. Narozhnyi, [Rep. Prog. Phys. 64, 943 (2001)](https://doi.org/10.1088/0034-4885/64/8/202).

[8] D. Aoki, K. Ishida and J. Flouquet, J. Phys. Soc. Jpn. 88, 022001 (2019), [arXiv:1901.00684](https://arxiv.org/abs/1901.00684).

[9] S. Zhu, W. Wu, Z. Li and J. Luo, First-order transition in LK-99 containing Cu<sub>2</sub>S, [Matter (2023)](https://doi.org/10.1016/j.matt.2023.11.001).

[10] E. Snider et al., Retraction Note: Room-temperature superconductivity in a carbonaceous sulfur hydride, [Nature 610, 804 (2022)](https://doi.org/10.1038/s41586-022-05294-9).

[11] K. Guo, Y. Li and S. Jia, Ferromagnetic half levitation of LK-99-like synthetic samples, Sci. China Phys. Mech. Astron. 66, 107411 (2023), [arXiv:2308.03110](https://arxiv.org/abs/2308.03110).

[12] M. V. Berry and A. K. Geim, Of flying frogs and levitrons, Eur. J. Phys. 18, 307 (1997).

[13] N. W. Ashcroft and N. D. Mermin, *Solid State Physics*, Saunders College Publishing (1976).

[14] B. Keimer, S. A. Kivelson, M. R. Norman, S. Uchida and J. Zaanen, [Nature 518, 179 (2015)](https://doi.org/10.1038/nature14165).

[15] M. R. Norman, D. Pines and C. Kallin, [Adv. Phys. 54, 715 (2005)](https://doi.org/10.1080/00018730500459906).

[16] Y. Tokura and N. Nagaosa, [Nat. Commun. 9, 3740 (2018)](https://doi.org/10.1038/s41467-018-05759-4).

[17] F. Ando et al., [Nature 584, 373 (2020)](https://doi.org/10.1038/s41586-020-2590-4).
