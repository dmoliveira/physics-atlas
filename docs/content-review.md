# Physics Atlas curriculum review

This review covers the 160 lessons in the four-year course. For each lesson, the introduction, formula, worked calculation, teaching notes, three-step example, concept check and application were read together. The review also checked whether the associated graphs, experiments and code used the same physical assumptions.

The course now has three worked problems per lesson. The third one starts with an open question and asks for a number in a stated unit. It includes a starting hint, a calculation and an interpretation. A student can try it in the lesson or in an application set. Each of the 20 path projects also has a complete JavaScript model, a graph, a table of results and a follow-up investigation.

## Corrections and clarifications

| Topic | What changed | Try it |
| --- | --- | --- |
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

- Run `npm test`. The [numerical references](../tests/answers.test.js) check 64 variants for each of 160 lessons. The [application answers](../tests/applications.test.js) use the requested units. The [lesson controls](../tests/guides.test.js) check the order of the labelled starting values. The [project tests](../tests/solutions.test.js) check physical invariants, data and standalone programs.
- Run `npm run build` and `npm run test:figures`. Check all 10,240 diagram settings. Use `npm run test:browser` to try the questions and run the project models, and `npm run test:accessibility` for phone and desktop scans.
- Use `ATLAS_PLAY=1 npm run test:offline` for a disconnected browser tour with playback. The course uses local storage and accepts the earlier backup format. Set links contain the question selection and number. Project links contain the model setting and the column to plot.
- Run `python3 scripts/check-media.py` to decode the audio and video. The revision updates 28 introductions, the light-clock clip, the associated film and its timed captions. The four student workbooks and their answer keys were regenerated from the source questions. Representative pages were inspected at print scale.

## Reference reading

- The light-clock treatment uses a round trip between the mirrors. [OpenStax, Time Dilation](https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation)
- The oscillator and charging examples use the steady forced response and the exponential response to a voltage step. [OpenStax, Forced Oscillations](https://openstax.org/books/university-physics-volume-1/pages/15-6-forced-oscillations) · [OpenStax, RC Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits)
- The fluid exercise starts with continuity and the lossless pressure relation, then introduces a specified loss coefficient. [OpenStax, Fluid Dynamics](https://openstax.org/books/university-physics-volume-1/pages/14-5-fluid-dynamics)
- The discussion of a fully extended arm uses the directions available to the end effector. [Modern Robotics, Singularities](https://modernrobotics.northwestern.edu/nu-gm-book-resource/5-3-singularities/)
- The frequency and wavelength forms of Wien’s law have separate constants. [NIST, CODATA values](https://physics.nist.gov/cuu/Constants/Table/allascii.txt)
- The light curve is a synthetic exercise with a uniform stellar disk and five complete crossings. [NASA, What’s a transit?](https://science.nasa.gov/exoplanets/whats-a-transit/)
