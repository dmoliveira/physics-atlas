import { movie, board } from "./story.js";

// A chapter stores the three design inputs, so its link can repeat the
// experiment in a clean session without importing anybody's study data.
const trial = (heading, settings, takeaway, speech) => ({
  heading,
  settings,
  takeaway,
  speech,
});
export default [
  movie(
    21,
    "projectiles",
    "The last 36 metres",
    "Can a parcel reach a small pad without arriving too fast?",
    "A drone flies across a valley with a parcel. The pad is thirty six metres ahead, with one metre to spare on either side. Where should the parcel leave the drone? Let's test a model where the air pushes back.",
    trial(
      "A short first flight",
      [18, 20, 4],
      "The first drop misses the pad and the height check.",
      "Release from eighteen metres at twenty metres per second. Gravity bends the path down while air resistance slows the eastward motion. The parcel is already too low at the height check. It falls more than three metres short of the pad.",
    ),
    trial(
      "Raise the release point",
      [22, 20, 4],
      "35.24 m away, but the arrival speed exceeds 18.5 m/s.",
      "Keep the same speed and raise the release point by four metres. The extra time in the air brings the parcel onto the pad. Look at the final speed though. It is over twenty metres per second. Landing on the target only solves part of the problem.",
    ),
    board(
      "Horizontal motion with drag",
      ["vₓ = u exp(−t/τ)", "x = uτ(1 − exp(−t/τ))", "x(2.464 s) ≈ 36.04 m"],
      "The drag time tells us how quickly forward speed fades. Integrate that speed to find distance. At twenty three metres per second with a drag time of two and a half seconds, the distance after two point four six four seconds is just over thirty six metres.",
    ),
    trial(
      "Change the drag time",
      [22, 23, 2],
      "A shorter time constant reduces both speed and range.",
      "Before trying those exact settings, make the drag stronger. Choose two seconds for the drag time. The parcel reaches the ground more slowly, but it also loses forward speed more quickly. We need some of that lost range back.",
    ),
    trial(
      "Test the full design",
      [22, 23, 2.5],
      "36.04 m downrange · 17.12 m at the gate · 17.61 m/s at arrival",
      "Bring the drag time up to two and a half seconds. Now the parcel passes above the fourteen metre marker and lands almost exactly at the centre of the pad. Combine the vertical and horizontal velocities at touchdown. Their magnitude is below the speed limit.",
    ),
    trial(
      "How much margin is left?",
      [22, 24, 2.5],
      "One more metre per second pushes the landing beyond 37 m.",
      "Increase the release speed by just one metre per second. Now the parcel overshoots. Use the model to find a design that tolerates a small speed error in either direction. Explain what the model would still have to capture before it could describe a real drop.",
    ),
  ),
  movie(
    22,
    "sampling",
    "A beacon in disguise",
    "How can a 27 Hz light look like a slower signal?",
    "Imagine building a light receiver for a robot. A beacon flashes twenty seven times a second. A photodiode converts the changing light into current, and a digital recorder sends the measurements across a narrow link. There are three ways to lose information along the way.",
    trial(
      "Sampling too slowly",
      [36, 30, 12],
      "At 36 samples per second, 27 Hz folds to 9 Hz.",
      "The continuous wave is the real voltage. The dots represent the recorded values. With thirty six samples per second the dots fit a much slower oscillation at nine hertz. A different phase hides the difference. Extra voltage precision cannot repair this sampling error.",
    ),
    trial(
      "Clipping at the rail",
      [108, 70, 12],
      "A 3.92 V peak exceeds the 3.3 V input range.",
      "Triple the sample rate and raise the amplifier resistance to seventy kilohms. The digital recorder follows each cycle. Notice how the highest dots fall short of the true peaks. Several input voltages now produce the same highest code. That is clipping.",
    ),
    board(
      "Set the amplifier gain",
      ["140 µW × 0.4 A/W = 56 µA", "V = I R", "56 µA × 56 kΩ = 3.136 V"],
      "The strongest light produces fifty six microamps. Multiply by resistance to get voltage. A resistance of fifty six kilohms gives a peak just above three point one volts. We use most of the available range with a little headroom.",
    ),
    trial(
      "A clean wave can cost too much",
      [108, 56, 12],
      "108 samples/s × 12 bits = 1,296 bit/s",
      "The waveform now looks excellent, yet the link cannot carry it. A hundred and eight samples per second times twelve bits per sample is almost twice our budget. We need to trade some detail for fewer bits.",
    ),
    trial(
      "The price of coarse steps",
      [84, 56, 6],
      "Six bits give 64 bins, each about 51.6 mV wide.",
      "Try eighty four samples per second and six bits. The recorder fits the link with room to spare. But six bits divide the rail into only sixty four steps. The reconstructed midpoints can be more than twenty millivolts from the true voltage.",
    ),
    trial(
      "Spend the last two bits",
      [84, 56, 8],
      "8 bits · 12.89 mV per step · 672 bit/s",
      "Add two bits. Each extra bit halves the voltage step, and the data rate stays under seven hundred and twenty bits per second. Open this setup and find another sample rate that works. What happens if you include a ninth bit for error detection?",
    ),
  ),
  movie(
    23,
    "cooling",
    "The quieter cooling cycle",
    "When can a faster fan between bursts reduce energy use?",
    "A compute node heats up in two bursts. Each burst lasts a hundred seconds, with fifty seconds of lighter work afterwards. Can the fan keep the model below sixty degrees, switch modes at most four times, and use less than four tenths of a watt hour?",
    trial(
      "Wait for a high temperature",
      [62, 0, 100],
      "A late response passes 62 °C and changes mode six times.",
      "This first controller waits until sixty two degrees to start the fan. The temperature limit is already broken before the first switch. Watch the second burst. The fan changes mode several times as the board crosses the two switching points.",
    ),
    trial(
      "Start much earlier",
      [48, 10, 100],
      "Peak below 56 °C · about 0.70 Wh of fan energy",
      "Start the boost at forty eight degrees instead. The controller returns to its lower duty once the board cools by four degrees. This gap is called hysteresis. The peak is now lower. The energy used by the fan is far above our budget.",
    ),
    board(
      "Power rises with duty",
      ["u = duty / 100", "P = 12 u³ watts", "u = 0.90 → 8.748 W"],
      "In our simplified fan model, power grows with the cube of the duty fraction. Set the duty to ninety percent. The fan now uses less than nine watts instead of twelve. The cooling conductance changes more gently, so this is worth trying.",
    ),
    trial(
      "Switch at 58 degrees",
      [58, 0, 90],
      "Four changes · about 0.394 Wh · little energy margin",
      "With ninety percent boost and no fan between boosts, all three checks pass. Notice that the board keeps getting hotter for a while after the first switch. The fan changes the slope of the curve. It cannot instantly change the temperature.",
    ),
    trial(
      "Run gently between bursts",
      [58, 40, 90],
      "Cruise at 40% reduces total fan energy to about 0.348 Wh.",
      "Now run the fan at forty percent between boosts. That uses a little extra power, yet saves energy overall. The cooler board reaches the first switch later and spends fewer seconds at high duty. Compare the two areas under the fan power curve.",
    ),
    trial(
      "Find the limiting condition",
      [58, 40, 85],
      "Another five points off boost takes the board above 60 °C.",
      "Reduce the boost to eighty five percent. Energy falls again, but now the board gets too hot. Download both runs. Use the one second samples to find the moment the designs diverge, and explain why the lower power choice misses the temperature goal.",
    ),
  ),
  movie(
    24,
    "transit",
    "A shadow in the noise",
    "Can we see a planet that blocks just 0.1225% of the light?",
    "A small planet passes in front of a star. Its shadow lasts an hour. You have two hours of measurements, including a baseline before and after. How do you decide whether a dip in the data is large enough to measure?",
    trial(
      "Start with a small telescope",
      [12, 20, 1],
      "Noisy points can obscure a real transit.",
      "The smooth curve shows the model star. The points show one simulated observation. A small aperture collects relatively few photons. Photon counts fluctuate, so even a constant light source can produce a very uneven record.",
    ),
    trial(
      "Gather more light",
      [36, 20, 1],
      "Tripling aperture diameter collects nine times the light.",
      "Increase the telescope diameter from twelve to thirty six centimetres. The collecting area grows by a factor of nine. The signal to noise ratio grows by about three. That follows from the square root relation for photon counting noise.",
    ),
    board(
      "Read a radius from a shadow",
      ["k = planet radius / star radius", "Depth = k²", "0.035² = 0.001225"],
      "Assume the star is uniformly bright and the planet moves across its centre. The fractional dip is the ratio of their disc areas. A planet with three and a half percent of the star's radius blocks just over one part in a thousand of its light.",
    ),
    trial(
      "Long exposures blur the edge",
      [36, 80, 1],
      "85 s between samples · about 1.43 samples per ingress",
      "Keep the same aperture but expose for eighty seconds. The points are quieter, yet we get fewer of them. The camera also takes five seconds to read each image. The planet can move most of the way across the edge of the star between measurements.",
    ),
    trial(
      "Too many observations",
      [40, 10, 4],
      "1,920 frames exceed an allowance of 800.",
      "A larger telescope, short exposures, and four visits give us a beautifully sampled curve. But now we have almost two thousand images. The cost of the telescope time is also too high for this project.",
    ),
    trial(
      "Combine two aligned visits",
      [36, 20, 2],
      "576 frames · expected signal to noise 7.65 · estimated radius 3.43%",
      "Return to thirty six centimetres. Use twenty second exposures and combine two aligned visits. We meet all four limits. Divide the average brightness inside the transit by the baseline. Subtract that ratio from one, then take the square root. The measured radius is close to the value we put into the model.",
    ),
  ),
].map((f) => ({ ...f, capstone: f.id - 20 }));
