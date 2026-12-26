// Ideal photodiode and a saturating 12-bit unipolar converter.
export default function digitalCode(microwatts) {
  const current = 0.4 * microwatts * 1e-6;
  const volts = 50000 * current + 0.02;
  const code = Math.floor((4096 * volts) / 3.3);
  return Math.max(0, Math.min(4095, code));
}
