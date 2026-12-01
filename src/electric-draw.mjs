import { tau, angularSpeed, clamp } from "./physics.mjs";
import {
  line,
  path,
  rect,
  circle,
  label,
  chart,
  axis,
  ink,
  green,
  gold,
  rust,
  blue,
  paper,
  part,
} from "./drawing.mjs";
function rotor(cx, cy, angle, polarity = false) {
  const half = 42 * Math.sin(angle),
    depth = 12 * Math.cos(angle);
  let body =
    rect(cx - 97, cy - 47, 32, 94, "#ce9275") +
    rect(cx + 65, cy - 47, 32, 94, "#9cb6af") +
    label(cx - 81, cy + 4, "N") +
    label(cx + 81, cy + 4, "S");
  for (const dy of [-22, 0, 22])
    body += line(
      cx - 63,
      cy + dy,
      cx + 63,
      cy + dy,
      "#829786",
      1,
      'stroke-dasharray="4 3"',
    );
  body +=
    line(cx, cy - 65, cx, cy + 70, ink, 3) +
    path(
      "M" +
        (cx - half) +
        " " +
        (cy - 33 - depth) +
        " L" +
        (cx + half) +
        " " +
        (cy - 33 + depth) +
        " V" +
        (cy + 33 + depth) +
        " L" +
        (cx - half) +
        " " +
        (cy + 33 - depth) +
        " Z",
      rust,
      "none",
      5,
    );
  if (polarity)
    body +=
      label(cx + half, cy + 3, Math.cos(angle) >= 0 ? "↑" : "↓") +
      circle(cx - 6, cy + 56, 5, gold) +
      circle(cx + 6, cy + 56, 5, rust);
  return body;
}
export function motor(p, s, m) {
  return (
    part("Stator and armature", rotor(165, 125, s.angle, true)) +
    label(165, 228, "Stator · rotating armature · commutator") +
    rect(322, 57, 156, 111, paper) +
    label(400, 82, "Armature circuit") +
    path("M345 101 H362 l4 -7 7 14 7 -14 7 14 5 -7 H449 V138 H343 V110", ink) +
    line(338, 108, 352, 108, rust, 3) +
    line(341, 112, 349, 112, rust, 2) +
    label(399, 134, "back emf") +
    label(400, 192, "Winding current " + m.amps.toFixed(2) + " A") +
    label(400, 218, "Field " + p.field.toFixed(2) + " T")
  );
}
export function generator(p, s, m) {
  const points = Array.from({ length: 121 }, (_, i) => {
    const a = m.angle - angularSpeed(p.rpm) * 2 * (1 - i / 120);
    return [i / 120, 0.5 + (0.5 * Math.sin(a) * m.peak) / 40];
  });
  return (
    part("Rotating coil", rotor(122, 120, m.angle)) +
    label(122, 215, "Coil between poles") +
    chart(260, 62, 235, 114, points, "Voltage · ±40 V · last 2 s") +
    circle(495, 119 - (114 * 0.5 * m.voltage) / 40, 4, rust) +
    label(377, 39, "Open-circuit waveform")
  );
}
export function transformer(p, s, m) {
  let d =
    path("M135 61 H388 V184 H135 Z", ink, "none", 22) +
    path("M135 61 H388 V184 H135 Z", "#91a796", "none", 16);
  const winding = (x, n, color) => {
    let coil = "";
    const lines = Math.max(3, Math.round(n / 6)),
      space = 90 / lines;
    for (let i = 0; i < lines; i++)
      coil += path(
        "M" +
          (x - 18) +
          " " +
          (77 + i * space) +
          " Q" +
          (x + 22) +
          " " +
          (67 + i * space) +
          " " +
          (x + 18) +
          " " +
          (82 + i * space),
        color,
        "none",
        4,
      );
    return coil;
  };
  return (
    d +
    part("Primary winding", winding(135, p.primary, rust)) +
    part("Secondary winding", winding(388, p.secondary, blue)) +
    path("M117 77 H72 V164 H117", rust) +
    path("M406 77 H459 V97 l-5 5 10 8 -10 8 10 8 -5 5 V164 H406", blue) +
    circle(72, 119, 14, paper) +
    label(72, 124, "~") +
    circle(259 + 60 * Math.sin(m.phase), 61, 5, gold) +
    label(264, 113, "Shared core") +
    label(
      264,
      137,
      Math.cos(m.phase) >= 0 ? "Flux increasing" : "Flux decreasing",
    ) +
    label(135, 220, "Primary · " + p.primary + " turns") +
    label(388, 220, "Secondary · " + p.secondary + " turns")
  );
}
export function transistor(p, s, m) {
  const x = 246,
    y = 46,
    w = 245,
    h = 144,
    imax = (p.volts / p.resistance) * 1.16,
    map = (v, i) => [x + (w * v) / p.volts, y + h - (h * i) / imax];
  let curves = rect(x, y, w, h, paper);
  for (const frac of [0.2, 0.4, 0.6, 0.8, 1]) {
    const ic = imax * frac * 0.89,
      a = map(0, 0),
      b = map(0.2, ic),
      c = map(p.volts, ic);
    curves += path("M" + a + " L" + b + " L" + c, green, "none", 1.5);
  }
  const lo = map(0, p.volts / p.resistance),
    hi = map(p.volts, 0),
    point = map(m.vce, m.amps);
  return (
    part(
      "Base and collector circuit",
      path(
        "M119 47 V61 l-5 4 10 8 -10 8 10 8 -5 4 V106 L92 125 M92 140 L119 157 V182 M48 131 H86 M88 111 V153",
        ink,
        "none",
        2.5,
      ) +
        circle(91, 131, 32, "none") +
        label(120, 37, "+ Vcc") +
        label(56, 119, "Base") +
        label(130, 119, "Collector", "start") +
        label(119, 204, "Emitter"),
    ) +
    curves +
    line(...lo, ...hi, rust, 2) +
    circle(...point, 5, ink) +
    label(365, 213, "Collector–emitter voltage (V)") +
    label(364, 30, "Collector current vs voltage") +
    label(365, 238, "Orange · load line     Dot · operating point")
  );
}
