// The five readings have mean 45 mV at a mean position of 20 cm.
export default function distance(signalMv) {
  const slope = 2000 / 1000; // centred products / squared distances
  const intercept = 45 - slope * 20;
  return (signalMv - intercept) / slope;
}
