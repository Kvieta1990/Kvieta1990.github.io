---
layout: post
title: Magnetization measurements — Experimental procedures
subtitle: An illustrated guide to ZFC, FCC, FCW and field sweeps
tags: [physics]
author: Yuanpeng Zhang
comments: true
use_math: true
---

Say we cool a powder sample down to 2 K, apply a field of 100 Oe and measure the magnetization as we warm it up. We then repeat the experiment with just one change. This time we apply the 100 Oe field *before* cooling the sample.

At 40 K on the way up, we have exactly the same sample, temperature and applied field in both measurements. Should we expect to get the same magnetization?

This is the question behind two of the most common measurements we perform on a SQUID magnetometer or a vibrating sample magnetometer (VSM). Let's go through the experiment in the order we would run it, starting with the powder in the sample holder.

*Reading the figures.* All curves are schematic. The temperatures, fields and sample mass are examples. The different examples illustrate several possible materials. For fields quoted in tesla, we mean μ₀H.

## 1. Sample preparation

For a polycrystalline sample, we might start with 10–30 mg of powder, depending on the expected signal. Weigh the powder, load it into a low-background capsule and secure it with nonmagnetic packing. If the grains are free to rotate, the field can physically turn them during a sweep. We may then be measuring a change in grain orientation along with the magnetic response.

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/mount.svg" alt="Center the powder in the detection coils. In this example the powder sits below the middle of the capsule. Keep the packing and holder in the same positions when measuring the blank." style="width:100%">
<figcaption><strong>Figure 1.</strong> Center the powder in the detection coils. In this example the powder sits below the middle of the capsule. Keep the packing and holder in the same positions when measuring the blank.</figcaption>
</figure>

The magnetometer measures the component of the magnetic moment along its detection axis. For a weakly magnetic sample, measure a matching blank over the relevant field and temperature range. After subtracting the background, divide the moment by the sample volume to obtain volume magnetization, or by the sample mass to report specific magnetization in emu/g. For a loose powder, the volume occupied by the powder includes voids, so mass normalization is often the more straightforward choice.

## 2. Temperature sweeps

Suppose we expect magnetic ordering around 150 K. We start at 300 K, well above the transition, and use 2 K as the lowest temperature. For the first run, let's use 100 Oe (μ₀H = 10 mT) and a nominal sweep rate of 2 K/min.

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/sequence.svg" alt="Read from left to right. The first descent prepares the sample. Apply the field at the first 2 K turning point and leave it on for all three measurement sweeps. The dotted line marks 150 K." style="width:100%">
<figcaption><strong>Figure 2.</strong> Read from left to right. The first descent prepares the sample. Apply the field at the first 2 K turning point and leave it on for all three measurement sweeps. The dotted line marks 150 K.</figcaption>
</figure>

**Zero-field-cooled warming (ZFC).** Minimize the residual field and cool from 300 to 2 K in nominal zero field. Once the temperature is stable, apply 100 Oe. Let the field settle and record the magnetization as we warm from 2 to 300 K. The word *zero* describes the field during cooling. We measure in a finite field.

**Field-cooled cooling (FCC).** At 300 K, keep the 100 Oe field on. Record the magnetization as we cool back to 2 K. This time the field is already present as we pass through the ordering temperature.

**Field-cooled warming (FCW).** At 2 K, leave the field unchanged and record the magnetization while warming back to 300 K. We now have two warming curves that differ only in how we cooled the sample, provided we matched the rates and waiting times.

| Curve | Field during cooling | Record magnetization during |
|---|---|---|
| ZFC | Nominal zero | Warming at 100 Oe |
| FCC | 100 Oe | Cooling at 100 Oe |
| FCW | 100 Oe | Warming at 100 Oe |

A curve labeled simply “FC” could have been measured in either direction. That distinction matters when the transition itself occurs at different temperatures on cooling and warming.

## 3. Reading temperature curves

| Observation | What it can tell us |
|---|---|
| ZFC vs. FCW at the same temperature | Whether the sample retains a memory of the cooling field |
| FCC vs. FCW through a transition | Whether there is thermal hysteresis, possibly associated with a first-order transition |
| A peak in ZFC | Where to look for blocking, freezing or magnetic ordering |
| ZFC–FC splitting over a temperature range | Where pinning or slow relaxation may matter, including in frustrated magnets |

**ZFC vs. FCW — Does the cooling field matter?**

Let's go back to the measurement at 40 K. Consider a ferromagnet in which defects can pin domain walls. In zero field, domains pointing in different directions develop as we cool through the Curie temperature. By the time we apply 100 Oe at 2 K, many domain walls can hardly move.

If we apply the field at 300 K, domains magnetized along the field can grow at the expense of other domains while the walls are still mobile. Further cooling can pin the walls in this new arrangement.

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/history.svg" alt="At 40 K, read vertically between the two warming curves. The field is 100 Oe in both runs. More of the sample remains magnetized along the field after field cooling." style="width:100%">
<figcaption><strong>Figure 3.</strong> At 40 K, read vertically between the two warming curves. The field is 100 Oe in both runs. More of the sample remains magnetized along the field after field cooling.</figcaption>
</figure>

Let's put some numbers to the question we started with. Suppose the Curie temperature is 150 K. We repeat the two measurements on the same sample, starting each run at 300 K. We use the same warming rate and wait the same amount of time at 40 K before taking each reading. The numbers below are illustrative.

| Step | ZFC warming | FCW |
|---|---|---|
| Cool from 300 K to 2 K | Nominal zero field | 100 Oe |
| At 2 K | Apply 100 Oe | Leave 100 Oe on |
| Warm from 2 K to 40 K | 100 Oe | 100 Oe |
| Magnetization at 40 K | 20 emu/g | 80 emu/g |

How can the same sample give us such different readings? Imagine that the magnetization in each domain points either along or opposite to the field. For simplicity, take the saturation magnetization at 40 K to be 100 emu/g.

After zero-field cooling, suppose 60% of the sample volume is magnetized along the field by the time we reach 40 K. The other 40% contributes with the opposite sign. We measure

$$
M_{\mathrm{ZFC}}=(0.60-0.40)\times100=20\ \mathrm{emu/g}.
$$

After field cooling, suppose the corresponding fractions are 90% and 10%. We now measure

$$
M_{\mathrm{FCW}}=(0.90-0.10)\times100=80\ \mathrm{emu/g}.
$$

We can account for the entire difference simply by changing how much of the sample is magnetized in each direction. The two readings tell us that the sample retains a memory of the cooling field. Domain-wall pinning is one possible explanation for this memory.

**What exactly is irreversible?**

So far we have compared two preparations. Let's now follow the sample through a single temperature cycle and see what happens when we reverse the direction of the temperature sweep.

Start again with the ZFC run. Cool to 2 K in nominal zero field, apply 100 Oe and warm to 40 K. From here on, **leave the field at 100 Oe throughout the cycle**.

| Step | Temperature | Magnetization |
|---|---:|---:|
| Take the first reading on warming | 40 K | 20 emu/g |
| Continue warming | 120 K | 50 emu/g |
| Reverse the temperature sweep and cool back down | 40 K | 80 emu/g |

We have brought both the temperature and the applied field back to their initial values. **What failed to return to its initial value was the magnetization.** At 40 K we started with 20 emu/g and came back with 80 emu/g. This is a direct example of *magnetic irreversibility* on the timescale of our measurement.

What happened on the way around? As we warmed toward 120 K, some pinned domain walls became mobile. With the field still on, domains pointing along the field grew. Cooling back down made the walls harder to move again. It gave them no reason to move back to their original positions. They could now become pinned in a different arrangement.

We chose 120 K deliberately. It is below the Curie temperature of 150 K, so the sample remained ferromagnetically ordered throughout the cycle. In this example, warming to 120 K was enough to let the domains rearrange. The final reading happens to match the FCW value in the earlier table. A partial temperature cycle need not reproduce that value exactly.

**Since we left the field on, shouldn't we expect a different reading?**

The first time we cooled from 300 K to 2 K, the field was off. The second time we cooled from 120 K to 40 K, the field was on. So isn't it quite natural that we end up with a larger magnetization the second time?

For a ferromagnet with strongly pinned domain walls, that is exactly what we might expect. But look again at the **first** reading at 40 K. We had already switched on the 100 Oe field at 2 K and kept it on all the way up to 40 K. Why couldn't that same field produce 80 emu/g the first time we reached 40 K?

Let's compare two possible responses to exactly the same experiment. In one case, the domain walls can move readily enough for the sample to reach equilibrium at each temperature. In the other, the walls are pinned at low temperature. For illustration, suppose both samples would give 80 emu/g at 40 K if their domains could fully respond to the field.

| Step after applying 100 Oe at 2 K | Mobile walls, reversible response | Pinned walls, history-dependent response |
|---|---:|---:|
| Warm to 40 K | 80 emu/g | 20 emu/g |
| Continue warming to 120 K | 50 emu/g | 50 emu/g |
| Cool back to 40 K | 80 emu/g | 80 emu/g |

In the first case, the domains can already rearrange on our first visit to 40 K. Warming to 120 K and cooling back gives us the same reading we had before. In the second case, the field favors the same direction on both visits, but on the first visit many walls are trapped. Warming gives them enough thermal energy to move past some of the defects that pin them. When we return to 40 K, the walls are pinned again, now in different positions.

We kept the field on during the return trip in **both** cases. The difference is whether the sample could respond fully to that field on our first visit to 40 K.

For a simpler example, consider an ideal paramagnet whose moments reorient rapidly. We can cool in zero field and then apply 100 Oe at 40 K, or apply 100 Oe at 300 K and then cool to 40 K. In the weak-field regime, Curie's law gives the same equilibrium magnetization for both preparations,

$$
M_{\mathrm{eq}}(T,H)=\frac{CH}{T}.
$$

Once the moments have equilibrated, measuring the magnetization at 40 K tells us nothing about when we switched on the field. In the pinned ferromagnet, we could tell the two preparations apart from a single reading at 40 K.

This is the experimental meaning of *irreversibility* here. Reversing the temperature sweep fails to restore the original magnetization in the time available. We can still prepare the initial state again by heating above the Curie temperature and repeating the original zero-field cooling procedure.

**FCC vs. FCW — At what temperature does the transition occur?**

Now suppose the magnetization changes abruptly between a low-temperature phase with a large moment and a high-temperature phase with a small moment. Keep the field on throughout the experiment. On cooling, the magnetization rises sharply near 140 K. On warming, it stays large until about 150 K.

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/thermal.svg" alt="Use the same midpoint criterion on both branches. The horizontal distance between the crossings is 150 − 140 = 10 K. At 145 K the sample can be in different phases depending on the sweep direction." style="width:100%">
<figcaption><strong>Figure 4.</strong> Use the same midpoint criterion on both branches. The horizontal distance between the crossings is 150 − 140 = 10 K. At 145 K the sample can be in different phases depending on the sweep direction.</figcaption>
</figure>

At a first-order transition, forming a region of the new phase can cost energy because an interface has to be created. A phase can therefore persist beyond its equilibrium transition temperature. This gives a physical reason for thermal hysteresis.

There is also an experimental reason to check the sweep rate. If the sample temperature lags behind the thermometer, the apparent transition can shift in opposite directions on cooling and warming. Repeat the scan more slowly and allow the temperature to settle near the transition. A persistent separation warrants further tests, such as calorimetry for latent heat or diffraction for phase coexistence.

**A ZFC peak — Why does the magnetization first increase upon warming?**

Consider an assembly of weakly interacting, single-domain magnetic nanoparticles. At 2 K the particle moments can be trapped behind magnetic anisotropy barriers. Cooling in zero field leaves them pointing in different directions. When we switch on a weak field, very few can reorient during the measurement.

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/peak.svg" alt="The ZFC magnetization peaks near 70 K. Below the peak, warming allows more particle moments to respond to the field. Well above it, thermal fluctuations increasingly randomize their orientations." style="width:100%">
<figcaption><strong>Figure 5.</strong> The ZFC magnetization peaks near 70 K. Below the peak, warming allows more particle moments to respond to the field. Well above it, thermal fluctuations increasingly randomize their orientations.</figcaption>
</figure>

Two effects compete. At first, warming makes more moments mobile. Once most can respond, further warming reduces their average alignment in the weak field. The competition produces a maximum even though the magnetic order *within* each particle may survive to much higher temperatures. If we look at the pattern the other way round to go from high temperature to low temperature. The evolution will be the other way round. First, when the temperature is high, the thermal effect still dominates and the average effect accordingly dominates. As temperature lowers in this region, the average effects start to deteriate and the magnetization is enhanced. In another word, the energy gaining of moment lining up with the field wins over the thermal effect. As we further lower the temperature, the AFM ordering then dominates since the correlation or whatever factors accounting for the AFM ordering dominates. Then the system will become harder to be magnetinized due to the antiparallel arrangement of the moments.

In this example, blocking depends on how long we wait. A distribution of particle sizes also spreads out the barriers. The peak temperature need not equal a unique blocking temperature.  

**What freezes in a spin glass?** Imagine following the direction of each magnetic moment as we cool the sample. At high temperature, the directions fluctuate rapidly. As we cool, the moments rearrange more and more slowly. Eventually each moment tends to keep a preferred local direction over the time we observe it. Those directions still vary from site to site without forming a regular, repeating magnetic pattern. This is what we mean by *freezing*. Small fluctuations can persist.

How would that show up in a measurement? Apply a small alternating field and measure the part of the magnetization that oscillates in phase with it. Dividing that response by the field amplitude gives the in-phase AC susceptibility χ′. As we cool, χ′ can initially increase. Once the moments respond too slowly to follow the alternating field, χ′ falls. The relatively sharp maximum where the curve turns around is called a *cusp*.

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/cusp.svg" alt="Read from right to left on cooling. In this schematic spin glass, the maximum in χ′ moves from 20.0 K at 10 Hz to 20.6 K at 1,000 Hz. At higher frequency the moments have less time to respond during each cycle." style="width:100%">
<figcaption><strong>Figure 5a.</strong> Read from right to left on cooling. In this schematic spin glass, the maximum in χ′ moves from 20.0 K at 10 Hz to 20.6 K at 1,000 Hz. At higher frequency the moments have less time to respond during each cycle.</figcaption>
</figure>

A low-field ZFC warming curve can also show a peak near freezing. Figure 5 shows a different example, the blocking of nanoparticle moments. Both processes can produce frequency-dependent peaks, so a shift alone cannot identify a spin glass. An antiferromagnet can also show a maximum near its Néel temperature. If magnetic Bragg peaks appear on cooling through that temperature, they provide evidence for long-range magnetic order.

**ZFC–FC splitting — How far does the history dependence extend?**

The first comparison picked out one temperature. We can make the same comparison at every temperature by subtracting the two warming curves point by point.

**ΔM(T) = M<sub>FCW</sub>(T) − M<sub>ZFC</sub>(T)**

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/split.svg" alt="The blue curve is the vertical separation in Figure 3. The orange curve illustrates a second run at 500 Oe. Here the larger field reduces the separation and the curves merge at a lower temperature." style="width:100%">
<figcaption><strong>Figure 6.</strong> The blue curve is the vertical separation in Figure 3. The orange curve illustrates a second run at 500 Oe. Here the larger field reduces the separation and the curves merge at a lower temperature.</figcaption>
</figure>

In a pinned ferromagnet, a larger field may move walls that were immobile in the smaller field. In a frustrated magnet, competing interactions can leave many nearly degenerate spin arrangements, and the system may relax slowly between them. Either can give a finite ΔM.

**Does the moment keep changing at 40 K?** Let's repeat the ZFC measurement in Figure 3, this time pausing the warming ramp.

1. Cool from 300 K to 2 K in nominal zero field.
2. At 2 K, apply 100 Oe. Leave this field on for the rest of the measurement.
3. Warm from 2 K to 40 K. At 40 K, turn off the temperature ramp and let the sample stabilize at 40 K.
4. With the sample at 40 K and the field still at 100 Oe, record the magnetic moment every 10 seconds for 10 minutes.

We chose 40 K because the two curves in Figure 3 are well separated there. Suppose the moment is still increasing after five minutes, even though the temperature and field are stable. We would get different values at 40 K depending on whether we took the reading after 30 seconds or five minutes. This is why it is useful to record how long we waited. Check for instrumental drift before attributing the change to the sample.

**Does the sample have to lose ferromagnetic order before it loses this memory?** Let's compare the two full warming runs from our numerical example. At 40 K their magnetizations differ by 60 emu/g. Suppose the difference falls to 15 emu/g at 80 K and becomes too small to resolve at 100 K. From then on, both runs give the same magnetization within experimental uncertainty.

We would quote an irreversibility temperature of about 100 K for this field and measurement timescale. Between 100 and 150 K, the sample is still ferromagnetically ordered, yet we can no longer tell from its magnetization whether we cooled it in zero field or in 100 Oe. This explains how warming to 120 K could erase the difference between the two preparations without taking the sample through its Curie temperature.

**Where do the curves come together?** Imagine tracing both warming curves from low to high temperature. We can read two different temperatures from the same plot.

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/separation.svg" alt="In this separate example, the dashed ZFC curve reaches its maximum at 70 K. At 70 K the orange FCW curve still lies above it. The two curves come together around 90 K." style="width:100%">
<figcaption><strong>Figure 6a.</strong> In this separate example, the dashed ZFC curve reaches its maximum at 70 K. At 70 K the orange FCW curve still lies above it. The two curves come together around 90 K.</figcaption>
</figure>

To find the **peak temperature**, we only need the ZFC curve. To estimate the **irreversibility temperature**, we need both curves. Here we use the temperature on warming above which we can no longer resolve a difference between them. Equivalently, if we read the same plot from high to low temperature, this is where the curves first visibly separate.

Real data scatter. Suppose the standard uncertainty in the difference ΔM is 0.001 emu/g. We might count a separation as resolved only when its magnitude exceeds 0.003 emu/g for three consecutive points as we read from high to low temperature. A single difference of 0.002 emu/g would then be too small to count. This is one example of a rule we can report alongside the field and sweep rate so another reader can reproduce our estimate.

## 4. Field sweeps

In the 40 K → 120 K → 40 K cycle, we varied the temperature while holding the field fixed. We can ask the same question about the field. If we visit the same field twice, once while decreasing it and once while increasing it, do we measure the same magnetization? A difference between the two readings gives us the vertical separation between the branches of a magnetic hysteresis loop.

Now hold the temperature fixed and sweep the applied field. For a first measurement, cool in nominal zero field to 5 K and allow the temperature to stabilize.

1. Increase the field from 0 to +7 T. This gives the initial magnetization curve.
2. Decrease the field from +7 T through zero to −7 T. This gives the descending branch.
3. Increase the field from −7 T through zero to +7 T. This gives the ascending branch.

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/loop.svg" alt="Follow the dashed initial curve from the origin. Return along the blue branch and sweep back along the orange branch. The two horizontal-axis crossings give the switching fields. The marked vertical-axis intercept gives the positive remanence." style="width:100%">
<figcaption><strong>Figure 7.</strong> Follow the dashed initial curve from the origin. Return along the blue branch and sweep back along the orange branch. The two horizontal-axis crossings give the switching fields. The marked vertical-axis intercept gives the positive remanence.</figcaption>
</figure>

After positive saturation, the magnetization remaining at zero field is the **remanent magnetization** M<sub>r</sub>. Continue sweeping until the magnetization crosses zero at H<sub>c1</sub>. On the return sweep, the second crossing occurs at H<sub>c2</sub>. The coercive field is half the width of the loop.

**H<sub>c</sub> = (H<sub>c2</sub> − H<sub>c1</sub>)/2**

Use finer field steps around the crossings, especially for a soft ferromagnet. At high fields, check whether the magnetization actually levels off before reporting a saturation magnetization. An antiferromagnet may still have an appreciable slope dM/dH at 7 T.

## 5. Exchange-bias loops

Consider a ferromagnetic layer coupled to an antiferromagnetic layer. We measure the hysteresis of the ferromagnet. Some interfacial moments in the antiferromagnet can become pinned during cooling and favor one orientation of the ferromagnet through exchange coupling.

Start above the relevant blocking temperature, apply +1 T and cool to 5 K. Increase the field to +7 T and record the full loop. Warm above the blocking temperature to reset the sample, then repeat with −1 T. Include a zero-field-cooled loop as a reference.

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/bias.svg" alt="Enlarged central portion of two field-cooled loops. The dots mark the loop centers. In this example positive field cooling shifts the loop to the left, and reversing the cooling field reverses the shift." style="width:100%">
<figcaption><strong>Figure 8.</strong> Enlarged central portion of two field-cooled loops. The dots mark the loop centers. In this example positive field cooling shifts the loop to the left, and reversing the cooling field reverses the shift.</figcaption>
</figure>

Using the signed loop-center convention, the exchange bias field is

**H<sub>EB</sub> = (H<sub>c1</sub> + H<sub>c2</sub>)/2.**

For the blue loop, the crossings occur at −1.5 and +0.3 T. The center is −0.6 T and the half-width is 0.9 T. These two numbers describe different properties. The center tells us which direction is favored, while the half-width tells us how far apart the two reversals are.

Before assigning a shift to exchange bias, check for residual field and repeat with a larger sweep range where possible. Reversing the sweep before the ferromagnetic component has fully switched can produce an asymmetric minor loop.

## 6. Antiferromagnet measurement

Suppose we have synthesized a powder that we expect to be a conventional compensated antiferromagnet (AFM), with a Néel temperature of 150 K. We cool the sample from 300 K to 2 K in nominal zero field, apply 100 Oe at 2 K and record the magnetization as we warm back to 300 K.

What would we see if we repeated exactly the same experiment on a soft ferromagnet (FM) and a hard ferromagnet? To make the comparison easier, let's assume both ferromagnets have a Curie temperature of 150 K.

<figure markdown="0">
<img src="/assets/img/posts/magnetometry/ZFC_AFM_Soft_Hard_FM.svg" alt="ZFC warming at 100 Oe. The AFM powder has a small peak at 150 K. The soft FM has a large low-temperature response, while the hard FM rises on warming before the two FM curves merge and fall together." style="width:100%">
<figcaption><strong>Figure 9.</strong> Schematic ZFC warming curves for a conventional AFM powder (blue), a soft FM (orange) and a hard FM (dashed green). All three use the same magnetization units. The left panel uses a logarithmic vertical axis to show the large difference in response. The right panel shows the same curves from 180 to 300 K on a linear scale. The two FMs have identical paramagnetic properties in this example, so their curves overlap above 150 K.</figcaption>
</figure>

**What happens as we warm the three samples?**

**Conventional AFM.** At 2 K, the moments on the two sublattices cancel in zero field. When we apply 100 Oe, the component of the field perpendicular to the ordered moments can cant them slightly toward the field. This gives us a small but measurable magnetization.

In a powder, different grains present different angles between the field and the ordered moments. For randomly oriented grains of a uniaxial antiferromagnet in the linear response regime, the powder susceptibility is

$$
\chi_{\mathrm{powder}}=\frac{1}{3}\chi_{\parallel}+\frac{2}{3}\chi_{\perp}.
$$

Here the two susceptibilities describe the response to a field parallel and perpendicular to the ordered moments, respectively. In a simple collinear AFM, the parallel susceptibility increases as we warm toward the Néel temperature, while the perpendicular susceptibility changes relatively little. At fixed field, the powder magnetization therefore rises and reaches a maximum near 150 K in our example.

**Soft FM.** At 2 K, the moments within each magnetic domain are already aligned. The domains can point in different directions after zero-field cooling. Once we apply 100 Oe, domain walls move readily, allowing domains favorably aligned with the field to grow. We therefore measure a large magnetization almost immediately. In Figure 9 it changes little at first, then drops rapidly as the sample loses ferromagnetic order near 150 K.

**Hard FM.** The moments within each domain are also ordered at 2 K. In this sample, however, 100 Oe is too weak to move many of the pinned domain walls or reverse the magnetization of the grains. Contributions from differently oriented domains largely cancel, so we measure a small net moment.

As we warm the sample, thermal activation helps the moments overcome the barriers to reversal and the walls overcome pinning. The magnetization can therefore increase even though the field stays at 100 Oe. Closer to the Curie temperature, the magnetization within each domain decreases rapidly, and the measured moment falls.

The hard FM in Figure 9 catches up with the soft FM before the transition. Whether this happens depends on the applied field, the barriers to reversal and how long we wait at each temperature. **A maximum in a ZFC curve alone is insufficient to identify antiferromagnetic ordering.**

**If all three samples are paramagnetic above 150 K, why are their magnetizations different?**

Look at the right panel of Figure 9. At 200 K, all three samples have lost long-range magnetic order. If the moments are now randomly oriented, why is the magnetization of either FM still larger than that of the AFM?

First, we are still applying 100 Oe. In zero field, the average magnetization vanishes in all three paramagnets. During our measurement, the field gives the moments a slight preference for pointing along it.

Second, a moment can have no preferred direction in zero field and still have a preferred orientation **relative to its neighbors**. Imagine picking one moment that happens to point upward. In a simple FM, its neighbors are more likely to point upward as well. In a simple AFM, they are more likely to point downward. The whole group can fluctuate in direction while retaining these local correlations.

This matters because the applied field tries to align all the moments in the same direction. Ferromagnetic exchange assists that response, whereas antiferromagnetic exchange opposes it.

We can illustrate the difference with the Curie–Weiss law in the paramagnetic regime,

$$
M=\chi H,\qquad \chi=\frac{C}{T-\theta_{\mathrm{CW}}}.
$$

Let's use the same Curie constant $$C$$ for all three samples and take $$\theta_{\mathrm{CW}}=+150\ \mathrm{K}$$ for both FMs and $$-150\ \mathrm{K}$$ for the AFM. These are illustrative mean-field values. In real materials, the magnitude of the Weiss temperature can differ from the ordering temperature.

At 200 K, the same field gives

$$
M_{\mathrm{FM}}=\frac{CH}{200-150}=\frac{CH}{50},
\qquad
M_{\mathrm{AFM}}=\frac{CH}{200+150}=\frac{CH}{350}.
$$

The FM response is therefore seven times the AFM response in this example. At 300 K, the ratio has already fallen to three. When $$T\gg\vert\theta_{\mathrm{CW}}\vert$$, both approach the Curie law, $$M\approx CH/T$$. With equal Curie constants, their responses then become nearly identical.

The soft and hard FM curves overlap above 150 K because we gave them the same Curie constant and Weiss temperature. Two real ferromagnets with different compositions need not have the same paramagnetic response.

**Does the maximum of the blue curve give us the Néel temperature?**

In Figure 9, yes. We drew the blue curve for a simple antiferromagnet with a Néel temperature of 150 K and placed its maximum at 150 K. Now suppose we start from the other end. We measure a ZFC maximum at 150 K on an unknown powder. Have we established that long-range antiferromagnetic order sets in at 150 K?

To see why we need more information, let's keep the actual ordering temperature fixed at 150 K and change what contributes to the measured magnetization.

| Observation | Conventional AFM | AFM with additional blocking | AFM with strong short-range correlations |
|---|---|---|---|
| ZFC maximum | 150 K | 70 K | 200 K |
| ZFC–FCW splitting | No | Yes | No |
| Actual Néel temperature | 150 K | 150 K | 150 K |
| Does the ZFC maximum identify the Néel temperature? | Yes, in this model | No | No |

These are three illustrative examples. The temperatures in the table are chosen to make the comparison easy. The experimental papers discussed below report their own values.

**Case 1. The peak coincides with the onset of long-range order.** In our idealized AFM, the ZFC, FCC and FCW curves follow the same blue line across the **entire measured range**, including the ordered region below 150 K. The moments on the two sublattices can cant in response to the measuring field, and the same temperature and field give the same net moment regardless of how we got there. The sample has long-range order below 150 K, yet the three measurements show no detectable magnetic irreversibility.

A close experimental example is single-crystal **EuTiO₃**. [Midya and co-workers (Figure 1)](https://doi.org/10.1103/PhysRevB.93.094422) measured the susceptibility in 100 Oe and found no significant difference between ZFC and FC. The susceptibility peak at 5.6 K coincided with a sharp anomaly in the zero-field heat capacity. The heat-capacity measurement gives us an independent reason to associate that peak with the transition. The paper compares ZFC and FC, while our schematic assumes all three protocols overlap.

**Case 2. A lower-temperature process produces the largest peak.** Suppose our powder orders antiferromagnetically at 150 K but also contains magnetic clusters with uncompensated moments. As a first approximation we can write

$$
M_{\mathrm{measured}}(T)\approx M_{\mathrm{AFM}}(T)+M_{\mathrm{clusters}}(T).
$$

The AFM contribution can be quite small because the two sublattices nearly cancel. Even a small population of clusters can then dominate the low-field signal. In our example, we see a large ZFC peak at 70 K, the ZFC and FCW curves merge at 100 K, and a weaker feature common to both curves appears at 150 K. Picking the tallest peak would lead us to assign the ordering temperature 80 K too low.

An instructive example is **12 nm MnO nanoparticles**. Compare [Figures 2(a) and 4(b) of Sun and co-workers](https://doi.org/10.1103/PhysRevB.95.134427). At 100 mT, the ZFC magnetization peaked near 24 K and the ZFC and field-cooled curves separated around 40 K. The magnetization was nearly featureless around 118 K. Yet polarized neutron scattering showed that the antiferromagnetic (½ ½ ½) Bragg intensity disappeared between 100 and 140 K, consistent with the bulk Néel temperature near 118 K.

Two details matter here. The authors recorded the field-cooled curve **on cooling**, so the reported separation compares ZFC with FCC. Also, their field-dependent measurements ruled out simple superparamagnetic blocking alone. They proposed that fluctuations of the AFM core and coupling to a ferrimagnetic surface shell both contribute. This example shows just how far a low-temperature ZFC peak can lie below the ordering temperature, even when the magnetic transition itself is hard to see in magnetometry.

:::info
In case-2 here, apart from the AFM order, there is other types of magnetic effects such as the clustr. Therefore, when we lower the temperature, passing through the Neel temperature, the system still has some potential to, e.g., align those uncompensated clusters to further increase the magnetization as we lower the temperature. This will continue until the clustering effect is already completely taken care of and then we step into the regime where the magnetic correlation effect takes the main effect so that further lowering the temperature would lead to the magnetization decreasing.
:::

**Case 3. The susceptibility reaches a broad maximum before long-range order develops on cooling.** Imagine cooling a layered antiferromagnet. Neighboring moments within each layer begin to favor antiparallel arrangements while different regions and layers still lack a common long-range pattern. As these correlations strengthen, a uniform field finds it increasingly difficult to align the moments. The susceptibility can therefore start decreasing on cooling well before three-dimensional order sets in. In the table, the broad maximum occurs at 200 K and long-range order develops at 150 K.

In **MnPS₃**, [Petkov and Ren (Figure 4)](https://doi.org/10.1088/1361-648X/ac527a) reported a broad susceptibility maximum around 120 K, which they associated with short-range spin correlations. The steepest change in susceptibility occurred near 78 K. [Neutron diffraction and polarimetry by Ressouche and co-workers](https://arxiv.org/abs/1005.1550) place the onset of collinear antiferromagnetic order at 78 K. Here the position of the broad maximum would overestimate the ordering temperature by about 42 K. The published susceptibility curve illustrates the separation of these temperatures. The absence of ZFC–FCW splitting in the table is an assumption of our example.

**If the curves split, must the ZFC peak and the splitting occur at different temperatures?**

We can answer this by reading the curves in two ways. To find the peak temperature, follow the ZFC curve alone and locate its highest point. To find the irreversibility temperature, compare the two warming curves at each temperature and ask where their separation becomes too small to resolve. The two readings can coincide, but either can also be higher.

- If the ZFC curve reaches its maximum just as it joins the FCW curve, the two temperatures coincide within experimental resolution.
- If the ZFC curve turns downward while FCW still lies above it, the peak lies below the merging temperature. Figure 6a shows this at 70 and 90 K, respectively.
- If the curves merge at 80 K and then rise together to an AFM peak at 150 K, the peak lies above the merging temperature.

So even complete overlap of the three curves cannot, by itself, tell us which maximum marks the onset of long-range order. Cases 1 and 3 make that clear. **The peak tells us where the measured response is largest. The Néel temperature tells us where long-range antiferromagnetic order develops.**

**Which measurements would we run first?**

For our AFM powder, we can now use the temperature scans to locate the transition and the field sweeps to check for a small ferromagnetic contribution.

| Measurement | Example settings | What to look for |
|---|---|---|
| ZFC warming | 2–350 K at 100 Oe | Look for a cusp or kink that may mark the Néel temperature |
| ZFC vs. FCW | 2–350 K at 100 Oe | At the same temperature on warming, does the magnetization depend on the cooling field? |
| FCC vs. FCW | 2–350 K at 100 Oe | Does the transition occur at different temperatures on cooling and warming? |
| Low-field hysteresis loops | 2 K, ±1,000 Oe, with fine steps near zero | Weak hysteresis or a ferromagnetic contribution |
| Repeat temperature scans | 2–350 K at 1,000 Oe and 1 T | How the position and shape of the maximum change with field |
| Full field loops | ±7 T at 2, 50, 140 and 200 K | Changes in slope, curvature or field-induced transitions |
| Field-cooled loops if a shift appears | Cool separately in +1 and −1 T | Whether the loop shift reverses with the cooling field |

If all three curves overlap, any one of them can be used to locate the same features. Look for changes in slope as well as peaks, especially if the maximum is broad. If the assignment is ambiguous, compare the candidate temperature with a heat-capacity anomaly and follow the magnetic Bragg intensity through the transition by neutron diffraction.

**Why perform low-field measurements first?**

Suppose we first sweep the field up to 7 T and then set it back to zero. Magnetic flux can remain trapped in the superconducting magnet. Even when the instrument displays zero, the sample may still experience a small field.

For simplicity, suppose this residual field stays at +10 Oe throughout a subsequent low-field sweep. We then have

$$
H_{\mathrm{sample}}=H_{\mathrm{display}}+10\ \mathrm{Oe}.
$$

| Field displayed by the instrument | Actual field at the sample |
|---:|---:|
| −100 Oe | −90 Oe |
| −10 Oe | 0 Oe |
| 0 Oe | +10 Oe |
| +10 Oe | +20 Oe |
| +100 Oe | +110 Oe |

Now suppose a small ferromagnetic contribution gives us a symmetric hysteresis loop with zero crossings at actual fields of −20 and +20 Oe. To reach −20 Oe at the sample, we have to set the instrument to −30 Oe. To reach +20 Oe, we have to set it to +10 Oe.

If we calculate the loop center using the displayed fields, we obtain

$$
H_{\mathrm{EB}}^{\mathrm{apparent}}
=\frac{-30+10}{2}=-10\ \mathrm{Oe}.
$$

The loop appears shifted even though the sample has no exchange bias. The same residual field would also mean that our nominal zero-field cooling took place in +10 Oe.

This is why we run sensitive low-field measurements before large field sweeps whenever practical. Even before the first ZFC run, check the magnet's previous field history. If necessary, use the instrument's field-reset or compensation procedure and verify the residual field at the sample position.

**Why can the AFM give a nearly straight field sweep both below and above 150 K?**

At 5 K, a transverse field can cant the ordered sublattice moments. At 200 K, the field partially aligns fluctuating moments. In both cases, for sufficiently small fields, we can write

$$
M=\chi H,\qquad \chi=\frac{dM}{dH}.
$$

Both field sweeps can therefore look like straight lines through the origin. Compare their slopes. In the linear regime, the blue curve in Figure 9 traces how that slope changes with temperature, multiplied by the fixed measuring field of 100 Oe.

**What about an altermagnet?**

The blue curve in Figure 9 represents a conventional compensated AFM. A compensated collinear altermagnet (AM) can give a very similar curve. Both can show an anomaly near the Néel temperature, nearly linear low-field magnetization, negligible remanence and little separation between ZFC and FCW.

The distinction lies in how crystal symmetry relates the opposite-spin sublattices. In a conventional collinear AFM, a translation or inversion combined with spin reversal can relate them. In a collinear altermagnet, a crystal operation such as a rotation, possibly accompanied by a fractional translation, exchanges the opposite-spin sublattices. Neither a pure translation nor inversion exchanges them. This symmetry allows momentum-dependent spin splitting even without spin–orbit coupling.

**Bulk magnetization alone cannot establish altermagnetism.** Neutron diffraction can constrain the magnetic structure. We can then examine the symmetry of the refined structure and use electronic structure calculations and spin-resolved measurements to test the predicted spin splitting.

## Further reading

- Quantum Design, [Sample mounting considerations](https://qdusa.com/siteDocs/appNotes/1014-201.pdf) and [Absolute field correction using Pd](https://qdusa.com/siteDocs/appNotes/1500-021.pdf).
- [Magnetic characterization of coated zinc ferrite nanoparticles](https://pmc.ncbi.nlm.nih.gov/articles/PMC12854523/), an experimental example of ZFC and FC measurements.
- [Temperature and field hysteresis of the antiferromagnetic-to-ferromagnetic phase transition in epitaxial FeRh films](https://doi.org/10.1103/PhysRevB.72.214432). In FeRh the magnetization rises on warming through the transition, the opposite direction to the schematic in Figure 4.
