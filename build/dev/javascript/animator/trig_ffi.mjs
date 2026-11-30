// Sine and cosine of an angle in degrees (see trig.gleam).

const RADIANS_PER_DEGREE = Math.PI / 180;

export function sinDegrees(degrees) {
  return Math.sin(degrees * RADIANS_PER_DEGREE);
}

export function cosDegrees(degrees) {
  return Math.cos(degrees * RADIANS_PER_DEGREE);
}
