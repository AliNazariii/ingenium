export const tau = 2 * Math.PI;
export const radians = (degrees) => (degrees * Math.PI) / 180;
export const degrees = (angle) => (angle * 180) / Math.PI;
export const angularSpeed = (rpm) => (rpm * tau) / 60;
export const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
export const angleAt = (speed, time) => angularSpeed(speed) * time;
export const gearMesh = (rpm, driver, follower) => (-rpm * driver) / follower;
export function gearTrain(p) {
  const intermediate = gearMesh(p.rpm, p.driver, p.middle);
  const output =
    p.train === 0
      ? gearMesh(p.rpm, p.driver, p.output)
      : gearMesh(intermediate, p.train === 2 ? p.pinion : p.middle, p.output);
  const ratio =
    p.train === 2
      ? ((p.middle / p.driver) * p.output) / p.pinion
      : p.output / p.driver;
  return { intermediate, output, ratio, torque: p.torque * ratio };
}
export function sliderCrank(angle, radius, rod) {
  return (
    radius * Math.cos(angle) +
    Math.sqrt(rod * rod - (radius * Math.sin(angle)) ** 2)
  );
}
export const springForce = (stiffness, extension) => -stiffness * extension;
export const viscousDrag = (coefficient, velocity) => -coefficient * velocity;
export const potential = (mass, height, g = 9.81) => mass * g * height;
export const period = (length, gravity) => tau * Math.sqrt(length / gravity);
export const pressure = (force, area) => force / area;
export const current = (voltage, resistance) => voltage / resistance;
export const induction = (turns, field, area, omega, angle) =>
  turns * field * area * omega * Math.sin(angle);
export const thinLens = (f, u) =>
  Math.abs(1 / f - 1 / u) < 1e-12 ? Infinity : 1 / (1 / f - 1 / u);
export const signalArrival = (time, delay) => time - delay;
export const flowRate = (area, velocity) => area * velocity;
export const magneticMoment = (turns, current, area) => turns * current * area;
export const transferPower = (torque, omega) => torque * omega;
// Fourth-order integration for two coupled first-order states.
export function rk4(a, b, h, rate) {
  const k1 = rate(a, b),
    k2 = rate(a + (h * k1[0]) / 2, b + (h * k1[1]) / 2);
  const k3 = rate(a + (h * k2[0]) / 2, b + (h * k2[1]) / 2),
    k4 = rate(a + h * k3[0], b + h * k3[1]);
  return [
    a + (h * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])) / 6,
    b + (h * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])) / 6,
  ];
}
