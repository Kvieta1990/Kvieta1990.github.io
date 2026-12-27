---
layout: post
title: Band crossings in altermagnets, step by step
subtitle: Mirror labels, the d-vector sphere, Chern numbers and why the edge must conduct
tags: [physics]
author: Yuanpeng Zhang
comments: true
use_math: true
---

An altermagnet has two kinds of band crossing. The well-known kind is between a spin-up and a spin-down band, i.e. the nodes of the spin splitting [[1]](#ref-1). The newer kind is between two bands of the *same* spin that live on *opposite sublattices* [[2]](#ref-2). This post follows both kinds through two and three dimensions (2D and 3D), with and without spin-orbit coupling (SOC), and then shows why the same-spin crossing can turn into real topology: a Chern number, quantum spin Hall edge states and Weyl nodal loops. One rule decides almost everything along the way: **two bands can cross only if some symmetry gives them different labels.**

The [earlier post on opposite-spin and same-spin crossings](https://iris2020.net/2026-12-22-altermagnet-topology/) gives the overview. Here the aim is to work through one toy model slowly, stopping at each step that is easy to get lost in. Those stops are collected in the boxes and in the longer detours of Sections 4 to 10.

## 1. The two-sublattice model

An altermagnet has two magnetic sublattices, A and B, with opposite moments. Unlike in an ordinary antiferromagnet, A and B are not copies of each other by a plain translation: their surroundings are rotated by 90°. Because of that, the bands split by spin even though the net magnetization is zero, and the sign of the splitting changes going around $$k$$-space (a "$$d$$-wave" pattern).

**Why it is fine to split into sublattices.** The band structure always belongs to the whole crystal, with all interactions included. "Sublattice" is only a *label* for which site of the unit cell an electron sits on. Bloch's theorem reduces the crystal to one unit cell, and since A and B are not related by a translation, the cell must contain both. A Bloch state therefore has two amplitudes, $$(\psi_A,\psi_B)$$, and the Hamiltonian $$H(\mathbf k)$$ becomes a matrix. The diagonal entries are what an electron feels staying on its own sublattice (on-site energy, plus A→A and B→B hops), and the off-diagonal entries are the hops between A and B. An "A-like band" just means an eigenvector with most of its weight on A, which is the same idea as projecting a band from density functional theory (DFT) onto an atom.

<p align='center'><a href="/assets/img/posts/am_crossing_unit_cell_matrix.png"><img src="/assets/img/posts/am_crossing_unit_cell_matrix.png" width="800" alt="Figure 1"/></a></p>

*Figure 1.* The 2D toy model, with A at the cell corner and B at the cell center. Every hop in the crystal ends up in one of the four matrix entries.

**What $$\tau$$ is.** The symbols $$\tau_x,\tau_y,\tau_z$$ are the Pauli matrices acting on the sublattice label, in the basis $$(\psi_A,\psi_B)$$. They are just shorthand for positions in the 2×2 matrix:

$$\varepsilon_0\tau_0+d_x\tau_x+d_y\tau_y+d_z\tau_z=\begin{pmatrix}\varepsilon_0+d_z & d_x-i\,d_y\\ d_x+i\,d_y & \varepsilon_0-d_z\end{pmatrix}$$

So $$d_z$$ is half the energy difference between A and B, $$d_x$$ is the ordinary (real) A↔B hop, and $$d_y$$ is an A↔B hop that carries a factor $$i$$. The SOC hop turns out to be of this last kind. Real spin uses the same three matrices under the name $$\sigma$$, and the full model is $$\tau\otimes\sigma$$, a 4×4 matrix. Because the A/B label obeys the same algebra as a spin, it is called a *pseudospin*.

**The 2D model.** For one spin $$s=\pm1$$ (↑ or ↓) and no SOC, the model is a Lieb-type lattice with moments $$\pm\mathbf N$$ on A and B:

$$H_s(\mathbf k)=\varepsilon_0+d_x\tau_x+d_z^s\tau_z,\qquad E_\pm=\varepsilon_0\pm\sqrt{d_x^2+(d_z^s)^2}$$

$$\varepsilon_0=-2t_2(\cos k_x+\cos k_y),\qquad d_x=-4t_1\cos\tfrac{k_x}{2}\cos\tfrac{k_y}{2}$$

$$d_z^s=\underbrace{-2t_d(\cos k_x-\cos k_y)}_{D:\ \text{A and B hop differently along }x\text{ and }y}+\underbrace{s\,JN}_{\text{exchange}}$$

Here $$t_d=(t_{2a}-t_{2b})/2$$ is the anisotropic hopping, the "alter" part of the altermagnet, and $$JN$$ is the exchange energy set by the size $$N$$ of the Néel order. The example values used throughout are $$t_1=1$$, $$t_2=0.5$$, $$t_d=2$$.

## 2. Two kinds of crossing

Without SOC, spin ↑ and spin ↓ never mix, so the problem is two separate copies. Each spin has two bands of its own, an A-like one and a B-like one, and there are two different ways for bands to meet.

**Kind 1: the up/down crossing (the usual spin-splitting node).** Spin enters the energy only through $$(d_z^s)^2=(D+sJN)^2$$, so

$$E_\uparrow=E_\downarrow\iff (D+JN)^2=(D-JN)^2\iff D\,JN=0\iff \cos k_x=\cos k_y .$$

That holds on the diagonals $$k_y=\pm k_x$$. These are the $$d$$-wave nodal lines, where each band is spin-degenerate, and they exist for every parameter value. The reason is symmetry: any lattice operation that swaps A and B (here the diagonal mirror) also swaps ↑ and ↓, because A and B carry opposite moments. On the lines that the operation leaves unchanged, ↑ and ↓ must have equal energy. The two never repel, because spin is conserved.

**Kind 2: the same-spin, opposite-sublattice crossing (the new one).** For one spin, the A-like and B-like bands normally repel, because the A↔B hop $$d_x$$ mixes them. They can cross only if $$d_x=0$$ *and* $$d_z^s=0$$ at the same $$\mathbf k$$.

The first condition, $$d_x=0$$, holds only on the zone edge, $$k_x=\pi$$ or $$k_y=\pi$$. Physically, at $$k_y=\pi$$ the hop from A to its upper B neighbor carries a Bloch phase $$+i$$ and the hop to its lower B neighbor carries $$-i$$. They cancel, so A cannot talk to B at all.

<p align='center'><a href="/assets/img/posts/am_crossing_zone_edge_cancel.png"><img src="/assets/img/posts/am_crossing_zone_edge_cancel.png" width="800" alt="Figure 2"/></a></p>

*Figure 2.* Why same-spin bands can cross on the zone edge. Left: the hops up and down cancel. Right: away from the edge A and B mix and a gap opens; on the edge they are pure and cross.

The second condition is $$d_z^s=0$$ on that edge. On the top edge $$k_y=\pi$$,

$$d_z^s=-4t_d\cos^2\tfrac{k_x}{2}+s\,JN=0\quad\Rightarrow\quad\cos^2\tfrac{k_x}{2}=\frac{s\,JN}{4t_d}.$$

The left side is never negative, so only spin ↑ crosses on this edge. On the side edge $$k_x=\pi$$ the sign of the $$t_d$$ term flips and only spin ↓ crosses there. Having ↑ on one edge and ↓ on the edge rotated by 90° is the $$d$$-wave fingerprint. The left side is also at most 1, so the crossings exist only while

$$\left\vert\frac{JN}{4t_d}\right\vert\le 1 .$$

Two conditions in 2D give isolated points, and near each point the energy rises linearly in every direction. These are **Dirac points**.

**Band inversion: what is inverted?** It is the energy *order* of the A-like and B-like bands of one spin. On the M–Y edge, $$E_A-E_B=2d_z^\uparrow$$. At M ($$k_x=\pi$$), $$d_z^\uparrow=JN\gt0$$, so A is on top and exchange wins. At Y ($$k_x=0$$), $$d_z^\uparrow=JN-4t_d\lt0$$, so B is on top and the anisotropic hopping wins. The order flips in between, and since A and B cannot mix on that edge, the bands must cross. The "normal" order is the strong-exchange case ($$JN\gt4t_d$$), where A sits above B everywhere, just as the isolated atoms would order them. The region around Y where B is on top is the **inverted pocket**. (In HgTe it is the same idea with $$s$$- and $$p$$-like bands at Γ.)

{::nomarkdown}{% include am_crossing_pocket.html %}{:/nomarkdown}

*Figure 3.* Interactive. Coral: the A band is on top (normal order). Teal: the B band is on top (inverted pocket). Dots: where the bands actually cross. Along the rest of the dashed curve A and B have equal energy but still mix, so there is no crossing there. The pocket shrinks as the exchange grows and disappears at $$JN=4t_d$$. Spin ↓ looks the same rotated by 90°, with its pocket around X.

The full band structure shows the points moving. At $$N=0$$ the bands touch at the corner M (a quadratic band crossing). A small $$N$$ splits this into Dirac points just off M, which slide toward Y (spin ↑) and X (spin ↓) and annihilate there at

$$N_c=\frac{4t_d}{J}.$$

{::nomarkdown}{% include am_crossing_bands.html %}{:/nomarkdown}

*Figure 4.* Interactive. Band color goes from coral (pure A) to teal (pure B). Filled dots in the zone map: spin-↑ Dirac points; rings: spin-↓ Dirac points. Dashed diagonals: ↑ and ↓ degenerate (kind 1). Parameters $$t_2=0.5t_1$$, $$t_d=2t_1$$.

| | Up/down (Zeeman) node | Same-spin crossing |
|---|---|---|
| What touches | ↑ and ↓ copies of the same band | A-like and B-like bands of one spin |
| Why the bands meet | Forced by the altermagnetic symmetry | Band inversion: exchange vs anisotropic hopping |
| Where | Fixed lines (diagonals) for every parameter | Points on the zone edge that move with $$N$$ |
| Can tuning remove it? | No, while the magnetic symmetry holds | Yes: created at M, annihilated at X/Y at $$N_c$$ |
| Why they do not mix | Spin is conserved | Different mirror labels (next section) |

## 3. The label rule

Two bands repel unless something forbids every term that would couple them. The usual "something" is a symmetry: if band 1 is unchanged by a mirror (label $$+1$$) and band 2 changes sign (label $$-1$$), no symmetric term can connect them. Where such bands meet, they cross.

On the zone edge, the mirror $$M_y$$ ($$y\to-y$$) maps the line $$k_y=\pi$$ onto itself. It leaves A in place (label $$+1$$) and moves B onto the B one cell lower, which at $$k_y=\pi$$ multiplies the Bloch wave by $$e^{i\pi}=-1$$ (label $$-1$$). So the A band and the B band have different labels there. This is the symmetry version of the $$+i/-i$$ cancellation.

**How to read a mirror label.** A label is the number a Bloch state gets multiplied by when the mirror is applied. To find it, write down the Bloch amplitude on each atom, let each atom take the amplitude of its mirror partner, and compare with the original wave. In the 2D model, the A rows sit at $$y=0,\pm1,\ldots$$ (in cells) and the B rows halfway between, at $$y=\pm\tfrac12,\ldots$$. On $$k_y=\pi$$ the amplitude of an atom at height $$y$$ is $$e^{i\pi y}$$.

<p align='center'><a href="/assets/img/posts/am_crossing_mirror_label_a_row.png"><img src="/assets/img/posts/am_crossing_mirror_label_a_row.png" width="800" alt="Figure 5"/></a></p>

*Figure 5.* Why $$M_y$$ gives A the label $$+1$$ and B the label $$-1$$ at $$k_y=\pi$$. Atoms one cell apart always have opposite amplitudes, so the factor is $$e^{i\pi\times(\text{cells between partners})}$$: even for A, odd for B.

At $$k_y=0$$ every amplitude is 1, so A and B both get $$+1$$ and nothing is protected. At a general $$k_y$$ the mirror turns $$k_y$$ into $$-k_y$$, a different state, so there is no label. Only the zone edge separates A from B.

**The 2D labels without SOC.** Spin does not notice the lattice, so the lattice can be reflected while the spins are left alone. Each state then carries two independent labels: a spin label, ↑ or ↓, conserved at every $$\mathbf k$$, and a lattice-mirror label, $$\pm1$$, on mirror-invariant lines. Two states are kept apart if they differ in *either* one. The symmetries of this regime form the **spin group**.

<p align='center'><a href="/assets/img/posts/am_crossing_labels_2d_no_soc.png"><img src="/assets/img/posts/am_crossing_labels_2d_no_soc.png" width="800" alt="Figure 6"/></a></p>

*Figure 6.* Without SOC, every pair of states on the edge differs in at least one label. The Dirac point is protected by the lattice label, and the up/down node by the spin label.

**Does it matter where the mirror line sits?** No. A horizontal mirror must send every row onto a row of the same kind, which works for a line through an A row ($$y=0$$) and for a line through a B row ($$y=\tfrac12$$). A line at, say, $$y=0.3$$ would send atoms into empty space. Repeating the test with the line at $$y=\tfrac12$$, i.e. the mirror $$y\to1-y$$, gives the following.

<p align='center'><a href="/assets/img/posts/am_crossing_mirror_label_b_row.png"><img src="/assets/img/posts/am_crossing_mirror_label_b_row.png" width="800" alt="Figure 7"/></a></p>

*Figure 7.* The same test with the mirror line through the B row. The labels swap, but A and B still differ.

The rule is the same as before: whichever sublattice lies on the mirror line gets $$+1$$, and the one sitting half a cell off it gets $$-1$$. The two mirrors differ only by a one-cell shift, and a shift multiplies *every* Bloch state by the same number:

$$M_y^{(1/2)}=T_{\hat y}\,M_y^{(0)},\qquad T_{\hat y}\to e^{ik_y}=-1\ \text{at}\ k_y=\pi ,$$

so the labels $$(A,B)=(+1,-1)$$ simply become $$(-1,+1)$$.

**Only the difference is physical.** Which band gets $$+1$$ is a convention set by where the line is drawn. That A and B come out *different* does not depend on it, and that difference is what forbids A–B mixing and protects the crossing. The same holds in 3D when the mirror plane is put through the B layer instead of the A layer.

## 4. SOC in 2D

**With SOC the two labels merge into one**

SOC ties spin to motion, so a reflection must also act on the spins. A spin is an axial vector (a tiny current loop), and a mirror keeps the spin component perpendicular to the mirror plane while flipping the components lying in it:

$$M_x:(S_x,-S_y,-S_z),\qquad M_y:(-S_x,S_y,-S_z),\qquad M_z:(-S_x,-S_y,S_z).$$

A twofold rotation $$C_{2x}$$ acts on a spin exactly like $$M_x$$. Only the *combined* label survives, and it is the product

$$\text{label}=(\text{spin factor})\times(\text{lattice factor}),\qquad \text{spin factor}=-i\ \text{for}\ \uparrow,\quad +i\ \text{for}\ \downarrow .$$

**Where does the $$\mp i$$ come from?** The short version: a mirror leaves a spin along its normal pointing the same way, but it multiplies the wavefunction by a phase, and that phase is opposite for ↑ and ↓.

<p align='center'><a href="/assets/img/posts/am_crossing_mirror_spin.png"><img src="/assets/img/posts/am_crossing_mirror_spin.png" width="800" alt="Figure 8"/></a></p>

*Figure 8.* A mirror acting on a spin along its normal. The direction is unchanged (left), but the wavefunction picks up a quarter turn of phase, clockwise for ↑ and counterclockwise for ↓ (right).

It takes two steps. First, a mirror is an inversion plus a 180° rotation. Flipping only $$z$$ is the same as flipping everything, $$(x,y,z)\to(-x,-y,-z)$$, and then rotating by 180° about $$z$$:

$$M_z=C_{2z}\,P .$$

Spin is a kind of angular momentum, like $$\mathbf r\times\mathbf p$$. Inversion flips both $$\mathbf r$$ and $$\mathbf p$$, so their product does not change, and the spin only feels the 180° rotation. Second, rotating a spin-½ by an angle $$\theta$$ about $$z$$ is $$R_z(\theta)=e^{-i\theta\sigma_z/2}$$. The key is the "$$/2$$": a spin-½ picks up phase at half the rotation angle. Setting $$\theta=\pi$$ gives

$$R_z(\pi)=\cos\tfrac\pi2-i\sigma_z\sin\tfrac\pi2=-i\sigma_z=\begin{pmatrix}-i&0\\0&+i\end{pmatrix}$$

and reading off the diagonal gives $$M_z\vert\uparrow\rangle=-i\vert\uparrow\rangle$$ and $$M_z\vert\downarrow\rangle=+i\vert\downarrow\rangle$$. As a check, mirroring twice gives $$(\mp i)^2=-1$$, the usual rule that a 360° rotation gives a spin-½ a minus sign.

:::info
**Two things to watch.** Here ↑ and ↓ mean *along the mirror normal*. A spin lying in the mirror plane gets flipped by the mirror, so it has no single $$\pm i$$ label. Also, the overall sign is a convention: some papers use $$+i\sigma_z$$, which swaps the two labels. Only the fact that they are opposite matters.
:::

Now the consequence for the crossings. Pairs that differ in only one label still get different products, so they stay protected. Pairs that differ in *both* get the same product, so SOC may mix them. Say, an even ↑ band and an even ↓ band have $$-i$$ and $$+i$$ and are safe from each other, but an even ↑ and an odd ↓ have $$-i$$ and $$(-1)(+i)=-i$$ and can open a gap. Opposite spins alone do not guarantee a protected crossing once SOC is on. The symmetries of this regime form the **magnetic space group**, and Section 5 works through the merging for rutile.

**Moments out of plane, $$\mathbf N\parallel\hat z$$: the Dirac points open a gap**

Two things happen together. First, the protecting mirrors are lost. $$M_x$$ and $$M_y$$ flip $$S_z$$, so they flip every moment and are no longer symmetries. The combination $$M_y\mathcal T$$ survives, but time reversal $$\mathcal T$$ involves complex conjugation, and such a symmetry hands out no $$\pm1$$ labels. Second, SOC supplies exactly the forbidden A–B coupling. With $$\mathbf N\parallel\hat z$$, $$\sigma_z=s$$ is a number for each spin, and the Kane–Mele SOC term [[3]](#ref-3) adds a $$d_y$$:

$$H_{\rm SO}=\lambda\sin\tfrac{k_x}{2}\sin\tfrac{k_y}{2}\,\tau_y\sigma_z\ \Rightarrow\ d_y=s\lambda\sin\tfrac{k_x}{2}\sin\tfrac{k_y}{2},\qquad E_\pm=\varepsilon_0\pm\sqrt{d_x^2+d_y^2+(d_z^s)^2}.$$

The ordinary hop goes like $$\cos\frac{k_y}{2}$$, which is zero on the edge. The SOC hop goes like $$\sin\frac{k_y}{2}$$, which is maximal on the edge. The reason is the sign pattern of the hops.

<p align='center'><a href="/assets/img/posts/am_crossing_ordinary_vs_soc_hop.png"><img src="/assets/img/posts/am_crossing_ordinary_vs_soc_hop.png" width="800" alt="Figure 9"/></a></p>

*Figure 9.* Both panels are at $$k_y=\pi$$. The numbers are the sign of each hop from A to that B neighbor. The ordinary hop cancels; the SOC hop does not.

**Step 1: what each hop contributes.** A has four B neighbors at $$\boldsymbol\delta=(\pm\tfrac12,\pm\tfrac12)$$. The total A–B coupling is the sum of (hop amplitude) × (Bloch phase),

$$\sum_{\boldsymbol\delta}t_{\boldsymbol\delta}\,e^{i\mathbf k\cdot\boldsymbol\delta}=\sum_{\boldsymbol\delta}t_{\boldsymbol\delta}\,e^{ik_x\delta_x}e^{ik_y\delta_y}.$$

On $$k_y=\pi$$ the $$y$$ part is $$e^{\pm i\pi/2}=\pm i$$. This is the "row phase", $$+i$$ for the upper neighbors and $$-i$$ for the lower ones.

**Step 2: the ordinary hop** has the same amplitude to all four neighbors. In each column, $$(+1)(+i)+(+1)(-i)=0$$, so $$d_x=0$$ on the edge and A and B do not mix there.

**Step 3: the SOC hop has alternating signs**, $$\mathrm{sign}(\delta_x\delta_y)$$: $$+1$$ for the northeast (NE) and southwest (SW) neighbors, $$-1$$ for the northwest (NW) and southeast (SE) ones. SOC couples spin to orbital motion through $$\lambda\,\mathbf L\cdot\mathbf S$$. With the moments along $$z$$ only $$L_z\sigma_z$$ matters, and $$L_z$$ measures the *turning sense* of the motion. A reflection reverses the turning sense, so two hops that are mirror images of each other get opposite signs.

<p align='center'><a href="/assets/img/posts/am_crossing_soc_hop_turning.png"><img src="/assets/img/posts/am_crossing_soc_hop_turning.png" width="800" alt="Figure 10"/></a></p>

*Figure 10.* Why the SOC hop signs alternate. NE and SE are mirror images, so their turning senses, and therefore their signs, are opposite.

**Why only $$L_z\sigma_z$$?** Writing out the dot product with $$\mathbf S=\tfrac\hbar2\boldsymbol\sigma$$ gives three pieces,

$$\lambda\,\mathbf L\cdot\mathbf S=\frac{\lambda\hbar}{2}\left(L_x\sigma_x+L_y\sigma_y+L_z\sigma_z\right),$$

and two of them can act only by *flipping the spin*: $$\sigma_z\vert\uparrow\rangle=\vert\uparrow\rangle$$ just reads off a sign, while $$\sigma_x\vert\uparrow\rangle=\vert\downarrow\rangle$$ and $$\sigma_y\vert\uparrow\rangle=i\vert\downarrow\rangle$$.

<p align='center'><a href="/assets/img/posts/am_crossing_soc_ladder.png"><img src="/assets/img/posts/am_crossing_soc_ladder.png" width="800" alt="Figure 11"/></a></p>

*Figure 11.* What each SOC term does to a spin along $$z$$. The $$L_z\sigma_z$$ term leaves the spin where it is; the other two push it across the exchange gap $$\Delta$$.

The moments act like a strong field along $$z$$ and split up from down by an energy $$\Delta$$, so the two kinds of term have very different sizes:

$$\underbrace{\langle\uparrow\vert L_z\sigma_z\vert\uparrow\rangle=\langle L_z\rangle}_{\text{direct effect, order }\lambda}\qquad\quad\underbrace{\langle\uparrow\vert L_x\sigma_x\vert\uparrow\rangle=0}_{\text{only a virtual flip and back, order }\lambda^2/\Delta}$$

Say $$\lambda=0.05$$ eV and $$\Delta=1$$ eV. The direct effect is about 50 meV and the flip effect only about 2.5 meV.

:::info
**When is "only $$L_z\sigma_z$$" exact?** The dropped terms, $$L_x\sigma_x + L_y\sigma_y$$, flip the spin. Whether they can be ignored depends on the energy $$\Delta$$ between the up and down states they connect. With a spin-flip coupling $$v$$ between the two, the energies are

$$
E_\pm = \pm\sqrt{\left(\frac{\Delta}{2}\right)^2 + v^2}.
$$

For $$\Delta = 1$$ eV and $$v = 0.05$$ eV, each level moves by only $$v^2/\Delta \approx 2.5$$ meV. At an up/down crossing $$\Delta = 0$$, and each level moves by the full 50 meV. Dropping the terms is only safe there if $$v$$ is exactly zero.

**Flat sheet: exactly zero.** Think of $$L$$ as a tiny current loop above the horizontal mirror $$M_z$$. A flat loop ($$L_z$$) looks the same in the mirror, while an upright loop ($$L_x$$ or $$L_y$$) turns the other way, i.e. it is odd under $$M_z$$. In a flat sheet the A–B bond lies in the mirror and is its own mirror image, so the spin-flip hop $$v = \langle A \vert L_x \vert B \rangle$$ must satisfy

$$
v = -v \quad\Rightarrow\quad v = 0,
$$

and the same goes for $$L_y$$. This needs the A and B orbitals to have the same $$M_z$$ parity: both keep their sign in the mirror (such as $$d_{xy}$$ and $$d_{x^2-y^2}$$), or both flip it (such as $$d_{xz}$$ and $$d_{yz}$$).

**Rutile: not zero.** B sits half a cell above or below A, so the mirror swaps the upper and lower bonds. It only requires their spin-flip hops to be opposite, $$+v$$ and $$-v$$, and with the Bloch phases they add up to

$$
v\,e^{ik_z/2} - v\,e^{-ik_z/2} = 2i\,v\sin\frac{k_z}{2}.
$$

This vanishes at $$k_z = 0$$ and is largest at $$k_z = \pi$$ (Section 5).

**The moment direction does not matter.** The mirror argument uses only the atom positions, the orbitals and $$L$$, so the SOC hop in the flat sheet is $$\tau_y\sigma_z$$ for any moment direction. What changes is its effect on the spin: $$\sigma_z$$ only reads off a sign for a spin along $$z$$, but flips a spin along $$x$$, $$\sigma_z\vert\rightarrow\rangle = \vert\leftarrow\rangle$$.
:::

**Step 4: adding up the SOC hop.** Upper and lower neighbors now have opposite hop signs, so the opposite row phases undo the sign difference instead of cancelling. The right column gives $$(+1)(+i)+(-1)(-i)=2i$$ and the left column $$(-1)(+i)+(+1)(-i)=-2i$$. With the $$x$$ phases $$e^{\pm ik_x/2}$$,

$$2i\,e^{ik_x/2}-2i\,e^{-ik_x/2}=-4\sin\tfrac{k_x}{2}.$$

For a general $$\mathbf k$$ the sum splits into an $$x$$ part times a $$y$$ part, and the minus signs inside the brackets are what make sines:

$$\left(e^{ik_x/2}-e^{-ik_x/2}\right)\left(e^{ik_y/2}-e^{-ik_y/2}\right)=\left(2i\sin\tfrac{k_x}{2}\right)\left(2i\sin\tfrac{k_y}{2}\right)=-4\sin\tfrac{k_x}{2}\sin\tfrac{k_y}{2}.$$

The ordinary hop has all plus signs, so it gives $$4\cos\frac{k_x}{2}\cos\frac{k_y}{2}$$ instead.

| | Hop signs (NE, NW, SE, SW) | Sum on $$k_y=\pi$$ | Matrix entry |
|---|---|---|---|
| Ordinary | $$+,+,+,+$$ | 0 | $$d_x\propto\cos\frac{k_x}{2}\cos\frac{k_y}{2}$$ |
| SOC | $$+,-,-,+$$ | $$\propto\sin\frac{k_x}{2}$$, nonzero | $$d_y\propto\sin\frac{k_x}{2}\sin\frac{k_y}{2}$$ |

**Detour: reading the SOC term factor by factor**

Each factor in $$\lambda\sin\frac{k_x}{2}\sin\frac{k_y}{2}\,\tau_y\sigma_z$$ comes from one physical fact about the hop.

<p align='center'><a href="/assets/img/posts/am_crossing_soc_factors.png"><img src="/assets/img/posts/am_crossing_soc_factors.png" width="800" alt="Figure 12"/></a></p>

*Figure 12.* Where each factor of the SOC term comes from. The four-hop signs are listed going around the A site.

The factor $$i$$ is easy to misread. The two $$i$$'s in the four-hop sum above have already multiplied to $$-1$$, so the sum is real. The extra $$i$$ belongs to the **SOC hop amplitude itself**, which is $$\pm i\,t_{so}$$ rather than a real $$\pm t$$. A hop between A and B fills the off-diagonal entries, where

$$\tau_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad \tau_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},$$

so a real hop fits $$\tau_x$$ and an imaginary hop fits $$\tau_y$$. The two entries of $$\tau_y$$ have opposite signs because the hop back must be the complex conjugate of the hop forward, which keeps the energies real. Multiplying everything together gives the A–B entry

$$\underbrace{i\,t_{so}}_{\text{amplitude}}\;\underbrace{\sigma_z}_{\text{spin}}\;\underbrace{\left(-4\sin\tfrac{k_x}{2}\sin\tfrac{k_y}{2}\right)}_{\text{four-hop sum}}=\underbrace{(-i)}_{\tau_y\text{ entry}}\;\underbrace{4t_{so}}_{\lambda}\,\sin\tfrac{k_x}{2}\sin\tfrac{k_y}{2}\,\sigma_z .$$

The "$$-4$$" has not disappeared: the 4 is inside $$\lambda=4t_{so}$$ and the minus sign is inside $$\tau_y$$.

**Why must the amplitude be imaginary?** Think of time reversal as playing a movie backwards. If a term in the energy comes from a cause with no built-in arrow of time, it must look the same in the backwards movie. SOC comes from the electric field of the nuclei, which are just sitting charges, so it has to pass this test. Playing the movie backwards does two things to a hopping term. The spin flips, $$\sigma_z\to-\sigma_z$$, since a spinning top filmed backwards spins the other way. And $$i$$ flips, $$i\to-i$$, since a wave moving right, $$e^{ikx}$$, becomes one moving left, $$e^{-ikx}$$. With a real number $$c$$ in front of $$\sigma_z$$:

<p align='center'><a href="/assets/img/posts/am_crossing_tr_test.png"><img src="/assets/img/posts/am_crossing_tr_test.png" width="800" alt="Figure 13"/></a></p>

*Figure 13.* The time-reversal test for a spin-dependent hop. A real coefficient ends with the opposite sign and fails; an imaginary one returns to itself and passes.

In short, the backwards movie multiplies $$\sigma_z$$ by $$-1$$ and $$i$$ by $$-1$$. A term with only one of them changes sign and is forbidden, while a term with both gets $$(-1)\times(-1)=+1$$ and is allowed. The ordinary hop $$t$$ has neither, so nothing flips and it can stay real.

**Where the $$i$$ comes from.** SOC is orbital motion times spin, $$\mathbf L\cdot\mathbf S$$. In the backwards movie the electron orbits the other way and its spin also reverses, so the product stays the same. The two factors in the hop are the traces of these two motions: $$\sigma_z$$ comes from the spin $$\mathbf S$$, and $$i$$ comes from the orbital part $$\mathbf L$$, which is built from the momentum $$\mathbf p=-i\hbar\nabla$$.

**What the $$i$$ does to the electron.** Say, an ordinary hop $$t$$ and an SOC hop share one bond. Since $$\sigma_z$$ is $$+1$$ for spin up and $$-1$$ for spin down, the total hop is $$t+ic$$ for up and $$t-ic$$ for down. These two complex numbers have the same length and opposite angles, which can be written in one line as

$$t+i\,c\,\sigma_z=\sqrt{t^2+c^2}\;e^{i\varphi\sigma_z},\qquad \tan\varphi=\frac{c}{t}.$$

Both spins therefore hop equally strongly, and only their phases differ, $$+\varphi$$ for up and $$-\varphi$$ for down. With $$t=1$$ and $$c=0.5$$, both strengths are about $$1.12$$ and the phases are about $$\pm27^\circ$$. Without the $$i$$, the hops would be $$t+c=1.5$$ for up and $$t-c=0.5$$ for down. One spin direction would then be favored, which is what a magnet does, not SOC.

**Could $$\mathbf k$$ do the cancelling instead?** In momentum space, time reversal also sends $$\mathbf k\to-\mathbf k$$, so it may seem that the $$\mathbf k$$-dependent part could supply the second minus sign and make the $$i$$ unnecessary. It cannot, because the SOC term contains two sines and their sign changes cancel each other:

$$\sin\frac{-k_x}{2}\,\sin\frac{-k_y}{2}=+\sin\frac{k_x}{2}\,\sin\frac{k_y}{2}.$$

The minus sign from the spin is still left over, and only the $$i$$, which sits inside $$\tau_y$$, can cancel it.

:::info
**An altermagnet does break time reversal.** That breaking sits in a separate term, the exchange $$JN\,\tau_z\sigma_z$$ (opposite moments on A and B), which has a real coefficient and fails the test. The argument above is only about the SOC term, which comes from the nuclei and the crystal and not from the magnetic order.
:::

**Back to the edge: what the SOC hop does there**

**Step 5: the link to the labels.** On the edge, A has lattice label $$+1$$ and B has $$-1$$ under $$M_y$$. The ordinary hop looks the same after reflection (even), so it can only connect states with equal labels, and between A and B it gives zero. The SOC hop flips sign under reflection (odd), which is exactly the kind of term that connects a $$+1$$ state with a $$-1$$ state. "The cosine cancels, the sine survives" and "the even hop is blocked by the labels, the odd hop is not" are the same statement.

**Step 6: the consequence.** At the old Dirac point $$(k^\ast,\pi)$$, $$d_x=d_z=0$$ but $$d_y\neq0$$, so a gap opens:

$$\Delta_{\rm gap}=2\lambda\left\vert\sin\tfrac{k^\ast}{2}\right\vert .$$

The only place on this edge where the SOC hop also vanishes is $$k_x=0$$, the Y point. So when the Dirac points reach Y at $$N=N_c$$, the gap closes there. That is the topological transition of Section 8.

:::dangerous
**⚠️ ATTENTION: "edge" here means an edge in $$\mathbf k$$-space!** It is the boundary line of the 2D Brillouin zone, here $$k_y=\pi$$ with $$k_x$$ running along it. It is **NOT** the physical edge of the sheet in real space. The gap opened by SOC in Step 6 is therefore a gap in the *bulk* bands. The conducting edge states discussed later in this post live on the *real-space* edge, which is a different thing.
:::

:::info
**If nothing couples ↑ and ↓, why is the bulk gapped?** $$M_z$$ keeps $$S_z$$ unchanged and does not move any atom of a flat sheet, so ↑ ($$-i$$) and ↓ ($$+i$$) can never mix. But the gap is *not* between ↑ and ↓. It is inside each spin, between that spin's A-like and B-like bands. The SOC term $$\propto\tau_y\sigma_z$$ never flips spin ($$\sigma_z$$) but does connect A with B ($$\tau_y$$), so the 4×4 Hamiltonian is block-diagonal and each block gets its own gap. A true insulator also needs all lower bands below all upper bands. For $$\lambda=2t_1$$, $$JN=4t_1$$ the lower bands stay below $$-0.41t_1$$ and the upper ones above $$1.81t_1$$, a common gap of about $$2.2t_1$$.
:::

<p align='center'><a href="/assets/img/posts/am_crossing_bulk_bands_soc.png"><img src="/assets/img/posts/am_crossing_bulk_bands_soc.png" width="800" alt="Figure 14"/></a></p>

*Figure 14.* Bulk bands with SOC, $$\mathbf N\parallel\hat z$$, along Γ–X–M–Y–Γ ($$JN=4t_1$$, $$\lambda=2t_1$$). The ↑ and ↓ curves touch and cross freely, but always on the same side of the gap.

:::info
**Why does $$M_z$$ not protect the same-spin crossing in 2D, when it does in 3D?** In a flat sheet every atom lies in the mirror plane, so $$M_z$$ moves neither A nor B and the lattice factor is $$+1$$ for both. The label then depends on spin alone, ↑A and ↑B share it, and nothing stops SOC from mixing them.
:::

The up/down nodes, on the other hand, survive. The SOC term adds $$d_y^2$$, the same for both spins, so $$E_\uparrow=E_\downarrow\iff D=0$$ is unchanged and the diagonal nodal lines stay exactly degenerate.

**Moments in the plane**

SOC does not fix the direction of the moments. It makes the energy depend on the direction (magnetic anisotropy), and the material settles along its easy axis, which field, strain, doping or temperature can move. Within the plane, the free energy $$F_N=a_NN^2+u_NN^4+\gamma_NN^4\cos4\alpha$$ (with $$\alpha$$ the in-plane angle of $$\mathbf N$$) prefers the axes for $$\gamma_N\lt0$$ and the diagonals for $$\gamma_N\gt0$$. Each direction keeps a different set of symmetries.

<p align='center'><a href="/assets/img/posts/am_crossing_neel_directions.png"><img src="/assets/img/posts/am_crossing_neel_directions.png" width="800" alt="Figure 15"/></a></p>

*Figure 15.* Which Néel directions gap the same-spin Dirac points once SOC is on. $$M_x$$ leaves the edge $$k_x=\pi$$ unchanged; $$C_{2x}$$ sends $$(k_x,k_y)\to(k_x,-k_y)$$ and leaves $$k_y=\pi$$ unchanged. $$\mathbf N\parallel x$$ and $$\mathbf N\parallel y$$ are two domains of the same state.

A numerical check with $$\lambda=3t_1$$, $$JN=4t_1$$ and an induced weak moment of $$0.7t_1$$ for the in-plane cases gives a smallest edge gap of $$4.09t_1$$ for $$z$$, zero for $$x$$ and $$y$$, and $$0.78t_1$$ for the diagonal. The weak moment matters for the last number. For $$\mathbf N\parallel x$$ it points along $$\mathbf N$$ and keeps $$M_x$$, while for the diagonal it points perpendicular to $$\mathbf N$$, and in this model it is what actually opens the gap.

**For $$\mathbf N\parallel x$$, "↑ and ↓ mix" and "the crossing survives" are not contradictory.** "Mix" is about what each band is made of: $$M_z$$ flips $$S_x$$, so spin along $$z$$ is no longer a label and every band is a mixture. "Survives" is about whether two *different* bands can mix with each other, and that is decided by the $$M_x$$ label, not by spin. On $$k_x=\pi$$ the $$M_x$$ label is the spin factor ($$-i$$ for →, $$+i$$ for ←, spins now along $$x$$) times the lattice factor ($$+1$$ for A, $$-1$$ for B). Band 1 is built only from {→A, ←B} with label $$-i$$, and band 2 only from {→B, ←A} with label $$+i$$.

**Why are the bands not grouped by the same spin?** Because each band mixes only the states that the Hamiltonian connects, and on this edge nothing connects →A to →B.

<p align='center'><a href="/assets/img/posts/am_crossing_mx_blocks.png"><img src="/assets/img/posts/am_crossing_mx_blocks.png" width="800" alt="Figure 16"/></a></p>

*Figure 16.* Which states couple on the edge $$k_x=\pi$$ for $$\mathbf N\parallel x$$. Diagonal pairs share a mirror label and are joined by SOC. Same-spin pairs have opposite labels, and their hopping is zero.

The ordinary same-spin hop cancels between the left and right neighbors, $$e^{ik_x/2}+e^{-ik_x/2}=2\cos\frac{k_x}{2}\to0$$, while the SOC hop has opposite signs to the left and right and adds up, $$\propto\sin\frac{k_x}{2}$$. But the SOC term carries $$\sigma_z$$, and for a spin along $$x$$ that is a spin flip:

$$\sigma_z\vert\rightarrow\rangle=\frac{\vert\uparrow\rangle-\vert\downarrow\rangle}{\sqrt2}=\vert\leftarrow\rangle .$$

So one SOC hop changes both the site and the spin, →A ↔ ←B and ←A ↔ →B, which are exactly the two groups. The mirror label says the same thing: going from A to B flips the sign of the lattice factor, so the spin must flip too if the total label is to stay the same. Writing $$d=4t_d\cos^2\frac{k_y}{2}$$ and $$\Lambda=\lambda\sin\frac{k_y}{2}$$ on this edge, and leaving out $$\varepsilon_0$$ and the weak moment, the two groups have energies

$$E_{-i}=+JN\pm\sqrt{d^2+\Lambda^2},\qquad E_{+i}=-JN\pm\sqrt{d^2+\Lambda^2}.$$

The lower $$-i$$ band meets the upper $$+i$$ band where $$\sqrt{d^2+\Lambda^2}=JN$$. No term connects the two groups, so no gap opens, and SOC only moves the crossing point.

:::info
**When is the same-spin grouping right?** Without SOC, spin is a good label, and on this edge each band is one pure state such as →A. With $$\mathbf N\parallel z$$, SOC conserves $$S_z$$, so it mixes ↑A with ↑B. The two crossing bands are then in the same group, they repel, and the gap opens. The SOC term is the same in both cases. It keeps spin along $$z$$ but flips spin along $$x$$, so the direction of $$\mathbf N$$ decides whether the crossing survives.
:::

Also for in-plane moments, spin is not conserved, so the up/down nodal lines along the diagonals are lifted. A tilted Néel vector (both $$z$$ and in-plane parts) breaks $$M_z$$ too. For a small tilt the bulk gap stays open, so the total Chern number stays 0, but the mirror Chern number of Section 9 is no longer defined and the edge crossing can open.

## 5. SOC in 3D

In the rutile structure, A sits at $$(0,0,0)$$ and B at $$(\tfrac12,\tfrac12,\tfrac12)$$, so **B is half a cell above A**. MnF₂ and RuO₂ are the usual examples, though whether RuO₂ orders magnetically at all is disputed, with muon and neutron work finding no order [[4]](#ref-4). Here rutile serves as the geometry. With $$\mathbf N\parallel\hat z$$, $$M_z$$ is a true symmetry even with SOC: it keeps $$S_z$$, maps A onto A, and maps B onto the B one cell lower. Its labels exist only on the planes $$k_z=0$$ and $$k_z=\pi$$, the only ones $$M_z$$ maps onto themselves.

**Why B gets a factor $$-1$$ at $$k_z=\pi$$.** The Bloch amplitude of an atom at height $$z$$ (in cells) is $$e^{i\pi z}$$ on that plane. The mirror swaps $$z\leftrightarrow-z$$, and comparing amplitudes before and after gives:

| B at height $$z$$ | $$+\tfrac32$$ | $$+\tfrac12$$ | $$-\tfrac12$$ | $$-\tfrac32$$ |
|---|---|---|---|---|
| Before, $$e^{i\pi z}$$ | $$-i$$ | $$+i$$ | $$-i$$ | $$+i$$ |
| After (value from $$-z$$) | $$+i$$ | $$-i$$ | $$+i$$ | $$-i$$ |

Every amplitude flips, so the factor is $$-1$$. The A atoms at $$z=0,\pm1,\ldots$$ have amplitudes $$(-1)^z$$, equal for $$\pm z$$, so their factor is $$+1$$. At $$k_z=0$$ all amplitudes are 1 and both factors are $$+1$$.

<p align='center'><a href="/assets/img/posts/am_crossing_rutile_labels.png"><img src="/assets/img/posts/am_crossing_rutile_labels.png" width="800" alt="Figure 17"/></a></p>

*Figure 17.* The rutile mirror labels on the $$k_z=\pi$$ plane. Same color means same label, and SOC can only mix states that share a label.

These labels are the merging rule of Section 4 at work. Without SOC, the spin and the lattice-only $$M_z$$ give two separate labels and four classes. With SOC only the product survives, and ↑A and ↓B, which differed in both labels, now share $$-i$$. ↑A and ↑B differed only in the lattice label, so they still differ.

<p align='center'><a href="/assets/img/posts/am_crossing_labels_merge.png"><img src="/assets/img/posts/am_crossing_labels_merge.png" width="800" alt="Figure 18"/></a></p>

*Figure 18.* How the spin and lattice labels merge into one once SOC is on.

**Which hops survive on $$k_z=\pi$$.** Each A has B neighbors half a cell above and below, with Bloch phases $$+i$$ and $$-i$$. It is the same cancellation trick as on the 2D zone edge. (Only the $$k_z$$ dependence is listed below.)

| Term | What it does | Factor | On $$k_z=\pi$$ |
|---|---|---|---|
| $$t_1\tau_x$$ | A↔B, keeps spin | $$\cos\frac{k_z}{2}$$ | 0 |
| $$\lambda_1\tau_y\sigma_z$$ (SOC) | A↔B, keeps spin | $$\cos\frac{k_z}{2}$$ | 0 |
| $$\lambda_2\tau_y\sigma_x,\ \tau_y\sigma_y$$ (SOC) | A↔B, **flips spin** | $$\sin\frac{k_z}{2}$$ | maximal |

<p align='center'><a href="/assets/img/posts/am_crossing_kz_cancel.png"><img src="/assets/img/posts/am_crossing_kz_cancel.png" width="800" alt="Figure 19"/></a></p>

*Figure 19.* The hop from above and the hop from below, with their Bloch phases drawn as arrows. At $$k_z=0$$ they add; at $$k_z=\pi$$ they point in opposite directions and cancel.

The first row is the ordinary hop. The electron jumps between B and A and its spin plays no role. The two bonds are equivalent, so both have strength $$t_1$$ and only the phases differ:

$$t_1\left(e^{ik_z/2}+e^{-ik_z/2}\right)=2t_1\cos\tfrac{k_z}{2}\;\xrightarrow{\;k_z=\pi\;}\;t_1(i-i)=0 .$$

The hops still exist, but their waves arrive exactly out of step.

The second row is the SOC hop that keeps spin. It is imaginary (the $$\tau_y$$) and its sign depends on spin (the $$\sigma_z$$), so its amplitude is $$\mp i\lambda_1$$ for ↑ and ↓. For either spin, though, the hop from above and the hop from below have the *same* amplitude, so the same cosine appears. The mirror $$z\to-z$$ explains why. It swaps the upper and lower bonds, and a current loop lying in the $$xy$$ plane looks unchanged in it, so $$\sigma_z$$ keeps its sign and the two amplitudes must match. The components $$\sigma_x$$ and $$\sigma_y$$ do change sign in this mirror, so in the third row the two amplitudes are opposite and the sum becomes $$e^{ik_z/2}-e^{-ik_z/2}=2i\sin\frac{k_z}{2}$$, largest at $$k_z=\pi$$.

For a fixed spin, rows 1 and 2 are the only terms connecting A and B:

$$H_{\uparrow,\downarrow}=\begin{pmatrix}E_A&(t_1\mp i\lambda_1)\cos\frac{k_z}{2}\\(t_1\pm i\lambda_1)\cos\frac{k_z}{2}&E_B\end{pmatrix}.$$

On $$k_z=\pi$$ the off-diagonal entries vanish and A and B with the same spin no longer mix. Only the spin-flipping hop still links A and B on that plane.

<p align='center'><a href="/assets/img/posts/am_crossing_rutile_couplings.png"><img src="/assets/img/posts/am_crossing_rutile_couplings.png" width="800" alt="Figure 20"/></a></p>

*Figure 20.* Which states couple on the $$k_z=\pi$$ plane. Only same-colored boxes, i.e. states with the same label, are ever connected.

**The same-spin crossing (↑A with ↑B)** needs a dashed link, and all of those vanish, so it survives. On a mirror plane the labels block mixing at every point, so only one condition remains, $$E_{\uparrow A}=E_{\uparrow B}$$. One condition on a 2D plane traces a curve, a **Weyl nodal loop** [[2]](#ref-2).

**The up/down crossing (↑A with ↓B)** is between degenerate partners: an up electron on an up site feels what a down electron on a down site feels, rotated by 90°. Their labels are equal and $$\lambda_2$$ connects exactly them, so this crossing gaps out.

**At $$k_z=0$$ it is the other way round.** Both lattice factors are $$+1$$, so the labels depend on spin only: ↑ and ↓ differ (protected), while ↑A and ↑B coincide (not protected). In formulas, $$\sin\frac{k_z}{2}=0$$ kills $$\lambda_2$$, the ↑ and ↓ blocks separate, and with $$D=-4t_d\sin k_x\sin k_y$$ the up/down degeneracy survives where $$\sin k_x\sin k_y=0$$. The $$k_z=0$$ plane behaves like the flat 2D model.

| Case | Same-spin pair (↑A, ↑B) | Up/down pair (↑A, ↓B) |
|---|---|---|
| 3D, $$k_z=\pi$$ | Differs in lattice label only: protected with or without SOC (Weyl loops) | Differs in both: protected without SOC, gapped with SOC |
| 3D, $$k_z=0$$ | Same labels: not protected | Differs in spin only: protected with or without SOC |
| 2D, $$\mathbf N\parallel\hat z$$ | Protected without SOC by the lattice-only $$M_y$$; gapped with SOC | Differs in spin: protected |

**Same trick, opposite victim.** In both 2D and 3D the cosine hop vanishes and a sine (SOC) hop survives. In 2D the surviving SOC hop keeps spin ($$\tau_y\sigma_z$$) and so gaps the same-spin crossing. In 3D at $$k_z=\pi$$ it flips spin ($$\tau_y\sigma_{x,y}$$) and so gaps the up/down crossing. The crossing that survives is always the one the surviving hop cannot reach.

## 6. The d-vector sphere

So far, in 2D with $$\mathbf N\parallel\hat z$$, SOC gaps the same-spin Dirac points. The claim is that the resulting insulator is topological, with $$C_\uparrow=+1$$ and $$C_\downarrow=-1$$. One picture is enough to see why.

For one spin, $$H=\varepsilon_0+\mathbf d\cdot\boldsymbol\tau$$ is mathematically a spin-½ in a "magnetic field" $$\mathbf d$$. The energies depend only on the length, $$E_\pm=\varepsilon_0\pm\vert\mathbf d\vert$$, and the states only on the direction $$\hat{\mathbf d}=\mathbf d/\vert\mathbf d\vert$$. The upper band is the pseudospin pointing along $$\hat{\mathbf d}$$ and the lower band points against it. Note that $$\hat{\mathbf d}$$ is *not* a direction in real space or $$k$$-space; it is built from three matrix entries. A direction is a point on a sphere, with a latitude and a longitude. The latitude comes from $$d_z$$: north means A on top, south means B on top, and the equator is 50/50. The longitude, $$\varphi=\operatorname{atan2}(d_y,d_x)$$, is the relative phase between the A and B parts.

<p align='center'><a href="/assets/img/posts/am_crossing_d_sphere_globe.png"><img src="/assets/img/posts/am_crossing_d_sphere_globe.png" width="800" alt="Figure 21"/></a></p>

*Figure 21.* Each $$\mathbf k$$ point gets an address on a globe.

Worked numbers for spin ↑ with SOC ($$t_1=1$$, $$t_d=2$$, $$\lambda=2$$, $$JN=4$$):

| $$\mathbf k$$ | $$(d_x,d_y,d_z)$$ | Where $$\hat{\mathbf d}$$ points |
|---|---|---|
| X $$=(\pi,0)$$ | $$(0,0,12)$$ | North pole: pure A on top |
| Γ $$=(0,0)$$ | $$(-4,0,4)$$ | 45° north, toward $$-x$$ |
| M $$=(\pi,\pi)$$ | $$(0,2,4)$$ | 27° from the north pole, toward $$+y$$ |
| Old Dirac points $$(\pm\frac\pi2,\pi)$$ | $$(0,\pm1.41,0)$$ | On the equator at $$\pm y$$ |
| Y $$=(0,\pi)$$ | $$(0,0,-4)$$ | South pole: pure B on top (inside the pocket) |

**Holes are gap closings.** The gap at $$\mathbf k$$ is $$E_+-E_-=2\vert\mathbf d\vert$$, and the address is the direction of $$\mathbf d$$. An arrow of zero length has no direction. So wherever $$\vert\mathbf d\vert=0$$, the bands touch *and* that $$\mathbf k$$ has no address, i.e. there is a hole in the picture. "No holes" and "gap open at every $$\mathbf k$$" mean the same thing. With SOC the old Dirac points become $$(0,\pm1.41,0)$$, and the smallest $$\vert\mathbf d\vert$$ in the whole zone is about $$1.39t_1$$: no holes.

<p align='center'><a href="/assets/img/posts/am_crossing_zero_d_hole.png"><img src="/assets/img/posts/am_crossing_zero_d_hole.png" width="800" alt="Figure 22"/></a></p>

*Figure 22.* A zero-length $$\mathbf d$$ is both a hole and a gap closing. The arrows are drawn with $$d_y$$ to the right and $$d_z$$ up, along $$\mathbf k$$ through the old Dirac point.

## 7. The Chern number

**Warm-up in 1D: the winding number**

Let $$k$$ go once around a one-dimensional (1D) zone while an arrow points at angle $$\theta(k)$$ on a circle. Since $$k=2\pi$$ is the same point as $$k=0$$, the path is a closed loop that goes around a whole number of times.

The next figure shows how to read such a path in two ways. On the left it is an ordinary graph: $$k$$ on the horizontal axis, $$\theta(k)$$ on the vertical one. On the right it is the arrow itself, seen from above. Picture a clock hand pinned at the center: $$\theta$$ is the direction it points, measured counterclockwise from "3 o'clock", and $$k$$ works like time.

{::nomarkdown}{% include am_crossing_k_theta.html %}{:/nomarkdown}

*Figure 23.* Interactive. The same path drawn twice. The coral line is the progress in $$k$$, the purple one is the angle $$\theta$$, and the teal dot is the same moment in both plots.

The distance from the center has no physical meaning. The path would really stay on one circle, but then two laps would lie on top of each other, so the radius grows slowly with $$k$$ just to keep the laps apart. A climb from 0 to $$2\pi$$ on the left is one full counterclockwise turn on the right, and the winding number is

$$w=\frac{\theta(2\pi)-\theta(0)}{2\pi}.$$

The same number can be found by counting. Fix a probe direction $$\theta_0$$, which is a horizontal line on the left and a ray from the center on the right. Each time the path passes it going forward counts $$+1$$, and backward $$-1$$.

{::nomarkdown}{% include am_crossing_winding.html %}{:/nomarkdown}

*Figure 24.* Interactive. Winding number by signed counting. Teal: the path passes the probe forward ($$+1$$). Coral: backward ($$-1$$).

The net count is the same for every probe, so it belongs to the whole path. Folds cancel: "lap with a fold" hits some probes $$+1,-1,+1$$, because the arrow turns backward wherever the left curve goes downhill, and the net is still 1. "Out and back" gives 0.

**Up one dimension: covering the sphere**

Now $$\mathbf k$$ covers the 2D zone, which wraps around in both directions, and each $$\mathbf k$$ lands at its address $$\hat{\mathbf d}$$ on the sphere. The zone becomes a closed rubber sheet glued onto the sphere. Pick any probe point on the sphere and count the $$\mathbf k$$ that land there. A tiny patch counts $$+1$$ if it lands "right side out" (same turning sense of its corners) and $$-1$$ if it lands mirror-flipped.

<p align='center'><a href="/assets/img/posts/am_crossing_patch_orientation.png"><img src="/assets/img/posts/am_crossing_patch_orientation.png" width="800" alt="Figure 25"/></a></p>

*Figure 25.* The orientation sign of a patch mapped onto the sphere.

**Why the net count is the same everywhere.** The picture to have in mind is an orange wrapped in cling film. Poke a pin straight into the orange and count the layers it goes through, $$+1$$ for a layer facing right side out and $$-1$$ for a layer flipped over by a fold. Now slide the pin around. The count could only change if the pin crossed an edge of the film, but this film is closed and has no edges. The pin can only cross *folds*, and a fold always adds or removes two layers at once, one $$+1$$ and one $$-1$$. They cancel, so the total stays put.

<p align='center'><a href="/assets/img/posts/am_crossing_folds.png"><img src="/assets/img/posts/am_crossing_folds.png" width="800" alt="Figure 26"/></a></p>

*Figure 26.* Top: sliding the pin from A to B picks up two new layers at the fold, $$+1$$ and $$-1$$, and the net count stays 1. Bottom: film wrapped once, wrapped twice, and folded back on itself.

The net count therefore says how many times the sheet truly wraps the sphere. Wrapped once gives 1 at every probe. Wrapped twice gives 2, since both layers face the same way and add. Folded back gives $$1-1=0$$ where the film covers the orange and 0 on the bare side. So "zero" does not have to mean that nothing touches the sphere; it means that everything landing there cancels.

In math form, for a probe point $$\hat{\mathbf n}$$ that does not sit exactly on a crease,

$$C=\sum_{\mathbf k:\ \hat{\mathbf d}(\mathbf k)=\hat{\mathbf n}}\operatorname{sign}\!\left[\hat{\mathbf d}\cdot\left(\partial_{k_x}\hat{\mathbf d}\times\partial_{k_y}\hat{\mathbf d}\right)\right].$$

Since every probe point gives the same number, one can also average over the whole sphere. The signed area of a landed patch is $$\hat{\mathbf d}\cdot(\partial_{k_x}\hat{\mathbf d}\times\partial_{k_y}\hat{\mathbf d})\,dk_xdk_y$$: the cross product of its two edges is its area, and dotting with the outward $$\hat{\mathbf d}$$ gives the sign. Adding all patches and dividing by the sphere's area $$4\pi$$ gives the Chern number of the filled (lower) band [[5]](#ref-5):

$$C_-=\frac1{4\pi}\iint\hat{\mathbf d}\cdot\left(\partial_{k_x}\hat{\mathbf d}\times\partial_{k_y}\hat{\mathbf d}\right)d^2k=\frac1{2\pi}\iint\Omega_-\,d^2k .$$

It equals the Berry-curvature Chern number because for any two-level system the Berry phase is half the solid angle traced by $$\hat{\mathbf d}$$, the familiar spin-½ result [[6]](#ref-6). Locally, with $$A_n=i\langle u_n\vert\nabla_{\mathbf k}u_n\rangle$$ and $$\Omega_n=\partial_{k_x}A_y-\partial_{k_y}A_x$$,

$$\Omega_\pm(\mathbf k)=\mp\frac12\,\hat{\mathbf d}\cdot\left(\partial_{k_x}\hat{\mathbf d}\times\partial_{k_y}\hat{\mathbf d}\right)=\mp\frac{\mathbf d\cdot\left(\partial_{k_x}\mathbf d\times\partial_{k_y}\mathbf d\right)}{2\vert\mathbf d\vert^3}.$$

So the Berry curvature is half the solid angle swept on the sphere per unit area of $$k$$-space. The term $$\varepsilon_0$$ drops out, and some books flip the overall sign.

**Two ingredients: inversion and a swirl**

**Ingredient 1: inversion is necessary.** Count at the south pole. Without inversion, $$d_z\gt0$$ everywhere, nothing lands in the southern half, and the count there, and hence everywhere, is zero. The pocket around Y with $$d_z\lt0$$ is what lets part of the zone reach the south.

**Ingredient 2: SOC supplies the swirl.** Reaching the south is not enough, since the sheet could poke in and fold back. Near Y, with $$q_y=k_y-\pi$$ and $$\rho^2=k_x^2+q_y^2$$,

$$d_z\approx-m+t_d\rho^2,\quad m=4t_d-JN;\qquad d_x\approx 2t_1q_y,\quad d_y\approx\tfrac\lambda2 k_x .$$

At Y, $$d_z=-m$$, so $$m\gt0$$ means inversion. It crosses zero on a circle of radius $$\sqrt{m/t_d}$$, the pocket edge, which lands on the equator. And going once around Y, the arrow $$(d_x,d_y)$$, and with it the longitude, goes once around, but only if $$\lambda\neq0$$.

{::nomarkdown}{% include am_crossing_polar_map.html %}{:/nomarkdown}

*Figure 27.* Interactive. Left: $$k$$-space near Y (rings: distance from Y; colored rays: direction around Y). Right: where they land on the southern half of the globe, seen as its shadow on the equator plane (center: south pole; rim: equator). Formulas with $$t_1=t_d=1$$.

With inversion and SOC, the pocket becomes a polar map of the whole southern half, like a map of Antarctica, and Y lands on the south pole. With SOC off, $$d_y=0$$, so everything lands on one line through the south pole and covers no area, and at two red points $$\mathbf d=0$$ (the Dirac points). Without inversion, nothing reaches the south.

**The rule in one line.** For one inverted pocket, $$C=\pm$$ (the number of times $$(d_x,d_y)$$ turns around on a walk once around the pocket edge). It is the 1D winding number again, applied to the pocket's rim. If the rim goes around the equator once, the pocket's image must stretch across the whole southern half like a drum skin over its rim. If the rim swings out and back, the image is only a tongue on one side.

<p align='center'><a href="/assets/img/posts/am_crossing_swirl.png"><img src="/assets/img/posts/am_crossing_swirl.png" width="800" alt="Figure 28"/></a></p>

*Figure 28.* The arrow $$(d_x,d_y)$$ around the pocket edge. Left: it makes one full turn. Right: it tilts right, returns, tilts left and returns, always keeping an upward part.

The interactive version compares the real model with a made-up arrow field that keeps $$d_x$$ and $$d_z$$ but replaces $$d_y$$ by a constant.

{::nomarkdown}{% include am_crossing_rim.html %}{:/nomarkdown}

*Figure 29.* Interactive. Edge colors on the left match where those points land on the rim (equator) on the right, drawn slightly outside the circle to keep them visible. Green dots: images of points inside the pocket. Black rings: the current position of the walk.

The "no swirl" case is worth following around once:

| Pocket edge | Rim on the sphere |
|---|---|
| Right (red) | Top center |
| Top (green) | Swings out to the right end |
| Left (cyan) | Back to top center |
| Bottom (purple) | Swings out to the left end |
| Right (red) | Back to top center |

The rim point swings about $$+62^\circ$$, returns, swings about $$-62^\circ$$, and returns, so the turns add up to zero. (Some colors seem to be missing on the rim because the return trip lands on the same spots and is drawn over them.) The green dots form a tongue because reaching the south pole needs $$d_x=d_y=0$$, and here $$d_y$$ is a nonzero constant. Even at Y, where $$d_x=0$$, the leftover $$d_y$$ keeps the arrow tilted to one side, and that is the lowest point of the tongue. The tongue is also a folded sheet: the left and right halves of the pocket land on the same patch with opposite orientation, so their signed areas cancel and $$C=0$$.

In the real model, $$d_x\propto q_y$$ and $$d_y\propto\lambda k_x$$ take turns changing sign. When one is zero the other is not, so the arrow makes a full turn, and both vanish together only at Y, which puts Y exactly on the south pole. The takeaway: band inversion alone gets the sheet into the southern half, but the in-plane arrow must also swirl around the pocket to give a nonzero Chern number.

**The whole zone**

Counting at the poles makes it concrete. The arrow points exactly at a pole only where $$d_x=d_y=0$$, which in this model is only X and Y. With inversion, X lands on the north pole ($$+1$$) and Y on the south pole ($$+1$$), so the net is 1 at both poles. Without inversion, both land on the north pole. Y's neighborhood swirls the opposite way from X's, so it lands mirror-flipped ($$-1$$) and they cancel. Band inversion literally moves Y from the north pole to the south pole, which changes the count from 0 to 1. (Seen from outside, the south pole is viewed from the other side, which is why the same swirl reads as $$+1$$ there.)

<p align='center'><a href="/assets/img/posts/am_crossing_zone_covers_globe.png"><img src="/assets/img/posts/am_crossing_zone_covers_globe.png" width="800" alt="Figure 30"/></a></p>

*Figure 30.* The whole Brillouin zone covers the globe once. The sum of signed patch areas divided by $$4\pi$$ for spin ↑ is 1.00 at $$JN=4t_1$$ and 0.00 at $$JN=10t_1$$. Spin ↓ has its pocket around X, swirls the other way, and gives $$C=-1$$.

:::info
**Is the sheet really closed?** The A–B hops involve half-cell phases, so in this basis $$(d_x,d_y)$$ changes sign from one zone edge to the opposite one, and the two edges land on longitudes 180° apart. Each edge, however, runs out from X and back along the same line, so it folds shut like a zipped slit. No opening is left, and the count is still a whole number.
:::

**Without SOC the sheet is squashed onto a wire**

The picture is meaningful only with SOC. Without it, $$\mathbf d=(d_x,0,d_z)$$, so the longitude is only 0° or 180°, and every address lies on one **great circle through both poles**.

{::nomarkdown}{% include am_crossing_great_circle.html %}{:/nomarkdown}

*Figure 31.* Interactive; drag the sphere or use the slider to rotate. Green dots: the addresses of a grid of $$\mathbf k$$ points in the model of Section 1 ($$JN=4t_1$$). The coral half has $$d_x\gt0$$ and the purple half $$d_x\lt0$$. Raising $$\lambda$$ lets the dots leave the circle.

The great circle is two half-circles joined at the poles, since with $$d_y=0$$ there are only two choices of longitude. It must pass through both poles, because the poles are where the arrow is purely $$\pm d_z$$, and that is allowed even when $$d_y=0$$. The equator is a different great circle ($$d_z=0$$). The shaded disk is *not* covered area; it only shows the flat plane the arrow is stuck in, while the addresses lie on its rim.

The covered area is zero because $$\hat{\mathbf d}$$ and its two derivatives all lie in the $$d_x$$–$$d_z$$ plane. The cross product then points along $$d_y$$, perpendicular to $$\hat{\mathbf d}$$, and the dot product vanishes. A 2D sheet has been squashed onto a thin wire. On top of that, at the Dirac points $$\mathbf d=0$$, so those $$\mathbf k$$ points have no address, and $$C$$ is not even defined although the area formula gives zero everywhere else. Once SOC is on, $$d_y\neq0$$ at most $$\mathbf k$$ points, the dots spread over the globe, and at the former Dirac points the arrow points along $$\pm d_y$$. The holes are filled and $$C$$ is well defined.

**What the Berry curvature looks like**

For the near-Y model the triple product simplifies to

$$\Omega_-(\mathbf k)=\frac{\lambda\,t_1\,(m+t_d\rho^2)}{2\vert\mathbf d\vert^3}.$$

The $$\lambda$$ in front says: no SOC, no curvature (except at the holes). The sign is that of $$m+t_d\rho^2$$. With inversion it is positive everywhere and adds up to a full quantum. Without, it is negative near Y and positive farther out, and cancels. Integrated over the plane and divided by $$2\pi$$, it gives 1.00 for $$m=+0.6$$ and 0.00 for $$m=-0.6$$.

<p align='center'><a href="/assets/img/posts/am_crossing_berry_curvature_cut.png"><img src="/assets/img/posts/am_crossing_berry_curvature_cut.png" width="800" alt="Figure 32"/></a></p>

*Figure 32.* Berry curvature along $$k_x$$ through Y ($$q_y=0$$), with $$t_1=t_d=1$$ and $$\lambda=2$$.

## 8. Gaps and Berry curvature

**The crossing is consumed; its curvature is not lost**

When SOC opens a gap at a band crossing, where does the topology of the crossing go? It is not destroyed. It gets smeared out over a small region around the old crossing, and the total stays the same. Think of a pile of sand. Without SOC, all the sand sits in one infinitely thin spike at the crossing. SOC knocks the spike into a hill that is lower and wider but holds the same amount. The "sand" is Berry curvature, and each crossing holds exactly $$\pi$$ of it.

Near the old crossing, and after relabeling the axes so that the SOC direction is "up", the arrow is $$\mathbf d\approx(vk_x,vk_y,m)$$, where $$m$$ is the mass that SOC adds. (This $$m$$ is not the inversion parameter of Section 7.) The rule to use is

$$\text{Berry phase}=\tfrac12\times(\text{solid angle enclosed by the path of the arrow}).$$

With no SOC ($$m=0$$), the arrow lies flat in the plane and turns once around the equator, which encloses half the sphere, $$2\pi$$, so the phase is $$\pi$$. With SOC, the arrow at the old crossing points straight up (for $$m\gt0$$) and tips over toward the equator farther away. A tiny loop only sees the arrow wobble near the pole, so the phase is about 0, while a big loop sees it reach the equator, so the phase is about $$\pi$$.

{::nomarkdown}{% include am_crossing_mass_dots.html %}{:/nomarkdown}

*Figure 33.* Interactive, with $$v=1$$. Every dot is an equal share of the $$\pi$$. A larger mass opens the gap and spreads the dots. When $$m$$ is large some dots lie outside the frame, which is why even a loop of $$r=3$$ does not quite catch the full $$\pi$$.

If the arrow at the loop's edge is tilted by an angle $$\theta$$ from straight up, its path encloses a solid angle $$2\pi(1-\cos\theta)$$. Half of that gives the enclosed Berry phase $$\gamma(r)$$:

$$\Omega_-=\frac{v^2m}{2(v^2k^2+m^2)^{3/2}},\qquad \gamma(r)=\int_0^r\Omega_-\,2\pi k\,dk=\pi\,\mathrm{sgn}(m)\left(1-\frac{\vert m\vert}{\sqrt{m^2+v^2r^2}}\right).$$

The hill has height $$\sim\frac{v^2}{2m^2}$$ and width $$\sim\vert m\vert/v$$, and "small" and "large" loops mean compared with that width. For $$m=0.02$$ the curve below jumps to 1 almost immediately, because the hill is very narrow. For $$m=0.6$$ it climbs slowly. Both head to the same final value.

<p align='center'><a href="/assets/img/posts/am_crossing_berry_phase_radius.png"><img src="/assets/img/posts/am_crossing_berry_phase_radius.png" width="800" alt="Figure 34"/></a></p>

*Figure 34.* Enclosed Berry phase versus loop radius for $$v=1$$ and three mass sizes.

**Detour: how can a flat circle give a solid angle of $$2\pi$$?**

Two questions come up here. **First, with no SOC, is the circle complete no matter how small the loop is?** Yes. Put the loop at $$k_x=k\cos\varphi$$, $$k_y=k\sin\varphi$$. The arrow is $$\mathbf d=vk(\cos\varphi,\sin\varphi,0)$$, and the sphere records only its direction:

$$\hat{\mathbf d}=(\cos\varphi,\ \sin\varphi,\ 0).$$

The loop size $$k$$ has cancelled. Shrinking the loop makes the arrow shorter, but it still points through every compass direction once. The one condition is that the loop goes around the crossing; if it does not, the arrow only swings out and back and the phase is 0. Since this holds for any loop size, all the curvature must sit exactly at the crossing.

**Second, the circle is flat, so how does it cover $$2\pi$$?** It does not cover it; it *encloses* it. The Earth's equator is a thin line with no area, yet it is the border of the northern hemisphere, which has plenty. On a unit sphere that area is

$$\int_0^{2\pi}\!d\varphi\int_0^{\pi/2}\!\sin\theta\,d\theta=2\pi .$$

One can also picture the arrow tracing a cone. A narrow cone cuts out a small cap on the sphere. Opening the cone wider makes the cap grow, and at 90° the cone goes flat, but by then the cap has grown into the whole hemisphere.

{::nomarkdown}{% include am_crossing_hemisphere.html %}{:/nomarkdown}

*Figure 35.* Interactive. At $$m=0$$, shrinking $$r$$ does not change the circle. With $$m\gt0$$, shrinking $$r$$ closes up the cap.

Taking the hemisphere above or the one below makes no difference. The equator borders both, and with opposite signs they give $$+\pi$$ or $$-\pi$$, which are the same phase since $$e^{i\pi}=e^{-i\pi}=-1$$. That is why an ungapped point has no preferred sign, and why the mass picks one. The $$\pi$$ can also be found with no area at all, by following the lower-band state around the loop:

$$\vert u\rangle=\frac1{\sqrt2}\begin{pmatrix}1\\-e^{i\varphi}\end{pmatrix},\qquad \gamma=\oint i\langle u\vert\partial_\varphi u\rangle\,d\varphi=-\tfrac12\cdot2\pi=-\pi\equiv\pi .$$

**Does this clash with the zero area of Section 7?** No, because they answer different questions:

| Question | No SOC | With SOC |
|---|---|---|
| Where do *all the $$\mathbf k$$ points inside* the loop land? | On the thin circle, so zero area | They fill the cap |
| How much does the *path of the loop* enclose? | Half the sphere, $$2\pi$$ | The same cap, $$2\pi(1-\cos\theta)$$ |

With SOC the two answers match. Without SOC they do not, and the mismatch comes from the crossing itself, where $$\mathbf d=0$$ and the arrow has no direction. **That single point is where the whole $$\pi$$ is hiding.** Adding a mass gives the arrow a direction there (the pole), and the missing hemisphere gets filled in. The great circle of Section 7 runs through both poles while this one is the equator, but that is only a choice of axes. There, SOC pushes the arrow along $$d_y$$; here, the SOC direction was drawn as "up". In both, the no-SOC circle is the one perpendicular to the SOC direction.

**Half quanta must pair up**

The Chern number counts the total curvature in units of $$2\pi$$, so one gapped crossing, with its $$\pm\pi$$, contributes $$\pm\tfrac12$$. An isolated band summed over the whole zone must give a whole number, so the halves have to combine. Either they add, $$\tfrac12+\tfrac12=1$$, which is topological, or they cancel, $$\tfrac12-\tfrac12=0$$, which is trivial. In this model the two spin-↑ points get masses that make their halves add.

<p align='center'><a href="/assets/img/posts/am_crossing_two_half_quanta.png"><img src="/assets/img/posts/am_crossing_two_half_quanta.png" width="800" alt="Figure 36"/></a></p>

*Figure 36.* Two gapped Dirac points add up to $$C=1$$.

| | Before SOC | After SOC (2D) |
|---|---|---|
| The crossing | Exists, carrying a Berry phase $$\pi$$ in one point | Gone: gapped out |
| Chern number of the band | Not defined: the bands touch, so "the lower band" has no meaning there | $$C=\pm1$$, defined and stable |

In 3D on $$k_z=\pi$$ it is different. $$M_z$$ prevents the gap, the Weyl loop survives, and a small loop linked with the nodal line keeps its $$\pi$$. Nothing turns into a Chern number there.

**Why a Chern number can change only when a gap closes**

A sphere cannot be covered 1.3 times. Changing parameters slides the sheet around, stretches it or adds folds, none of which changes the count. The count can jump only if the sheet tears, i.e. some $$\mathbf k$$ loses its address: $$\mathbf d=0$$ and the gap closes. In the language of halves, changing $$C$$ requires a $$+\tfrac12$$ to become a $$-\tfrac12$$, so a mass must change sign, and it has to pass through $$m=0$$ where the gap $$2\vert m\vert$$ vanishes.

In this model, as $$JN\to4t_d$$ the pocket shrinks onto Y, where $$d_x=d_y=0$$ already. When the pocket vanishes $$d_z=0$$ too, so the gap closes at Y (at X for spin ↓). That is the topological transition at $$N_c$$, and above it $$C=0$$. The same logic is why the edge of a topological material must be gapless: going from the bulk ($$C\neq0$$) into the vacuum ($$C=0$$), the integer can change only where the gap closes.

## 9. Edge states

**The Thouless pump: what $$C$$ does at an edge**

Cut a ribbon, finite in $$y$$ and long in $$x$$. For each fixed $$k_x$$ this is a 1D insulator running across the ribbon. Its filled band can be repackaged into **hybrid Wannier functions**: stripes spread along $$x$$ (a plane wave $$e^{ik_xx}$$ has no position in $$x$$) and localized in $$y$$.

<p align='center'><a href="/assets/img/posts/am_crossing_hybrid_wannier.png"><img src="/assets/img/posts/am_crossing_hybrid_wannier.png" width="800" alt="Figure 37"/></a></p>

*Figure 37.* Hybrid Wannier stripes slide in $$y$$ while edge states run along $$x$$.

This whole part makes one claim: **as $$k_x$$ goes once around its loop, every electron stripe slides up by $$C$$ cells** [[7]](#ref-7). Two symbols are needed. The angle $$\phi$$ is just the stripe's height written as an angle, and $$A_y$$ is what gets added up to find it.

{::nomarkdown}{% include am_crossing_stripe_height.html %}{:/nomarkdown}

*Figure 38.* Interactive, for $$C=1$$ (the exact motion is only illustrative). Each $$k_x$$ is one column of the zone, each column has an angle $$\phi$$, and the angle is the stripe height. At the end of the loop the dial is back where it began, but the purple stripe is one cell higher.

**What is $$A_y$$?** Fix $$k_x$$, so only $$k_y$$ is left to vary. Each $$k_y$$ gives one electron wave across the ribbon,

$$\psi_{k_y}(y)=e^{ik_yy}\,u_{k_y}(y).$$

To build a stripe localized at height $$y_0$$, add up the waves from all $$k_y$$ so that they are all in step at $$y_0$$. That means each wave needs its own phase offset:

$$e^{ik_y(y-y_0)}=e^{ik_yy}\,\underbrace{e^{-ik_yy_0}}_{\text{offset, stored in }u}$$

So the stripe's position is hidden in how fast the phase of $$u$$ changes with $$k_y$$, and $$A_y=i\langle u\vert\partial_{k_y}u\rangle$$ is the tool that reads out that rate. With $$u\propto e^{-ik_yy_0}$$, the derivative brings down $$-iy_0$$, and $$i\times(-iy_0)=y_0$$, so here $$A_y$$ is simply the position. In a real crystal $$A_y$$ varies with $$k_y$$, and its average gives the stripe's center. (In $$k$$-space position acts as $$\hat y=i\partial_{k_y}$$, the mirror image of $$\hat p=-i\hbar\partial_y$$, which is another way to see why $$A_y$$ is an average position.)

**What is $$\phi$$?** It is the sum of $$A_y$$ over one full column of $$k_y$$, which has length $$2\pi/a$$ for a cell of size $$a$$ [[8]](#ref-8):

$$\phi(k_x)=\oint A_y\,dk_y=\frac{2\pi}{a}\,\bar y\quad\Longleftrightarrow\quad\bar y(k_x)=\frac{a}{2\pi}\,\phi(k_x).$$

Say $$a=4$$ Å and the stripe sits at 1 Å. Then $$\phi=2\pi\times\tfrac14=90^\circ$$. Shifting a stripe up by $$\Delta y$$ changes $$A_y$$ to $$A_y+\Delta y$$ and $$\phi$$ to $$\phi+\frac{2\pi}{a}\Delta y$$. A one-cell shift adds exactly $$2\pi$$, the same phase, so the position is only defined modulo a cell.

**Two integrals in two directions.** The angle $$\phi$$ integrates along $$k_y$$ (one column of the zone), leaving a number for each $$k_x$$. Stepping across the columns along $$k_x$$ and adding up how $$\phi$$ changes then covers the whole zone:

$$\frac{d\phi}{dk_x}=\oint\partial_{k_x}A_y\,dk_y=\oint(\Omega+\partial_{k_y}A_x)\,dk_y=\oint\Omega\,dk_y$$

$$\Delta\bar y=\frac a{2\pi}\oint\frac{d\phi}{dk_x}dk_x=\frac a{2\pi}\iint\Omega\,d^2k=a\,C .$$

(The $$\partial_{k_y}A_x$$ piece is a slope around a closed column, so it sums to zero.) The integral of a derivative around a closed loop is not zero here because $$\phi$$ is a phase, like a clock hand. After a full loop the hand must point the same way again, but it may have made some whole turns on the way, and that number of turns is $$C$$.

**Escalator.** After one full cycle of $$k_x$$ every stripe has moved up $$C$$ cells. In the bulk nothing visibly changes, as on a fully packed escalator, because each stripe replaces its neighbor. At the ends it is different. The top stripe has nowhere to go, so its state climbs out of the valence band, through the gap, into the conduction band. At the bottom an empty slot opens and a state sinks from conduction into valence. The bulk gap stays open throughout, so these gap-crossing states can only live at the edges.

{::nomarkdown}{% include am_crossing_pump.html %}{:/nomarkdown}

*Figure 39.* Interactive. A cartoon for $$C=1$$. Purple: the electron pushed into the top edge, whose state climbs. Teal ring: the empty slot at the bottom edge, whose state sinks. Real edge states curve, but the counting is the same.

The edge velocity is the band slope, $$v=\frac1\hbar\frac{dE}{dk_x}$$, so a climbing branch moves one way and a sinking branch the other. Counting on one edge gives the rule (number of branches climbing) − (number sinking) $$=C$$. Physically this is the Hall effect: a field along $$x$$ advances $$k_x$$ ($$\hbar\dot k_x=-eE_x$$), the stripes slide in $$y$$, and the Hall conductivity has the quantized size $$\vert\sigma_{xy}\vert=\vert C\vert e^2/h$$.

**The mirror Chern insulator and its edge crossing**

With $$\mathbf N\parallel\hat z$$, $$M_z$$ keeps ↑ ($$-i$$) and ↓ ($$+i$$) apart, so the system is two independent 2D insulators in one physical sheet, with $$C_\uparrow=+1$$ and $$C_\downarrow=-1$$. On the same edge the spin-↑ branch climbs and moves right, while the spin-↓ branch sinks and moves left. Over the same range of $$k_x$$, $$E_\uparrow-E_\downarrow$$ goes from negative to positive, so it passes through zero and the two branches must meet. They cross instead of gapping, because their $$M_z$$ labels differ. To open a gap, a term would have to flip spin ($$\sigma_x$$, $$\sigma_y$$), which $$M_z$$ forbids.

$$C_\uparrow+C_\downarrow=0\ (\text{no charge Hall}),\qquad \vert C_M\vert=\left\vert\frac{C_{+i}-C_{-i}}2\right\vert=1\ (\text{quantum spin Hall}).$$

<p align='center'><a href="/assets/img/posts/am_crossing_edge_bands_cross.png"><img src="/assets/img/posts/am_crossing_edge_bands_cross.png" width="800" alt="Figure 40"/></a></p>

*Figure 40.* Why the spin-↑ and spin-↓ edge bands must cross. The opposite edge is the mirror image (↑ sinks, ↓ climbs).

Only the net count is guaranteed; extra climb/sink pairs of one spin can appear and annihilate. If something breaks $$M_z$$ (a tilted Néel vector, a substrate), ↑ and ↓ mix, the edge crossing gaps, and nothing topological remains.

**How can an "insulator" have a band crossing?** The two happen in different places. In the bulk, SOC gaps the crossing of ↑A with ↑B at every $$\mathbf k$$, so the inside of the sheet insulates. At the edge, the ↑ and ↓ edge bands cross inside that gap, and SOC cannot touch this crossing, so the boundary conducts. Which side of the transition the material sits on decides whether the edge bands exist:

<p align='center'><a href="/assets/img/posts/am_crossing_weak_strong.png"><img src="/assets/img/posts/am_crossing_weak_strong.png" width="800" alt="Figure 41"/></a></p>

*Figure 41.* Both panels have a bulk gap. For $$N\lt N_c$$ two edge bands cross it; for $$N\gt N_c$$ the gap is empty.

For $$N\lt N_c$$, i.e. $$JN\lt4t_d$$, $$d_z^\uparrow$$ is negative in some places and positive in others, the inverted pocket exists, and $$C_{\uparrow,\downarrow}=\pm1$$. For $$N\gt N_c$$, $$d_z^\uparrow$$ is positive everywhere, $$C_\uparrow=C_\downarrow=0$$, and nothing forces an edge band to exist.

**Two different "crossings", not to be mixed up**

The usual picture from Bi₂Se₃ and HgTe [[9]](#ref-9)[[10]](#ref-10) still applies: inverted bands plus a gap-opening term give a nonzero invariant, the vacuum has zero, so the gap must close at the boundary. Two refinements are needed. First, band inversion does not have to come from SOC. In Bi₂Se₃ SOC both inverts and opens the gap. Here the magnetism controls the inversion ($$JN$$ against $$t_d$$) and SOC only opens the gap. "Band inversion" is a stand-in for the real criterion, a nonzero invariant. Second, the boundary is forced to carry gapless edge bands, not necessarily a crossing. A plain $$C=1$$ insulator has one chiral branch and no crossing. An edge Dirac point appears only for a pair of counter-moving branches, and that crossing is itself symmetry-protected: by time reversal (a Kramers pair) in HgTe, and by $$M_z$$ here, since an altermagnet breaks time reversal.

| | Mirror-protected bulk crossing | Boundary crossing (bulk–boundary) |
|---|---|---|
| Where | Bulk bands, at specific $$\mathbf k$$ | Only at the edge, in real space |
| State of the bulk | Gapless (semimetal) | Gapped (insulator) |
| Why the bands meet | Two bulk states swap order along a symmetry line | Bulk invariant differs from the vacuum's |
| Why they do not repel | Different mirror labels | The gap must close between bulk and vacuum (plus labels for the edge pair) |
| How to check | Locally: labels at one $$\mathbf k$$ | Globally: an integral over the zone |
| What destroys it | Breaking that mirror | Closing the bulk gap, or breaking the edge's protecting symmetry |

In this model they happen in sequence: the bulk crossing is gapped by SOC to produce the invariant, and the invariant forces the edge crossing.

## 10. Up/down crossings and the Hall effect

The $$d$$-wave sign change of $$\Delta=E_\uparrow-E_\downarrow$$ is an inversion too. So apply the sphere recipe to the ↑/↓ pair, with the latitude from $$\Delta$$ and the longitude from a term that mixes ↑ and ↓. Three things stop it from giving a Chern number in these models.

**No swirl.** Without SOC, or in 2D with $$\mathbf N\parallel\hat z$$, nothing mixes ↑ and ↓. Every $$\mathbf k$$ sits at a pole or has no address (the nodal lines), so the area is zero and $$C=0$$.

**The altermagnet's own symmetry cancels it.** A 90° rotation plus time reversal maps "↑ on top" lobes onto "↓ on top" lobes. Rotation keeps a Chern number and time reversal flips it, so $$C=-C=0$$. (For in-plane moments in a flat sheet, $$M_z\mathcal T$$ does the same.) The A/B pocket escapes because the partner that cancels it, spin ↓'s pocket, lives in a separate $$M_z$$ sector, so each copy keeps its $$\pm1$$.

<p align='center'><a href="/assets/img/posts/am_crossing_pocket_vs_lobes.png"><img src="/assets/img/posts/am_crossing_pocket_vs_lobes.png" width="800" alt="Figure 42"/></a></p>

*Figure 42.* The inverted island for A versus B compared with the $$d$$-wave lobes for ↑ versus ↓ (shown for the upper pair of bands).

**Wrong energy.** The degenerate ↑/↓ partners sit on the same side of the main A/B gap, so a gap between them would lie inside the bands and not at the Fermi level. This one deserves a closer look. Think of the Fermi energy $$E_F$$ as a waterline: states below it are filled, states above it are empty. A gap controls the Hall response of an insulator only if the waterline sits inside that gap.

Two sublattices times two spins gives four bands, and the big A/B gap sorts them into two filled bands at the bottom and two empty bands at the top. Each group contains one ↑ band and one ↓ band. These are the partners, and on the diagonal nodal lines the partners within a group touch each other.

<p align='center'><a href="/assets/img/posts/am_crossing_wrong_energy.png"><img src="/assets/img/posts/am_crossing_wrong_energy.png" width="800" alt="Figure 43"/></a></p>

*Figure 43.* The bands followed from Y to X. The up/down crossings, and any small gaps opened there, sit away from the Fermi level.

In an insulator, the quantized Hall conductivity adds up the Chern numbers of every filled band:

$$\vert\sigma_{xy}\vert=\frac{e^2}{h}\,\vert C\vert,\qquad C=\sum_{n\,\in\,\text{filled}}C_n .$$

Suppose some SOC term $$g(\mathbf k)$$ does mix ↑ and ↓. Near a crossing, the two partners become

$$E_\pm=\bar E\pm\tfrac12\sqrt{\Delta^2+4\vert g\vert^2},$$

so a small gap of $$2\vert g\vert$$ opens where $$\Delta=0$$. But both partners are still far below $$E_F$$, so both stay filled, and any Berry curvature the mixing gives to one it gives to the other with the opposite sign:

$$\Omega_+^{\rm mix}=-\,\Omega_-^{\rm mix}\quad\Rightarrow\quad(+c)+(-c)=0 .$$

The empty pair above $$E_F$$ does not count at all. So the total $$C$$ can change only if the *main A/B gap* closes and reopens, because that is the only gap separating filled from empty states. The A/B inversion is different precisely because it swaps a filled band with an empty one. Only the filled one is counted, so its $$\pm1$$ has no filled partner from the same swap to cancel it.

:::info
**"Wrong energy" is not a law.** It is a statement about where these models put $$E_F$$. If doping moves $$E_F$$ to the ↑/↓ crossing, one partner can be filled while the other is empty, and the cancellation is no longer complete. In metals where SOC partly gaps up/down crossings (e.g. the 3D rutile case with an in-plane Néel vector, where symmetry allows a Hall response [[11]](#ref-11)), the near-touching spots pile up Berry curvature and can give a sizable but unquantized anomalous Hall effect.
:::

**Does an anomalous Hall effect need topological bands?**

No. The intrinsic anomalous Hall effect (AHE) is

$$\sigma_{xy}=-\frac{e^2}{\hbar}\sum_n\int\frac{d^2k}{(2\pi)^2}f(\varepsilon_{n\mathbf k})\,\Omega_n(\mathbf k),$$

where $$f$$ is the Fermi occupation. Berry curvature is local, and almost any band in a magnet with SOC has hills and valleys of it. The Chern number is the total over a *full* band. In an insulator the integral of each filled band becomes $$2\pi C_n$$, so $$\vert\sigma_{xy}\vert=\vert C\vert e^2/h$$: $$C\neq0$$ is needed, and the result is quantized. (The sign depends on conventions; with the formula above it is $$\sigma_{xy}=-Ce^2/h$$.) In a metal the Fermi surface cuts bands partway, so only part of each band's curvature is added. The result can take any value, and can be large even if every band has $$C=0$$.

<p align='center'><a href="/assets/img/posts/am_crossing_ahe_partial_band.png"><img src="/assets/img/posts/am_crossing_ahe_partial_band.png" width="800" alt="Figure 44"/></a></p>

*Figure 44.* A $$C=0$$ band can still give an AHE when it is partly filled.

| Situation | Needs a topological band? | Size of $$\sigma_{xy}$$ |
|---|---|---|
| Quantum anomalous Hall (Fermi level in the gap) | Yes, $$C\neq0$$ | Exactly $$\vert C\vert e^2/h$$ |
| Intrinsic AHE in a magnetic metal | No, just Berry curvature near $$E_F$$ | Any value |
| Extrinsic AHE (skew scattering, side jump) | No | Depends on disorder |

Topology helps without being required [[12]](#ref-12). Weyl points and gapped crossings concentrate curvature: an ideal magnetic Weyl semimetal with a node separation $$\Delta k$$ gives $$\sigma_{xy}\approx\frac{e^2}{h}\frac{\Delta k}{2\pi}$$ [[13]](#ref-13), which is part of why Co₃Sn₂S₂ [[14]](#ref-14) and Mn₃Sn [[15]](#ref-15) have a large AHE. Any AHE needs broken time reversal, no symmetry forcing $$\sigma_{xy}=0$$, and, in collinear magnets, SOC. The symmetry side is covered in the [post on the Hall vector](https://iris2020.net/2026-12-23-hall-vector-symmetry/).

:::info
**In a flat 2D sheet, in-plane moments do not give a charge Hall effect.** "Reflect through the sheet, then reverse time" ($$M_z\mathcal T$$) leaves in-plane spins unchanged, so it is a symmetry, and it flips $$\sigma_{xy}$$, hence $$\sigma_{xy}=0$$. Out-of-plane moments also give no charge Hall effect ($$C_\uparrow+C_\downarrow=0$$) but do give the quantum spin Hall effect. The statement "in-plane moments give an AHE" holds in 3D rutile, or in 2D only when something breaks the top/bottom equivalence (a substrate, a perpendicular field, a Janus structure).
:::

## 11. Summary

**Why the same-spin crossing is special.** Surviving SOC on some plane is not what is special: in 3D the up/down nodes survive on $$k_z=0$$ just as the same-spin loops survive on $$k_z=\pi$$. What is special is the origin. Up/down nodes are pinned by symmetry wherever the operation swapping A and B fixes $$\mathbf k$$. Same-spin crossings come from a **band inversion**: they exist only while $$\vert JN/4t_d\vert\lt1$$, they move with $$N$$, and they can be created and annihilated. That inversion is the ingredient that, gapped by SOC with a swirl, gives Chern bands, the quantum spin Hall effect, and a transition tunable by temperature (through $$N$$) or strain (through $$t_d$$).

| Case | Same-spin crossing (A↔B, one spin) | Up/down crossing (Zeeman node) |
|---|---|---|
| 2D, no SOC | Dirac points on the zone edge (lattice mirror labels); exist for $$\vert JN/4t_d\vert\le1$$ | Nodal lines on the diagonals (spin conserved) |
| 2D, SOC, $$\mathbf N\parallel\hat z$$ | Gapped → $$C_\uparrow=+1$$, $$C_\downarrow=-1$$: mirror Chern insulator, gapless helical edges protected by $$M_z$$ | Survive (spin still conserved) |
| 2D, SOC, $$\mathbf N\parallel\hat x$$ or $$\hat y$$ | Survive ($$M_x$$, $$C_{2x}$$ or $$M_y$$, $$C_{2y}$$): semimetal | Lifted (spins mix) |
| 2D, SOC, $$\mathbf N$$ diagonal | Gapped, trivial ($$C=0$$, forced by $$M_z\mathcal T$$) | Lifted |
| 3D, no SOC | Nodal loops on $$k_z=\pi$$ (lattice $$M_z$$ label) | Nodal planes |
| 3D, SOC, $$\mathbf N\parallel\hat z$$ | Survive on $$k_z=\pi$$ as Weyl nodal loops ($$M_z$$ labels differ) | Gapped on $$k_z=\pi$$; survive as lines on $$k_z=0$$ |

The topological chain fits in five lines:

1. Each $$\mathbf k$$ has an address on a sphere: latitude from $$d_z$$ (A vs B), longitude from $$(d_x,d_y)$$. A zero-length $$\mathbf d$$ is a hole and a gap closing.
2. $$C$$ is how many times the whole zone, placed by address, covers the sphere, $$C=\frac1{2\pi}\iint\Omega\,d^2k$$.
3. **Inversion** ($$d_z\lt0$$ in a pocket) lets part of the zone reach the southern half.
4. **The swirl from SOC** ($$d_y$$ making the longitude go once around the pocket) spreads that pocket over the whole southern half and patches the holes.
5. The pocket covers the south and the rest covers the north, so $$C=\pm1$$. It can change only by closing the gap, which is why the edge to the vacuum ($$C=0$$) must carry gapless states, and why the transition at $$N_c$$ happens through a gap closing at Y.

## References

<a name="ref-1"></a>[1] L. Šmejkal, J. Sinova, and T. Jungwirth, [*Beyond conventional ferromagnetism and antiferromagnetism: A phase with nonrelativistic spin and crystal rotation symmetry*](https://doi.org/10.1103/PhysRevX.12.031042), Phys. Rev. X **12**, 031042 (2022).

<a name="ref-2"></a>[2] D. S. Antonenko, R. M. Fernandes, and J. W. F. Venderbos, [*Mirror Chern bands and Weyl nodal loops in altermagnets*](https://arxiv.org/abs/2402.10201), Phys. Rev. Lett. **134**, 096703 (2025).

<a name="ref-3"></a>[3] C. L. Kane and E. J. Mele, [*Quantum spin Hall effect in graphene*](https://doi.org/10.1103/PhysRevLett.95.226801), Phys. Rev. Lett. **95**, 226801 (2005).

<a name="ref-4"></a>[4] P. Keßler *et al.*, [*Absence of magnetic order in RuO₂: insights from μSR spectroscopy and neutron diffraction*](https://arxiv.org/abs/2405.10820), npj Spintronics **2**, 50 (2024).

<a name="ref-5"></a>[5] D. J. Thouless, M. Kohmoto, M. P. Nightingale, and M. den Nijs, [*Quantized Hall conductance in a two-dimensional periodic potential*](https://doi.org/10.1103/PhysRevLett.49.405), Phys. Rev. Lett. **49**, 405 (1982).

<a name="ref-6"></a>[6] D. Xiao, M.-C. Chang, and Q. Niu, [*Berry phase effects on electronic properties*](https://doi.org/10.1103/RevModPhys.82.1959), Rev. Mod. Phys. **82**, 1959 (2010).

<a name="ref-7"></a>[7] D. J. Thouless, [*Quantization of particle transport*](https://doi.org/10.1103/PhysRevB.27.6083), Phys. Rev. B **27**, 6083 (1983).

<a name="ref-8"></a>[8] R. D. King-Smith and D. Vanderbilt, [*Theory of polarization of crystalline solids*](https://doi.org/10.1103/PhysRevB.47.1651), Phys. Rev. B **47**, 1651 (1993).

<a name="ref-9"></a>[9] H. Zhang *et al.*, [*Topological insulators in Bi₂Se₃, Bi₂Te₃ and Sb₂Te₃ with a single Dirac cone on the surface*](https://doi.org/10.1038/nphys1270), Nat. Phys. **5**, 438 (2009).

<a name="ref-10"></a>[10] B. A. Bernevig, T. L. Hughes, and S.-C. Zhang, [*Quantum spin Hall effect and topological phase transition in HgTe quantum wells*](https://doi.org/10.1126/science.1133734), Science **314**, 1757 (2006).

<a name="ref-11"></a>[11] L. Šmejkal, R. González-Hernández, T. Jungwirth, and J. Sinova, [*Crystal time-reversal symmetry breaking and spontaneous Hall effect in collinear antiferromagnets*](https://doi.org/10.1126/sciadv.aaz8809), Sci. Adv. **6**, eaaz8809 (2020).

<a name="ref-12"></a>[12] N. Nagaosa, J. Sinova, S. Onoda, A. H. MacDonald, and N. P. Ong, [*Anomalous Hall effect*](https://doi.org/10.1103/RevModPhys.82.1539), Rev. Mod. Phys. **82**, 1539 (2010).

<a name="ref-13"></a>[13] A. A. Burkov and L. Balents, [*Weyl semimetal in a topological insulator multilayer*](https://doi.org/10.1103/PhysRevLett.107.127205), Phys. Rev. Lett. **107**, 127205 (2011).

<a name="ref-14"></a>[14] E. Liu *et al.*, [*Giant anomalous Hall effect in a ferromagnetic kagome-lattice semimetal*](https://doi.org/10.1038/s41567-018-0234-5), Nat. Phys. **14**, 1125 (2018).

<a name="ref-15"></a>[15] S. Nakatsuji, N. Kiyohara, and T. Higo, [*Large anomalous Hall effect in a non-collinear antiferromagnet at room temperature*](https://doi.org/10.1038/nature15723), Nature **527**, 212 (2015).
