import { esc, fmt, defaults, sources, clockNumber } from "./html.mjs";
export const initial = (model, p) => ({ t: 0, ...model.init?.(p) });
export function advance(model, state, p, dt) {
  if (!model.tick) {
    state.t += dt;
    return;
  }
  const count = Math.max(1, Math.ceil(dt * 120)),
    h = dt / count;
  for (let i = 0; i < count; i++) {
    model.tick(p, state, h);
    state.t += h;
  }
}
function comparison(metrics) {
  return metrics
    .map(
      ([label, value, unit]) =>
        "<span>" +
        esc(label) +
        " <b>" +
        esc(fmt(value)) +
        " " +
        esc(unit) +
        "</b></span>",
    )
    .join("");
}
export function mountLab(
  root,
  { entry, model, lesson, draw, related, inspection },
) {
  let p = defaults(model),
    state = initial(model, p),
    playing = false,
    speed = 1,
    raf = 0,
    trial = null,
    previous = 0;
  let activeExperiment = null,
    selectedPart = "",
    lastMetrics = "";
  root.innerHTML =
    '<header class="lab-title"><a href="#collection">گنجینه</a> / ' +
    esc(entry.category) +
    "<h1>" +
    esc(entry.name) +
    "</h1><p>" +
    esc(lesson.intro) +
    "</p></header>" +
    '<div class="bench"><section class="instrument"><div class="instrument-head"><span class="overline">مدل تعاملی</span><span class="instrument-tools"><button id="enlarge" aria-pressed="false">بزرگ‌نمایی شکل</button><span id="sim-time"></span></span></div><div class="diagram-window" tabindex="0" role="region" aria-label="شکل سازوکار"><svg id="stage" viewBox="0 0 540 260" role="img" aria-label="' +
    esc(entry.name) +
    '، شکل تعاملی"></svg></div>' +
    '<div class="transport"><button id="play">▶ اجرا</button><button id="step">یک گام</button><button id="reset">بازنشانی</button><label>سرعت پخش <select id="speed"><option value="1">۱×</option><option value=".25">¼×</option><option value=".5">½×</option></select></label></div><div class="metrics" id="metrics" role="region" aria-label="اندازه‌گیری‌های مدل"></div></section>' +
    '<aside class="control-panel"><h2>تنظیمات</h2><label class="preset">حالت آماده <select id="preset"><option value="">دلخواه</option>' +
    model.presets
      .map(([n], i) => '<option value="' + i + '">' + esc(n) + "</option>")
      .join("") +
    '</select></label><div id="knobs"></div><label class="control inspector" hidden>بررسی یک جزء<select aria-label="بررسی یک جزء"></select></label></aside></div>' +
    '<div class="explain"><div><h2>چه اتفاقی می‌افتد؟</h2><p id="cause"></p><h2>آزمایش‌های راهنما</h2><div id="experiments"></div></div><aside><h2>مدل چگونه کار می‌کند؟</h2><p class="equation" dir="ltr">' +
    esc(lesson.equation) +
    "</p><p>" +
    esc(lesson.science) +
    "</p><h3>فرض‌ها و محدودیت‌ها</h3><p>" +
    esc(model.limits) +
    "</p></aside></div>" +
    '<section class="fieldnotes"><h2>دربارهٔ این اختراع</h2><h3>پیشینهٔ تاریخی</h3><p><strong>' +
    esc(entry.period) +
    "</strong></p><p>" +
    esc(entry.history) +
    "</p><p>" +
    esc(entry.variants || "") +
    "</p><p>" +
    esc(entry.contributors.join(" · ")) +
    "</p><h3>مسیر انرژی یا اطلاعات</h3><p>" +
    esc(entry.flow) +
    "</p><h3>مراحل کار</h3><ol>" +
    entry.sequence.map((v) => "<li>" + esc(v) + "</li>").join("") +
    '</ol><h3>اختراع‌های مرتبط</h3><div class="chips">' +
    related +
    "</div><h3>منابع</h3>" +
    sources([
      ...new Map(
        [...entry.sources, ...lesson.sources].map((s) => [s.url, s]),
      ).values(),
    ]) +
    "</section>";
  const $ = (s) => root.querySelector(s),
    knobs = $("#knobs"),
    stage = $("#stage"),
    metrics = $("#metrics"),
    cause = $("#cause"),
    timer = $("#sim-time");
  const inspector = $(".inspector"),
    partSelect = inspector.querySelector("select");
  partSelect.onchange = () => {
    selectedPart = partSelect.value;
    frame();
  };
  $("#enlarge").onclick = (e) => {
    const expanded = $(".diagram-window").classList.toggle("expanded");
    e.currentTarget.setAttribute("aria-pressed", String(expanded));
    e.currentTarget.textContent = expanded ? "اندازهٔ اصلی" : "بزرگ‌نمایی شکل";
  };
  let separated = false;
  const partsButton = document.createElement("button");
  const assembledViewBox = stage.getAttribute("viewBox");
  function assemblyMode(value) {
    separated = value;
    partsButton.setAttribute("aria-pressed", String(value));
    partsButton.textContent = value ? "مونتاژ دوباره" : inspection.action;
    stage.setAttribute(
      "viewBox",
      (value && inspection.viewBox) || assembledViewBox,
    );
    stage.setAttribute(
      "aria-label",
      entry.name + (value ? "، قطعات جداشده" : "، شکل تعاملی"),
    );
    $("#play").disabled = value;
    $("#step").disabled = value;
  }
  if (inspection) {
    assemblyMode(false);
    partsButton.setAttribute("aria-controls", "stage");
    $("#step").after(partsButton);
    partsButton.onclick = () => {
      pause();
      assemblyMode(!separated);
      frame();
    };
  }
  function controls() {
    knobs.innerHTML = model.controls
      .map(([key, label, min, max, step, value, unit, show]) => {
        if (show && !show(p)) return "";
        const id = "knob-" + key;
        if (Array.isArray(unit))
          return (
            '<label class="control" for="' +
            id +
            '">' +
            esc(label) +
            '<select id="' +
            id +
            '" data-key="' +
            key +
            '">' +
            unit
              .map(
                (n, i) =>
                  '<option value="' +
                  i +
                  '" ' +
                  (i === p[key] ? "selected" : "") +
                  ">" +
                  esc(n) +
                  "</option>",
              )
              .join("") +
            "</select></label>"
          );
        if (unit === "text")
          return (
            '<label class="control" for="' +
            id +
            '">' +
            esc(label) +
            '<input id="' +
            id +
            '" type="text" maxlength="24" data-key="' +
            key +
            '" value="' +
            esc(p[key]) +
            '"></label>'
          );
        return (
          '<label class="control" for="' +
          id +
          '"><span>' +
          esc(label) +
          " <output>" +
          esc(fmt(p[key])) +
          " " +
          esc(unit) +
          '</output></span><input id="' +
          id +
          '" data-key="' +
          key +
          '" type="range" min="' +
          min +
          '" max="' +
          max +
          '" step="' +
          step +
          '" value="' +
          p[key] +
          '"></label>'
        );
      })
      .join("");
  }
  function frame() {
    const m = model.read(p, state);
    stage.innerHTML =
      "<title>" +
      esc(entry.name) +
      "</title>" +
      (separated ? inspection.draw : draw)(p, state, m);
    const parts = [...stage.querySelectorAll("[data-part]")];
    const names = parts.map((g) => g.dataset.part);
    if (partSelect.dataset.names !== names.join("|")) {
      partSelect.dataset.names = names.join("|");
      partSelect.innerHTML =
        '<option value="">همهٔ اجزا</option>' +
        names.map((n) => "<option>" + esc(n) + "</option>").join("");
      inspector.hidden = !parts.length;
      if (!names.includes(selectedPart)) selectedPart = "";
      partSelect.value = selectedPart;
    }
    for (const group of parts)
      if (selectedPart && group.dataset.part !== selectedPart)
        group.setAttribute("opacity", ".28");
    const readings = m.metrics
      .map(
        ([label, value, unit]) =>
          "<div><small>" +
          esc(label) +
          "</small><strong>" +
          esc(fmt(value)) +
          " <i>" +
          esc(unit) +
          "</i></strong></div>",
      )
      .join("");
    if (readings !== lastMetrics) {
      metrics.innerHTML = readings;
      lastMetrics = readings;
    }
    if (cause.textContent !== m.cause) cause.textContent = m.cause;
    timer.textContent = clockNumber.format(state.t) + " ثانیه";
    return m;
  }
  function loop(now) {
    if (!playing) return;
    const dt = (now - previous) / 1000;
    if (dt >= 1 / 30) {
      advance(model, state, p, Math.min(dt, 0.1) * speed);
      previous = now;
      frame();
    }
    raf = requestAnimationFrame(loop);
  }
  function pause() {
    playing = false;
    cancelAnimationFrame(raf);
    $("#play").textContent = "▶ اجرا";
  }
  function restart() {
    state = initial(model, p);
    frame();
  }
  function apply(values) {
    if (separated) assemblyMode(false);
    pause();
    p = { ...defaults(model), ...values };
    controls();
    restart();
  }
  function experiments() {
    $("#experiments").innerHTML = lesson.experiments
      .map(
        (item, i) =>
          '<article class="experiment"><h3>' +
          esc(item.question) +
          "</h3>" +
          (activeExperiment !== i
            ? '<button data-begin="' + i + '">شروع آزمایش</button>'
            : "<label>" +
              esc(item.prediction) +
              '<textarea rows="2" placeholder="پیش‌بینی خود را بنویسید"></textarea></label><p>' +
              esc(item.action) +
              '</p><button data-run="' +
              i +
              '">اجرای مقایسه</button> <button class="manual-trial" data-manual="true">مقایسه با تنظیمات من</button><div class="observation" aria-live="polite"></div>') +
          "</article>",
      )
      .join("");
  }
  knobs.addEventListener("input", (e) => {
    const key = e.target.dataset.key;
    if (!key) return;
    p[key] = e.target.type === "text" ? e.target.value : Number(e.target.value);
    $("#preset").value = "";
    const c = model.controls.find((x) => x[0] === key),
      out = e.target.parentElement.querySelector("output");
    if (out) out.textContent = fmt(p[key]) + " " + c[6];
    if (e.target.tagName === "SELECT") {
      controls();
      $("#knob-" + key)?.focus({ preventScroll: true });
    }
    if (model.live?.includes(key)) {
      frame();
    } else {
      restart();
    }
  });
  $("#play").onclick = () => {
    if (playing) pause();
    else {
      playing = true;
      previous = performance.now();
      $("#play").textContent = "Ⅱ مکث";
      raf = requestAnimationFrame(loop);
    }
  };
  $("#step").onclick = () => {
    pause();
    advance(model, state, p, 1 / 30);
    frame();
  };
  $("#speed").onchange = (e) => (speed = Number(e.target.value));
  $("#reset").onclick = () => {
    selectedPart = "";
    partSelect.value = "";
    apply({});
    $("#preset").value = "";
    speed = 1;
    $("#speed").value = "1";
    activeExperiment = null;
    experiments();
  };
  $("#preset").onchange = (e) => {
    if (e.target.value !== "") apply(model.presets[Number(e.target.value)][1]);
  };
  $("#experiments").onclick = (e) => {
    if (e.target.dataset.begin !== undefined) {
      activeExperiment = Number(e.target.dataset.begin);
      trial = model.trials[activeExperiment];
      apply(trial[0]);
      $("#preset").value = "";
      experiments();
      $("#experiments textarea")?.focus();
    }
    if (e.target.dataset.run !== undefined || e.target.dataset.manual) {
      const box = e.target.closest("article"),
        field = box.querySelector("textarea");
      if (!field.value.trim()) {
        field.setCustomValidity("ابتدا پیش‌بینی خود را بنویسید.");
        field.reportValidity();
        field.oninput = () => field.setCustomValidity("");
        return;
      }
      const lessonTrial = lesson.experiments[activeExperiment],
        elapsed = trial[2] ?? 1;
      const base = { ...defaults(model), ...trial[0] },
        changed = e.target.dataset.manual ? { ...p } : { ...base, ...trial[1] };
      const baseline = initial(model, base);
      advance(model, baseline, base, elapsed);
      apply(changed);
      advance(model, state, p, elapsed);
      const result = frame();
      box.querySelector(".observation").innerHTML =
        "<h4>" +
        (model.static
          ? "نتیجهٔ مقایسه"
          : "مشاهده در زمان " + fmt(elapsed) + " ثانیه") +
        '</h4><div class="compare"><b>حالت آغازین</b>' +
        comparison(model.read(base, baseline).metrics) +
        "<b>حالت تغییر‌یافته</b>" +
        comparison(result.metrics) +
        "</div><p>" +
        esc(lessonTrial.observe) +
        "</p><p>" +
        esc(
          e.target.dataset.manual
            ? "تغییر اندازه‌گیری‌شده را با معادلهٔ مدل مقایسه کنید. " +
                lesson.science
            : lessonTrial.why,
        ) +
        "</p>";
    }
  };
  if (model.static) {
    $("#play").hidden = true;
    $("#step").hidden = true;
    $("#speed").parentElement.hidden = true;
    timer.hidden = true;
    const hint = document.createElement("span");
    hint.textContent = "برای دیدن نتیجه، یکی از تنظیمات را تغییر دهید.";
    $(".transport").append(hint);
  }
  controls();
  experiments();
  frame();
  return pause;
}
