---
layout: post
title: "Topology in altermagnets: opposite-spin and same-spin band crossings"
date: 2026-12-22
tags: [altermagnet, learning notes, topology]
author: Yuanpeng Zhang
comments: true
math: true
---

Altermagnets combine compensated collinear magnetic order with a spin splitting of the bands that depends on momentum, is even in $$\mathbf k$$ and alternates in sign under a crystal rotation [[1]](#ref-1). Bands of opposite spin therefore cross along whole lines and planes of the Brillouin zone, and bands of the same spin can cross as well. The notes here in the post sort out which of these crossings are topological, what protects them, and what they leave on the surface. We start from the spin splitting alone, without spin–orbit coupling (SOC), explain why the ubiquitous opposite-spin crossings carry no topology, turn to the same-spin crossings and the mirror Chern number, followed by the discussion about what SOC does to the opposite-spin crossings. The two-band background (Bloch sphere, Chern numbers, half-integer Dirac contributions, avoided crossings) is in the [previous post](/2026-12-21-chern-altermagnet/).

<script>
window.addEventListener('message',function(e){if(!e.data||!e.data.iframeHeight)return;document.querySelectorAll('iframe').forEach(function(f){if(f.contentWindow===e.source){f.style.height=(e.data.iframeHeight+4)+'px';}});});
</script>

## 1. What does the altermagnetic spin splitting look like in momentum space?

The simplest d-wave altermagnet has one band per spin on a square lattice. Without SOC, $$S_z$$ is conserved and the two spin species feel opposite signs of the altermagnetic term:

$$
E_\sigma(\mathbf k)=-2t\left(\cos k_x+\cos k_y\right)+\sigma J\,f(\mathbf k),\qquad \sigma=\pm1,
$$

$$
d_{x^2-y^2}:\ f=\cos k_x-\cos k_y,\qquad d_{xy}:\ f=2\sin k_x\sin k_y .
$$

The splitting $$E_\uparrow-E_\downarrow=2Jf(\mathbf k)$$ is even in $$\mathbf k$$ but changes sign under a $$90^\circ$$ rotation. The two spin bands are degenerate wherever $$f=0$$: on the diagonals $$k_x=\pm k_y$$ for $$d_{x^2-y^2}$$, and on $$k_x=0$$, $$k_y=0$$ and the zone edges for $$d_{xy}$$, the same pattern rotated by $$45^\circ$$.

<figure markdown="0" style="margin: 0 0 1rem;">
<iframe src="/assets/img/posts/altermagnet-topology/dwave-single-band-3d.html" title="Single-band d-wave altermagnet: spin-split bands in 3D" width="100%" height="640" style="display:block;border:none;" loading="lazy"></iframe>
<figcaption style="margin-top:0.25rem;font-style:italic;">Figure 1. Interactive single-band d-wave altermagnet without SOC. Orange and blue surfaces are $E_\uparrow$ and $E_\downarrow$ over the 2D Brillouin zone. The purple curve is where they cross, the dashed lines on the floor are its projection onto $(k_x,k_y)$, and the white dots mark where the crossing pierces the Fermi level. Drag to rotate.</figcaption>
</figure>

Three objects in Fig. 1 are worth separating. The purple curve lives in $$(k_x,k_y,E)$$: it is the set of momenta where $$E_\uparrow=E_\downarrow$$, drawn at the energy where the bands meet. For $$d_{x^2-y^2}$$ this energy is

$$
E_\uparrow=E_\downarrow=-2t(\cos k_x+\cos k_y)\Big|_{k_x=\pm k_y}=-4t\cos k_x ,
$$

which runs from $$-4t$$ at $$\Gamma$$ to $$+4t$$ at M. Its projection onto the floor is the **nodal line** in momentum space, the set of $$\mathbf k$$ where the spins are degenerate at whatever energy. In a 3D crystal whose splitting does not depend on $$k_z$$, the same lines appear on every $$k_z$$ slice and stack into **nodal planes** $$k_x=\pm k_y$$. Finally, a metal only sees the degeneracy where the nodal line pierces the Fermi level. There the ↑ and ↓ Fermi surfaces, which are $$90^\circ$$-rotated copies of each other, touch. For $$E_F=-t$$ this happens where $$-4\cos k_x=-1$$, i.e. at $$k_x=k_y=\pm\arccos(0.25)\approx\pm1.32$$.

## 2. Why do opposite-spin bands cross, and why is that not topological?

Without SOC the Hamiltonian is block-diagonal in spin,

$$
H(\mathbf k)=\begin{pmatrix}H_\uparrow(\mathbf k)&0\\0&H_\downarrow(\mathbf k)\end{pmatrix},
$$

so a spin-up band and a spin-down band cannot hybridize. Whenever $$E_\uparrow(\mathbf k)=E_\downarrow(\mathbf k)$$ they simply pass through each other. This is a single condition on $$\mathbf k$$, so opposite-spin crossings generically form lines in a 2D Brillouin zone and surfaces in a 3D one.

Such a crossing is protected, but only by symmetry: by spin conservation, and for the nodal planes also by the spin-group operation that maps the up sublattice onto the down sublattice. `It is not topological`. Each block $$H_\uparrow$$ or $$H_\downarrow$$ is perfectly smooth through the crossing; neither spin sector sees a band inversion, a Berry-phase singularity or a monopole there, and a loop in $$\mathbf k$$-space that passes through the crossing picks up no quantized Zak phase. There is therefore no invariant attached to the crossing and no bulk–boundary correspondence that would force a surface state.

The rule behind both cases is that **bands that can mix avoid each other, while bands that cannot mix are free to cross**. Within one spin, two orbitals $$a$$ and $$b$$ mix through a hybridization $$V$$, and their bands repel:

$$
\begin{align}
H_\sigma
&=
\begin{pmatrix}
\varepsilon_a+\sigma Jf & V\\
V & \varepsilon_b+\sigma Jf
\end{pmatrix}
\ \Rightarrow\\
E_{\sigma,\pm}
&=
\frac{\varepsilon_a+\varepsilon_b}{2}+\sigma Jf \pm\sqrt{\delta^2+V^2},
\qquad
\delta=\frac{\varepsilon_a-\varepsilon_b}{2}.
\end{align}
$$

$$
E_{\sigma,+}-E_{\sigma,-}=2\sqrt{\delta^2+V^2}\ \ge\ 2\lvert V\rvert>0 .
$$

Hybridization is the cause and the avoided crossing is the effect (Fig. 2); the unmixed orbital bands $$\varepsilon_a$$ and $$\varepsilon_b$$ would cross, but the eigenvalues do not. Between the two spins there is no off-diagonal term without SOC, so nothing prevents the crossing.

![Mixing versus crossing](/assets/img/posts/altermagnet-topology/mixing-vs-crossing.svg)
*Figure 2. Left: within one spin, the orbital bands (dashed) would cross, but the hybridization $$V$$ pushes the eigenbands (solid) apart by at least $$2\lvert V\rvert$$. Right: a spin-up and a spin-down band have no term that mixes them, so they cross.*

:::info
**Side note: crossing versus avoided crossing.** The diagonal entries $$\varepsilon_a(\mathbf k)$$ and $$\varepsilon_b(\mathbf k)$$ are the orbital energies the bands would have if the orbitals did not couple, $$V=0$$. These unmixed bands cross wherever $$\varepsilon_a=\varepsilon_b$$, i.e. $$\delta=0$$. With $$V\neq0$$ the eigenvalues are

$$
E_\pm=\bar\varepsilon\pm\sqrt{\delta^2+V^2},\qquad \bar\varepsilon=\frac{\varepsilon_a+\varepsilon_b}{2},
$$

and their separation $$2\sqrt{\delta^2+V^2}$$ can vanish only if $$\delta=0$$ and $$V=0$$ hold together. The gap is therefore at least $$2\lvert V\rvert$$, smallest exactly where the unmixed bands would have crossed. Far from that point each eigenband follows one unmixed band and is almost a pure orbital. At $$\delta=0$$ both are equal mixtures, and across it each band swaps character, so the upper band changes from mostly $$b$$ to mostly $$a$$ (Fig. S1). Two bands of the same spin always have such a $$V$$ unless a symmetry forbids it, so they avoid each other. Between opposite spins the off-diagonal entry is exactly zero without SOC, so those bands behave like the unmixed lines and cross.

![Avoided crossing and orbital character](/assets/img/posts/altermagnet-topology/avoided-crossing-character.svg)
*Figure S1. Unmixed orbital bands $$\varepsilon_a$$ and $$\varepsilon_b$$ (dashed) cross, while the eigenvalues $$E_\pm$$ (solid, $$V=0.4$$) are separated by at least $$2\lvert V\rvert$$ and swap orbital character across the would-be crossing.*
:::

**Lines and loops in a two-orbital altermagnet.** With $$\varepsilon_{a,b}=\mp2t(\cos k_x+\cos k_y)\pm\Delta$$ and $$f=\cos k_x-\cos k_y$$, the model above has four bands, two per spin, and two kinds of opposite-spin crossings (Fig. 3).

- **Same branch, opposite spin** (↑ lower with ↓ lower, or ↑ upper with ↓ upper). The orbital part is identical for both spins, so $$E_{\uparrow,\pm}-E_{\downarrow,\pm}=2Jf$$, and the crossing sits on $$k_x=\pm k_y$$ regardless of $$V$$, $$\Delta$$ and $$J\neq0$$. This is the single-band case of Section 1. The single-band model is the limit of large $$\lvert\Delta\rvert$$, where only one branch per spin stays near the energies of interest.
- **Different branches, opposite spin** (↓ lower with ↑ upper, or ↑ lower with ↓ upper). These meet where the altermagnetic splitting closes the hybridization gap,

$$
J\lvert f(\mathbf k)\rvert=\sqrt{\delta(\mathbf k)^2+V^2},
$$

which in this model gives closed loops around X and around Y, related by the $$90^\circ$$ rotation that exchanges the spins. Raising $$V$$ or lowering $$J$$ shrinks the loops until they disappear.

<figure markdown="0" style="margin: 0 0 1rem;">
<iframe src="/assets/img/posts/altermagnet-topology/two-orbital-crossings-3d.html" title="Two-orbital d-wave altermagnet: opposite-spin crossings" width="100%" height="900" style="display:block;border:none;" loading="lazy"></iframe>
<figcaption style="margin-top:0.25rem;font-style:italic;">Figure 3. Interactive two-orbital d-wave altermagnet without SOC, centred on X (the window runs over $k_x\in[0,2\pi]$, $k_y\in[-\pi,\pi]$). Each band can be shown separately. Green: same-branch opposite-spin crossings on $k_x=\pm k_y$. Purple: different-branch opposite-spin loops around X and Y (the Y loop appears split at the corners of this window). Two bands of the same spin never cross here, because $V$ keeps them apart.</figcaption>
</figure>

| Pair | Where they cross | Origin |
|---|---|---|
| ↑ lower and ↓ lower, ↑ upper and ↓ upper | lines $$k_x=\pm k_y$$ | bands differ only by $$2Jf$$; symmetry-enforced |
| ↓ lower and ↑ upper | closed loop around X | different branches; accidental, set by $$J\lvert f\rvert=\sqrt{\delta^2+V^2}$$ |
| ↑ lower and ↓ upper | closed loop around Y | the rotated copy of the X loop |
| two bands of the same spin | nowhere | $$V$$ mixes them and opens a gap |

All of these are opposite-spin crossings, and none of them carries topology without SOC, whether they form planes, lines or loops.

## 3. What makes a same-spin crossing different?

A same-spin crossing is a crossing between two bands of the same spin, typically coming from the two opposite sublattices (A and B) of the magnetic structure. Inside one spin block such bands would normally hybridize, so a crossing survives only if a crystal symmetry forbids the mixing, for example because the two bands carry different mirror eigenvalues. When this happens, the crossing is a **band inversion within one spin sector**. That sector then has the ingredients of the previous post: a Berry phase of $$\pi$$ around the crossing, a Weyl charge, or a mirror label that switches across it. These crossings carry topology even without SOC, and since both bands have the same spin, the resulting surface states inherit that spin [[2]](#ref-2), [[3]](#ref-3). Fig. 4 contrasts the two cases.

![Opposite-spin versus same-spin crossing](/assets/img/posts/altermagnet-topology/opposite-vs-same-spin-crossing.svg)
*Figure 4. Left: an opposite-spin crossing is protected only by $$S_z$$ conservation, carries no invariant, and is gapped almost everywhere once SOC mixes the spins (dashed; the exceptions are discussed in Section 7). Right: a same-spin crossing between bands of different mirror eigenvalue is a band inversion within the ↑ sector and gives spin-polarized surface states.*

The altermagnetic splitting also explains why a same-spin crossing is **twofold** rather than fourfold. Near such a crossing there are four bands: ↑A, ↑B, ↓A and ↓B. Without spin splitting, as in a nonmagnet or a conventional antiferromagnet, the ↓ copy sits exactly on top of the ↑ copy, and the ↑A/↑B and ↓A/↓B crossings coincide in a fourfold, spin-degenerate point. The altermagnetic splitting shifts the ↓ copy away, so the two same-spin crossings move to different momenta, and each one involves only two bands of one spin (Fig. 5). In the Lieb-lattice model this is explicit: the same-spin crossings come in pairs located at the M–X and M–Y zone edges and related by the $$[C_4\Vert C_2]$$ spin symmetry [[4]](#ref-4), which rotates by $$90^\circ$$ and flips the spin at the same time. The figure also shows where an ↑ band meets a ↓ band, midway between the two circles. That is an opposite-spin crossing of the kind discussed in Section 2.

![Twofold versus fourfold](/assets/img/posts/altermagnet-topology/same-spin-twofold-vs-fourfold.svg)
*Figure 5. Left: without spin splitting the ↑↑ and ↓↓ crossings coincide in a fourfold point. Right: the altermagnetic splitting separates them into two twofold, same-spin crossings. The ↑/↓ intersection between the two circles is an opposite-spin crossing.*

## 4. Same-spin crossings in 2D: Dirac or Weyl points, and mirror Chern bands

In 2D, a same-spin crossing is a point. Antonenko, Fernandes and Venderbos found such crossings in minimal models of 2D and 3D altermagnets, between bands of the same spin but opposite sublattice. In 2D, SOC gaps them out, resulting in mirror Chern bands that enable the quantum spin Hall effect and that become trivial as the magnetic moment grows [[2]](#ref-2). `For the out-of-plane Néel direction, gapping these points produces the topological quantum spin Hall state` [[4]](#ref-4). The monolayer Fe$$_2$$Te$$_2$$O follows the same route from a material calculation. Without SOC it is an altermagnetic Weyl semimetal with two Weyl points per spin channel near the Fermi level, and with SOC it becomes a magnetic mirror Chern insulator with $$C_+=1$$, $$C_-=-1$$ and $$C_m=1$$ [[5]](#ref-5).

:::info
**A quantum spin Hall state without time reversal.** The magnetic order breaks time reversal, and the Kane–Mele $$\mathbb Z_2$$ topological insulator requires it [[10]](#ref-10). The term "quantum spin Hall" here refers to the edge phenomenology rather than to that phase: two counter-propagating, oppositely spin-polarized edge channels, which give no charge Hall response but a spin Hall response. What differs is the symmetry that keeps the two channels from backscattering into each other (Fig. S2). In the Kane–Mele insulator it is time reversal, through Kramers' theorem. In the altermagnet it is the horizontal mirror $$M_z$$, which an out-of-plane Néel vector preserves because the moment is an axial vector, $$m_z\to+m_z$$. Every state then carries a mirror label $$\pm i$$, and gapping the same-spin crossings gives $$C_{+i}=+1$$ and $$C_{-i}=-1$$, one chiral edge channel per sector, running in opposite directions. Antiunitary operations such as $$C_4T$$ survive the order, exchange the two sectors and reverse the Berry curvature, which forces $$C=0$$. The invariant is therefore the mirror Chern number $$C_M=1$$, not $$\mathbb Z_2$$: the phase is a mirror Chern insulator with quantum spin Hall–like edges.

| | Kane–Mele $$\mathbb Z_2$$ insulator | Altermagnetic mirror Chern insulator |
|---|---|---|
| Protecting symmetry | time reversal | the mirror $$M_z$$ |
| Compatible with magnetic order | no | yes; the order is part of it |
| Destroyed by | magnetic impurities, a Zeeman field | anything that breaks $$M_z$$: buckling, an in-plane tilt of the Néel vector, an asymmetric substrate |

![Quantum spin Hall edge protected by time reversal or by a mirror](/assets/img/posts/altermagnet-topology/qsh-protection-tr-vs-mirror.svg)
*Figure S2. The same quantum spin Hall–like edge, with two different protections. Left: in the Kane–Mele insulator the counter-propagating channels form a Kramers pair protected by time reversal. Right: in an altermagnet with an out-of-plane Néel vector, time reversal is broken but the channels carry opposite mirror eigenvalues and are protected by $$M_z$$.*
:::

The two papers (Refs. [[2]](#ref-2), [[5]](#ref-5)) describe the same object under different names. In 2D, a twofold linear crossing is often called a **Dirac point**, following graphene, because its low-energy Hamiltonian is a 2D massless Dirac Hamiltonian $$H=v(q_x\sigma_x+q_y\sigma_y)$$. It is also called a **Weyl point**, which emphasises that the crossing bands are non-degenerate and spin-polarized. The real distinction is with 3D. A 2D crossing is not a monopole and can be gapped by a mass term, here supplied by SOC, whereas a 3D Weyl node carries a charge $$\chi$$ and survives any small perturbation.

A gapped 2D crossing is a massive Dirac cone. Each one contributes $$\pm\tfrac12$$ to the Chern number of its own spin (or mirror) sector, exactly as in Section 2 of the previous post. With two crossings per sector gapped with the same sign, the two sectors end up with opposite Chern numbers (Fig. 6). The signs of the individual contributions depend on convention; the structure of two halves per sector, opposite between sectors, does not.

![2D same-spin crossings gapped by SOC](/assets/img/posts/altermagnet-topology/same-spin-2d-soc-mirror-chern.svg)
*Figure 6. Without SOC, each spin sector has two twofold same-spin crossings. With SOC (out-of-plane Néel vector), each becomes a massive cone contributing $$\pm\tfrac12$$, giving $$C_\uparrow=+1$$, $$C_\downarrow=-1$$, total $$C=0$$ and mirror Chern number $$C_M=1$$.*

## 5. The mirror Chern number

The invariant that classifies the gapped phase of Section 4 is the mirror Chern number. The idea is that a mirror splits the problem into two independent halves, each half has its own Chern number, and the invariant records their difference. It is useful precisely when the total Chern number vanishes.

**A mirror splits the states into two sectors.** A mirror $$M_z: z\to-z$$ leaves every $$\mathbf k$$ in the planes $$k_z=0$$ and $$k_z=\pi$$ unchanged. On those planes $$H(\mathbf k)$$ commutes with $$M_z$$, and for spinful electrons ($$M_z^2=-1$$) the states can be labelled by the eigenvalues $$\pm i$$:

$$
[H(\mathbf k),M_z]=0\ \ (k_z=0,\pi),\qquad M_z\lvert u\rangle=\pm i\,\lvert u\rangle ,\qquad
H(\mathbf k)=\begin{pmatrix}H_{+i}(\mathbf k)&0\\0&H_{-i}(\mathbf k)\end{pmatrix}.
$$

The two blocks cannot mix, for the same reason the spin blocks of Section 2 could not.

**Each sector gets its own Chern number.** The mirror plane is a closed 2D torus. If both sectors are gapped there, each is an ordinary 2D insulator, and its Chern number is computed with only its own occupied states:

$$
C_{\pm i}=\frac{1}{2\pi}\sum_{n\,\in\,\text{occ},\,\pm i}\int_{k_z=0}\Omega_n(\mathbf k)\,d^2k ,\qquad
C=C_{+i}+C_{-i},\qquad
C_M=\frac{C_{+i}-C_{-i}}{2},
$$

with the factor $$\tfrac12$$ of the Teo–Fu–Kane convention [[6]](#ref-6); some papers drop it.

**Why it is useful.** The ordinary Chern number $$C$$ is often forced to vanish by a second symmetry $$g$$, and $$C_M$$ is designed to survive exactly that situation. Three steps make this explicit.

*Step 1: $$g$$ reverses the Berry curvature.* For $$C$$ to be forced to zero, $$g$$ must send the Berry curvature to minus itself. Time reversal $$T$$ does this, since $$\Omega(-\mathbf k)=-\Omega(\mathbf k)$$, so the curvature over the whole zone integrates to zero. In the nonmagnetic topological crystalline insulator SnTe, $$g=T$$ [[7]](#ref-7). An altermagnet breaks $$T$$ itself, but it keeps antiunitary combinations of $$T$$ with a lattice operation, such as $$C_4T$$ in a d-wave altermagnet. These are the operations that send the spin-up sublattice onto the spin-down one, and they reverse the curvature in the same way.

*Step 2: $$g$$ swaps the two mirror sectors.* An antiunitary $$g$$ that commutes with $$M_z$$ cannot keep a mirror eigenvalue fixed. If $$M_z\lvert\psi\rangle=i\lvert\psi\rangle$$, then

$$
M_z\,(g\lvert\psi\rangle)=g\,(M_z\lvert\psi\rangle)=g\,(i\lvert\psi\rangle)=-i\,(g\lvert\psi\rangle),
$$

because $$g$$ complex-conjugates the factor $$i$$. Every $$+i$$ state at $$\mathbf k$$ therefore has a $$-i$$ partner at $$g\mathbf k$$. In an altermagnet with mirror–spin coupling this is the same statement as "$$g$$ exchanges spin up and spin down", because the mirror label and the spin label go together.

*Step 3: the two sectors carry opposite Chern numbers.* Combining the two steps, the $$-i$$ sector carries the curvature of the $$+i$$ sector with the sign reversed:

$$
\Omega_{-i}(g\mathbf k)=-\,\Omega_{+i}(\mathbf k)\quad\Longrightarrow\quad C_{-i}=-\,C_{+i}.
$$

The symmetry fixes the two Chern numbers relative to each other but does not require either to vanish. Hence

$$
C=C_{+i}+C_{-i}=0,\qquad C_M=\tfrac12\left(C_{+i}-C_{-i}\right)=C_{+i},
$$

which can be nonzero (Fig. 7). Physically, the mirror plane hosts two Chern insulators of opposite handedness, one in each mirror sector. Their Hall responses cancel, so a charge Hall measurement sees nothing, yet each sector on its own is a nontrivial Chern insulator. Fe$$_2$$Te$$_2$$O with SOC is an example, with $$C_{+i}=1$$, $$C_{-i}=-1$$, $$C=0$$, and $$C_M=1$$ [[5]](#ref-5). The structure parallels the quantum spin Hall state [[10]](#ref-10), where the two opposite-handed copies are labelled by spin. Here they are labelled by the mirror eigenvalue, which is why the protection requires the mirror to survive.

![Antiunitary symmetry swapping mirror sectors](/assets/img/posts/altermagnet-topology/mirror-sector-swap.svg)
*Figure 7. An antiunitary symmetry $$g$$ maps the $$+i$$ mirror sector at $$\mathbf k$$ to the $$-i$$ sector at $$g\mathbf k$$ and reverses the Berry curvature. The two sectors therefore have opposite Chern numbers: the total $$C$$ vanishes, while $$C_M=C_{+i}$$ can be nonzero.*

**What appears at the boundary.** On an edge or surface that preserves the mirror, each sector contributes its own chiral modes, $$\lvert C_{+i}\rvert$$ in one direction and $$\lvert C_{-i}\rvert$$ in the other. Counter-propagating modes would normally backscatter and gap out, but these carry different mirror eigenvalues and cannot mix while the mirror survives. Breaking the mirror, at the surface or locally, lets them couple and open a gap (Fig. 8).

![Mirror Chern sectors and edge modes](/assets/img/posts/altermagnet-topology/mirror-chern-sectors-edges.svg)
*Figure 8. Left: the mirror plane of the Brillouin zone split into a $$+i$$ sector with $$C_+=+1$$ and a $$-i$$ sector with $$C_-=-1$$. Right: on a mirror-preserving edge the two sectors give counter-propagating modes that cannot mix; breaking the mirror couples them and opens a gap.*

**Mirror–spin coupling and the quantized spin Hall response.** In Fe$$_2$$Te$$_2$$O the mirror eigenvalue is tied to spin. Each band's spin polarization depends on its mirror eigenvalue, and two symmetry-connected bands with different mirror eigenvalues have opposite spin polarizations. This mirror–spin coupling arises in 2D altermagnets with an out-of-plane Néel vector and a horizontal mirror $$M_z$$, because the spin-flipping operations anticommute with $$M_z$$ [[5]](#ref-5). The two mirror sectors are then essentially spin-up and spin-down. The counter-propagating edge states are almost entirely spin-up and spin-down, close to 100% spin-polarized, and the spin Hall conductivity is quantized at $$e/4\pi$$ inside the bulk gap [[5]](#ref-5). The quantization is approximate: with SOC the residual spin hybridization is described as negligible, not zero. The motivation is that helical edge states of an ordinary quantum spin Hall insulator lack persistent spin polarization, so its spin Hall conductivity is generally not constant within the gap [[5]](#ref-5). Later work characterizes such phases by a mirror-spin Chern number and shows that spin-Chern and mirror-Chern numbers coincide when this symmetry holds [[8]](#ref-8); altermagnetic bilayers then reach a plateau $$\lvert\sigma_{xy}\rvert=4e/4\pi$$ [[8]](#ref-8). A broader survey of 2D altermagnetic mirror Chern insulators reaches the same conclusion: with SOC the spin Hall conductivity is not strictly quantized but forms a nearly quantized plateau, tied to $$C_m=1$$ and to mirror-protected helical edge states [[9]](#ref-9).

:::info
**Origin of mirror–spin coupling.** For a spin-½ electron the horizontal mirror acts on both the position and the spin,

$$
M_z=\mathcal P_z\otimes i\sigma_z,\qquad M_z^2=-1,
$$

where $$\mathcal P_z$$ sends $$z\to-z$$. Spin is an axial vector, so $$S_z$$ is unchanged by $$M_z$$ while $$S_x$$ and $$S_y$$ reverse. A state with orbital parity $$p=\pm1$$ under $$z\to-z$$ and spin $$\sigma=\pm1$$ therefore has the mirror eigenvalue

$$
M_z\lvert\psi\rangle=i\,p\,\sigma\,\lvert\psi\rangle .
$$

When the relevant bands share one orbital parity, as for in-plane $$d$$ orbitals with $$p=+1$$, the mirror label is fixed by the spin: $$+i\leftrightarrow\uparrow$$ and $$-i\leftrightarrow\downarrow$$.

The operations that map the spin-up sublattice onto the spin-down one flip the spin. A unitary spin flip contains $$\sigma_x$$ or $$\sigma_y$$, which anticommute with $$\sigma_z$$, so $$UM_z=-M_zU$$ and

$$
M_z\,(U\lvert\psi\rangle)=-U M_z\lvert\psi\rangle=-i\,(U\lvert\psi\rangle).
$$

An antiunitary operation containing $$T$$ reaches the same result by complex-conjugating the factor $$i$$. Either way, two bands related by such an operation carry opposite spins and opposite mirror eigenvalues. This is the mirror–spin coupling.

The orientation of the Néel vector decides whether $$M_z$$ survives once SOC is included. Magnetic moments transform as axial vectors:

| Néel vector | Under $$M_z$$ | Consequence |
|---|---|---|
| out of plane, $$m_z$$ | $$m_z\to+m_z$$ | $$M_z$$ is a symmetry; every $$\mathbf k$$ of the 2D zone carries a $$\pm i$$ label |
| in plane, $$m_{x,y}$$ | $$m_{x,y}\to-m_{x,y}$$ | $$M_z$$ is broken; only the antiunitary $$M_zT$$ remains, which provides no labels |

Because a 2D layer has no $$k_z$$, an out-of-plane Néel vector splits the entire Brillouin zone into $$+i$$ and $$-i$$ sectors, which are essentially spin-up and spin-down. The coupling is not exact. SOC preserves $$M_z$$ but not $$\sigma_z$$, so it can mix states with the same label but opposite spin, such as $$(p,\sigma)=(+1,\uparrow)$$ with $$(-1,\downarrow)$$. When the opposite-parity orbitals lie far from the Fermi level this admixture is small. The edge states are then close to, but not exactly, 100% spin-polarized, and the spin Hall conductivity is only approximately quantized.
:::

**In 3D crystals**, $$C_M$$ is defined on any mirror plane that is gapped and gives surface states on mirror-preserving surfaces. If the mirror plane instead hosts a nodal loop (Section 6), the plane is gapless and $$C_M$$ is not defined there; the mirror labels then protect the loop itself.

| Invariant | What gets labelled | Protected by | Boundary signature | Typical response |
|---|---|---|---|---|
| Chern $$C$$ | all occupied bands on a closed 2D torus | nothing extra | $$\lvert C\rvert$$ chiral edge modes | $$\sigma_{xy}=C\,e^2/h$$ |
| Kane–Mele $$\mathbb Z_2$$ [[10]](#ref-10) | Kramers pairs | time reversal, $$T^2=-1$$ | helical edge states (odd number) | quantized spin Hall only if $$S_z$$ is conserved |
| Mirror Chern $$C_M$$ | each mirror sector separately | the mirror (crystalline) | $$\lvert C_M\rvert$$ counter-propagating pairs on mirror-preserving edges | charge Hall 0; nearly quantized spin Hall with mirror–spin coupling |

Because $$C_M$$ is crystalline, the edge modes survive only while the mirror survives locally. Vacancies, octahedral tilts or domain walls that break the mirror on the nanometre scale let the sectors mix, which makes mirror Chern altermagnets a natural target for real-space topological markers on experimentally constrained supercells.

## 6. Same-spin crossings in 3D: nodal loops and Weyl nodes

In 3D the same-spin crossings no longer have to be gapped by SOC (i.e., band crossing can persists with SOC). In the rutile-like model of Antonenko et al., they persist with SOC and form Weyl nodal loops protected by mirror symmetry, because the crossing bands carry different mirror eigenvalues [[2]](#ref-2). The same models report fully gapped opposite-spin crossings along ZR and RA, a property of those models rather than a general rule (Section 7). Cr$$_7$$Se$$_8$$, a triangular odd-parity altermagnet with coplanar order, shows mirror-protected nodal loops near the Fermi level in the $$k_z=0$$ plane; with SOC, the Dirac-like nodes along K–Γ–K gap out while part of the Weyl-like crossings stay protected, giving a Weyl point-nodal semimetal [[11]](#ref-11). On a surface parallel to the plane of such a loop, the loop produces drumhead surface states, discussed in Section 4.1 of the previous post; in an altermagnet they can be spin-polarized.

CrSb is the clearest experimental case. Its electronic structure hosts two distinct types of Weyl nodes [[3]](#ref-3). The same-spin ones are described as "purely altermagnetic": their splitting is governed by the exchange energy scale, they appear as nodal lines in one spin channel without SOC and become Weyl points with SOC, and they carry chirality $$\pm1$$ with $$\lvert\langle S_z\rangle\rvert>0.9$$ [[3]](#ref-3). The surface Fermi arcs connect same-spin Weyl points of opposite chirality and are fully spin-polarized in the altermagnetic limit [[3]](#ref-3); more generally, Fermi arcs connecting Weyl points with the same total spin are spin-polarized [[12]](#ref-12). This is the precise meaning of "chiral and spin-polarized surface states": the protected surface band as a whole carries one spin, because it grows out of a band inversion inside one spin sector. Without SOC, every state of a collinear altermagnet has definite spin, so "spin-polarized" is automatic for a single state. The special property is that the whole protected surface band inherits one spin.

## 7. What happens to opposite-spin crossings when SOC is switched on?

Sections 2 and 3 might suggest that SOC simply gaps every opposite-spin crossing. It does so almost everywhere, but the degeneracies it leaves behind are genuinely topological.

**From planes to rings.** Without SOC, the spin degeneracy of Section 1 covers whole nodal planes, at every $$k_z$$ and every energy. A closed Fermi surface cuts each plane along a ring, where the ↑ and ↓ Fermi sheets touch (Fig. 9). A ring of opposite-spin degeneracy at the Fermi level is therefore a nodal plane seen at one energy.

![Nodal plane cut by the Fermi surface](/assets/img/posts/altermagnet-topology/nodal-plane-fermi-ring.svg)
*Figure 9. The nodal plane (degenerate at every energy) intersected with a closed Fermi surface gives a ring along which the ↑ and ↓ Fermi sheets touch.*

**From planes to lines and points: a tetragonal example.** Fernandes et al. showed that, with SOC, each component of the magnetization acquires its own angular dependence, so the Zeeman splitting of the bands has symmetry-protected nodal lines on mirror planes of the crystal [[13]](#ref-13). Where these lines cross the Fermi surface, they produce pinch points that behave as single or double type-II Weyl nodes. A magnetic field perpendicular to the mirror planes only moves the lines, and a critical field is needed to make the pinch points annihilate, which reveals a topological transition from a nodal to a nodeless Zeeman splitting [[13]](#ref-13). For a tetragonal altermagnet, six pinch points emerge where the Fermi surface meets three nodal lines $$L_x$$, $$L_y$$ and $$L_z$$, and the dispersion near each one is a tilted cone characteristic of a type-II Weyl node [[14]](#ref-14). Fig. 10 shows this progression. $$L_z$$ (the $$k_z$$ axis) is where the two old nodal planes intersect, but $$L_x$$ and $$L_y$$ lie outside them. SOC therefore does not simply shrink the nodal planes; it sets up a new degeneracy pattern, because the splitting now vanishes only where all magnetization components vanish together. The surviving lines carry a quantized Berry phase: $$\pm\pi$$ for linear (single) nodes and $$\pm2\pi$$ for the double nodes found in hexagonal $$D_{6h}$$ cases [[13]](#ref-13).

<figure markdown="0" style="margin: 0 0 1rem;">
<iframe src="/assets/img/posts/altermagnet-topology/nodal-planes-lines-points-3d.html" title="Nodal planes, lines and pinch points" width="100%" height="600" style="display:block;border:none;" loading="lazy"></iframe>
<figcaption style="margin-top:-1.3rem;font-style:italic;">Figure 10. Interactive 3D Brillouin zone of a tetragonal d-wave altermagnet. Without SOC, the spins are degenerate on the planes $k_x=\pm k_y$, and a closed (schematic, spherical) Fermi surface meets them along two rings. With SOC, degeneracy survives only on the lines $L_x$, $L_y$ and $L_z$, which meet the Fermi surface at six type-II Weyl-like pinch points. Which lines survive depends on the point group and the Néel direction.</figcaption>
</figure>

:::info
**Why SOC turns nodal planes into nodal lines.** The momentum-dependent spin splitting can be written as an effective Zeeman field acting on the electron spin,

$$
H(\mathbf k)=\varepsilon(\mathbf k)\,\sigma_0+\mathbf B(\mathbf k)\cdot\boldsymbol\sigma,\qquad E_\pm(\mathbf k)=\varepsilon(\mathbf k)\pm\lvert\mathbf B(\mathbf k)\rvert .
$$

The "Zeeman splitting" is $$2\lvert\mathbf B(\mathbf k)\rvert$$. No external field is involved; $$\mathbf B(\mathbf k)$$ is produced by the magnetic order. The two bands are degenerate only where $$\lvert\mathbf B(\mathbf k)\rvert=0$$.

*Without SOC there is one form factor.* The spin is decoupled from the lattice, so the field points along the Néel vector $$\hat{\mathbf n}$$ everywhere and only its size depends on $$\mathbf k$$:

$$
\mathbf B(\mathbf k)=J\,f(\mathbf k)\,\hat{\mathbf n}.
$$

The degeneracy condition $$f(\mathbf k)=0$$ is a single equation in 3D momentum space, so its solutions are surfaces: the nodal planes of Section 1.

*With SOC each component has its own form factor.* Once the spin is locked to the lattice, each component $$B_i$$ must transform under the crystal operations like the magnetization component $$m_i$$, an axial vector. Since $$m_x$$, $$m_y$$ and $$m_z$$ generally transform differently, so do the three components of the field:

$$
\mathbf B(\mathbf k)=\big(f_x(\mathbf k),\,f_y(\mathbf k),\,f_z(\mathbf k)\big),\qquad \lvert\mathbf B\rvert=\sqrt{f_x^2+f_y^2+f_z^2}.
$$

This holds even for a Néel vector along $$z$$. Any term allowed by the symmetry of the ordered state appears in $$H$$. A term $$f_x(\mathbf k)\,\sigma_x$$ is allowed if it has the same symmetry as $$f_z(\mathbf k)\,\sigma_z$$, and because $$\sigma_x$$ and $$\sigma_z$$ transform differently, $$f_x$$ must be a different function of $$\mathbf k$$. These extra components require both the order and SOC, so they are small. They also change sign across the zone and average to zero. They tilt the spins of individual Bloch states, much like a Rashba or Dresselhaus spin texture, without tilting the ordered moments.

*Counting conditions.* A degeneracy now requires $$f_x=f_y=f_z=0$$ at once. Three equations in a 3D space generically leave at most isolated points, so extended nodal lines need help from symmetry. A mirror supplies it. The plane $$k_x=0$$ is invariant under $$M_x: x\to-x$$, and an axial vector transforms as

$$
(B_x,B_y,B_z)\ \xrightarrow{M_x}\ (B_x,\,-B_y,\,-B_z).
$$

If $$M_x$$ is a symmetry of the magnetic state, $$\mathbf B$$ must equal its own mirror image on that plane, which forces $$B_y=B_z=0$$ throughout the plane at no cost. Only $$B_x(k_y,k_z)$$ remains, and $$B_x=0$$ is one equation in a 2D plane, so its solutions are curves, like a coastline on a height map.

| Where | Components forced to zero by symmetry | Equations left | Dimension of the degenerate set |
|---|---|---|---|
| generic $$\mathbf k$$ (3D) | none | 3 | $$3-3=0$$: isolated points at most |
| mirror plane (2D) | 2 ($$B_y$$, $$B_z$$) | 1 ($$B_x=0$$) | $$2-1=1$$: lines |

The mirror does not make the plane degenerate. It removes two of the three equations. The resulting lines cannot be gapped without breaking the mirror, and a magnetic field perpendicular to the mirror plane respects it and only shifts them [[13]](#ref-13).

*A toy model.* Take, for illustration only (these are not the form factors of Ref. [[13]](#ref-13)), a tetragonal case with $$\hat{\mathbf n}\parallel z$$ and

$$
f_z\propto k_xk_y,\qquad f_x\propto k_yk_z,\qquad f_y\propto k_xk_z .
$$

Without SOC only $$f_z$$ exists, and the bands are degenerate on the two whole planes $$k_x=0$$ and $$k_y=0$$. With SOC all three must vanish. A product vanishes when any one factor does, so it is enough for any two of $$k_x$$, $$k_y$$, $$k_z$$ to be zero. For example, $$k_x=k_y=0$$ makes all three products zero for any $$k_z$$. The degenerate set is therefore the three coordinate axes, not only the origin, which is merely where they meet (Fig. S1).

| Set to zero | Free | Degenerate line |
|---|---|---|
| $$k_x=k_y=0$$ | $$k_z$$ | $$L_z$$ |
| $$k_y=k_z=0$$ | $$k_x$$ | $$L_x$$ |
| $$k_x=k_z=0$$ | $$k_y$$ | $$L_y$$ |

![Toy model: nodal planes become nodal lines](/assets/img/posts/altermagnet-topology/soc-planes-to-lines.svg)
*Figure S1. Toy model. Left: without SOC, $$f_z\propto k_xk_y$$ vanishes on the full planes $$k_x=0$$ and $$k_y=0$$, which cross along the $$k_z$$ axis. Right: with SOC, all three components vanish only on the axes $$L_x$$, $$L_y$$ and $$L_z$$.*

The mirror argument can be read off the same model. On $$k_x=0$$, $$f_z$$ and $$f_y$$ vanish automatically, while $$B_x\propto k_yk_z$$ changes sign from quadrant to quadrant and vanishes on $$k_y=0$$ and $$k_z=0$$, i.e. on $$L_z$$ and $$L_y$$ (Fig. S2). A closed Fermi surface crosses each of the three lines twice, which gives six pinch points, as in Fig. 10. The actual form factors depend on the point group and the Néel direction. In the model of Fig. 10 the nodal planes are $$k_x=\pm k_y$$, and $$L_x$$ and $$L_y$$ lie outside them.

![Sign of B_x on the mirror plane](/assets/img/posts/altermagnet-topology/mirror-plane-bx-sign.svg)
*Figure S2. The mirror plane $$k_x=0$$ of the toy model. $$B_y=B_z=0$$ everywhere on it by symmetry, while $$B_x\propto k_yk_z$$ changes sign between quadrants. The bands are degenerate only on the purple lines where $$B_x=0$$, not on the whole plane.*
:::

**Opposite-spin Weyl nodes in CrSb and beyond.** In CrSb, the second type of Weyl node comes from opposite-spin bands. These crossings can be symmetry-enforced, for example at a mirror plane, or accidental. SOC lifts the spin degeneracy for most, but not all, momenta on the nodal lines, and the surviving nodes are doublets with vanishing total spin projection $$S^z=0$$. They carry chirality $$\pm1$$ but no net magnetic moment, and some of them lie on high-symmetry planes such as $$k_z=0$$ [[3]](#ref-3). In the words of a recent review, splitting the $$k_z=0$$ nodal plane of CrSb by SOC leads to pairs of Weyl points and thus Fermi surface arcs, where the Weyl points result from the crossing of bands with opposite spin [[12]](#ref-12). The same mechanism appears in other materials: in CoNb$$_4$$Se$$_8$$ the bulk Weyl points emerge as remnants of SOC-gapped altermagnetic nodal lines [[15]](#ref-15), and Mn$$_2$$(PO$$_4$$)O hosts spin-resolved nodal lines together with SOC-induced Weyl points [[16]](#ref-16). Fig. 11 summarizes the idea schematically.

![Opposite-spin degeneracy to Weyl points](/assets/img/posts/altermagnet-topology/opposite-spin-line-to-weyl.svg)
*Figure 11. Schematic: an opposite-spin degeneracy (for example the ring of Fig. 9) carries no charge without SOC; SOC gaps it almost everywhere and leaves isolated Weyl points with $$\chi=\pm1$$ and $$S_z=0$$. Which points survive, and whether they lie on the original ring, is set by the magnetic space group; in the tetragonal example of Fig. 10 only the two pinch points on $$L_z$$ lie on the rings.*

The surface states of these SOC-induced nodes differ from those of Section 6. Opposite-spin Weyl pairs do produce Fermi arcs [[12]](#ref-12). However, the CrSb work ties the spin-polarized arcs to the same-spin nodes, and the review states spin polarization only for arcs connecting nodes with the same total spin [[3]](#ref-3), [[12]](#ref-12). Since the opposite-spin nodes have $$S^z=0$$, no net spin polarization is expected for their arcs, although this has not been stated explicitly in these works. The energy scale is also different: the topology of opposite-spin crossings is set by the small SOC, while that of same-spin crossings is set by the large exchange splitting. The CrSb authors stress the latter point by noting that the altermagnetic spin-splitting scale creates its own realm of robust electronic topology [[3]](#ref-3).

## 8. What are type-II and double Weyl nodes?

The phrase "single or double type-II Weyl nodes" combines two separate classifications.

**Type I and type II describe the tilt of the cone.** Near a Weyl node the general two-band Hamiltonian contains a tilt term,

$$
H(\mathbf q)=\mathbf t\cdot\mathbf q\,\sigma_0+v\,\mathbf q\cdot\boldsymbol\sigma,\qquad E_\pm(\mathbf q)=\mathbf t\cdot\mathbf q\pm v\lvert\mathbf q\rvert .
$$

For $$\lvert\mathbf t\rvert<v$$ (type I) the cone is upright, and at the node energy the Fermi surface shrinks to a single point. For $$\lvert\mathbf t\rvert>v$$ (type II) the cone tips over [[17]](#ref-17). To see what this means for the Fermi surface, two terms help. An **electron pocket** is a region of $$\mathbf k$$ where the upper band has dipped below $$E_F$$ and holds occupied states. A **hole pocket** is a region where the lower band has risen above $$E_F$$ and is missing electrons. With $$E_F$$ at the node of a type-II cone, the upper band drops below $$E_F$$ on one side ($$q_x<0$$ for $$t>0$$) and the lower band rises above it on the other, so an electron pocket and a hole pocket appear on opposite sides and touch only at the node (Figs. 12 and 13).

**Single and double describe the charge.** At a single Weyl node the splitting grows linearly away from the node in every direction, with Berry phase $$\pm\pi$$ and chirality $$\chi=\pm1$$. At a double Weyl node the splitting grows quadratically in two directions, which doubles the winding to a Berry phase of $$\pm2\pi$$ and a charge of $$\pm2$$; a $$C_4$$ or $$C_6$$ rotation is needed to keep it from splitting into two single nodes [[18]](#ref-18). In the altermagnet study of Ref. [[13]](#ref-13), double nodes appear only for the $$B_{1g}^-$$ and $$B_{2g}^-$$ irreducible representations of the hexagonal group $$D_{6h}$$, near $$L_z$$, where the expansion gives a double-Weyl node with $$C_6$$ symmetry and a Berry phase of $$\pm2\pi$$. That work quotes the Berry phase rather than a Chern number, and it ties the type-II label explicitly to the single nodes, through a tilt term $$v_Fq_x\sigma_0$$ [[13]](#ref-13).

![Weyl node types](/assets/img/posts/altermagnet-topology/weyl-types.svg)
*Figure 12. Top: a type-I cone is upright and has a point-like Fermi surface at the node energy; a type-II cone is tilted over, and an electron and a hole pocket touch at the node. Bottom: a single node splits linearly (Berry phase $$\pm\pi$$); a double node splits quadratically in two directions (Berry phase $$\pm2\pi$$) and needs a $$C_4$$ or $$C_6$$ rotation.*

<figure markdown="0" style="margin: 0 0 1rem;">
<iframe src="/assets/img/posts/altermagnet-topology/type2-weyl-pockets.html" title="Type-II Weyl node: electron and hole pockets" width="100%" height="430" style="display:block;border:none;" loading="lazy"></iframe>
<figcaption style="margin-top:0.25rem;font-style:italic;">Figure 13. Interactive tilted Weyl cone, $E_\pm=t\,q_x\pm(v\lvert\mathbf q\rvert+b q^2)$ with a small curvature $b$ that closes the pockets. Left: bands along $q_x$ with $E_F$ at the node. Right: the Fermi surface in $(q_x,q_y)$. Below $t/v=1$ only the node remains; above it, an electron pocket and a hole pocket touch at the node.</figcaption>
</figure>

**Why altermagnet pinch points are type II.** Near a pinch point, the two bands of the cone are the two spin-split bands. Both cross the Fermi level steeply with the Fermi velocity $$v_F$$, while their difference, the Zeeman splitting, is small and vanishes linearly at the pinch point. The splitting therefore sets the cone velocity $$v$$, while the common slope acts as the tilt, $$t\sim v_F\gg v$$. The two Fermi sheets passing through the pinch point are the edges of the electron and hole pockets of Fig. 13, seen on a larger scale.

## 9. Putting it together

Fig. 14 and the table below collect the possible fates of an opposite-spin crossing and contrast them with same-spin crossings.

![Fate of an opposite-spin crossing](/assets/img/posts/altermagnet-topology/opposite-spin-fate.svg)
*Figure 14. Without SOC, an opposite-spin plane, line or loop is symmetry-protected but not topological. With SOC it is either gapped everywhere (trivial, possibly with Berry-curvature hot spots that enhance a non-quantized anomalous Hall effect), reduced to mirror-protected lines with a quantized Berry phase, or reduced to isolated Weyl nodes; at the Fermi level the latter two appear as type-II Weyl-like pinch points.*

| | Opposite-spin crossing (↑ with ↓) | Same-spin crossing (↑ with ↑) |
|---|---|---|
| Without SOC | protected by $$S_z$$ conservation or the spin group; no invariant | band inversion within one spin sector; topological |
| Geometry without SOC | planes (3D), lines or loops (2D) | 2D: points; 3D: nodal loops or Weyl nodes |
| With SOC | gapped almost everywhere; survivors are mirror-protected lines (Berry phase $$\pm\pi$$, $$\pm2\pi$$) or Weyl nodes, $$\chi=\pm1$$ | 2D: gapped into mirror Chern bands; 3D: mirror-protected loops or spin-polarized Weyl nodes survive |
| Spin of the topological object | $$S_z\approx0$$ (spin doublet) | $$\lvert\langle S_z\rangle\rvert\approx1$$ |
| Energy scale | SOC (small) | exchange (large) |
| Surface states | Fermi arcs; spin polarization not reported | spin-polarized Fermi arcs, drumhead states or mirror-protected edge modes |
| Example | CrSb opposite-spin nodes, CoNb$$_4$$Se$$_8$$, Fernandes pinch points | Antonenko models, Fe$$_2$$Te$$_2$$O, Cr$$_7$$Se$$_8$$, CrSb same-spin nodes |

## What to remember

- Without SOC, the Hamiltonian of a collinear altermagnet is block-diagonal in spin. Opposite-spin bands cannot mix, so they cross freely along planes (3D) or lines and loops (2D), but each spin block is smooth through the crossing and no invariant is attached to it.
- Bands that can mix avoid each other; bands that cannot mix cross. Within one spin, a crossing survives only if a crystal symmetry, typically a mirror, forbids the mixing, and then it is a band inversion within that spin sector.
- Same-spin crossings are topological already without SOC and give spin-polarized surface states. In 2D they are twofold points ("Dirac" or "Weyl") that SOC can gap into mirror Chern bands; in 3D they form mirror-protected nodal loops or Weyl nodes.
- The mirror Chern number $$C_M=(C_{+i}-C_{-i})/2$$ classifies phases with $$C=0$$ but opposite Chern numbers in the two mirror sectors. With mirror–spin coupling, as in Fe$$_2$$Te$$_2$$O, it yields nearly fully spin-polarized edge states and an approximately quantized spin Hall conductivity, protected only as long as the mirror survives.
- SOC gaps opposite-spin crossings almost everywhere, but the survivors, mirror-protected lines with a quantized Berry phase or isolated Weyl nodes with $$S_z=0$$, are topological. At the Fermi level they appear as type-II Weyl-like pinch points, single or double depending on the symmetry.

> Related posts: [Half-quantized Hall response, Chern numbers and topological altermagnets through a two-band model](/2026-12-21-chern-altermagnet/); [Relativistic and Non-relativistic Spin Splitting](/2026-12-11-spin_splitting/); [Topological Insulators, the Quantum Spin Hall Effect, and Chern Insulators](/2026-12-18-ti_ash_ci/).

## References

<a id="ref-1"></a>[1] L. Šmejkal, J. Sinova, and T. Jungwirth, [Emerging research landscape of altermagnetism](https://doi.org/10.1103/PhysRevX.12.040501), Phys. Rev. X **12**, 040501 (2022).

<a id="ref-2"></a>[2] D. S. Antonenko, R. M. Fernandes, and J. W. F. Venderbos, [Mirror Chern bands and Weyl nodal loops in altermagnets](https://doi.org/10.1103/PhysRevLett.134.096703), Phys. Rev. Lett. **134**, 096703 (2025); [arXiv:2402.10201](https://arxiv.org/abs/2402.10201).

<a id="ref-3"></a>[3] C. Li, M. Hu, Z. Li, *et al.*, [Topological Weyl altermagnetism in CrSb](https://doi.org/10.1038/s42005-025-02232-9), Commun. Phys. **8**, 311 (2025); [arXiv:2405.14777](https://arxiv.org/abs/2405.14777).

<a id="ref-4"></a>[4] R. M. Fernandes *et al.*, [Altermagnets and beyond: Nodal magnetically-ordered phases](https://arxiv.org/abs/2409.10034), arXiv:2409.10034 (2024).

<a id="ref-5"></a>[5] R.-W. Zhang, C. Cui, Y. Wang, J. Duan, Z.-M. Yu, and Y. Yao, [Quantized spin Hall conductivity in altermagnetic Fe$$_2$$Te$$_2$$O with mirror-spin coupling](https://doi.org/10.1103/s9mm-5662), Phys. Rev. B **113**, L161115 (2026); [arXiv:2503.10681](https://arxiv.org/abs/2503.10681).

<a id="ref-6"></a>[6] J. C. Y. Teo, L. Fu, and C. L. Kane, [Surface states and topological invariants in three-dimensional topological insulators: Application to Bi$$_{1-x}$$Sb$$_x$$](https://doi.org/10.1103/PhysRevB.78.045426), Phys. Rev. B **78**, 045426 (2008).

<a id="ref-7"></a>[7] T. H. Hsieh, H. Lin, J. Liu, W. Duan, A. Bansil, and L. Fu, [Topological crystalline insulators in the SnTe material class](https://doi.org/10.1038/ncomms1969), Nat. Commun. **3**, 982 (2012).

<a id="ref-8"></a>[8] [Quantum spin Hall effect with extended topologically protected features in altermagnetic multilayers](https://arxiv.org/abs/2508.03580), arXiv:2508.03580 (2025).

<a id="ref-9"></a>[9] [Mirror Chern insulators in two-dimensional altermagnets](https://arxiv.org/abs/2608.19725), arXiv:2608.19725 (2026).

<a id="ref-10"></a>[10] C. L. Kane and E. J. Mele, [Z$$_2$$ topological order and the quantum spin Hall effect](https://doi.org/10.1103/PhysRevLett.95.146802), Phys. Rev. Lett. **95**, 146802 (2005).

<a id="ref-11"></a>[11] C.-C. Wei, X. Li, S. Adams, *et al.*, [Symmetry-protected Weyl band crossings in a triangular altermagnet](https://arxiv.org/abs/2606.02527), arXiv:2606.02527 (2026).

<a id="ref-12"></a>[12] T. Jungwirth, J. Sinova, R. M. Fernandes, Q. Liu, H. Watanabe, S. Murakami, S. Nakatsuji, and L. Šmejkal, [Symmetry, microscopy and spectroscopy signatures of altermagnetism](https://arxiv.org/abs/2506.22860), arXiv:2506.22860 (2025).

<a id="ref-13"></a>[13] R. M. Fernandes, V. S. de Carvalho, T. Birol, and R. G. Pereira, [Topological transition from nodal to nodeless Zeeman splitting in altermagnets](https://doi.org/10.1103/PhysRevB.109.024404), Phys. Rev. B **109**, 024404 (2024); [arXiv:2307.12380](https://arxiv.org/abs/2307.12380).

<a id="ref-14"></a>[14] R. G. Pereira, [Topological transition from nodal to nodeless Zeeman splitting in altermagnets](https://download.uni-mainz.de/fb08-spice/2025-10-20-TUM/2025-TUM-Pereira.pdf), talk slides, SPICE Workshop on Theory of Unconventional Magnetism (2025).

<a id="ref-15"></a>[15] [Altermagnetism, kagome flat band, and Weyl fermion states in magnetically intercalated transition metal dichalcogenides](https://arxiv.org/abs/2510.21968), arXiv:2510.21968 (2025).

<a id="ref-16"></a>[16] [Spin-resolved nodal line, spin-orbit-coupling-induced Weyl points, and associated intrinsic spin-Hall response in altermagnetic Mn$$_2$$(PO$$_4$$)O](https://journals.aps.org/prb/abstract/10.1103/592n-zmb6), Phys. Rev. B (2026), doi:10.1103/592n-zmb6.

<a id="ref-17"></a>[17] A. A. Soluyanov, D. Gresch, Z. Wang, Q. Wu, M. Troyer, X. Dai, and B. A. Bernevig, [Type-II Weyl semimetals](https://doi.org/10.1038/nature15768), Nature **527**, 495 (2015).

<a id="ref-18"></a>[18] C. Fang, M. J. Gilbert, X. Dai, and B. A. Bernevig, [Multi-Weyl topological semimetals stabilized by point group symmetry](https://doi.org/10.1103/PhysRevLett.108.266802), Phys. Rev. Lett. **108**, 266802 (2012).
