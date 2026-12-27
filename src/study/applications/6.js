import { application as task } from "../application.js";

export default {
  reflection: task(
    "A graphics renderer sends a ray in direction d = (0.6, −0.8) toward a horizontal mirror with unit normal n = (0, 1). The reflected direction is d − 2(d·n)n. What is its vertical component?",
    "",
    -0.8 - 2 * -0.8,
    "The dot product with this normal is just the incoming vertical component.",
    "The reflected vector is (0.6, −0.8) + (0, 1.6) = (0.6, 0.8). Its vertical component is +0.8. The horizontal part stays fixed. For a head-on ray (0, −1), the same rule returns (0, 1).",
  ),
  index: task(
    "A 3 km optical fibre has phase index 1.46 and group index 1.50 at the carrier wavelength. Use c = 3 × 10⁸ m/s. How much later does a narrow pulse arrive than a prediction based on the phase speed?",
    "µs",
    ((3000 * (1.5 - 1.46)) / 3e8) * 1e6,
    "Travel time is path length times the appropriate index divided by c.",
    "A phase crest would take 3,000 × 1.46/c = 14.6 µs. The pulse envelope takes 3,000 × 1.50/c = 15.0 µs, a difference of 0.4 µs. In a dispersive material, a narrow group of frequencies can move at a different speed from an individual crest.",
  ),
  snell: task(
    "A ray tracer reads an incident angle of 60° in air with index 1.00. It refracts into glass of index 1.50. Its sine and inverse sine functions use radians. What angle in radians should it return?",
    "rad",
    Math.asin(Math.sin(Math.PI / 3) / 1.5),
    "A right angle becomes π/2 radians. Convert the incident angle before taking its sine.",
    "Convert 60° to π/3. Snell’s law gives sin θ₂ = sin(π/3)/1.50 ≈ 0.57735. The inverse sine gives about 0.61548 radians. A display in degrees would show about 35.26°.",
  ),
  critical: task(
    "In a straight fibre with core index 1.50 and cladding index 1.47, a ray stays in a plane containing the axis. Find its limiting angle to the axis for total internal reflection at the side wall.",
    "°",
    90 - (Math.asin(1.47 / 1.5) * 180) / Math.PI,
    "At the straight side wall, the angle to the axis and the angle to the normal add to 90°.",
    "The critical angle from the normal is arcsin(1.47/1.50) ≈ 78.52°. Its complement is 11.48°. For total internal reflection above the critical incidence angle, the ray must be less than 11.48° from the axis. This is an internal angle, before accounting for refraction at the entrance.",
  ),
  lens: task(
    "An ideal 35 mm thin lens focuses on an object 7 m away. How far behind the infinity-focus position should the sensor move?",
    "mm",
    35 ** 2 / (7000 - 35),
    "Make both distances millimetres. The infinity-focus image distance equals the focal length.",
    "For an object at 7,000 mm, the image distance is 1/(1/35 − 1/7,000) ≈ 35.176 mm. Subtract the limiting distance of 35 mm to obtain approximately 0.176 mm. Increasing the object distance brings the focus closer to the focal plane.",
  ),
  pinhole: task(
    "A virtual camera has a focal length of 600 pixels. A vertex is 0.20 m right of the axis at depth 0.05 m. If the renderer projected it without clipping, how many pixels from the centre would it land?",
    "px",
    (600 * 0.2) / 0.05,
    "Divide the lateral offset by the signed depth and multiply by the focal length in pixels.",
    "The projection gives 600 × 0.20/0.05 = 2,400 pixels to the right. As the depth approaches zero this coordinate grows without bound. Negative depth would flip the sign. A near clipping plane excludes points at and behind the camera and limits extreme projections.",
  ),
  magnification: task(
    "A real image is rotated by 180° on a sensor with 1,920 columns and 1,080 rows. Columns start at zero on the left and rows start at zero at the top. A feature is in column 120, row 80. What column contains it after an upright rotation?",
    "column",
    1919 - 120,
    "Reverse the coordinate in each direction using the last valid index, which is one less than the pixel count.",
    "A half-turn sends (x, y) to (1,919 − x, 1,079 − y). The feature moves to (1,799, 999). Reversing just the rows would mirror the scene in one axis. In a camera app, the sensor orientation also depends on how the device is mounted.",
  ),
  polarisation: task(
    "A beam of 120 W/m² is linearly polarised along the first of two crossed filters. A third filter is inserted between them at 30° to the first. What intensity passes the final filter?",
    "W/m²",
    120 * Math.cos(Math.PI / 6) ** 2 * Math.cos(Math.PI / 3) ** 2,
    "The middle filter sets a new polarisation direction. Use a 30° difference at one step and 60° at the other.",
    "The first filter passes the full beam. The middle one transmits 120 cos² 30° = 90 W/m². The last passes 90 cos² 60° = 22.5 W/m². A middle filter at 45° would leave a quarter of the incident intensity. Removing it would block the beam completely.",
  ),
};
