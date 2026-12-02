import { tau } from "./physics.mjs";
import { wheel } from "./gear.mjs";
import {
  line,
  path,
  rect,
  circle,
  label,
  spokes,
  part,
  ink,
  green,
  gold,
  rust,
  paper,
} from "./drawing.mjs";

const cellWidth = 176;
const rowHeight = 120;
export const partsViewBox = "0 0 540 398";

function assembled(pieces) {
  return pieces
    .map(({ name, shape, detail = "" }) => part(name, shape + detail))
    .join("");
}

// Center each frozen part in its own cell without changing its internal geometry.
function separated(pieces) {
  const cells = pieces.map(({ name, shape, center, scale }, i) => {
    const x = 534 - ((i % 3) + 0.5) * cellWidth;
    const y = 36 + Math.floor(i / 3) * rowHeight;
    const transform = `translate(${x} ${y + 40}) scale(${scale}) translate(${-center[0]} ${-center[1]})`;
    return part(
      name,
      `<rect class="part-cell" x="${x - 85}" y="${y}" width="170" height="114" rx="5"/>` +
        `<g transform="${transform}">${shape}</g>` +
        label(x, y + 102, name),
    );
  });
  return (
    '<g class="parts-sheet">' +
    label(270, 25, "قطعات جداشده · حرکت متوقف است") +
    cells.join("") +
    "</g>"
  );
}

function steamPieces(m) {
  const cx = 388,
    cy = 137,
    radius = 46,
    rod = 165.6;
  const kx = cx - radius * Math.cos(m.angle);
  const ky = cy + radius * Math.sin(m.angle);
  const px = kx - Math.sqrt(rod ** 2 - (ky - cy) ** 2);
  const head = px - 64,
    left = 104,
    right = 222;
  const valveX = m.rightward ? 125 : 164;
  return [
    {
      name: "منبع و لولهٔ بخار",
      shape:
        rect(14, 79, 51, 53, green, 12) +
        path("M25 79V68H55V79", ink, gold) +
        path("M45 68V47H161V77", rust, "none", 5),
      center: [88, 90],
      scale: 0.82,
      detail: label(42, 153, "بخار"),
    },
    {
      name: "محفظهٔ شیر",
      shape: rect(116, 76, 88, 24, gold),
      center: [160, 88],
      scale: 1.25,
    },
    {
      name: "شیر کشویی",
      shape: rect(valveX, 80, 30, 15, m.admission ? rust : green),
      center: [valveX + 15, 87.5],
      scale: 1.85,
      detail: label(163, 64, m.admission ? "ورود بخار" : "قطع بخار"),
    },
    {
      name: "سیلندر",
      shape: rect(left, 102, right - left, 70, paper),
      center: [(left + right) / 2, 137],
      scale: 0.94,
      // Steam shading describes the assembled chamber, not a removable component.
      detail:
        rect(
          m.rightward ? left : head + 7,
          105,
          Math.max(1, m.rightward ? head - left : right - head - 7),
          64,
          m.admission ? "#e7be91" : "#d4dfcb",
        ) + label(148, 200, "سیلندر و پیستون"),
    },
    {
      name: "پیستون و میلهٔ آن",
      shape: rect(head, 103, 7, 67, ink) + line(head + 7, cy, px, cy, ink, 7),
      center: [(head + px) / 2, cy],
      scale: 1,
    },
    {
      name: "چرخ طیار",
      shape: spokes(cx, cy, 72, m.angle, 10),
      center: [cx, cy],
      scale: 0.47,
      detail: label(cx, 240, "چرخ طیار"),
    },
    {
      name: "شاتون",
      shape:
        line(px, cy, kx, ky, ink, 8) +
        line(px, cy, kx, ky, gold, 4) +
        circle(px, cy, 5, paper),
      center: [(px + kx) / 2, (cy + ky) / 2],
      scale: 0.82,
      detail: label(270, 78, "شاتون"),
    },
    {
      name: "میل‌لنگ",
      shape: line(cx, cy, kx, ky, rust, 8) + circle(kx, ky, 5, paper),
      center: [(cx + kx) / 2, (cy + ky) / 2],
      scale: 1.25,
    },
  ];
}

function clockPieces(p, m) {
  const length = 65 + 55 * p.length;
  const x = 272 + length * Math.sin(m.angle),
    y = 81 + length * Math.cos(m.angle);
  const weightY = 127 - (m.height / p.height) * 40;
  const hand = (m.beats * tau) / 60 - Math.PI / 2;
  const tipX = 418 + 49 * Math.cos(hand),
    tipY = 110 + 49 * Math.sin(hand);
  const marks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * tau) / 12;
    return line(
      418 + 54 * Math.cos(a),
      110 + 54 * Math.sin(a),
      418 + 60 * Math.cos(a),
      110 + 60 * Math.sin(a),
    );
  }).join("");
  return [
    {
      name: "قرقره و بند",
      shape: spokes(77, 52, 21, m.beats * 0.08) + line(60, 63, 60, weightY),
      center: [77, (31 + weightY) / 2],
      scale: 67 / (weightY - 31),
    },
    {
      name: "وزنهٔ محرک",
      shape: rect(47, weightY, 26, 57, gold, 8),
      center: [60, weightY + 28.5],
      scale: 1.15,
      detail: label(60, 208, "وزنهٔ محرک"),
    },
    {
      name: "چرخ‌دندهٔ کوچک",
      shape: wheel(145, 90, 25, 16, (m.beats * 360) / 32, green),
      center: [145, 90],
      scale: 1,
    },
    {
      name: "چرخ‌دندهٔ بزرگ",
      shape: wheel(203, 90, 32, 20, (-m.beats * 360) / 40, gold),
      center: [203, 90],
      scale: 1,
    },
    {
      name: "چرخ گریز",
      shape: wheel(249, 63, 22, 15, (m.beats * 360) / 15, green),
      center: [249, 63],
      scale: 1.3,
    },
    {
      name: "لنگر گریز",
      shape: path("M222 50 Q244 16 269 45 L263 52", ink, "none", 5),
      center: [246, 42],
      scale: 1.9,
      detail: label(202, 22, "سازوکار گریز"),
    },
    {
      name: "آونگ",
      shape:
        line(272, 81, x, y, ink, 4) +
        circle(x, y, 14, gold) +
        circle(272, 81, 4, paper),
      center: [(272 + x) / 2, (81 + y + 10) / 2],
      scale: 66 / (length + 18),
      detail: label(272, 235, "تنظیم‌کننده"),
    },
    {
      name: "صفحهٔ ساعت",
      shape: circle(418, 110, 66, paper) + marks,
      center: [418, 110],
      scale: 0.52,
      detail: label(418, 200, "ثانیه‌شمار"),
    },
    {
      name: "عقربهٔ ثانیه‌شمار",
      shape: line(418, 110, tipX, tipY, rust, 3) + circle(418, 110, 4, ink),
      center: [(418 + tipX) / 2, (110 + tipY) / 2],
      scale: 1.25,
    },
  ];
}

export const steam = (p, s, m) =>
  assembled(steamPieces(m)) +
  path("M82 176 H235 M330 214 H448", ink, "none", 5);
export const steamParts = (p, s, m) => separated(steamPieces(m));
export const clock = (p, s, m) => assembled(clockPieces(p, m));
export const clockParts = (p, s, m) => separated(clockPieces(p, m));
