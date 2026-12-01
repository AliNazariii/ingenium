import { fmt } from "./html.mjs";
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
import { clamp } from "./physics.mjs";
function lens(x, y, height = 59) {
  return path(
    "M" +
      x +
      " " +
      (y - height) +
      " Q" +
      (x - 18) +
      " " +
      y +
      " " +
      x +
      " " +
      (y + height) +
      " Q" +
      (x + 18) +
      " " +
      y +
      " " +
      x +
      " " +
      (y - height) +
      " Z",
    ink,
    "#c4d9ce",
    1.5,
  );
}
export function telescope(p, s, m) {
  const axisY = 125,
    x1 = 85,
    scale = Math.min(0.99, 325 / p.spacing),
    x2 = x1 + p.spacing * scale,
    alpha = 0.065;
  let d =
    axis(20, axisY, 519) +
    lens(x1, axisY) +
    lens(x2, axisY) +
    label(x1, 223, "شیئی") +
    label(x2, 223, "چشمی");
  for (const [h, col] of [
    [-25, blue],
    [5, rust],
    [28, ink],
  ]) {
    const slope = (Number.isFinite(m.u) ? h / m.u : 0) - alpha,
      after = slope - h / p.objective,
      atEye = h + p.spacing * after,
      exit = after - atEye / p.eye;
    d += path(
      "M18 " +
        (axisY - h * scale + slope * (x1 - 18)) +
        " L" +
        x1 +
        " " +
        (axisY - h * scale) +
        " L" +
        x2 +
        " " +
        (axisY - atEye * scale) +
        " L520 " +
        (axisY - atEye * scale - exit * (520 - x2)),
      col,
      "none",
      1.8,
    );
  }
  const fx = x1 + m.image * scale;
  return (
    d +
    circle(fx, axisY + alpha * m.image * scale, 3, rust) +
    label(265, 24, "ردگیری پرتوهای نزدیک به محور") +
    label(265, 246, "فاصلهٔ دو عدسی " + fmt(p.spacing) + " میلی‌متر")
  );
}
export function camera(p, s, m) {
  const lensX = 169,
    axisY = 124,
    fx = 385,
    sensorX = clamp(fx + 400 * (m.sensor / m.v - 1), 300, 470),
    half = clamp(m.aperture * 2.7, 4, 80);
  let d =
    axis(15, axisY, 506) +
    lens(lensX, axisY, 84) +
    rect(lensX - 6, 38, 12, Math.max(1, 85 - half), ink) +
    rect(lensX - 6, axisY + half, 12, Math.max(1, 84 - half), ink);
  for (const sign of [-1, 1])
    d += path(
      "M20 " +
        (axisY + sign * half * 1.25) +
        " L" +
        lensX +
        " " +
        (axisY + sign * half) +
        " L" +
        fx +
        " " +
        axisY +
        " L489 " +
        (axisY - (sign * half * (489 - fx)) / (fx - lensX)),
      sign > 0 ? rust : blue,
    );
  return (
    d +
    line(sensorX, 52, sensorX, 192, green, 5) +
    circle(fx, axisY, 3, ink) +
    label(lensX, 224, "عدسی و دیافراگم") +
    label(sensorX, 211, "حسگر") +
    label(270, 24, "مخروط پرتوها · فاصلهٔ صفحه‌ها بزرگ‌نمایی شده است") +
    label(270, 246, "زمان باز بودن شاتر " + fmt(p.shutter) + " میلی‌ثانیه")
  );
}
export function telegraph(p, s, m) {
  let tx =
    rect(31, 138, 110, 12, green) +
    circle(56, 126, 6, ink) +
    line(56, 125, 124, m.tx ? 132 : 107, rust, 5) +
    circle(124, 133, 4, gold);
  const last = m.seq.duration + p.delay + 2 * m.seq.unit,
    scale = 442 / Math.max(last, 0.1);
  let pulse = axis(48, 198, 490);
  for (const mark of m.seq.marks)
    pulse += rect(
      48 + mark.start * scale,
      182,
      Math.max(1, (mark.end - mark.start) * scale),
      15,
      gold,
      0,
    );
  const wire = Array.from({ length: 28 }, (_, index) => {
    const distance = (index + 0.5) / 28,
      localTime = s.t - p.delay * distance;
    if (
      !m.seq.marks.some(
        (mark) => localTime >= mark.start && localTime < mark.end,
      )
    )
      return "";
    return line(
      204 + (170 * index) / 28,
      78,
      204 + (170 * (index + 1)) / 28,
      78,
      rust,
      5,
    );
  }).join("");
  return (
    part("کلید فرستنده", tx) +
    path("M125 131 H204 V78 H374 V132 H421", m.tx ? rust : ink) +
    wire +
    part(
      "رلهٔ گیرنده",
      rect(393, 132, 90, 17, green) +
        rect(423, 105, 24, 27, gold) +
        line(406, m.rx ? 102 : 91, 467, 98, ink, 4),
    ) +
    label(82, 170, m.tx ? "کلید بسته" : "کلید باز") +
    label(438, 170, m.rx ? "رله وصل" : "رله قطع") +
    pulse +
    line(
      48 + clamp(m.remote * scale, 0, 442),
      176,
      48 + clamp(m.remote * scale, 0, 442),
      201,
      rust,
      2,
    ) +
    label(270, 229, "نشانه‌های کدگذاری‌شده و نشانگر زمان گیرنده")
  );
}
export function refrigerator(p, s, m) {
  const pts = [
      [146, 170],
      [145, 73],
      [386, 73],
      [386, 170],
    ],
    i = Math.floor(m.phase),
    f = m.phase - i,
    a = pts[i],
    b = pts[(i + 1) % 4];
  return (
    path("M146 170 V73 H386 V170 H146", ink, "none", 4) +
    rect(82, 105, 109, 32, "#d7e4dc") +
    label(136, 126, "تبخیر ↑") +
    rect(207, 53, 125, 36, gold, 7) +
    label(270, 76, "تراکم →") +
    rect(349, 104, 121, 34, "#e6c1a8") +
    label(409, 126, "چگالش ↓") +
    rect(207, 151, 121, 37, "#d5dcc7") +
    label(267, 175, "← انبساط") +
    label(91, 41, "مخزن سرد") +
    label(438, 41, "مخزن گرم") +
    circle(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 6, rust) +
    label(270, 225, "گرما در تبخیرکننده جذب و در چگالنده دفع می‌شود")
  );
}
