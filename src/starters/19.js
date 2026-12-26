// Diameter to the first dark ring, measured in pixels.
export default function diameter(fNumber) {
  const wavelength = 550e-9; // metres
  const pitch = 4e-6; // metres per pixel
  return (2.44 * wavelength * fNumber) / pitch;
}
