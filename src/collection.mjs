import { catalog } from "./catalog.mjs";
import { models } from "./labs.mjs";
import { esc, sources } from "./html.mjs";
export const byId = new Map(catalog.map((e) => [e.id, e]));
export const categories = {
  "Mechanical systems": ["Mechanics", "cog"],
  "Energy and thermodynamics": ["Energy", "flame"],
  "Electricity and magnetism": ["Electricity", "bolt"],
  "Optics and measurement": ["Optics", "lens"],
  "Communication and information": ["Information", "signal"],
  "Infrastructure and manufacturing": ["Infrastructure", "arch"],
};
const icons = {
  cog: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  flame:
    '<path d="M13 2c2 6-3 7 0 11 2-1 3-3 3-5 5 5 5 13-4 14C3 20 4 14 7 10c0 3 2 4 3 4-2-5 2-7 3-12z"/>',
  bolt: '<path d="M14 2 5 14h6l-1 8 9-13h-6z"/>',
  lens: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M6 10c0-2 2-4 4-4"/>',
  signal: '<path d="M2 13h5l2-8 4 15 3-11 2 4h4"/>',
  arch: '<path d="M3 19V9l9-5 9 5v10h-5v-6a4 4 0 0 0-8 0v6z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  book: '<path d="M3 5q5-2 9 2 4-4 9-2v14q-5-2-9 1-4-3-9-1zM12 7v13"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  play: '<path d="m8 5 11 7-11 7z"/>',
  branches:
    '<circle cx="5" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><path d="m7 12 10-7M7 12l10 7"/>',
};
export const icon = (name, size = 18) =>
  '<svg width="' +
  size +
  '" height="' +
  size +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  (icons[name] || "") +
  "</svg>";
export const exhibitLink = (id) =>
  '<a href="#exhibit/' + id + '">' + esc(byId.get(id)?.name || id) + "</a>";
export const yearLabel = (e) =>
  e.year < 0 ? Math.abs(e.year) + " BCE" : String(e.year);
const featured = [
  "steam",
  "gears",
  "generator",
  "telescope",
  "clock",
  "telegraph",
  "motor",
  "hydraulic",
  "camera",
  "pendulum",
  "transistor",
  "refrigerator",
  "bicycle",
  "governor",
  "transformer",
];
const teaser = {
  steam: "Trace the stroke that turns steam pressure into rotary motion.",
  gears: "Change a tooth count and trade speed for torque.",
  generator: "Spin a coil and watch motion become a voltage.",
  telescope: "Bend a bundle of light through two lenses.",
  clock: "Follow a single beat from the pendulum to the dial.",
  telegraph: "Send a message across a line with timed pulses.",
};
export const matches = (e, q) =>
  q
    .toLocaleLowerCase()
    .trim()
    .split(/\s+/)
    .every((word) =>
      [
        e.name,
        ...e.aliases,
        e.period,
        e.year,
        e.category,
        ...e.contributors,
        ...e.principles,
        e.problem,
        e.history,
      ]
        .join(" ")
        .toLocaleLowerCase()
        .includes(word),
    );
export function cards(entries) {
  return entries
    .map((e) => {
      const [discipline, symbol] = categories[e.category],
        live = !!models[e.id];
      return (
        '<a class="exhibit-card ' +
        (live ? "live-card" : "archive-card") +
        '" href="#exhibit/' +
        e.id +
        '">' +
        (live
          ? '<div class="plate plate-' +
            symbol +
            '"><img loading="lazy" decoding="async" src="./public/plates/' +
            e.id +
            '.svg" alt=""><span class="plate-label">' +
            icon("play", 12) +
            " Interactive</span></div>"
          : "") +
        '<div class="card-copy"><span class="discipline">' +
        icon(symbol, 16) +
        esc(discipline) +
        "</span><h3>" +
        esc(e.name) +
        "</h3><p>" +
        esc(teaser[e.id] || e.problem) +
        "</p>" +
        (!live ? "<small>Catalog record</small>" : "") +
        "</div></a>"
      );
    })
    .join("");
}
export function collection(root, home) {
  let cat = "",
    q = "",
    kind = home ? "working" : "all";
  const top = home
    ? '<section class="hero"><div class="hero-copy"><div class="eyebrow"><span></span> Interactive science museum</div><h1>The mechanics<br><em>of invention.</em></h1><p>Turn a gear. Trace a ray of light. Experiment with the machines that changed how we live.</p><a class="hero-button" href="#collection">' +
      icon("grid", 17) +
      ' Explore the collection</a></div><a class="hero-plate" href="#exhibit/steam" aria-label="Open the steam engine exhibit"><div class="drawing-grid"></div><img src="./public/plates/hero.svg" width="544" height="347" fetchpriority="high" alt="Engraved sectional illustration of a stationary steam engine with a large spoked flywheel"><span class="plate-caption"><i></i> Stationary steam engine</span></a></section>'
    : '<div class="page-head"><span class="eyebrow">Museum catalog</span><h1>The collection</h1><p>Explore 15 working exhibits and 33 historical records across six disciplines.</p></div>';
  root.innerHTML =
    top +
    '<section class="hall" aria-label="Exhibit collection"><div class="section-head"><div>' +
    (home
      ? '<div class="eyebrow warm"><span></span> On the museum floor</div><h2>The exhibit hall</h2>'
      : '<h2 class="sr">Browse the catalog</h2>') +
    "</div>" +
    (home
      ? '<a class="text-link" href="#collection">View full catalog <span>48</span></a>'
      : "") +
    "</div>" +
    (!home
      ? '<div class="catalog-tools"><label>' +
        icon("search") +
        '<input id="catalog-q" aria-label="Search catalog" type="search" placeholder="Search inventions, people or principles"></label><select aria-label="Record type" id="catalog-kind"><option value="all">All records</option><option value="working">Working exhibits</option><option value="archive">Historical records</option></select></div>'
      : "") +
    '<div class="filters" aria-label="Filter by discipline"></div><p class="result-count ' +
    (home ? "sr" : "") +
    '" role="status"></p><div class="cards"></div></section>';
  const options = Object.keys(categories).filter(
    (k) => !home || catalog.some((e) => e.category === k && models[e.id]),
  );
  function update() {
    const list = home ? featured.map((id) => byId.get(id)) : catalog;
    const results = list.filter(
      (e) =>
        (!cat || e.category === cat) &&
        matches(e, q) &&
        (kind === "all" || (kind === "working") === !!models[e.id]),
    );
    root.querySelector(".filters").innerHTML = ["", ...options]
      .map(
        (k) =>
          '<button data-cat="' +
          esc(k) +
          '" aria-pressed="' +
          (cat === k) +
          '">' +
          icon(k ? categories[k][1] : "grid", 15) +
          (k ? categories[k][0] : "All disciplines") +
          "</button>",
      )
      .join("");
    const subset = home && !cat ? results.slice(0, 6) : results;
    root.querySelector(".cards").innerHTML =
      cards(subset) ||
      '<p class="empty">No records match these filters. Try another discipline or search term.</p>';
    root.querySelector(".result-count").textContent =
      results.length +
      " matching " +
      (results.length === 1 ? "record" : "records");
  }
  root.querySelector(".filters").onclick = (e) => {
    const btn = e.target.closest("button");
    if (btn) {
      cat = btn.dataset.cat;
      update();
      root.querySelector("[aria-pressed=true]")?.focus({ preventScroll: true });
    }
  };
  if (!home) {
    root.querySelector("#catalog-q").oninput = (e) => {
      q = e.target.value;
      update();
    };
    root.querySelector("#catalog-kind").onchange = (e) => {
      kind = e.target.value;
      update();
    };
  }
  update();
}
export function record(root, e) {
  root.innerHTML =
    '<header class="lab-title"><a href="#collection">Collection</a> / Historical record<h1>' +
    esc(e.name) +
    "</h1><p>" +
    esc(e.problem) +
    '</p></header><div class="record">' +
    "<section><h2>Historical context</h2><strong>" +
    esc(e.period) +
    "</strong><p>" +
    esc(e.history) +
    "</p><p>" +
    esc(e.variants) +
    "</p><h3>Contributors</h3><p>" +
    esc(e.contributors.join(", ")) +
    "</p><h2>How it works</h2><p>" +
    esc(e.flow) +
    "</p><ol>" +
    e.sequence.map((v) => "<li>" + esc(v) + "</li>").join("") +
    "</ol><h3>Limitations</h3><p>" +
    esc(e.limitations) +
    "</p></section>" +
    "<aside><h3>Components</h3><p>" +
    esc(e.components.join(" · ")) +
    "</p><h3>Enabling materials</h3><p>" +
    esc(e.materials.join(" · ")) +
    "</p><h3>Design parameters</h3><p>" +
    esc(e.parameters.join(" · ")) +
    '</p><h3>Scientific principles</h3><div class="chips">' +
    e.principles
      .map(
        (c) =>
          '<a href="#concepts/' +
          encodeURIComponent(c) +
          '">' +
          esc(c) +
          "</a>",
      )
      .join("") +
    '</div><h3>Related inventions</h3><div class="chips">' +
    e.related.map(exhibitLink).join("") +
    "</div><h3>Sources</h3>" +
    sources(e.sources) +
    "</aside></div>";
}
