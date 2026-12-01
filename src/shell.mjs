import { catalog } from "./catalog.mjs";
import { icon, matches } from "./collection.mjs";
import { esc } from "./html.mjs";
const links = [
  ["collection", "نمایشگاه‌ها"],
  ["timeline", "خط زمان"],
  ["connections", "پیوندها"],
  ["concepts", "مفاهیم"],
];
export function setupShell() {
  const shell = document.querySelector("#shell");
  shell.innerHTML =
    '<header class="masthead"><div class="nav-inner"><a class="brand" href="#home" aria-label="خانهٔ اینجینیوم"><img src="./public/mark.svg" height="36" width="36" alt="">اینجینیوم</a><nav aria-label="موزه">' +
    links
      .map(
        ([id, n]) =>
          '<a data-nav="' + id + '" href="#' + id + '">' + n + "</a>",
      )
      .join("") +
    '</nav><button class="search-open" aria-label="جست‌وجو در موزه">' +
    icon("search") +
    "<span>جست‌وجو</span><kbd>/</kbd></button></div></header>" +
    '<dialog id="search-dialog"><div class="dialog-head"><h2>جست‌وجو در موزه</h2><button aria-label="بستن جست‌وجو">×</button></div><label class="query-field">' +
    icon("search") +
    '<input type="search" aria-label="جست‌وجو در آثار موزه" placeholder="نام اختراع، شخص، دوره یا اصل علمی"></label><p class="search-status" role="status"></p><div class="search-results"></div></dialog>';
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
      ? items.length.toLocaleString("fa-IR") + " اثر پیدا شد"
      : "نمایشگاه‌های پیشنهادی";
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
        .join("") ||
      "<p>واژه‌ای عمومی‌تر، مانند «فشار» یا «فاراده»، را جست‌وجو کنید.</p>";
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
  dlg.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        dlg.close();
      }
    },
    true,
  );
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
