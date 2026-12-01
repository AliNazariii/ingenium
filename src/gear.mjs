import { fmt } from "./html.mjs";
import { gearTrain, angleAt, degrees } from "./physics.mjs";
export const gearLab = {
  controls: [
    [
      "train",
      "آرایش چرخ‌دنده‌ها",
      0,
      2,
      1,
      0,
      ["دو چرخ‌دنده", "با چرخ‌دندهٔ هرزگرد", "قطار مرکب"],
    ],
    ["driver", "تعداد دندانه‌های محرک", 12, 48, 1, 20, "دندانه"],
    ["output", "تعداد دندانه‌های متحرک", 12, 64, 1, 40, "دندانه"],
    [
      "middle",
      "تعداد دندانه‌های چرخ میانی",
      12,
      48,
      1,
      30,
      "دندانه",
      (p) => p.train > 0,
    ],
    [
      "pinion",
      "تعداد دندانه‌های پینیون هم‌محور",
      10,
      32,
      1,
      12,
      "دندانه",
      (p) => p.train === 2,
    ],
    ["rpm", "سرعت محرک", 5, 120, 1, 30, "دور بر دقیقه"],
    ["torque", "گشتاور ورودی", 0.1, 3, 0.1, 1, "N·m"],
  ],
  presets: [
    ["کاهش سرعت", { driver: 20, output: 40 }],
    ["افزایش سرعت", { driver: 40, output: 20 }],
    ["قطار مرکب", { train: 2 }],
  ],
  read(p, s) {
    const m = gearTrain(p);
    return {
      ...m,
      metrics: [
        ["سرعت خروجی", m.output, "دور بر دقیقه"],
        ["گشتاور خروجی", m.torque, "N·m"],
        ["نسبت کاهش سرعت", m.ratio, "به ۱"],
      ],
      cause:
        "چرخ‌دندهٔ خروجی " +
        (m.output < 0 ? "خلاف جهت" : "هم‌جهت با") +
        " محرک می‌چرخد. هر جفت چرخ‌دنده با درگیری خارجی، جهت چرخش را وارونه می‌کند. در توان برابر، به همان نسبت که سرعت محور کم می‌شود، گشتاور آن افزایش می‌یابد.",
    };
  },
  limits:
    "چرخ‌دنده‌ها صلب‌اند، دندانه‌های بیرونی دارند و گام دندانه‌هایشان یکسان است. مدل از لقی، اصطکاک یاتاقان، لَختی و تغییر شکل دندانه‌ها صرف‌نظر می‌کند. مقدار گشتاور برای چرخش با سرعت ثابت گزارش می‌شود.",
  trials: [
    [{ driver: 20, output: 20 }, { output: 40 }],
    [{ train: 0 }, { train: 1 }],
  ],
};
const outlines = new Map();
export function wheel(x, y, r, teeth, angle, fill = "#d8a968") {
  const key = r + "|" + teeth;
  let points = outlines.get(key);
  if (!points) {
    const outline = [];
    for (let n = 0; n < teeth; n++)
      for (const [phase, size] of [
        [-0.43, 0.94],
        [-0.25, 1.055],
        [0.25, 1.055],
        [0.43, 0.94],
      ]) {
        const a = (2 * Math.PI * (n + phase)) / teeth;
        outline.push(
          [
            (r * size * Math.cos(a)).toFixed(2),
            (r * size * Math.sin(a)).toFixed(2),
          ].join(","),
        );
      }
    points = outline.join(" ");
    // Limit memory when visitors sweep through hundreds of configurations.
    if (outlines.size >= 128) outlines.clear();
    outlines.set(key, points);
  }
  return (
    '<g transform="translate(' +
    x +
    " " +
    y +
    ") rotate(" +
    angle +
    ')"><polygon points="' +
    points +
    '" fill="' +
    fill +
    '" stroke="currentColor" stroke-width="1.5"/><circle r="' +
    r * 0.72 +
    '" fill="#f3efdf" stroke="currentColor"/>' +
    [0, 60, 120]
      .map(
        (a) =>
          '<path transform="rotate(' +
          a +
          ')" d="M-' +
          r * 0.72 +
          " 0 H" +
          r * 0.72 +
          '" stroke="' +
          fill +
          '" stroke-width="' +
          Math.max(3, r * 0.16) +
          '"/>',
      )
      .join("") +
    '<circle r="' +
    r * 0.18 +
    '" fill="' +
    fill +
    '" stroke="currentColor"/><circle r="' +
    Math.max(2, r * 0.07) +
    '" fill="currentColor"/><circle cx="' +
    r * 0.84 +
    '" r="2.8" fill="currentColor"/></g>'
  );
}
export function gearDiagram(p, s, m) {
  const n =
    p.train === 0 ? [p.driver, p.output] : [p.driver, p.middle, p.output];
  const k = Math.min(
      3,
      440 /
        (n.reduce((a, b) => a + b) +
          (p.train === 2 ? p.pinion - p.middle : 0) / 2),
    ),
    r = n.map((t) => (t * k) / 2);
  const positions = [0, r[0] + r[1]];
  if (p.train)
    positions.push(
      positions[1] + (p.train === 2 ? (p.pinion * k) / 2 : r[1]) + r[2],
    );
  const start = (540 - positions.at(-1) - r.at(-1) + r[0]) / 2;
  const speeds = p.train
    ? [p.rpm, m.intermediate, m.output]
    : [p.rpm, m.output];
  const phases = [0, 180 + 180 / n[1]];
  if (p.train)
    phases.push(
      180 + 180 / n[2] - (phases[1] * (p.train === 2 ? p.pinion : n[1])) / n[2],
    );
  return (
    '<path class="axis" d="M30 117 H510"/>' +
    n
      .map((t, i) => {
        const x = start + positions[i],
          angle = degrees(angleAt(speeds[i], s.t)) + phases[i];
        const role =
          i === 0
            ? "محرک"
            : i === n.length - 1
              ? "خروجی"
              : p.train === 2
                ? "محور مشترک"
                : "هرزگرد";
        return (
          '<g data-part="' +
          role +
          '">' +
          wheel(x, 117, r[i], t, angle, i === 0 ? "#d89a64" : "#93ad99") +
          (p.train === 2 && i === 1
            ? wheel(x, 117, (p.pinion * k) / 2, p.pinion, angle, "#dfba79")
            : "") +
          '<text x="' +
          x +
          '" y="224" text-anchor="middle">' +
          role +
          '</text><text x="' +
          x +
          '" y="242" text-anchor="middle">' +
          fmt(t) +
          " دندانه</text></g>"
        );
      })
      .join("")
  );
}

// A parts tray retains the model's tooth counts and shaft angles when the
// train is paused. The compound shaft exposes its separate wheel and pinion.
export function gearParts(p, s, m) {
  const parts = [{ name: "محرک", teeth: p.driver, speed: p.rpm }];
  if (p.train)
    parts.push({
      name: p.train === 2 ? "چرخ هم‌محور" : "هرزگرد",
      teeth: p.middle,
      speed: m.intermediate,
    });
  if (p.train === 2)
    parts.push({
      name: "پینیون هم‌محور",
      teeth: p.pinion,
      speed: m.intermediate,
    });
  parts.push({ name: "خروجی", teeth: p.output, speed: m.output });
  const spacing = 480 / parts.length;
  const scale = Math.min(
    1.6,
    (spacing * 0.4) / Math.max(...parts.map((part) => part.teeth)),
  );
  return (
    '<text x="270" y="33" text-anchor="middle">قطعات جداشده · حرکت متوقف است · مقادیر برای قطعات درگیر محاسبه شده‌اند</text>' +
    parts
      .map(({ name, teeth, speed }, i) => {
        const x = 30 + (i + 0.5) * spacing,
          y = 121;
        return (
          '<g data-part="' +
          name +
          '"><path class="axis" d="M' +
          x +
          ' 60 V185"/>' +
          wheel(
            x,
            y,
            teeth * scale,
            teeth,
            degrees(angleAt(speed, s.t)),
            i === 0 ? "#d89a64" : "#93ad99",
          ) +
          '<text x="' +
          x +
          '" y="208" text-anchor="middle">' +
          name +
          '</text><text x="' +
          x +
          '" y="229" text-anchor="middle">' +
          fmt(teeth) +
          " دندانه</text></g>"
        );
      })
      .join("")
  );
}
