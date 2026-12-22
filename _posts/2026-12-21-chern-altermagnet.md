---
layout: post
title: Half-quantized Hall response, Chern numbers and topological altermagnets through a two-band model
date: 2026-12-21
tags: [altermagnet, learning notes, topology]
author: Yuanpeng Zhang
comments: true
math: true
---

These notes collect a series of questions that came up while working through the Hall responses of topological insulators and altermagnets. The two-band model $$H=\mathbf d(\mathbf k)\cdot\boldsymbol\sigma$$ is the thread that connects all of them. It explains why the Bloch sphere keeps appearing whenever a topological invariant is computed, why a single massive Dirac cone gives half of $$e^2/h$$, why a 2D crystal never does, and which kinds of topological altermagnets can be expected to show a quantized Hall response. The last part builds a concrete lattice model, clarifies how its eigenstates relate to the basis states (weights and unmixed energies), and looks at the trivial case $$\lvert u\rvert>2$$ from several angles, ending with what "twisting" and Stokes' theorem have to do with the Chern number.

## 1. Why do we keep mapping onto the Bloch sphere?

Any two-band Hamiltonian can be written as

$$
H(\mathbf k)=d_0(\mathbf k)\,\mathbb 1+\mathbf d(\mathbf k)\cdot\boldsymbol\sigma ,
$$

and the term $$d_0$$ only shifts both bands together, so it plays no role in the topology. The two eigenstates are a "spin" pointing along $$\pm\hat{\mathbf d}=\pm\mathbf d/\lvert\mathbf d\rvert$$, with energies $$d_0\pm\lvert\mathbf d\rvert$$. Everything about the eigenstates is therefore encoded in the unit vector $$\hat{\mathbf d}(\mathbf k)$$, which is a point on the unit (Bloch) sphere. Moving $$\mathbf k$$ around the Brillouin zone drags $$\hat{\mathbf d}$$ around the sphere.

Working out the eigenstates and inserting them into the definition of the **Berry curvature** $$\Omega=\nabla_{\mathbf k}\times\mathbf A$$, with **Berry connection** $$\mathbf A=i\langle u\vert\nabla_{\mathbf k}u\rangle$$, gives a compact result entirely in terms of $$\hat{\mathbf d}$$ [[1]](#ref-1), [[2]](#ref-2):

$$
\Omega_\mp(\mathbf k)=\pm\frac12\,\hat{\mathbf d}\cdot\left(\partial_{k_x}\hat{\mathbf d}\times\partial_{k_y}\hat{\mathbf d}\right),
\qquad
\sigma_{xy}=\frac{e^2}{h}\,\frac{1}{4\pi}\int d^2k\;\hat{\mathbf d}\cdot\left(\partial_{k_x}\hat{\mathbf d}\times\partial_{k_y}\hat{\mathbf d}\right)
$$

(the overall sign depends on convention). The integrand is the area element on the unit sphere swept by $$\hat{\mathbf d}$$ as $$\mathbf k$$ moves over $$d^2k$$. The full sphere has area $$4\pi$$, so dividing by $$4\pi$$ counts **how many times $$\hat{\mathbf d}$$ wraps the sphere**. This is the reason the Bloch-sphere picture appears every time a Chern number is computed.

## 2. Why does one massive Dirac cone give half of $$e^2/h$$?

The two-band picture applies directly to the surface of a 3D topological insulator (TI). Without magnetism, the surface hosts a gapless Dirac cone, i.e. two surface bands that cross at the Dirac point. A surface magnetization breaks time reversal and opens a gap, and the gapped cone is a two-band problem [[3]](#ref-3), [[4]](#ref-4):

$$
H_\text{surf}(\mathbf k)=v\left(k_x\sigma_y-k_y\sigma_x\right)+m\,\sigma_z,
\qquad
\mathbf d=(-vk_y,\;vk_x,\;m),\qquad \lvert\mathbf d\rvert=\sqrt{v^2k^2+m^2},
$$

where the mass $$m$$ is set by the surface magnetization ($$m\propto M_z$$, or the surface-layer component of the Néel vector $$\mathbf L$$).

**The sign function.** The result will contain $$\operatorname{sgn}(m)$$, which keeps only the sign of $$m$$:

$$
\operatorname{sgn}(m)=\begin{cases}+1, & m>0\\ -1, & m<0\end{cases}
$$

For $$m=0$$ the cone is gapless and the argument below does not apply.

**Following $$\hat{\mathbf d}$$ across the plane.** The $$z$$-component of $$\hat{\mathbf d}$$ tells where on the sphere the vector sits,

$$
\hat d_z=\cos\theta=\frac{m}{\sqrt{v^2k^2+m^2}} .
$$

At $$k=0$$, $$\hat d_z=\operatorname{sgn}(m)$$, so $$\hat{\mathbf d}$$ sits on the north pole for $$m>0$$ or on the south pole for $$m<0$$. As $$k$$ grows, $$\hat d_z$$ decreases smoothly and approaches zero, i.e. the equator, but never crosses it, since $$\hat d_z$$ always has the sign of $$m$$. The in-plane part $$(-vk_y,vk_x)$$ is $$\mathbf k$$ rotated by $$90^\circ$$, so one loop around a circle of constant $$\lvert\mathbf k\rvert$$ is one loop around a circle of latitude. Together, the whole infinite plane maps onto the cap from the pole down to the equator, **exactly one hemisphere**, with solid angle $$2\pi$$ (Fig. 1).

![Map from the k-plane to the Bloch sphere](/assets/img/posts/chern-altermagnet/dhat-hemisphere.svg)
*Figure 1. Circles of constant $$\lvert\mathbf k\rvert$$ map onto circles of latitude. The centre $$k=0$$ maps to the pole $$\operatorname{sgn}(m)\hat z$$ and $$k\to\infty$$ approaches the equator, so the image is one hemisphere.*

**Doing the integral.** With $$\partial_{k_x}\mathbf d=(0,v,0)$$ and $$\partial_{k_y}\mathbf d=(-v,0,0)$$, the cross product is $$(0,0,v^2)$$ and

$$
\hat{\mathbf d}\cdot\left(\partial_{k_x}\hat{\mathbf d}\times\partial_{k_y}\hat{\mathbf d}\right)
=\frac{\mathbf d\cdot(\partial_{k_x}\mathbf d\times\partial_{k_y}\mathbf d)}{\lvert\mathbf d\rvert^3}
=\frac{mv^2}{(v^2k^2+m^2)^{3/2}} .
$$

Integrating in polar coordinates,

$$
\int d^2k\,\frac{mv^2}{(v^2k^2+m^2)^{3/2}}
=2\pi mv^2\int_0^\infty\frac{k\,dk}{(v^2k^2+m^2)^{3/2}}
=2\pi mv^2\cdot\frac{1}{v^2\lvert m\rvert}=2\pi\operatorname{sgn}(m),
$$

so that

$$
\sigma_{xy}=\frac{e^2}{h}\cdot\frac{1}{4\pi}\cdot2\pi\operatorname{sgn}(m)=\operatorname{sgn}(m)\,\frac{e^2}{2h}.
$$

Two features stand out. The sign comes from $$m$$ in the integrand: for $$m<0$$ the southern hemisphere is swept with the opposite orientation. The size $$\lvert m\rvert$$ drops out: a larger gap spreads the Berry curvature over a wider region ($$k\sim\lvert m\rvert/v$$) but lowers its peak, keeping the total fixed. This is why the surface response is "half-quantized" and why only the direction of the magnetization matters [[3]](#ref-3).

**Why the plane cannot give an integer.** An integer wrapping number needs a closed surface mapped onto the sphere. One way to close the plane $$\mathbb R^2$$ is the **one-point compactification**: the whole rim at infinity is glued into a single point. That gluing is allowed only if $$\hat{\mathbf d}$$ approaches a single value in every direction. Writing $$\mathbf k=k(\cos\phi,\sin\phi)$$,

$$
\hat{\mathbf d}\;\xrightarrow{\;k\to\infty\;}\;(-\sin\phi,\;\cos\phi,\;0),
$$

which depends on the direction $$\phi$$ (Fig. 2). Walking outward along different rays ends at different points of the equator, so the rim maps onto a whole circle rather than one point. The map tears at the glued point, and an integer degree is not defined. The integral still converges, to $$\pm\tfrac12$$, but it no longer counts whole wraps.

![Direction-dependent limit of d-hat at large k](/assets/img/posts/chern-altermagnet/dhat-limit-infinity.svg)
*Figure 2. Four rays in the $$k$$-plane (left) end at four different points of the equator (right, upper hemisphere seen from above). The rim at infinity maps onto the whole equator, leaving the image with an open boundary.*

## 3. How is a 2D crystal different from the surface of a 3D TI?

Near the Dirac point the two cases are described by exactly the same Hamiltonian. The difference is global: it concerns what happens away from the cone and where the "other half" of the Chern number lives.

**The continuum model is a zoom-in.** The surface states of a TI are interesting only inside the bulk gap, a small window around the surface Dirac point $$\bar\Gamma$$. Expanding the true surface Hamiltonian near $$\bar\Gamma$$ to linear order gives $$H_\text{surf}$$, which is accurate only for small $$k$$. Extending it to $$k\to\infty$$ is a mathematical convenience. In the real material the cone merges into the bulk conduction and valence bands (Fig. 3, left). Since the Berry curvature of the cone decays as $$1/k^3$$, the region near $$\bar\Gamma$$ dominates and the $$\pm\tfrac12$$ is a reliable answer to a narrow question: how much Hall response comes from the neighbourhood of one cone.

**What the "full evaluation" contains.** A Chern number is a sum over all occupied bands across the entire Brillouin zone [[1]](#ref-1):

$$
C=\frac{1}{2\pi}\sum_{n\,\in\,\text{occ}}\int_\text{BZ}\Omega_n(\mathbf k)\,d^2k\;\in\;\mathbb Z .
$$

The continuum model leaves out two contributions: the large-$$k$$ region, where the states belong to bulk-like bands, and the partner cones that must exist elsewhere. Adding a lattice-like correction $$-Bk^2$$ to the mass makes the first point explicit,

$$
H=v\left(k_x\sigma_y-k_y\sigma_x\right)+\left(m-Bk^2\right)\sigma_z .
$$

Now $$\hat d_z$$ starts at $$\operatorname{sgn}(m)$$ at $$k=0$$ and ends at $$-\operatorname{sgn}(B)$$ for $$k\to\infty$$, in every direction. If $$m$$ and $$B$$ share a sign, $$\hat{\mathbf d}$$ runs from one pole to the other and covers the whole sphere (Fig. 3, right); otherwise it leaves the pole and comes back, covering nothing on net. In compact form,

$$
C=\tfrac12\left[\operatorname{sgn}(m)+\operatorname{sgn}(B)\right],
$$

where the first half comes from near $$k=0$$ (the Dirac cone) and the second from the high-$$k$$ part of the bands.

![Continuum cone versus lattice](/assets/img/posts/chern-altermagnet/surface-cone-vs-lattice.svg)
*Figure 3. Left: in a TI film the gapped surface cone (orange) lives inside the bulk gap and merges into the bulk bands; the continuum model is accurate only inside the dashed box. Right: with the mass $$m-Bk^2$$, $$\hat{\mathbf d}$$ runs from one pole to the other and the sphere is covered once.*

**A genuine 2D lattice.** On a lattice, $$H(\mathbf k)$$ must be periodic and is built from $$\sin k$$ and $$\cos k$$. The simplest example is the Qi–Wu–Zhang model [[7]](#ref-7), discussed in detail in Section 5. Near $$\mathbf k=0$$, with $$\sin k\approx k$$ and $$\cos k\approx1-k^2/2$$, it reduces to the Dirac form plus the $$Bk^2$$ correction. But $$\sin k$$ vanishes at both $$k=0$$ and $$k=\pi$$, so Dirac points appear at all four points $$\Gamma=(0,0)$$, $$X=(\pi,0)$$, $$Y=(0,\pi)$$ and $$M=(\pi,\pi)$$, each with its own mass $$m_i$$ and handedness $$\chi_i=\pm1$$. In the parametrization of Section 5 ($$m_i=d_z$$ at each point):

| Point | Mass $$m_i$$ | Handedness $$\chi_i$$ | $$\tfrac12\chi_i\operatorname{sgn}(m_i)$$ for $$-2<u<0$$ |
|---|---|---|---|
| $$\Gamma$$ | $$u+2$$ | $$+1$$ | $$+\tfrac12$$ |
| $$X$$ | $$u$$ | $$-1$$ | $$+\tfrac12$$ |
| $$Y$$ | $$u$$ | $$-1$$ | $$+\tfrac12$$ |
| $$M$$ | $$u-2$$ | $$+1$$ | $$-\tfrac12$$ |

$$
C=\tfrac12\sum_i\chi_i\operatorname{sgn}(m_i)=\tfrac12(1+1+1-1)=1 .
$$

Every cone still gives a half, but the periodic lattice always groups them so that they add up to an integer. This is the **fermion doubling** theorem at work [[6]](#ref-6): in a 2D crystal, the partners of a Dirac cone live in the same Brillouin zone.

**The TI surface has no lattice form of its own.** A surface state decays into the bulk as $$e^{-z/\xi(\mathbf k)}$$. As $$\lvert\mathbf k\rvert$$ grows, $$\xi$$ grows, and at the bulk band edge the state dissolves into the bulk continuum; the surface band simply ends. It never runs around the surface Brillouin zone as a closed band, so no doubler has to appear on the same surface. The doubling theorem still holds for the whole film, which is a genuine 2D lattice: there the partner cone sits on the opposite surface, at the same $$\mathbf k$$ but separated in real space by the insulating bulk (Fig. 4),

$$
C_\text{slab}=\tfrac12\operatorname{sgn}(m_\text{top})+\tfrac12\operatorname{sgn}(m_\text{bottom})\;\in\;\{+1,0,-1\}.
$$

Parallel magnetizations give the quantum anomalous Hall state and antiparallel ones give the axion insulator with zero Hall plateau. The nontrivial bulk ($$\mathbb Z_2$$ or $$\theta=\pi$$) is what forces exactly one cone onto each surface [[3]](#ref-3), [[5]](#ref-5).

![Where the half Chern numbers live](/assets/img/posts/chern-altermagnet/halves-crystal-vs-film.svg)
*Figure 4. Left: in a 2D crystal the four half contributions sit in one Brillouin zone and always add to an integer. Right: in a TI film the two halves sit on opposite surfaces, and only the film as a whole is constrained to an integer.*

| | 2D crystal | Surface of a 3D TI |
|---|---|---|
| Near the cone | $$v(k_x\sigma_y-k_y\sigma_x)+m\sigma_z$$ | the same |
| Periodic $$H(\mathbf k)$$ of its own | yes, built from $$\sin k$$ and $$\cos k$$ | no; the surface band ends in the bulk continuum |
| Where the other half lives | other cones in the same zone | the opposite surface |
| What can be measured | only the integer total | each surface separately (local probes), film total still an integer |

The $$\tfrac12$$ is the same quantity in both cases. A 2D crystal packs its halves together where they cannot be separated, while a 3D TI spreads them onto two surfaces that are physically apart. That separation is the reason a half-quantized surface Hall response has meaning only for a 3D topological bulk.

## 4. What does this mean for altermagnets?

An ordinary altermagnet has a topologically trivial bulk and is in practice almost always a metal. Its anomalous Hall effect (AHE) is real, and its sign follows $$\mathbf L$$, but its size is whatever the Berry curvature of the occupied states adds up to [[2]](#ref-2), [[9]](#ref-9), [[10]](#ref-10):

$$
\sigma_{xy}=-\frac{e^2}{\hbar}\sum_n\int\frac{d^3k}{(2\pi)^3}\,f_n(\mathbf k)\,\Omega^z_n(\mathbf k).
$$

What really prevents quantization is the **Fermi surface**, not only the trivial topology. In a metal, $$f_n(\mathbf k)$$ cuts bands partway through, so the integral does not run over closed bands and cannot be a whole number (Section 5 shows this explicitly). For the same reason many topological altermagnets do not show a quantized AHE either. Note also that an ordinary altermagnet has no surface Dirac cone to begin with, so the massive-Dirac argument of Section 2 applies to it only if such a cone happens to be present.

A convenient way to sort the cases is to ask two questions in order: is the Fermi level inside a bulk gap, and if so, which invariant is nontrivial (Fig. 5)? We call the metallic and semimetallic branch **type A** and the insulating branch **type B**.

![Decision tree for altermagnetic Hall responses](/assets/img/posts/chern-altermagnet/am-hall-decision-tree.svg)
*Figure 5. Type A (metals and semimetals) shows Berry-curvature AHE without quantization; type B (bulk insulators) can quantize, in a way set by the nontrivial invariant.*

### 4.1 Type A: Weyl and nodal-line altermagnets

> **Weyl altermagnets (CrSb).** The topology lives in protected band crossings. Each Weyl node is a source or sink of Berry curvature, with charge $$\chi=\pm1$$. The protected features are the nodes and the spin-polarized Fermi arcs, not a quantized Hall value. Weyl nodes can boost the AHE: in an idealized Weyl semimetal with $$E_F$$ at the nodes, $$\sigma_{xy}\approx\frac{e^2}{h}\frac{\Delta k}{2\pi}$$ for one pair separated by $$\Delta k$$. But that depends on the node separation, so it is not a universal quantized number [[11]](#ref-11), [[12]](#ref-12), [[13]](#ref-13).

Both Weyl nodes and nodal lines rest on one idea: Berry curvature acts like a magnetic field in momentum space, and band crossings are where it comes from. A Weyl node is a point "charge" of that field. A nodal line is more like a current-carrying wire, which is why it behaves differently.

**A Weyl node is a monopole.** Near a node, the Hamiltonian is the 3D version of the Dirac cone,

$$
H_\text{W}(\mathbf q)=\chi\,v\,\mathbf q\cdot\boldsymbol\sigma,\qquad \mathbf q=\mathbf k-\mathbf k_\text{node},
$$

so $$\mathbf d=\chi v\mathbf q$$ points straight away from the node (or toward it for $$\chi=-1$$). The Berry curvature is radial, like the field of a point charge, and Gauss's law applies [[11]](#ref-11):

$$
\boldsymbol\Omega(\mathbf q)=\chi\,\frac{\hat{\mathbf q}}{2q^2},\qquad
\frac{1}{2\pi}\oint_{\text{sphere around node}}\boldsymbol\Omega\cdot d\mathbf S=\chi .
$$

**Why the AHE scales with the node separation.** Cut the 3D Brillouin zone into 2D slices at fixed $$k_z$$. Each slice is a closed torus and, with $$E_F$$ at the nodes, a gapped 2D system with an integer $$C(k_z)$$. That number changes only where a slice crosses a node, and then by $$\chi$$ (Fig. 6). The crystal behaves like a stack of quantum anomalous Hall layers, but only for the slices between the nodes [[12]](#ref-12):

$$
\sigma_{xy}=\frac{e^2}{h}\int\frac{dk_z}{2\pi}\,C(k_z)=\frac{e^2}{h}\,\frac{\Delta k}{2\pi}.
$$

Each slice is perfectly quantized, but the number of slices that count is set by $$\Delta k$$, which depends on exchange, spin–orbit coupling, strain and doping. Real materials such as CrSb have nodes only near $$E_F$$ and additional Fermi pockets, which add their own non-quantized contribution. The **Fermi arcs** are the surface view of the same slicing: every $$C=1$$ slice is a 2D Chern insulator with one edge state, and lined up across the slices those edge states form an arc between the projections of the two nodes. In an altermagnet, the two bands that cross have the same spin, so the arc is spin-polarized. This is the sense of "chiral and spin-polarized surface states" in CrSb [[13]](#ref-13).

![Weyl pair and kz slices](/assets/img/posts/chern-altermagnet/weyl-pair-slices.svg)
*Figure 6. A source ($$\chi=+1$$) and a sink ($$\chi=-1$$) on the $$k_z$$ axis. Slices between them have $$C=1$$, slices outside have $$C=0$$.*

**Why many nodes can still give zero AHE.** With more than one pair, the Hall vector measures the "dipole moment" of the Weyl charges (for $$E_F$$ at the nodes, up to a sign convention):

$$
h_l=\frac{e^2}{h}\,\frac{1}{2\pi}\sum_i\chi_i\,k_{i,l}.
$$

For one pair at $$k_z=\pm\Delta k/2$$, $$\sum_i\chi_ik_{i,z}=\Delta k$$, consistent with the formula above. Crystal and magnetic symmetries create copies of every node, and if the copies come in mirror-image pairs with opposite dipoles, the sum vanishes (Fig. 7, left). Whether the dipoles add or cancel is decided by the magnetic space group, which in an altermagnet depends on the direction of $$\mathbf L$$ [[9]](#ref-9), [[10]](#ref-10).

**Nodal lines.** In a mirror-invariant plane (for example $$k_z=0$$ or $$k_z=\pi$$), every Bloch state is also an eigenstate of the mirror $$M_z$$ with eigenvalue $$\pm i$$. Two bands with different mirror eigenvalues cannot hybridize, so they are free to cross, and in a 2D plane two crossing bands generically meet along a curve: the nodal loop, protected as long as the mirror survives [[14]](#ref-14), [[16]](#ref-16). In the minimal altermagnet models of Antonenko et al., the crossing exists for $$\lvert JN/4t_d\rvert<1$$, so temperature (through $$N$$) and strain (through $$t_d$$) can switch it on and off [[14]](#ref-14); Cr$$_7$$Se$$_8$$ shows mirror-protected nodal loops in the $$k_z=0$$ plane [[15]](#ref-15). Around a nodal line, the Berry curvature circulates around the line, like the magnetic field around a wire (Fig. 7, right). The loop carries a Berry phase or a mirror-Chern label but no net charge $$\chi$$, so there is no Weyl dipole to produce a Hall vector. The same mirror can also force Hall components to vanish; in the models of Ref. [[14]](#ref-14), out-of-plane moments forbid the AHE altogether. If the moment direction removes the mirror, spin–orbit coupling gaps the line, and the small gap concentrates Berry curvature in that region, just as a small $$\lvert m\rvert$$ concentrated it for the massive Dirac cone. The AHE can then be strongly enhanced, but the system is still a metal and the value is not quantized.

![Weyl dipoles and a nodal loop](/assets/img/posts/chern-altermagnet/weyl-dipole-nodal-loop.svg)
*Figure 7. Left: two Weyl pairs whose dipoles point in opposite directions give zero net AHE. Right: a nodal loop in a mirror plane, around which the Berry curvature circulates without a point charge.*

:::info
**Drumhead surface states.** First, recall that a **nodal loop** is a closed loop in momentum space along which two bulk energy bands cross.

Now imagine cutting the crystal to create a surface.

- The bulk electrons can move along all three directions, described by $$(k_x,k_y,k_z)$$.
- The surface electrons are confined near the surface and are described by $$(k_x,k_y)$$.

When we project the bulk nodal loop onto the surface Brillouin zone, it forms a closed boundary.

### Why do surface states appear inside the loop?

For each fixed $$(k_x,k_y)$$, we can think of the crystal as a one-dimensional atomic chain extending from the surface into the bulk.

Depending on where we choose $$(k_x,k_y)$$, this chain has different topological properties.

| Position | 1D chain | Surface state |
|:---|:---|:---|
| Outside the loop | Topologically trivial | Absent |
| On the loop | Gap closes | Merges with bulk |
| Inside the loop | Topologically nontrivial | Present |

This describes the idealized SSH-like model. A topologically nontrivial chain supports an electronic state localized at its end, which is precisely the crystal surface.

**Putting all these surface states together, they fill the interior of the projected nodal loop, just like the membrane stretched across the rim of a drum.** Hence the name *drumhead surface states*. The band is nearly flat, with residual dispersion from terms that break particle–hole symmetry, so it carries a large density of states that makes it a natural place for interaction effects [[16]](#ref-16), [[17]](#ref-17). In an altermagnet the two crossing bands have the same spin, so the drumhead states can be spin-polarized.
:::

| | Weyl node | Nodal line |
|---|---|---|
| Shape of the crossing | point in 3D | closed loop in a mirror plane |
| Berry curvature | radial, like a point charge ($$\chi=\pm1$$) | circulates around the line, no net charge |
| Protection | none needed locally; nodes annihilate only in pairs of opposite $$\chi$$ | the mirror (different eigenvalues) |
| Surface signature | Fermi arcs | drumhead states |
| AHE | proportional to the Weyl dipole; can cancel by symmetry; not quantized | none directly; enhanced when spin–orbit coupling gaps the line; not quantized |

The nodal line is the more fragile of the two. A Weyl node survives any small perturbation, because it can only disappear by meeting a partner of opposite $$\chi$$. A nodal line depends on a mirror, so local mirror-breaking distortions (vacancies, tilts, domain walls) can gap it locally, which makes it a natural target for local-structure studies.

### 4.2 Type B: altermagnetic topological insulators

Only with the Fermi level inside a bulk gap does quantization appear, and the same two-band reasoning as in Sections 1–3 applies. Which response is quantized depends on the nontrivial invariant:

- **Altermagnetic Chern insulator.** $$\sigma_{xy}=C\,e^2/h$$, a quantum anomalous Hall effect with zero net magnetization. Since $$C(-\mathbf L)=-C(\mathbf L)$$, the sign of the Néel vector would be read as a quantized, dissipationless signal. To our knowledge this has not yet been realized.
- **Altermagnetic mirror Chern insulator.** The total $$C=0$$, so the charge Hall response vanishes, while a mirror Chern number $$C_M\neq0$$ gives a quantized spin Hall response, as long as the mirror holds and spin mixing is weak. This is the 2D case of Antonenko et al. [[14]](#ref-14) and the prediction for Fe$$_2$$Te$$_2$$O [[18]](#ref-18).
- **Altermagnetic axion insulator.** An inversion-protected $$\theta=\pi$$ gives zero bulk Hall response and $$\pm e^2/2h$$ on each gapped surface, with the film total $$e^2/h$$ or $$0$$, exactly as in Section 3 [[3]](#ref-3).

| System | AHE exists? | Quantized? | What topology protects |
|---|---|---|---|
| Ordinary metallic altermagnet | if symmetry allows | no | nothing; the sign follows $$\mathbf L$$ |
| Weyl or nodal-line altermagnet | if symmetry allows; often enhanced | no | crossings, Fermi arcs, surface states |
| Altermagnetic Chern insulator | yes | $$C\,e^2/h$$ | Chern number |
| Altermagnetic mirror Chern insulator | charge: no | spin Hall only | mirror Chern number (needs the mirror) |
| Altermagnetic axion insulator | bulk: no | $$\pm e^2/2h$$ per surface | $$\theta=\pi$$ (needs inversion or similar) |

The type-B invariants beyond the plain Chern number are crystalline, so their quantization is only as good as the mirror or inversion that protects them in the real, locally distorted material.

## 5. A two-band lattice model to play with

To see the statements above at work, we use the two-band Chern lattice model of Qi, Wu and Zhang [[7]](#ref-7) (lattice constant $$a=1$$, hopping $$t=1$$), a close relative of the Haldane model [[8]](#ref-8):

$$
\begin{align}
H(\mathbf k)
&=\sin k_x\,\sigma_x+\sin k_y\,\sigma_y+\left(u+\cos k_x+\cos k_y\right)\sigma_z\\
&=\begin{pmatrix} d_z & \sin k_x-i\sin k_y\\[2pt] \sin k_x+i\sin k_y & -d_z\end{pmatrix}.
\end{align}
$$

with $$d_z=u+\cos k_x+\cos k_y$$. In real space this is a square lattice with two orbitals per site, an on-site term $$u\,\sigma_z$$ and nearest-neighbour hoppings that mix the orbitals,

$$
H=\sum_{\mathbf r}\left[c^\dagger_{\mathbf r+\hat x}\,\frac{\sigma_z+i\sigma_x}{2}\,c_{\mathbf r}+c^\dagger_{\mathbf r+\hat y}\,\frac{\sigma_z+i\sigma_y}{2}\,c_{\mathbf r}+\text{h.c.}\right]+u\sum_{\mathbf r}c^\dagger_{\mathbf r}\sigma_zc_{\mathbf r},
$$

using $$c_{\mathbf r}=N^{-1/2}\sum_{\mathbf k}e^{i\mathbf k\cdot\mathbf r}c_{\mathbf k}$$. The bands are $$E_\pm=\pm\lvert\mathbf d\rvert$$. The lower band has $$C=\pm1$$ for $$0<\lvert u\rvert<2$$, with the sign flipping at $$u=0$$, and $$C=0$$ for $$\lvert u\rvert>2$$; the gap closes at $$u=0,\pm2$$.

The interactive figure below computes, on a $$100\times100$$ $$k$$-grid,

$$
\sigma_{xy}=\frac{e^2}{h}\,\frac{1}{2\pi}\sum_{n=\pm}\int_\text{BZ}f_n(\mathbf k)\,\Omega_n(\mathbf k)\,d^2k,\qquad f_n=\theta(E_F-E_n),
$$

together with the band structure and the occupied states of the band that the Fermi level cuts.

<figure markdown="0" style="margin: 0 0 1rem;">
<iframe src="/assets/img/posts/chern-altermagnet/qwz-interactive.html" title="Two-band Chern lattice model: bands, Berry curvature and Hall conductivity" width="100%" height="800" style="display:block;border:none;" loading="lazy"></iframe>
<figcaption style="margin-top:-10rem;font-style:italic;">Figure 8. Interactive two-band model. Top left: bands along $\Gamma$–X–M–$\Gamma$, with occupied states drawn thick. Top right: occupied states in the Brillouin zone, coloured by the sign of the Berry curvature. Bottom: $\sigma_{xy}$ versus $E_F$.</figcaption>
</figure>

A few things to look at:

1. **$$E_F=0$$ (in the gap).** The lower band is completely full, the whole map is coloured, and $$\sigma_{xy}$$ sits exactly on an integer ($$\lvert C\rvert=1$$ for $$u=-1$$). Moving $$E_F$$ anywhere inside the gap does not change it. This plateau is what quantization means.
2. **$$E_F$$ inside the lower band (between $$-1$$ and $$-3$$ for $$u=-1$$).** The map develops a hole whose edge is the Fermi surface, and $$\sigma_{xy}$$ changes smoothly with $$E_F$$.
3. **$$E_F$$ inside the upper band.** The partly filled upper band adds curvature of the opposite sign, and $$\sigma_{xy}$$ returns to $$0$$ once both bands are full ($$C+(-C)=0$$).
4. **Changing $$u$$.** For $$\lvert u\rvert>2$$ the plateau sits at $$0$$, but $$\sigma_{xy}$$ is still nonzero once $$E_F$$ enters a band. A trivial metal can have an AHE, which is the situation of an ordinary altermagnet in miniature.

The Fermi surface breaks the integer for the same reason a single Dirac cone gives a half. An integer Chern number counts wraps of the sphere and needs a closed domain, the full torus. In a metal the occupied part of a band is a patch of the torus with an edge (the Fermi surface), and its image on the sphere is a patch with an edge, whose area divided by $$4\pi$$ can be any number.

**What the colours in the map mean.** Each pixel is one $$\mathbf k$$-point; purple is $$\Omega>0$$ and orange is $$\Omega<0$$ (in the convention where the full lower band gives $$C=+1$$), and darker means larger $$\lvert\Omega\rvert$$ on a square-root scale (Fig. 9). The axes run from $$-\pi$$ to $$\pi$$, so $$\Gamma$$ is at the centre, X and Y at the edge midpoints and M at the corners. The purple cross is set by the gap: along $$k_y=0$$ at $$u=-1$$,

$$
\lvert\mathbf d\rvert^2=\sin^2k_x+0+\cos^2k_x=1,
$$

and likewise along $$k_x=0$$, so these two lines are where the gap is smallest and the curvature piles up. At M, $$\mathbf d=(0,0,u-2)=(0,0,-3)$$: the gap is large and $$d_z$$ has the opposite sign from $$\Gamma$$, so the curvature is weak and negative. Roughly, $$\Gamma$$, X and Y each contribute $$+\tfrac12$$ and M contributes $$-\tfrac12$$, the bookkeeping of Section 3.

<figure markdown="0" style="margin: 0 0 1rem;">
<img src="/assets/img/posts/chern-altermagnet/berry-curvature-map.svg" alt="Berry curvature map" style="display:block;width:100%;">
<figcaption style="margin-top:0.25rem;font-style:italic;">Figure 9. Berry curvature of the lower band at $u=-1$ on a square-root colour scale. The cross through $\Gamma$, X and Y marks the smallest gap; the corners (M) carry weak curvature of the opposite sign.</figcaption>
</figure>

This also explains the shape of the $$\sigma_{xy}(E_F)$$ curve. Lowering $$E_F$$ below $$-1$$ first empties the top of the lower band, which is exactly the purple cross, so $$\sigma_{xy}$$ drops steeply. In the middle of the band mostly orange states remain, and the curve dips slightly below zero, before returning to $$0$$ when the last states near M empty out at $$E_F=-3$$.

## 6. Basis states, eigenstates, weights and unmixed energies

Before using the model to discuss the trivial case, it helps to be precise about four terms that appear below: basis state, eigenstate, weight and unmixed energy. They all describe the same occupied eigenstate, seen through the basis in which $$H$$ is written.

**Basis states versus eigenstates.** $$H(\mathbf k)$$ is a $$2\times2$$ matrix, and its rows and columns refer to two fixed states, the **basis**:

$$
\lvert A\rangle=\begin{pmatrix}1\\0\end{pmatrix},\qquad \lvert B\rangle=\begin{pmatrix}0\\1\end{pmatrix}.
$$

Physically, they are the two degrees of freedom the model is built from: spin up and spin down for the TI surface of Section 2, two orbitals per site (for example s-like and p-like, as in HgTe [[5]](#ref-5)) for the lattice model of Section 5, or the two sublattices in graphene. We call them basis states A and B, or orbitals A and B when the basis is made of orbitals. (The plain letter A labels a basis state; the bold $$\mathbf A$$ below is the Berry connection.) They are the same at every $$\mathbf k$$. The **eigenstate** obtained by diagonalising $$H(\mathbf k)$$ is a $$\mathbf k$$-dependent mixture of them,

$$
\lvert u_-(\mathbf k)\rangle=\begin{pmatrix}\alpha(\mathbf k)\\ \beta(\mathbf k)\end{pmatrix}=\alpha(\mathbf k)\lvert A\rangle+\beta(\mathbf k)\lvert B\rangle,\qquad \lvert\alpha\rvert^2+\lvert\beta\rvert^2=1 .
$$

The basis states are fixed axes, and the eigenstate is an arrow that turns between them as $$\mathbf k$$ moves (Fig. 10). An eigenstate is therefore not an orbital: it is a combination of orbitals. The Berry curvature is computed from the eigenstate, and in practice from its components:

$$
\mathbf A(\mathbf k)=i\langle u_-\vert\nabla_{\mathbf k}u_-\rangle=i\left(\alpha^*\nabla_{\mathbf k}\alpha+\beta^*\nabla_{\mathbf k}\beta\right),\qquad \Omega=\nabla_{\mathbf k}\times\mathbf A .
$$

![Basis states versus the eigenstate](/assets/img/posts/chern-altermagnet/basis-vs-eigenstate.svg)
*Figure 10. Left: the two basis states are fixed axes; the occupied eigenstate at $$u=-1$$ turns from pure A at X, through an equal mixture on the band-inversion loop, to pure B at $$\Gamma$$ (magnitudes of the components shown). Right: how the components enter the Berry calculation.*

**Eigenvalues and eigenvectors.** From $$\det(H-E\,\mathbb 1)=E^2-d_x^2-d_y^2-d_z^2=0$$,

$$
E_\pm(\mathbf k)=\pm\sqrt{\sin^2k_x+\sin^2k_y+\left(u+\cos k_x+\cos k_y\right)^2}=\pm\lvert\mathbf d(\mathbf k)\rvert .
$$

Writing $$\hat{\mathbf d}=(\sin\theta\cos\phi,\;\sin\theta\sin\phi,\;\cos\theta)$$, one solution for the lower band is

$$
\lvert u_-\rangle=\begin{pmatrix}\sin\frac\theta2\\[2pt]-e^{i\phi}\cos\frac\theta2\end{pmatrix},
$$

which can be checked directly with $$\hat{\mathbf d}\cdot\boldsymbol\sigma\,\lvert u_-\rangle=-\lvert u_-\rangle$$.

**Why the basis enters the Berry calculation.** An eigenstate is defined only up to an overall phase: if $$\lvert u_-\rangle$$ solves $$H\lvert u_-\rangle=E_-\lvert u_-\rangle$$, so does $$e^{i\chi(\mathbf k)}\lvert u_-\rangle$$ for any $$\chi(\mathbf k)$$. Under this change $$\Omega$$ stays the same (it is gauge invariant), while $$\mathbf A\to\mathbf A-\nabla_{\mathbf k}\chi$$. To evaluate $$\mathbf A$$ at all, the phase has to be fixed at every $$\mathbf k$$, and the simplest way is to make one component real and positive. Making $$\alpha$$ real gives the solution above ("form A"); making $$\beta$$ real gives a second one ("form B", Section 8). Dividing out the phase of a component is impossible where that component is zero, since zero has no phase. Whether one smooth choice exists over the whole Brillouin zone is exactly what the Chern number decides [[19]](#ref-19).

**Weight.** The weight of basis state A in the occupied state is $$\lvert\alpha\rvert^2=\lvert\langle A\vert u_-\rangle\rvert^2$$, the probability of finding the electron in A; the weight of B is $$\lvert\beta\rvert^2$$, and the two add up to 1. This is the same quantity that orbital-projected ("fat") band plots show in DFT, for example with PyProcar [[21]](#ref-21). For the eigenvector above,

$$
\text{weight of A}=\sin^2\frac\theta2=\frac{1-\cos\theta}{2}=\frac12\left(1-\frac{d_z}{\lvert\mathbf d\rvert}\right),\qquad \text{weight of B}=\cos^2\frac\theta2 .
$$

The phase $$e^{i\phi}$$ drops out, so the weight depends only on how high $$\hat{\mathbf d}$$ sits on the Bloch sphere, not on its azimuth (Fig. 11). Along $$\Gamma$$–X–M–$$\Gamma$$, the weight of A is a fat-band plot of orbital A for the occupied band (Fig. 12): for $$u=-2.5$$ it never drops below about 0.86, while for $$u=-1$$ it vanishes at $$\Gamma$$, where the occupied state is purely B.

![Weight of the basis states](/assets/img/posts/chern-altermagnet/orbital-weight-cases.svg)
*Figure 11. Weight of basis states A and B in the occupied eigenstate at three heights on the Bloch sphere, and where they occur in the Brillouin zone for $$u=-1$$.*

<figure markdown="0" style="margin: 0 0 1rem;">
<img src="/assets/img/posts/chern-altermagnet/orbital-a-weight.svg" alt="Orbital-A weight" style="display:block;width:100%;">
<figcaption style="margin-top:0.25rem;font-style:italic;">Figure 12. Weight of basis state A in the occupied band along $\Gamma$–X–M–$\Gamma$. For $u=-2.5$ it never drops below about 0.86; for $u=-1$ it vanishes at $\Gamma$, where the occupied state is purely B.</figcaption>
</figure>

**Unmixed energies.** The diagonal entries of $$H$$ in this basis,

$$
\begin{align}
H(\mathbf k) & = \begin{pmatrix} H_{AA} & H_{AB}\\ H_{BA} & H_{BB}\end{pmatrix}=\begin{pmatrix} d_z & d_x-i\,d_y\\ d_x+i\,d_y & -d_z\end{pmatrix}\\
\varepsilon_A & \equiv\langle A\vert H\vert A\rangle=d_z,\quad \varepsilon_B\equiv\langle B\vert H\vert B\rangle=-d_z ,
\end{align}
$$

are the energies an electron would have at $$\mathbf k$$ if it were forced to stay in one basis state, i.e. with the mixing term $$H_{AB}=d_x-i\,d_y$$ switched off. They are the two **unmixed (unhybridised) bands**, like the bare s-like and p-like bands of HgTe before hybridisation, and they are expectation values of $$H$$ rather than its eigenvalues. When the basis is made of orbitals they are often called orbital energies. Turning the mixing back on gives

$$
E_\pm=\pm\sqrt{\varepsilon_A^2+\lvert H_{AB}\rvert^2},\qquad E_-\le\min(\varepsilon_A,\varepsilon_B),\quad E_+\ge\max(\varepsilon_A,\varepsilon_B),
$$

so mixing always pushes the levels apart. Where the unmixed bands cross ($$\varepsilon_A=\varepsilon_B$$, i.e. $$d_z=0$$), $$\lvert H_{AB}\rvert$$ keeps the gap open and the eigenvalues avoid the crossing (Fig. 13). Away from the crossing each eigenvalue band follows the nearer unmixed band and takes on its character, so passing through the crossing swaps the character of the lower band. This swap is **band inversion**. Fig. 14 shows the same thing in the lattice model: for $$u=-2.5$$ the unmixed energies never cross, while for $$u=-1$$ they cross on the loop $$\cos k_x+\cos k_y=1$$, and the lower band is mostly B inside the loop and mostly A outside it.

![Avoided crossing](/assets/img/posts/chern-altermagnet/avoided-crossing.svg)
*Figure 13. Along a cut through the band-inversion loop, the unmixed energies (dashed) cross while the eigenvalues (solid) are pushed apart by the mixing, leaving a gap $$2\lvert H_{AB}\rvert$$. The lower band is mostly B on one side and mostly A on the other.*

![Eigenvalues and unmixed energies](/assets/img/posts/chern-altermagnet/eigen-orbital-energies.svg)
*Figure 14. Eigenvalues (solid) and unmixed energies (dashed) along $$\Gamma$$–X–M–$$\Gamma$$. For $$u=-2.5$$ the unmixed energies never cross; for $$u=-1$$ they cross on the band-inversion loop, while the gap stays open.*

In short, the weights say how much of each basis state the eigenstate actually contains, and the unmixed energies say which basis state each band would follow without mixing. Both are views of the same eigenstate, which is what the Berry curvature is built from.

## 7. Why does $$\sigma_{xy}$$ vanish for $$\lvert u\rvert>2$$?

**The mathematical reason.** The Chern number counts how many times $$\hat{\mathbf d}$$ wraps the sphere. To wrap even once, $$\hat{\mathbf d}$$ has to reach both poles, i.e. $$d_z$$ must be positive somewhere and negative somewhere else. Since $$\cos k_x+\cos k_y\in[-2,2]$$,

$$
d_z\in[u-2,\;u+2],\qquad \lvert u\rvert>2\;\Rightarrow\;\operatorname{sgn}d_z(\mathbf k)=\operatorname{sgn}(u)\quad\forall\,\mathbf k .
$$

$$\hat{\mathbf d}$$ stays in one hemisphere, can be smoothly pulled back to a single pole, and the net wrapping is zero.

**The physical reason: no band inversion.** In terms of the unmixed energies of Section 6, $$\varepsilon_A=d_z$$ and $$\varepsilon_B=-d_z$$, with the hopping adding a $$\mathbf k$$-dependent shift of at most $$\pm2$$ to $$u$$. For $$\lvert u\rvert>2$$ the on-site splitting wins everywhere: $$\varepsilon_A$$ and $$\varepsilon_B$$ never cross, the same basis state stays lower at every $$\mathbf k$$, and for $$u<-2$$ the occupied band is mostly A everywhere (Fig. 14, left). Turning the hopping off smoothly leads to isolated atoms without closing the gap, the trivial atomic limit, and isolated atoms carry no Hall current. For $$\lvert u\rvert<2$$ the hopping wins in part of the zone: the unmixed energies cross on the loop $$\cos k_x+\cos k_y=-u$$, and the occupied band switches from mostly A outside the loop to mostly B inside it (Fig. 15). This is the band inversion behind topological insulators in general [[4]](#ref-4), [[5]](#ref-5). The make-up of the occupied band has to twist across that loop, and the twist cannot be undone without closing the gap.

![Band inversion](/assets/img/posts/chern-altermagnet/band-inversion.svg)
*Figure 15. Sign of $$d_z$$ across the Brillouin zone. For $$u=-2.5$$ the occupied band has the same basis-state character everywhere; for $$u=-1$$ a region around $$\Gamma$$ is inverted.*

## 8. Another angle: smooth gauges and twisting

**The eigenvalues alone do not decide.** For $$u<-2$$, $$\lvert d_z\rvert\ge\lvert u\rvert-2$$, so

$$
E_+-E_-=2\lvert\mathbf d\rvert\ge2\lvert d_z\rvert\ge2(\lvert u\rvert-2)>0,
$$

with the bound reached at $$\Gamma$$, where $$\mathbf d=(0,0,u+2)$$. One eigenvalue therefore stays below the other everywhere, with a gap of $$2(\lvert u\rvert-2)$$. The same ordering holds for $$\lvert u\rvert<2$$ as long as $$u\neq0$$, so the eigenvalues alone do not separate the two phases. The unmixed energies and weights of Section 6 do, and the eigenstates make the statement precise.

**Two phase conventions and "twisting".** Fixing the phase by making one component real (Section 6) gives two forms of the same lower-band eigenstate, differing only by $$e^{-i\phi}$$:

$$
\lvert u^{A}_-\rangle=\begin{pmatrix}\sin\frac\theta2\\[2pt]-e^{i\phi}\cos\frac\theta2\end{pmatrix},\qquad
\lvert u^{B}_-\rangle=e^{-i\phi}\,\lvert u^{A}_-\rangle=\begin{pmatrix}e^{-i\phi}\sin\frac\theta2\\[2pt]-\cos\frac\theta2\end{pmatrix}.
$$

"No twist" means one smooth formula, phase included, describes the occupied state over the whole Brillouin zone. "Twist" means no such formula exists, and the Chern number counts how badly every formula has to break [[19]](#ref-19).

Form A makes the A-component $$\sin\frac\theta2$$ real and positive. That is possible wherever this component is nonzero, so form A fails only at the north pole ($$\theta=0$$), where the state is purely B. Form B, by the same logic, fails only at the south pole, where the state is purely A. For $$u<-2$$ the weight of A is always above $$\tfrac12$$ because $$d_z<0$$ everywhere (Fig. 12), so form A's reference component never vanishes and form A is smooth over the whole zone. There is a subtlety: $$\phi$$ is undefined wherever $$(\sin k_x,\sin k_y)=0$$, i.e. at $$\Gamma$$, X, Y and M. For $$u<-2$$ all four sit at the south pole, where $$\cos\frac\theta2=0$$, so the undefined phase multiplies zero and the state $$(1,0)^T$$ is well defined. For $$u=-1$$, $$\Gamma$$ sits at the north pole, $$\mathbf d=(0,0,1)$$: there $$\phi$$ is undefined and multiplies $$\cos\frac\theta2=1$$, a genuine singularity.

For $$u=-1$$ the best one can do is to use form B in the inverted region around $$\Gamma$$ and form A outside. On the boundary loop the two forms differ by $$e^{-i\phi}$$, where $$\phi$$ is the direction of $$(\sin k_x,\sin k_y)\approx(k_x,k_y)$$, which turns once around the loop (Fig. 16). Since $$\mathbf A^B=\mathbf A^A+\nabla\phi$$,

$$
\begin{align}
C & =\frac{1}{2\pi}\left[\int_\text{inside}\nabla\times\mathbf A^B+\int_\text{outside}\nabla\times\mathbf A^A\right]\\
 & =\frac{1}{2\pi}\oint_\text{loop}\left(\mathbf A^B-\mathbf A^A\right)\cdot d\mathbf k\\
 & =\frac{1}{2\pi}\oint_\text{loop}\nabla\phi\cdot d\mathbf k=1
\end{align}
$$

(up to a convention-dependent sign). The twist is this winding of the mismatch phase, and a winding number is automatically an integer that can change only when the gap closes. A belt is a useful everyday picture: a belt buckled flat can always be laid flat, while a belt buckled with one full twist cannot be untwisted without unbuckling it, the analogue of closing the gap.

![Two patches and the phase winding](/assets/img/posts/chern-altermagnet/twist-patches.svg)
*Figure 16. For $$u=-2.5$$ one smooth form covers the whole zone. For $$u=-1$$ two patches are needed, and the mismatch phase $$\phi$$ (arrows) turns once around the patch boundary.*

**Why a smooth formula forces $$C=0$$: Stokes' theorem on a torus.** For a smooth vector field on a region $$S$$, the curl integrated over the inside equals the circulation around the edge,

$$
\int_S\left(\partial_{k_x}A_y-\partial_{k_y}A_x\right)d^2k=\oint_{\partial S}\mathbf A\cdot d\mathbf k .
$$

The Chern number is $$\frac{1}{2\pi}\int\Omega\,d^2k$$ with $$\Omega=\nabla\times\mathbf A$$, so it equals the circulation of the Berry connection around the edge of the Brillouin zone. Drawn as a square, the zone has four sides, but periodicity makes the right side the same set of states as the left side, and the top the same as the bottom:

$$
\oint\mathbf A\cdot d\mathbf k=\int_{-\pi}^{\pi}\left[A_y(\pi,k_y)-A_y(-\pi,k_y)\right]dk_y+\int_{-\pi}^{\pi}\left[A_x(k_x,-\pi)-A_x(k_x,\pi)\right]dk_x .
$$

If $$\mathbf A$$ is smooth and periodic, both brackets vanish: opposite sides are walked in opposite directions with identical values of $$\mathbf A$$, and they cancel (Fig. 17, left). This is what "an edge that does not exist" means: the torus has no boundary, so $$C=0$$. When form A is singular at $$\Gamma$$, Stokes cannot be applied across that point. Cutting out a small disk around $$\Gamma$$ fixes this. The outer square still cancels, but the edge of the hole is a genuine edge,

$$
2\pi C=\int_{\text{BZ}\setminus\text{hole}}\Omega\,d^2k+\int_\text{hole}\Omega\,d^2k\;\longrightarrow\;-\oint_\text{hole}\mathbf A^A\cdot d\mathbf k\quad(\text{hole}\to0),
$$

and since $$\phi$$ turns once around $$\Gamma$$, the circulation is $$\mp2\pi$$ and $$C=\pm1$$ (Fig. 17, right), the same result as the two-patch argument with the inner patch shrunk to a point.

![Stokes on the torus](/assets/img/posts/chern-altermagnet/stokes-torus.svg)
*Figure 17. Left: with one smooth Berry connection, opposite sides of the Brillouin zone cancel and $$C=0$$. Right: a singularity at $$\Gamma$$ forces a hole whose edge carries circulation $$2\pi C$$.*

The same structure appears in electromagnetism. With $$\mathbf B=\nabla\times\mathbf A$$ and $$\mathbf A$$ smooth everywhere, the magnetic flux through any closed surface vanishes by exactly this cancellation. A magnetic monopole gives nonzero flux only because its vector potential cannot be smooth everywhere and needs a Dirac string [[20]](#ref-20). A nonzero Chern number is net Berry flux through the closed Brillouin zone, and it forces every phase convention to break somewhere. Note also that $$C=0$$ does not mean $$\Omega=0$$: for $$u=-2.5$$ the curvature map still shows positive and negative patches; Stokes only constrains their total.

## What to remember

- For a two-band model, the eigenstates are a point $$\hat{\mathbf d}$$ on the Bloch sphere, and the Chern number counts how many times $$\hat{\mathbf d}$$ wraps it.
- A single massive Dirac cone sweeps one hemisphere and gives $$\operatorname{sgn}(m)\,e^2/2h$$. The size of the gap drops out; only the direction of the magnetization matters.
- In a 2D crystal the partners of every cone live in the same Brillouin zone and the halves always add to an integer. In a 3D TI the partner sits on the opposite surface, so each surface can show $$\pm e^2/2h$$ while the film total stays an integer.
- In metals the Fermi surface cuts the bands and quantization is lost, whether or not the bands are topological. Type-A (metallic, Weyl, nodal-line) altermagnets show sign-switchable but non-quantized AHE; type-B (insulating) altermagnets can quantize, in a way fixed by the nontrivial invariant.
- An eigenstate is a $$\mathbf k$$-dependent mixture of fixed basis states (orbitals, spins or sublattices). Its weights and the unmixed (diagonal) energies describe which basis state the occupied band follows; band inversion is a swap of that character.
- For $$\lvert u\rvert>2$$ in the lattice model, $$d_z$$ never changes sign, there is no band inversion, one smooth formula describes the occupied state everywhere, and Stokes' theorem on the boundaryless torus gives $$C=0$$. A nonzero Chern number is exactly the obstruction to such a formula.

> Related posts: [Berry Physics and Anomalous Hall Effect](/2026-09-24-berry_ahe/); [Topological Insulators, the Quantum Spin Hall Effect, and Chern Insulators](/2026-12-18-ti_ash_ci/); [Relativistic and Non-relativistic Spin Splitting](/2026-12-11-spin_splitting/); [From DFT to Tight-Binding Models and Topological Properties](/2026-12-02-dft_to_tb/).

## References

<a id="ref-1"></a>[1] D. J. Thouless, M. Kohmoto, M. P. Nightingale, and M. den Nijs, [Quantized Hall conductance in a two-dimensional periodic potential](https://doi.org/10.1103/PhysRevLett.49.405), Phys. Rev. Lett. **49**, 405 (1982).

<a id="ref-2"></a>[2] D. Xiao, M.-C. Chang, and Q. Niu, [Berry phase effects on electronic properties](https://doi.org/10.1103/RevModPhys.82.1959), Rev. Mod. Phys. **82**, 1959 (2010).

<a id="ref-3"></a>[3] X.-L. Qi, T. L. Hughes, and S.-C. Zhang, [Topological field theory of time-reversal invariant insulators](https://doi.org/10.1103/PhysRevB.78.195424), Phys. Rev. B **78**, 195424 (2008).

<a id="ref-4"></a>[4] M. Z. Hasan and C. L. Kane, [Colloquium: Topological insulators](https://doi.org/10.1103/RevModPhys.82.3045), Rev. Mod. Phys. **82**, 3045 (2010).

<a id="ref-5"></a>[5] X.-L. Qi and S.-C. Zhang, [The quantum spin Hall effect and topological insulators](https://doi.org/10.1063/1.3293411), Phys. Today **63**(1), 33 (2010).

<a id="ref-6"></a>[6] H. B. Nielsen and M. Ninomiya, [Absence of neutrinos on a lattice (I). Proof by homotopy theory](https://doi.org/10.1016/0550-3213%2881%2990361-8), Nucl. Phys. B **185**, 20 (1981).

<a id="ref-7"></a>[7] X.-L. Qi, Y.-S. Wu, and S.-C. Zhang, [Topological quantization of the spin Hall effect in two-dimensional paramagnetic semiconductors](https://doi.org/10.1103/PhysRevB.74.085308), Phys. Rev. B **74**, 085308 (2006).

<a id="ref-8"></a>[8] F. D. M. Haldane, [Model for a quantum Hall effect without Landau levels: Condensed-matter realization of the "parity anomaly"](https://doi.org/10.1103/PhysRevLett.61.2015), Phys. Rev. Lett. **61**, 2015 (1988).

<a id="ref-9"></a>[9] L. Šmejkal, J. Sinova, and T. Jungwirth, [Emerging research landscape of altermagnetism](https://doi.org/10.1103/PhysRevX.12.040501), Phys. Rev. X **12**, 040501 (2022).

<a id="ref-10"></a>[10] C.-C. Wei, E. Lawrence, A. Tran, and H. Ji, [Crystal chemistry and design principles of altermagnets](https://doi.org/10.1021/acsorginorgau.4c00064), ACS Org. Inorg. Au **4**, 604 (2024).

<a id="ref-11"></a>[11] N. P. Armitage, E. J. Mele, and A. Vishwanath, [Weyl and Dirac semimetals in three-dimensional solids](https://doi.org/10.1103/RevModPhys.90.015001), Rev. Mod. Phys. **90**, 015001 (2018).

<a id="ref-12"></a>[12] A. A. Burkov and L. Balents, [Weyl semimetal in a topological insulator multilayer](https://doi.org/10.1103/PhysRevLett.107.127205), Phys. Rev. Lett. **107**, 127205 (2011).

<a id="ref-13"></a>[13] C. Li, M. Hu, Z. Li, *et al.*, [Topological Weyl altermagnetism in CrSb](https://doi.org/10.1038/s42005-025-02232-9), Commun. Phys. **8**, 311 (2025).

<a id="ref-14"></a>[14] D. S. Antonenko, R. M. Fernandes, and J. W. F. Venderbos, [Mirror Chern bands and Weyl nodal loops in altermagnets](https://doi.org/10.1103/PhysRevLett.134.096703), Phys. Rev. Lett. **134**, 096703 (2025).

<a id="ref-15"></a>[15] C.-C. Wei, X. Li, S. Adams, *et al.*, [Symmetry-protected Weyl band crossings in a triangular altermagnet](https://arxiv.org/abs/2606.02527), arXiv:2606.02527 (2026).

<a id="ref-16"></a>[16] A. A. Burkov, M. D. Hook, and L. Balents, [Topological nodal semimetals](https://doi.org/10.1103/PhysRevB.84.235126), Phys. Rev. B **84**, 235126 (2011).

<a id="ref-17"></a>[17] C. Fang, H. Weng, X. Dai, and Z. Fang, [Topological nodal line semimetals](https://doi.org/10.1088/1674-1056/25/11/117106), Chin. Phys. B **25**, 117106 (2016).

<a id="ref-18"></a>[18] R.-W. Zhang *et al.*, [Quantized spin Hall conductivity in altermagnetic Fe$$_2$$Te$$_2$$O with mirror-spin coupling](https://doi.org/10.1103/s9mm-5662), Phys. Rev. B **113**, L161115 (2026).

<a id="ref-19"></a>[19] M. Kohmoto, [Topological invariant and the quantization of the Hall conductance](https://doi.org/10.1016/0003-4916%2885%2990148-4), Ann. Phys. **160**, 343 (1985).

<a id="ref-20"></a>[20] P. A. M. Dirac, [Quantised singularities in the electromagnetic field](https://doi.org/10.1098/rspa.1931.0130), Proc. R. Soc. Lond. A **133**, 60 (1931).

<a id="ref-21"></a>[21] U. Herath, P. Tavadze, X. He, E. Bousquet, S. Singh, F. Muñoz, and A. H. Romero, [PyProcar: A Python library for electronic structure pre/post-processing](https://doi.org/10.1016/j.cpc.2019.107080), Comput. Phys. Commun. **251**, 107080 (2020).
