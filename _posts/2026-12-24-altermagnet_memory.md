---
layout: post
title: Reading a bit from an altermagnet
subtitle: Bulk and surface Hall readout, other spintronic responses, and why domain walls matter
tags: [physics]
author: Yuanpeng Zhang
comments: true
use_math: true
---

An altermagnet has two sets of magnetic atoms with opposite moments, so its net magnetization is (nearly) zero, just like a conventional antiferromagnet (AFM). The difference is in how the two sets are connected. In a conventional AFM, a translation or an inversion takes one sublattice to the other. In an altermagnet, only a rotation (proper or improper) does the job [1]. This small change in symmetry has a big practical consequence: the magnetic state can be read electrically through the Hall effect, which makes altermagnets attractive for magnetic memory [2]. This post follows that idea, from what is being read, to which Hall response does the reading, and finally to what happens when the sample is not one perfect uniform domain.

## The bit and how to read it

The order of a two-sublattice magnet is described by the Néel vector, $$\mathbf{L} = \mathbf{M}_A - \mathbf{M}_B$$, where $$\mathbf{M}_A$$ and $$\mathbf{M}_B$$ are the magnetizations of the two sublattices. Flipping every moment takes $$\mathbf{L}$$ to $$-\mathbf{L}$$. The two states have the same energy, so they can serve as the `0` and `1` of a bit.

To tell them apart, a signal that changes sign with $$\mathbf{L}$$ is needed. Since time reversal $$\mathcal{T}$$ flips all the moments, any quantity that is odd under $$\mathcal{T}$$ will do, and the anomalous Hall effect (AHE) is one of them. The AHE is a transverse voltage that appears without the need for an external magnetic field. In a conventional AFM, the $$-\mathbf{L}$$ state is nothing but the $$+\mathbf{L}$$ state shifted or inverted. Neither operation changes the Hall conductivity, so the two states must give the same Hall signal. But time reversal says the two signals must be opposite. The only number equal to its own negative is zero, so there is nothing to read. In an altermagnet this argument no longer applies, and the Hall signal is allowed to survive.

Here comes a common confusion. The phrase "topological readout" is often used for this type of memory, and it can point to two different mechanisms: one from the bulk and one from the surface. The table below puts them side by side.

| | Bulk anomalous Hall readout | Topological surface Hall readout |
|---|---|---|
| Physical origin | Berry curvature of the occupied bulk bands | Bulk–boundary response of a three-dimensional (3D) magnetic topological insulator |
| Needs a 3D topological insulator? | No | Yes, or a suitable 3D axion-insulating phase |
| Needs a bulk gap? | No | Generally yes, for a protected half-quantized value |
| Quantized? | Typically not, in a metallic altermagnet | Can be half-quantized for each insulating surface |
| What $$\mathbf{L}$$ changes | The bulk Berry curvature, and so the AHE | The magnetic mass of the surface state, and so its Hall response |
| What is measured | The transverse Hall voltage | A surface-sensitive Hall response or a related device signal |

<p align='center'><a href="/assets/img/posts/am_bulk_vs_surface_hall.png"><img src="/assets/img/posts/am_bulk_vs_surface_hall.png" width="800"/></a></p>

## The bulk route

For most metallic altermagnets, the bulk AHE is the more straightforward choice. The Hall conductivity is a sum of the Berry curvature over all the occupied states,

$$
\sigma_{xy}(\mathbf{L}) = -\frac{e^2}{\hbar} \sum_{n} \int_{\rm BZ} \frac{d^3 k}{(2\pi)^3}\, f_{n\mathbf{k}}\, \Omega_{n,z}(\mathbf{k}; \mathbf{L})
$$

where $$n$$ labels the bands, $$f_{n\mathbf{k}}$$ is the occupation, and the integral runs over the Brillouin zone (BZ).

:::info
**Berry curvature in one line.** The Berry curvature $$\Omega_{n,z}$$ acts like a magnetic field living in momentum space. It pushes a moving electron sideways, even when there is no real magnetic field around. Adding up this sideways push over all the occupied electrons gives the intrinsic AHE.
:::

Now flip the Néel vector. The $$-\mathbf{L}$$ state is the time-reversed copy of the $$+\mathbf{L}$$ state. Time reversal sends $$\mathbf{k}$$ to $$-\mathbf{k}$$, takes band $$n$$ to its time-reversed partner $$\bar{n}$$ at the same energy, and flips the sign of the Berry curvature,

$$
\Omega_{n,z}(\mathbf{k}; -\mathbf{L}) = -\Omega_{\bar{n},z}(-\mathbf{k}; \mathbf{L})
$$

The energies match, so the occupations match as well. The sum covers all bands and all momenta, so relabeling $$\bar{n}$$ as $$n$$ and $$-\mathbf{k}$$ as $$\mathbf{k}$$ changes nothing, and only the minus sign is left,

$$
\sigma_{xy}^{\rm bulk}(-\mathbf{L}) = -\sigma_{xy}^{\rm bulk}(\mathbf{L})
$$

Say, the $$+\mathbf{L}_0$$ state gives a positive Hall voltage. Then with the same current through the same device, the $$-\mathbf{L}_0$$ state gives a negative one, as shown below. Reading the bit is just reading the sign.

<p align='center'><a href="/assets/img/posts/am_memory_states.png"><img src="/assets/img/posts/am_memory_states.png" width="800"/></a></p>

Two conditions need to be met. First, the magnetic symmetry has to allow a nonzero Hall conductivity for the chosen direction of $$\mathbf{L}$$. Being an altermagnet is not enough, since the same crystal can have the AHE allowed for one direction of $$\mathbf{L}$$ and forbidden for another. Second, the two states have to be stable and switchable. Nothing else is on the list. In particular, a simple two-state device needs neither a nontrivial bulk topological invariant nor a half-quantized Hall response.

## The surface route

If the bulk route is that simple, why is the surface readout still emphasized? Because there the size of the response is constrained by the topology of the 3D bulk. For an axion insulator, an insulating surface can have

$$
\sigma_{xy}^{\rm surface} = \left(n + \frac{1}{2}\right) \frac{e^2}{h}
$$

with $$n$$ being an integer. The sign is set by the magnetic configuration at the surface.

:::info
**Axion insulator.** The axion angle $$\theta$$ describes how the electric and magnetic responses of a 3D insulator are tied together. Certain symmetries, such as inversion, only allow $$\theta = 0$$ or $$\theta = \pi$$. An insulator with $$\theta = \pi$$ but without the usual time-reversal symmetry is called an axion insulator, and the "1/2" above is the fingerprint of $$\theta = \pi$$ on its surface. Flipping $$\mathbf{L}$$ leaves the bulk value unchanged, since $$-\pi$$ and $$\pi$$ are the same angle, but it flips the surface magnetization and with it the sign of the surface Hall response.
:::

:::info
**Axion insulator.** An axion insulator is a magnetic insulator with $$\theta = \pi$$, where time-reversal symmetry $$T$$ is broken but another symmetry, such as inversion, still pins $$\theta$$. The pinning comes from the magnetoelectric term,

$$
\mathcal{L}_\theta = \frac{\theta}{2\pi}\frac{e^2}{h}\,\mathbf{E}\cdot\mathbf{B}
$$

Any symmetry that flips the sign of $$\mathbf{E}\cdot\mathbf{B}$$ forces $$\theta \to -\theta$$. Since $$\theta$$ is only defined modulo $$2\pi$$, only $$0$$ and $$\pi$$ are allowed. Without such a symmetry, $$\theta$$ can take any value.

The difference from an ordinary topological insulator shows up at the surface. There, $$T$$ keeps the surface metallic. In an axion insulator, magnetism can gap the surfaces, leaving half-quantized Hall responses of $$+e^2/2h$$ and $$-e^2/2h$$ on the top and bottom, which cancel in total.

<p align='center'><a href="/assets/img/posts/axion_insulator_surface.png"><img src="/assets/img/posts/axion_insulator_surface.png" width="800"/></a></p>

Usage varies in the literature: some authors call any $$\theta = \pi$$ insulator an axion insulator, while others reserve the name for the state with all surfaces gapped and zero total Hall conductance.
:::

This differs from the bulk AHE in two ways. The half-integer part is fixed by topology, whereas the Berry curvature integral of a metal can take any value. Also, the signal can be tied to the surface even when the bulk does not conduct at all.

The price is a longer list of requirements: suitable bulk topology, insulating surfaces, control of the Fermi level, and a way to separate the surface transport from competing channels. The last one is easy to underestimate. A transport measurement on a film adds up the top surface, the bottom surface and everything in between. With both surfaces gapped, the two halves either add to $$e^2/h$$ or cancel to zero, depending on whether the top and bottom magnetizations are parallel or antiparallel, so the bare half does not simply show up in the measured Hall conductance of the whole film.

So for a memory, half-quantization is not inherently necessary, nor is it automatically better. A strong, reproducible and switchable bulk Hall voltage may well be easier to use.

## What experiments show

Several experiments cover different pieces of the puzzle: getting a Hall signal at all, controlling its sign, writing the bit, and controlling the domains.

**Hall signal without net magnetization.** Epitaxial thin films of Mn$$_5$$Si$$_3$$, a $$d$$-wave altermagnet candidate, show a spontaneous AHE at zero field while the net moment is vanishingly small [3]. This is the detection part of the story, not yet a full device.

**Direction and sign.** In hematite ($$\alpha$$-Fe$$_2$$O$$_3$$, lightly doped with Ti so that it conducts), the AHE depends strongly on the crystal orientation and changes sign for specific alignments of the Néel vector. X-ray magnetic circular dichroism (XMCD) imaging in the same study shows neighboring domains with opposite $$\mathbf{L}$$ [4].

**Write and read together.** The closest to a working altermagnetic memory is probably the PtTe$$_2$$/CrSb bilayer [5]. In bulk CrSb with $$\mathbf{L}$$ perpendicular to the film, symmetry cancels the Hall response. Placing the Dirac semimetal PtTe$$_2$$ on top lowers the symmetry at the interface, so the cancellation is removed and an AHE appears through the proximity effect. The same PtTe$$_2$$ layer also does the writing: a current through it generates a spin–orbit torque that switches the Néel vector in CrSb.

**Domain control.** In MnTe, imaging with polarized X-rays resolved vortices and domain walls at the 100 nm scale as well as single-domain states of about 10 μm, and these configurations could be set by patterning the film or by thermal cycling in a magnetic field [6]. For a memory this matters, since a bit is only reliable when its domain state is under control.

**The topological version.** Even-layered MnBi$$_2$$Te$$_4$$ shows the layer Hall effect [7]. Electrons in the top and bottom layers deflect in opposite directions, so the total AHE is zero without an electric field. Applying an electric field singles out one layer and a large AHE appears. This is a topological and layer-selective way of reading a compensated magnet. It should be noted that MnBi$$_2$$Te$$_4$$ here is a conventional AFM in the symmetry sense, not an altermagnet. The two layers are related by inversion combined with time reversal, and that is exactly why the electric field is needed to bring out the signal.

## Beyond the Hall voltage

The Hall voltage is not the only useful response. The spin splitting in altermagnets does not come from relativistic effects, so heavy elements are not required and it can be large in compounds made of lighter and earth-abundant elements such as Fe and Mn [1]. A large spin splitting brings a family of spin-dependent responses, including spin-polarized conductivity, spin-transfer torque, and giant and tunneling magnetoresistance [1, 2].

**Spin-splitter torque.** Take a $$d$$-wave altermagnet with two elliptical Fermi surfaces, one for each spin, rotated by 90° from each other. Electrons move faster across the short side of the ellipse, so spin-up electrons conduct better along $$x$$ and spin-down electrons conduct better along $$y$$,

$$
\sigma_{\uparrow} = \begin{pmatrix} \sigma_0 + \delta & 0 \\ 0 & \sigma_0 - \delta \end{pmatrix}, \qquad
\sigma_{\downarrow} = \begin{pmatrix} \sigma_0 - \delta & 0 \\ 0 & \sigma_0 + \delta \end{pmatrix}
$$

For an electric field $$E$$ at an angle $$\varphi$$ from the $$x$$ axis, the spin current $$\mathbf{J}_{\uparrow} - \mathbf{J}_{\downarrow}$$ has one part along the field and one part transverse to it,

$$
J_{\parallel}^{s} = 2\delta E \cos 2\varphi, \qquad J_{\perp}^{s} = -2\delta E \sin 2\varphi
$$

With the field along a node, i.e., $$\varphi = 45^{\circ}$$, the two spins contribute equally along the field, so the charge current is not spin polarized. Sideways, the two spins move in opposite directions. The charge cancels and the spin adds up, giving a pure spin current transverse to the bias. When this spin current flows into a neighboring magnetic layer, it exerts a torque on the magnetic order there, which is the spin-splitter torque (SST).

<p align='center'><a href="/assets/img/posts/am_spin_splitter.png"><img src="/assets/img/posts/am_spin_splitter.png" width="800"/></a></p>

:::info
**Why only $$d$$-wave?** Altermagnets are classified by how the spin splitting changes sign around a circle in momentum space: $$d$$-, $$g$$- and $$i$$-wave, each in a planar and a bulk version, giving six types in total. Only the two $$d$$-wave types give a spin-polarized conductivity, and the reason is in the symmetry of each spin on its own.

**Conductivity along a direction.** Say, an electric field $$E$$ is applied at an angle $$\varphi$$ from the $$x$$ axis, and the current is measured along the same direction. The angle enters twice: once when the field is split into $$E_x = E\cos\varphi$$ and $$E_y = E\sin\varphi$$, and once when the current is projected back onto the field direction. With $$x$$ and $$y$$ being the symmetry axes of the crystal, each spin has

$$
\sigma(\varphi) = \sigma_{xx}\cos^2\varphi + \sigma_{yy}\sin^2\varphi = \frac{\sigma_{xx}+\sigma_{yy}}{2} + \frac{\sigma_{xx}-\sigma_{yy}}{2}\cos 2\varphi
$$

The first term is the average over all directions. The second one describes how the conductivity varies around it, since $$\cos 2\varphi$$ is $$+1$$ along $$x$$, $$0$$ on the diagonal and $$-1$$ along $$y$$. The factor of 2 is there because $$+x$$ and $$-x$$ conduct equally well, so the pattern repeats every 180°. Anything finer, such as $$\cos 4\varphi$$, would need the angle to enter four times, which the ordinary (linear) conductivity does not offer.

**The $$d$$-wave case.** The Fermi surface of each spin is an ellipse. The velocity of an electron is the slope of the energy in momentum space, $$\mathbf{v} = \nabla_{\mathbf{k}}E/\hbar$$. Along the short axis of the ellipse, the energy climbs to the Fermi energy $$E_F$$ over a shorter distance, so the slope is steeper and the electrons move faster.

<p align='center'><a href="/assets/img/posts/am_ellipse_velocity.png"><img src="/assets/img/posts/am_ellipse_velocity.png" width="800"/></a></p>

The spin-up ellipse is short along $$k_x$$, so spin-up electrons conduct better along $$x$$, i.e., $$\sigma_{xx} > \sigma_{yy}$$. For spin-down it is the other way around. Taking $$\sigma_{xx} = 3$$ and $$\sigma_{yy} = 1$$ for spin-up as an example (in arbitrary units),

$$
\sigma_{\uparrow}(\varphi) = 2 + \cos 2\varphi, \qquad \sigma_{\downarrow}(\varphi) = 2 - \cos 2\varphi
$$

<p align='center'><a href="/assets/img/posts/am_cos2phi.png"><img src="/assets/img/posts/am_cos2phi.png" width="800"/></a></p>

The sum of the two is 4 in every direction, so the charge conductivity shows nothing special. The difference, $$2\cos 2\varphi$$, is the spin-polarized part.

**The $$g$$-wave case.** The Fermi surface of each spin now has four equal petals, and the two spins are related by a 45° rotation. The spins are still clearly split, but the conductivity of each one is a plain circle, as compared below. In the lower panels, the distance from the center is the conductivity in that direction.

<p align='center'><a href="/assets/img/posts/am_d_vs_g_wave.png"><img src="/assets/img/posts/am_d_vs_g_wave.png" width="800"/></a></p>

**What a 90° rotation does to one spin.** This is where the two cases part ways. In the $$d$$-wave case, the rotation turns spin-up into spin-down,

$$
\sigma_{\uparrow}(\varphi + 90^{\circ}) = 2 + \cos(2\varphi + 180^{\circ}) = 2 - \cos 2\varphi = \sigma_{\downarrow}(\varphi)
$$

The picture with both spins looks the same after the rotation, but each spin on its own does not, so $$\sigma_{xx}$$ and $$\sigma_{yy}$$ of one spin are free to differ. In the $$g$$-wave case, the rotation brings spin-up back to spin-up itself. Conducting along $$x$$ then has to be exactly as easy as along $$y$$ for that spin, which means $$\sigma_{xx} = \sigma_{yy}$$ and the $$\cos 2\varphi$$ term is gone. The same holds for spin-down, with a circle of the same size, and therefore

$$
\sigma_{\uparrow}(\varphi) - \sigma_{\downarrow}(\varphi) = 0
$$

<p align='center'><a href="/assets/img/posts/am_rotate_90.png"><img src="/assets/img/posts/am_rotate_90.png" width="800"/></a></p>

The $$i$$-wave case works in the same way, with six petals and a 60° rotation. Therefore, only the two $$d$$-wave types give the spin-polarized conductivity and the giant magnetoresistance that relies on it. The AHE and the tunneling magnetoresistance are not limited in this way and can in principle arise in all six types [1], with the AHE still subject to the direction of $$\mathbf{L}$$.
:::

**Giant and tunneling magnetoresistance (GMR and TMR).** Stack two altermagnetic layers with a spacer in between. When the two Néel vectors are parallel, the spin-resolved Fermi surfaces on the two sides match and the resistance is low. When they are antiparallel, the Fermi surfaces are mismatched and the resistance is high. With a metallic spacer this is GMR. With an insulating barrier the stack becomes a magnetic tunnel junction, where the change of resistance ranges from a few to several hundred percent [1].

This is an advantage over conventional AFM memories, which mostly rely on the anisotropic magnetoresistance (AMR). There, electrical writing and reading require the AMR tensor to respond to an electrical current [1]. Moreover, the AMR is even in $$\mathbf{L}$$. It can tell $$\mathbf{L}$$ from a 90°-rotated $$\mathbf{L}$$, but not from $$-\mathbf{L}$$.

**Spin-polarized surface states.** Topology can come in here as well. CrSb hosts Weyl points formed by bands of the same spin. The surface states that connect them, called Fermi arcs, are therefore both chiral and spin polarized [8], which provides another possible channel for spin transport.

## Symmetry is the critical ingredient

Looking back, one condition keeps showing up. To control the AHE, it must first be allowed by symmetry, either in the bulk or at the surface. Both are fine for applications, and the surface case is of special interest because its quantization is protected by the bulk topology. The PtTe$$_2$$/CrSb example already shows that "allowed" does not have to be a statement about the perfect bulk crystal. A local change of symmetry, there at an interface, can switch on a response that the bulk forbids. The same thing can happen inside the material.

**Local symmetry.** The symmetry obtained from Bragg diffraction is that of the average structure. The local environment can be lower in symmetry, and electrons respond to it. Nearly stoichiometric Mn$$_3$$Sn, a noncollinear antiferromagnet rather than an altermagnet, is a good example [9]. Its average crystal and magnetic structures forbid the $$\sigma_{yx}$$ component, and yet a finite one with a large hysteresis is measured. Total scattering together with magnetic pair distribution function analysis finds correlated orthorhombic distortions and noncoplanar Mn moments, and first-principles calculations show that this coupled lattice–spin distortion turns on the forbidden component. The word "correlated" is important. Distortions pointing in random directions would tend to average out, whereas distortions that stay aligned over a certain correlation length can leave a net effect on the electrons.

**Domains.** On a larger scale, a real sample splits into regions of $$+\mathbf{L}$$ and $$-\mathbf{L}$$, with volume fractions $$f_{+}$$ and $$f_{-}$$. If each domain has an allowed Hall conductivity of $$\pm\sigma_0$$, the simple average is

$$
\bar{\sigma}_{H} \approx \left(f_{+} - f_{-}\right) \sigma_0
$$

An equal mixture gives no signal, even though every single domain has a finite one. This is why the domain control in MnTe [6] and the domain imaging in hematite [4] are more than nice pictures.

**Domain walls.** The average above ignores the boundaries between the domains, and these can have a Hall response of their own. A theoretical study by Sorn and Mokrousov makes this point with a minimal model on the rutile lattice [10]. They start with a "pure" altermagnet, in which $$\mathbf{L}$$ points along the high-symmetry $$z$$ axis and the AHE is forbidden inside every domain. Two mirror-type symmetries are responsible: one only allows a Hall vector along $$x$$, the other only allows it along $$z$$, and nothing but zero can satisfy both.

:::info
**Hall vector.** The three independent antisymmetric components of the Hall conductivity can be collected into one vector, $$\boldsymbol{\sigma}_{H} = (\sigma_{yz}, \sigma_{zx}, \sigma_{xy})$$. It behaves like a magnetization under symmetry operations, which makes it easy to check what is allowed.
:::

---

Here below is shown the rutile structure and the comparison with another structure of TiO$$_2$$.
{::nomarkdown}{% include rutile_anatase_octahedra.html %}{:/nomarkdown}

---

Going from a $$+z$$ domain to a $$-z$$ domain along $$x$$, $$\mathbf{L}$$ has to turn around. In a Bloch-type wall it rotates within the $$yz$$ plane, so right in the middle it points along $$y$$. This $$L_y$$ component exists only inside the wall. It breaks the mirror that insisted on the $$z$$ direction, and only the other constraint is left. A Hall vector along $$x$$, i.e., $$\sigma_{yz}$$, is now allowed. The wall conducts sideways while the domains on both sides do not.

<p align='center'><a href="/assets/img/posts/am_domain_wall_hall.png"><img src="/assets/img/posts/am_domain_wall_hall.png" width="800"/></a></p>

There is a catch. $$\mathbf{L}$$ can turn through $$+y$$ or through $$-y$$ at the same energy cost, and the two choices give opposite signs of $$\sigma_{yz}$$. With $$\rho_{+}$$ and $$\rho_{-}$$ being the number of walls of each kind per unit length, and $$s_w$$ the contribution of a single wall, the total goes like

$$
\bar{\sigma}_{yz} \approx \left(\rho_{+} - \rho_{-}\right) s_w
$$

For a random arrangement the walls cancel one another. A magnetic field along $$x$$ favors one sign of $$L_y$$ and can bring the signal back. This is the domain story once again, only now it is the walls that need to be aligned.

A practical message follows. Seeing an AHE in an altermagnet does not by itself tell where it comes from. It could be the domains, the domain walls, or a local distortion that the average structure does not show. Transport data are best read together with imaging [10], and with a probe of the local structure when correlated distortions are suspected.

So the complete answer to "is the AHE allowed?" involves several length scales: the average symmetry of the crystal, the local symmetry and how far it stays correlated, the size and population of the domains, and the density and the turning sense of the walls between them. The first is well understood by now. How the others work together to give the macroscopic Hall signal is still far from a complete picture.

## References

[1] C.-C. Wei, E. Lawrence, A. Tran, H. Ji, "Crystal Chemistry and Design Principles of Altermagnets," *ACS Organic & Inorganic Au* **4**, 604–619 (2024). [https://doi.org/10.1021/acsorginorgau.4c00064](https://doi.org/10.1021/acsorginorgau.4c00064)

[2] T. Jungwirth, J. Sinova, P. Wadley, D. Kriegner, H. Reichlova, F. Krizek, H. Ohno, L. Šmejkal, "Altermagnetic spintronics," *Nature Physics* **22**, 1012–1021 (2026). [https://doi.org/10.1038/s41567-026-03337-w](https://doi.org/10.1038/s41567-026-03337-w)

[3] H. Reichlova, R. Lopes Seeger, R. González-Hernández, et al., "Observation of a spontaneous anomalous Hall response in the Mn$$_5$$Si$$_3$$ d-wave altermagnet candidate," *Nature Communications* **15**, 4961 (2024). [https://doi.org/10.1038/s41467-024-48493-w](https://doi.org/10.1038/s41467-024-48493-w)

[4] E. Galindez-Ruales, R. Gonzalez-Hernandez, C. Schmitt, et al., "Revealing the Altermagnetism in Hematite via XMCD Imaging and Anomalous Hall Electrical Transport," *Advanced Materials* **37** (41) (2025). [https://doi.org/10.1002/adma.202505019](https://doi.org/10.1002/adma.202505019)

[5] Z. Li, W. He, H. Bai, et al., "Electrical manipulation and detection of perpendicular altermagnetic order via a proximitized Dirac semimetal," *Nature Materials* (2026). [https://doi.org/10.1038/s41563-026-02721-4](https://doi.org/10.1038/s41563-026-02721-4)

[6] O. J. Amin, A. Dal Din, E. Golias, et al., "Nanoscale imaging and control of altermagnetism in MnTe," *Nature* **636**, 348–353 (2024). [https://doi.org/10.1038/s41586-024-08234-x](https://doi.org/10.1038/s41586-024-08234-x)

[7] A. Gao, Y.-F. Liu, C. Hu, et al., "Layer Hall effect in a 2D topological axion antiferromagnet," *Nature* **595**, 521–525 (2021). [https://doi.org/10.1038/s41586-021-03679-w](https://doi.org/10.1038/s41586-021-03679-w)

[8] C. Li, M. Hu, Z. Li, et al., "Topological Weyl altermagnetism in CrSb," *Communications Physics* **8**, 311 (2025). [https://doi.org/10.1038/s42005-025-02232-9](https://doi.org/10.1038/s42005-025-02232-9)

[9] T.-H. Yang, S. H. Lee, H. Tan, Y. Zhang, et al., "Anomalous Hall Response Induced by Correlated Disorder in the Breathing Kagome Lattice Mn$$_3$$Sn," arXiv:2609.09699 (2026). [https://arxiv.org/abs/2609.09699](https://arxiv.org/abs/2609.09699)

[10] S. Sorn, Y. Mokrousov, "Activation of anomalous Hall effect and orbital magnetization by domain walls in altermagnets," *Physical Review B* **112**, 245115 (2025). [https://doi.org/10.1103/vzmh-mxlz](https://doi.org/10.1103/vzmh-mxlz)
