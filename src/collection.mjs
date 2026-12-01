import { catalog } from "./catalog.mjs";
import { models } from "./labs.mjs";
import { esc, sources } from "./html.mjs";
export const byId = new Map(catalog.map((e) => [e.id, e]));
export const categories = {
  "سامانه‌های مکانیکی": ["مکانیک", "cog"],
  "انرژی و ترمودینامیک": ["انرژی", "flame"],
  "الکتریسیته و مغناطیس": ["الکتریسیته", "bolt"],
  "نور و اندازه‌گیری": ["نورشناسی", "lens"],
  "ارتباطات و اطلاعات": ["ارتباطات", "signal"],
  "زیرساخت و ساخت‌وتولید": ["زیرساخت", "arch"],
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
  steam: "ببینید رفت‌وبرگشت پیستون چگونه چرخ لنگر را می‌گرداند.",
  gears: "تعداد دندانه‌ها را عوض کنید و تغییر سرعت و گشتاور را ببینید.",
  generator: "سیم‌پیچ را بچرخانید و ولتاژ القاشده را روی نمودار ببینید.",
  telescope: "مسیر یک دسته پرتو را از دو عدسی دنبال کنید.",
  clock: "مسیر هر تیک را از آونگ تا صفحهٔ ساعت دنبال کنید.",
  telegraph: "با ضربه‌های کوتاه و بلند، پیامی را روی خط بفرستید.",
};
function searchText(value) {
  return String(value)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/فاراد[یي]/g, "فاراده")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[ۀة]/g, "ه")
    .replace(/[ًٌٍَُِّْٰـ‌]/g, "")
    .replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)))
    .replace(/[٠-٩]/g, (c) => String("٠١٢٣٤٥٦٧٨٩".indexOf(c)));
}
const index = new Map(
  catalog.map((e) => [
    e.id,
    searchText(
      [
        e.name,
        ...e.aliases,
        ...(e.englishNames || []),
        e.period,
        e.year,
        e.category,
        ...e.contributors,
        ...e.principles,
        e.problem,
        e.history,
      ].join(" "),
    ),
  ]),
);
export function matches(e, q) {
  return searchText(q)
    .trim()
    .split(/\s+/)
    .every((word) => index.get(e.id).includes(word));
}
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
            " تعاملی</span></div>"
          : "") +
        '<div class="card-copy"><span class="discipline">' +
        icon(symbol, 16) +
        esc(discipline) +
        "</span><h3>" +
        esc(e.name) +
        "</h3><p>" +
        esc(teaser[e.id] || e.problem) +
        "</p>" +
        (!live ? "<small>معرفی تاریخی</small>" : "") +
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
    ? '<section class="hero"><div class="hero-copy"><div class="eyebrow"><span></span> موزهٔ تعاملی علم و فناوری</div><h1>اختراع‌ها چگونه<br><em>کار می‌کنند؟</em></h1><p>دنده‌ای را بچرخانید، مسیر پرتو نوری را دنبال کنید و با ماشین‌هایی آزمایش کنید که زندگی ما را تغییر دادند.</p><a class="hero-button" href="#collection">' +
      icon("grid", 17) +
      ' ورود به گنجینه</a></div><a class="hero-plate" href="#exhibit/steam" aria-label="باز کردن نمایشگاه ماشین بخار"><div class="drawing-grid"></div><img src="./public/plates/hero.svg" width="544" height="347" fetchpriority="high" alt="طرح فنی یک ماشین بخار ثابت با چرخ لنگر پره‌دار"><span class="plate-caption"><i></i> ماشین بخار ثابت</span></a></section>'
    : '<div class="page-head"><span class="eyebrow">فهرست آثار موزه</span><h1>گنجینهٔ اختراع‌ها</h1><p>۱۵ نمایشگاه تعاملی و ۳۳ معرفی تاریخی را در شش رشته کاوش کنید.</p></div>';
  root.innerHTML =
    top +
    '<section class="hall" aria-label="گنجینهٔ آثار"><div class="section-head"><div>' +
    (home
      ? '<div class="eyebrow warm"><span></span> گلچین آثار تعاملی</div><h2>تالار نمایشگاه‌ها</h2>'
      : '<h2 class="sr">مرور فهرست آثار</h2>') +
    "</div>" +
    (home
      ? '<a class="text-link" href="#collection">همهٔ آثار <span>۴۸</span></a>'
      : "") +
    "</div>" +
    (!home
      ? '<div class="catalog-tools"><label>' +
        icon("search") +
        '<input id="catalog-q" aria-label="جست‌وجو در گنجینه" type="search" placeholder="جست‌وجوی اختراع، شخص یا اصل علمی"></label><select aria-label="نوع اثر" id="catalog-kind"><option value="all">همهٔ آثار</option><option value="working">نمایشگاه‌های تعاملی</option><option value="archive">معرفی‌های تاریخی</option></select></div>'
      : "") +
    '<div class="filters" aria-label="انتخاب رشته"></div><p class="result-count ' +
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
          (k ? categories[k][0] : "همهٔ رشته‌ها") +
          "</button>",
      )
      .join("");
    const subset = home && !cat ? results.slice(0, 6) : results;
    root.querySelector(".cards").innerHTML =
      cards(subset) ||
      '<p class="empty">اثری با این مشخصات پیدا نشد. رشته یا واژهٔ جست‌وجو را تغییر دهید.</p>';
    root.querySelector(".result-count").textContent =
      results.length.toLocaleString("fa-IR") + " اثر پیدا شد";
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
    '<header class="lab-title"><a href="#collection">گنجینه</a> / معرفی تاریخی<h1>' +
    esc(e.name) +
    "</h1><p>" +
    esc(e.problem) +
    '</p></header><div class="record">' +
    "<section><h2>پیشینهٔ تاریخی</h2><strong>" +
    esc(e.period) +
    "</strong><p>" +
    esc(e.history) +
    "</p><p>" +
    esc(e.variants) +
    "</p><h3>سهم افراد و گروه‌ها</h3><p>" +
    esc(e.contributors.join("، ")) +
    "</p><h2>چگونه کار می‌کند؟</h2><p>" +
    esc(e.flow) +
    "</p><ol>" +
    e.sequence.map((v) => "<li>" + esc(v) + "</li>").join("") +
    "</ol><h3>محدودیت‌ها</h3><p>" +
    esc(e.limitations) +
    "</p></section>" +
    "<aside><h3>اجزا</h3><p>" +
    esc(e.components.join(" · ")) +
    "</p><h3>مواد و فناوری‌های لازم</h3><p>" +
    esc(e.materials.join(" · ")) +
    "</p><h3>متغیرهای طراحی</h3><p>" +
    esc(e.parameters.join(" · ")) +
    '</p><h3>اصول علمی</h3><div class="chips">' +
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
    '</div><h3>اختراع‌های مرتبط</h3><div class="chips">' +
    e.related.map(exhibitLink).join("") +
    "</div><h3>منابع</h3>" +
    sources(e.sources) +
    "</aside></div>";
}
