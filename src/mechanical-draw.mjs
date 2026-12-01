import { angleAt, degrees, radians, tau, period, clamp } from "./physics.mjs";
import { wheel } from "./gear.mjs";
import {
  line,
  path,
  rect,
  circle,
  label,
  spokes,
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
export function steam(p, s, m) {
  const cx = 388,
    cy = 137,
    r = 46,
    rod = 165.6,
    px =
      cx -
      Math.cos(m.angle) * r -
      Math.sqrt(rod ** 2 - (r * Math.sin(m.angle)) ** 2),
    kx = cx - r * Math.cos(m.angle),
    ky = cy + r * Math.sin(m.angle);
  const head = px - 64,
    left = 104,
    right = 222;
  return (
    part(
      "منبع بخار",
      rect(14, 79, 51, 53, green, 12) +
        path("M25 79V68H55V79", ink, gold) +
        path("M45 68V47H161V77", rust, "none", 5) +
        label(42, 153, "بخار"),
    ) +
    part(
      "محفظهٔ شیر",
      rect(116, 76, 88, 24, gold) +
        rect(m.rightward ? 125 : 164, 80, 30, 15, m.admission ? rust : green) +
        label(163, 64, m.admission ? "ورود بخار" : "قطع بخار"),
    ) +
    part(
      "سیلندر و پیستون",
      rect(left, 102, right - left, 70, paper) +
        rect(
          m.rightward ? left : head + 7,
          105,
          Math.max(1, m.rightward ? head - left : right - head - 7),
          64,
          m.admission ? "#e7be91" : "#d4dfcb",
        ) +
        rect(head, 103, 7, 67, ink) +
        line(head + 7, cy, px, cy, ink, 7) +
        label(148, 200, "سیلندر و پیستون"),
    ) +
    part(
      "چرخ طیار",
      spokes(cx, cy, 72, m.angle, 10) + label(cx, 240, "چرخ طیار"),
    ) +
    part(
      "شاتون و میل‌لنگ",
      line(px, cy, kx, ky, ink, 8) +
        line(px, cy, kx, ky, gold, 4) +
        line(cx, cy, kx, ky, rust, 8) +
        circle(kx, ky, 5, paper) +
        circle(px, cy, 5, paper) +
        label(270, 78, "شاتون"),
    ) +
    path("M82 176 H235 M330 214 H448", ink, "none", 5)
  );
}
export function clock(p, s, m) {
  const a = m.angle,
    L = 65 + 55 * p.length,
    x = 272 + L * Math.sin(a),
    y = 81 + L * Math.cos(a),
    weightY = 127 - (m.height / p.height) * 40;
  const hand = (m.beats * tau) / 60 - Math.PI / 2;
  return (
    part(
      "وزنهٔ در حال سقوط",
      spokes(77, 52, 21, m.beats * 0.08) +
        line(60, 63, 60, weightY) +
        rect(47, weightY, 26, 57, gold, 8) +
        label(60, 208, "وزنهٔ محرک"),
    ) +
    part(
      "قطار چرخ‌دنده",
      wheel(145, 90, 25, 16, (m.beats * 360) / 32, green) +
        wheel(203, 90, 32, 20, (-m.beats * 360) / 40, gold),
    ) +
    part(
      "سازوکار گریز",
      wheel(249, 63, 22, 15, (m.beats * 360) / 15, green) +
        path("M222 50 Q244 16 269 45 L263 52", ink, "none", 5) +
        label(202, 22, "سازوکار گریز"),
    ) +
    part(
      "آونگ",
      line(272, 81, x, y, ink, 4) +
        circle(x, y, 14, gold) +
        circle(272, 81, 4, paper) +
        label(272, 235, "تنظیم‌کننده"),
    ) +
    part(
      "صفحهٔ ساعت",
      circle(418, 110, 66, paper) +
        Array.from({ length: 12 }, (_, i) => {
          const a = (i * tau) / 12;
          return line(
            418 + 54 * Math.cos(a),
            110 + 54 * Math.sin(a),
            418 + 60 * Math.cos(a),
            110 + 60 * Math.sin(a),
          );
        }).join("") +
        line(
          418,
          110,
          418 + 49 * Math.cos(hand),
          110 + 49 * Math.sin(hand),
          rust,
          3,
        ) +
        circle(418, 110, 4, ink) +
        label(418, 200, "ثانیه‌شمار"),
    )
  );
}
export function hydraulic(p, s, m) {
  const width1 = 12 * Math.sqrt(p.a1),
    width2 = 12 * Math.sqrt(p.a2);
  const y1 = 70 + m.fraction * p.stroke * 5,
    y2 = 130 - m.fraction * m.travel * 5,
    x1 = 132,
    x2 = 368;
  return (
    path(
      "M" +
        (x1 - width1 / 2) +
        " 56 V193 H" +
        (x2 + width2 / 2) +
        " V51 M" +
        (x1 + width1 / 2) +
        " 56 V166 H" +
        (x2 - width2 / 2) +
        " V51",
      ink,
      "none",
      4,
    ) +
    path(
      "M" +
        (x1 - width1 / 2 + 2) +
        " " +
        (y1 + 7) +
        " V191 H" +
        (x2 + width2 / 2 - 2) +
        " V" +
        (y2 + 7) +
        " H" +
        (x2 - width2 / 2 + 2) +
        " V169 H" +
        (x1 + width1 / 2 - 2) +
        " V" +
        (y1 + 7) +
        " Z",
      "none",
      "#95b8b2",
    ) +
    part(
      "پیستون ورودی",
      rect(x1 - width1 / 2, y1, width1, 8, gold) +
        line(x1, y1 - 33, x1, y1, ink, 6) +
        line(x1 - 20, y1 - 33, x1 + 20, y1 - 33, ink, 5) +
        label(x1, 24, "نیروی اعمال‌شده ↓"),
    ) +
    part(
      "پیستون خروجی",
      rect(x2 - width2 / 2, y2, width2, 8, gold) +
        line(x2, y2 - 28, x2, y2, ink, 6) +
        rect(x2 - 37, y2 - 42, 74, 14, green) +
        label(x2, 25, "بار بالارونده ↑"),
    ) +
    label(270, 218, "مایع محبوس · تغییر فشار در هر دو سمت یکسان است")
  );
}
export function bicycle(p, s, m) {
  const a = 92,
    b = 362,
    y = 126,
    r1 = p.front * 0.92,
    r2 = p.rear * 0.92,
    tilt = Math.asin((r1 - r2) / (b - a)),
    sn = Math.sin(tilt),
    cs = Math.cos(tilt);
  const d =
    "M" +
    (a + r1 * sn) +
    " " +
    (y - r1 * cs) +
    " L" +
    (b + r2 * sn) +
    " " +
    (y - r2 * cs) +
    " A" +
    r2 +
    " " +
    r2 +
    " 0 0 1 " +
    (b + r2 * sn) +
    " " +
    (y + r2 * cs) +
    " L" +
    (a + r1 * sn) +
    " " +
    (y + r1 * cs) +
    " A" +
    r1 +
    " " +
    r1 +
    " 0 1 1 " +
    (a + r1 * sn) +
    " " +
    (y - r1 * cs) +
    " Z";
  return (
    part("چرخ عقب", spokes(b, y, (100 * p.diameter) / 0.8, m.rearAngle, 14)) +
    part("طبق جلو", wheel(a, y, r1, p.front, degrees(m.angle), gold)) +
    part("خورشیدی عقب", wheel(b, y, r2, p.rear, degrees(m.rearAngle), green)) +
    part(
      "زنجیر",
      path(
        d,
        ink,
        "none",
        3,
        'stroke-dasharray="4 2" stroke-dashoffset="' + -m.angle * r1 + '"',
      ),
    ) +
    line(
      a,
      y,
      a + 60 * Math.cos(m.angle),
      y + 60 * Math.sin(m.angle),
      rust,
      6,
    ) +
    rect(
      a + 60 * Math.cos(m.angle) - 8,
      y + 60 * Math.sin(m.angle) - 3,
      16,
      6,
      paper,
    ) +
    label(a, 231, "بازوی رکاب و طبق جلو") +
    label(b, 244, "خورشیدی و چرخ عقب")
  );
}
export function pendulum(p, s) {
  const L = 65 + 60 * p.length,
    ox = 265,
    oy = 37;
  const bob = (q, fill, dash) =>
    line(
      ox,
      oy,
      ox + L * Math.sin(q),
      oy + L * Math.cos(q),
      fill,
      2,
      dash ? 'stroke-dasharray="4 4"' : "",
    ) +
    circle(
      ox + L * Math.sin(q),
      oy + L * Math.cos(q),
      12,
      dash ? "none" : fill,
      fill,
      2,
    );
  return (
    axis(40, oy, 500) +
    line(ox, oy, ox, oy + L + 11, "#899886", 1, 'stroke-dasharray="4 4"') +
    bob(
      radians(p.angle) * Math.cos((tau * s.t) / period(p.length, p.gravity)),
      rust,
      true,
    ) +
    bob(s.theta, ink, false) +
    circle(ox, oy, 5, gold) +
    label(140, 238, "دورخط · پیش‌بینی خطی") +
    label(386, 238, "توپر · حرکت غیرخطی")
  );
}
export function governor(p, s) {
  const spread = clamp(23 + (s.omega - 5) * 5, 12, 75),
    drop = Math.sqrt(84 ** 2 - spread ** 2),
    cx = 126,
    top = 42;
  let figure =
    line(cx, 20, cx, 202, ink, 5) + rect(cx - 28, 202, 56, 10, green);
  for (const sign of [-1, 1]) {
    const x = cx + sign * spread * Math.cos(s.angle),
      y = top + drop + sign * 0.15 * spread * Math.sin(s.angle);
    figure +=
      line(cx, top, x, y, ink, 4) +
      line(x, y, cx, top + drop * 1.65, ink, 3) +
      circle(x, y, 11, gold);
  }
  const pts = s.history.map(([t, w]) => [
    (t - Math.max(0, s.t - 8)) / 8,
    clamp((w - 5) / 10, 0, 1),
  ]);
  return (
    part(
      "وزنه‌های گردان و بوش لغزنده",
      figure +
        rect(cx - 8, top + drop * 1.65 - 4, 16, 12, rust) +
        label(cx, 238, "وزنه‌ها و بوش لغزنده"),
    ) +
    chart(
      240,
      48,
      266,
      135,
      pts,
      "سرعت محور · ۵ تا ۱۵ رادیان بر ثانیه · ۸ ثانیهٔ اخیر",
    ) +
    label(375, 32, "خط‌چین · سرعت هدف ۱۰ رادیان بر ثانیه")
  );
}
