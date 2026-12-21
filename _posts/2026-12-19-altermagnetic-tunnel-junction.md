---
layout: post
title: Altermagnetic tunnel junctions -- reading a magnet with no net moment
date: 2026-12-19
tags: [altermagnet, application, learning notes]
author: Yuanpeng Zhang
comments: true
use_math: true
---

A [previous post]({% post_url 2026-12-19-mnte-am-nc %}) described a MnTe/PMN-PT memory element in which strain shifts the Néel temperature and changes the resistance. That device works, but nothing in its mechanism needs an altermagnet: any magnet with a strain-sensitive ordering temperature near room temperature would do. The property that sets altermagnets apart, the momentum-dependent spin splitting of their bands [1], is not used.

This post looks at a device where that splitting does the essential work: the **altermagnetic tunnel junction (AMTJ)**. The story has four parts:

1. what the device looks like;
2. how the spin splitting produces a large resistance change, with a simple counting model;
3. what has been seen in experiments;
4. how such a junction could serve as an artificial synapse, including the altermagnet's own *spin-splitter* current as a way to write it.

## 1. The device

The best-studied design is the all-rutile stack RuO₂ / TiO₂ / RuO₂ [2, 3]. It is built like the magnetic tunnel junction (MTJ) in a hard-disk read head or an MRAM cell, with one change: both ferromagnetic electrodes are replaced by altermagnets, so neither electrode carries a net magnetic moment.

![RuO2/TiO2/RuO2 altermagnetic tunnel junction]({{ '/assets/img/posts/amtj-device.svg' | relative_url }})

- The **fixed layer** (bottom RuO₂) has its Néel vector $\mathbf L_2$ pinned. It is the reference.
- The **free layer** (top RuO₂) has a Néel vector $\mathbf L_1$ that can be switched. It stores the information.
- The **barrier** is a thin (~1 nm) crystalline TiO₂ layer. Electrons cross it by quantum tunneling.

Reading is done with a small vertical current. The resistance is low when $\mathbf L_1$ is parallel to $\mathbf L_2$ and high when $\mathbf L_1$ points the opposite way ($-\mathbf L_2$). First-principles transport calculations predict a tunneling magnetoresistance (TMR) of up to about 500% for this stack [2], comparable to commercial Fe/MgO/Fe junctions.

This is surprising at first sight. In an ordinary MTJ, the resistance change comes from the electrodes being spin-polarized as a whole. An altermagnet has no overall spin polarization. Section 2 explains where the effect comes from.

## 2. How the spin splitting produces the resistance change

### 2.1 Two rules of tunneling

During reading, an electron starts in the bottom (fixed) layer, crosses the barrier, and lands in the top (free) layer. Two rules govern the crossing:

1. **Spin is conserved.** A spin-↑ electron arrives as spin ↑ and can only enter an empty spin-↑ state of the top layer.
2. **In-plane momentum is conserved.** The electron's momentum has a vertical part (along the current) and an in-plane part $\mathbf k_\parallel=(k_x,k_y)$. A crystalline, lattice-matched barrier leaves $\mathbf k_\parallel$ unchanged, so in momentum space the electron travels straight up. It must find a state in the top layer with the *same* $\mathbf k_\parallel$ and the *same* spin.

Each value of $\mathbf k_\parallel$ therefore acts as a separate **channel**: electrons with different $\mathbf k_\parallel$ never mix, and the junction behaves like many small wires in parallel.

### 2.2 The picture

The ovals in the figure below show, for each layer, the in-plane momenta at which electron states exist at the Fermi energy (the energy at which conduction happens). In an altermagnet the ↑ and ↓ states lie on differently shaped curves: here the ↑ curve is stretched along $k_x$ and the ↓ curve along $k_y$. Both curves enclose the same area, so the layer as a whole has as many ↑ as ↓ states. Reversing the Néel vector swaps the two shapes.

![Momentum and spin matching in an altermagnetic tunnel junction]({{ '/assets/img/posts/amtj-momentum-matching.svg' | relative_url }})

Reading the figure:

- One electron is selected in the bottom layer (filled coral dot). It lies on the ↑ curve at large $k_x$: a spin-↑ electron moving mostly along $k_x$ in the plane.
- It tunnels straight up (purple dashed path), keeping its spin and its $\mathbf k_\parallel$.
- **Left column (same Néel vector).** The top layer's ↑ curve has the same shape, so a ↑ state exists at the same $\mathbf k_\parallel$ (filled dot). The electron passes.
- **Right column (reversed Néel vector).** The ↑ and ↓ shapes are swapped. At that $\mathbf k_\parallel$ only a ↓ state exists (hollow circle). The ↑ electron has nowhere to go and is blocked.

The same reasoning applies to an electron moving along $k_y$, with ↑ and ↓ exchanged. Reversing the free layer's Néel vector therefore blocks most channels, and the resistance rises.

In an ordinary collinear antiferromagnet the ↑ and ↓ curves are identical, so reversing the Néel vector changes nothing: $\mathbf L$ and $-\mathbf L$ are electrically indistinguishable. The momentum-dependent spin splitting is exactly what makes the reversal visible.

### 2.3 Jullière's model and why it fails here

For ordinary ferromagnetic junctions, the standard estimate of the TMR is the model of M. Jullière (1975) [4]. It assumes only the first tunneling rule (spin conservation) and takes the current in each spin channel to be proportional to the number of states on the bottom side times the number on the top side.

Each electrode is described by its spin polarization at the Fermi energy,

$$
p=\frac{N_\uparrow-N_\downarrow}{N_\uparrow+N_\downarrow},\qquad N_\uparrow\propto\tfrac{1+p}{2},\quad N_\downarrow\propto\tfrac{1-p}{2}.
$$

Adding the ↑→↑ and ↓→↓ contributions gives, for the two alignments,

$$
G_{\text{same}}\propto N^{\text{bot}}_\uparrow N^{\text{top}}_\uparrow+N^{\text{bot}}_\downarrow N^{\text{top}}_\downarrow=\tfrac12\,(1+p_{\text{bot}}\,p_{\text{top}}),
$$

$$
G_{\text{reversed}}\propto N^{\text{bot}}_\uparrow N^{\text{top}}_\downarrow+N^{\text{bot}}_\downarrow N^{\text{top}}_\uparrow=\tfrac12\,(1-p_{\text{bot}}\,p_{\text{top}}),
$$

and the relative change in conductance is

$$
\mathrm{TMR}=\frac{G_{\text{same}}-G_{\text{reversed}}}{G_{\text{reversed}}}=\frac{2\,p_{\text{bot}}\,p_{\text{top}}}{1-p_{\text{bot}}\,p_{\text{top}}}.
$$

Applied to an altermagnet as a whole, this gives zero, since $p=0$. The figure above shows why the whole-layer average is the wrong quantity: because $\mathbf k_\parallel$ is conserved, the channels cannot be lumped together. As Shao *et al.* put it, the effect is understood by matching the momentum-dependent spin-polarized conduction channels of the two electrodes rather than through any global spin polarization [2, 5].

### 2.4 Applying the model channel by channel

The fix is to apply Jullière's counting to each channel separately and then add up the channels. For each $\mathbf k_\parallel$, count the states of each spin and define that channel's own polarization:

$$
p(\mathbf k_\parallel)=\frac{N_\uparrow(\mathbf k_\parallel)-N_\downarrow(\mathbf k_\parallel)}{N_\uparrow(\mathbf k_\parallel)+N_\downarrow(\mathbf k_\parallel)} .
$$

Three cases are useful to name:

- **Fully polarized channel:** only one spin has states at that $\mathbf k_\parallel$, so $p=+1$ (only ↑) or $p=-1$ (only ↓).
- **Partly polarized channel:** both spins have states, in unequal numbers, so $0< \vert p \vert <1$.
- **Unpolarized channel:** equal numbers, so $p=0$.

![Fully, partly and unpolarized tunneling channels]({{ '/assets/img/posts/amtj-channel-polarization.svg' | relative_url }})

In the left panel, point A lies only on the ↑ curve (fully polarized, $p=+1$), point B only on the ↓ curve ($p=-1$), and point C where the two curves cross ($p=0$). The ovals are a cartoon. In a real crystal the Fermi surface is three-dimensional, so at one $\mathbf k_\parallel$ an electron can still take several values of the vertical momentum $k_z$, and several bands can contribute. Counting all states at that $\mathbf k_\parallel$ may give, for example, two ↑ states and one ↓ state (middle bar group, $p=1/3$). Spin-degenerate bands add equal numbers of ↑ and ↓ states at every $\mathbf k_\parallel$ and pull all channels toward $p=0$; they are known to limit the achievable TMR [13].

Since both layers are made of the same material, in the parallel alignment $p_{\text{top}}=p_{\text{bot}}=p(\mathbf k_\parallel)$, and in the reversed alignment the top layer flips sign, $p_{\text{top}}=-p(\mathbf k_\parallel)$. Each channel then contributes

$$
G_{\text{same}}(\mathbf k_\parallel)\propto 1+p(\mathbf k_\parallel)^2,\qquad G_{\text{reversed}}(\mathbf k_\parallel)\propto 1-p(\mathbf k_\parallel)^2 .
$$

The reversed-state conductance of a channel depends strongly on how polarized it is:

- fully polarized ($p=\pm1$): $1-1=0$, the channel is completely blocked;
- partly polarized ($p=1/3$): $1-\tfrac19=\tfrac89$, most of it still passes because the extra ↓ state offers a landing place;
- unpolarized ($p=0$): unchanged, the channel conducts equally in both states.

The more channels are fully polarized, the larger the resistance change.

### 2.5 A toy estimate

To get a number, the channel polarization can be modelled as a smooth function of the in-plane direction of travel $\phi$ (with $\phi=0$ along $k_x$), following the d-wave symmetry of the splitting:

$$
p(\phi)=p_0\cos 2\phi .
$$

This describes channels that are mostly ↑ along $k_x$ ($\phi=0^\circ$), mostly ↓ along $k_y$ ($\phi=90^\circ$), and balanced along the diagonals. The parameter $p_0$ is the polarization of the best channels: $p_0=1$ means the channels along $k_x$ and $k_y$ (like A and B) are fully polarized, while those in between are only partly polarized, down to zero on the diagonals (like C).

![Channel polarization averages to zero but its square does not]({{ '/assets/img/posts/amtj-p-phi.svg' | relative_url }})

The average of $p(\phi)$ over all directions is zero; this is the statement that the layer as a whole is spin-neutral. The conductance, however, depends on $p^2$, which is never negative and averages to $\langle\cos^2 2\phi\rangle=\tfrac12$. Summing over all directions:

$$
G_{\text{same}}\propto 1+\tfrac{p_0^2}{2},\qquad G_{\text{reversed}}\propto 1-\tfrac{p_0^2}{2},\qquad
\mathrm{TMR}=\frac{p_0^2}{1-p_0^2/2}.
$$

For $p_0=1$ this gives 200%, from electrodes with zero net spin polarization. Full band-structure calculations for RuO₂/TiO₂/RuO₂ give up to ~500% [2], because the real Fermi surface contains regions of $\mathbf k_\parallel$ with no state of the required spin at all in the reversed alignment, more than this smooth cartoon assumes. Related designs, such as other facets, push the predicted numbers higher still [5].

### 2.6 Practical requirements

Two conditions follow from the mechanism:

- **The barrier must conserve $\mathbf k_\parallel$.** An amorphous barrier (such as the AlOₓ of early MTJs) scrambles the in-plane momentum, mixes ↑ and ↓ channels, and averages the effect away. Epitaxial, lattice-matched stacks such as the all-rutile RuO₂/TiO₂/RuO₂ are needed.
- **The crystal facet matters.** If one electrode is replaced by a ferromagnet, whose polarization is the same in every channel, the contributions of the altermagnet's ↑-rich and ↓-rich channels cancel for transport along RuO₂ [001], and the calculated TMR is almost zero [6]. A tilted facet such as (110) breaks this cancellation [5, 6].

## 3. Has it been seen?

Partly. Noh *et al.* (2025) fabricated RuO₂-based tunnel junctions and observed a TMR that depends on the direction of the RuO₂ Néel vector and reverses sign when the Néel vector is inverted [7]. This sign reversal is the experimental fingerprint of a readout that is odd in $\mathbf L$, which an ordinary antiferromagnet cannot provide.

Two caveats apply:

- The measured devices paired RuO₂ with a ferromagnetic layer, not RuO₂ with RuO₂. The all-altermagnet junction of Section 1 remains a prediction.
- Whether RuO₂ is magnetically ordered at all is debated. Muon spin rotation measurements found no magnetic order in bulk RuO₂ [8], and the observation in Ref. [7] was presented partly as evidence for altermagnetism in thin films. More robust altermagnets, such as MnTe and CrSb, are therefore attractive as electrodes for the same design.

## 4. How it becomes a synapse

### 4.1 Storing an analog weight

A neural-network weight needs many levels, not just two. The free layer can provide them by breaking into domains. If a fraction $x$ of the free layer's area has its Néel vector parallel to the fixed layer and the rest is reversed, the junction acts as two resistors in parallel:

$$
G(x)\approx x\,G_{\text{same}}+(1-x)\,G_{\text{reversed}} .
$$

![Analog weight from the domain fraction of the free layer]({{ '/assets/img/posts/amtj-synapse-domains.svg' | relative_url }})

Moving domain walls changes $x$ continuously, so $G$ becomes an analog weight. Compared with the few-percent window of the strain-tuned MnTe device, the window here is set by the TMR and can reach hundreds of percent, which makes the levels easier to separate.

### 4.2 Reading

Reading uses a small vertical tunneling current, which does not disturb the domains. In a crossbar array, each junction sits at the crossing of a row and a column, and the column currents give the weighted sums $I_j=\sum_i G_{ij}V_i$ directly.

### 4.3 Writing with the altermagnet's own spin-splitter current

To change $x$, a torque must act on the free layer. Besides spin-orbit torque from a heavy metal and strain from a piezoelectric substrate (as in the MnTe device), altermagnets offer a third option that relies again on their spin-split bands: the **spin-splitter effect** [9].

**Conductivity is a matrix.** In a crystal, Ohm's law reads $\mathbf j=\sigma\,\mathbf E$, where $\sigma$ is a matrix rather than a single number. The current therefore does not have to run parallel to the field: it leans toward the direction in which the crystal conducts best. In the plane containing the current ($x$) and a second axis ($z$), a symmetric conductivity tensor has the general form

$$
\sigma=\begin{pmatrix}\sigma_{xx} & \sigma_{xz}\\ \sigma_{xz} & \sigma_{zz}\end{pmatrix}.
$$

The diagonal entries say how well each axis conducts. The off-diagonal entry $\sigma_{xz}$ is what bends the current: a field along $x$ alone produces a current with a $z$ part equal to $\sigma_{xz}E$.

**One tensor per spin.** Because the ↑ and ↓ Fermi surfaces are stretched along different directions (Section 2.2), the two spins conduct differently, and each has its own conductivity tensor. A minimal form is

$$
\sigma^{\uparrow}=\begin{pmatrix}\sigma_0 & \sigma_1\\ \sigma_1 & \sigma_0\end{pmatrix},\qquad
\sigma^{\downarrow}=\begin{pmatrix}\sigma_0 & -\sigma_1\\ -\sigma_1 & \sigma_0\end{pmatrix}.
$$

Two choices are built in. First, $\sigma_{xx}=\sigma_{zz}=\sigma_0$: on average both axes conduct equally well. Second, the off-diagonal term is $+\sigma_1$ for ↑ and $-\sigma_1$ for ↓, and this sign is the only difference between the spins.

The minus sign is not an arbitrary choice. In an altermagnet the ↓ band is the ↑ band rotated by $90^\circ$; this rotation is the symmetry that links the two magnetic sublattices. Rotating the ↑ tensor by $90^\circ$ with $$R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$$ gives

$$
R\,\sigma^{\uparrow}R^{T}
=\begin{pmatrix}0&-1\\1&0\end{pmatrix}
\begin{pmatrix}\sigma_0&\sigma_1\\ \sigma_1&\sigma_0\end{pmatrix}
\begin{pmatrix}0&1\\-1&0\end{pmatrix}
=\begin{pmatrix}\sigma_0&-\sigma_1\\ -\sigma_1&\sigma_0\end{pmatrix}=\sigma^{\downarrow}.
$$

So "the ↓ Fermi surface is the ↑ one turned by $90^\circ$" translates directly into "the off-diagonal term changes sign."

**Where each spin conducts best.** The directions in which the current runs exactly parallel to the field are the eigenvectors of the tensor:

$$
\sigma^{\uparrow}\begin{pmatrix}1\\1\end{pmatrix}=(\sigma_0+\sigma_1)\begin{pmatrix}1\\1\end{pmatrix},\qquad
\sigma^{\uparrow}\begin{pmatrix}1\\-1\end{pmatrix}=(\sigma_0-\sigma_1)\begin{pmatrix}1\\-1\end{pmatrix}.
$$

↑ electrons conduct best along the $+45^\circ$ diagonal, with conductivity $\sigma_0+\sigma_1$, and worst along $-45^\circ$, with $\sigma_0-\sigma_1$. For ↓ electrons the two diagonals are swapped.

**The two spin currents.** Now apply a field along $x$, $\mathbf E=E\,\hat x=(E,0)$. Each current component is a row of the matrix times the field. Because $E_z=0$, only the first column of each matrix matters:

$$
\mathbf j^{\uparrow}=\begin{pmatrix}\sigma_0&\sigma_1\\ \sigma_1&\sigma_0\end{pmatrix}\begin{pmatrix}E\\0\end{pmatrix}=\begin{pmatrix}\sigma_0E\\ \sigma_1E\end{pmatrix},\qquad
\mathbf j^{\downarrow}=\begin{pmatrix}\sigma_0&-\sigma_1\\ -\sigma_1&\sigma_0\end{pmatrix}\begin{pmatrix}E\\0\end{pmatrix}=\begin{pmatrix}\sigma_0E\\ -\sigma_1E\end{pmatrix}.
$$

The $x$ parts are equal and the $z$ parts are opposite: the ↑ electrons drift slightly toward $+z$ and the ↓ electrons toward $-z$. Adding and subtracting the two currents separates what charge does from what spin does:

$$
\mathbf j^{\uparrow}+\mathbf j^{\downarrow}=2\sigma_0E\,\hat x,\qquad
j_s^{z}=j^{\uparrow}_z-j^{\downarrow}_z=2\sigma_1E .
$$

The charge current flows straight along the field, while no net charge moves along $z$. Spin does move along $z$, however: ↑ goes up and ↓ goes down. This is a **pure spin current** flowing sideways. (A conventional spin current also carries a factor $\hbar/2e$, which is left out here.)

Each spin current is tilted from $x$ by

$$
\theta=\arctan\frac{\sigma_1E}{\sigma_0E}=\arctan\frac{\sigma_1}{\sigma_0},
$$

so the two separate by $2\theta$. For RuO₂, calculations give a separation of about 34° between the ↑ and ↓ currents, corresponding to $\sigma_1/\sigma_0=\tan 17^\circ\approx0.31$ [9].

![Spin-splitter current in an altermagnet]({{ '/assets/img/posts/altermagnet-spin-splitter.svg' | relative_url }})

**Reading panel (a).** Each ellipse is a picture of one spin's tensor. Let a unit field $\hat{\mathbf E}$ point in every direction around the dotted circle, and draw the current $\sigma\hat{\mathbf E}$ it produces each time. The tips of these current vectors trace out an ellipse:

- its long axis lies along the best-conducting direction and has length $\sigma_0+\sigma_1$;
- its short axis lies along the worst-conducting direction and has length $\sigma_0-\sigma_1$.

The solid coral ellipse belongs to ↑ and is tilted toward $+45^\circ$; the dashed green one belongs to ↓ and is tilted toward $-45^\circ$. They are the conductivity counterparts of the stretched ↑ and ↓ Fermi surfaces of Section 2.2, but drawn in real space ($x$, $z$) rather than in momentum space. A field along $x$ lies on neither long axis, so each spin's current is pulled toward its own long axis: ↑ tilts up and ↓ tilts down. For $\hat{\mathbf E}=\hat x$ the two currents are $(\sigma_0,\pm\sigma_1)$, and their tips sit exactly on the corresponding ellipses. The panel is drawn to scale with $\sigma_1/\sigma_0=0.31$.

**Realizing it in a device.** Panel (b) shows the arrangement. An altermagnetic write line is placed against the free layer, and an in-plane charge current is passed through it. For the sideways spin current to point *out of the plane* and into the free layer, the splitting plane of the crystal must be tilted relative to the film surface; this is achieved by choosing the film orientation. For RuO₂, (100)- or (101)-oriented films produce an out-of-plane spin current, whereas in (110)-oriented films the current gives only a spin polarization along the current direction and no transverse spin current [9, 11]. The spins arriving at the interface exert a torque on the free layer and move its domains.

**Why it is attractive.**

- It needs no spin-orbit coupling: it comes from the exchange splitting itself, and the calculated spin conductivity of RuO₂ is about three times larger than the best value found in a survey of 20,000 non-magnetic spin-Hall materials [9].
- The spin direction of the current follows the Néel vector of the write line. Through the choice of film orientation it can include out-of-plane components that ordinary heavy metals such as Pt or W cannot supply (see the side note below).
- Reversing the write line's Néel vector swaps ↑ and ↓ and reverses the spin current, an extra control knob.

:::info
**Side note: why the spin direction can be chosen.**

The question is which way the spins *point* when they reach the free layer. In a heavy metal, geometry alone decides this; in an altermagnet, the Néel vector $\mathbf L$ decides it.

*Heavy metal (spin Hall effect).* In a Pt, W or Ta write line, spin-orbit coupling deflects the two spins sideways. Three directions are involved, and they are all perpendicular to one another: the charge current ($\hat x$), the direction in which the spin current flows ($\hat z$, up into the free layer), and the direction in which the arriving spins point ($\hat{\mathbf s}$). The spin Hall effect requires

$$
\hat{\mathbf s}\parallel\hat z\times\hat x=\hat y .
$$

Once the current direction and the stacking direction are fixed, the spins can only point along $\pm\hat y$, in the plane of the film. Reversing the current flips the sign, but nothing tilts them. This matters for a free layer magnetized perpendicular to the film ($\pm z$), the preferred geometry for dense memory: a torque from $\hat y$-polarized spins does not favour $+z$ over $-z$, so switching needs an additional in-plane magnetic field to break the tie.

*Altermagnet (spin splitter).* Here "↑" and "↓" do not refer to a laboratory axis. They mean spin parallel and antiparallel to the Néel vector $\mathbf L$. The splitting comes from the exchange interaction rather than spin-orbit coupling, and exchange keeps the spin aligned with $\mathbf L$. The sideways spin current therefore carries spins polarized along $\mathbf L$:

$$
j_s^{z}=2\sigma_1E,\qquad \hat{\mathbf s}\parallel\hat{\mathbf L}.
$$

The flow direction is still set by the tensor geometry above, but the spin direction becomes a property of the material:

- **Tilting $\mathbf L$ out of the plane.** In RuO₂ the Néel vector lies along the crystal's $c$ axis. In a (101) film that axis is tilted away from the surface normal, so the arriving spins have an out-of-plane component, reported as a "tilted" spin current by Bose *et al.* [10].
- **A $\hat z$ component without an external field.** This breaks the $+z/-z$ tie and opens the way to field-free switching of a perpendicular free layer.
- **Flipping $\mathbf L$** reverses $\hat{\mathbf s}$.

![Spin direction from a heavy metal versus an altermagnet write line]({{ '/assets/img/posts/altermagnet-spin-direction.svg' | relative_url }})

Two qualifications apply. The direction is set through the crystal, not freely: in RuO₂, $\mathbf L$ stays along $c$, so the spin direction is chosen by picking the film orientation, and the same orientation decides whether a transverse spin current exists at all, as noted above for (110) films. And the advantage is over ordinary heavy metals: some low-symmetry materials, such as WTe₂, can also produce out-of-plane spins through spin-orbit coupling [14].

Spin-splitter torque has been reported in RuO₂/ferromagnet bilayers [10–12], subject to the same question about RuO₂'s magnetic state noted in Section 3.
:::

### 4.4 Summary of the roles

| Function | Mechanism | Uses the altermagnetic spin splitting? |
|---|---|---|
| Read | TMR from momentum-resolved spin matching | yes |
| Write | spin-splitter torque from an altermagnetic write line | yes |
| Write (alternative) | strain or spin-orbit torque | no |
| Dense packing, field robustness | zero net moment | no (shared with antiferromagnets) |

The comparison with the MnTe/PMN-PT device is the point of this post. There, the altermagnet was incidental. In the tunnel junction, the spin splitting provides the readout and can also provide the writing, while the zero net moment, shared with ordinary antiferromagnets, provides density and robustness. A strain-written, TMR-read altermagnetic junction would combine the low write energy of the first device with the large, sign-sensitive readout of the second.

## References

[1] L. Šmejkal, J. Sinova, and T. Jungwirth, "Emerging research landscape of altermagnetism," *Phys. Rev. X* **12**, 040501 (2022).

[2] D.-F. Shao, S.-H. Zhang, M. Li, C.-B. Eom, and E. Y. Tsymbal, "Spin-neutral currents for spintronics," *Nat. Commun.* **12**, 7061 (2021). [doi:10.1038/s41467-021-26915-3](https://doi.org/10.1038/s41467-021-26915-3)

[3] L. Šmejkal, A. B. Hellenes, R. González-Hernández, J. Sinova, and T. Jungwirth, "Giant and tunneling magnetoresistance in unconventional collinear antiferromagnets with nonrelativistic spin-momentum coupling," *Phys. Rev. X* **12**, 011028 (2022).

[4] M. Jullière, "Tunneling between ferromagnetic films," *Phys. Lett. A* **54**, 225 (1975).

[5] Y.-Y. Jiang, Z.-A. Wang, K. Samanta, S.-H. Zhang, R.-C. Xiao, W. J. Lu, Y. P. Sun, E. Y. Tsymbal, and D.-F. Shao, "Prediction of giant tunneling magnetoresistance in RuO₂/TiO₂/RuO₂ (110) antiferromagnetic tunnel junctions," *Phys. Rev. B* **108**, 174439 (2023). [arXiv:2309.02634](https://arxiv.org/abs/2309.02634)

[6] "Crystal facet orientated altermagnets for detecting ferromagnetic and antiferromagnetic states by giant tunneling magnetoresistance effect," [arXiv:2309.09561](https://arxiv.org/abs/2309.09561) (2023).

[7] S. Noh, G.-H. Kim, J. Lee, H. Jung, U. Seo, *et al.*, "Tunneling magnetoresistance in altermagnetic RuO₂-based magnetic tunnel junctions," *Phys. Rev. Lett.* **134**, 246703 (2025). [doi:10.1103/nrk5-5zrj](https://doi.org/10.1103/nrk5-5zrj)

[8] M. Hiraishi, H. Okabe, A. Koda, R. Kadono, T. Ohsumi, H. Kuwahara, *et al.*, "Nonmagnetic ground state in RuO₂ revealed by muon spin rotation," *Phys. Rev. Lett.* **132**, 166702 (2024).

[9] R. González-Hernández, L. Šmejkal, K. Výborný, Y. Yahagi, J. Sinova, T. Jungwirth, and J. Železný, "Efficient electrical spin splitter based on nonrelativistic collinear antiferromagnetism," *Phys. Rev. Lett.* **126**, 127701 (2021). [doi:10.1103/PhysRevLett.126.127701](https://doi.org/10.1103/PhysRevLett.126.127701)

[10] A. Bose, N. J. Schreiber, R. Jain, D.-F. Shao, H. P. Nair, *et al.*, "Tilted spin current generated by the collinear antiferromagnet ruthenium dioxide," *Nat. Electron.* **5**, 267 (2022).

[11] H. Bai, L. Han, X. Y. Feng, Y. J. Zhou, R. X. Su, *et al.*, "Observation of spin splitting torque in a collinear antiferromagnet RuO₂," *Phys. Rev. Lett.* **128**, 197202 (2022). [arXiv:2109.05933](https://arxiv.org/abs/2109.05933)

[12] S. Karube, T. Tanaka, D. Sugawara, N. Kadoguchi, M. Kohda, and J. Nitta, "Observation of spin-splitter torque in collinear antiferromagnetic RuO₂," *Phys. Rev. Lett.* **129**, 137201 (2022).

[13] Z. Yang, X. Yang, J. Wang, R. Peng, C. H. Lee, L. K. Ang, J. Lu, Y. S. Ang, and S. Fang, "Unconventional tunnel magnetoresistance scaling with altermagnets," [arXiv:2505.17192](https://arxiv.org/abs/2505.17192) (2025).

[14] D. MacNeill, G. M. Stiehl, M. H. D. Guimarães, R. A. Buhrman, J. Park, and D. C. Ralph, "Control of spin–orbit torques through crystal symmetry in WTe₂/ferromagnet bilayers," *Nat. Phys.* **13**, 300 (2017).