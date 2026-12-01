import {
  tau,
  angleAt,
  angularSpeed,
  current,
  induction,
  magneticMoment,
  clamp,
} from "./physics.mjs";
export const motor = {
  controls: [
    ["volts", "Supply voltage", 1, 9, 0.5, 4, "V"],
    ["load", "Load torque", 0, 0.12, 0.005, 0.025, "N·m"],
    ["field", "Magnetic field", 0.2, 0.8, 0.05, 0.5, "T"],
  ],
  presets: [
    ["Light load", { load: 0.01 }],
    ["High load", { load: 0.1 }],
    ["Weak field", { field: 0.25 }],
  ],
  init: () => ({ omega: 0, angle: 0 }),
  live: ["volts", "field", "load"],
  tick(p, s, h) {
    const k = magneticMoment(100, 1, 0.002) * p.field,
      drag = 0.002,
      R = 4,
      J = 0.003;
    const equilibrium = ((k * p.volts) / R - p.load) / (drag + (k * k) / R);
    const a = (drag + (k * k) / R) / J;
    const time =
      equilibrium < 0 ? Math.min(h, Math.log1p(s.omega / -equilibrium) / a) : h;
    const decay = Math.exp(-a * time);
    s.angle += equilibrium * time + ((s.omega - equilibrium) * (1 - decay)) / a;
    s.omega =
      time < h ? 0 : Math.max(0, equilibrium + (s.omega - equilibrium) * decay);
  },
  read(p, s) {
    const k = 0.2 * p.field,
      amps = current(p.volts - k * s.omega, 4);
    return {
      amps,
      metrics: [
        ["Shaft speed", (s.omega * 60) / tau, "rpm"],
        ["Current", amps, "A"],
        ["Motor torque", k * amps, "N·m"],
      ],
      cause:
        s.omega < 0.01
          ? "At rest the back emf is zero. Shaft motion begins when motor torque exceeds the opposing load."
          : "Rotation creates a back emf. The commutator swaps the rotor connections every half turn to sustain the torque direction.",
    };
  },
  limits:
    "Average DC motor with kₜ = kₑ = NBA, 100 turns, 0.002 m² coil, 4 Ω winding and linear viscous drag. Ideal commutation, no inductance or cogging. Opposing load can stall the shaft. Diagram shows a representative turn.",
  trials: [
    [{ volts: 3 }, { volts: 6 }, 8],
    [{ volts: 5, load: 0.02 }, { load: 0.07 }, 8],
  ],
};
export const generator = {
  controls: [
    ["rpm", "Rotation speed", 5, 120, 1, 30, "rpm"],
    ["turns", "Coil turns", 10, 200, 5, 100, "turns"],
    ["field", "Field strength", 0.1, 1, 0.05, 0.5, "T"],
    ["phase", "Starting coil angle", 0, 355, 5, 0, "°"],
  ],
  presets: [
    ["Slow rotation", { rpm: 15 }],
    ["Fast rotation", { rpm: 90 }],
    ["Quarter turn", { phase: 90 }],
  ],
  read(p, s) {
    const omega = angularSpeed(p.rpm),
      angle = angleAt(p.rpm, s.t) + (p.phase * Math.PI) / 180,
      peak = p.turns * p.field * 0.015 * omega,
      voltage = induction(p.turns, p.field, 0.015, omega, angle);
    return {
      angle,
      peak,
      voltage,
      metrics: [
        ["Induced voltage", voltage, "V"],
        ["Peak voltage", peak, "V"],
        ["Frequency", p.rpm / 60, "Hz"],
      ],
      cause:
        "The coil sweeps through a uniform field. A faster change in linked flux produces a larger voltage. The signed trace shows the past two seconds at this speed.",
    };
  },
  limits:
    "Open-circuit sinusoidal emf in a uniform magnetic field. Coil area 0.015 m². Ideal slip rings. Wire resistance, electrical loading and field distortion are omitted.",
  trials: [
    [{ rpm: 30 }, { rpm: 60 }],
    [{ turns: 50 }, { turns: 100 }],
  ],
};
export const transformer = {
  controls: [
    ["primary", "Primary turns", 10, 100, 5, 40, "turns"],
    ["secondary", "Secondary turns", 10, 150, 5, 80, "turns"],
    ["volts", "Primary AC voltage", 1, 6, 0.5, 3, "V RMS"],
    ["resistance", "Load resistance", 10, 100, 5, 40, "Ω"],
  ],
  presets: [
    ["Step up", { primary: 30, secondary: 90 }],
    ["Step down", { primary: 80, secondary: 20 }],
  ],
  read(p, s) {
    const volts = (p.volts * p.secondary) / p.primary,
      amps = current(volts, p.resistance),
      power = volts * amps;
    return {
      volts,
      amps,
      phase: tau * s.t,
      metrics: [
        ["Secondary voltage", volts, "V RMS"],
        ["Secondary current", amps, "A RMS"],
        ["Input / output power", power, "W"],
      ],
      cause:
        "Each turn links the same changing flux. At " +
        (p.secondary / p.primary).toFixed(2) +
        " times the primary turns, the secondary has the same multiple of the primary voltage.",
    };
  },
  limits:
    "Ideal coupling, resistive load and sinusoidal 1 Hz input for viewing. No winding resistance, core saturation, magnetizing current or eddy-current losses. Winding drawing is schematic.",
  trials: [
    [{ primary: 40, secondary: 40 }, { secondary: 80 }],
    [
      { primary: 20, secondary: 30 },
      { primary: 40, secondary: 60 },
    ],
  ],
};
export const transistor = {
  controls: [
    ["base", "Base current", 0, 250, 1, 40, "µA"],
    ["beta", "Current gain β", 40, 200, 5, 100, ""],
    ["volts", "Collector supply", 2, 9, 0.5, 5, "V"],
    ["resistance", "Collector resistance", 100, 2000, 50, 500, "Ω"],
  ],
  presets: [
    ["Cutoff", { base: 0 }],
    ["Amplifying", { base: 30 }],
    ["Saturated", { base: 180 }],
  ],
  read(p) {
    const ceiling = (p.volts - 0.2) / p.resistance,
      amps = clamp(p.beta * p.base * 1e-6, 0, ceiling),
      vce = p.volts - amps * p.resistance;
    const region =
      p.base === 0 ? "Cutoff" : amps >= ceiling ? "Saturation" : "Active";
    return {
      amps,
      vce,
      ceiling,
      region,
      metrics: [
        ["Collector current", amps * 1000, "mA"],
        ["Collector voltage", vce, "V"],
        ["Region", region, ""],
      ],
      cause:
        region === "Cutoff"
          ? "Zero base drive leaves the collector path open in this model."
          : region === "Active"
            ? "Collector current follows β times base current. The load resistor converts that current change into an inverted voltage change."
            : "The collector circuit limits current. Additional base drive cannot lower the modeled collector voltage below 0.2 V.",
    };
  },
  limits:
    "A static piecewise NPN approximation with constant gain and 0.2 V saturation voltage. The load line and characteristic family are schematic DC solutions. No charge storage, leakage or thermal effects.",
  static: true,
  trials: [
    [{ base: 20 }, { base: 40 }],
    [{ base: 150 }, { base: 220 }],
  ],
};
