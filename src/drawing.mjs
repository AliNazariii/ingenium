import { esc } from "./html.mjs";
export const ink = "#294b3c",
  green = "#8da997",
  gold = "#dfb975",
  rust = "#ba653c",
  blue = "#467589",
  paper = "#f7f4e8";
export const line = (x, y, x2, y2, stroke = ink, width = 2, extra = "") =>
  '<line x1="' +
  x +
  '" y1="' +
  y +
  '" x2="' +
  x2 +
  '" y2="' +
  y2 +
  '" stroke="' +
  stroke +
  '" stroke-width="' +
  width +
  '" ' +
  extra +
  "/>";
export const path = (d, stroke = ink, fill = "none", w = 2, extra = "") =>
  '<path d="' +
  d +
  '" stroke="' +
  stroke +
  '" fill="' +
  fill +
  '" stroke-width="' +
  w +
  '" stroke-linejoin="round" ' +
  extra +
  "/>";
export const circle = (x, y, r, fill = gold, stroke = ink, w = 2) =>
  '<circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="' +
  r +
  '" fill="' +
  fill +
  '" stroke="' +
  stroke +
  '" stroke-width="' +
  w +
  '"/>';
export const rect = (x, y, w, h, fill = green, rx = 2) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  rx +
  '" fill="' +
  fill +
  '" stroke="' +
  ink +
  '" stroke-width="2"/>';
export const label = (x, y, msg, anchor = "middle") =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" text-anchor="' +
  anchor +
  '">' +
  esc(msg) +
  "</text>";
export function spokes(x, y, r, angle, num = 8) {
  let s =
    circle(x, y, r, "none", ink, 5) + circle(x, y, r - 5, "none", gold, 3);
  for (let i = 0; i < num; i++) {
    const a = angle + (i * 2 * Math.PI) / num;
    s += line(
      x,
      y,
      x + (r - 6) * Math.cos(a),
      y + (r - 6) * Math.sin(a),
      ink,
      3,
    );
  }
  return s + circle(x, y, 5, gold);
}
export function chart(x, y, w, h, points, caption) {
  let d = "";
  points.forEach(([a, b], i) => {
    d +=
      (i ? " L" : "M") +
      (x + a * w).toFixed(2) +
      " " +
      (y + h * (1 - b)).toFixed(2);
  });
  return (
    rect(x, y, w, h, paper) +
    line(
      x,
      y + h / 2,
      x + w,
      y + h / 2,
      "#acb8a6",
      1,
      'stroke-dasharray="4 3"',
    ) +
    path(d, rust, "none", 2.4) +
    label(x + w / 2, y + h + 20, caption)
  );
}
export const axis = (x1, y, x2) =>
  line(x1, y, x2, y, "#809081", 1, 'stroke-dasharray="4 4"');
export const part = (name, body) =>
  '<g data-part="' +
  esc(name) +
  '"><title>' +
  esc(name) +
  "</title>" +
  body +
  "</g>";
