import * as M from "./models.js";

export function investigations(lab) {
  return [
    lab(
      "Repeated measurements",
      "u = σ/√n,  RMS error = √(u² + b²)",
      [
        ["Readings", "samples", 1, 100, 1, 16],
        ["Random spread", "mm", 0.5, 5, 0.5, 2],
      ],
      (count, sigma) => {
        const { error, bias, rms } = M.repeatability(count, sigma);
        return {
          "Standard error (mm)": error,
          "Bias (mm)": bias,
          "RMS error (mm)": rms,
        };
      },
      [
        [1, 2, "One reading has a spread of two millimetres."],
        [16, 2, "Sixteen readings cut the random spread by four."],
        [100, 2, "The mean sharpens around the same biased value."],
      ],
      "A gauge reads 0.5 mm too high on average. Independent errors follow a normal distribution. The blue curve describes one reading and the mint curve describes the mean. Both centres stay 0.5 mm from the truth. Each highlighted band spans one standard deviation on either side of its centre. The animation samples the two distributions.",
    ),
    lab(
      "Fitting a calibration line",
      "y = mx + b,  x = (y − b)/m",
      [
        ["Last reading shift", "mV", -15, 15, 1, 5],
        ["New signal", "mV", 30, 75, 1, 55],
      ],
      (shift, signal) => {
        const { slope, intercept, distance } = M.fitSensor(shift, signal);
        return {
          "Slope (mV/cm)": slope,
          "Intercept (mV)": intercept,
          "Distance (cm)": distance,
        };
      },
      [
        [0, 55, "Five points give a slope of two millivolts per centimetre."],
        [10, 55, "Changing one endpoint rotates the fitted line."],
        [10, 69, "The new signal is near the upper end of the calibration."],
      ],
      "Fit a straight line to sensor voltages at five known positions. The gold marks are the readings and the short vertical segments show the residuals. Change the final calibration value, then use the fitted line to estimate the position for a new signal. The cyan guide traces the inverse calculation.",
    ),
    lab(
      "Series RLC resonance",
      "I = V/√(R² + (ωL − 1/(ωC))²)",
      [
        ["Frequency / resonance", "×", 0.25, 3, 0.05, 0.8],
        ["Resistance", "Ω", 10, 100, 5, 20],
      ],
      (ratio, resistance) => {
        const { current, phase, frequency } = M.seriesCircuit(
          ratio,
          resistance,
        );
        return {
          "Frequency (Hz)": frequency,
          "Current (A)": current,
          "Voltage lead (°)": phase / M.deg,
        };
      },
      [
        [0.5, 20, "Below resonance, current leads source voltage."],
        [1, 20, "At resonance the reactive voltages cancel."],
        [2, 20, "Above resonance, the current lags the voltage."],
      ],
      "This circuit has an ideal 10 mH coil, a 10 µF capacitor and a series resistor. The source supplies 5 V RMS. The driving frequency is given as a multiple of the resonant frequency, about 503 Hz. The left plot shows current versus frequency. The right traces use separate amplitude scales to show phase across one cycle. Positive voltage lead means the current lags.",
    ),
    lab(
      "Power over a cycle",
      "P = Vrms Irms cos φ",
      [
        ["RMS current", "A", 0.5, 5, 0.5, 2],
        ["Current lag", "°", -90, 90, 5, 30],
      ],
      (current, angle) => {
        const { apparent, factor, average } = M.acPower(current, angle);
        return {
          "Average (W)": average,
          "Apparent (VA)": apparent,
          "Power factor": factor,
        };
      },
      [
        [2, 0, "Power flows into the load throughout the cycle."],
        [2, 60, "The mean power halves at sixty degrees of lag."],
        [2, 90, "A quarter-cycle lag gives zero average power."],
      ],
      "A 10 V RMS source drives a sinusoidal current. A negative lag means the current leads. The top traces show the phase relationship with each amplitude scaled to fit. The lower plot multiplies the instantaneous voltage and current. A negative value means the load returns energy to the source. The dashed line marks the cycle average.",
    ),
    lab(
      "Cooling a rod",
      "ΔT = 40 sin(πx/L) exp(−π²αt/L²)",
      [
        ["Diffusivity", "mm²/s", 1, 10, 0.5, 4],
        ["Elapsed time", "s", 0, 400, 5, 60],
      ],
      (alpha, seconds) => {
        const { centre, timeConstant } = M.coolingRod(alpha, seconds);
        return {
          "Centre rise (K)": centre,
          "Time constant (s)": timeConstant,
          "Remaining (%)": (100 * centre) / 40,
        };
      },
      [
        [4, 0, "The centre begins forty kelvin above ambient."],
        [4, 40, "One time constant leaves about a third of the rise."],
        [8, 40, "Doubling diffusivity halves the time constant."],
      ],
      "Both ends of a 40 mm rod remain at ambient temperature. Start with a half-sine temperature profile. The dashed line is the initial state and the solid line is the chosen instant. The moving highlight follows the temperature from one end to the other. The colour strip uses one temperature scale for every setting.",
    ),
    lab(
      "Diffusing tracer",
      "σ = √(2Dt),  p(x) = exp(−x²/(2σ²))/(√(2π)σ)",
      [
        ["Diffusivity", "mm²/s", 0.5, 10, 0.5, 2],
        ["Elapsed time", "s", 1, 80, 1, 10],
      ],
      (diffusivity, seconds) => {
        const { width, peak, fwhm } = M.diffusionPulse(diffusivity, seconds);
        return {
          "Spread (mm)": width,
          "Peak (1/mm)": peak,
          "Half-max width (mm)": fwhm,
        };
      },
      [
        [2, 4, "A point release spreads into a bell-shaped profile."],
        [2, 16, "Four times the time doubles the width."],
        [8, 16, "A larger diffusion coefficient spreads the tracer faster."],
      ],
      "A point release in an unbounded one-dimensional medium has a Gaussian profile for positive time. There is no flow or loss. The position density integrates to one over the full line. The dashed curve is the profile at one quarter of the selected time. The solid curve shows the selected time. The horizontal scale stays fixed when you change the controls. The density scale adjusts to show both peaks together.",
    ),
    lab(
      "Electromagnetic wave",
      "λ = c/f,  B₀ = E₀/c,  ⟨S⟩ = E₀²/(2Z₀)",
      [
        ["Electric peak", "V/m", 30, 300, 10, 120],
        ["Frequency", "GHz", 1, 10, 0.5, 3],
      ],
      (field, ghz) => {
        const { wavelength, magnetic, intensity } = M.planeWave(field, ghz);
        return {
          "Wavelength (cm)": wavelength,
          "Magnetic peak (µT)": magnetic,
          "Intensity (W/m²)": intensity,
        };
      },
      [
        [90, 3, "Electric and magnetic fields peak together."],
        [180, 3, "Doubling the field quadruples the intensity."],
        [180, 6, "Doubling frequency halves the wavelength."],
      ],
      "Rotate the view of a linearly polarised plane wave travelling along positive x. The electric field oscillates along y and the magnetic field along z. The two arrow lengths use separate scales, linked by E₀ = cB₀. The scene spans 20 cm. The motion is slowed to show the phase. Use c = 3 × 10⁸ m/s and vacuum impedance 377 Ω.",
      true,
    ),
    lab(
      "Cable reflections",
      "Γ = (ZL − Z₀)/(ZL + Z₀),  Δt = 2ℓ/v",
      [
        ["Load", "Ω", 0, 150, 5, 75],
        ["Cable length", "m", 5, 100, 5, 30],
      ],
      (load, length) => {
        const { reflection, delay, returned } = M.cableEcho(load, length);
        return {
          "Voltage ratio": reflection,
          "Round trip (ns)": delay,
          "Returned power (%)": returned,
        };
      },
      [
        [25, 30, "A low resistance sends back an inverted pulse."],
        [50, 30, "A matched load absorbs the entire pulse."],
        [100, 30, "A high resistance gives a positive echo."],
      ],
      "A 1 V pulse travels along a lossless 50 Ω line at 2 × 10⁸ m/s. The source is matched so it absorbs any return. The animated marker follows the leading edge. The scope trace shows the outgoing and returning signals at the source. The round-trip time is a travel time even when a matched load produces no echo.",
    ),
  ];
}
