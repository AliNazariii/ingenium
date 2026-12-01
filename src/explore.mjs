import { catalog } from "./catalog.mjs";
import { knowledgeNodes, relationships } from "./relationships.mjs";
import { byId, cards, exhibitLink, yearLabel } from "./collection.mjs";
import { esc } from "./html.mjs";
const allNodes = new Map([...catalog, ...knowledgeNodes].map((e) => [e.id, e]));
const head = (tag, title, copy) =>
  '<header class="page-head"><span class="eyebrow">' +
  tag +
  "</span><h1>" +
  title +
  "</h1><p>" +
  copy +
  "</p></header>";
export function timeline(root) {
  const entries = [...catalog, ...knowledgeNodes].sort(
    (a, b) => a.year - b.year || a.name.localeCompare(b.name),
  );
  const eras = [
    ["All periods", -Infinity, Infinity],
    ["Before 1500", -Infinity, 1499],
    ["1500–1799", 1500, 1799],
    ["1800–1899", 1800, 1899],
    ["Since 1900", 1900, Infinity],
  ];
  root.innerHTML =
    head(
      "Historical timeline",
      "Inventions through time",
      "Browse dated objects, written accounts and discoveries. Each date identifies the milestone described in its record.",
    ) +
    '<label class="picker">Historical period <select>' +
    eras
      .map(([x], i) => '<option value="' + i + '">' + x + "</option>")
      .join("") +
    '</select></label><div id="eras"></div>';
  const render = (i) => {
    const [name, min, max] = eras[i];
    root.querySelector("#eras").innerHTML = entries
      .filter((e) => e.year >= min && e.year <= max)
      .map(
        (e) =>
          '<a class="time-row" href="#' +
          (byId.has(e.id) ? "exhibit/" : "connections/") +
          e.id +
          '"><span>' +
          esc(e.period.split(" · ")[0]) +
          "</span><div><h3>" +
          esc(e.name) +
          "</h3><p>" +
          esc(e.period.split(" · ").slice(1).join(" · ") || e.period) +
          "</p></div><small>" +
          esc(e.kind || e.category) +
          "</small></a>",
      )
      .join("");
  };
  root.querySelector("select").onchange = (e) => render(Number(e.target.value));
  render(0);
}
export function concepts(root, selected) {
  const terms = [...new Set(catalog.flatMap((e) => e.principles))].sort();
  const notable = [
    "Conservation of energy",
    "Mechanical advantage",
    "Electromagnetic induction",
    "Feedback control",
    "Pressure",
    "Oscillation",
    "Heat transfer",
    "Information encoding",
  ].filter((c) => terms.includes(c));
  selected = terms.includes(selected) ? selected : notable[0];
  root.innerHTML =
    head(
      "Concept explorer",
      "One idea, many inventions",
      "Follow a scientific principle across the collection. Select a concept to see where it appears.",
    ) +
    '<div class="concept-tabs">' +
    notable
      .map(
        (c) =>
          '<a class="' +
          (c === selected ? "active" : "") +
          '" href="#concepts/' +
          encodeURIComponent(c) +
          '">' +
          esc(c) +
          "</a>",
      )
      .join("") +
    '</div><label class="picker">All concepts <select>' +
    terms
      .map(
        (c) =>
          "<option " +
          (c === selected ? "selected" : "") +
          ">" +
          esc(c) +
          "</option>",
      )
      .join("") +
    '</select></label><h2 class="group-title">' +
    esc(selected) +
    '</h2><div class="cards">' +
    cards(catalog.filter((e) => e.principles.includes(selected))) +
    "</div>";
  root.querySelector("select").onchange = (e) =>
    (location.hash = "concepts/" + encodeURIComponent(e.target.value));
}
const types = {
  documented: "Documented history",
  technological: "Technology dependency",
  conceptual: "Shared concept",
};
const colors = {
  documented: "#9b542e",
  technological: "#365f4c",
  conceptual: "#527d90",
};
function wrap(s) {
  const words = s.split(" "),
    rows = [""];
  for (const word of words) {
    if ((rows.at(-1) + " " + word).length > 20 && rows.at(-1)) rows.push("");
    rows[rows.length - 1] = (rows.at(-1) + " " + word).trim();
  }
  return rows;
}
function nodeText(x, y, name) {
  const rows = wrap(name);
  return (
    '<text x="' +
    x +
    '" y="' +
    (y - 8 * (rows.length - 1)) +
    '" text-anchor="middle">' +
    rows
      .map(
        (r, i) =>
          '<tspan x="' +
          x +
          '" dy="' +
          (i ? 16 : 0) +
          '">' +
          esc(r) +
          "</tspan>",
      )
      .join("") +
    "</text>"
  );
}
export function connections(root, focus) {
  const options = [...new Set(relationships.flatMap((e) => [e.from, e.to]))]
    .map((id) => allNodes.get(id))
    .sort((a, b) => a.name.localeCompare(b.name));
  if (!options.some((e) => e.id === focus)) focus = "induction";
  const node = allNodes.get(focus),
    edges = relationships.filter((r) => r.to === focus || r.from === focus);
  root.innerHTML =
    head(
      "Invention connections",
      "Trace an idea",
      "Choose a node to follow its connections. Arrows run from an idea or enabling technology to the invention it helps explain.",
    ) +
    '<div class="graph-controls"><label class="picker">Focus <select id="focus">' +
    options
      .map(
        (e) =>
          "<option " +
          (e.id === focus ? "selected" : "") +
          ' value="' +
          e.id +
          '">' +
          esc(e.name) +
          "</option>",
      )
      .join("") +
    '</select></label><label class="picker">Connection type <select id="edge-type"><option value="">All connections</option>' +
    Object.entries(types)
      .map(([v, n]) => '<option value="' + v + '">' + n + "</option>")
      .join("") +
    '</select></label></div><div id="network"></div>';
  root.querySelector("#focus").onchange = (e) =>
    (location.hash = "connections/" + e.target.value);
  function render(type) {
    const links = edges.filter((r) => !type || r.type === type),
      h = Math.max(140, links.length * 80 + 24),
      cx = 110,
      cy = h / 2,
      x = 416;
    const plot = links
      .map((r, i) => {
        const outbound = r.from === focus,
          other = outbound ? r.to : r.from,
          n = allNodes.get(other),
          y = 50 + 80 * i,
          color = colors[r.type];
        const coords = outbound ? [195, cy, 329, y] : [329, y, 195, cy];
        return (
          '<line x1="' +
          coords[0] +
          '" y1="' +
          coords[1] +
          '" x2="' +
          coords[2] +
          '" y2="' +
          coords[3] +
          '" stroke="' +
          color +
          '" stroke-width="2" ' +
          (r.type === "conceptual" ? 'stroke-dasharray="4 4"' : "") +
          ' marker-end="url(#arrow)"/><a href="#connections/' +
          other +
          '" aria-label="Trace ' +
          esc(n.name) +
          '"><rect x="332" y="' +
          (y - 25) +
          '" width="168" height="50" rx="4"/>' +
          nodeText(x, y + 4, n.name) +
          "</a>"
        );
      })
      .join("");
    root.querySelector("#network").innerHTML =
      '<div class="graph-sheet">' +
      (links.length
        ? '<svg viewBox="0 0 530 ' +
          h +
          '" aria-label="Connections for ' +
          esc(node.name) +
          '"><defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6Z" fill="#426451"/></marker></defs>' +
          plot +
          '<g class="focus-node"><rect x="25" y="' +
          (cy - 28) +
          '" width="166" height="56" rx="4"/>' +
          nodeText(cx, cy + 4, node.name) +
          "</g></svg>"
        : '<p class="empty">This node has no connections of the selected type.</p>') +
      "</div>" +
      (byId.has(focus)
        ? '<p class="focus-link">Open the museum record for ' +
          exhibitLink(focus) +
          ".</p>"
        : '<p class="focus-link">' + esc(node.period) + "</p>") +
      links
        .map(
          (r) =>
            '<article class="edge-note"><span class="eyebrow">' +
            types[r.type] +
            '</span><h3><a href="#connections/' +
            r.from +
            '">' +
            esc(allNodes.get(r.from).name) +
            '</a> → <a href="#connections/' +
            r.to +
            '">' +
            esc(allNodes.get(r.to).name) +
            "</a></h3><p>" +
            esc(r.detail) +
            '</p><a class="citation" href="' +
            esc(r.source.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            esc(r.source.title) +
            " ↗</a></article>",
        )
        .join("");
  }
  root.querySelector("#edge-type").onchange = (e) => render(e.target.value);
  render("");
}
