import { application as task } from "../application.js";

export default {
  angular: task(
    "A wheel of radius 0.10 m makes ten turns. During this run the robot advances just 85% of the no-slip distance. How far does a wheel encoder overestimate the travel if its software assumes no slip?",
    "m",
    2 * Math.PI * 0.1 * 10 * 0.15,
    "Find the circumference, then take 15% of the distance inferred from ten turns.",
    "The encoder estimates 10 × 2π × 0.10 ≈ 6.283 m. The actual travel is about 5.341 m. Slip creates an overestimate of about 0.942 m. The encoder reports rotation even when the wheel spins in place.",
  ),
  centripetal: task(
    "A path planner limits lateral acceleration to 2 m/s². It changes a turn from 2 m radius to 8 m radius. By how much can it increase speed while respecting the same limit?",
    "m/s",
    Math.sqrt(2 * 8) - Math.sqrt(2 * 2),
    "Solve a = v²/r for the maximum speed on each curve.",
    "The speed limit is √(ar). The tight turn permits 2 m/s, while the broad turn permits 4 m/s. The gain is 2 m/s. A fourfold radius change doubles the limit because speed depends on the square root of radius.",
  ),
  torque: task(
    "A light robot arm holds a 3 kg payload 0.4 m from the shoulder. The arm moves in a vertical plane. With g = 9.81 m/s², what is the largest gravitational torque magnitude about the shoulder?",
    "N·m",
    3 * 9.81 * 0.4,
    "The force acts vertically. The lever arm is the horizontal distance from the shoulder to the line of action.",
    "The weight is 29.43 N. A horizontal arm gives the largest perpendicular distance, 0.4 m, so the torque magnitude is 11.772 N·m. A vertical arm gives zero moment about the shoulder even though it still supports the weight.",
  ),
  inertia: task(
    "A thin hoop and a uniform solid disc each have mass 2 kg and radius 0.25 m. Both turn about their central axes. How much larger is the hoop’s moment of inertia?",
    "kg·m²",
    (2 * 0.25 ** 2) / 2,
    "For the disc, the mean of radius squared over its area is half the outer radius squared.",
    "The hoop has I = 2 × 0.25² = 0.125 kg·m². For the disc, a thin ring at radius r has mass proportional to r dr. Integrating r² over those rings gives I = MR²/2 = 0.0625 kg·m². The difference is 0.0625 kg·m².",
  ),
  gravity: task(
    "A satellite begins a circular orbit of radius 10,000 km around Earth, with GM = 398,600 km³/s². After a quarter turn, a faulty simulation still points acceleration along its original direction. Find the magnitude of the resulting vector acceleration error.",
    "m/s²",
    ((Math.SQRT2 * 398600) / 10000 ** 2) * 1000,
    "At a quarter orbit the actual and stale vectors are perpendicular. Each has the same magnitude.",
    "The correct magnitude is 398,600/10,000² = 0.003986 km/s², or 3.986 m/s². Subtracting two equal perpendicular vectors gives an error of √2 × 3.986 ≈ 5.64 m/s². A frozen direction cannot maintain a circular orbit. Recompute the inward direction from the current position.",
  ),
  orbit: task(
    "Set the orbital lab to a radius of 10,000 km measured from Earth’s centre. Use GM = 398,600 km³/s². How many minutes does a circular orbit take?",
    "min",
    (2 * Math.PI * 10000) / Math.sqrt(398600 / 10000) / 60,
    "Divide the orbit’s circumference by its circular speed, then convert seconds to minutes.",
    "The speed is √(398,600/10,000) ≈ 6.313 km/s. The circumference is about 62,832 km. The period is about 9,952 s, or 165.87 minutes. Changing the inclination in the lab changes the view while the radius, speed and period stay fixed.",
  ),
  spin: task(
    "A spinning platform starts with moment of inertia 2 kg·m² and angular speed 6 rad/s. A sliding mechanism doubles the inertia without external torque. How much rotational energy does the mechanism remove?",
    "J",
    0.5 * 2 * 6 ** 2 - 0.5 * 4 * 3 ** 2,
    "Find the new speed from angular momentum before comparing the two kinetic energies.",
    "The angular momentum is 12 kg·m²/s. With twice the inertia the speed falls to 3 rad/s. The kinetic energy changes from 36 J to 18 J. The mechanism removes 18 J from rotation, which can be stored or dissipated internally.",
  ),
  escape: task(
    "A spacecraft sets off tangentially at 9 km/s from a radius of 10,000 km around a spherical planet. Take GM = 400,000 km³/s². Find the specific mechanical energy, using zero potential at infinity.",
    "km²/s²",
    0.5 * 9 ** 2 - 400000 / 10000,
    "Add kinetic energy per mass v²/2 and gravitational potential energy per mass −GM/r.",
    "The kinetic term is 40.5 km²/s². The potential term is −40 km²/s². Their sum is +0.5 km²/s². This ideal trajectory is unbound. For a tangential launch at the same radius, the boundary between bound and unbound motion occurs at √80 ≈ 8.944 km/s.",
  ),
};
