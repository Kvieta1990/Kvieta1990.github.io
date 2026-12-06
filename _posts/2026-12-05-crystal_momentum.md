---
layout: post
title: Crystal Momentum
subtitle:
tags: [physics]
author: Yuanpeng Zhang
comments: true
use_math: true
---

In the earlier post about Bloch's theorem (see [here](../2026-09-21-bloch_band/)), electrons in a crystal are labeled with a wave vector $$k$$, and it is often said that the crystal momentum $$\hbar k$$ is conserved -- but only up to a reciprocal lattice vector $$G$$. For free electrons, the statement that the momentum $$\hbar k$$ is conserved is straightforward to understand -- the momentum is attached to the electron and stays with it. For electrons in a crystal, though, it is not that obvious what is conserved and what is attached to what. In this post, I will put down some notes about where the crystal momentum comes from, following the connection between symmetry and conservation. For simplicity, everything will be discussed in 1D.

## Conserved quantity

First, what do we mean by a quantity being conserved in quantum mechanics? In the Heisenberg picture, an operator evolves with time as $$\hat{A}_H(t) = \hat{U}^\dagger(t)\,\hat{A}\,\hat{U}(t)$$, where $$\hat{U}(t) = e^{-i\hat{H}t/\hbar}$$ is the time evolution operator. Taking the time derivative, we have,

$$
\frac{d\hat{A}_H}{dt} = \frac{i}{\hbar}\big[\hat{H}, \hat{A}_H\big]
$$

assuming $$\hat{A}$$ does not depend explicitly on time. So if $$\hat{A}$$ commutes with the Hamiltonian, i.e., $$[\hat{H}, \hat{A}] = 0$$, it does not change with time and we say $$\hat{A}$$ is conserved.

There is another way to look at it, which will be more useful for the discussion below. If $$[\hat{H}, \hat{A}] = 0$$, then $$\hat{A}$$ also commutes with $$\hat{U}(t)$$. Suppose at $$t = 0$$ the state $$\psi$$ is an eigen state of $$\hat{A}$$, with $$\hat{A}\psi = \lambda\psi$$. At a later time $$t$$, we have,

$$
\hat{A}\,\psi(t) = \hat{A}\,\hat{U}(t)\,\psi = \hat{U}(t)\,\hat{A}\,\psi = \lambda\,\hat{U}(t)\,\psi = \lambda\,\psi(t)
$$

meaning that the state stays as an eigen state of $$\hat{A}$$, with the *same* eigen value. In another word, the eigen value $$\lambda$$ is a label attached to the state which never changes with time -- a good quantum number.

## Translation operator

Now let's define the translation operator $$\hat{T}(a)$$, which shifts a wave function by a distance $$a$$,

$$
\hat{T}(a)\,\psi(x) = \psi(x - a)
$$

Taking a plane wave $$\psi_k(x) = e^{ikx}$$ and shifting it, we have,

$$
\hat{T}(a)\,\psi_k(x) = e^{ik(x-a)} = e^{-ika}\,\psi_k(x)
$$

So the plane wave is an eigen state of $$\hat{T}(a)$$, with the eigen value $$\lambda(a) = e^{-ika}$$. In fact, the form of the eigen value is quite general and not limited to plane waves. Since $$\hat{T}$$ just shifts the wave without changing its normalization, it is unitary and its eigen values have modulus 1, i.e., $$\lambda(a) = e^{i\theta(a)}$$ -- a pure phase. Also, two shifts in a row should be the same as one combined shift, $$\hat{T}(a_1)\hat{T}(a_2) = \hat{T}(a_1 + a_2)$$, and therefore the phases should add up,

$$
\theta(a_1) + \theta(a_2) = \theta(a_1 + a_2)
$$

which forces $$\theta$$ to be linear in $$a$$. Writing $$\theta(a) = -ka$$, we come back to $$\lambda(a) = e^{-ika}$$, with $$k$$ being some number labeling the eigen state. It should be noted that $$\hat{T}$$ is unitary but not Hermitian, so it is not an observable in the usual sense -- what it gives us is a phase, which serves as a label of the state.

Next, we want to see how $$\hat{T}$$ is connected to the momentum. Taylor expanding $$\psi(x - a)$$, we have,

$$
\psi(x - a) = \sum_{n=0}^{\infty}\frac{(-a)^n}{n!}\frac{d^n\psi}{dx^n} = e^{-a\,d/dx}\,\psi(x)
$$

With $$\hat{p} = -i\hbar\,d/dx$$, we have $$d/dx = i\hat{p}/\hbar$$, and therefore,

$$
\hat{T}(a) = e^{-ia\hat{p}/\hbar}
$$

For an infinitesimal shift, $$\hat{T}(\delta a) \approx 1 - \frac{i\,\delta a}{\hbar}\,\hat{p}$$. This is what we mean when saying that momentum is the *generator* of translation -- it is the momentum operator that produces the infinitesimal shift. In fact, in quantum mechanics, momentum can be understood as being defined as the generator of translation, with $$\hbar$$ converting the wave number (inverse length) into the momentum unit.

## Free electrons

For free electrons, $$\hat{H} = \hat{p}^2/2m$$. Since $$\hat{T}(a)$$ is a function of $$\hat{p}$$, it commutes with $$\hat{H}$$ for any $$a$$,

$$
[\hat{H}, \hat{T}(a)] = 0, \quad \forall\, a
$$

This is just the mathematical statement of space being uniform -- shifting the whole system does not change anything, energy included. Physically, it does not matter whether we first shift the electron and then let time run, or first let time run and then shift -- we end up with the same thing. Since $$\hat{T}(a)$$ and $$\hat{H}$$ commute, they share the same eigen states, which are the plane waves $$e^{ikx}$$ with the energy $$\hbar^2k^2/2m$$. Following the discussion above, the eigen value $$\lambda(a) = e^{-ika}$$ is then conserved. The important thing here is that this holds for *every* $$a$$ -- 1 nm, 0.001 nm, or whatever shift. Each $$a$$ comes with its own eigen value, and every single one of them stays the same with time.

Since $$\hat{T}(a) = e^{-ia\hat{p}/\hbar}$$, we can get the momentum operator back by taking the derivative with respect to $$a$$ at $$a = 0$$,

$$
i\hbar\,\frac{d\hat{T}}{da}\bigg|_{a=0} = \hat{p}
$$

This is nothing but the natural result of the relation between $$\hat{T}$$ and $$\hat{p}$$ -- the derivative pulls the generator out of the exponential. Applying both sides to the eigen state $$\psi_k$$, $$\hat{T}$$ on the left becomes just the number $$\lambda(a)$$, and we have,

$$
i\hbar\,\frac{d\lambda}{da}\bigg|_{a=0} = i\hbar\,(-ik) = \hbar k
$$

So the momentum eigen value is given by the slope of the phase $$\lambda(a)$$ at the origin, and it turns out to be $$\hbar k$$. Given that $$\lambda(a)$$ is conserved for all $$a$$, its slope is conserved as well. This means $$k$$ is directly connected to the momentum of the electron, and it is a good quantum number, i.e., conserved. Equivalently, knowing $$e^{-ika}$$ for all $$a$$ pins down $$k$$ uniquely -- if $$e^{-ika} = e^{-ik'a}$$ for all $$a$$, then $$k = k'$$.

The important prerequisite here for the derivative calculation is that the eigen value is conserved for *any* $$a$$, at least for arbitrarily small $$a$$ around $$0$$ -- otherwise, there is no way to take the derivative. If this condition is broken, $$k$$ will no longer be a good quantum number in the sense discussed here. This is exactly what happens in a crystal. In fact, once a potential is introduced, $$\hat{H} = \hat{p}^2/2m + V(\hat{x})$$, we have $$[\hat{H}, \hat{p}] = i\hbar\,V'(\hat{x})$$, which vanishes only when $$V$$ is constant everywhere -- uniform space with no force.

## Crystal

In a crystal, the potential is periodic, $$V(x + R) = V(x)$$, where $$R = na_0$$ ($$n = \cdots, -1, 0, 1, \cdots$$) are the lattice point positions and $$a_0$$ is the lattice constant. Accordingly, $$\hat{T}(a)$$ commutes with $$\hat{H}$$ only when the shift $$a$$ equals one of the lattice point positions,

$$
[\hat{H}, \hat{T}(R)] = 0, \quad R = na_0
$$

We still have the same eigen value formulation as before -- the eigen states of $$\hat{H}$$ can be chosen to be eigen states of all the $$\hat{T}(R)$$,

$$
\hat{T}(R)\,\psi_k(x) = \psi_k(x - R) = e^{-ikR}\,\psi_k(x)
$$

which is nothing but Bloch's theorem. It is just that now the eigen value is only conserved for $$a$$ equal to the lattice point positions. For a shift of, e.g., half a lattice constant, the crystal does not look the same and nothing is conserved.

In this case, we can no longer calculate the derivative as before -- there is no such thing as a tiny shift, and we only know the eigen values at discrete points of $$a$$, from which the slope at $$a = 0$$ cannot be obtained. Therefore, the single electron momentum is no longer conserved, as derived from the eigen value of $$\hat{T}$$. This makes sense physically -- the electron keeps being pushed around by the periodic potential of the ions.

## $$k$$ versus $$k + G$$

Starting from the eigen value expression, let's see what happens if we replace $$k$$ with $$k + G$$, where $$G = 2\pi m/a_0$$ ($$m$$ being integer) is a reciprocal lattice vector,

$$
e^{-i(k+G)R} = e^{-ikR}\,e^{-iGR} = e^{-ikR}\,e^{-i2\pi mn} = e^{-ikR}
$$

So if $$k$$ is a label for electrons, $$k + G$$ will be the same label for electrons as well. For sure, $$k$$ and $$k + G$$ are different -- $$e^{ikx}$$ and $$e^{i(k+G)x}$$ are different plane waves with different momenta. But from the perspective of the $$\hat{T}$$ eigen value, which is the conserved quantity, $$k$$ and $$k + G$$ do not make any difference. The reason is that the positions are no longer continuous -- only the lattice point positions matter. For example, if we take two neighbouring lattice points, a wave with half a wavelength fitting between them ($$k = \pi/a_0$$) picks up a phase of $$\pi$$ going from one point to the other. Another wave with one and a half wavelengths fitting between them ($$k + G = 3\pi/a_0$$) picks up $$3\pi$$, which is just $$\pi$$ plus a full turn. In terms of the phase difference between the two lattice points, there is no difference between the two.

<p align='center'>
<a href="/assets/img/posts/k_kG_phase.png" target="_blank">
<img src="/assets/img/posts/k_kG_phase.png"
style="border:none;"
width="800"
alt="k_kG_phase"
title="k_kG_phase" />
</a>
</p>

Shown in the figure above is the real part of the two waves. On the top, we have the example as discussed above -- the half wave (blue) and the one and a half wave (orange) per cell. On the bottom, a more general case is presented, with $$k = 0.2\,G$$ and $$k + G = 1.2\,G$$. In both cases, the two waves look totally different in between the lattice points, but they go through exactly the same values at the lattice points (the black dots). Whatever happens in between the lattice points is invisible to $$\hat{T}(R)$$. This is the same as the aliasing in signal sampling -- a wave sampled on a grid with the spacing $$a_0$$ cannot be distinguished from another one with the wave number different by $$2\pi/a_0$$. Or, the phase is just like an angle, which is only defined up to a full turn -- $$370^\circ$$ is the same as $$10^\circ$$. This is the reason why $$k$$ is only defined modulo $$G$$.

Since any of $$k$$, $$k \pm G$$, $$k \pm 2G$$, $$\cdots$$ could be used to name the label, by convention, we pick the one within $$[-\pi/a_0, \pi/a_0]$$, i.e., $$[-G/2, G/2]$$ with $$G = 2\pi/a_0$$. This range is the first Brillouin zone, and choosing $$k$$ inside the first zone just means removing all the $$G$$'s from it.

## One electron, many $$k$$

For a free electron, it is a single plane wave $$e^{ikx}$$ with a definite momentum $$\hbar k$$. For an electron in a crystal, it is no longer attached with a single $$k$$ component at a time. Instead, a lot of components contribute, and the Bloch electron is a *mixture* of plane waves,

$$
\psi_k(x) = \sum_{m} c_m\, e^{i(k + mG)x}, \qquad G = \frac{2\pi}{a_0}
$$

The reason is that the periodic potential can be Fourier expanded with only the $$G$$ components, $$V(x) = \sum_m V_m\, e^{imGx}$$. Acting on a plane wave $$e^{ikx}$$, it can only produce plane waves $$e^{i(k + mG)x}$$. In another word, the periodic potential can only couple plane waves different by multiples of $$G$$ -- it trades kicks of $$\hbar G$$ with the electron. Accordingly, the electron does not have one single momentum. It has a bit of $$\hbar k$$, a bit of $$\hbar(k + G)$$, a bit of $$\hbar(k + 2G)$$, and so on. It can be checked easily that every component gives exactly the same eigen value $$e^{-ikR}$$ under $$\hat{T}(R)$$, which is consistent with the discussion above.

A simple number example may help. Taking the units where $$G = 10$$, suppose the electron contains components with $$k$$ values $$3, 13, 23, \cdots$$ and $$-7, -17, \cdots$$. Every one of them is $$3$$ plus some multiple of $$10$$. If we strip off the tens, every component gives the same leftover, $$3$$ -- this leftover is the label attached to the electron, and we call it the $$k$$ of the electron. The crystal can move weight from $$3$$ to $$13$$, or from $$13$$ to $$23$$, or from $$3$$ to $$-7$$, but starting from $$3$$, it can never create a component at $$4$$ or $$5$$ since those are not reachable in steps of $$10$$. So the leftover stays as $$3$$, and this is what we mean by the crystal momentum being conserved. Also, picking the name between $$-5$$ and $$5$$ is exactly the first Brillouin zone convention mentioned above.

## Momentum transfer

The crystal as a whole has its own ordinary momentum $$P$$, just like any heavy object. $$G$$ is not a stored quantity but the *unit* of momentum transfer between the electron (or whatever particle) and the crystal. Whenever a kick of $$\hbar G$$ goes to the particle, the crystal recoils by $$-\hbar G$$. The total ordinary momentum of the particle plus the crystal is exactly conserved, since the universe as a whole is still uniform for any shift $$a$$. However, the crystal is so heavy that the recoil is invisible -- the associated recoil energy $$(\hbar G)^2/2M$$, with $$M$$ the mass of the whole crystal, is negligible. So we usually ignore the crystal side of the bookkeeping, and once we do that, the momentum of the particle seems to be conserved only up to $$G$$.

An everyday version of this is a ball bouncing off a wall. The momentum of the ball changes and the wall takes up the difference. Nobody would say the momentum of the wall is conserved -- what is conserved is the total, and the wall is just where the missing momentum goes. The crystal is a special wall in one way -- it only accepts kicks of fixed sizes, $$\hbar G$$.

Neutron diffraction is a direct example of this. A neutron comes in with the wave vector $$k_i$$ and goes out with $$k_f$$. The bookkeeping goes as follows,

| | Neutron | Crystal | Total |
|---|---|---|---|
| Before | $$\hbar k_i$$ | $$P$$ | $$\hbar k_i + P$$ |
| After | $$\hbar k_f$$ | $$P + \hbar G$$ | $$\hbar k_f + P + \hbar G$$ |

The totals match when $$k_i - k_f = G$$, which is nothing but the Bragg condition. If the momentum of the neutron had to be conserved by itself, it could never change direction. The crystal can supply a kick of $$G$$, but only that, and this is why we see sharp peaks only at the reciprocal lattice points. Following the same logic, for one-phonon scattering we have $$Q = G + q$$, and for collisions between electrons (or phonons) in a crystal, we have $$k_1 + k_2 = k_3 + k_4 + G$$, where the processes with $$G \neq 0$$ are the so-called Umklapp scattering.

Several things to note here,

- For electrons in a crystal, what is attached to the electron is still $$k$$, just as for free electrons. The only difference is that $$k$$ and $$k + G$$ count as the same label, and by convention we name it within the first Brillouin zone.

- $$G$$ is not conserved and not attached to anything -- it is the unit of momentum exchange between the particle and the crystal.

- The total ordinary momentum, particle plus crystal, is still exactly conserved.

- The same logic applies to other discrete symmetries. For example, for a mirror symmetric potential, the parity operator has no generator to derive a continuous quantity from, and the conserved label is just its eigen value, $$+1$$ (even) or $$-1$$ (odd).

## References

[1] J. J. Sakurai and J. Napolitano, *Modern Quantum Mechanics* -- see the section on translation and momentum as the generator of translation.

[2] N. W. Ashcroft and N. D. Mermin, *Solid State Physics* -- see Chapter 8 for Bloch's theorem and the discussion about crystal momentum.