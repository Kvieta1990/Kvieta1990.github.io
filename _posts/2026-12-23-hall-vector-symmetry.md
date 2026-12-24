---
layout: post
title: "Symmetry behind the anomalous Hall effect: Hall vector, Néel vector and magnetization"
date: 2026-12-23
tags: [altermagnet, learning notes, symmetry]
author: Yuanpeng Zhang
comments: true
math: true
---

An antiferromagnet stores information in the direction of its Néel vector, and altermagnets have made the electrical readout of that direction a practical question [[1]](#ref-1). The readout of choice is the anomalous Hall effect (AHE), which in some compensated magnets is as large as in Fe-based systems [[2]](#ref-2), while in others it is exactly zero. Whether it exists at all is decided by symmetry. These notes collect the symmetry arguments in one place: why the Hall signal flips with the Néel vector, which magnetic symmetries allow it, why inversion and fractional translations drop out, how the Hall vector, the Néel vector and the magnetization each transform, and how all of this plays out in real materials. A short section on units and magnitudes closes the post.

## 1. Reading a Néel-vector bit

A two-sublattice antiferromagnet has sublattice moments $$\mathbf m_A$$ and $$\mathbf m_B$$, and its order is described by the Néel vector

$$
\mathbf L=\mathbf m_A-\mathbf m_B .
$$

A bit can be stored as $$+\mathbf L$$ or $$-\mathbf L$$. Time reversal $$T$$ flips every spin, so the two states are time-reversed copies of each other with the same energy. Any quantity that is even under $$T$$ takes the same value in both states and cannot tell them apart. Reading the bit therefore needs a quantity that is *odd* under $$T$$, one that changes sign between the two states. The Hall conductivity is such a quantity (Fig. 1).

![Hall readout of the Néel-vector bit](/assets/img/posts/hall-vector-symmetry/hall-readout.svg)
*Figure 1. The same Hall bar and the same current in the two bit states. The transverse charge build-up, and with it the Hall voltage, reverses with $$\mathbf L$$, while the longitudinal resistance is identical in both states.*

## 2. Onsager reciprocity: the Hall part is odd in $$\mathbf L$$

Microscopic dynamics is reversible in time, apart from parameters that are themselves odd under $$T$$, such as an applied magnetic field or a magnetic order. Onsager showed that this reversibility constrains the conductivity tensor [[3]](#ref-3): exchanging the two indices is equivalent to reversing every $$T$$-odd parameter,

$$
\sigma_{ij}(\mathbf L)=\sigma_{ji}(-\mathbf L).
$$

This is the familiar $$\sigma_{ij}(\mathbf B)=\sigma_{ji}(-\mathbf B)$$, with the Néel vector in place of the applied field. To see what it implies, the tensor is split into a symmetric and an antisymmetric part,

$$
\sigma_{ij}=\underbrace{\tfrac12\left(\sigma_{ij}+\sigma_{ji}\right)}_{\text{symmetric}}+\underbrace{\tfrac12\left(\sigma_{ij}-\sigma_{ji}\right)}_{\text{antisymmetric (Hall)}},
$$

and the Onsager relation is applied to each part.

| Part | Example | Under $$\mathbf L\to-\mathbf L$$ | Reads the bit? |
|---|---|---|---|
| symmetric | $$\sigma_{xx}$$, ordinary resistance | even: $$\sigma_{xx}(-\mathbf L)=\sigma_{xx}(\mathbf L)$$ | no |
| antisymmetric | Hall, $$\sigma_{xy}=-\sigma_{yx}$$ | odd: $$\sigma_{xy}(-\mathbf L)=\sigma_{yx}(\mathbf L)=-\sigma_{xy}(\mathbf L)$$ | yes |

The Hall part is therefore automatically odd in $$\mathbf L$$. An antisymmetric $$3\times3$$ tensor has three independent entries, which are conveniently packed into the **Hall vector** [[4]](#ref-4)

$$
\mathbf h=\left(\sigma_{yz},\,\sigma_{zx},\,\sigma_{xy}\right).
$$

To leading order it is linear in the order parameter,

$$
h_i=\chi_{ij}L_j ,
$$

where the tensor $$\chi$$ is a property of the crystal. Onsager reciprocity guarantees that $$\mathbf h$$ reverses with $$\mathbf L$$ *if it exists*. It does not guarantee that it exists. That question belongs to symmetry, and the rest of the post is about it.

## 3. Three vectors that transform differently

Three vectors appear in the problem: the moment sitting on each lattice site, the magnetization $$\mathbf M=\mathbf m_A+\mathbf m_B$$, and the Néel vector $$\mathbf L$$. The Hall vector is a fourth. All of them are **axial** vectors (they behave like angular momentum, $$\mathbf r\times\mathbf p$$) and all are **odd under time reversal**. They nevertheless respond differently to the operations of a crystal, and keeping track of that difference resolves most of the confusion around this topic.

**Macroscopic versus site-bound.** The Hall vector is a property of the whole crystal. It relates a uniform current to a uniform field, averaged over many unit cells, and is not attached to any lattice site. The magnetization is likewise a uniform, macroscopic quantity: the net moment of the crystal, as distinct from the individual moments on the sites. The Néel vector is different. It is a *staggered* quantity, the difference between what sits on sublattice A and what sits on sublattice B, so it cares which atom is where.

**The one extra sign.** Any operation that exchanges the two sublattices leaves $$\mathbf M$$ unchanged but reverses $$\mathbf L$$ (Fig. 2). The Hall vector, being macroscopic, behaves like $$\mathbf M$$ and ignores the exchange.

![M and L under a sublattice swap](/assets/img/posts/hall-vector-symmetry/m-vs-l-sublattice-swap.svg)
*Figure 2. An operation that exchanges sites 1 and 2 while keeping each arrow's direction leaves the sum $$\mathbf M$$ unchanged and reverses the difference $$\mathbf L$$. Operations that keep each sublattice in place act on $$\mathbf L$$ and $$\mathbf M$$ identically.*

**Inversion never flips an axial vector.** Under inversion every position and every velocity of the charges in a current loop reverses, so their cross product does not:

$$
\mathbf m\propto\mathbf r\times\mathbf p\ \xrightarrow{P}\ (-\mathbf r)\times(-\mathbf p)=\mathbf m .
$$

This is easy to lose sight of in an antiferromagnet. Say two antiparallel moments sit symmetrically about an inversion centre. After inversion each atom has moved to the other side with its arrow unchanged, and the pattern *looks* reversed site by site, because a different atom now occupies each site (Fig. 3). No moment has turned over. The reversed-looking pattern is the time-reversed copy of the original, so the symmetry of such a magnet is $$PT$$, not $$P$$.

![Inversion moves atoms but keeps moments](/assets/img/posts/hall-vector-symmetry/inversion-moves-atoms.svg)
*Figure 3. Inversion moves atoms, not arrows. Each moment keeps its direction, but the atom arriving at a site carries the opposite spin of the atom that left it. The result equals the time-reversed original, so this antiferromagnet is $$PT$$-symmetric.*

The rules for all four vectors, under an operation $$g$$ with rotation matrix $$R_g$$, are collected below.

| Operation | site moment $$\mathbf m$$ | $$\mathbf M$$ and $$\mathbf h$$ | $$\mathbf L$$ |
|---|---|---|---|
| proper rotation $$R$$ | rotates as an arrow | rotates as an arrow | rotates as an arrow, with an extra $$-1$$ if the sublattices are swapped |
| inversion $$P$$ | unchanged (the atom moves) | unchanged | unchanged, or $$-1$$ if $$P$$ swaps the sublattices |
| time reversal $$T$$ | reversed | reversed | reversed |
| primed operation $$g'=gT$$ | action of $$g$$ times $$-1$$ | action of $$g$$ times $$-1$$ | action of $$g$$ times $$-1$$ |

Compactly, with $$\eta_g=-1$$ if $$g$$ contains $$T$$ and $$+1$$ otherwise, and $$s_g=-1$$ if $$g$$ swaps the sublattices,

$$
g:\ \mathbf M\to\eta_g\det(R_g)\,R_g\,\mathbf M,\qquad
g:\ \mathbf h\to\eta_g\det(R_g)\,R_g\,\mathbf h,\qquad
g:\ \mathbf L\to s_g\,\eta_g\det(R_g)\,R_g\,\mathbf L .
$$

The factor $$\det(R_g)$$ is what makes a vector axial: it cancels the sign that an improper operation such as $$P$$ or a mirror would otherwise give. The key point is already visible here: **$$\mathbf h$$ and $$\mathbf M$$ obey the same rule, and $$\mathbf L$$ differs from them only by $$s_g$$.**

## 4. Neumann's principle as a set of filters

**Neumann's principle:** every symmetry operation of a crystal must leave every physical property of the crystal unchanged [[5]](#ref-5). Applied to the Hall vector, each operation $$g$$ of the magnetic structure imposes

$$
\mathbf h=\eta_g\det(R_g)\,R_g\,\mathbf h .
$$

Each operation acts as a filter. Components that $$g$$ flips must vanish; components it keeps survive. The allowed $$\mathbf h$$ consists of the components that survive *every* operation at once. Fig. 4 works through two small groups. In $$222$$ the rotations $$2_z$$ and $$2_x$$ keep no common component, so $$\mathbf h=0$$. In $$2'2'2$$ the primed rotation $$2_x'$$ keeps exactly the components that $$2_x$$ would kill, and together with $$2_z$$ it lets $$h_z$$ through.

![Symmetry operations as filters](/assets/img/posts/hall-vector-symmetry/symmetry-filters.svg)
*Figure 4. Symmetry operations as filters on $$\mathbf h$$. The group $$222$$ forces $$\mathbf h=0$$; the group $$2'2'2$$ allows $$\mathbf h\parallel z$$.*

Since $$\mathbf M$$ obeys exactly the same equation, the set of allowed $$\mathbf h$$ is identical to the set of allowed $$\mathbf M$$. A group that leaves some magnetization direction invariant also leaves that Hall direction invariant; a group that reverses every direction forces both to vanish.

## 5. Only the point group matters

The magnetic structure of a crystal is described by a magnetic *space* group, which contains translations. Two steps reduce it to something much smaller, without losing anything that the Hall vector can see.

**Dropping translations, including fractional ones.** Every space-group operation has the form $$\{R\,\vert\,\mathbf t\}$$: a point operation $$R$$ followed by a translation $$\mathbf t$$, possibly also followed by $$T$$. In a nonsymmorphic group some $$\mathbf t$$ are fractional and cannot be removed by moving the origin, as for screw axes and glide planes, so $$\{R\,\vert\,0\}$$ alone may not be a symmetry. The set of rotational parts is nevertheless a perfectly good group,

$$
\mathcal P=\{R:\ \{R\,\vert\,\mathbf t\}\in\mathcal G\ \text{for some }\mathbf t\}\cong\mathcal G/\mathcal T,
$$

because the rotational part of a product is the product of the rotational parts. For magnetic groups the prime goes along: $$\{R\,\vert\,\mathbf t\}'\to R'$$. Here, $$\mathcal P$$ is the **magnetic point group**.

For a uniform, averaged quantity a rigid shift of the crystal changes nothing, so only $$R$$ acts on the conductivity tensor, $$\sigma=R\,\sigma\,R^{\mathsf T}$$, whether $$R$$ came with a fractional translation or not (Fig. 5). RuO$$_2$$ is itself nonsymmorphic, $$P4_2/mnm$$: its two Ru sublattices are related by $$\{4\,\vert\,\tfrac12\tfrac12\tfrac12\}$$, a fourfold rotation with a half translation, and only the fourfold rotation enters the Hall question.

![Nonsymmorphic operations reduce to their rotational parts](/assets/img/posts/hall-vector-symmetry/nonsymmorphic-to-point-group.svg)
*Figure 5. Screw axes, glide planes and the RuO$$_2$$ sublattice operation reduce to their rotational parts once the translation is dropped. This is legitimate for uniform responses such as $$\sigma$$, $$\mathbf h$$ and $$\mathbf M$$.*

The fractional translations still matter elsewhere: for systematic absences in diffraction, and for band degeneracies enforced at the zone boundary. They do not matter for the existence of a Hall vector.

| Property | Sees fractional translations? |
|---|---|
| uniform responses: $$\sigma$$, $$\mathbf h$$, $$\mathbf M$$, dielectric tensor | no; the point group is enough |
| diffraction intensities | no; only the Laue class (Friedel's law) |
| systematic absences in diffraction | yes; this is how screws and glides are found |
| band degeneracies at the zone boundary | yes |

**Adding inversion: the Laue group.** Conductivity links current to field, $$J_i=\sigma_{ij}E_j$$. Under inversion both $$\mathbf J$$ and $$\mathbf E$$ reverse, so $$\sigma_{ij}$$ is unchanged. The conductivity is always centrosymmetric, whether or not the crystal is.

Neumann's principle works in one direction only. Every symmetry of the crystal must leave the property unchanged; it does not say that the property can have only the crystal's symmetries. A property can be more symmetric than the crystal, and conductivity always is. In practice this means inversion can be added to the group at no cost,

$$
\text{Laue group}=\mathcal P\cup P\mathcal P,\qquad P\mathcal P=\{P\cdot g:\ g\in\mathcal P\},
$$

and none of the added operations introduces a new restriction. If $$\sigma$$ is unchanged by $$g$$ (Neumann) and unchanged by $$P$$ (its physics), it is unchanged by $$Pg$$. Adding $$P$$ is bookkeeping: it changes the label of the group, not the physics. A quick check with $$2'2'2$$ makes this concrete.

| Operation | Action on $$(h_x,h_y,h_z)$$ | Allows |
|---|---|---|
| $$2_z$$ | $$(-h_x,-h_y,h_z)$$ | $$h_z$$ |
| $$2_x'$$ | $$(-h_x,h_y,h_z)$$ | $$h_y,h_z$$ |
| $$2_y'$$ | $$(h_x,-h_y,h_z)$$ | $$h_x,h_z$$ |
| **$$2'2'2$$ alone** | | $$h_z$$ |
| $$P$$ (added) | $$(h_x,h_y,h_z)$$ | all |
| $$m_z=P2_z$$ (added) | same as $$2_z$$ | $$h_z$$ |
| $$m_x'=P2_x'$$ (added) | same as $$2_x'$$ | $$h_y,h_z$$ |
| $$m_y'=P2_y'$$ (added) | same as $$2_y'$$ | $$h_x,h_z$$ |
| **$$m'm'm$$ (with $$P$$)** | | $$h_z$$ |

Each added operation acts on $$\mathbf h$$ exactly like the one it came from, because $$P$$ itself does nothing to an axial vector. The answer is the same with or without $$P$$.

The name is borrowed from diffraction. Adding $$P$$ to the 32 crystallographic point groups leaves 11 **Laue groups**,

$$
\bar1,\ 2/m,\ mmm,\ 4/m,\ 4/mmm,\ \bar3,\ \bar3m,\ 6/m,\ 6/mmm,\ m\bar3,\ m\bar3m ,
$$

and by Friedel's law diffraction intensities can only identify the Laue group, not the full point group. A noncentrosymmetric crystal still belongs to a Laue class: the class is the crystal's symmetry *as seen by an inversion-blind measurement*, and it is named after its centrosymmetric member (Fig. 6). Quartz is a familiar example: it has no inversion centre (point group $$32$$), yet its conductivity tensor has exactly the form required by $$\bar3m$$. A property that is odd under inversion, such as piezoelectricity, is different, and there the full point group must be used.

![Point groups sorted into Laue classes](/assets/img/posts/hall-vector-symmetry/laue-sorting.svg)
*Figure 6. Point groups that differ only by inversion fall into the same Laue class. Left: $$222$$ and $$mm2$$ (no inversion) and $$mmm$$ all map to $$mmm$$. Right: $$2'2'2$$ and $$m'm'2$$ (no inversion) and $$m'm'm$$ all map to the magnetic Laue class $$m'm'm$$, one of the ten that allow a Hall vector.*

For $$2'2'2$$, multiplying each operation by $$P$$ turns each rotation into the mirror perpendicular to it, with the prime carried over:

$$
P\cdot2_x'=m_x',\qquad P\cdot2_y'=m_y',\qquad P\cdot2_z=m_z\quad\Rightarrow\quad 2'2'2\ \xrightarrow{+P}\ m'm'm .
$$

## 6. The ten magnetic Laue classes and ferromagnetism

In a magnet, some operations appear only combined with time reversal and are written with a prime, for example $$m'$$ for a mirror followed by $$T$$. There are 122 magnetic point groups, and adding inversion leaves **32 magnetic Laue groups**. Of these, exactly **10** leave some axial, $$T$$-odd direction invariant (Fig. 7):

$$
\bar1,\quad 2/m,\quad 2'/m',\quad m'm'm,\quad 4/m,\quad 4/mm'm',\quad \bar3,\quad \bar3m',\quad 6/m,\quad 6/mm'm' .
$$

![From magnetic point group to Hall response](/assets/img/posts/hall-vector-symmetry/laue-funnel.svg)
*Figure 7. From the magnetic point group to a yes-or-no answer for the anomalous Hall effect. Rotating $$\mathbf L$$ changes the magnetic point group and can move a material from one box to the other.*

These are precisely the classes in which a ferromagnet can exist, because $$\mathbf M$$ obeys the same constraint as $$\mathbf h$$. The 31 ferromagnetic point groups fall into exactly these ten classes:

| Laue class | Ferromagnetic point groups in it | Allowed direction of $$\mathbf M$$ and $$\mathbf h$$ |
|---|---|---|
| $$\bar1$$ | $$1,\ \bar1$$ | any |
| $$2/m$$ | $$2,\ m,\ 2/m$$ | along the twofold axis |
| $$2'/m'$$ | $$2',\ m',\ 2'/m'$$ | perpendicular to the twofold axis |
| $$m'm'm$$ | $$2'2'2,\ m'm'2,\ m'm2',\ m'm'm$$ | along the unprimed axis |
| $$4/m$$ | $$4,\ \bar4,\ 4/m$$ | along the fourfold axis |
| $$4/mm'm'$$ | $$42'2',\ 4m'm',\ \bar42'm',\ 4/mm'm'$$ | along the fourfold axis |
| $$\bar3$$ | $$3,\ \bar3$$ | along the threefold axis |
| $$\bar3m'$$ | $$32',\ 3m',\ \bar3m'$$ | along the threefold axis |
| $$6/m$$ | $$6,\ \bar6,\ 6/m$$ | along the sixfold axis |
| $$6/mm'm'$$ | $$62'2',\ 6m'm',\ \bar6m'2',\ 6/mm'm'$$ | along the sixfold axis |

The counts add up, $$2+3+3+4+3+4+2+3+3+4=31$$, and many of these groups lack inversion.

**"Allows ferromagnetism" refers to the net moment.** In an antiferromagnet the moments on the sites are large but cancel. The question symmetry answers is whether that cancellation is forced to be *exact*. If not, the sublattice moments may cant slightly and leave a small net $$\mathbf M$$, the phenomenon of weak ferromagnetism (Fig. 8). The mechanism is a term in the free energy that is linear in both vectors,

$$
F\ \supset\ \lambda_{ij}\,M_iL_j ,
$$

allowed only if some component $$L_j$$ transforms exactly like some component $$M_i$$ [[6]](#ref-6). Microscopically it usually comes from the Dzyaloshinskii–Moriya interaction, a spin–orbit effect [[7]](#ref-7), which is why the canting is small and the moment usually perpendicular to $$\mathbf L$$.

![Weak ferromagnetism by canting](/assets/img/posts/hall-vector-symmetry/weak-ferromagnetism-canting.svg)
*Figure 8. Left: exact cancellation, $$\mathbf M=0$$. Right: a slight canting of both sublattice moments leaves a small net $$\mathbf M\perp\mathbf L$$ while $$\mathbf L$$ is almost unchanged. Symmetry decides whether the right-hand picture is allowed.*

:::info
**Dzyaloshinskii–Moriya interaction and the size of the canted moment.** The weak moment of a canted antiferromagnet usually comes from the Dzyaloshinskii–Moriya (DM) interaction [[5]](#ref-5), [[6]](#ref-6). For a pair of spins on sites $$i$$ and $$j$$, the energy contains two terms,

$$
E=\underbrace{J\,\mathbf S_i\cdot\mathbf S_j}_{\text{exchange}}+\underbrace{\mathbf D_{ij}\cdot\left(\mathbf S_i\times\mathbf S_j\right)}_{\text{Dzyaloshinskii–Moriya}} .
$$

Exchange depends only on the cosine of the angle between the spins and, for $$J>0$$, favours an exactly antiparallel pair. The DM term depends on the sine of that angle and on the sense of rotation: $$\mathbf S_i\times\mathbf S_j$$ is largest at $$90^\circ$$ and changes sign if the pair is turned the other way, so the crystal-fixed vector $$\mathbf D_{ij}$$ selects a handedness. Swapping $$i$$ and $$j$$ flips its sign, which is why it is also called antisymmetric exchange.

The term exists only because of spin–orbit coupling. Without SOC, an electron hopping between the two sites keeps its spin, and the energy can depend only on $$\mathbf S_i\cdot\mathbf S_j$$. With SOC, the spin rotates slightly during the hop, by an amount set by the bond direction, and that rotation produces the handed term.

When $$J\gg D$$, the spins settle on a compromise (Fig. S1). Say each spin tilts by a small angle $$\varphi$$ toward the same side, in the plane perpendicular to $$\mathbf D$$. With spin length $$S$$,

$$
E(\varphi)\approx -JS^2\cos2\varphi-DS^2\sin2\varphi
\quad\Rightarrow\quad
\tan2\varphi=\frac{D}{J},\qquad \varphi\approx\frac{D}{2J},
$$

and the two tilted components add to a net moment

$$
\vert\mathbf M\vert=2m\sin\varphi\approx m\,\frac{D}{J},\qquad \mathbf M\propto\mathbf D\times\mathbf L ,
$$

with $$m$$ the sublattice moment. The moment is perpendicular to both the Néel vector and $$\mathbf D$$, which is why weak ferromagnetism usually appears perpendicular to $$\mathbf L$$.

![Exchange versus Dzyaloshinskii–Moriya interaction](/assets/img/posts/hall-vector-symmetry/dm-canting-compromise.svg)
*Figure S1. Exchange alone holds the spins antiparallel; the DM term alone, with $$\mathbf D$$ out of the page, would turn them to $$90^\circ$$ with a fixed handedness. With both present and $$J\gg D$$, each spin tilts by $$\varphi\approx D/2J$$ and a small net $$\mathbf M\perp\mathbf L,\mathbf D$$ appears.*

**Dependence on SOC strength.** Moriya's estimate ties $$D$$ to the spin–orbit correction of the electron's $$g$$-factor [[6]](#ref-6),

$$
\frac{D}{J}\sim\frac{\Delta g}{g}\sim\frac{\lambda_{\rm SOC}}{\Delta},
$$

with $$\lambda_{\rm SOC}$$ the spin–orbit coupling and $$\Delta$$ the crystal-field splitting. For $$3d$$ ions this ratio is typically $$10^{-2}$$–$$10^{-1}$$, so the canting is a fraction of a degree to a few degrees and $$\vert\mathbf M\vert\sim m\,\lambda_{\rm SOC}/\Delta$$ remains small. Hematite, $$\alpha$$-Fe$$_2$$O$$_3$$, the textbook weak ferromagnet, has a net moment that is a tiny fraction of the Fe moments.

**The link to symmetry.** Moriya's rules fix when $$\mathbf D_{ij}$$ vanishes [[6]](#ref-6). Most importantly, an inversion centre at the midpoint of the bond forces $$\mathbf D_{ij}=0$$: inversion swaps $$i$$ and $$j$$ and flips the sign of $$\mathbf S_i\times\mathbf S_j$$, so the term would equal minus itself. Mirrors and rotation axes through the bond further restrict its direction. This is the microscopic counterpart of the macroscopic rule: when symmetry allows the coupling $$\lambda_{ij}M_iL_j$$, some bonds carry a suitably oriented $$\mathbf D$$ and the spins cant; when symmetry forbids it, as in $$PT$$ antiferromagnets, the contributions cancel over the crystal and $$\mathbf M=0$$ exactly. Single-ion anisotropy with tilted local axes can also cant the moments, but the DM term is usually the dominant source.
:::

:::info
**Berry-curvature hot spots and why the Hall vector can be large.** The Hall conductivity is the Brillouin-zone total of the Berry curvature of the occupied bands,

$$
\sigma_{xy}=-\frac{e^2}{\hbar}\sum_{n\,\in\,\text{occ}}\int\frac{d^2k}{(2\pi)^2}\,\Omega_n(\mathbf k)\qquad(\text{per layer}),
$$

and the out-of-plane curvature $$\Omega_z$$, like $$h_z$$, is an axial, $$T$$-odd quantity, a magnetic field in $$\mathbf k$$-space. In most of the zone it is small. It becomes very large in small regions where two bands nearly touch, for example at a crossing gapped by spin–orbit coupling. Such a region is a **Berry-curvature hot spot** (Fig. S2).

**What a hot spot looks like.** The curvature measures how quickly a Bloch state changes character as $$\mathbf k$$ moves. Far from any near-crossing, the orbital and spin makeup of a band changes slowly. Near an avoided crossing the two bands swap character within a very short distance in $$\mathbf k$$, and the curvature concentrates there. Near the gap the two bands are a massive Dirac cone, $$H=v(q_x\sigma_x+q_y\sigma_y)+m\,\sigma_z$$, and the lower band carries

$$
\Omega(\mathbf q)=\pm\frac{v^2\,m}{2\left(v^2q^2+m^2\right)^{3/2}} .
$$

At the centre $$\Omega=\pm v^2/(2m^2)$$, the width is about $$m/v$$, and the area is

$$
\int\frac{d^2q}{2\pi}\,\Omega(\mathbf q)=\pm\frac12 ,
$$

independent of $$m$$. This is the half-quantized contribution of a massive Dirac cone discussed in the [previous post](/2026-12-21-chern-altermagnet/); in the Bloch-sphere picture, $$\hat{\mathbf d}(\mathbf k)$$ sweeps across a whole hemisphere within a distance $$\sim m/v$$ of the gap.

![A Berry-curvature hot spot](/assets/img/posts/hall-vector-symmetry/berry-hot-spot.svg)
*Figure S2. Top: two bands along a path in $$\mathbf k$$, nearly touching at a small gap $$2m$$ close to $$E_F$$. Bottom: the Berry curvature of the lower band is almost zero except for a tall, narrow peak under the gap.*

**When a hot spot counts.** Only occupied bands enter the sum, so the position of the Fermi level matters.

| Fermi level | Contribution of the hot spot |
|---|---|
| inside or near the small gap (lower band full, upper band empty) | full, $$\approx\pm\tfrac12$$ |
| above both bands | opposite curvature of the two bands cancels |
| below both bands | none |

This is why the anomalous Hall conductivity of a real material can change strongly with doping or small band shifts.

**Why $$\mathbf h$$ escapes the SOC suppression that limits $$\mathbf M$$.** Both quantities need spin–orbit coupling, but they depend on it differently (Fig. S3). The net moment is a sum of tilted spins, $$\vert\mathbf M\vert\sim m\,\lambda_{\rm SOC}/\Delta$$, and shrinks with SOC. A hot spot does not: a weaker SOC gives a smaller gap, hence a taller and narrower peak with the same area. SOC switches the contribution on and fixes its sign; the band structure decides how many such contributions there are. Roughly,

$$
\vert\mathbf M\vert\sim m\,\frac{\lambda_{\rm SOC}}{\Delta},\qquad
\vert\sigma_{xy}\vert\sim\frac{e^2}{h\,c}\times\left(\text{number of uncancelled hot spots near }E_F\right).
$$

The altermagnetic spin splitting, on the scale of the exchange energy, supplies the many opposite-spin crossings that SOC turns into hot spots, and its large spin-split Fermi pockets bring many of them close to $$E_F$$. This is how RuO$$_2$$ can reach an iron-like $$\sim10^3$$ S/cm with almost no net moment. The statement concerns orders of magnitude, not an exact theorem: a symmetry expansion such as $$h_x=a_1n_y$$ still has coefficients that start at some order in SOC, curvature far from the hot spots does scale with SOC, and a hot spot contributes fully only when $$E_F$$ sits in or near its gap.

![How M and the Hall response scale with SOC](/assets/img/posts/hall-vector-symmetry/moment-vs-curvature-scaling.svg)
*Figure S3. Left: the net moment is proportional to the canting and hence to SOC. Right: a smaller SOC gap gives a taller, narrower curvature peak with the same area, so the Hall contribution is not suppressed in the same way.*

**Whether the hot spots cancel.** The Laue-class test has a direct picture in $$\mathbf k$$-space: each symmetry operation maps a hot spot to a partner, possibly with a flipped sign.

| Operation | Where a hot spot goes | Sign of $$\Omega_z$$ |
|---|---|---|
| $$T$$ | $$\mathbf k\to-\mathbf k$$ | flipped |
| $$P$$ | $$\mathbf k\to-\mathbf k$$ | kept |
| $$PT$$ | $$\mathbf k\to\mathbf k$$ (the same point) | flipped |
| $$C_{4z}$$ | $$\mathbf k\to C_4\mathbf k$$ | kept |
| $$C_{4z}T$$ | $$\mathbf k\to-C_4\mathbf k$$ | flipped |

In a $$PT$$ antiferromagnet every hot spot has an opposite partner at the same $$\mathbf k$$; in practice the bands are doubly degenerate and the two members carry opposite curvature point by point. In a $$T\tau$$ antiferromagnet the translation only adds a phase, the operation acts like plain $$T$$, and a $$+$$ at $$\mathbf k$$ is matched by a $$-$$ at $$-\mathbf k$$. In an altermagnet with $$\mathbf L\parallel z$$, $$C_{4z}T$$ survives and gives

$$
\Omega_z(-C_4\mathbf k)=-\Omega_z(\mathbf k),
$$

so the hot spots alternate in sign around the zone, consistent with the spin-up pocket stretched along $$k_x$$ and the spin-down pocket along $$k_y$$. Tilting $$\mathbf L$$ breaks $$C_{4z}T$$; the remaining operations, such as the primed mirrors of $$m'm'm$$, map hot spots onto partners of the same sign, and the uncancelled sum is the Hall vector (Fig. S4). The counting of Laue classes and the bookkeeping of hot spots are the same statement seen from two sides.

![Hot spots cancel or add](/assets/img/posts/hall-vector-symmetry/hot-spots-cancel-or-not.svg)
*Figure S4. Schematic Berry-curvature hot spots in four kinds of magnet. They cancel point by point ($$PT$$), between $$\mathbf k$$ and $$-\mathbf k$$ ($$T\tau$$) or around the zone (altermagnet with $$\mathbf L\parallel z$$); in an altermagnet with tilted $$\mathbf L$$ they share one sign and add up to a nonzero $$\mathbf h$$.*
:::

**Allowed is not the same as large.** A symmetry constraint says which components may be nonzero, never how big they are. In an altermagnet in one of the ten classes, $$\mathbf M$$ is allowed but typically tiny, because it relies on spin–orbit canting. $$\mathbf h$$ is allowed too, and it can be large, because it comes from the Berry curvature of the spin-split bands rather than from a net moment. The two share the symmetry gate, not the magnitude.

| Question | Answered by | Same for $$\mathbf M$$ and $$\mathbf h$$? |
|---|---|---|
| Which components may be nonzero? | symmetry (Neumann's principle) | yes, identical |
| How large are they? | microscopic physics | no, independent |

The usual intuition that the Hall effect is *caused* by magnetization comes from ferromagnets, where both are large. The shared symmetry constraint was always the real connection, and altermagnets expose it by combining a large $$\mathbf h$$ with almost no $$\mathbf M$$.

## 7. When inversion is absent

A magnetic point group without inversion is perfectly fine. The procedure is the same: add $$P$$, then check whether the resulting group leaves some direction of an axial, $$T$$-odd vector (an $$\mathbf M$$- or $$\mathbf h$$-like direction) invariant. Two situations hide behind "no inversion", and they give opposite answers.

| Case | Example | After adding $$P$$ | Hall vector |
|---|---|---|---|
| neither $$P$$ nor $$PT$$ is a symmetry | $$2'2'2$$ | $$m'm'm$$, one of the ten | allowed, $$\mathbf h\parallel z$$ |
| $$P$$ is absent but $$PT$$ is present | $$PT$$ antiferromagnet | $$P$$ together with $$PT$$ produces $$T$$: a grey group | forbidden |

In the first case the atoms are simply not arranged around an inversion centre, and adding $$P$$ only fills in the bookkeeping. A noncentrosymmetric ferromagnet is the everyday example: no inversion, yet an AHE.

In the second case the magnetic point group contains $$\bar1'$$, inversion followed by $$T$$. Adding $$P$$ then generates plain time reversal,

$$
P\cdot\bar1'=P\cdot(PT)=P^2T=T=1' .
$$

A group that contains $$1'$$ is called **grey**. It forces every $$T$$-odd quantity to satisfy $$\mathbf h=-\mathbf h$$, and no grey group is among the ten. The condition was already present before $$P$$ was added, since $$PT$$ alone flips $$\mathbf h$$; adding $$P$$ only makes it explicit.

The translation case is even simpler. When the two sublattices are related by time reversal combined with a translation, $$\{1\,\vert\,\boldsymbol\tau\}'$$, dropping the translation gives $$1'$$ directly, so the magnetic point group is grey from the start. This is why $$PT$$- and $$T\tau$$-symmetric antiferromagnets can never show an AHE, whatever the direction of $$\mathbf L$$ [[8]](#ref-8). An altermagnet is the remaining case: its sublattices are connected only by rotations or mirrors, never by $$\bar1'$$ or $$1'$$, so its group is not grey and *can* land among the ten.

## 8. The Néel vector is the input

The ten-class test is not a condition on $$\mathbf L$$ itself. $$\mathbf L$$ is the input: its direction, set by magnetic anisotropy, strain or doping, determines the magnetic point group, and the Laue test then says whether that group allows a Hall vector.

A common objection runs as follows: since $$h_i=\chi_{ij}L_j$$, the Hall vector should be nonzero whenever $$\mathbf L$$ is. It is not, because $$\chi$$ is itself a property of the crystal and obeys Neumann's principle. For every operation $$g$$ of the lattice,

$$
\mathbf h=\chi\mathbf L\quad\Rightarrow\quad g\mathbf h=\chi\,(g\mathbf L).
$$

If $$g$$ acts on $$h_i$$ and on $$L_j$$ with different signs, the entry $$\chi_{ij}$$ must vanish. An entry survives only if $$L_j$$ transforms exactly like $$h_i$$, and therefore like $$M_i$$, under every operation. This is the same condition that allows the coupling $$\lambda_{ij}M_iL_j$$, which is why a Hall vector and a symmetry-allowed net moment always come together. Piezoelectricity has the same structure: in a centrosymmetric crystal, stress can be as large as desired and the polarization stays zero, because the coefficient linking them is forced to vanish.

The extra sign $$s_g$$ of Section 3 is what makes the classes differ:

- **$$PT$$ antiferromagnet.** $$P$$ swaps the sublattices, so $$\mathbf L$$ is odd under $$P$$ while $$\mathbf M$$ is even. No component of $$\mathbf L$$ ever matches $$\mathbf M$$, and $$\mathbf h=0$$ for every direction.
- **$$T\tau$$ antiferromagnet.** The translation swaps the sublattices, so $$\mathbf L$$ is odd under $$\tau$$, while any uniform quantity is even under translations. Again no match.
- **Altermagnet.** Only some rotations or mirrors swap the sublattices, so $$s_g=-1$$ for some operations and $$+1$$ for others. Some components of $$\mathbf L$$ then match components of $$\mathbf M$$ and others do not, and the answer depends on the direction of $$\mathbf L$$.

Say the Néel vector of RuO$$_2$$ points along $$[001]$$. The fourfold operation that maps one Ru sublattice onto the other keeps the $$z$$ component of an arrow, so $$h_z\to+h_z$$, but the sublattice swap gives $$L_z\to-L_z$$. The signs differ, so $$\chi_{zz}=0$$, and other operations remove $$\chi_{xz}$$ and $$\chi_{yz}$$ in the same way. For an in-plane $$L_y$$, by contrast, the same operation turns $$L_y$$ into $$\pm L_x$$ in the way $$h_x$$ turns into $$h_y$$, and $$\chi_{xy}$$ survives. A recent symmetry analysis gives, to leading order in spin–orbit coupling and linear in the Néel vector $$\mathbf n$$ [[9]](#ref-9),

$$
h_x=a_1n_y,\qquad h_y=a_1n_x,\qquad h_z=0 .
$$

Two practical consequences follow. First, the direction of $$\mathbf L$$ matters, not only its sign. Second, $$\mathbf h$$ need not be parallel to $$\mathbf L$$: here $$\mathbf n\parallel[110]$$ gives $$\mathbf h\parallel[110]$$, but $$\mathbf n\parallel[100]$$ gives $$\mathbf h\parallel[010]$$.

## 9. A catalogue of systems

The table collects the cases above together with representative materials.

| System | Order | What connects the two spin sublattices | Moment or $$\mathbf L$$ direction | AHE? | Symmetry reason | How it is switched on or off |
|---|---|---|---|---|---|---|
| Fe, Co, Ni | ferromagnet | nothing; one sublattice | $$\mathbf M$$ along any axis | **yes**, $$\mathbf h\parallel\mathbf M$$ | the net moment breaks $$T$$; always in one of the ten classes | always on; sign reverses with $$\mathbf M$$ |
| Co$$_3$$Sn$$_2$$S$$_2$$ (kagome magnetic Weyl semimetal) | ferromagnet | none | $$\mathbf M\parallel c$$ | **yes**, large, $$\mathbf h\parallel c$$ | ferromagnet-compatible group; large Berry curvature from Weyl nodes | always on |
| $$PT$$ antiferromagnets, e.g. CuMnAs, Mn$$_2$$Au | conventional AFM | $$PT$$ | any | **no**, for every $$\mathbf L$$ | $$PT$$ flips $$\mathbf h$$; adding $$P$$ gives a grey group | not by rotating $$\mathbf L$$; only by breaking $$PT$$, e.g. field-induced canting |
| $$T\tau$$ antiferromagnets, e.g. NiO-type doubled-cell AFMs | conventional AFM | $$T$$ plus a translation | any | **no**, for every $$\mathbf L$$ | the point group contains $$1'$$ (grey) | as for $$PT$$ antiferromagnets |
| RuO$$_2$$ (rutile, $$d$$-wave) | altermagnet | $$\{4\,\vert\,\tfrac12\tfrac12\tfrac12\}$$ | $$\mathbf L\parallel[001]$$, zero-field easy axis | **no** | not ferromagnet-compatible; $$h_z=0$$ and $$\mathbf h$$ needs an in-plane $$\mathbf L$$ | — |
| | | | $$\mathbf L$$ tilted toward $$[110]$$ by a field | **yes**, $$\mathbf h\parallel[110]$$ | lower symmetry is ferromagnet-compatible | high field rotates $$\mathbf L$$; signal saturates near 55 T |
| | | | $$\mathbf L\parallel[110]$$ at zero field (Cr-doped) | **yes** | as above | doping rotates the easy axis |
| MnTe (NiAs type, $$g$$-wave) | altermagnet | rotation or mirror with screw translations | $$\mathbf L\parallel\langle1\bar100\rangle$$, in-plane easy axis | **yes**, spontaneous, $$\mathbf h\parallel c\perp\mathbf L$$ | magnetic point group $$m'm'm$$ | sign set by $$\mathbf L$$ domains; switched by an out-of-plane field |
| | | | $$\mathbf L\parallel\langle11\bar20\rangle$$ in-plane | **no** | magnetic point group $$mmm$$ | a 30° in-plane rotation of $$\mathbf L$$ turns it off |
| | | | $$\mathbf L\parallel c$$ | **no** | forbidden by symmetry | Li doping tilts $$\mathbf L$$ toward $$c$$ and suppresses it |
| CrSb (NiAs type, $$g$$-wave) | altermagnet | same type as MnTe | $$\mathbf L\parallel c$$, bulk easy axis | **no** | symmetry-forbidden in the bulk | — |
| | | | $$\mathbf L$$ tilted, or symmetry lowered | **yes** | lower symmetry is ferromagnet-compatible | Mn substitution in CrSb(100) films; film orientations that lower the symmetry |
| 2D $$d$$-wave altermagnet, out-of-plane $$\mathbf L$$ | altermagnet | a fourfold rotation | $$\mathbf L\perp$$ plane | **no** charge Hall | $$C_4T$$ flips $$h_z$$; $$M_z$$ survives, giving a mirror Chern insulator with a nearly quantized *spin* Hall response | breaking $$C_4T$$, e.g. by tilting $$\mathbf L$$ or strain |
| Mn$$_3$$Sn (kagome) | noncollinear AFM, not an altermagnet | 120° spin rotations with lattice operations | inverse-triangular order in the kagome plane | **yes**, $$\mathbf h$$ in the kagome plane | ferromagnet-compatible orthorhombic group | a small field rotates and reverses the spin triangle |

**RuO$$_2$$.** With $$\mathbf L$$ along the $$[001]$$ easy axis the AHE is forbidden. Experiments used a magnetic field to tilt $$\mathbf L$$ away from $$[001]$$ toward $$[110]$$, which lowers the symmetry and allows a Hall signal [[10]](#ref-10), [[11]](#ref-11). Measurements up to 68 T found the anomalous Hall signal saturating near 55 T, consistent with the expected Néel-vector reorientation field [[11]](#ref-11). Cr doping rotates the Néel vector from $$[001]$$ to $$[110]$$ and gives a zero-field AHE [[12]](#ref-12). Whether bulk RuO$$_2$$ orders magnetically at all is still debated, so these entries describe the symmetry rule for the reported order.

**MnTe.** For the easy axis $$\langle1\bar100\rangle$$ the magnetic point group is $$m'm'm$$ and $$\mathbf h=(0,0,h_z)$$ is allowed. Calculations find $$\sigma_{xy}$$ as the only nonzero component, so $$\mathbf h$$ lies along $$c$$, perpendicular to the in-plane Néel vector [[13]](#ref-13). The in-plane anisotropy is small, and a rotation of $$\mathbf L$$ to $$\langle11\bar20\rangle$$ gives $$mmm$$ and removes the Hall vector; alignment with $$[0001]$$ suppresses it as well [[14]](#ref-14).

**CrSb.** The bulk Néel vector lies along the easy $$c$$ axis, where the AHE is forbidden. Films with different orientations lower the symmetry and allow a tunable response [[9]](#ref-9), and partial Mn substitution in epitaxial CrSb(100) films enables an otherwise symmetry-forbidden AHE, pronounced in Cr$$_{0.75}$$Mn$$_{0.25}$$Sb [[15]](#ref-15).

**The 2D row.** In a 2D layer only $$h_z=\sigma_{xy}$$ exists. For a $$d$$-wave altermagnet with $$\mathbf L\parallel z$$, the rotation $$C_{4z}$$ maps one sublattice onto the other, so $$C_{4z}T$$ is a symmetry; $$C_{4z}$$ keeps $$h_z$$ and $$T$$ flips it, which forces $$h_z=0$$ and a total Chern number $$C=0$$. The horizontal mirror $$M_z$$ also survives, because an out-of-plane moment is unchanged by it. It does not forbid $$h_z$$ but splits the states into two mirror sectors, essentially spin up and spin down. Since $$C_{4z}T$$ exchanges the sectors and reverses their Berry curvature, their Chern numbers are opposite, $$C_{\pm i}=\pm1$$: the charge Hall responses cancel while each sector keeps its own edge channel, which gives a mirror Chern insulator with $$C_M=1$$ and a nearly quantized spin Hall response. This case is discussed in more detail in a [previous post](/2026-12-22-altermagnet-topology/). Breaking $$C_{4z}T$$, by tilting $$\mathbf L$$ or by strain, would allow a charge Hall signal.

**Mn$$_3$$Sn** is included as a reference point: a noncollinear antiferromagnet with a room-temperature AHE [[16]](#ref-16).

Three patterns stand out. Sublattices connected by $$PT$$ or $$T\tau$$ rule out an AHE for every direction of $$\mathbf L$$. In altermagnets the AHE depends on the direction of $$\mathbf L$$, not only its sign: in MnTe a 30° rotation within the basal plane switches it off, so magnetic anisotropy, doping and strain decide whether an electrical readout exists at all. Finally, $$\mathbf h$$ need not follow $$\mathbf L$$; it is perpendicular to it in MnTe, and in RuO$$_2$$ it is parallel only for $$\mathbf L\parallel[110]$$.

## 10. How large is large: units and magnitudes

**The unit.** The siemens is the inverse ohm, $$1\ \mathrm S=1/(1\ \Omega)$$: resistance measures how hard it is to push a current through a sample, conductance how easily it flows. Conductance depends on the sample's size, so dividing out the geometry gives a material property,

$$
G=\sigma\,\frac{A}{L}\quad\Rightarrow\quad\sigma=G\,\frac{L}{A},\qquad[\sigma]=\mathrm S\cdot\frac{\mathrm{cm}}{\mathrm{cm}^2}=\mathrm{S/cm}=\Omega^{-1}\mathrm{cm}^{-1},
$$

with $$A$$ the cross-section and $$L$$ the length. For a 1 cm cube, $$A/L=1$$ cm, so the cube's conductance in siemens equals $$\sigma$$ in S/cm (Fig. 9). A Hall conductivity in S/cm is the transverse analogue: current pushed along one direction produces flow sideways.

![The meaning of S/cm](/assets/img/posts/hall-vector-symmetry/sicm-cube.svg)
*Figure 9. A 1 cm cube of a material with $$\sigma=1000$$ S/cm has a face-to-face conductance of 1000 S, i.e. a resistance of 1 m$$\Omega$$.*

**From resistivities to conductivity.** A Hall bar measures the longitudinal and Hall resistivities, and inverting the resistivity tensor gives

$$
\sigma_{xy}=\frac{-\rho_{xy}}{\rho_{xx}^2+\rho_{xy}^2}\approx-\frac{\rho_{xy}}{\rho_{xx}^2}\qquad(\rho_{xy}\ll\rho_{xx}).
$$

Because $$\rho_{xx}$$ appears squared, a small Hall resistivity in a good metal can still mean a large Hall conductivity. In a field, the measured signal also contains the ordinary Lorentz-force Hall effect, linear in $$B$$,

$$
\rho_{xy}(B)=R_0B+\rho_{xy}^{\rm AHE}(B).
$$

In RuO$$_2$$ the anomalous part is zero at $$B=0$$ and switches on only as the field tilts $$\mathbf L$$, so it is nonlinear in $$B$$. Fitting and subtracting the linear $$R_0B$$ isolates it, which is why the reported values are estimates that depend on how well $$R_0$$ is determined.

**Film orientation.** A $$(hkl)$$ film has that crystal plane parallel to the substrate, so its surface normal is the $$[hkl]$$ direction; for hexagonal crystals the four-index form $$(0001)$$ labels the basal plane. Current and Hall voltage both lie in the film plane, so a Hall bar picks up the component of $$\mathbf h$$ along the normal, $$V_H\propto\mathbf h\cdot\hat{\mathbf n}$$. This is why RuO$$_2$$ results are quoted for $$(110)$$ films, whose normal matches the field-induced $$\mathbf h\parallel[110]$$, and MnTe results for $$(0001)$$ films, whose normal matches $$\mathbf h\parallel c$$.

**The natural scale.** An intrinsic, Berry-curvature Hall effect tends to reach one conductance quantum per atomic layer,

$$
\frac{e^2}{h\,c}\approx\frac{3.87\times10^{-5}\ \mathrm S}{3\times10^{-8}\ \mathrm{cm}}\approx1.3\times10^{3}\ \mathrm{S/cm}\qquad(c\approx3\ \text{Å}).
$$

Epitaxial RuO$$_2$$ films have been reported above 1000 S/cm [[10]](#ref-10), [[17]](#ref-17), comparable to iron, with almost no net moment (Fig. 10). Copper's ordinary conductivity is about $$6\times10^5$$ S/cm, so 1000 S/cm of *sideways* conductivity is very large indeed.

![Scale of the anomalous Hall conductivity](/assets/img/posts/hall-vector-symmetry/sigma-scale.svg)

*Figure 10. Approximate magnitudes of the anomalous Hall conductivity on a log scale. The Mn$$_3$$Sn and Fe values are rough literature magnitudes; the RuO$$_2$$ value is the reported lower bound for films.*

**Cross-checking with magnetometry.** Vector magnetometry measures the magnetization as a vector, its components along several directions. In this context it checks that the Hall signal does not come from a hidden net moment, such as an impurity phase or field-induced canting, and that the magnetization evolves with field as expected for a reorienting Néel vector. A later review credits the $$>1000$$ S/cm value for RuO$$_2$$ to vector magnetometry together with transport [[17]](#ref-17).

## What to remember

- The bit states $$\pm\mathbf L$$ are time-reversed copies, so only a $$T$$-odd response can distinguish them. Onsager reciprocity makes the symmetric part of $$\sigma$$ even and the Hall part odd in $$\mathbf L$$.
- The Hall vector $$\mathbf h=(\sigma_{yz},\sigma_{zx},\sigma_{xy})$$ is a macroscopic, axial, $$T$$-odd vector, exactly like the magnetization. The Néel vector differs from both by one extra sign under operations that swap the sublattices.
- Only the point group matters for $$\mathbf h$$: fractional translations drop out, and inversion can be added for free because conductivity is centrosymmetric. The result is the magnetic Laue class.
- Exactly ten of the 32 magnetic Laue classes allow $$\mathbf h$$, the same ten that allow a net moment. Symmetry decides whether $$\mathbf h$$ and $$\mathbf M$$ are allowed, together; physics decides how large each one is.
- A group without inversion can still be among the ten. A group containing $$PT$$, or $$T$$ combined with a translation, never is.
- The direction of $$\mathbf L$$ is the input. It fixes the magnetic group, and with it whether, and in which direction, a Hall vector exists.

> Related posts: [Topology in altermagnets: opposite-spin and same-spin band crossings](/2026-12-22-altermagnet-topology/); [Relativistic and Non-relativistic Spin Splitting](/2026-12-11-spin_splitting/).

## References

<a id="ref-1"></a>[1] L. Šmejkal, J. Sinova, and T. Jungwirth, [Emerging research landscape of altermagnetism](https://doi.org/10.1103/PhysRevX.12.040501), Phys. Rev. X **12**, 040501 (2022).

<a id="ref-2"></a>[2] N. Nagaosa, J. Sinova, S. Onoda, A. H. MacDonald, and N. P. Ong, [Anomalous Hall effect](https://doi.org/10.1103/RevModPhys.82.1539), Rev. Mod. Phys. **82**, 1539 (2010).

<a id="ref-3"></a>[3] L. Onsager, [Reciprocal relations in irreversible processes. I](https://doi.org/10.1103/PhysRev.37.405), Phys. Rev. **37**, 405 (1931).

<a id="ref-4"></a>[4] L. Šmejkal, A. H. MacDonald, J. Sinova, S. Nakatsuji, and T. Jungwirth, [Anomalous Hall antiferromagnets](https://doi.org/10.1038/s41578-022-00430-3), Nat. Rev. Mater. **7**, 482 (2022).

<a id="ref-5"></a>[5] J. F. Nye, *Physical Properties of Crystals: Their Representation by Tensors and Matrices* (Oxford University Press, Oxford, 1957).

<a id="ref-6"></a>[6] I. Dzyaloshinsky, [A thermodynamic theory of "weak" ferromagnetism of antiferromagnetics](https://doi.org/10.1016/0022-3697%2858%2990076-3), J. Phys. Chem. Solids **4**, 241 (1958).

<a id="ref-7"></a>[7] T. Moriya, [Anisotropic superexchange interaction and weak ferromagnetism](https://doi.org/10.1103/PhysRev.120.91), Phys. Rev. **120**, 91 (1960).

<a id="ref-8"></a>[8] L. Šmejkal, R. González-Hernández, T. Jungwirth, and J. Sinova, [Crystal time-reversal symmetry breaking and spontaneous Hall effect in collinear antiferromagnets](https://doi.org/10.1126/sciadv.aaz8809), Sci. Adv. **6**, eaaz8809 (2020).

<a id="ref-9"></a>[9] [Spin-orbit-induced magnetism and crystal-symmetry design of anomalous Hall effect in altermagnets](https://arxiv.org/abs/2612.04072), arXiv:2612.04072 (2026).

<a id="ref-10"></a>[10] Z. Feng *et al.*, [An anomalous Hall effect in altermagnetic ruthenium dioxide](https://doi.org/10.1038/s41928-022-00866-z), Nat. Electron. **5**, 735 (2022).

<a id="ref-11"></a>[11] T. Tschirner *et al.*, [Saturation of the anomalous Hall effect at high magnetic fields in altermagnetic RuO$$_2$$](https://doi.org/10.1063/5.0160335), APL Mater. **11**, 101103 (2023).

<a id="ref-12"></a>[12] M. Wang *et al.*, [Emergent zero-field anomalous Hall effect in a reconstructed rutile antiferromagnetic metal](https://doi.org/10.1038/s41467-023-43962-0), Nat. Commun. **14**, 8240 (2023).

<a id="ref-13"></a>[13] R. D. Gonzalez Betancourt *et al.*, [Spontaneous anomalous Hall effect arising from an unconventional compensated magnetic phase in a semiconductor](https://arxiv.org/abs/2112.06805), arXiv:2112.06805.

<a id="ref-14"></a>[14] [Magnetocrystalline anisotropy and Néel vector reorientation driven by first-order spin-orbit splitting in p-type altermagnetic α-MnTe](https://arxiv.org/abs/2612.15045), arXiv:2612.15045 (2026).

<a id="ref-15"></a>[15] M. G. Fischer *et al.*, [Engineering altermagnetic symmetry to enable anomalous Hall response in Cr$$_{1-x}$$Mn$$_x$$Sb](https://arxiv.org/abs/2602.06173), arXiv:2602.06173 (2026).

<a id="ref-16"></a>[16] S. Nakatsuji, N. Kiyohara, and T. Higo, [Large anomalous Hall effect in a non-collinear antiferromagnet at room temperature](https://doi.org/10.1038/nature15723), Nature **527**, 212 (2015).

<a id="ref-17"></a>[17] [Exploration of altermagnetism in RuO$$_2$$](https://arxiv.org/abs/2509.19932), arXiv:2509.19932 (2025).
