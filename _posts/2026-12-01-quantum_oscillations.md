---
layout: post
title: Landau Tubes and Quantum Oscillations
subtitle:
tags: [physics]
author: Yuanpeng Zhang
comments: true
use_math: true
---

In this post, I am going to put down my notes on how a magnetic field reorganizes the electronic states of a metal into Landau tubes, and why this makes quantities such as the resistivity, the magnetization and the magnetic torque oscillate periodically in $1/B$. The notes started from reading about the Onsager relation in the PhD thesis of Toni Helm [1], where quantum oscillations are used to map out the Fermi surface of the electron-doped cuprate Nd$\_{2-x}$Ce$\_x$CuO$\_4$ (NCCO). The story is built step by step, starting from free electrons without a field, then switching on the field, then working out the density of states, the grand potential and the magnetization, before closing with two applications: the magnetic torque and the two oscillation frequencies expected from the spin-split bands of an altermagnet.

## Free electrons without a field

We start from free electrons with the dispersion,

$$
\varepsilon(\mathbf{k}) = \frac{\hbar^2 k^2}{2m}
$$

With periodic boundary conditions in a box of volume $V$, the allowed wavevectors form a uniform grid in $\mathbf{k}$-space, and each state (per spin) occupies a volume of $(2\pi)^3/V$. At zero temperature, the electrons fill all the states below the Fermi energy $E_F$, i.e., all the states inside a sphere of radius $k_F = \sqrt{2mE_F}/\hbar$. This sphere is the Fermi surface, the constant-energy surface $\varepsilon(\mathbf{k}) = E_F$ that separates the occupied states from the empty ones.

Counting per spin and per unit volume, the number of states with energy below $\varepsilon$ is the volume of a sphere of radius $k = \sqrt{2m\varepsilon}/\hbar$ divided by $(2\pi)^3$,

$$
\mathcal{N}(\varepsilon) = \frac{1}{(2\pi)^3}\,\frac{4\pi}{3}k^3 = \frac{1}{6\pi^2}\left(\frac{2m\varepsilon}{\hbar^2}\right)^{3/2}
$$

and the density of states (DOS) follows as $g_0(\varepsilon) = d\mathcal{N}/d\varepsilon$,

$$
g_0(\varepsilon) = \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\sqrt{\varepsilon}
$$

There is nothing special about this function at $E_F$. It is smooth, and so are all the thermodynamic quantities derived from it. This smooth baseline is what the magnetic field is going to break up.

## Switching on the field: Landau tubes

Now a field $\mathbf{B}$ is applied along $z$. Semiclassically, the Lorentz force changes the wavevector according to,

$$
\hbar\frac{d\mathbf{k}}{dt} = -e\,\mathbf{v}\times\mathbf{B}
$$

Two things follow immediately. Since $d\mathbf{k}/dt$ is perpendicular to the velocity $\mathbf{v} = \nabla_{\mathbf{k}}\varepsilon/\hbar$, the electron never changes its energy. Since $d\mathbf{k}/dt$ is also perpendicular to $\mathbf{B}$, the component $k_\parallel$ along the field never changes either. The electron therefore travels around a closed contour obtained by cutting its constant-energy surface with a plane perpendicular to $\mathbf{B}$ at height $k_\parallel$. Integrating the equation of motion once gives $\hbar\,\Delta\mathbf{k}\_\perp = -e\,\Delta\mathbf{r}\times\mathbf{B}$, meaning that the real-space orbit (projected onto the plane perpendicular to $\mathbf{B}$) is a copy of the $\mathbf{k}$-space orbit, rotated by $90^\circ$ and scaled by $\ell_B^2 = \hbar/eB$. The two areas are thus related by $A_r = \ell_B^4\,S$.

Quantum mechanics only allows some of these orbits. Applying the Bohr–Sommerfeld rule to the canonical momentum $\mathbf{p} = \hbar\mathbf{k} - e\mathbf{A}$, i.e., $\oint\mathbf{p}\cdot d\mathbf{r} = 2\pi\hbar(n+\gamma)$, turns out to be equivalent to requiring that the magnetic flux through the real-space orbit be quantized, $BA_r = (n+\gamma)\,h/e$. Substituting $A_r = \ell_B^4 S$ then gives the Onsager relation (derived independently by I. M. Lifshitz) [1, 2],

$$
S_n(\varepsilon, k_\parallel) = (n+\gamma)\,\frac{2\pi e B}{\hbar}, \qquad n = 0, 1, 2, \ldots
$$

where $\gamma$ is a phase factor, exactly $1/2$ for a parabolic band. The left-hand side is the area of the constant-energy contour at height $k_\parallel$, which depends on $\varepsilon$ and $k_\parallel$ through the band dispersion. The right-hand side depends on neither. The relation should therefore be read as a constraint: at every $k_\parallel$, only those energies whose contour encloses exactly the area $S_n$ are allowed. Stacking the allowed contours along $k_\parallel$ produces a set of concentric cylinders with fixed cross-section, the Landau tubes, and once the field is on, all the electronic states live on these tubes.

:::info
The magnetic length $\ell_B$ and the flux quantum $\Phi_0 = h/e$ are the same objects as in my [learning notes on the quantum Hall effect](https://iris2020.net/2026-09-26-notes_qhe/), where the Landau levels were derived directly from the Hamiltonian in the Landau gauge (with the cyclotron frequency written as $\omega_B$ there). The semiclassical route followed here has the advantage of working for any band dispersion, which is what makes it useful for mapping real Fermi surfaces.
:::

States are not created or destroyed when the field is switched on. Each tube collects the states that previously filled the ring between it and its neighbor, and according to the Onsager relation the area of that ring is $\Delta S = 2\pi eB/\hbar$. Since each state occupies an area $(2\pi)^2/A$ in the $k_xk_y$ plane for a sample of cross-section $A$, each tube holds, per spin and per unit area,

$$
\frac{\Delta S}{(2\pi)^2} = \frac{2\pi eB/\hbar}{4\pi^2} = \frac{eB}{2\pi\hbar} = \frac{eB}{h} = \frac{B}{\Phi_0}
$$

i.e., one state per flux quantum threading the sample, for each allowed value of $k_\parallel$. In three dimensions $k_\parallel$ is itself quantized in steps of $2\pi/L_z$, so the number of states per unit volume on one tube within a window $dk_\parallel$ is $(eB/h)\,dk_\parallel/2\pi$. The important point to keep in mind is that the capacity of each tube grows linearly with the field.

For free electrons, the contour at height $k_\parallel$ is a circle of area $\pi k_\perp^2$, and the tube condition can be solved explicitly for the energy,

$$
\varepsilon_n(k_\parallel) = \hbar\omega_c\left(n + \tfrac{1}{2}\right) + \frac{\hbar^2 k_\parallel^2}{2m}, \qquad \omega_c = \frac{eB}{m}
$$

The $k_\parallel$ dependence that appeared in $S_n(\varepsilon,k_\parallel)$ has moved into the energy. The area of a tube is the same at every height, and what changes along the tube is the energy needed to enclose that area. Each tube is thus a one-dimensional band dispersing along the field.

Which states on a tube are occupied is decided by comparing two areas at each height. The cross-section of the Fermi sphere at height $k_\parallel$, which I will call the Fermi slice, has the area,

$$
S_F(k_\parallel) = \pi\left(k_F^2 - k_\parallel^2\right)
$$

It is largest at the equator, where it equals the extremal area $S_\text{extr} = \pi k_F^2$, and it shrinks to zero at the poles. A larger contour means a higher energy, so a tube state lies below $E_F$ (occupied) at heights where $S_n < S_F(k_\parallel)$, and above $E_F$ (empty) where $S_n > S_F(k_\parallel)$. Exactly at $S_n = S_F(k_\parallel)$ the state sits on the Fermi level. For free electrons this comparison is exact, since using $S_n = (2\pi m/\hbar^2)\,\hbar\omega_c(n+\tfrac12)$ and $S_F = (2\pi m/\hbar^2)(E_F - \hbar^2k_\parallel^2/2m)$ gives,

$$
S_n - S_F(k_\parallel) = \frac{2\pi m}{\hbar^2}\Big[\varepsilon_n(k_\parallel) - E_F\Big]
$$

i.e., the area mismatch is just the energy offset from the Fermi level multiplied by a constant.

To see the geometry, I asked Claude to prepare an interactive figure with the two pictures side by side, as presented below. The left panel shows the <span style="color:#1d9e75">Fermi sphere (green)</span> with the field pointing up along $k_\parallel$, a <span style="color:#7f77dd">Fermi slice (purple disk)</span> at the height set by the first slider, and a <span style="color:#d85a30">Landau tube (orange cylinder)</span> whose radius $r$ is set by the second slider, so that $S_n = \pi r^2$ grows with $B$. The panel can be rotated by dragging. The right panel plots $S_F(k_\parallel)$ as the <span style="color:#1d9e75">green parabola</span> and the tube area as the <span style="color:#d85a30">horizontal orange line</span>, which is horizontal because the tube has the same area at every height. The purple dot and the open orange circle compare the two areas at the current slice height, and the <span style="color:#993c1d">dark dots</span> (dark rings on the left) mark the tube states sitting exactly at $E_F$, at $k_\parallel = \pm\sqrt{k_F^2 - r^2}$. The shaded band is the occupied part of the tube.

{::nomarkdown}
{% include landau-tube-fermi-sphere.html %}
{:/nomarkdown}

As the tube radius increases (i.e., as $B$ increases), the orange line rises, the occupied band narrows, and the two crossing points slide toward $k_\parallel = 0$. When $r \rightarrow k_F$, they merge at the top of the parabola: the tube area equals the extremal area, $S_n = S_\text{extr}$, and the tube becomes tangent to the Fermi sphere at its equator. This tangent configuration is the central event of the whole story, as will become clear below.

## Density of states in the field

Since each tube is a one-dimensional band, its contribution to the DOS can be counted the same way as for any 1D band. Consider the states on tube $n$ with energy between $\varepsilon$ and $\varepsilon + d\varepsilon$. They occupy a range $dk_\parallel = d\varepsilon/\lvert\partial\varepsilon_n/\partial k_\parallel\rvert$ around each point where the band crosses the energy $\varepsilon$, and each unit of $k_\parallel$ carries $(eB/h)/2\pi$ states per unit volume. Therefore,

$$
g_n(\varepsilon) = \frac{eB}{h}\,\frac{1}{2\pi}\sum_{\text{crossings}}\frac{1}{\lvert\partial\varepsilon_n/\partial k_\parallel\rvert}
$$

For free electrons, writing $\varepsilon_n^{\min} = \hbar\omega_c(n+\tfrac12)$, the band reaches the energy $\varepsilon$ at $k_\parallel = \pm\sqrt{2m(\varepsilon - \varepsilon_n^{\min})}/\hbar$ with the slope $\lvert\partial\varepsilon_n/\partial k_\parallel\rvert = \hbar^2\lvert k_\parallel\rvert/m$. The two crossings contribute equally, giving,

$$
g_n(\varepsilon) = \frac{eB}{h}\,\frac{1}{2\pi}\cdot 2\cdot\frac{m}{\hbar^2\lvert k_\parallel\rvert} = \frac{eB}{h}\,\frac{\sqrt{2m}}{2\pi\hbar}\,\frac{\Theta\left(\varepsilon - \varepsilon_n^{\min}\right)}{\sqrt{\varepsilon - \varepsilon_n^{\min}}}
$$

where the step function $\Theta$ encodes the fact that band $n$ has no states below its bottom. The total DOS (per spin, per unit volume) is the sum over all the tubes,

$$
g(\varepsilon) = \sum_n g_n(\varepsilon) = \frac{eB}{h}\,\frac{\sqrt{2m}}{2\pi\hbar}\sum_n\frac{\Theta\left(\varepsilon - \varepsilon_n^{\min}\right)}{\sqrt{\varepsilon - \varepsilon_n^{\min}}}
$$

Each term is the contribution of one band at the energy $\varepsilon$, and only the bands whose bottoms lie below $\varepsilon$ contribute. Notice also that the prefactor contains $eB$: as the field increases, each band holds more states, but fewer bands have their bottoms below a given energy.

A useful sanity check is the zero-field limit. As $B \rightarrow 0$, the bands become dense and the sum turns into an integral, $\sum_n \rightarrow (1/\hbar\omega_c)\int_0^{\varepsilon} d\varepsilon^{\prime}$, so that,

$$
g(\varepsilon) \rightarrow \frac{eB}{h\,\hbar\omega_c}\,\frac{\sqrt{2m}}{2\pi\hbar}\int_0^{\varepsilon}\frac{d\varepsilon'}{\sqrt{\varepsilon - \varepsilon'}} = \frac{m}{2\pi\hbar^2}\,\frac{\sqrt{2m}}{2\pi\hbar}\cdot 2\sqrt{\varepsilon} = \frac{1}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\sqrt{\varepsilon}
$$

which is exactly $g_0(\varepsilon)$ from the first section. The field therefore does not change the total number of states. It regroups them into one-dimensional bands.

## Landau level energies and the comb

The quantity $\varepsilon_n^{\min} = \hbar\omega_c(n+\tfrac12)$ is the quantized Landau level energy, i.e., the energy of the in-plane cyclotron motion on tube $n$. It is also the bottom of the 1D band $\varepsilon_n(k_\parallel)$, reached at $k_\parallel = 0$. Geometrically, it is tied to the radius of the tube. Writing the tube area as $\pi r_n^2 = S_n = (n+\tfrac12)\,2\pi eB/\hbar$ gives $r_n^2 = (2n+1)\,eB/\hbar$, and therefore,

$$
\frac{\hbar^2 r_n^2}{2m} = \hbar\omega_c\left(n+\tfrac12\right) = \varepsilon_n^{\min}
$$

i.e., $\varepsilon_n^{\min}$ is the energy of a free electron sitting on the equatorial ring of tube $n$. Each tube has its own version of it: the levels are spaced by $\hbar\omega_c$, and all of them grow linearly with $B$, just as the tube radii grow with $\sqrt{B}$.

From the DOS expression above, $g_n(\varepsilon)$ diverges as $\varepsilon \rightarrow \varepsilon_n^{\min}$ from above. The physical reason is that a 1D band is flat at its bottom, so a large range of $k_\parallel$ states piles up at nearly the same energy. This is the 1D van Hove singularity, and it is integrable, so the number of states in any finite energy window stays finite. Plotted against energy, the total DOS is a comb of $1/\sqrt{\ }$ spikes, one at each Landau level energy. The tails do not drop back to zero but add up on top of each other, so the comb rides on a rising background whose average is the zero-field $\sqrt{\varepsilon}$ curve.

The figure below shows this comb. In the top panel, the <span style="color:#534ab7">purple curve</span> is $g(\varepsilon)$, the dashed gray curve is the zero-field $g_0(\varepsilon)$, and the <span style="color:#d85a30">orange line</span> marks the fixed Fermi energy, with the orange dot giving $g(E_F)$. The slider sets $\hbar\omega_c/E_F$, which is proportional to $B$. The bottom panel plots $g(E_F)$ against $E_F/\hbar\omega_c \propto 1/B$, with the <span style="color:#1d9e75">green lines</span> marking the fields where a band bottom sits exactly on $E_F$. To keep the plot finite, the spikes are given a tiny broadening (about $0.25\%$ of $E_F$), standing in for the scattering that rounds off the ideal divergences in a real sample.

{::nomarkdown}
{% include landau-comb-dos.html %}
{:/nomarkdown}

## When a tube touches the Fermi sphere

At any field, the singularities are always present in $g(\varepsilon)$. Whether they matter depends on where they sit relative to $E_F$, because the electrons that respond to perturbations are those at the Fermi level. At a generic field, $E_F$ falls between two spikes, and the band-$n$ states at $E_F$ sit at $k_\parallel = \pm k^{\ast} \neq 0$, where the band is sloped. The DOS at the Fermi level, $g(E_F)$, is then finite. At special fields, a band bottom lands exactly on the Fermi level, $\varepsilon_n^{\min} = E_F$. The states at $E_F$ are then the flat $k_\parallel = 0$ states, and $g(E_F)$ spikes. As $B$ increases, the whole comb stretches and slides upward while $E_F$ stays put, and each time a spike passes through $E_F$, $g(E_F)$ peaks once.

In the language of areas, $\varepsilon_n^{\min} = E_F$ is the same statement as $S_n = S_\text{extr}$, i.e., the tube becoming tangent to the Fermi sphere at its equator. It is worth spelling out why tangency produces a large DOS. A tube state is within $d\varepsilon$ of $E_F$ when the area mismatch $\lvert S_n - S_F(k_\parallel)\rvert$ is smaller than $(2\pi m/\hbar^2)\,d\varepsilon$. At a generic crossing point $k_0$, the mismatch grows linearly away from it, as $S_F^{\prime}(k_0)(k_\parallel - k_0)$, so the range of $k_\parallel$ inside the energy window is $\delta k_\parallel \propto d\varepsilon$. The tube cuts through the Fermi surface at an angle and meets it only along a thin ring. At the extremal slice, by contrast, $S_F^{\prime} = 0$ and the mismatch grows only quadratically, as $\tfrac12\lvert S_F^{\prime\prime}\rvert(k_\parallel - k_0)^2$, so that $\delta k_\parallel \propto \sqrt{d\varepsilon}$. The tube hugs the Fermi surface over a band of heights, and the DOS, which goes as $\delta k_\parallel/d\varepsilon \propto 1/\sqrt{d\varepsilon}$, diverges. The flat top of the parabola in the first figure and the flat band bottom in the comb are the same thing, viewed in $k$-space and on the energy axis respectively.

The spikes in $g(E_F)$ show up in measurable quantities, but in different ways depending on the quantity. The resistivity follows $g(E_F)$ fairly directly, because the rate at which electrons scatter is proportional to the number of states available to scatter into, i.e., to $g(E_F)$. Each tangency therefore produces a peak in $\rho_{xx}$, and this is the Shubnikov–de Haas effect measured in Ref. [1]. The magnetization is a bit more subtle. Its oscillations are also produced only by the states near the Fermi level, and the events that drive them are the same tangencies, so the timing is identical. However, the magnetization is not proportional to $g(E_F)$. It is a property of the total energy, which sums over all the occupied states. States deep below $E_F$ sit on completely filled tubes, and as $B$ changes their energies change smoothly, contributing only a smooth background. What happens at the Fermi level is what changes abruptly, and it enters the magnetization through the total energy. As a result, the magnetization oscillates with the same period as $g(E_F)$ but with a different shape and phase. Working this out properly requires the grand potential, which is the subject of the next three sections.

## The grand potential: why we need it

The magnetization measures how the energy of the electrons changes when the field is changed a little. At zero temperature and with a fixed number of electrons $N$, it is defined (per unit volume) as,

$$
M = -\left(\frac{\partial E}{\partial B}\right)_N
$$

If the energy goes up as $B$ increases, then $M < 0$ and the sample is diamagnetic, i.e., it resists the field. If the energy goes down, then $M > 0$ and the sample is paramagnetic.

The definition is simple, but using it directly is awkward. To compute $E(B)$ at fixed $N$, we first need to know which states are filled. Filling the lowest $N$ states means finding the chemical potential $\mu(B)$ that satisfies $N = \int^{\mu} g(\varepsilon)\,d\varepsilon$, and since $g$ oscillates with $B$, $\mu$ itself wiggles with $B$. Every evaluation of the energy would then require solving for $\mu$ first. There is also a physical argument against fixing $N$ on the tubes. In a bulk metal, the electrons on a given tube are not a closed system: they move along $k_\parallel$, they redistribute among the tubes as the field changes, and the sample as a whole is a huge reservoir of electrons. What stays essentially fixed is the chemical potential, set by the entire Fermi sea, and in three dimensions its oscillating part is tiny. It is therefore much more natural to hold $\mu$ fixed and let the number of electrons adjust, which is the grand canonical setting discussed in my earlier post on the [Fermi level and chemical potential](https://iris2020.net/2026-09-24-fermi_dirac/).

With $\mu$ fixed, the occupation rule becomes very simple: every state with $\varepsilon < \mu$ is filled and every state with $\varepsilon > \mu$ is empty. However, the energy $E$ alone is no longer the right quantity to work with. If $N$ is allowed to change, minimizing $E$ alone would simply empty the system. The quantity that the equilibrium state minimizes when particles can be exchanged with a reservoir is the grand potential,

$$
\Omega = E - TS - \mu N
$$

which is the Legendre transform of the free energy $F = E - TS$ with respect to $N$ (recall $\mu = \partial F/\partial N$). At zero temperature, it reduces to $\Omega = E - \mu N$, which can be written as a sum over the occupied states,

$$
\Omega = \sum_{\text{occupied}}\left(\varepsilon - \mu\right)
$$

The meaning of each term is the following bookkeeping. Bringing an electron from the reservoir into a state of energy $\varepsilon$ costs $\varepsilon$, but the reservoir gives back $\mu$, so the net cost is $(\varepsilon - \mu)$. A state below $\mu$ contributes a negative amount and lowers $\Omega$, so it is occupied. A state above $\mu$ would contribute a positive amount and is left empty. A state exactly at $\mu$ contributes zero, so it makes no difference to $\Omega$ whether it is occupied or not. This last observation looks innocent, but it is exactly what makes the magnetization calculation below clean.

:::info
At finite temperature, the grand potential of independent fermions is $\Omega = -k_BT\sum_{\text{states}}\ln\left(1 + e^{-(\varepsilon - \mu)/k_BT}\right)$. Its derivative $-\partial\Omega/\partial\mu = \sum_{\text{states}} f(\varepsilon)$ gives back the total number of electrons with the Fermi–Dirac distribution $f(\varepsilon)$ derived in the [earlier post](https://iris2020.net/2026-09-24-fermi_dirac/). As $T \rightarrow 0$, each term $-k_BT\ln(1 + e^{-(\varepsilon-\mu)/k_BT})$ tends to $(\varepsilon - \mu)$ for $\varepsilon < \mu$ and to zero for $\varepsilon > \mu$, recovering the zero-temperature expression above.
:::

What makes $\Omega$ useful for the magnetization is the thermodynamic identity (all quantities per unit volume),

$$
d\Omega = -S\,dT - N\,d\mu - M\,dB
$$

so that,

$$
M = -\left(\frac{\partial\Omega}{\partial B}\right)_{T,\mu}
$$

This is the same physical magnetization as $-(\partial F/\partial B)\_{T,N}$, only computed with a more convenient bookkeeping. The identity also gives $\partial\Omega/\partial\mu = -N$ and therefore, at $T = 0$,

$$
\frac{\partial^2\Omega}{\partial\mu^2} = -\frac{\partial N}{\partial\mu} = -g(\mu)
$$

i.e., $\Omega$ is the DOS integrated twice up to the chemical potential. This is the formal version of the statement made earlier: the timing of the oscillations in $\Omega$ (and hence in $M$) is set by $g$ near $E_F$, but the magnetization is not $g(E_F)$ itself.

## Grand potential from the Landau tubes

With the Landau tubes at hand, the grand potential (per spin, per unit volume) is obtained by summing $(\varepsilon - \mu)$ over the occupied part of every tube,

$$
\Omega(B, \mu) = \sum_n\frac{eB}{h}\int_{-k_n^*}^{+k_n^*}\frac{dk_\parallel}{2\pi}\Big[\varepsilon_n(k_\parallel) - \mu\Big]
$$

where the integration limits $\pm k_n^{\ast}$ are the edges of the occupied part of tube $n$, defined by $\varepsilon_n(k_n^{\ast}) = \mu$. For free electrons, $\hbar^2 k_n^{\ast 2}/2m = \mu - \varepsilon_n^{\min}$, and the integral can be done in closed form,

$$
\begin{align}
\int_{-k^*}^{+k^*}\left(\varepsilon_n^{\min} - \mu + \frac{\hbar^2k_\parallel^2}{2m}\right)dk_\parallel & = 2\left(\varepsilon_n^{\min} - \mu\right)k^* + \frac{\hbar^2k^{*3}}{3m}\\
& = -\frac{\hbar^2k^{*3}}{m} + \frac{\hbar^2k^{*3}}{3m} = -\frac{2\hbar^2}{3m}k^{*3}\\
& = -\frac{4\sqrt{2m}}{3\hbar}\left(\mu - \varepsilon_n^{\min}\right)^{3/2}
\end{align}
$$

where the second line uses $\varepsilon_n^{\min} - \mu = -\hbar^2k^{\ast 2}/2m$ and the third uses $k^{\ast} = \sqrt{2m(\mu - \varepsilon_n^{\min})}/\hbar$. Putting this back into the sum, we have,

$$
\Omega(B, \mu) = -\frac{eB}{h}\,\frac{2\sqrt{2m}}{3\pi\hbar}\sum_n\Theta\left(\mu - \varepsilon_n^{\min}\right)\left(\mu - \varepsilon_n^{\min}\right)^{3/2}, \qquad \varepsilon_n^{\min} = \hbar\omega_c\left(n + \tfrac12\right)
$$

Two checks confirm that this is right. Differentiating twice with respect to $\mu$ brings down a factor $\tfrac32\cdot\tfrac12 = \tfrac34$ and turns $(\mu - \varepsilon_n^{\min})^{3/2}$ into $(\mu - \varepsilon_n^{\min})^{-1/2}$, giving $\partial^2\Omega/\partial\mu^2 = -g(\mu)$ with exactly the DOS of the previous sections. In the zero-field limit, replacing the sum by an integral as before gives $\Omega \rightarrow -\tfrac25\,\mathcal{N}(\mu)\,\mu$, the familiar result for a free-electron gas. The field therefore enters $\Omega$ in two places: in the prefactor $eB/h$ (the capacity of each tube) and in the Landau level energies $\varepsilon_n^{\min} \propto B$ (the positions of the tubes).

## From the grand potential to the magnetization

Now we take $M = -(\partial\Omega/\partial B)\_\mu$. Going back to the general integral form of $\Omega$, the field appears in three places: (a) inside the energy of each state, $\varepsilon_n(k_\parallel, B)$, since the tubes move outward; (b) in the capacity prefactor $eB/h$, since the tubes hold more states; and (c) in the integration limits $\pm k_n^{\ast}(B)$, since the edges of the occupied region move as the bands rise. The multiplicative $B$ in front of the integral is handled by the product rule, and the moving limits by the Leibniz rule. Writing $D(B) = eB/h$ and $I(B) = \int_{-k^{\ast}}^{k^{\ast}}\frac{dk_\parallel}{2\pi}(\varepsilon_n - \mu)$ for one tube, the product rule gives,

$$
\frac{d}{dB}\Big[D\,I\Big] = \frac{dD}{dB}\,I + D\,\frac{dI}{dB}
$$

Since $D \propto B$, the first term is simply $D\,I/B$. The second term involves an integral whose integrand and limits both depend on $B$, and the Leibniz rule for differentiating such an integral gives,

$$
\frac{d}{dB}\int_{-k^*(B)}^{k^*(B)}f(k,B)\,dk = \int_{-k^*}^{k^*}\frac{\partial f}{\partial B}\,dk + f(k^*,B)\,\frac{dk^*}{dB} + f(-k^*,B)\,\frac{dk^*}{dB}
$$

Here $f = \varepsilon_n - \mu$, which vanishes at the limits by the very definition of $k^{\ast}$, so the boundary terms drop out. Physically, as $B$ increases, some states at the edges of the occupied region become empty, but those states sit exactly at $\mu$ and contribute $(\varepsilon - \mu) = 0$ to $\Omega$. Losing them changes nothing to first order. This is the bookkeeping remark from the grand potential section paying off. Only the first two effects survive, and summing over the tubes gives,

$$
M = \underbrace{\sum_n\frac{eB}{h}\int_{\text{occ}}\frac{dk_\parallel}{2\pi}\left(-\frac{\partial\varepsilon_n}{\partial B}\right)}_{\text{(a) orbital moment of each state}}\;\underbrace{-\;\frac{\Omega}{B}}_{\text{(b) growing capacity}}
$$

Term (a) is the sum of the magnetic moments of the occupied states. For free electrons, every state on tube $n$ carries the same moment,

$$
-\frac{\partial\varepsilon_n}{\partial B} = -\frac{e\hbar}{m}\left(n + \tfrac12\right) = -\mu_B\left(2n + 1\right)
$$

with $\mu_B = e\hbar/2m$ the Bohr magneton (not to be confused with the chemical potential $\mu$). The moment is negative, i.e., diamagnetic, and larger for higher $n$, i.e., for bigger tubes. Term (b) comes from the growing capacity of the tubes. Every occupied state has $\varepsilon < \mu$, so $\Omega < 0$ and $-\Omega/B > 0$: this term is paramagnetic. As each tube holds more states, more seats become available below $\mu$, each of which lowers $\Omega$.

For free electrons, both terms can be written explicitly, either by doing the $k_\parallel$ integral in term (a) or by differentiating the closed form of $\Omega$ directly (using $\partial\varepsilon_n^{\min}/\partial B = \varepsilon_n^{\min}/B$). Either way, we obtain,

$$
M = -\frac{e}{h}\,\frac{\sqrt{2m}}{\pi\hbar}\sum_n\varepsilon_n^{\min}\left(\mu - \varepsilon_n^{\min}\right)^{1/2} + \frac{e}{h}\,\frac{2\sqrt{2m}}{3\pi\hbar}\sum_n\left(\mu - \varepsilon_n^{\min}\right)^{3/2}
$$

where the sums run over the tubes with $\varepsilon_n^{\min} < \mu$. The structure of the oscillation can be read off directly. As $B$ increases, the top occupied tube approaches the tangent configuration and $\mu - \varepsilon_n^{\min} \rightarrow 0$. Both of its contributions vanish continuously, so in three dimensions $M$ itself stays continuous, but its slope $\partial M/\partial B$ inherits the $(\mu - \varepsilon_n^{\min})^{-1/2}$ singularity of the DOS. Each tangency thus leaves a sharp feature in $M$, followed by a smooth recovery until the next tube arrives. Averaged over many such cycles, the two terms leave behind the steady Landau diamagnetism, and on top of it sits the oscillating part, the de Haas–van Alphen effect.

## A toy model: shelves that rise and widen

The competition between the two terms is easiest to see in a two-dimensional toy model, where each tube collapses into a single level with no $k_\parallel$ dispersion. The Landau levels then behave like shelves with two properties: the height (energy) of shelf $n$ is proportional to $B(n+\tfrac12)$, and the width (capacity) of each shelf is proportional to $B$. Taking a fixed number $N$ of electrons (12 in the figure) and filling the shelves from the bottom up, in units where shelf $n$ sits at energy $B(n+\tfrac12)$ and holds $B$ electrons, the state with $k$ full shelves and the remainder $N - kB$ on shelf $k$ has the total energy,

$$
E(B) = \sum_{n<k}B\cdot B\left(n + \tfrac12\right) + \left(N - kB\right)B\left(k + \tfrac12\right) = NB\left(k + \tfrac12\right) - \frac{k(k+1)}{2}B^2
$$

valid for $N/(k+1) \le B < N/k$. The magnetization is then,

$$
M = -\frac{dE}{dB} = -N\left(k + \tfrac12\right) + k(k+1)\,B
$$

Here the number of electrons is fixed, so the energy itself is the right quantity. Thermodynamics guarantees the same magnetization as the fixed-$\mu$ calculation above. At the start of each interval, $B = N/(k+1)$, the magnetization is $M = -N/2$. It then rises linearly to $M = +N/2$ at $B = N/k$, where shelf $k$ becomes completely empty, and jumps back to $-N/2$ as the next interval begins.

The figure below shows the toy model. On the left, the shelves are drawn at their energy height with their width showing the capacity. The <span style="color:#7f77dd">purple shelves</span> are full, and the <span style="color:#d85a30">orange shelf</span> is the partly filled top shelf. On the right, the magnetization is plotted against $B$ (or against $1/B$, switched by the button), and the <span style="color:#1d9e75">green lines</span> mark the fields at which a shelf has just emptied.

{::nomarkdown}
{% include landau-shelves-magnetization.html %}
{:/nomarkdown}

Moving the slider slowly to the right shows the two effects at work. Every shelf moves up, which raises the energy of every electron and pushes $M$ negative (term (a)). At the same time, every shelf gets wider, so the lower shelves can accept more electrons, and electrons drop down from the partly filled top shelf. Moving electrons down lowers the energy and pushes $M$ positive (term (b)). Right after the top shelf starts draining, the rising wins and $M$ is negative. As $B$ keeps increasing, more and more electrons drop down and $M$ climbs steadily, turning positive. When the top shelf is completely empty, there are no electrons left up there to drop down, only the rising remains, and $M$ jumps straight back to negative. The next shelf down becomes the new top shelf, and the cycle repeats. This sawtooth is the de Haas–van Alphen effect in its simplest form. In 2D the jumps are perfectly sharp, because each shelf has a single energy and empties all at once (while $E$ itself stays continuous and only its slope jumps, for the same reason as the vanishing boundary terms above). In 3D each shelf is smeared along $k_\parallel$ into a 1D band and drains gradually, rounding the sawtooth into a smooth oscillation with the same period. Quasi-2D materials such as the layered cuprates sit in between.

## Periodicity in $1/B$

Switching the toy model to the $1/B$ axis makes the key property visible: the green lines become evenly spaced. In the toy, a shelf empties when the $N$ electrons exactly fill $k$ shelves, i.e., at $B_k = N/k$, so that $1/B_k = k/N$ is evenly spaced. In a real metal, the Onsager relation tells when a tube leaves the Fermi surface: when its area reaches the extremal cross-section,

$$
(n + \gamma)\,\frac{2\pi e B_n}{\hbar} = S_\text{extr} \quad\Rightarrow\quad \frac{1}{B_n} = \frac{2\pi e}{\hbar\,S_\text{extr}}\,(n + \gamma)
$$

Since $n$ is an integer, the tangencies, and with them the peaks of $g(E_F)$, the jumps of $M$ and the peaks of $\rho_{xx}$, are equally spaced in $1/B$ rather than in $B$,

$$
\Delta\left(\frac{1}{B}\right) = \frac{2\pi e}{\hbar\,S_\text{extr}}, \qquad F = \frac{1}{\Delta(1/B)} = \frac{\hbar}{2\pi e}\,S_\text{extr}
$$

The oscillation frequency $F$ (in tesla) is directly proportional to the extremal cross-section of the Fermi surface perpendicular to the field, which is why quantum oscillations are such a powerful tool for Fermi-surface mapping. For free electrons, $S_\text{extr} = \pi k_F^2 = 2\pi mE_F/\hbar^2$, so $F = mE_F/\hbar e = \hbar k_F^2/2e$, and the tangency condition is equivalent to $\hbar\omega_c(n + \tfrac12) = E_F$, i.e., a Landau level crossing the Fermi energy. The integer $n \approx F/B$ simply counts how many Landau levels are still occupied on the orbit.

Only extremal areas show up because every slice of the Fermi surface would oscillate with its own frequency $\hbar S_F(k_\parallel)/2\pi e$. Summing over all slices averages these phases away, except near the slices where $S_F$ is stationary in $k_\parallel$, where many slices share nearly the same phase and add up coherently. This is the same stationary-phase argument as the tangency picture, seen from the Fourier side. A sphere has a single extremal area and gives a single frequency. A warped cylinder has a neck and a belly and gives two close frequencies that beat against each other. An ideal 2D cylinder is extremal everywhere and gives the strongest signal. More generally, every distinct extremal orbit on the Fermi surface contributes its own frequency, which is the fact that the altermagnet section below relies on.

To get a feel for the numbers, $\hbar/2\pi e \approx 1.048\times10^{-16}$ T m$^2$, so a cross-section of 1 Å$^{-2}$ corresponds to $F \approx 10.5$ kT. In NCCO, with the in-plane lattice parameter $a = 3.95$ Å [1], the full Brillouin zone $(2\pi/a)^2 \approx 2.53$ Å$^{-2}$ corresponds to about 26.5 kT. At $x = 0.15$, Ref. [1] reports a slow frequency of 292 T, i.e., a small hole pocket covering $1.17\%$ of the Brillouin zone, and a fast frequency of 11.25 kT ($42.4\%$), attributed to a large orbit made possible by magnetic breakdown between the electron- and hole-like parts of the reconstructed Fermi surface. At $x = 0.17$, the Luttinger count expects 0.83 holes per unit cell, i.e., a large Fermi surface covering $41.5\%$ of the zone, which translates into 11.00 kT, close to the measured $10.96 \pm 0.05$ kT [1].

In a real measurement, the ideal singularities are rounded by temperature and scattering, and the oscillating part of the magnetization takes the Lifshitz–Kosevich form [3, 4],

$$
\tilde{M} \propto -\frac{F\,B^{1/2}}{\sqrt{\lvert S''_\text{extr}\rvert}}\sum_{p=1}^{\infty}\frac{R_T\,R_D\,R_S}{p^{3/2}}\,\sin\left[2\pi p\left(\frac{F}{B} - \gamma\right) \pm \frac{\pi}{4}\right]
$$

where $p$ labels the harmonics, $S^{\prime\prime}\_\text{extr} = \partial^2 S_F/\partial k_\parallel^2$ at the extremal slice, and the sign of $\pi/4$ depends on whether the extremum is a maximum or a minimum. Here $\omega_c = eB/m^{\ast}$ is defined with the effective (cyclotron) mass $m^{\ast}$. The thermal damping $R_T = X/\sinh X$ with $X = 2\pi^2 p\,k_BT/\hbar\omega_c$ expresses the smearing of the Fermi level over $k_BT$ and is used to extract the cyclotron mass. The Dingle factor $R_D = \exp(-2\pi^2 p\,k_BT_D/\hbar\omega_c)$ accounts for the broadening of the Landau levels by scattering, which is why clean crystals and high fields are needed. The spin factor $R_S = \cos(p\pi g m^{\ast}/2m_e)$ accounts for the Zeeman splitting of each level into two copies with a phase shift between them. The oscillating part of the DOS (and of the resistivity) has the same frequency but a cosine instead of a sine, consistent with $\partial^2\Omega/\partial\mu^2 = -g(\mu)$.

:::info
The phase factor $\gamma$ is not always $1/2$. When the electrons pick up a Berry phase $\Phi_B$ around the cyclotron orbit, $\gamma = \tfrac12 - \Phi_B/2\pi$ [5]. For a Dirac or Weyl orbit, $\Phi_B = \pi$ gives $\gamma = 0$. This is the basis of the Landau-fan analysis used to look for nontrivial Berry phases, although the $\pm 1/8$ shift of the phase for 3D Fermi surfaces (the $\pm\pi/4$ above, divided by $2\pi$) and the Zeeman factor make the extracted phase easy to misread.
:::

## Why the sample feels a torque

Besides transport and magnetization, quantum oscillations are often measured as a torque on the sample. The idea is the same as for a compass needle: a magnetic moment feels a twist when it is tilted relative to the field, and no twist when it is aligned. For a sample of volume $V$,

$$
\boldsymbol{\tau} = V\,\mathbf{M}\times\mathbf{B}, \qquad \lvert\boldsymbol{\tau}\rvert = V\,B\,\lvert M_\perp\rvert
$$

where $M_\perp$ is the component of the magnetization perpendicular to the field. If $\mathbf{M}$ points exactly along $\mathbf{B}$, there is no torque, however large $M$ is. The question is then why the magnetization of the electrons would ever point away from the field. In an anisotropic crystal with the field tilted away from a symmetry axis, it naturally does. In a layered material like NCCO, the electrons that produce the oscillations circulate within the layers, which is what a quasi-2D Fermi cylinder means. The magnetic moment of a current loop points perpendicular to the loop, so every orbit contributes a moment along the $c$ axis, whatever direction the field comes from. With the field tilted by an angle $\theta$ from $c$, the magnetization still points along $c$ and acquires a component perpendicular to $\mathbf{B}$.

The same statement can be made quantitative. For an ideal 2D layer, only the field component perpendicular to the layers, $B\cos\theta$, produces the cyclotron orbits, so the oscillating part of the grand potential depends on $B$ and $\theta$ only through $B\cos\theta$. Writing $\tilde\Omega = f(B\cos\theta)$, the magnetization along the field is $\tilde M_\parallel = -\partial\tilde\Omega/\partial B = -f^{\prime}\cos\theta$, while the torque is $\tilde\tau = -\partial\tilde\Omega/\partial\theta = f^{\prime}B\sin\theta$. Comparing with $\lvert\tau\rvert = B\lvert M_\perp\rvert$ gives,

$$
M_\perp = \tan\theta\;M_\parallel
$$

which is exactly the statement that $\mathbf{M}$ lies along $c$. The same dependence on $B\cos\theta$ gives the angle dependence of the frequency, $F(\theta) = F_0/\cos\theta$: with the field tilted, its perpendicular component is smaller, and a larger total field is needed for the same orbit. As the magnetization oscillates (the sawtooth of the toy model), $M_\perp$ oscillates with it, and so does the torque. Experimentally, the sample is glued onto a cantilever, a tiny flexible beam, and the torque bends the beam slightly. The bending changes the gap between the beam and a fixed plate, which is read out as a change in capacitance (piezoresistive cantilevers are also common).

It is worth noting that the sample need not reverse its twisting direction for the measured torque to show oscillations. The total torque consists of a large, smooth background from the non-oscillating magnetism of the crystal, which grows steadily with $B$, plus a small oscillating part on top of it. For example, with a background of 10 units and an oscillation of $\pm3$, the total swings between 7 and 13 and always twists the same way, just more and then less. The smooth background is subtracted, and the remaining wiggle is the quantum oscillation. Two practical consequences follow. A tilt is needed, since at $\theta = 0$ the torque vanishes. And for an ideal 2D system the oscillations die out as $\theta \rightarrow 90^\circ$, so experiments are run at intermediate angles. In all cases, the period in $1/B$ still gives the extremal area through the Onsager relation.

## Two frequencies from altermagnetic band splitting

The rule that ties everything together is that each extremal orbit gives one frequency, $F = \hbar S_\text{extr}/2\pi e$. Two different orbit areas give two frequencies. This simple rule leads to a clear prediction for altermagnets.

In a non-magnetic metal, spin-up and spin-down electrons have exactly the same energy at every $\mathbf{k}$. Their Fermi surfaces lie on top of each other, they have the same extremal areas, and only one frequency appears. In the shelf picture, both spins sit on the same shelves, which empty at the same moments. An altermagnet is a collinear magnet with zero net magnetization, like an antiferromagnet, but with one crucial difference: its two magnetic sublattices are related by a rotation of the crystal rather than by a translation or inversion [6, 7]. As a consequence, the electron energy becomes spin dependent in a direction-dependent way, even without spin–orbit coupling. In the simplest d-wave case, spin-up electrons find it easier to move along $k_x$ and their Fermi surface is stretched along $k_x$, while spin-down electrons are stretched along $k_y$. Each spin then has its own Fermi surface, its own Landau tubes, its own shelves, and its own Onsager frequency.

Whether the two areas actually differ depends on the direction of the field. The two Fermi surfaces are copies of each other rotated by $90^\circ$, and this is precisely the symmetry that keeps the net magnetization at zero. With $\mathbf{B}$ along $c$, both surfaces are cut through the $k_xk_y$ plane, giving an ellipse stretched along $x$ and the same ellipse stretched along $y$. The areas are equal, and a single frequency is seen. With $\mathbf{B}$ tilted toward $a$ or $b$, the two cuts are no longer related by the rotation, the areas differ, and two frequencies appear. This can be made explicit with ellipsoidal Fermi surfaces of semi-axes $(a_x, a_y, a_z)$, taken as $(\sqrt{\alpha}\,k_F,\,k_F/\sqrt{\alpha},\,k_c)$ for spin up and with $x$ and $y$ swapped for spin down, where $\alpha$ measures the strength of the altermagnetic anisotropy. The central cross-section perpendicular to the field direction $\hat{\mathbf{n}}$ is,

$$
S(\hat{\mathbf{n}}) = \frac{\pi\,a_x a_y a_z}{\sqrt{a_x^2n_x^2 + a_y^2n_y^2 + a_z^2n_z^2}}
$$

For $\hat{\mathbf{n}} = \hat{z}$, this gives $\pi a_xa_y = \pi k_F^2$ for both spins. For $\hat{\mathbf{n}} = \hat{x}$, it gives $\pi a_ya_z$, i.e., $\pi k_Fk_c/\sqrt{\alpha}$ for spin up and $\pi k_Fk_c\sqrt{\alpha}$ for spin down, which differ by a factor of $\alpha$.

The figure below shows this toy altermagnet. The left panel is a top view of the <span style="color:#378add">spin-up (blue, solid)</span> and <span style="color:#d85a30">spin-down (orange, dashed)</span> contours at $k_z = 0$, with the in-plane part of the field drawn as a <span style="color:#1d9e75">green arrow</span>. The right panel shows the two frequencies as the field is rotated, either tilted from $c$ toward $a$, or rotated within the plane from $a$ to $b$. With the tilt, the two dots coincide at $0^\circ$ and separate as the field tilts, reaching the ratio $\alpha$ at $90^\circ$. With the in-plane rotation, the two branches swap: spin up is largest along $b$, spin down is largest along $a$, and they cross at $45^\circ$ and $135^\circ$, where the field treats both shapes equally. Setting $\alpha = 1$ removes the altermagnetic splitting, and the two curves merge everywhere.

{::nomarkdown}
{% include altermagnet-two-frequencies.html %}
{:/nomarkdown}

One may ask why the ordinary Zeeman effect does not do the same thing, since the field itself also splits the two spins, by $\pm\tfrac12 g\mu_B B$. The difference is that the Zeeman splitting grows in proportion to $B$, so it shifts the orbit areas by an amount proportional to $B$. Inside $\cos(2\pi F/B)$, a shift of the area proportional to $B$ cancels the $1/B$ and produces a constant, i.e., only a phase shift. This is the spin factor $R_S$ in the Lifshitz–Kosevich formula, not a new frequency. The altermagnetic splitting, on the other hand, comes from the magnetic order and does not depend on $B$, so it shows up as genuinely different frequencies. A ferromagnet also has a field-independent exchange splitting, but there one spin's Fermi surface is simply bigger than the other's, giving two frequencies at all field angles together with a net magnetization. The altermagnet is distinguished by its zero net magnetization and by the angular pattern of its two frequencies: they merge along the high-symmetry directions and swap under a $90^\circ$ rotation of the field.

Experimentally, two close frequencies produce beating in the raw signal, i.e., a slow envelope at the difference frequency $F_\downarrow - F_\uparrow$ on top of the fast oscillation, and two peaks in the Fourier spectrum. The rotation pattern is the fingerprint. A caveat is in order, though: in real materials, spin–orbit coupling and multiple bands complicate the picture, and two frequencies alone do not prove altermagnetic splitting. A simple two-pocket band structure also gives two frequencies. It is the full angle dependence, compared against calculated Fermi surfaces, that makes the case.

To wrap up, the whole story hangs on one geometric fact: a magnetic field reorganizes the states into Landau tubes of quantized area, and every time a tube becomes tangent to the Fermi surface, the density of states at the Fermi level spikes. The Onsager relation turns these tangencies into a period in $1/B$ set by the extremal cross-section, and the resistivity, the magnetization (through the grand potential) and the torque all inherit that period, each read through a different quantity.

## References

[1] T. Helm, [*Electronic Properties of Electron-Doped Cuprate Superconductors Probed by High-Field Magnetotransport*](https://www.wmi.badw.de/fileadmin/WMI/Publications/Helm%2CToni_Doktorarbeit_2013.pdf), PhD thesis, Technische Universität München (2013).

[2] L. Onsager, "Interpretation of the de Haas-van Alphen effect", *Philosophical Magazine* **43**, 1006 (1952).

[3] I. M. Lifshitz and A. M. Kosevich, "Theory of magnetic susceptibility in metals at low temperatures", *Soviet Physics JETP* **2**, 636 (1956).

[4] D. Shoenberg, *Magnetic Oscillations in Metals*, Cambridge University Press (1984).

[5] G. P. Mikitik and Yu. V. Sharlai, "Manifestation of Berry's phase in metal physics", *Physical Review Letters* **82**, 2147 (1999).

[6] L. Šmejkal, J. Sinova, and T. Jungwirth, "Beyond conventional ferromagnetism and antiferromagnetism: A phase with nonrelativistic spin and crystal rotation symmetry", *Physical Review X* **12**, 031042 (2022).

[7] L. Šmejkal, J. Sinova, and T. Jungwirth, "Emerging research landscape of altermagnetism", *Physical Review X* **12**, 040501 (2022).

[8] N. W. Ashcroft and N. D. Mermin, *Solid State Physics*, Saunders College Publishing (1976), Chapter 14.
