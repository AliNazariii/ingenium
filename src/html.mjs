export const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const displayNumber = new Intl.NumberFormat("fa-IR", {
  maximumFractionDigits: 3,
});
export const clockNumber = new Intl.NumberFormat("fa-IR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
export const fmt = (value) =>
  typeof value === "string"
    ? value
    : Number.isFinite(value)
      ? displayNumber.format(Number(value.toFixed(Math.abs(value) < 1 ? 3 : 2)))
      : "∞";
export const defaults = (model) =>
  Object.fromEntries(model.controls.map((c) => [c[0], c[5]]));
export const sources = (entries) =>
  '<ul class="sources">' +
  entries
    .map(
      (s) =>
        '<li><a href="' +
        esc(s.url) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(s.title) +
        " ↗</a></li>",
    )
    .join("") +
  "</ul>";
