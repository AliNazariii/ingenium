import { catalog } from "./catalog.mjs";
import { icon, matches } from "./collection.mjs";
import { esc } from "./html.mjs";
const links = [
  ["collection", "Exhibits"],
  ["timeline", "Timeline"],
  ["connections", "Connections"],
  ["concepts", "Concepts"],
];
export function setupShell() {
  const shell = document.querySelector("#shell");
  shell.innerHTML =
    '<header class="masthead"><div class="nav-inner"><a class="brand" href="#home" aria-label="Ingenium home"><img src="./public/mark.svg" height="36" width="36" alt="">Ingenium</a><nav aria-label="Museum">' +
    links
      .map(
        ([id, n]) =>
          '<a data-nav="' + id + '" href="#' + id + '">' + n + "</a>",
      )
      .join("") +
    '</nav><button class="search-open" aria-label="Search museum">' +
    icon("search") +
    "<span>Search</span><kbd>/</kbd></button></div></header>" +
    '<dialog id="search-dialog"><div class="dialog-head"><h2>Search the museum</h2><button aria-label="Close search">×</button></div><label class="query-field">' +
    icon("search") +
    '<input type="search" aria-label="Search museum records" placeholder="Invention, person, period or principle"></label><p class="search-status" role="status"></p><div class="search-results"></div></dialog>';
  const dlg = shell.querySelector("dialog"),
    input = dlg.querySelector("input");
  const results = () => {
    const q = input.value.trim(),
      items = q
        ? catalog.filter((e) => matches(e, q))
        : catalog.filter((e) =>
            ["steam", "gears", "telescope", "motor"].includes(e.id),
          );
    dlg.querySelector(".search-status").textContent = q
      ? items.length + " matching records"
      : "Suggested exhibits";
    dlg.querySelector(".search-results").innerHTML =
      items
        .map(
          (e) =>
            '<a href="#exhibit/' +
            e.id +
            '"><b>' +
            esc(e.name) +
            "</b><small>" +
            esc(e.category) +
            "</small></a>",
        )
        .join("") || "<p>Try a broader term, such as pressure or Faraday.</p>";
  };
  function open() {
    if (dlg.open) return;
    input.value = "";
    results();
    dlg.showModal();
    input.focus();
  }
  shell.querySelector(".search-open").onclick = open;
  dlg.querySelector("button").onclick = () => dlg.close();
  input.oninput = results;
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest("a")) dlg.close();
  });
  input.onkeydown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const link = dlg.querySelector(".search-results a");
      if (link) {
        dlg.close();
        location.hash = link.hash;
      }
    }
  };
  document.addEventListener("keydown", (e) => {
    if (
      ((e.key === "/" && !e.ctrlKey && !e.metaKey) ||
        (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) &&
      !e.target.closest("input,select,textarea,[contenteditable=true]")
    ) {
      e.preventDefault();
      open();
    }
  });
  document.querySelector(".skip").onclick = (e) => {
    e.preventDefault();
    document.querySelector("main").focus();
  };
  return (route) => {
    shell.querySelectorAll("nav a").forEach((a) => {
      if (a.dataset.nav === (route === "exhibit" ? "collection" : route))
        a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  };
}
