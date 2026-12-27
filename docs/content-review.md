# Physics Atlas curriculum review

The four-year course now has **192 lessons across 24 paths**. Each lesson includes a calculation, a second worked example and a practical question with a hint and a worked solution. The 24 programming projects include a runnable model, a graph, a table of results and a follow-up investigation.

## Four new investigations

The earlier course introduced sensor readings, waves, heat transfer and electric fields. This revision gives students a way to turn those ideas into a measurement or a simulation. Each new path has eight lessons, two interactive labs, a narrated film, a programming project and a debugging exercise.

| Year | What to investigate | A reference result to reproduce |
| --- | --- | --- |
| 1 · [Measurement & inference](https://dmoliveira.github.io/physics-atlas/#/path/21) | Fit the five calibration points. Raise the last reading by 10 mV and examine the residuals. | The inferred position at 55 mV falls from 25.00 to 23.64 cm. The sum of squared residuals rises from 14 to 74 mV². [Reproduce the fit](https://dmoliveira.github.io/physics-atlas/#/project/21?part=solution&run=10) |
| 2 · [Alternating current](https://dmoliveira.github.io/physics-atlas/#/path/22) | Drive a 10 mH coil, 10 µF capacitor and 20 Ω resistor in series with 5 V RMS. Find peak current and the half-power points. | The peak is 0.250 A at 503.29 Hz. At 368.70 and 687.01 Hz the current is about 0.177 A and the resistor absorbs half its peak power. [Sweep the circuit](https://dmoliveira.github.io/physics-atlas/#/project/22?part=solution&run=20) |
| 3 · [Diffusion & heat flow](https://dmoliveira.github.io/physics-atlas/#/path/23) | Hold the ends of a 40 mm rod at ambient temperature. Compare numerical and exact cooling after 40 s using a 0.1 s time step. | With 4 mm spacing the signed centre error is +0.10309 K. With 1 mm spacing it is −0.01060 K. At 1 mm the explicit update requires a step of at most 0.125 s. [Plot the error](https://dmoliveira.github.io/physics-atlas/#/project/23?part=solution&run=1&column=3) |
| 4 · [Electromagnetic waves & lines](https://dmoliveira.github.io/physics-atlas/#/path/24) | Launch a 1 V pulse down a lossless 50 Ω cable. Compare a 25 Ω load to a 100 Ω load, then match the termination. | The first two cases return −⅓ V and +⅓ V at 300 ns. Both return one ninth of the incident power. A 50 Ω load gives zero echo. [Compare the pulses](https://dmoliveira.github.io/physics-atlas/#/compare/48) |

## Review of earlier lessons

The previous review covered 160 lessons. For each, the introduction, formula, worked calculation, notes, three-step example, concept check and application were read together. The diagrams, experiments and code were checked against the physical assumptions in the text.

This pass added 17 links between related lessons. Students can work back to a prerequisite or follow the same idea into another field. The [sensor data workshop](https://dmoliveira.github.io/physics-atlas/#/workshop/sensor-data) connects repeated readings to calibration and diffusion. The [AC workshop](https://dmoliveira.github.io/physics-atlas/#/workshop/ac-signals) connects phase, power, field strength and cable reflections.

## Corrections and clarifications

| Topic | What changed | Try it |
| --- | --- | --- |
| Clock errors | A shared 10 ms offset leaves a 30 ms interval unchanged. A clock running 1% fast reports 30.3 ms for the same interval. | [Uncertainty in a difference](https://dmoliveira.github.io/physics-atlas/#/lesson/measurement-error) |
| Ramps | The acceleration g sin θ applies to a frictionless slide. A rolling wheel also gains rotational energy and its acceleration depends on the moment of inertia. | [Forces on a ramp](https://dmoliveira.github.io/physics-atlas/#/lesson/incline) |
| Random walks | A walker steps 0.5 mm every 0.01 s. The equivalent diffusion coefficient is 12.5 mm²/s. Both models give an RMS displacement of 15 mm after nine seconds. | [Random steps](https://dmoliveira.github.io/physics-atlas/#/lesson/diffusion) · [The spread of a pulse](https://dmoliveira.github.io/physics-atlas/#/lesson/diffusion-width) |
| Resonance | The displacement peak of a lightly damped oscillator occurs below the natural frequency. The velocity peaks at the natural frequency. The corresponding quantities in a series circuit are charge and current. | [Oscillations](https://dmoliveira.github.io/physics-atlas/#/lesson/resonance) · [Series resonance](https://dmoliveira.github.io/physics-atlas/#/lesson/series-resonance) |
| AC power | In-phase voltage and current give nonnegative instantaneous power. A phase difference can return energy to the source during part of a cycle. The wiring exercise now specifies voltage and real power at the load. | [Power factor](https://dmoliveira.github.io/physics-atlas/#/lesson/power-factor) · [Heating the wires](https://dmoliveira.github.io/physics-atlas/#/lesson/ac-power?part=context) |
| Measurement | The same ruler spans a different number of pixels at a different distance from the camera. The challenge asks for the resulting bias before giving the corrected travel. | [Camera calibration](https://dmoliveira.github.io/physics-atlas/#/lesson/units?part=context) |
| Launches | The equal-range argument specifies equal speed, level landing and negligible drag. The numerical project separates the effect of the time step from the physical model. | [Launch convergence](https://dmoliveira.github.io/physics-atlas/#/project/1?part=solution&run=120&column=3) |
| Sampling | The alias is the distance from the input frequency to the nearest integer multiple of the sampling rate. This also works past one sampling interval. | [Identical samples at 300 and 700 Hz](https://dmoliveira.github.io/physics-atlas/#/lesson/sampling?part=context) |
| Magnetic forces | Magnitude uses the transverse velocity and the absolute charge. The sign of the charge determines the direction of rotation. | [Reverse the particle charge](https://dmoliveira.github.io/physics-atlas/#/project/5?part=solution&run=-1) |
| Amplifiers | The resistor divider keeps its ratio when the output clips. The closed-loop gain expression applies in the linear region. | [Saturation threshold](https://dmoliveira.github.io/physics-atlas/#/lesson/amplifier?part=context) |
| Thermal models | The examples distinguish temperature differences from absolute readings. The heating model states its ambient temperature assumption and compares numerical and exact rises. | [Heating error](https://dmoliveira.github.io/physics-atlas/#/project/7?part=solution&column=3) |
| Navigation | A constant heading offset rotates a closed square. An error at every turn changes successive directions and can leave a gap. | [Heading errors](https://dmoliveira.github.io/physics-atlas/#/lesson/pose?part=context) |
| Light clocks | A full tick starts and ends at the same mirror in the clock frame. The lab, figure, film, captions and workbook now show both legs of the journey. The application distinguishes emission times from arrival times. | [Clock film](https://dmoliveira.github.io/physics-atlas/#/film/12) · [Arrival times](https://dmoliveira.github.io/physics-atlas/#/lesson/dilation?part=context) |
| Spectral peaks | The wavelength and frequency plots use different densities. The worked calculation makes the conversion between peak coordinates explicit. | [Blackbody peaks](https://dmoliveira.github.io/physics-atlas/#/lesson/wien?part=context) |

## How to reproduce the checks

- Run `npm test`. The [numerical references](../tests/answers.test.js) check 64 variants for each of 192 lessons. The [application answers](../tests/applications.test.js) use the requested units. The [lesson controls](../tests/guides.test.js) check the order of the labelled starting values. The [project tests](../tests/solutions.test.js) check physical invariants, data and standalone programs.
- Run `npm run build` and `npm run test:figures`. Check all 12,288 diagram settings. Use `npm run test:browser` to try the questions and run the project models, and `npm run test:accessibility` for phone and desktop scans.
- Use `ATLAS_PLAY=1 npm run test:offline` for a disconnected browser tour with playback. The course uses local storage and accepts the earlier backup format. New year and course sets include an edition number. Older links retain their original questions, order and first scores. Project links include the setting and column to plot.
- Run `python3 scripts/check-media.py` to decode the audio and video. The media library has 192 spoken introductions, 48 clips and 28 films with timed captions. Run `npm run test:media` to test playback. The four student workbooks and their answer keys each have 19 pages. The tests check the links to every question, project and lab target.

## Reference reading

- Repeated measurements and least-squares fitting supply the basis for the sensor project. [NIST, Standard uncertainty](https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-3-type-evaluation-standard-uncertainty) · [NIST, Least squares](https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd431.htm)
- Rolling motion combines translation and rotation. [OpenStax, Rolling Motion](https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion)
- The phasor construction uses the current as the reference direction. [MIT, Series RLC circuits](https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/presentati_w13d2.pdf#page=19) · [OpenStax, AC power](https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit)
- The random walk and the heat solver use the same one-dimensional relation between time and spreading. [MIT, Random walks and diffusion](https://ocw.mit.edu/courses/9-40-introduction-to-neural-computation-spring-2018/6b1b693b91378b6fa15da16eee7621d4_MIT9_40S18_Lec01.pdf#page=30) · [UMBC, Finite differences](https://userpages.umbc.edu/~rostamia/cbook/fd1/finite-differences.pdf)
- The line model follows a single return to a matched source. [MIT, Transmission lines](https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/MIT6_013S09_chap07.pdf) · [Portland State University, Time-domain reflectometry](https://web.cecs.pdx.edu/~tymerski/ece331/Lab2_TDR_331.pdf)

- The light-clock treatment uses a round trip between the mirrors. [OpenStax, Time Dilation](https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation)
- The oscillator and charging examples use the steady forced response and the exponential response to a voltage step. [OpenStax, Forced Oscillations](https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations) · [OpenStax, RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits)
- The fluid exercise starts with continuity and the lossless pressure relation, then introduces a specified loss coefficient. [OpenStax, Fluid Dynamics](https://openstax.org/books/university-physics-volume-1/pages/14-5-fluid-dynamics)
- The discussion of a fully extended arm uses the directions available to the end effector. [Modern Robotics, Singularities](https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-3-singularities/)
- The frequency and wavelength forms of Wien’s law have separate constants. [NIST, CODATA values](https://physics.nist.gov/cuu/Constants/Table/allascii.txt)
- The light curve is a synthetic exercise with a uniform stellar disk and five complete crossings. [NASA, What’s a transit?](https://science.nasa.gov/exoplanets/whats-a-transit/)
