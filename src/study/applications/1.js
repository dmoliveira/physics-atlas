import { application as task } from "../application.js";

export default {
  units: task(
    "A 100 mm ruler spans 200 pixels in the plane of a moving robot. A second ruler the same size spans 250 pixels closer to the camera. If the robot moves 64 pixels, how far would the closer ruler make you think it moved?",
    "mm",
    (100 / 250) * 64,
    "Use the nearer ruler’s millimetres per pixel first. Then compare with the scale at the robot.",
    "The nearer ruler covers more pixels because it subtends a wider angle. Its scale is 100/250 = 0.4 mm per pixel, so the wrong estimate is 25.6 mm. The robot’s own plane gives 100/200 = 0.5 mm per pixel. Its actual travel is 32 mm.",
  ),
  vectors: task(
    "A game map puts a goal 80 m east of the player. A portal 5 m east exits 3 m west of the goal and costs the equivalent of walking 2 m. How much lower is this route’s cost than the straight-line estimate?",
    "m",
    80 - (5 + 2 + 3),
    "Add the two walking segments and the portal fee. Compare that total with the map distance.",
    "The portal route costs 5 + 2 + 3 = 10 m. The map distance overestimates the cheapest route by at least 70 m. A pathfinder that assumes straight-line distance is a lower bound can discard a shortcut. Give the portal its own edge and use a lower bound that accounts for it.",
  ),
  velocity: task(
    "A replay shows a cart at x = 1 m at 0 s and x = 5 m at 4 s. A recovered frame puts it at x = 8 m at 2 s. What is the average velocity over the last two seconds?",
    "m/s",
    (5 - 8) / 2,
    "Take the last two positions in chronological order. A reversal changes the sign of the slope.",
    "The first two seconds give (8 − 1)/2 = +3.5 m/s. The next two give (5 − 8)/2 = −1.5 m/s. The change in sign reveals a reversal that the overall average of +1 m/s hides. Three samples still leave the exact turning time unresolved.",
  ),
  acceleration: task(
    "A controller starts a cart at 2 m/s and adds 1 m/s². Compare its displacement after 2 s and 4 s. By what factor does the longer run increase displacement?",
    "",
    (2 * 4 + 0.5 * 4 ** 2) / (2 * 2 + 0.5 * 2 ** 2),
    "Include the distance it would have covered at the initial speed, even without acceleration.",
    "The initial motion contributes v₀t. Adding ½at² gives 4 + 2 = 6 m in the first run and 8 + 8 = 16 m in the second. The ratio is 16/6 ≈ 2.67. A factor of four requires a start from rest.",
  ),
  newton: task(
    "A level conveyor runs steadily at 1.5 m/s. Its bearings resist motion with 12 N. A loading station adds another 18 N of opposing force. What forward force must the motor apply to the belt?",
    "N",
    12 + 18,
    "Steady velocity means zero acceleration. Sum the resistances acting on the belt.",
    "The motor pulls forward with 30 N to balance the 12 N and 18 N backward forces. The belt’s net force is zero. At 1.5 m/s the motor still delivers 45 W, since work accumulates as the belt moves against resistance.",
  ),
  projectiles: task(
    "Two balls leave level ground at 20 m/s, one at 30° and the other at 60°. Ignore drag and use g = 9.81 m/s². How much higher is the second ball at the midpoint of their common range?",
    "m",
    (20 ** 2 * (Math.sin(Math.PI / 3) ** 2 - Math.sin(Math.PI / 6) ** 2)) /
      (2 * 9.81),
    "Both reach their peaks at half range. Use the initial vertical speed to find each height.",
    "The range depends on sin(2θ), so both travel about 35.3 m. The peak height is v² sin²θ/(2g). The lower arc reaches 5.10 m and the higher arc reaches 15.29 m. Their clearance differs by about 10.19 m.",
  ),
  friction: task(
    "A puck slides right at 0.06 m/s. Kinetic friction slows it at 2 m/s² on a level surface. The next simulation frame lasts 0.05 s. How far does the puck slide during that frame?",
    "mm",
    (1000 * 0.06 ** 2) / (2 * 2),
    "The puck stops before the frame ends. Find the moving time and use the average speed during that part.",
    "It stops after 0.06/2 = 0.03 s. The mean speed until then is 0.03 m/s, giving 0.0009 m or 0.9 mm. A full velocity decrement would give −0.04 m/s. End the sliding step at zero speed and let the puck rest for the remaining 0.02 s.",
  ),
  incline: task(
    "A 6 kg robot climbs a 30° slope. Ignore resistance and use g = 9.81 m/s². Its controller already supplies the holding force. How much extra uphill force will accelerate it at 0.8 m/s²?",
    "N",
    6 * 0.8,
    "Along the slope, separate the force that cancels gravity from the net force that produces acceleration.",
    "The holding force is mg sin 30° = 29.43 N. The extra force is ma = 4.8 N. The motor must supply 34.23 N in total. The perpendicular component of gravity is balanced by the track.",
  ),
};
