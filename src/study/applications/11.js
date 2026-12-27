import { application as task } from "../application.js";

export default {
  photon: task(
    "A camera receives equal optical power at 450 nm and at 675 nm in separate exposures of equal length. The detector converts the same fraction of photons to electrons at both wavelengths. What is the ratio of the 675 nm count to the 450 nm count?",
    "",
    675 / 450,
    "At fixed optical power the photon rate is inversely proportional to energy per photon.",
    "Photon energy is hc/λ. A 675 nm photon carries 450/675 = 2/3 of the blue photon’s energy. The red exposure therefore gives 1.5 times the expected electron count. A real sensor’s conversion efficiency can also depend on wavelength.",
  ),
  photoelectric: task(
    "Light at 650 nm reaches a surface with work function 2.2 eV. Take hc ≈ 1,240 eV·nm. How much energy is missing from each photon for single-photon emission?",
    "eV",
    2.2 - 1240 / 650,
    "Divide hc by the wavelength and compare this photon energy with the threshold.",
    "Each photon provides about 1.908 eV, leaving a shortfall of about 0.292 eV. Increasing the arrival rate changes the total power while each photon still falls short. The model neglects processes that combine energy from several photons.",
  ),
  "matter-wave": task(
    "An electron beam has a wavelength of 160 pm. Its momentum doubles. By how much does its wavelength decrease?",
    "pm",
    160 - 160 / 2,
    "The product of wavelength and momentum magnitude stays fixed.",
    "Doubling the momentum halves the wavelength to 80 pm. The decrease is 80 pm. A shorter wavelength can improve the diffraction limit for a given aperture. The optics and detector can still limit what the microscope resolves.",
  ),
  born: task(
    "Two coherent and indistinguishable paths to the same detector contribute amplitudes +0.4 and −0.4. A program sums their individual probabilities. By how many percentage points does it overestimate the actual detection probability?",
    "percentage points",
    100 * (0.4 ** 2 + (-0.4) ** 2 - (0.4 - 0.4) ** 2),
    "Add amplitudes before squaring. Compare that with the sum of their individual squares.",
    "The total amplitude is zero, so the detection probability is zero. The incorrect calculation gives 0.16 + 0.16 = 0.32, an overestimate of 32 percentage points. If a measurement distinguishes the paths, the interference term can disappear.",
  ),
  well: task(
    "A 1 nm infinite well has ground energy 0.376 eV. The same particle occupies level n = 2 in a 2 nm well. What is the new energy?",
    "eV",
    0.376 * (2 / 2) ** 2,
    "For fixed particle mass the energy varies with (n/L)².",
    "The ground state of the original well has n/L = 1 per nanometre. The new state has 2/2 = 1 per nanometre. Both have the same wavelength and energy, 0.376 eV. The wider well still has a different spatial distribution, with an extra node at its centre.",
  ),
  uncertainty: task(
    "A minimum-uncertainty Gaussian wave packet has position spread 8 nm and momentum spread 0.66 in units of 10⁻²⁶ kg·m/s. A new Gaussian has position spread 2 nm. Estimate the new minimum momentum spread in those same scaled units.",
    "× 10⁻²⁶ kg·m/s",
    (0.66 * 8) / 2,
    "At equality, the product of the two spreads is constant. Use the ratio of the widths.",
    "Reducing position spread by a factor of four raises the minimum momentum spread by the same factor, to 2.64 in the requested units. Shortening a signal in time can similarly broaden its frequency spectrum. The position–momentum bound concerns measurements on a quantum state, while a signal window is a choice about recorded data.",
  ),
  tunnelling: task(
    "A simulated scanning probe holds its tip fixed. A change in surface height doubles the current. Assume constant electronic properties and I ∝ exp(−2κd) with gap d and κ = 10 nm⁻¹. How much closer is the surface?",
    "pm",
    (Math.LN2 / (2 * 10)) * 1000,
    "A smaller gap raises the current. Take the natural logarithm of the current ratio to recover a distance.",
    "The gap reduction is ln 2/(2κ) ≈ 0.03466 nm or 34.66 pm. A further doubling needs the same distance change. A linear current scale would assign a larger height change to the second doubling. Real tunnelling current also depends on electronic structure.",
  ),
  "two-state": task(
    "Repeated independent preparations give outcome one with probability 0.5. For 100 trials, estimate the standard deviation of the sample percentage of ones, in percentage points.",
    "percentage points",
    100 * Math.sqrt((0.5 * 0.5) / 100),
    "The variance of a single zero-or-one outcome is p(1 − p). Divide by the number of trials for the variance of the sample fraction.",
    "For 100 trials the standard deviation of the fraction is √(0.5 × 0.5/100) = 0.05, or 5 percentage points. For 10 and 1,000 trials it is about 15.8 and 1.58 percentage points. Larger samples usually give more stable proportions.",
  ),
};
