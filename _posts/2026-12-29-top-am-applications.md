---
layout: post
title: What topological altermagnets could be used for
subtitle: Spin sources, topological wires, switches, Majorana modes, valley logic, readout and synapses
tags: [physics]
author: Yuanpeng Zhang
comments: true
use_math: true
---

An altermagnet has zero net magnetization but still splits its bands by spin [[1]](#ref-1), and in two dimensions (2D), once spin-orbit coupling (SOC) is on, it can host the quantum spin Hall (QSH) effect: an insulating inside with spin-sorted lanes running along the physical edge [[2]](#ref-2). This post goes through seven families of proposed applications, from a clean spin-current source to artificial synapses, and explains for each one what is being controlled and what limits it. Several of these ideas start from ordinary, non-topological altermagnets, where the experiments are further along, so the magnetic version is introduced first wherever it helps.

The model and the notation follow the [earlier post on band crossings](https://iris2020.net/2026-12-27-altermagnet-band-crossings/). For one spin $$s=\pm1$$ (↑ or ↓) and the Néel vector $$\mathbf N\parallel z$$,

$$H_s(\mathbf k)=\varepsilon_0+d_x\tau_x+d_y\tau_y+d_z^s\tau_z,\qquad d_z^s=-2t_d(\cos k_x-\cos k_y)+s\,JN$$

$$\varepsilon_0=-2t_2(\cos k_x+\cos k_y),\quad d_x=-4t_1\cos\tfrac{k_x}{2}\cos\tfrac{k_y}{2},\quad d_y=s\lambda\sin\tfrac{k_x}{2}\sin\tfrac{k_y}{2}$$

Here $$\tau$$ acts on the sublattice label (A or B), $$t_d$$ is the anisotropic hopping, $$JN$$ the exchange energy and $$\lambda$$ the SOC strength. For $$JN\lt4t_d$$ both spins are inverted, ↑ in a pocket at $$Y=(0,\pi)$$ and ↓ in a pocket at $$X=(\pi,0)$$, which gives $$C_\uparrow=+1$$ and $$C_\downarrow=-1$$. All the band structures below use $$t_2=0.5t_1$$, $$t_d=2t_1$$, $$\lambda=3t_1$$ and $$JN=4t_1$$, the parameter set of Ref. [[2]](#ref-2).

:::info
**Two different "edges".** In this post "edge", "side" and "lane" always refer to the physical boundary of the sample, i.e. the line where the atoms stop. The boundary of the Brillouin zone is always called the "zone edge". The two have nothing to do with each other. In the figures, ↑ is solid purple and ↓ is dashed orange, and arrows on lanes show the motion of electrons, which is opposite to the direction of the electrical current.
:::

## 1. Spin source

The QSH edge sorts electrons by spin. On one edge ↑ runs to the right and ↓ to the left, and on the opposite edge it is the other way around. Push a charge current along the strip and opposite spins flow to the two sides, with a size fixed by constants of nature, not by the details of the sample. When the spin along $$z$$ is conserved, the spin Hall conductivity is

$$\vert\sigma_{xy}^{\rm spin}\vert=\frac{e}{2\pi}.$$

<p align='center'><a href="/assets/img/posts/am_app_spin_source.png"><img src="/assets/img/posts/am_app_spin_source.png" width="800" alt="Figure 1"/></a></p>

*Figure 1.* The edge as a spin source. Left: each edge carries ↑ and ↓ in opposite directions. Right: spins of one kind flow into a neighboring magnet and exert a torque on it.

Quantum transport simulations of an altermagnetic QSH phase found that the edges indeed give fully quantized spin conductance. It survives nonmagnetic disorder and long-range magnetic disorder, but short-range magnetic disorder does harm it [[3]](#ref-3). One natural use is spin-torque switching: the outgoing spins enter a neighboring magnet and turn its moment, i.e. write a bit. The other is spin–charge conversion, where a spin signal is turned into a voltage or back. That second part has been seen in ordinary, time-reversal-symmetric topological insulators: in HgTe quantum wells the helical edge was used both to inject and to detect spin [[4]](#ref-4). For the altermagnetic version there is so far only theory. The attraction would be that the source itself has no net moment and so hardly disturbs the magnet next to it.

**The metallic version: spin sorted by direction**

An altermagnet does not have to be topological to act as a spin source. In a metallic one the bands themselves are split by spin, and the sign of the splitting depends on the direction of motion. In the $$d$$-wave case, electrons moving along $$x$$ are mostly of one spin and electrons moving along $$y$$ mostly of the other. City traffic works as a comparison: the city holds equal numbers of purple and orange cars, but purple ones mostly use the east–west streets and orange ones the north–south streets. The total is balanced, while the traffic on any single street is not.

<p align='center'><a href="/assets/img/posts/am_app_spin_sorting.png"><img src="/assets/img/posts/am_app_spin_sorting.png" width="800" alt="Figure 2"/></a></p>

*Figure 2.* Left: a city with balanced traffic but unbalanced streets. Right: the same altermagnet delivers mostly ↑ for transport along $$x$$ and mostly ↓ along $$y$$. Reversing $$\mathbf N$$ swaps the two.

With $$\sigma_s^{x}$$ and $$\sigma_s^{y}$$ the conductivities of spin $$s$$ along the two axes, the crystal symmetry connects them in pairs, $$\sigma_\uparrow^{x}=\sigma_\downarrow^{y}$$ and $$\sigma_\uparrow^{y}=\sigma_\downarrow^{x}$$, so the polarization of the current is

$$P_x=\frac{\sigma_\uparrow^{x}-\sigma_\downarrow^{x}}{\sigma_\uparrow^{x}+\sigma_\downarrow^{x}}=-P_y .$$

A current along the diagonal carries equal amounts of both spins, but ↑ and ↓ then drift to opposite sides, which gives a pure sideways spin current. This is the electrical spin splitter proposed in Ref. [[5]](#ref-5). The simple $$x$$/$$y$$ sorting belongs to $$d$$-wave altermagnets. In a $$g$$-wave one such as MnTe, the contributions of different directions cancel in the bulk, and strain or a tunnel junction is needed to get a net effect.

**What this changes for memory.** Memory cells need spin currents for both writing and reading, and those usually come from a ferromagnet. Reversing the magnetization of such a source is commonly described as requiring a very strong magnetic field, which is hard to fit into a compact chip [[6]](#ref-6). (Ferromagnetic *bits* can also be flipped by current-induced torques, so the field is not the only option there.) In an altermagnet, the spin current comes from the momentum-dependent splitting itself. No net magnetization has to be set by a field, and there is no stray field that acts on the neighboring bits.

**A different route: the spin Hall effect**

Spin currents can also be made without any magnetic order. In a heavy metal such as platinum, SOC deflects electrons with opposite spins to opposite surfaces. This is the spin Hall effect [[7]](#ref-7). For a charge current $$\mathbf J_c$$ along $$x$$, the spin current $$\mathbf J_s$$ flows along $$z$$ and the spins it carries point along $$\pm y$$:

$$\mathbf J_s\propto\theta_{\rm SH}\,\mathbf J_c\times\hat{\boldsymbol\sigma},$$

where $$\hat{\boldsymbol\sigma}$$ is the spin direction and the spin Hall angle $$\theta_{\rm SH}$$ measures how strong the sorting is. The spins collected at the top surface enter the neighboring magnet and turn its moment $$\mathbf m$$. The main part of this spin-orbit torque is

$$\boldsymbol\tau\propto\mathbf m\times(\hat{\boldsymbol\sigma}\times\mathbf m),$$

which always pulls $$\mathbf m$$ toward $$\hat{\boldsymbol\sigma}$$ and fades once the two are aligned.

{::nomarkdown}{% include am_app_spin_hall_3d.html %}{:/nomarkdown}

*Figure 3.* Interactive. The spin Hall effect in a heavy metal and the torque on the magnet above it. Blue and amber stand for spins along $$\pm y$$, which are different from the ↑ and ↓ along $$z$$ used in the other figures.

Both routes end in a spin-polarized flow, but the origin is not the same, and neither is the result.

| | Spin Hall effect | Altermagnetic splitting |
|---|---|---|
| Origin | SOC | Exchange and crystal symmetry; no SOC needed |
| Spin direction | Fixed by geometry, at right angles to both $$\mathbf J_c$$ and $$\mathbf J_s$$ | Along $$\mathbf N$$ |
| Reversing $$\mathbf N$$ | Not applicable | Reverses the spin current |
| Dependence on current direction | The spins turn together with the current | Changes sign between $$x$$ and $$y$$ ($$d$$-wave) |
| Typical material | Heavy metals (Pt) | Light elements also possible |

The second row matters in practice. Spins along $$\pm y$$ can tip an up/down magnet onto its side, but they cannot decide whether it ends up pointing up or down, so a small helper field is usually added. An altermagnetic source with a suitable $$\mathbf N$$ can deliver spins with an up/down component, which removes this ambiguity. The two effects can also be present at the same time, since real altermagnets have some SOC as well.

## 2. Topological wires

A normal copper wire is like a crowded hallway. Electrons keep bumping into defects and vibrations, many get knocked backwards, and every bump turns electrical energy into heat. A QSH edge is more like a divided highway with one lane per spin. To turn around, an electron must also flip its spin, and an ordinary bump cannot do that.

<p align='center'><a href="/assets/img/posts/am_app_wire_vs_edge.png"><img src="/assets/img/posts/am_app_wire_vs_edge.png" width="800" alt="Figure 4"/></a></p>

*Figure 4.* Top: in a normal wire a bump can send an electron back. Bottom: at a QSH edge the electron goes around a defect, because the only lane going back needs the opposite spin.

**Why the U-turn is blocked.** In an ordinary topological insulator such as HgTe, the two lanes on one edge, $$\vert k,\uparrow\rangle$$ and $$\vert -k,\downarrow\rangle$$, are time-reversed partners. Applying time reversal twice to an electron gives $$\mathcal T^2=-1$$, and for any nonmagnetic defect $$V$$ this forces

$$\langle -k,\downarrow\vert V\vert k,\uparrow\rangle=0 .$$

There are two ways to turn around a nonmagnetic defect, and their amplitudes cancel exactly. An altermagnet breaks time reversal, so it cannot borrow this argument. There, the two lanes are kept apart by the mirror $$M_z$$, which gives ↑ and ↓ different labels, and by the large momentum separating the two valleys. Sections 3 and 5 come back to both.

**What it means for resistance.** The resistance of a normal wire grows with its length, while an ideal QSH edge has a fixed one:

$$R=\rho\,\frac LA,\qquad R_{\rm edge}=\frac{h}{e^2}\approx25.8\ \text{k}\Omega .$$

"Dissipationless" therefore needs some care. No heat is made *along* the channel, but the fixed 25.8 kΩ is still there, and its heat is released near the *contacts*, where electrons enter and leave. This is not a superconductor.

**Drawing a wire with chemistry**

Every insulator has an energy gap, a range of energies that electrons cannot have. In a topological insulator the two bands on either side of the gap are swapped compared with an ordinary one. Walking from an ordinary region into a topological one, the bands start in normal order and end up swapped, so somewhere in between they must cross. With a gap parameter $$m$$ that is positive on one side and negative on the other,

$$E=\pm\sqrt{(\hbar vk)^2+m^2},$$

$$m$$ has to pass through zero, and there $$E=\pm\hbar vk$$ with no gap at all. That place is the boundary line, and that line is the wire.

<p align='center'><a href="/assets/img/posts/am_app_bands_cross_boundary.png"><img src="/assets/img/posts/am_app_bands_cross_boundary.png" width="800" alt="Figure 5"/></a></p>

*Figure 5.* Walking across the boundary between an ordinary and a topological region. The orange dot is the wire seen end-on.

In some 2D sheets, the atoms attached to the surface decide which type a region is. For a one-atom-thick tin sheet (stanene), calculations predict that fluorine makes it topological and hydrogen makes it trivial, and the authors suggested patterning the chemistry to draw "wires" for circuits [[8]](#ref-8). No metal is deposited: the boundary itself conducts.

<p align='center'><a href="/assets/img/posts/am_app_patterned_wire.png"><img src="/assets/img/posts/am_app_patterned_wire.png" width="800" alt="Figure 6"/></a></p>

*Figure 6.* A topological strip between two trivial regions. Each boundary is one wire with two lanes. The ↑ lane points in opposite directions on the two boundaries because the topological region lies on opposite sides of them.

**What an applied field does to the lanes**

With a field $$\mathbf E$$ pointing right, electrons are pushed left, the left-moving lanes gain electrons and the right-moving ones lose some. On the top edge the left-moving lane is ↓, and on the bottom edge it is ↑.

<p align='center'><a href="/assets/img/posts/am_app_spin_imbalance.png"><img src="/assets/img/posts/am_app_spin_imbalance.png" width="800" alt="Figure 7"/></a></p>

*Figure 7.* The same strip with the field on. The left-moving lanes are fuller, so there is extra ↓ on the top edge and extra ↑ on the bottom edge.

For a voltage $$V$$ between the contacts and an edge velocity $$v$$, the imbalance per unit length is

$$n_{\rm left}-n_{\rm right}=\frac{eV}{hv},\qquad s_z^{\rm top}=-\frac\hbar2\,\frac{eV}{hv}=-s_z^{\rm bottom}.$$

"Accumulation" here is a steady imbalance, not a pile-up: the electrons keep flowing, and one lane is simply fuller than the other. Reverse the field and the spins swap edges; switch it off and the imbalance disappears. This is the source of Section 1 seen from a different angle. Which spin goes with which direction depends on the sign of the SOC, but the two edges always carry opposite spins.

**What goes wrong in a real device**

The protection covers defects that are nonmagnetic *and* elastic, i.e. no energy is exchanged. A small pocket of trapped charge next to the edge, a charge puddle, is different. A passing electron can wander in, jostle with the electrons living there, trade energy, and come out with its spin flipped, going backwards.

<p align='center'><a href="/assets/img/posts/am_app_bump_vs_puddle.png"><img src="/assets/img/posts/am_app_bump_vs_puddle.png" width="800" alt="Figure 8"/></a></p>

*Figure 8.* A plain defect is harmless. A charge puddle lets the electron exchange energy, so the no-U-turn rule no longer fully protects it.

This was seen in HgTe with a scanning gate, where a charged tip moves over the device while the resistance is recorded. The experiment found well-localized scattering sites, which likely limit the ideal nondissipative transport [[9]](#ref-9). If the whole edge scattered evenly, the signal would change everywhere; a change at one spot points to a local culprit.

<p align='center'><a href="/assets/img/posts/am_app_scanning_gate.png"><img src="/assets/img/posts/am_app_scanning_gate.png" width="800" alt="Figure 9"/></a></p>

*Figure 9.* How a scanning tip finds the trouble spot. The trace is a sketch, not measured data.

A simple way to include this is a mean free path $$\ell$$, the average distance before a U-turn:

$$R_{\rm edge}\approx\frac h{e^2}\left(1+\frac L\ell\right).$$

For $$\ell=3$$ µm, a 0.3 µm wire is almost perfect, while a 30 µm wire has 11 times the ideal resistance. **Does it beat copper?** As a rough estimate, a 10 nm × 10 nm copper line with $$\rho\sim10^{-7}$$ Ω m has about 1 kΩ per µm, so even an ideal edge only wins beyond about 26 µm. A real edge also has to have $$\ell$$ longer than about 26 µm; otherwise it gains resistance faster per micrometer than the copper does, and a longer wire never helps. In HgTe, $$\ell$$ is typically a few micrometers, at low temperature. A useful interconnect would need many edges in parallel, a much longer $$\ell$$, and operation at room temperature.

{::nomarkdown}{% include am_app_copper.html %}{:/nomarkdown}

*Figure 10.* Interactive. Resistance against length for an ideal edge, a real edge and a rough estimate for a 10 nm copper line.

## 3. Switches

This is where altermagnets add something new compared with ordinary topological insulators, since they come with two separate knobs. It helps to state upfront what each one decides.

| Knob | What it decides |
|---|---|
| Staggered potential $$U$$ | Whether the bands of *each spin* are inverted, and hence which spin channel is active on the edge |
| Direction of $$\mathbf N$$, through $$M_z$$ | Whether the ↑ and ↓ lanes can cross without mixing, and hence whether the two-lane (mirror) topology is even defined |
| Direction of $$\mathbf N$$, through the bulk bands | How large the bulk gap is, and hence whether the inside is an insulator or a conductor |

**First, three kinds of crossing**

Before turning the knobs, one possible confusion has to be cleared up. The earlier post says that topology comes from the crossing of two bands of the *same* spin, and that opposite-spin crossings usually carry none. Yet the edge pictures that everyone draws show an ↑ lane crossing a ↓ lane. There is no contradiction, because these crossings live in different places.

<p align='center'><a href="/assets/img/posts/am_app_three_crossings.png"><img src="/assets/img/posts/am_app_three_crossings.png" width="800" alt="Figure 11"/></a></p>

*Figure 11.* One model, four views. Panels 1 and 2: bulk bands of ↑ alone on the zone edge, colored by sublattice. Panels 3 and 4: states at one physical edge, colored by spin, with gray for bulk states and yellow for the bulk gap. The energy of the outermost atoms was lowered by $$4t_1$$ in panels 3 and 4 to bring the lane crossing into view.

**The same-spin crossing makes the lane.** In panel 1 only ↑ is shown, and the two colors are sublattices. The A-like and B-like bands cross because their order flips, which is the band inversion. In panel 2, SOC opens that crossing and ↑ acquires $$C_\uparrow=+1$$. The `topology is created here`, with one spin alone. Panel 3 shows the consequence at the physical edge: one ↑ lane runs all the way from the filled bulk states to the empty ones. There is no ↓ and no crossing of lanes, yet this is already topological. The sign of topology is a lane *spanning the gap*.

**The ↑/↓ crossing decides whether the lanes mix.** Spin ↓ does the same with the opposite Chern number, so its lane sinks where the ↑ lane climbs, and the two can meet (panel 4). `This crossing does not create the topology. It decides whether the two finished lanes can scatter into each other, i.e. whether electrons can flow "frictionlessly"`.

| Crossing | Where | Role |
|---|---|---|
| Same spin, A with B | Bulk | Creates the topology, once SOC opens it |
| ↑ with ↓ | Bulk, on the diagonals $$k_y=\pm k_x$$ | No topology of its own |
| ↑ lane with ↓ lane | Physical edge | A result of the topology; decides whether the lanes can mix |

**Knob 1: the staggered potential picks the spin**

**What a valley is.** A valley is a dip in the empty band, a spot in momentum space where added electrons collect like rainwater. An electron at $$X=(\pi,0)$$ is a wave whose sign flips from cell to cell along $$x$$ but stays the same along $$y$$, and one at Y does the reverse. The small gap at Y belongs to ↑ and the small gap at X to ↓, so knowing the valley means knowing the spin. This is called spin–valley locking.

<p align='center'><a href="/assets/img/posts/am_app_two_valleys.png"><img src="/assets/img/posts/am_app_two_valleys.png" width="800" alt="Figure 12"/></a></p>

*Figure 12.* A schematic slice through the bands, with one valley at Y for ↑ and one at X for ↓.

**Who sits on top.** The exchange $$JN$$ and the anisotropic hopping $$t_d$$ compete over the order of A and B. At the two valleys,

$$d_z^\uparrow(Y)=JN-4t_d,\qquad d_z^\downarrow(X)=-(JN-4t_d).$$

The size is the same and the sign is opposite, because A and B carry opposite moments (which reverses the exchange push between ↑ and ↓) and going from Y to X reverses the hopping push. Both spins therefore invert at the same point, $$JN=4t_d$$, but in opposite senses, and that is why their Chern numbers and the directions of their lanes are opposite.

<p align='center'><a href="/assets/img/posts/am_app_band_order.png"><img src="/assets/img/posts/am_app_band_order.png" width="800" alt="Figure 13"/></a></p>

*Figure 13.* Which sublattice sits on top for each spin. Both spins flip at the same exchange, in opposite senses.

With $$N$$ or $$t_d$$ as the only knobs, symmetry ties the two spins together, so the edge has either two lanes or none. A staggered potential $$U$$, which raises sublattice A and lowers sublattice B, enters without any $$s$$ in front:

$$d_z^s=-2t_d(\cos k_x-\cos k_y)+s\,JN+U .$$

It adds to the exchange for ↑ and works against it for ↓. Each spin now has its own signed gap, positive when inverted:

$$m_\uparrow=4t_d-JN-U,\qquad m_\downarrow=4t_d-JN+U .$$

So $$U$$ decides from the very beginning whether each spin is inverted, and with that, which spin channel is active on the edge. For $$U\gt0$$, ↑ reaches its limit first, at

$$U_c=4t_d-JN .$$

There its gap closes at Y and reopens in the ordinary way, while the ↓ gap at X stays open all along. The literature often says that a staggered potential "gaps one valley". This does not mean that the valley had no gap before. The ↑ gap at Y exists from the start, but it is an inverted one, which comes with an edge lane. Increasing $$U$$ closes this gap and opens it again as an ordinary one, without a lane. What is "gapped" is therefore the edge: ↑ no longer has any states inside the bulk gap.

<p align='center'><a href="/assets/img/posts/am_app_staggered_bands.png"><img src="/assets/img/posts/am_app_staggered_bands.png" width="800" alt="Figure 14"/></a></p>

*Figure 14.* States at one physical edge as $$U$$ grows, with $$U_c=4t_1$$. Both lanes survive until the ↑ gap closes at $$U_c$$. Beyond it only the ↓ lane crosses the gap.

The one-lane window is finite. ↑ is inverted when $$\vert JN+U\vert\lt4t_d$$ and ↓ when $$\vert JN-U\vert\lt4t_d$$, so exactly one lane exists for $$\vert4t_d-JN\vert\lt\vert U\vert\lt4t_d+JN$$. For an even larger potential, A and B are simply pulled apart for both spins and nothing topological is left.

:::info
**What separates the bottom two panels?** The ↓ lane looks almost the same in both, so the difference is easy to miss. It lies in the bulk gap of ↑, at $$k_x=0$$, where the valley Y sits. The two bulk levels of ↑ there are

$$E=\pm(4t_d-JN-U)=\pm(4t_1-U).$$

At $$U=U_c=4t_1$$ both are at zero. The gap is closed, the inside conducts, and $$C_\uparrow$$ is not defined. This is the transition point itself, not a phase, and there is no yellow band because no energy is free of bulk states. At $$U=6t_1$$ the levels have moved apart again to $$\pm2t_1$$, but with A and B in swapped order. The ↑ bands are now in the normal order, so $$C_\uparrow=0$$ and the ↑ lane is gone. The inside is insulating again and only the one-way ↓ lane is left, with $$C=-1$$.

The gap has to close in between because a lane cannot disappear while the gap stays open. The ↓ lane is not affected, since its own gap is set by $$4t_d-JN+U$$, which only grows with $$U$$.
:::

{::nomarkdown}{% include am_app_u_map.html %}{:/nomarkdown}

*Figure 15.* Interactive. Which spins are inverted for a given exchange and staggered potential, and the lanes that follow.

This helical-to-chiral switch is what Ref. [[3]](#ref-3) proposes, with the potential controlled by a gate and monolayer V₂STeO and VO as candidate materials. A related Lieb-lattice study reaches similar phases by strain: uneven strain along $$x$$ and $$y$$ breaks the symmetry between the sublattices, so one spin can cross its transition before the other [[10]](#ref-10).

:::info
**A cross-check with a second published model.** Ref. [[10]](#ref-10) uses the same kind of Hamiltonian with extra spin-dependent hoppings. In the present symbols its parameters are $$t_1=-1$$, $$t_2=-0.25$$, $$t_d=0.5$$, $$\lambda=0.5$$, plus $$0.5(\cos k_x-\cos k_y)\sigma_z$$ and $$(\cos k_x+\cos k_y)\tau_z\sigma_z$$. With $$JN=-1.6$$ the calculation gives two lanes at $$U=0$$, a gap closing at $$U=0.4$$ and one lane at $$U=0.6$$, i.e. the same sequence with a different set of numbers.
:::

**Knob 2: the Néel vector decides whether the lanes may cross**

The mirror $$M_z$$ reflects through the plane of the sheet. A spin behaves like a tiny current loop, so this mirror keeps the out-of-plane part and flips the in-plane part:

$$M_z:\ (N_x,N_y,N_z)\to(-N_x,-N_y,N_z).$$

For $$\mathbf N\parallel z$$ the mirror survives. ↑ and ↓ carry different mirror labels, they cannot mix, and the lanes pass straight through each other. For a tilted $$\mathbf N$$ the mirror is broken, the labels are gone and the lanes can mix. Close to the crossing, with $$k$$ the momentum *along the physical edge* measured from the crossing point,

$$H_{\rm edge}=\begin{pmatrix}\hbar vk&\delta\\ \delta&-\hbar vk\end{pmatrix}\quad\Rightarrow\quad E=\pm\sqrt{(\hbar vk)^2+\delta^2}.$$

The diagonal entries are the two lanes running in opposite directions. The off-diagonal $$\delta$$ is zero as long as $$M_z$$ protects them and nonzero once $$\mathbf N$$ tilts, which splits the crossing by $$2\vert\delta\vert$$.

<p align='center'><a href="/assets/img/posts/am_app_edge_crossing.png"><img src="/assets/img/posts/am_app_edge_crossing.png" width="800" alt="Figure 16"/></a></p>

*Figure 16.* Left: lanes at one physical edge for $$\mathbf N\parallel z$$, with the outermost atoms lowered by $$4t_1$$. Middle: zoom on the crossing. Right: the same zoom for $$\mathbf N$$ tilted by 45°. The crossing opens by about $$0.14t_1$$ and each branch changes its spin smoothly.

:::info
**What is the "edge potential" here?** It is only the energy cost for an electron to sit on the outermost atoms. In a real sample those atoms miss neighbors or have something attached, so their energy differs from the inside anyway. Bulk states, spread over the whole strip, barely notice. Edge states sit right on those atoms, so their curves bend and move. With a plain edge, the two lanes meet just above the bulk gap, and shifting the outer atoms brings the crossing down into view. The value $$4t_1$$ is a choice for visibility, not a measured number.
:::

<p align='center'><a href="/assets/img/posts/am_app_strip_real_space.png"><img src="/assets/img/posts/am_app_strip_real_space.png" width="800" alt="Figure 17"/></a></p>

*Figure 17.* The strip used in the calculation, in real space. The two lanes are drawn apart for clarity; in reality they overlap at the edge.

**Why it matters.** The two lanes share one physical edge and run in opposite directions, so an electron that switches lanes turns around and goes back. As long as a defect respects $$M_z$$, it cannot change the mirror label and the electron carries on. Once $$\mathbf N$$ tilts, each lane is a mixture of ↑ and ↓, and an ordinary defect can push an electron from one into the other.

<p align='center'><a href="/assets/img/posts/am_app_protected_lanes.png"><img src="/assets/img/posts/am_app_protected_lanes.png" width="800" alt="Figure 18"/></a></p>

*Figure 18.* Topology provides the lanes. Protection keeps electrons from making U-turns between them.

With the same mean free path as in Section 2, the conductance of one edge is

$$G_{\rm edge}\approx\frac{e^2}{h}\,\frac1{1+L/\ell},$$

i.e. the full $$e^2/h$$ at any length when protected ($$\ell\to\infty$$), half of it at $$L=\ell$$, and about 9% of it at $$L=10\ell$$. An unprotected but short edge can still conduct almost perfectly; a long one gets steadily worse, warmer, and different from device to device. Two limits apply. The protection only covers defects that respect $$M_z$$, so a magnetic impurity with a sideways moment or a substrate that breaks the mirror can still cause U-turns. And the single chiral lane created by $$U$$ is sturdier than the pair: there is no opposite lane on that edge, hence nowhere to turn back to, and no mirror is needed.

**Is the topology lost when $$\mathbf N$$ tilts?** For the two-lane phase, the invariant is the mirror Chern number, and that number is only defined while $$M_z$$ is a symmetry. Upright, each spin has its own exact Chern number and the lanes are guaranteed. Tilted, the bulk can still be inverted and the total $$C$$ is still zero, but $$C_\uparrow$$ and $$C_\downarrow$$ are no longer strictly defined, and nothing guarantees the lanes any more. An approximate version, sorting the filled states into "mostly ↑" and "mostly ↓", still gives $$\pm1$$ at 89° in this model, which is why the lanes remain visible for a while. The bulk remembers, but nothing enforces it.

A knotted rope is a useful comparison. With both ends held, the knot cannot come out unless the rope is cut, and cutting the rope is closing the bulk gap. Tilting $$\mathbf N$$ is letting go of the ends. The knot does not vanish at once, but it *can* now be untied without cutting anything. The one-lane phase is different: its total $$C=\pm1$$ needs no symmetry, so a tilt cannot remove it while the bulk gap stays open.

**The Néel vector also sets the bulk gap**

An edge channel is only useful if the inside does not conduct, and the direction of $$\mathbf N$$ matters here as well. For the in-plane directions the calculation includes the small induced moment of Ref. [[2]](#ref-2), $$\lambda_{\rm FM}(\hat N_x\sigma_x-\hat N_y\sigma_y)$$ with $$\lambda_{\rm FM}=0.7t_1$$.

<p align='center'><a href="/assets/img/posts/am_app_neel_bands.png"><img src="/assets/img/posts/am_app_neel_bands.png" width="800" alt="Figure 19"/></a></p>

*Figure 19.* States at one physical edge for four directions of $$\mathbf N$$. The bulk gap shrinks with the tilt and is gone for both in-plane directions.

Upright, the bulk gap is $$2.93t_1$$. At 45° it has shrunk to $$1.62t_1$$ and the lanes still cross it. In the plane there is none left. The bulk conducts even a bit earlier: beyond a tilt of about 75°, the top of the filled bands rises above the bottom of the empty ones, although at each single $$\mathbf k$$ a gap survives until 90°.

<p align='center'><a href="/assets/img/posts/am_app_gap_vs_tilt.png"><img src="/assets/img/posts/am_app_gap_vs_tilt.png" width="800" alt="Figure 20"/></a></p>

*Figure 20.* The bulk gap against the tilt angle. Where the dashed curve is negative, filled and empty bulk bands overlap in energy and the whole sheet conducts.

The touching points for in-plane $$\mathbf N$$ are not an accident. The combination $$C_{2z}\mathcal T$$, a 180° rotation about $$z$$ followed by time reversal, survives for *any* in-plane $$\mathbf N$$: the rotation flips the moments and time reversal flips them back. In 2D this symmetry keeps Dirac points stable, so they can move but not simply disappear.

<p align='center'><a href="/assets/img/posts/am_app_gap_map.png"><img src="/assets/img/posts/am_app_gap_map.png" width="800" alt="Figure 21"/></a></p>

*Figure 21.* The gap at every $$\mathbf k$$. Circles mark the points where filled and empty bands touch, and dashed lines are the zone edge. For $$\mathbf N$$ along $$x$$ the Dirac points sit on the zone edge; for the diagonal they have moved slightly off it.

:::info
**A correction to the earlier post.** That post listed the diagonal $$\mathbf N$$ as gapped, with a smallest gap of $$0.78t_1$$. That number is right *along the zone edge*, where the crossing is indeed removed. A scan of the whole zone shows that the Dirac points have only moved off that line, for example to $$(0.536\pi,1.093\pi)$$, where the gap is zero to numerical precision. In this model, $$\mathbf N$$ along the diagonal is therefore a semimetal as well.
:::

**Can the Néel vector switch the edge off?**

One fact is enough here: electrons conduct only at the Fermi level $$E_F$$. If $$E_F$$ hits a lane, the edge conducts. If it hits bulk states, the inside conducts. Only if it hits nothing is the device really off.

<p align='center'><a href="/assets/img/posts/am_app_fermi_level_cases.png"><img src="/assets/img/posts/am_app_fermi_level_cases.png" width="800" alt="Figure 22"/></a></p>

*Figure 22.* Four cases. Tilting opens the lane crossing, but the edge is off only if the Fermi level sits inside the opening (B), and only while the bulk is still gapped (not D).

Turning $$\mathbf N$$ thus makes "off" *possible* but does not guarantee it. In the model above, the lanes at 45° still cover the whole bulk gap, because opening one crossing merely reconnects them (case C), and in the plane the bulk takes over (case D). Case B would need extra help, such as an edge potential that pushes the leftover pieces out of the gap. That can work only once the protection is gone: with $$M_z$$ intact, the lanes must cross the gap whatever is done to the edge.

{::nomarkdown}{% include am_app_tilt.html %}{:/nomarkdown}

*Figure 23.* Interactive. The bulk gap is taken from the calculation above; the lanes and their opening are schematic, with the opening exaggerated.

**How this could become a device**

The general recipe has two steps. A current pulse turns $$\mathbf N$$ (write), and the new direction changes how the material conducts (read). $$\mathbf N$$ stays put when the power is off, so the state is remembered. The recipe applies to ordinary, non-topological altermagnets as well, which can take on three separate jobs in a memory cell: hold the bit, be written, and supply the spins that write another magnet.

<p align='center'><a href="/assets/img/posts/am_app_read_write_source.png"><img src="/assets/img/posts/am_app_read_write_source.png" width="800" alt="Figure 24"/></a></p>

*Figure 24.* Three jobs for an altermagnet. Left: opposite $$\mathbf N$$ gives a readout signal of opposite sign. Middle: a current pulse turns the moments, shown halfway. Right: the altermagnet is the spin source for a magnet on top.

**What writing changes.** The atoms stay where they are and so do their surroundings, i.e. the flat and tall shapes in the figure below. Only the moments turn. The exchange coupling holds the two sublattices opposite to each other, so they rotate together, and after half a turn A and B have exchanged their directions. An electron moving along $$x$$ still sees mostly the same surroundings, but the spin attached to them is now the opposite one, and the readout changes sign.

<p align='center'><a href="/assets/img/posts/am_app_bit_writing.png"><img src="/assets/img/posts/am_app_bit_writing.png" width="800" alt="Figure 25"/></a></p>

*Figure 25.* Top: the full writing sequence from bit 0 to bit 1. Bottom: the halfway state, which is the middle panel of the previous figure. The spins come from the spin Hall effect of the write line.

The two end states are equally stable, so the pulse alone may push the moments over the barrier or let them fall back. The Mn₅Si₃ experiment below used a small magnetic field during the pulse to make one direction easier. Doing the same with current only is still an open task.

**What has been measured.** The writing part is no longer only theory. Current pulses have switched the Néel vector in RuO₂ films by spin-orbit torque [[11]](#ref-11), though whether RuO₂ is magnetic at all is disputed [[12]](#ref-12). In Mn₅Si₃, current pulses flipped $$\mathbf N$$ by 180° and a Hall voltage read out "1" and "0" over 500 pulses at 180 K [[13]](#ref-13), and the altermagnetic order of CrSb has been manipulated as well [[14]](#ref-14). None of these used topological edge states.

**Logic and memory in one material.** Some altermagnets are semiconductors and stay magnetic at high temperature. In principle, the same material could then serve as a transistor channel and as a memory. The concept below has two blocks of one altermagnetic semiconductor, separated by a nonmagnetic insulator a few atoms thick. The left block carries a gate and keeps its magnetic pattern. The pattern of the right block can be reversed by the write line.

<p align='center'><a href="/assets/img/posts/am_app_logic_memory.png"><img src="/assets/img/posts/am_app_logic_memory.png" width="800" alt="Figure 26"/></a></p>

*Figure 26.* A concept for logic with built-in memory. Equal patterns let the ↑ electrons through, opposite patterns block them.

Because the spin of a moving electron is tied to its direction, electrons that cross the logic block toward the drain are mostly ↑. The memory block accepts them only if its own $$\mathbf N$$ also favors ↑ in that direction. Reversing its $$\mathbf N$$ breaks the connection between source and drain:

$$\text{output}=\text{gate}\ \text{AND}\ \text{stored bit}.$$

The gate input is lost when the power goes off and the stored bit is not. "Blocked" is an idealization, since the polarization is never 100% and some current always leaks through. No such device has been built. The open problems are to pin one block while flipping the other, to grow the crystal continuously across the barrier, and to get a large enough difference between 1 and 0.

**The topological version.** A first-principles study of a bilayer of the antiferromagnet MnBi₂Te₄ finds that spin-orbit torque can reverse the Néel order and with it a layer-resolved Chern marker [[15]](#ref-15). That is a "+/−" switch, not an "on/off" one, since $$\mathbf N$$ is reversed and not laid in the plane. A true on/off candidate is CuMnAs, where turning $$\mathbf N$$ is predicted to drive a topological metal–insulator transition [[16]](#ref-16). In layered V₂Te₂O, calculations give no anomalous Hall response for $$\mathbf N\parallel z$$, because of the horizontal mirror, and a sharp one once $$\mathbf N$$ tilts [[17]](#ref-17): the same mirror-breaking idea, read out as a Hall voltage.

**Steering the current to different sides.** One proposal does give a clean "off", using a stack of an altermagnet on a 2D topological insulator [[18]](#ref-18). The direction of $$\mathbf N$$ then decides *which sides* of a flake conduct.

<p align='center'><a href="/assets/img/posts/am_app_steering_flake.png"><img src="/assets/img/posts/am_app_steering_flake.png" width="800" alt="Figure 27"/></a></p>

*Figure 27.* Above a critical altermagnet strength, only the sides parallel to $$\mathbf N$$ conduct. Turning $$\mathbf N$$ by 90° reroutes the current.

:::info
**Symbols for the stack.** This is a different model, so its symbols are kept separate. $$\sigma$$ is still the real spin, $$\rho$$ acts on the two orbitals of the topological insulator, and $$t_{\rm TI}$$, $$m_{\rm TI}$$ and $$\lambda_{\rm TI}$$ are its hopping, mass and SOC. $$J_{\rm p}$$ is the exchange that leaks in from the altermagnet by proximity.
:::

$$H=M(\mathbf k)\,\rho_z+\lambda_{\rm TI}(\sin k_x\,\sigma_x+\sin k_y\,\sigma_y)\rho_x+J_{\rm p}(\cos k_x-\cos k_y)(\hat{\mathbf N}\cdot\boldsymbol\sigma)\rho_x$$

with $$M(\mathbf k)=m_{\rm TI}-t_{\rm TI}(\cos k_x+\cos k_y)$$. The first term sets which orbital is lower, the next one mixes the orbitals for motion along $$x$$ or $$y$$, tied to the spin along the same axis, and the last one is the altermagnet, with its signature sign change between $$x$$ and $$y$$.

**Why the direction matters.** For $$\mathbf N\parallel x$$, $$\hat{\mathbf N}\cdot\boldsymbol\sigma$$ is just $$\sigma_x$$, so the altermagnet term carries exactly the same matrix, $$\sigma_x\rho_x$$, as the $$k_x$$ term. The two numbers in front simply add:

$$\left[\lambda_{\rm TI}\sin k_x+J_{\rm p}(\cos k_x-\cos k_y)\right]\sigma_x\rho_x .$$

Numbers that add can also cancel. For $$\mathbf N\parallel z$$ the matrix is different, $$\sigma_z\rho_x$$, and the two parts combine like perpendicular arrows, which can only get longer.

<p align='center'><a href="/assets/img/posts/am_app_same_matrix.png"><img src="/assets/img/posts/am_app_same_matrix.png" width="800" alt="Figure 28"/></a></p>

*Figure 28.* Two terms with the same matrix can cancel and close the gap. Two terms with different (anticommuting) matrices never can.

At $$k_x=\pi/2$$, $$k_y=0$$ with $$m_{\rm TI}=t_{\rm TI}$$, for instance, $$M=0$$ and the energies are

$$\mathbf N\parallel x:\ \vert E\vert=\vert\lambda_{\rm TI}-J_{\rm p}\vert,\qquad \mathbf N\parallel z:\ \vert E\vert=\sqrt{\lambda_{\rm TI}^2+J_{\rm p}^2}.$$

For $$\mathbf N\parallel x$$ the gap closes at $$J_{\rm p}=\lambda_{\rm TI}$$ and reopens beyond. The altermagnet has then overwhelmed the $$k_x$$ coupling, which is what binds electrons to the sides running along $$y$$, and those sides stop conducting. The sides along $$x$$ are bound by the $$k_y$$ term. Its matrix, $$\sigma_y\rho_x$$, is untouched, so they keep conducting. For $$\mathbf N\parallel y$$ the roles swap.

<p align='center'><a href="/assets/img/posts/am_app_edge_steering_bands.png"><img src="/assets/img/posts/am_app_edge_steering_bands.png" width="800" alt="Figure 29"/></a></p>

*Figure 29.* Calculated bands of a strip for $$\lambda_{\rm TI}=0.5t_{\rm TI}$$, $$m_{\rm TI}=J_{\rm p}=t_{\rm TI}$$. Green: states at one physical side. Only the sides parallel to $$\mathbf N$$ have states crossing the bulk gap (yellow).

A more recent paper turns this into switching devices that send the current to a chosen output through the Néel vectors, like a railway switch [[19]](#ref-19). Here "off" really is off, since the bulk gap is open at the start and at the end. The surviving lanes are not topological in the usual sense, though. The authors call the state a trivial insulator with valley-protected edge states, so "steering edge channels" describes it better than "switching topology".

**Writing with a field instead of a current**

Writing with a current costs heat for as long as the pulse lasts. With current density $$j$$, resistivity $$\rho_{\rm m}$$, metal volume $$\mathcal V$$ and pulse time $$t_{\rm p}$$, the cost is

$$Q_{\rm current}=j^2\rho_{\rm m}\mathcal V\,t_{\rm p}.$$

An altermagnet can already help here, because its spin current (Section 1) does not need heavy elements, so a smaller current might do [[20]](#ref-20). This is the left panel of Figure 30: the current runs through the altermagnet, which sends spins into the bit but still heats up. The heat is reduced but not removed. A voltage across an insulating layer (right panel of Figure 30) works more like charging a small capacitor, and is paid once per write:

$$E_{\rm field}\approx\tfrac12CV^2 .$$

<p align='center'><a href="/assets/img/posts/am_app_current_vs_field.png"><img src="/assets/img/posts/am_app_current_vs_field.png" width="800" alt="Figure 30"/></a></p>

*Figure 30.* Left: a current through a metallic altermagnet sends spins into the bit and heats the metal. Right: a voltage across an insulator acts on the bit with almost no current.

Two routes exist. Boron-doped Cr₂O₃, an antiferromagnet, has shown voltage-controlled, nonvolatile rotation of $$\mathbf N$$ by 90° without a magnetic field [[21]](#ref-21). And in ferroelectric altermagnets, theory predicts that reversing the electric polarization also reverses the spin splitting [[22]](#ref-22). Lower heat is not automatic: it needs a low voltage, a thin layer and little leakage, and the field must act on an insulator or a very thin film, because a thick metal screens it out.

**A field can also select the spin of the current directly.** In a bilayer of CrS, a predicted altermagnet, the two layers favor opposite spins. This is called layer–spin locking. Without a field both layers conduct equally and the current is unpolarized. A field across the bilayer lowers the energy of one layer and raises the other, so one layer carries most of the current and passes on its spin. Reversing the field selects the other layer, which can be tried out in Figure 31. First-principles calculations predict a polarization of up to 87% at room temperature [[23]](#ref-23).

{::nomarkdown}{% include am_app_crs_bilayer.html %}{:/nomarkdown}

*Figure 31.* Interactive. A field across a CrS bilayer selects the layer, and with it the spin of the current. The size of the energy shifts is schematic.

This resembles the staggered potential of Knob 1, with the two layers in the role of the two sublattices: a potential difference picks a spin and $$\mathbf N$$ is never touched. For the same reason it is not a memory by itself, since the polarization disappears together with the field. The prediction still has to be tested in the laboratory, and the authors also plan to add a ferroelectric layer to make the control nonvolatile [[6]](#ref-6).

## 4. Majorana modes

Place an altermagnet in direct contact with a superconductor, and Cooper pairs leak a short distance into it. This is the proximity effect. Combined with SOC or with topological edge states, the borrowed pairing can, on paper, produce Majorana modes. The advantage of the altermagnet is its zero net moment: the splitting between ↑ and ↓ is there, while the stray field that would hurt the superconductor is almost absent [[24]](#ref-24).

**Half of an electron state.** Any ordinary electron state $$c$$ can be rewritten as two halves,

$$c=\tfrac12(\gamma_1+i\gamma_2),\qquad\gamma_1=c+c^\dagger,\quad\gamma_2=-i(c-c^\dagger),\qquad\gamma_j=\gamma_j^\dagger .$$

Usually this is just bookkeeping, meaning that the way of writing something has changed but nothing about the physical thing has. It works for any electron, even in plain copper, much like splitting a complex number into real and imaginary parts, and no experiment could tell the two descriptions apart. It stops being bookkeeping when the two halves end up in different places. In a topological superconductor, one unpaired half sits at each end of the sample, and one can be poked without touching the other.

<p align='center'><a href="/assets/img/posts/am_app_majorana_halves.png"><img src="/assets/img/posts/am_app_majorana_halves.png" width="800" alt="Figure 32"/></a></p>

*Figure 32.* Each box is one electron site and each dot is a Majorana half. In the topological arrangement every half pairs with its neighbor on the next site, which leaves one unpaired half at each end.

The two distant halves together store one bit, i.e. whether the shared state is empty or filled. Local noise touches only one end and cannot easily read or flip that bit, and moving the modes around each other performs operations. Magnetism is needed because electrons come in ↑ and ↓ copies. With time reversal intact and singlet pairing, each end would get two Majoranas, which can merge back into an ordinary state. Something has to unbalance ↑ and ↓ so that one is left.

**Why a stray field hurts a superconductor**

A conventional Cooper pair consists of two electrons in time-reversed states, $$(\mathbf k\uparrow,-\mathbf k\downarrow)$$, with opposite momenta and, for a singlet, opposite spins. A magnetic field can disrupt the pairing in two distinct ways. The **orbital effect** acts on the motion. The pair has charge $$2e$$, so a field makes it circulate, and circulation costs kinetic energy. The superconductor first screens the field with surface currents. When that gets too expensive, the field either destroys superconductivity or, in type-II materials, enters as vortices with normal cores, which merge at about

$$B_{c2}=\frac{\Phi_0}{2\pi\xi^2},\qquad\Phi_0=\frac h{2e},$$

where $$\xi$$ is the pair size. Bigger pairs are more fragile. The **Pauli (Zeeman) effect** acts on the spin. A field lowers one spin and raises the other while a singlet needs one of each, and the pair breaks once aligning the spins saves more energy than pairing does [[25]](#ref-25):

$$B_P=\frac{\Delta_0}{\sqrt2\,\mu_B}\approx1.86\ \text{T/K}\times T_c .$$

Neither is limited to conventional superconductors. The orbital effect hits everyone, since every pair is charged, although a small $$\xi$$ makes $$B_{c2}$$ huge in the cuprates. The Pauli effect hits all singlets and is weak or absent for spin-triplet pairs in suitable field directions. It matters here because hybrid devices tend to use conventional superconductors such as Al, whose bulk critical field is only about 10 mT.

:::info
**If the momenta cancel, how can a pair carry current?** The form $$(\mathbf k\uparrow,-\mathbf k\downarrow)$$ describes the pair without a supercurrent. When a current flows, both electrons shift by the same $$\mathbf q$$ and the pair moves with total momentum $$\hbar(\mathbf k+\mathbf q)+\hbar(-\mathbf k+\mathbf q)=2\hbar\mathbf q$$.
:::

<p align='center'><a href="/assets/img/posts/am_app_pair_momentum.png"><img src="/assets/img/posts/am_app_pair_momentum.png" width="800" alt="Figure 33"/></a></p>

*Figure 33.* The relative momenta stay opposite while the pair as a whole moves.

**Why is that current so hard to stop?** In a normal metal, scattering relaxes the shifted electron distribution and the current decays as $$e^{-t/\tau_{\rm r}}$$, which gives a resistivity $$m_e/ne^2\tau_{\rm r}$$ with the relaxation time $$\tau_{\rm r}$$. In a superconductor, a gap opens (breaking a pair costs $$2\Delta$$) and, more fundamentally, all pairs share one collective wavefunction $$\Psi=\vert\Psi\vert e^{i\phi}$$. A supercurrent is a slope of the phase $$\phi$$. Leaving out the vector potential,

$$\mathbf v_s=\frac{\hbar}{2m_e}\nabla\phi .$$

Scattering one electron cannot erase a slope shared by the whole condensate. In a ring, the wavefunction must return to itself after one loop, so

$$\oint\nabla\phi\cdot d\mathbf l=2\pi n,\qquad n\in\mathbb Z,$$

and the current can only decay by changing the integer $$n$$. That requires a phase slip, in which $$\vert\Psi\vert$$ locally drops to zero, and this costs energy. Pairing alone is therefore not enough for zero resistance; the pairs also have to be phase-coherent.

The loop in this integral is arbitrary as long as $$\vert\Psi\vert\neq0$$ everywhere along it. Only what it encloses matters. If it can shrink to a point, $$n=0$$; if it encloses a hole or a vortex core, $$n$$ can be nonzero. For $$\phi=n\theta$$ around a vortex, the gradient is $$n/r$$ and a circle of radius $$R$$ gives $$\int_0^{2\pi}\frac nR\,R\,d\theta=2\pi n$$, independent of $$R$$. This is the same kind of winding number that the earlier post used for band topology.

<p align='center'><a href="/assets/img/posts/am_app_winding_paths.png"><img src="/assets/img/posts/am_app_winding_paths.png" width="800" alt="Figure 34"/></a></p>

*Figure 34.* The phase winding depends on the vortices inside the loop, not on the shape of the loop.

**What the altermagnet fixes, and what it does not.** Zero net moment removes the stray field and with it the orbital damage. The spin splitting, however, is still there and can still hurt singlet pairs by direct contact. Pairing wants $$E_\uparrow(\mathbf k)=E_\downarrow(-\mathbf k)$$, and with a $$d$$-wave splitting $$\propto k_x^2-k_y^2$$ this holds only on the diagonals. "No stray field" does not mean "harmless".

<p align='center'><a href="/assets/img/posts/am_app_fermi_mismatch.png"><img src="/assets/img/posts/am_app_fermi_mismatch.png" width="800" alt="Figure 35"/></a></p>

*Figure 35.* Fermi surfaces of ↑ and ↓. Green dots mark where an ↑ electron at $$\mathbf k$$ finds a ↓ partner of the same energy at $$-\mathbf k$$.

**One- and two-dimensional topological superconductors**

The one-dimensional recipe stacks a semiconductor wire, an altermagnet and an $$s$$-wave superconductor [[24]](#ref-24). SOC ties the spin to the momentum, so that singlet pairing can still act within a single spin-split band. The altermagnet splits the spins, so that only one copy takes part. The superconductor supplies the pairs.

<p align='center'><a href="/assets/img/posts/am_app_majorana_wire.png"><img src="/assets/img/posts/am_app_majorana_wire.png" width="800" alt="Figure 36"/></a></p>

*Figure 36.* The three ingredients of the wire and the two Majorana end modes.

With a wire energy $$t_w\cos k-\mu$$ and an altermagnetic term $$J_A\cos k\,\sigma_z$$, the wire is topological when

$$\sqrt{\Delta^2+(t_w-\mu)^2}\;\lt\;J_A\;\lt\;\sqrt{\Delta^2+(t_w+\mu)^2}.$$

The left-hand value is where the gap closes at $$k=0$$ and the right-hand value where it closes at $$k=\pi$$. In between, exactly *one* of the two gaps has flipped, and that is what "topological" means here. In the usual recipe a uniform field $$V_Z$$ does this job and needs $$V_Z\gt\sqrt{\Delta^2+\mu^2}$$. Here $$\cos k$$ is $$+1$$ at $$k=0$$ and $$-1$$ at $$k=\pi$$, so the splitting averages to zero but is strong where it counts. One catch is that $$J_A$$ depends on how the wire is oriented on the altermagnet and vanishes along a nodal direction. In a 2D sheet, the Majorana runs around the rim in one direction. Altermagnetism with plain $$s$$-wave pairing gives only a weak phase with two counter-running edge modes, and some added anisotropy or a mixed $$s+d$$ pairing is needed for the one-way state. A related proposal in a nanowire and in vortices of an altermagnetic topological insulator uses the altermagnetic order to switch between two types of Majorana modes [[26]](#ref-26).

:::info
**Side note: what are all the layers for?** They are not needed for superconductivity. An ordinary superconductor such as Al forms Cooper pairs by itself, from the attraction between its own electrons. The stack is a recipe for *Majorana modes*, which ask for something more: a superconducting wire in which only **one kind** of electron takes part.

| | Ordinary superconductor | Majorana wire |
|---|---|---|
| Goal | Zero resistance | One unpaired Majorana at each end |
| Electrons that pair | ↑ with ↓, both kinds present | One kind, pairing with itself |
| Source of the pairing | The material itself | Borrowed from a superconductor in contact |
| Layers needed | No | In this recipe, yes |

**Building the wire step by step.** The electrons that matter are those at the Fermi level, the energy up to which states are filled. A singlet Cooper pair needs one electron at $$+k$$ and one at $$-k$$ with opposite spins. The figure follows these electrons as the ingredients are added. It uses the energies

$$E_\pm(k)=t_w\cos k\pm\sqrt{(\lambda_w\sin k)^2+(J_A\cos k)^2},$$

where $$\lambda_w$$ is the SOC strength of the wire.

<p align='center'><a href="/assets/img/posts/am_app_note_wire_steps.png"><img src="/assets/img/posts/am_app_note_wire_steps.png" width="800" alt="Side note figure 1"/></a></p>

*Side note figure 1.* The wire without pairing, for $$\mu=0.8t_w$$. Altermagnet: $$J_A=0.4t_w$$. SOC: $$\lambda_w=0.5t_w$$. Arrows show the spins of the electrons at the Fermi level.

1. **Plain wire.** ↑ and ↓ have the same energy, so both sit at each point. Borrowed pairs fit in easily, but there are two kinds of electrons.
2. **Add the altermagnet.** It raises ↑ and lowers ↓ around $$k=0$$. The ↓ band is now entirely below the Fermi level, i.e. filled and out of the game. One kind is left, but both electrons are ↑, so a singlet pair no longer fits.
3. **Add SOC.** It acts like a sideways magnetic field that reverses with the direction of motion, and tilts the spins at $$+k$$ and $$-k$$ in opposite directions. Still only one band is at the Fermi level, but its two electrons can pair again.
4. **Add the superconductor.** Its Cooper pairs leak into the wire through the contact (the proximity effect) and pair these electrons.

<p align='center'><a href="/assets/img/posts/am_app_note_spin_tilt.png"><img src="/assets/img/posts/am_app_note_spin_tilt.png" width="800" alt="Side note figure 2"/></a></p>

*Side note figure 2.* Why SOC is needed once a single band is left.

The question "can they pair?" is thus about the *wire* accepting borrowed pairs. The superconductor next to it works normally all along. The part of the pairing that the single band can use is

$$\Delta_{\rm band}(k)=\Delta\,\frac{\lambda_w\sin k}{\sqrt{(\lambda_w\sin k)^2+(J_A\cos k)^2}}.$$

It vanishes without SOC, and it has opposite signs at $$+k$$ and $$-k$$.

**Why this puts a Majorana at each end.** An electron reaching the end of the wire is reflected from $$+k_F$$ to $$-k_F$$, where $$\pm k_F$$ are the points at which its band meets the Fermi level. On the way it feels the pairing change sign. A gap that changes sign traps a zero-energy state, and here that state is a Majorana.

**Counting the Fermi points.** A band that meets the Fermi level at $$+k_F$$ also meets it at $$-k_F$$. These two points belong together, because their electrons pair with each other. They form one *set*, and each set gives one Majorana per end. The rule is therefore to count sets, not single points, whose number is always even.

<p align='center'><a href="/assets/img/posts/am_app_note_fermi_points.png"><img src="/assets/img/posts/am_app_note_fermi_points.png" width="800" alt="Side note figure 3"/></a></p>

*Side note figure 3.* Left: both bands meet the Fermi level, which gives two sets (four points). Right: the altermagnet has pushed band 2 below it, which leaves one set (two points).

| Sets of $$\pm k_F$$ | Majoranas per end | Wire |
|---|---|---|
| Odd (one band here) | One is left over | Topological |
| Even (two bands here) | They merge into ordinary states | Ordinary |

<p align='center'><a href="/assets/img/posts/am_app_note_majorana_count.png"><img src="/assets/img/posts/am_app_note_majorana_count.png" width="800" alt="Side note figure 4"/></a></p>

*Side note figure 4.* One Majorana per end has no partner to merge with. Two per end do not survive.

The exact shape of the bands does not matter, only whether the number of sets is odd. The count holds for weak pairing. The condition with the two square roots in the main text covers stronger pairing too. For $$\mu=0.8t_w$$ and $$\Delta=0.2t_w$$ it gives $$0.28t_w\lt J_A\lt1.81t_w$$. A calculation for a finite wire agrees: a zero-energy pair of end modes is present at $$J_A=0.4t_w$$ and absent at $$0.2t_w$$ and $$2.2t_w$$.

Finally, a Majorana is not a Cooper pair. Cooper pairs fill the whole wire. The two Majoranas are the two halves of *one* electron state, shared between the two ends.
:::

**One idea for the other two: follow the sign of the mass**

Edge and surface electrons of a topological insulator behave like massless Dirac particles. Pairing or magnetism gives them a mass $$m$$, i.e. a gap, $$E=\pm\sqrt{(\hbar vk)^2+m^2}$$, which looks the same for either sign of $$m$$. But if $$m\gt0$$ on one stretch of the boundary and $$m\lt0$$ on the next, it has to pass through zero in between, and a zero-energy state is trapped there. The mass can be pictured as ground height: positive is land, negative is sea, and a Majorana sits on the shoreline. All land or all sea means no shoreline. (Negative is not "less" of anything; only the *change* of sign counts.) Both devices below are ways to put part of the rim under water.

**Corner modes.** Take a flat square of a 2D topological insulator with a superconductor and an altermagnet [[27]](#ref-27). Pairing gives every edge the same mass $$\Delta_0$$. The altermagnet adds a mass that follows its $$d$$-wave shape, $$M\cos2\alpha$$ for an edge at angle $$\alpha$$, so it lifts two opposite edges and lowers the other two:

$$m_{\rm top,\,bottom}=\Delta_0+M,\qquad m_{\rm left,\,right}=\Delta_0-M .$$

With $$\Delta_0=1$$ and $$M=0.5$$ the masses are $$+1.5$$ and $$+0.5$$, so nothing happens. With $$M=2$$ they are $$+3$$ and $$-1$$, land meets sea exactly at the corners, and that is where the Majoranas sit.

{::nomarkdown}{% include am_app_corner.html %}{:/nomarkdown}

*Figure 37.* Interactive. Once the altermagnet beats the pairing, two edges change sign and all four corners trap a mode.

Two practical details follow. The full theory contains a second copy of this picture with the two edge pairs swapped, so at chemical potential $$\mu=0$$ each corner holds two Majoranas, and useful modes have to be separated onto different corners. And $$\mathbf N$$ must have an out-of-plane part, since the in-plane components give no edge mass.

:::info
**Side note: where the edge masses of the corner device come from.** The corner modes rest on two contributions, $$\Delta_0$$ and $$M\cos2\alpha$$. The steps below follow them from the lanes to the corners.

**1. What "mass" means.** An edge of a topological insulator normally conducts, because its energy has no gap. A mass $$m$$ is whatever opens one:

$$E=\pm\sqrt{(\hbar vk)^2+m^2},\qquad\text{gap}=2\vert m\vert .$$

It has nothing to do with weight. The gap shows only the size of $$m$$, while the sign matters where two edges meet.

**2. These are not the ↑ and ↓ lanes of Section 3.** There, the altermagnet itself carries the lanes, and each lane has a single spin. Here the lanes belong to a separate topological insulator, and the altermagnet and the superconductor are added to it. Its atoms offer two orbitals, a and b, and each lane is a combination of spin *and* orbital:

| | ↑ part sits in | ↓ part sits in | Spin × orbital | Net spin |
|---|---|---|---|---|
| Lane 1 | a | b | $$+1$$ | 0 |
| Lane 2 | b | a | $$-1$$ | 0 |

In the fourth column, ↑ and a count as $$+1$$, ↓ and b as $$-1$$. The spin alone does not identify a lane, since ↑ appears in both, and neither does the orbital. Only the product does.

**3. The superconductor pairs the two lanes.** It pairs opposite spins in the same orbital: ↑ in a (lane 1) with ↓ in a (lane 2), and ↓ in b (lane 1) with ↑ in b (lane 2). Each pair takes one electron from each lane, and breaking it costs $$2\Delta_0$$. This $$s$$-wave pairing has no preferred direction, so every edge gets the same mass $$\Delta_0$$.

**4. The altermagnet mixes the two lanes.** For $$\mathbf N\parallel z$$, its term in this model moves electrons between the orbitals without flipping the spin, with opposite signs for ↑ and ↓. Swapping a and b turns lane 1 into lane 2, so an electron can turn around and a gap opens. In Section 3 a change of lane needs a spin flip, which $$\mathbf N\parallel z$$ cannot provide. This is why the same direction of $$\mathbf N$$ protects the lanes there and gaps them here.

<p align='center'><a href="/assets/img/posts/am_app_note_corner_lanes.png"><img src="/assets/img/posts/am_app_note_corner_lanes.png" width="800" alt="Side note figure 1"/></a></p>

*Side note figure 1.* The two lanes and what acts between them. Purple boxes hold ↑ and orange boxes ↓. Left: each green line is a Cooper pair. Right: each green arrow is a change of orbital. Plus and minus signs between the parts are left out.

**5. The sign depends on the edge.** The strength of the altermagnet follows its $$d$$-wave shape:

$$J(\mathbf k)=J_0(\cos k_x-\cos k_y)\approx-\frac{J_0}2\left(k_x^2-k_y^2\right).$$

What counts is the momentum *across* the edge, not along it. Along the edge, the gap opens where the two lanes meet, at a momentum close to zero. Across the edge, the electron is squeezed into a strip of some width $$w$$, and a narrow wave contains momenta of about $$\pm1/w$$. Their average is zero but the average of their square is not. For a strip about three atoms wide, $$k^2\approx0.11$$:

| Edge | Squeezed along | $$k_x^2$$ | $$k_y^2$$ | $$J$$ |
|---|---|---|---|---|
| Left, right | $$x$$ | 0.11 | 0 | $$-0.055J_0$$ |
| Top, bottom | $$y$$ | 0 | 0.11 | $$+0.055J_0$$ |

The two values have the same size and opposite signs. They are the $$\mp M$$ of the main text, and $$M\cos2\alpha$$ is a compact way to write this, with $$\alpha$$ the angle between the edge and the $$x$$ axis. The edge theory gives $$M=J_0\vert m_0\vert/t$$, where $$m_0$$ measures how strongly the bands of the topological insulator are inverted and $$t$$ is its hopping [[27]](#ref-27).

<p align='center'><a href="/assets/img/posts/am_app_note_corner_squeeze.png"><img src="/assets/img/posts/am_app_note_corner_squeeze.png" width="800" alt="Side note figure 2"/></a></p>

*Side note figure 2.* The direction of the squeeze sets the sign of the altermagnet mass.

**6. From masses to corners.** Adding the two contributions gives

$$m_{\rm top,\,bottom}=\Delta_0+M,\qquad m_{\rm left,\,right}=\Delta_0-M .$$

For $$M\lt\Delta_0$$ all four masses are positive. For $$M\gt\Delta_0$$ the left and right ones are negative, so the mass passes through zero at every corner, and a Majorana is trapped there.
:::

:::info
**Side note: why each corner holds two Majoranas.** The picture with the masses $$\Delta_0\pm M$$ exists twice in the full theory. The second copy is not an extra lane or an extra material. It comes from splitting every electron state into two halves.

**The lanes in halves.** Any electron state $$c$$ consists of

$$\gamma_1=c+c^\dagger,\qquad\gamma_2=-i(c-c^\dagger).$$

One edge has two lanes, so there are four pieces, which sort into two groups:

| | Lane 1 | Lane 2 |
|---|---|---|
| Copy A | first half $$\gamma_1$$ | first half $$\gamma_1$$ |
| Copy B | second half $$\gamma_2$$ | second half $$\gamma_2$$ |

At chemical potential $$\mu=0$$ the two copies do not mix, and each can be treated separately.

**Why their masses differ.** A mass comes from whatever connects lane 1 with lane 2. The altermagnet moves an electron from one lane to the other, i.e. it connects $$c$$ with $$c$$ and treats both halves alike. The superconductor pairs electrons and connects $$c$$ with $$c^\dagger$$. Exchanging the two leaves $$\gamma_1$$ unchanged and reverses the sign of $$\gamma_2$$. The two effects therefore add up in one copy and work against each other in the other:

| | Top, bottom | Left, right |
|---|---|---|
| Copy A | $$\Delta_0+M$$ | $$\Delta_0-M$$ |
| Copy B | $$\Delta_0-M$$ | $$\Delta_0+M$$ |

(An overall minus sign of copy B is left out. It is the same on all edges, and only a *change* of sign along the rim matters.)

**What happens at the corners.** For $$M\gt\Delta_0$$ both copies change sign at every corner, only with the roles of the edges swapped. Copy A traps one half there and copy B the other. Two halves at the same place form an ordinary electron state again.

<p align='center'><a href="/assets/img/posts/am_app_note_copies_squares.png"><img src="/assets/img/posts/am_app_note_copies_squares.png" width="800" alt="Side note figure 1"/></a></p>

*Side note figure 1.* The two copies for $$\Delta_0=1$$ and $$M=2$$. Numbers are the masses of the edges.

At $$\mu=0$$ the two halves sit side by side without noticing each other. Away from it they mix and leave zero energy, and nothing useful remains.

**How to keep only one.** The two edge pairs have to be made unequal, so that the altermagnet beats the pairing on one pair but not on the other. With $$\Delta_0=1$$, a value of $$2$$ on the left and right and of $$0.5$$ on the top and bottom gives:

| | Top, bottom | Left, right | Corners |
|---|---|---|---|
| Copy A | $$1+0.5=+1.5$$ | $$1-2=-1$$ | One Majorana each |
| Copy B | $$1-0.5=+0.5$$ | $$1+2=+3$$ | None |

Copy B no longer changes sign, so each corner keeps a single Majorana. Strain along one axis is a way to make the edge pairs unequal.

**A numerical check.** The model of Ref. [[27]](#ref-27) on a square of 32 × 32 sites gives no zero-energy state for $$M=\Delta_0/2$$ and eight, two per corner, for $$M=2\Delta_0$$. A chemical potential of $$0.1$$ (in units of the hopping) removes all eight. With unequal hoppings along $$x$$ and $$y$$, such that only one edge pair is beyond the limit, four states remain, one per corner, and they survive a small $$\mu$$.
:::

**Hinge modes in a Josephson junction.** The second device is a bar of a three-dimensional (3D) altermagnetic topological insulator clamped between two superconductors [[28]](#ref-28).

<p align='center'><a href="/assets/img/posts/am_app_junction_3d.png"><img src="/assets/img/posts/am_app_junction_3d.png" width="800" alt="Figure 38"/></a></p>

*Figure 38.* The junction. From this angle only the top and front faces of the bar are visible.

The bar has four long faces. The two ends are glued to the superconductors and do not count. A *hinge* is a long edge where two faces meet, like the edge of a box.

<p align='center'><a href="/assets/img/posts/am_app_junction_faces.png"><img src="/assets/img/posts/am_app_junction_faces.png" width="800" alt="Figure 39"/></a></p>

*Figure 39.* The same bar drawn see-through, with one face filled in each time.

What sets the mass this time is the phase of the superconductors. Each superconductor has a phase, which can be drawn as an arrow. Every face touches both superconductors, an electron on it bounces between the two, and the two influences add like arrows. For a phase difference $$\varphi$$,

$$\tfrac12\left(e^{i\varphi/2}+e^{-i\varphi/2}\right)=\cos\frac\varphi2\quad\Rightarrow\quad m\propto\cos\frac\varphi2 .$$

<p align='center'><a href="/assets/img/posts/am_app_phase_arrows.png"><img src="/assets/img/posts/am_app_phase_arrows.png" width="800" alt="Figure 40"/></a></p>

*Figure 40.* Adding the phase arrows of the two superconductors. The sum shrinks, vanishes at 180° and then points the other way.

So $$\varphi$$ works as a water level. Without the altermagnet all four faces go under water together at 180°, neighboring faces never disagree, and nothing is trapped. The altermagnet shifts the Dirac cones of the front and back faces in opposite momentum directions, while its effect cancels on the top and bottom. Crossing a junction of length $$L_x$$, this becomes an extra phase $$\delta\varphi=\delta k_x\,L_x$$:

$$m_{\rm front/back}\propto\cos\frac{\varphi\pm\delta\varphi}2 .$$

With a made-up shift of 40°, the front flips at $$\varphi=140^\circ$$, the top and bottom at 180° and the back at 220°. At 160° only the front is under water, so its two hinges are shorelines. At 200° only the back is still land, and the Majoranas have moved to the back hinges.

<p align='center'><a href="/assets/img/posts/am_app_hinge_modes_3d.png"><img src="/assets/img/posts/am_app_hinge_modes_3d.png" width="800" alt="Figure 41"/></a></p>

*Figure 41.* Purple faces have positive mass and orange faces negative mass. A hinge holds a Majorana when its two faces disagree.

{::nomarkdown}{% include am_app_hinge.html %}{:/nomarkdown}

*Figure 42.* Interactive. The cross-section of the same bar: the four sides are the faces and the corners are the hinges seen end-on.

:::info
**Side note: how the junction traps Majoranas at the hinges.** A Majorana sits at a hinge when the two faces meeting there have masses of *opposite* sign. Two things work together to get there. The superconductors can flip the sign of a face, and the altermagnet makes the faces flip at different moments.

**1. The sum of the two phase arrows is a mass.** It is not another phase. It is the pairing that an electron on a face feels from both superconductors together:

$$m=\Delta_{\rm eff}\cos\frac\varphi2,$$

where $$\Delta_{\rm eff}$$ is the value without a phase difference. The two arrows point at $$+\varphi/2$$ and $$-\varphi/2$$, so their sideways parts cancel, and the sum can only point forward or backward. Its length is the size of the gap and its direction is the sign of the mass.

| $$\varphi$$ | The two arrows | $$m/\Delta_{\rm eff}$$ |
|---|---|---|
| 0° | Both forward | $$+1$$ |
| 120° | Partly cancel | $$+0.5$$ |
| 180° | Cancel completely | $$0$$ |
| 240° | Sum points backward | $$-0.5$$ |

**2. Without the altermagnet, nothing is trapped.** All four faces touch the same two superconductors in the same way and have the same mass. They are all positive below 180°, all zero at 180° and all negative above it. "Under water" in the main text means negative. Neighboring faces never have opposite signs, so no hinge can hold a Majorana.

**3. The altermagnet pushes the same way everywhere, but the spins differ.** Its term acts on spins along $$z$$ throughout the bar. What it does to a surface electron depends on where the spin of that electron points. On a topological surface the spin lies in the plane of the face and at right angles to the motion. For motion along $$x$$, from one superconductor to the other, this gives $$\pm z$$ on the front and back faces and $$\pm y$$ on the top and bottom ones.

<p align='center'><a href="/assets/img/posts/am_app_note_hinge_spins.png"><img src="/assets/img/posts/am_app_note_hinge_spins.png" width="800" alt="Side note figure 1"/></a></p>

*Side note figure 1.* The spin of an electron moving along $$x$$ on each face. The front and back faces are both drawn as seen from the front. The push of the altermagnet is along $$z$$ on all of them.

With $$S_y,S_z=\pm1$$ for the spin directions, $$J$$ for the push and only the motion along $$x$$ kept,

$$\text{front:}\quad\hbar vk_xS_z-JS_z=\hbar v\left(k_x-\frac{J}{\hbar v}\right)S_z,$$

$$\text{back:}\quad-\hbar vk_xS_z-JS_z=-\hbar v\left(k_x+\frac{J}{\hbar v}\right)S_z.$$

- **Front and back.** Both terms contain the same $$S_z$$, so the numbers add, which is a shift of $$k_x$$ by $$\pm J/\hbar v=\pm\delta k_x$$. The two faces look in opposite directions, so the same motion carries opposite spins, and the shifts are opposite. $$J$$ is the same on both, because it depends on $$k_x^2-k_y^2$$. The electrons are squeezed along $$y$$ on either face, and the square does not care from which side.
- **Top and bottom.** The motion term contains $$S_y$$ and the push $$S_z$$. These cannot be combined, so $$k_x$$ does not shift. A push at right angles to the spin could open a gap instead. This does not happen here, because the electrons are spread over two orbitals on which the altermagnet acts with opposite signs.

The energy of the surface electrons forms a Dirac cone, $$E=\pm\hbar v\vert k\vert$$, and the shift moves its tip.

<p align='center'><a href="/assets/img/posts/am_app_note_hinge_cones.png"><img src="/assets/img/posts/am_app_note_hinge_cones.png" width="800" alt="Side note figure 2"/></a></p>

*Side note figure 2.* The Dirac cones on the faces, cut along $$k_x$$.

A calculation for a slab of the model in Ref. [[28]](#ref-28) agrees. The tips on the two side faces move by the same amount in opposite directions. Those on the top and bottom stay at zero, and no gap opens.

**4. A shift in momentum becomes a phase.** A wave with momentum $$k$$ gains a phase of $$k$$ times the distance. Crossing the junction of length $$L_x$$ therefore adds $$\delta\varphi=\delta k_x\,L_x$$ on the front and subtracts it on the back, as if the phase difference between the superconductors were slightly larger or smaller:

$$m_{\rm front}\propto\cos\frac{\varphi+\delta\varphi}2,\qquad m_{\rm top,\,bottom}\propto\cos\frac\varphi2,\qquad m_{\rm back}\propto\cos\frac{\varphi-\delta\varphi}2 .$$

**5. The faces now flip one after another.** For a made-up $$\delta\varphi=40^\circ$$:

<p align='center'><a href="/assets/img/posts/am_app_note_hinge_masses.png"><img src="/assets/img/posts/am_app_note_hinge_masses.png" width="800" alt="Side note figure 3"/></a></p>

*Side note figure 3.* The mass of each face against the phase difference. Green dots mark the sign changes. In the shaded ranges one side face disagrees with the other three.

| $$\varphi$$ | Front | Top, bottom | Back | Majoranas |
|---|---|---|---|---|
| Below 140° | $$+$$ | $$+$$ | $$+$$ | None |
| 140° to 180° | $$-$$ | $$+$$ | $$+$$ | Both front hinges |
| 180° to 220° | $$-$$ | $$-$$ | $$+$$ | Both back hinges |
| Above 220° | $$-$$ | $$-$$ | $$-$$ | None |

In short, the spin locking decides the *sign* of the phase shift on each face, or that there is none. The strength of the altermagnet sets $$\delta k_x$$, and the length of the junction turns it into a phase.
:::

The difference between the two devices is who does the flipping. In the corner device the altermagnet itself must beat the pairing. In the junction the phase does the flipping and the altermagnet only knocks the faces out of step, opening a window from $$180^\circ-\delta\varphi$$ to $$180^\circ+\delta\varphi$$ (except 180° itself). For materials, the authors suggest Bi₂Se₃ or Bi₂Te₃ with an added altermagnetic layer.

| Device | What changes sign | Where the Majorana sits | Main knob |
|---|---|---|---|
| Wire | The gap at one of $$k=0,\pi$$ | Two ends | $$\mu$$, wire direction |
| 2D sheet | The bulk gap | Runs along the rim | Anisotropy, pairing type |
| Corner device | The mass of two opposite edges | Corners | $$M$$ against $$\Delta_0$$, strain |
| Junction | The mass of one side face | Two hinges | Phase $$\varphi$$ |

All of these are theory proposals. None of the papers reports a measured Majorana mode.

## 5. Valley logic

In these materials the valley of an electron tells its spin, and at the edge it also tells its direction of travel. Controlling one therefore controls all three. "Which valley is the electron in?" can serve as a 0 or 1, just as ↑ or ↓ can.

**Why the spin locks to the valley.** A crystal rotation or mirror that swaps the two sublattices also swaps the two valleys, so if Y holds ↑, X must hold ↓ at the same energy [[29]](#ref-29):

$$E_\uparrow(Y)=E_\downarrow(X).$$

In MoS₂ the two valleys have equal energies because of time reversal, which turns ↑ in one valley into ↓ in the other. Making them unequal requires breaking time reversal, for example with a magnetic field. Strain does not help, since it moves both valleys together. In an altermagnet, the magnetic order has already broken time reversal, and only a *crystal* symmetry, such as a 90° rotation, keeps the valleys equal. Strain or a gate can break that symmetry. One valley then moves below the other, and because each valley holds one spin, choosing the valley also chooses the spin. No external magnetic field is needed.

**Where the "2" comes from.** Each valley acts like a small topological system with its own Chern number. The charge and the spin–valley combinations are

$$C=C_\uparrow+C_\downarrow=0,\qquad C_{sv}=C_\uparrow-C_\downarrow=2 .$$

So there is no net charge Hall effect, but there are two channels running in opposite directions. This is the composite spin–valley Chern number of Ref. [[3]](#ref-3). To turn around, an electron must flip its spin *and* jump to the other valley. Smooth disorder cannot supply such a large momentum change and nonmagnetic disorder does not flip the spin, while sharp magnetic defects could do both and remain the main danger.

<p align='center'><a href="/assets/img/posts/am_app_gate_valley_lanes.png"><img src="/assets/img/posts/am_app_gate_valley_lanes.png" width="800" alt="Figure 43"/></a></p>

*Figure 43.* The staggered potential of Section 3 seen as a valley switch. Dashed gray means that a valley has become ordinary.

**Why a lane needs an inverted valley**

The signed gaps are those of Section 3, $$m_\uparrow=4t_d-JN-U$$ at Y and $$m_\downarrow=4t_d-JN+U$$ at X. A valley keeps its lane only while its $$m$$ is positive, i.e. inverted. The plus sign is a convention; what matters is being *opposite to the vacuum outside*, which counts as normal, $$m\lt0$$. Walking out of an inverted material, $$m$$ goes from positive to negative and must pass through zero at the edge, where electrons can then live. Walking out of a normal one, it goes from negative to negative and nothing forces a state to exist.

<p align='center'><a href="/assets/img/posts/am_app_mass_domain_wall.png"><img src="/assets/img/posts/am_app_mass_domain_wall.png" width="800" alt="Figure 44"/></a></p>

*Figure 44.* An edge state appears only where the signed gap crosses zero.

The math says the same. Near an edge with the material at $$y\lt0$$ and vacuum at $$y\gt0$$, one valley is described by

$$H=\hbar v\left(k_x\tau_x-i\tau_y\partial_y\right)+m(y)\,\tau_z ,$$

and at $$k_x=0$$ the zero-energy solution is

$$\psi(y)\propto\exp\left(\frac1{\hbar v}\int_0^y m(y_1)\,dy_1\right).$$

The integral starts at the edge, $$y=0$$, and covers both sides. For a point in the vacuum it runs to the right. For a point inside the material, $$y\lt0$$, it runs to the left, which reverses its sign. With a constant mass $$m_{\rm in}$$ inside and $$m_{\rm out}$$ outside, this gives

$$\psi(y)\propto\begin{cases}e^{-m_{\rm in}\vert y\vert/\hbar v}&y\lt0\ \text{(material)}\\ e^{+m_{\rm out}\,y/\hbar v}&y\gt0\ \text{(vacuum)}\end{cases}$$

The wave fades on both sides only if $$m_{\rm in}\gt0$$ and $$m_{\rm out}\lt0$$. For a material that is not inverted, $$m_{\rm in}\lt0$$, it grows without limit into the material and is not a real state.

**A three-state element**

Checking the signs of $$m_\uparrow$$ and $$m_\downarrow$$ gives three plateaus. For $$U\lt-U_c$$ only ↑ is left, for $$\vert U\vert\lt U_c$$ both lanes run and their charge Hall signals cancel, and for $$U\gt U_c$$ only ↓ is left.

<p align='center'><a href="/assets/img/posts/am_app_hall_steps.png"><img src="/assets/img/posts/am_app_hall_steps.png" width="800" alt="Figure 45"/></a></p>

*Figure 45.* The total Chern number against the staggered potential. Which sign of $$U$$ keeps which spin depends on the convention for A and B.

"Hall conductance" here means the *charge* one, i.e. a charge current along the sample and the ordinary sideways voltage. The spin version uses the same two channels with the opposite sign:

$$\sigma_{xy}^{\rm charge}=\sigma_\uparrow+\sigma_\downarrow,\qquad\sigma_{xy}^{\rm spin}\propto\sigma_\uparrow-\sigma_\downarrow .$$

| Gate | $$\sigma_\uparrow$$ | $$\sigma_\downarrow$$ | Charge Hall (sum) | Spin Hall (difference) |
|---|---|---|---|---|
| $$U\lt-U_c$$ | $$+1$$ | $$0$$ | $$+1$$ | $$1$$ |
| $$\vert U\vert\lt U_c$$ | $$+1$$ | $$-1$$ | $$0$$ | $$2$$ |
| $$U\gt U_c$$ | $$0$$ | $$-1$$ | $$-1$$ | $$1$$ |

(Units of $$e^2/h$$; multiplying the last column by $$e/4\pi$$ instead gives spin-current units, and the middle row then becomes the quantized $$e/2\pi$$ of Section 1.) The middle state is not "off": its charge signal is zero while its spin signal is at its largest. The charge signal is the better readout, with three distinct values and only a voltmeter needed. The flat steps are the useful part, since a slightly wrong gate voltage still gives exactly the same output. Going from the left step to the right one also turns the outgoing spin from ↑ to ↓, so the same element is a spin switch. The three phases come from the simulations of Ref. [[3]](#ref-3); using them as a three-level logic element is an inference made here.

**Wires drawn by gates**

Start with two separate sheets, one with only the ↑ lane and one with only the ↓ lane. In the first the traffic runs clockwise around the rim, in the second counterclockwise. Push them together, and on the side where they touch both run down. Two meshing gears behave the same way: they turn in opposite directions, yet their teeth move together where they touch.

<p align='center'><a href="/assets/img/posts/am_app_two_sheets_wire.png"><img src="/assets/img/posts/am_app_two_sheets_wire.png" width="800" alt="Figure 46"/></a></p>

*Figure 46.* Two regions with opposite Chern numbers share a boundary with two lanes in the same direction.

In reality there is one sheet, and nothing is cut or glued. The gates above it decide which part is which, the wire appears where the two parts meet, and moving the dividing line moves the wire. The number of lanes at a boundary is the difference of the Chern numbers, $$1-(-1)=2$$. In terms of the signed gaps, $$m_\uparrow$$ and $$m_\downarrow$$ both pass through zero on the way across, and each zero gives one lane.

**A switch** is the simplest use. Opposite gates create the wire and equal gates remove it. An ordinary transistor turns a fixed channel on and off; here the gates create the channel itself. The grounded side contacts matter, because the outer edges of the sheet conduct too and would otherwise leak current around to the drain.

<p align='center'><a href="/assets/img/posts/am_app_gate_switch.png"><img src="/assets/img/posts/am_app_gate_switch.png" width="800" alt="Figure 47"/></a></p>

*Figure 47.* On: the wire connects source and drain. Off: no wire, and the current on the outer edge is caught by a grounded contact.

**A router** needs four gates in a square. One rule covers all cases: traffic keeps the ↑ region on its right-hand side and the ↓ region on its left. The upper two gates bring the current to the center and the lower two decide where it goes from there.

<p align='center'><a href="/assets/img/posts/am_app_router.png"><img src="/assets/img/posts/am_app_router.png" width="800" alt="Figure 48"/></a></p>

*Figure 48.* Three patterns of the lower gates, three exits. The outer edges are left out of the drawing.

**A splitter** is the same chip with a checkerboard pattern. All four boundaries exist at once, each lane hugs its own region, and in the ideal case the current is split in half *and* sorted by spin. Real lanes come very close at the center, so an electron can hop across. If a fraction $$T$$ does,

$$I_{\uparrow,\rm left}=(1-T)\,I_\uparrow,\qquad I_{\uparrow,\rm right}=T\,I_\uparrow ,$$

which makes it an electron version of a half-silvered mirror. Two in a row would let the paths recombine and interfere.

<p align='center'><a href="/assets/img/posts/am_app_splitter.png"><img src="/assets/img/posts/am_app_splitter.png" width="800" alt="Figure 49"/></a></p>

*Figure 49.* The checkerboard. The dotted lanes belong to the unused second input.

{::nomarkdown}{% include am_app_router.html %}{:/nomarkdown}

*Figure 50.* Interactive. The four gates as a router or a splitter, with the outer edges left out.

**Direction control** just swaps the two gates of the switch. The wire is still there but now runs from drain to source, so the current from the source leaves along the outer edges to ground:

$$G_{\rm source\to drain}=\frac{2e^2}h\ (\uparrow\vert\downarrow),\qquad G_{\rm source\to drain}=0\ (\downarrow\vert\uparrow).$$

An ordinary diode has its direction fixed when it is made. This one can be flipped by the gates.

<p align='center'><a href="/assets/img/posts/am_app_direction_control.png"><img src="/assets/img/posts/am_app_direction_control.png" width="800" alt="Figure 51"/></a></p>

*Figure 51.* Swapping the two regions reverses the one-way traffic.

These four are ideal cases worked out from the edge rule, not published altermagnet devices. Two close relatives do work. In bilayer graphene, a gate-defined four-channel device was operated as a waveguide, a valve with an on/off ratio of 8, and a tunable beam splitter in a magnetic field [[30]](#ref-30). Its channels run both ways, with the direction tied to the valley, so they are less protected than one-way lanes. In a magnetic topological insulator, domains written with a magnetic tip showed one-way conduction along their walls [[31]](#ref-31), which is the closest match, since the Chern number also jumps from $$+1$$ to $$-1$$. An altermagnet could combine the two: one-way lanes, controlled by gates alone, with almost no stray field.

**What limits them.** The two lanes still have a contact resistance of $$h/2e^2\approx12.9$$ kΩ. The gap must be well above $$k_BT$$, about 26 meV at room temperature. The gates must push $$U$$ past $$\pm U_c$$, and a larger gap protects the two-lane state but makes switching harder. An on/off ratio of 8 is far below the $$10^4$$ or so that digital logic wants. The first realistic uses are more likely in low-temperature circuits, routing signals in quantum experiments and electron interferometers.

**A strain sensor**

This one needs no edge channel at all. Without strain, crystal symmetry keeps the two valleys at the same energy and the spins balance. Stretching along one axis moves one valley down and the other up. If the material is doped, the extra electrons collect in the lower valley, which holds only one spin, and a net magnetization appears, $$M\propto n_\uparrow-n_\downarrow$$. This piezomagnetism was predicted for monolayer V₂Se₂O [[29]](#ref-29). Without doping there is nothing to shift and $$M$$ stays at about zero.

<p align='center'><a href="/assets/img/posts/am_app_strain_valleys.png"><img src="/assets/img/posts/am_app_strain_valleys.png" width="800" alt="Figure 52"/></a></p>

*Figure 52.* Strain moves the valleys apart in energy, and doping turns that into a net spin.

**Where things stand.** Valley devices exist, but not in altermagnets: a MoS₂-based transistor has generated, moved, detected and manipulated valley signals at room temperature [[32]](#ref-32). Layered altermagnets of the right family exist too. RbV₂Te₂O and KV₂Se₂O have been identified in experiments as $$d$$-wave altermagnets [[33]](#ref-33), but KV₂Se₂O is a metal [[34]](#ref-34), while the devices above need an insulating gap. The gate-switched edge is still a simulation. Quantum computing is the weakest claim in this section. Two valleys do form a natural two-level system, but a qubit also needs long-lived superpositions and controlled gates, and robust edge transport provides neither by itself.

## 6. Readout

Zero net magnetization makes the state hard to disturb and, for the same reason, hard to see. One proposal is to put the altermagnet on the surface of a topological insulator (TI) [[35]](#ref-35). The surface hosts massless Dirac electrons. The altermagnet breaks time reversal and gives them a mass $$m$$ set by its local spin polarization in momentum space at the Dirac point, and a massive Dirac cone contributes a half-quantized Hall response with the sign of the mass:

$$E=\pm\sqrt{(\hbar vk)^2+m^2},\qquad\sigma_{xy}=\frac{e^2}{2h}\,\mathrm{sgn}(m).$$

<p align='center'><a href="/assets/img/posts/am_app_ti_readout.png"><img src="/assets/img/posts/am_app_ti_readout.png" width="800" alt="Figure 53"/></a></p>

*Figure 53.* The surface electrons act as the sensor. Flipping $$\mathbf N$$ flips the mass, and with it the sign of the Hall voltage.

The Hall voltage thus translates the invisible spin pattern into something a voltmeter can see. More generally, many altermagnets show an anomalous Hall effect of their own once SOC is included, with a sign that follows $$\mathbf N$$ [[36]](#ref-36), and this is how the Mn₅Si₃ memory of Section 3 was read. It is not automatic, though. Symmetry has to allow it, and in the 2D model used here it is forbidden for $$\mathbf N\parallel z$$ [[2]](#ref-2). The TI sensor and the staggered potential are two ways around that.

**A Hall-bar memory.** Where the symmetry does allow it, the readout is simple. A small current $$I$$ runs along a cross-shaped bar, and the sideways voltage is

$$V_H=R_{xy}I,\qquad R_{xy}(-\mathbf N)=-R_{xy}(\mathbf N).$$

The sign of $$V_H$$ is the stored bit. The reading current is far too weak to turn $$\mathbf N$$, so the bit can be read many times.

<p align='center'><a href="/assets/img/posts/am_app_hall_bar.png"><img src="/assets/img/posts/am_app_hall_bar.png" width="800" alt="Figure 54"/></a></p>

*Figure 54.* A Hall-bar memory. The current is the same in both bars, and the direction of $$\mathbf N$$ decides the sign of the Hall voltage.

**Sensing a magnetic field.** The Hall voltage could also serve as a field meter. In a field $$B$$ along $$z$$ the Hall resistivity has two parts,

$$\rho_{xy}(B)=R_0B+\rho_{xy}^{A}(B).$$

The ordinary part comes from the field bending the paths of the electrons. It is proportional to $$B$$ and small in metals. The anomalous part comes from the magnetic order and can be much larger, but the field acts on it only indirectly, by turning the moments. A sensor needs a large *change* for a small change of the field, i.e. a steep slope $$d\rho_{xy}/dB$$, not just a large value.

This is where the zero net moment works against the altermagnet. A field turns a magnet through the energy $$-\mathbf M\cdot\mathbf B$$, and with $$\mathbf M\approx0$$ there is almost nothing to hold on to. The pulls on the two sublattices cancel, $$\mathbf N$$ stays in place, and the anomalous signal may be large but hardly changes. A useful sensor would need a material with a small canted moment that lets a weak field turn $$\mathbf N$$. The same insensitivity is an advantage for the memory above, since a stray field cannot easily erase the bit.

## 7. Synapses

A neural network mostly computes weighted sums, $$y=\sum_iw_ix_i$$. Ordinary chips fetch every weight from memory, which can cost far more time and energy than the arithmetic. Neuromorphic hardware avoids this in two ways.

**Crossbar: let the circuit do the sum.** Each weight is stored as a conductance $$G$$. Ohm's law multiplies, $$I=GV$$, and Kirchhoff's law adds the currents meeting on one wire. Conductance cannot be negative, so each weight uses two devices:

$$I=\sum_i\left(G_i^+-G_i^-\right)V_i .$$

In the figure the weights are $$50-10=40$$ and $$10-30=-20$$ µS, so $$I=40(0.2)-20(0.1)=6$$ µA.

**Spiking neuron: compute only when something happens.** The usual picture is a leaky bucket. Each input pulse adds water and the leak slowly drains it, with a time constant $$\tau_{\rm n}$$:

$$\tau_{\rm n}\frac{dV}{dt}=-(V-V_{\rm rest})+R\,I(t),\qquad V\ge V_{\rm th}\ \Rightarrow\ \text{spike, then reset}.$$

A lone pulse leaks away, while a quick burst reaches the threshold.

<p align='center'><a href="/assets/img/posts/am_app_crossbar_neuron.png"><img src="/assets/img/posts/am_app_crossbar_neuron.png" width="800" alt="Figure 55"/></a></p>

*Figure 55.* Top: a crossbar with signed weights. Bottom: a spiking neuron ignores a lone pulse and fires on a burst.

In practice the network is usually trained on normal processors, with noise added so that it tolerates imperfect devices. Each weight is then programmed as a conductance by pulsing, reading and correcting. Converters turn inputs into voltages and currents back into numbers, and they often use much of the energy, so the whole system gains less than the crossbar alone. Resistive-memory chips have already run real tasks this way [[37]](#ref-37).

**The altermagnet version.** Put a MnTe layer on a piezoelectric crystal. A voltage strains the piezoelectric lead magnesium niobate–lead titanate (PMN-PT), which in turn strains the MnTe [[38]](#ref-38). This moves the Néel temperature from 310 to 328 K, so near the transition the altermagnetic splitting is switched on and off and the resistance changes by up to 9.7%.

<p align='center'><a href="/assets/img/posts/am_app_mnte_synapse.png"><img src="/assets/img/posts/am_app_mnte_synapse.png" width="800" alt="Figure 56"/></a></p>

*Figure 56.* A voltage strains the MnTe layer, and several stable resistance levels can stand for synaptic weights. The levels are drawn schematically.

The measured resistance states were used as weights in a simulated Hopfield network, which recalls a stored pattern from a damaged copy, and recall was perfect with up to 40% noise. The network used measured device values, which is different from building a full MnTe crossbar. A 9.7% change is also small, so neighboring levels blur easily, and the effect is strongest near the transition, so the temperature has to be controlled. None of this is topological by itself. The connection to the rest of the post is that a topological transition would add something a gradual resistance change cannot: sharp, quantized levels such as the three plateaus of Section 5.

## 8. Reality check

Almost all of the *topological* applications above are theoretical proposals. What has been shown in experiments is the magnetic part (writing and reading $$\mathbf N$$, layered $$d$$-wave altermagnets, resistance states in MnTe) and the topological part in *other* materials (HgTe, bilayer graphene, magnetic topological insulators). The practical hurdles are easy to list. The bulk gap has to be much larger than $$k_BT$$ at the working temperature. The protecting mirror has to stay intact, and substrates and tilted moments break it. The Fermi level has to sit inside the gap; in Cr₇Se₈, recently reported as a Weyl-semimetal altermagnet, the crossings lie close to the Fermi level but not exactly at it [[39]](#ref-39). And backscattering at the edge has to be kept low. Local structure enters here as well. Spin–valley locking relies on the symmetry connecting the two sublattices, and local distortions could break it in places even when the average structure looks perfect.

| Application | What the altermagnet adds | Status |
|---|---|---|
| 1. Spin-current source | Quantized spin output at the edge, or spin sorted by direction in a metal; no net moment | Edge version: simulation, with spin–charge conversion shown in HgTe |
| 2. Topological wires | Lanes protected by $$M_z$$ and valley | Edge transport and its limits shown in HgTe |
| 3. Switches and memory | $$U$$ picks the spin; $$\mathbf N$$ stores the bit and sets protection and bulk gap | Writing $$\mathbf N$$ shown; logic with memory is a concept; CrS bilayer and topological switching are theory |
| 4. Majorana modes | Spin splitting without a stray field | Theory |
| 5. Spin–valley logic | Charge, spin and valley locked together | Simulation; relatives shown in graphene and magnetic TIs |
| 6. Readout | An unseen spin pattern becomes a Hall voltage | Anomalous Hall readout shown; TI readout is theory; field sensing is an idea |
| 7. Synapses | Several resistance levels, set by voltage | Single device shown, network simulated |

Three points are worth keeping from Section 3, since most of the devices rest on them. The same-spin crossing in the bulk makes the lanes, and the staggered potential chooses for which spin it is inverted. The ↑/↓ crossing at the physical edge decides whether two lanes can pass each other without friction, and the direction of $$\mathbf N$$ controls that through the mirror. And the same direction sets the bulk gap, without which no edge channel is worth much.

## References

<a name="ref-1"></a>[1] L. Šmejkal, J. Sinova, and T. Jungwirth, [*Beyond conventional ferromagnetism and antiferromagnetism: A phase with nonrelativistic spin and crystal rotation symmetry*](https://doi.org/10.1103/PhysRevX.12.031042), Phys. Rev. X **12**, 031042 (2022).

<a name="ref-2"></a>[2] D. S. Antonenko, R. M. Fernandes, and J. W. F. Venderbos, [*Mirror Chern bands and Weyl nodal loops in altermagnets*](https://arxiv.org/abs/2402.10201), Phys. Rev. Lett. **134**, 096703 (2025).

<a name="ref-3"></a>[3] X. Chen *et al.*, [*Altermagnets enable gate-switchable helical and chiral topological transport with spin-valley-momentum-locked dual protection*](https://arxiv.org/abs/2603.06487), arXiv:2603.06487 (2026).

<a name="ref-4"></a>[4] C. Brüne *et al.*, [*Spin polarization of the quantum spin Hall edge states*](https://arxiv.org/abs/1107.0585), Nat. Phys. **8**, 485 (2012).

<a name="ref-5"></a>[5] R. González-Hernández *et al.*, [*Efficient electrical spin splitter based on nonrelativistic collinear antiferromagnetism*](https://doi.org/10.1103/PhysRevLett.126.127701), Phys. Rev. Lett. **126**, 127701 (2021).

<a name="ref-6"></a>[6] [*Layer-spintronics makes its debut*](https://physicsworld.com/a/layer-spintronics-makes-its-debut/), Physics World.

<a name="ref-7"></a>[7] J. Sinova, S. O. Valenzuela, J. Wunderlich, C. H. Back, and T. Jungwirth, [*Spin Hall effects*](https://doi.org/10.1103/RevModPhys.87.1213), Rev. Mod. Phys. **87**, 1213 (2015).

<a name="ref-8"></a>[8] Y. Xu *et al.*, [*Large-gap quantum spin Hall insulators in tin films*](https://arxiv.org/abs/1306.3008), Phys. Rev. Lett. **111**, 136804 (2013).

<a name="ref-9"></a>[9] M. König *et al.*, [*Spatially resolved study of backscattering in the quantum spin Hall state*](https://doi.org/10.1103/PhysRevX.3.021003), Phys. Rev. X **3**, 021003 (2013).

<a name="ref-10"></a>[10] Z. Fu, M. Hu, A. Li, H. Duan, J. Liu, and F. Ouyang, [*Multiple topological phases controlled via strain in two-dimensional altermagnets*](https://arxiv.org/abs/2507.22474), arXiv:2507.22474 (2025).

<a name="ref-11"></a>[11] Y. Zhang *et al.*, [*Electrical manipulation of spin splitting torque in altermagnetic RuO₂*](https://arxiv.org/abs/2412.17013), Nat. Commun. **16**, 5646 (2025).

<a name="ref-12"></a>[12] P. Keßler *et al.*, [*Absence of magnetic order in RuO₂: insights from μSR spectroscopy and neutron diffraction*](https://arxiv.org/abs/2405.10820), npj Spintronics **2**, 50 (2024).

<a name="ref-13"></a>[13] L. Han *et al.*, [*Electrical 180° switching of Néel vector in spin-splitting antiferromagnet*](https://doi.org/10.1126/sciadv.adn0479), Sci. Adv. **10**, eadn0479 (2024).

<a name="ref-14"></a>[14] Z. Zhou *et al.*, [*Manipulation of the altermagnetic order in CrSb via crystal symmetry*](https://doi.org/10.1038/s41586-024-08436-3), Nature **638**, 645 (2025).

<a name="ref-15"></a>[15] R. Islam, S. Ahmad, and F. Xue, [*Spin-orbit torque switching of Néel order in band-inverted antiferromagnetic bilayer MnBi₂Te₄*](https://arxiv.org/abs/2509.01810), arXiv:2509.01810 (2025).

<a name="ref-16"></a>[16] L. Šmejkal, J. Železný, J. Sinova, and T. Jungwirth, [*Electric control of Dirac quasiparticles by spin-orbit torque in an antiferromagnet*](https://doi.org/10.1103/PhysRevLett.118.106402), Phys. Rev. Lett. **118**, 106402 (2017).

<a name="ref-17"></a>[17] [*Cross-layer anomalous Hall transport driven by Néel-vector rotating in the altermagnet candidate V₂Te₂O*](https://arxiv.org/abs/2609.05085), arXiv:2609.05085 (2026).

<a name="ref-18"></a>[18] M. Ezawa, [*Detecting the Néel vector of altermagnets in heterostructures with a topological insulator and a crystalline valley-edge insulator*](https://doi.org/10.1103/PhysRevB.109.245306), Phys. Rev. B **109**, 245306 (2024).

<a name="ref-19"></a>[19] [*Néel-vector-controlled edge-channel switching in altermagnet–topological insulator heterostructures*](https://doi.org/10.1103/bjdf-rtk2), Phys. Rev. B (2026).

<a name="ref-20"></a>[20] C.-C. Wei, E. Lawrence, A. Tran, and H. Ji, [*Crystal chemistry and design principles of altermagnets*](https://doi.org/10.1021/acsorginorgau.4c00064), ACS Org. Inorg. Au **4**, 604 (2024).

<a name="ref-21"></a>[21] A. Mahmood *et al.*, [*Voltage controlled Néel vector rotation in zero magnetic field*](https://doi.org/10.1038/s41467-021-21872-3), Nat. Commun. **12**, 1674 (2021).

<a name="ref-22"></a>[22] [*Two-dimensional ferroelectric altermagnets: From model to material realization*](https://arxiv.org/abs/2504.06258), arXiv:2504.06258 (2025).

<a name="ref-23"></a>[23] R. Peng *et al.*, [*All-electrical layer-spintronics in altermagnetic bilayers*](https://doi.org/10.1039/d4mh01509f), Mater. Horiz. **12**, 2197 (2025).

<a name="ref-24"></a>[24] S. A. A. Ghorashi, T. L. Hughes, and J. Cano, [*Altermagnetic routes to Majorana modes in zero net magnetization*](https://arxiv.org/abs/2306.09413), Phys. Rev. Lett. **133**, 106601 (2024).

<a name="ref-25"></a>[25] A. M. Clogston, [*Upper limit for the critical field in hard superconductors*](https://doi.org/10.1103/PhysRevLett.9.266), Phys. Rev. Lett. **9**, 266 (1962).

<a name="ref-26"></a>[26] B. Fu, C.-A. Li, and B. Trauzettel, [*Altermagnetism induced Bogoliubov Fermi surfaces form topological superconductivity*](https://arxiv.org/abs/2512.20049), arXiv:2512.20049 (2025).

<a name="ref-27"></a>[27] Y.-X. Li and C.-C. Liu, [*Majorana corner modes and tunable patterns in an altermagnet heterostructure*](https://doi.org/10.1103/PhysRevB.108.205410), Phys. Rev. B **108**, 205410 (2023).

<a name="ref-28"></a>[28] H. Dong, X.-J. Luo, X.-H. Pan, and X. Liu, [*Phase-controlled Majorana zero modes in altermagnetic topological-insulator Josephson junctions*](https://arxiv.org/abs/2609.11633), arXiv:2609.11633 (2026).

<a name="ref-29"></a>[29] H.-Y. Ma *et al.*, [*Multifunctional antiferromagnetic materials with giant piezomagnetism and noncollinear spin current*](https://doi.org/10.1038/s41467-021-23127-7), Nat. Commun. **12**, 2846 (2021).

<a name="ref-30"></a>[30] J. Li *et al.*, [*A valley valve and electron beam splitter*](https://arxiv.org/abs/1708.02311), Science **362**, 1149 (2018).

<a name="ref-31"></a>[31] K. Yasuda *et al.*, [*Quantized chiral edge conduction on domain walls of a magnetic topological insulator*](https://doi.org/10.1126/science.aan5991), Science **358**, 1311 (2017).

<a name="ref-32"></a>[32] L. Li *et al.*, [*Room-temperature valleytronic transistor*](https://doi.org/10.1038/s41565-020-0727-0), Nat. Nanotechnol. **15**, 743 (2020).

<a name="ref-33"></a>[33] [*Realistic tight-binding model for V₂Se₂O-family altermagnets*](https://arxiv.org/abs/2602.09465), arXiv:2602.09465 (2026).

<a name="ref-34"></a>[34] B. Jiang *et al.*, [*A metallic room-temperature d-wave altermagnet*](https://doi.org/10.1038/s41567-025-02822-y), Nat. Phys. **21**, 754 (2025).

<a name="ref-35"></a>[35] R. Chen, Z.-M. Wang, H.-P. Sun, B. Zhou, and D.-H. Xu, [*Probing k-space alternating spin polarization via the anomalous Hall effect*](https://arxiv.org/abs/2501.14217), arXiv:2501.14217 (2025).

<a name="ref-36"></a>[36] L. Šmejkal, R. González-Hernández, T. Jungwirth, and J. Sinova, [*Crystal time-reversal symmetry breaking and spontaneous Hall effect in collinear antiferromagnets*](https://doi.org/10.1126/sciadv.aaz8809), Sci. Adv. **6**, eaaz8809 (2020).

<a name="ref-37"></a>[37] W. Wan *et al.*, [*A compute-in-memory chip based on resistive random-access memory*](https://doi.org/10.1038/s41586-022-04992-8), Nature **608**, 504 (2022).

<a name="ref-38"></a>[38] Z. Duan *et al.*, [*Electric-field-controlled altermagnetic transition for neuromorphic computing*](https://arxiv.org/abs/2512.10405), arXiv:2512.10405 (2025).

<a name="ref-39"></a>[39] [*Symmetry-protected Weyl band crossings in a triangular altermagnet*](https://arxiv.org/abs/2606.02527), arXiv:2606.02527 (2026).
