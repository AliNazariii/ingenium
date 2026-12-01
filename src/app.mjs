import { gearParts } from "./gear.mjs";
import { setupShell } from "./shell.mjs";
import { byId, collection, record, exhibitLink } from "./collection.mjs";
import { timeline, concepts, connections } from "./explore.mjs";
import { mountLab } from "./workbench.mjs";
import { models, diagrams } from "./labs.mjs";
import { education } from "./education.mjs";
const main = document.querySelector("main"),
  nav = setupShell();
let unmount = () => {},
  navigated = false;
function route() {
  unmount();
  unmount = () => {};
  const [view = "home", raw = ""] = location.hash.slice(1).split("/");
  let key;
  try {
    key = decodeURIComponent(raw);
  } catch {
    key = "";
  }
  const entry = byId.get(key);
  nav(view);
  if (!view || view === "home" || view === "collection")
    collection(main, view !== "collection");
  else if (view === "exhibit" && entry) {
    if (models[key])
      unmount = mountLab(main, {
        entry,
        model: models[key],
        lesson: education[key],
        draw: diagrams[key],
        inspectDiagram: key === "gears" ? gearParts : undefined,
        related: entry.related.map(exhibitLink).join(""),
      });
    else record(main, entry);
  } else if (view === "timeline") timeline(main);
  else if (view === "concepts") concepts(main, key);
  else if (view === "connections") connections(main, key);
  else
    main.innerHTML =
      '<header class="page-head"><h1>این اثر پیدا نشد</h1><a href="#collection">بازگشت به گنجینه</a></header>';
  const title = main.querySelector("h1")?.textContent;
  document.title =
    (!view || view === "home" ? "موزهٔ تعاملی اختراع‌های بشر" : title) +
    " | اینجینیوم";
  if (navigated) {
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  navigated = true;
}
window.addEventListener("hashchange", route);
route();
