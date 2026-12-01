import {
  angularSpeed,
  angleAt,
  sliderCrank,
  pressure,
  potential,
  period,
  radians,
  degrees,
  tau,
  rk4,
  viscousDrag,
  clamp,
  springForce,
  transferPower,
} from "./physics.mjs";
export const steam = {
  controls: [
    ["dp", "Model pressure difference", 5, 60, 1, 20, "kPa"],
    ["cutoff", "Admission cutoff", 20, 100, 5, 60, "% stroke"],
    ["rpm", "Crank speed", 5, 90, 1, 30, "rpm"],
    ["load", "Shaft load", 0, 8, 0.1, 1, "N·m"],
  ],
  presets: [
    ["Early cutoff", { cutoff: 30 }],
    ["Long admission", { cutoff: 90 }],
    ["Heavy load", { load: 7 }],
  ],
  read(p, s) {
    const angle = angleAt(p.rpm, s.t),
      stroke = 0.1,
      radius = stroke / 2,
      rod = 0.18,
      area = 0.004;
    const position =
      1 - (sliderCrank(angle, radius, rod) - (rod - radius)) / stroke;
    const rightward = Math.sin(angle) >= 0,
      travel = rightward ? position : 1 - position,
      admission = travel <= p.cutoff / 100;
    const work = (2 * p.dp * 1000 * area * stroke * p.cutoff) / 100,
      power = (work * p.rpm) / 60,
      margin = power - transferPower(p.load, angularSpeed(p.rpm));
    return {
      angle,
      position,
      rightward,
      admission,
      metrics: [
        ["Work / revolution", work, "J"],
        ["Indicated power", power, "W"],
        ["Power after load", margin, "W"],
      ],
      cause:
        "The " +
        (rightward ? "left" : "right") +
        " chamber is on its working stroke. " +
        (admission ? "Admission is open." : "Admission has closed.") +
        (margin < 0
          ? " The imposed speed requires external power at this load."
          : " The pressure difference supplies the shaft load at this speed."),
    };
  },
  limits:
    "Illustrative double-acting cylinder with a 0.004 m² piston and 0.10 m stroke. Full pressure during admission, zero net pressure afterwards. Crank speed is imposed. Expansion, heat loss and flywheel dynamics are omitted.",
  trials: [
    [{ dp: 15 }, { dp: 30 }],
    [{ cutoff: 30 }, { cutoff: 70 }],
  ],
};
export const clock = {
  controls: [
    ["length", "Pendulum length", 0.25, 1.5, 0.01, 1, "m"],
    ["amplitude", "Swing amplitude", 2, 14, 1, 6, "°"],
    ["height", "Starting weight height", 0.2, 2, 0.1, 1, "m"],
  ],
  presets: [
    ["Seconds pendulum", { length: 0.99 }],
    ["Short regulator", { length: 0.5 }],
    ["Fully wound", { height: 2 }],
  ],
  read(p, s) {
    const T = period(p.length, 9.81) * (1 + radians(p.amplitude) ** 2 / 16),
      release = 0.0005,
      max = Math.floor(p.height / release);
    const beats = Math.min(max, Math.floor((s.t * 2) / T)),
      height = p.height - beats * release;
    const angle =
      beats === max ? 0 : radians(p.amplitude) * Math.cos((tau * s.t) / T);
    return {
      angle,
      beats,
      height,
      metrics: [
        ["Beat interval", T / 2, "s"],
        ["Indicated time", beats, "s"],
        ["Weight reserve", potential(1, height), "J"],
      ],
      cause:
        beats === max
          ? "The weight has finished its modeled descent. Reset to wind the clock."
          : "The escapement releases one tooth per half swing. A dial calibrated to one second per beat counts those releases.",
    };
  },
  limits:
    "One kilogram driving weight, 0.5 mm descent per beat, ideal escapement and fixed swing amplitude. The leading finite-amplitude correction applies over the restricted angle range. The dial counts one second per beat.",
  trials: [
    [{ length: 0.5 }, { length: 1.2 }, 10],
    [{ height: 0.5 }, { height: 1 }, 2],
  ],
};
export const hydraulic = {
  controls: [
    ["a1", "Input piston area", 1, 12, 1, 4, "cm²"],
    ["a2", "Output piston area", 12, 60, 1, 24, "cm²"],
    ["force", "Applied force", 5, 100, 5, 40, "N"],
    ["stroke", "Input stroke", 1, 10, 0.5, 6, "cm"],
  ],
  presets: [
    ["Balanced areas", { a1: 12, a2: 12 }],
    ["High advantage", { a1: 2, a2: 40 }],
  ],
  read(p, s) {
    const pa = pressure(p.force, p.a1 * 1e-4),
      out = pa * p.a2 * 1e-4,
      travel = (p.stroke * p.a1) / p.a2;
    return {
      travel,
      fraction: Math.min(1, s.t / 2),
      metrics: [
        ["Pressure", pa / 1000, "kPa"],
        ["Output force", out, "N"],
        ["Full output travel", travel, "cm"],
      ],
      cause:
        "Each piston sweeps the same volume. Over the full stroke, the output moves " +
        ((travel / p.stroke) * 100).toFixed(1) +
        "% of the input travel. The drawing follows one stroke over two seconds.",
    };
  },
  limits:
    "Incompressible fluid, equal piston elevations, rigid seals and matched external load. The prescribed stroke illustrates displacement. Readouts give the force and full-stroke distance, with no pump or pressure transients.",
  trials: [
    [{ a2: 20 }, { a2: 40 }, 2],
    [{ stroke: 3 }, { stroke: 6 }, 2],
  ],
};
export const bicycle = {
  controls: [
    ["front", "Chainring teeth", 28, 56, 1, 42, "teeth"],
    ["rear", "Sprocket teeth", 12, 36, 1, 21, "teeth"],
    ["cadence", "Pedal cadence", 20, 120, 1, 60, "rpm"],
    ["diameter", "Wheel diameter", 0.5, 0.8, 0.01, 0.7, "m"],
  ],
  presets: [
    ["Hill climb", { front: 30, rear: 34 }],
    ["Fast road", { front: 52, rear: 13 }],
  ],
  read(p, s) {
    const ratio = p.front / p.rear,
      rpm = p.cadence * ratio;
    return {
      angle: angleAt(p.cadence, s.t),
      rearAngle: angleAt(rpm, s.t),
      metrics: [
        ["Wheel speed", rpm, "rpm"],
        ["Road speed", ((Math.PI * p.diameter * rpm) / 60) * 3.6, "km/h"],
        ["Torque ratio", 1 / ratio, ":1"],
      ],
      cause:
        "Each pedal revolution pulls " +
        p.front +
        " teeth of chain past both wheels. With " +
        p.rear +
        " rear teeth, the wheel turns " +
        ratio.toFixed(2) +
        " times per crank revolution.",
    };
  },
  limits:
    "Rigid, no-slip chain in one gear, freewheel engaged, rolling without tire slip. Wheel speed is kinematic. Air drag, chain stretch, rider power and rolling resistance are omitted.",
  trials: [
    [{ rear: 16 }, { rear: 32 }],
    [{ cadence: 40 }, { cadence: 80 }],
  ],
};
export const pendulum = {
  controls: [
    ["length", "Length", 0.25, 2, 0.05, 1, "m"],
    ["gravity", "Gravity", 1.6, 15, 0.01, 9.81, "m/s²"],
    ["angle", "Release angle", 2, 100, 1, 12, "°"],
    ["damping", "Damping", 0, 1.5, 0.05, 0, "s⁻¹"],
  ],
  presets: [
    ["Small swing", { angle: 5 }],
    ["Wide swing", { angle: 85 }],
    ["Lunar gravity", { gravity: 1.62 }],
  ],
  init: (p) => ({
    theta: radians(p.angle),
    velocity: 0,
    lastCross: null,
    measured: null,
  }),
  tick(p, s, h) {
    const [q, v] = rk4(s.theta, s.velocity, h, (a, b) => [
      b,
      (-p.gravity / p.length) * Math.sin(a) + viscousDrag(p.damping, b),
    ]);
    if (s.theta > 0 && q <= 0) {
      const t = s.t + (h * s.theta) / (s.theta - q);
      if (s.lastCross !== null) s.measured = t - s.lastCross;
      s.lastCross = t;
    }
    s.theta = q;
    s.velocity = v;
  },
  read(p, s) {
    return {
      metrics: [
        ["Angle", degrees(s.theta), "°"],
        ["Small-angle period", period(p.length, p.gravity), "s"],
        ["Measured period", s.measured ?? "Pending", "s"],
      ],
      cause:
        "The solid bob follows the nonlinear equation. The outline shows the undamped small-angle solution. A timer measures the interval between consecutive downward zero crossings.",
    };
  },
  limits:
    "Point mass on a rigid massless rod. Linear angular damping. RK4 integration with steps no larger than 1/120 s. A measured period appears after two crossings in the same direction.",
  trials: [
    [{ angle: 5 }, { angle: 85 }, 6],
    [{ angle: 5, length: 0.4 }, { length: 1.6 }, 8],
  ],
};
export const governor = {
  controls: [
    ["load", "Opposing load", 0.1, 1.5, 0.05, 0.6, "N·m"],
    ["gain", "Feedback gain", 0.1, 3, 0.1, 1, "N·m·s/rad"],
    ["damping", "Shaft drag", 0.02, 0.16, 0.01, 0.06, "N·m·s/rad"],
  ],
  presets: [
    ["Gentle regulation", { gain: 0.3 }],
    ["Fast correction", { gain: 2.8, damping: 0.03 }],
  ],
  live: ["load", "gain", "damping"],
  init: () => ({
    omega: 10,
    drive: 1.2,
    angle: 0,
    history: [[0, 10]],
    nextSample: 0.05,
  }),
  tick(p, s, h) {
    const derivative = (w, drive) => {
      const command = clamp(1.2 + springForce(p.gain, w - 10), 0, 3.8);
      return [
        (drive - p.load + viscousDrag(p.damping, w)) / 0.35,
        (command - drive) / 0.65,
      ];
    };
    const [omega, drive] = rk4(s.omega, s.drive, h, derivative);
    s.angle += ((s.omega + omega) * h) / 2;
    s.omega = omega;
    s.drive = drive;
    if (s.t + h >= s.nextSample) {
      s.history.push([s.t + h, omega]);
      if (s.history.length > 160) s.history.shift();
      s.nextSample += 0.05;
    }
  },
  read(p, s) {
    return {
      metrics: [
        ["Shaft speed", s.omega, "rad/s"],
        ["Drive torque", s.drive, "N·m"],
        ["Speed error", 10 - s.omega, "rad/s"],
      ],
      cause:
        s.omega < 10
          ? "The shaft is below the target of 10 rad/s. The governor requests more drive torque as the regulator follows with a lag."
          : "At or above the target of 10 rad/s, outward flyweight motion trims the drive. The trace retains the last eight seconds.",
    };
  },
  limits:
    "A lumped inertia of 0.35 kg·m², first-order actuator lag of 0.65 s and a proportional speed regulator represent governor feedback. Flyweight position illustrates sensed speed. It is not a full linkage solution.",
  trials: [
    [{ load: 0.6 }, { load: 1.2 }, 3],
    [{ load: 1.15, gain: 0.3 }, { gain: 2.8 }, 3],
  ],
};
