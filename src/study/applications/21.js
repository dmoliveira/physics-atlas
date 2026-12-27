import { application as task } from "../application.js";
export default {
  resolution: task(
    "A camera estimates a marker’s location to the nearest pixel. Each pixel covers 0.4 mm. A displacement is the difference between two rounded positions. What is the largest possible magnitude of the rounding error in the displacement?",
    "mm",
    0.4,
    "One endpoint can round up by half a pixel while the other rounds down by half a pixel.",
    "Each position has a rounding bound of 0.2 mm. In the worst case their errors have opposite signs, giving a displacement error of 0.2 + 0.2 = 0.4 mm. This is a worst-case bound. It does not describe the typical spread of random errors.",
  ),
  "pooled-mean": task(
    "One device streams 20 readings averaging 6 V. Another streams 80 readings averaging 2 V. How much higher is the unweighted average of their two reported means than the mean of all 100 readings?",
    "V",
    (6 + 2) / 2 - (20 * 6 + 80 * 2) / 100,
    "Find the sum for each device. Compare the mean per device with the mean per reading.",
    "Averaging the two reports gives 4 V. The pooled sum is 20 × 6 + 80 × 2 = 280 V, so the mean per reading is 2.8 V. Equal device weights therefore give a result 1.2 V higher. Which mean is useful depends on the quantity you intend to estimate.",
  ),
  scatter: task(
    "A synchronisation test reports time offsets of −3, −1, +1 and +3 ms. After a firmware update they all shift by +4 ms. Find the sample standard deviation after the update.",
    "ms",
    Math.sqrt(20 / 3),
    "A common shift moves the mean by the same amount as every observation. Find the deviations from the new mean.",
    "The updated offsets are 1, 3, 5 and 7 ms. Their mean is 4 ms, and the deviations are still −3, −1, +1 and +3 ms. Squaring and summing gives 20 ms². Divide by three and take the square root to get 2.58 ms. The clocks are now biased, with the same scatter.",
  ),
  "mean-uncertainty": task(
    "A range finder has independent random errors of standard deviation 3 mm and a constant bias of +0.4 mm. It averages 100 readings. Find the root mean square error of that average relative to the true distance.",
    "mm",
    Math.hypot(3 / Math.sqrt(100), 0.4),
    "Combine the variance of the average with the square of the bias. Only the random contribution falls with sample count.",
    "The average has a standard error of 3/√100 = 0.3 mm. Its mean error remains +0.4 mm. The expected squared error is 0.3² + 0.4² = 0.25 mm², giving an RMS error of 0.5 mm. Even a very long record leaves a 0.4 mm floor unless the bias is corrected.",
  ),
  "zero-offset": task(
    "A displacement sensor reads 1.0 cm at zero and 12.0 cm at a known 10 cm position. Assume a linear response. A new reading is 6.5 cm. What is the corrected position?",
    "cm",
    ((6.5 - 1) * 10) / (12 - 1),
    "Remove the zero offset, then divide the remaining signal by the change in reading per centimetre.",
    "The offset is 1.0 cm. Over 10 cm the output increases by 11 cm, so the scale factor is 1.1. The corrected position is (6.5 − 1.0)/1.1 = 5.0 cm. Correcting the zero alone would give 5.5 cm, leaving a scale error.",
  ),
  "line-fit": task(
    "Three positions 0, 5 and 10 cm produce 4, 16 and 24 mV. An engineer adjusts only the middle reading to 19 mV. By how much does the fitted intercept change when the line is refitted by least squares?",
    "mV",
    (19 - 16) / 3,
    "The middle position equals the mean position, so the middle reading changes the mean output but leaves the fitted slope fixed.",
    "The equally spaced endpoints set the slope at (24 − 4)/10 = 2 mV/cm. The mean reading rises by 3/3 = 1 mV. Since the mean position stays 5 cm, the new fitted intercept also rises by 1 mV. One change at the centre has shifted the line vertically.",
  ),
  residual: task(
    "A length sensor has four residuals of −1, +2, −3 and +2 mm. A second calibration gives −1, +1, −1 and +1 mm on the same points. By how much has the sum of squared residuals fallen?",
    "mm²",
    1 + 4 + 9 + 4 - 4,
    "Square each signed residual before summing. A mean of zero can hide substantial errors.",
    "The first residuals sum to zero but their squared sum is 1 + 4 + 9 + 4 = 18 mm². The second sum is 4 mm². The reduction is 14 mm². To assess future readings, test both calibrations on separate reference points.",
  ),
  "product-uncertainty": task(
    "A photograph gives a length and width using the same pixel scale. A software update increases the scale by 2%. With no change in the pixel counts, by what percentage does the calculated area increase?",
    "%",
    100 * (1.02 ** 2 - 1),
    "Apply the same multiplier to both dimensions. The area contains the scale twice.",
    "Each length increases by a factor of 1.02. The area changes by 1.02² = 1.0404, an increase of 4.04%. The common scale affects both dimensions together. An independent-error rule would be inappropriate here.",
  ),
};
