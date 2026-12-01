import assert from "node:assert/strict";
import { writeFile } from "node:fs/promises";
import { models } from "../src/labs.mjs";
import { education } from "../src/education.mjs";
import { catalog } from "../src/catalog.mjs";
import { defaults } from "../src/html.mjs";
import { initial, advance } from "../src/workbench.mjs";

// A fixed numerical target is independent of the model being evaluated.
// The last field indexes the published instrument reading.
const cases = [
  ["gears", "۲۰ و ۴۰ دندانه، سرعت ورودی ۳۰ دور بر دقیقه", {}, 0, 0, -15],
  [
    "steam",
    "فشار ۲۰ کیلوپاسکال، پذیرش کامل، مساحت پیستون ۰٫۰۰۴ متر مربع و کورس ۰٫۱ متر",
    { cutoff: 100 },
    0,
    0,
    16,
  ],
  [
    "clock",
    "آونگ یک‌متری با دامنهٔ ۶ درجه، نیم‌دوره با تصحیح مرتبهٔ اول",
    {},
    0,
    0,
    1.0037208,
  ],
  ["motor", "۴ ولت و بار ۰٫۰۲۵ نیوتن‌متر، پس از ۱۰ ثانیه", {}, 10, 0, 159.1549],
  [
    "generator",
    "یک‌چهارم دور با سرعت ۶۰ دور بر دقیقه",
    { phase: 90, rpm: 60 },
    0,
    0,
    4.712389,
  ],
  [
    "transformer",
    "۴۰ دور اولیه و ۸۰ دور ثانویه، ولتاژ مؤثر ورودی ۳ ولت",
    {},
    0,
    0,
    6,
  ],
  [
    "hydraulic",
    "۴۰ نیوتن روی پیستون ۴ سانتی‌متر مربعی، مساحت خروجی ۲۴ سانتی‌متر مربع",
    {},
    0,
    1,
    240,
  ],
  [
    "bicycle",
    "نسبت دندانه‌ها ۴۲ به ۲۱، رکاب‌زنی ۶۰ دور بر دقیقه، قطر چرخ ۰٫۷ متر",
    {},
    0,
    1,
    15.833627,
  ],
  [
    "pendulum",
    "طول یک متر، زاویه ۶۰ درجه، شتاب گرانش ۹٫۸۱، بدون میرایی؛ مرجع انتگرال بیضوی",
    { angle: 60 },
    8,
    2,
    2.152875,
  ],
  [
    "telescope",
    "فاصلهٔ کانونی شیئی ۲۰۰ میلی‌متر و فاصلهٔ جسم یک متر",
    { object: 1 },
    0,
    0,
    250,
  ],
  [
    "camera",
    "دیافراگم ۸ با نوردهی ۴۰ میلی‌ثانیه در برابر دیافراگم ۴ و ۱۰ میلی‌ثانیه",
    { fnumber: 8, shutter: 40 },
    0,
    1,
    1,
  ],
  [
    "telegraph",
    "ارسال EE با سرعت ۱۲ واژه بر دقیقه، پنج واحد نقطه",
    { message: "EE" },
    0,
    1,
    0.5,
  ],
  [
    "transistor",
    "۵ ولت، ۵۰۰ اهم و ولتاژ اشباع ۰٫۲ ولت",
    { base: 180 },
    0,
    0,
    9.6,
  ],
  [
    "refrigerator",
    "مخزن سرد صفر و مخزن گرم ۳۰ درجهٔ سلسیوس، ۴۰ درصد کارنو و توان ورودی ۱۰۰ وات",
    {},
    0,
    2,
    464.2,
  ],
  [
    "governor",
    "سرعت هدف ۱۰ رادیان بر ثانیه و بار ۱٫۲ نیوتن‌متر، پس از ۳۰ ثانیه",
    { load: 1.2 },
    30,
    0,
    9.433962,
  ],
];
const names = new Map(catalog.map((e) => [e.id, e.name]));
const lines = [
  "# اعتبارسنجی علمی مدل‌ها",
  "",
  "با `npm test` آزمون‌ها اجرا می‌شوند. فرمان `node scripts/validation-report.mjs` جدول را از خروجی واقعی مدل‌ها بازمی‌سازد. اختلاف مجاز مقدار محاسبه‌شده و مرجع در این جدول ۰٫۰۰۱ واحد است. آزمون‌های مستقل، پایستگی، جهت حرکت، زمان‌بندی و تغییر مقیاس را نیز می‌سنجند.",
  "",
  "| نمایشگاه | تنظیمات مرجع | کمیت | انتظار | محاسبه |",
  "| --- | --- | --- | ---: | ---: |",
];
for (const [id, description, overrides, seconds, index, expected] of cases) {
  const model = models[id],
    p = { ...defaults(model), ...overrides },
    s = initial(model, p);
  advance(model, s, p, seconds);
  const [reading, actual, unit] = model.read(p, s).metrics[index];
  assert.ok(
    Math.abs(actual - expected) < 0.001,
    id + " expected " + expected + " but got " + actual,
  );
  lines.push(
    "| " +
      [
        names.get(id),
        description,
        reading + " (" + (unit || "بی‌بعد") + ")",
        expected.toLocaleString("fa-IR", { maximumFractionDigits: 7 }),
        actual.toLocaleString("fa-IR", { maximumFractionDigits: 6 }),
      ].join(" | ") +
      " |",
  );
}
lines.push(
  "",
  "## یکاها و حل زمانی",
  "",
  "در محاسبات، دور بر دقیقه به رادیان بر ثانیه، سانتی‌متر مربع به متر مربع و میکروآمپر به آمپر تبدیل می‌شود. در ردیابی پرتو، همهٔ طول‌ها بر حسب میلی‌مترند. برای نسبت کارنو، دماها ابتدا از سلسیوس به کلوین تبدیل می‌شوند. توان مکانیکی برابر کار در واحد زمان یا حاصل‌ضرب گشتاور در سرعت زاویه‌ای است.",
  "",
  "آونگ و تنظیم‌گر گریز از مرکز با روش رانگه–کوتای مرتبهٔ چهار و گام حداکثر یک‌صدوبیستم ثانیه حل می‌شوند. دورهٔ آونگ از دو عبور هم‌جهتِ درون‌یابی‌شده از نقطهٔ تعادل به دست می‌آید. برای زاویه‌های ۵، ۶۰ و ۹۵ درجه، دوره با انتگرال بیضوی مستقل و رواداری ۰٫۰۰۰۱ ثانیه مقایسه شده است. مدل موتور معادلهٔ خطی محور را در هر بازه به‌صورت تحلیلی حل می‌کند و زمان رسیدن به توقف را حساب می‌کند.",
  "",
  "همهٔ ترکیب‌های کران بالا و پایین پارامترها آزمایش می‌شوند تا حالت دینامیکی متناهی بماند. آزمون حساسیت، اثر هر کنترل را در شرایطی می‌سنجد که کمیت موردنظر امکان تغییر داشته باشد. تصویر کانونی آرمانی می‌تواند در بی‌نهایت تشکیل شود و در آن حالت با ∞ نمایش داده می‌شود.",
  "",
  "## قوانین مدل، بازه‌های معتبر و محدودیت‌ها",
  "",
);
for (const [id, model] of Object.entries(models)) {
  lines.push(
    "### " + names.get(id),
    "",
    education[id].equation,
    "",
    model.limits,
    "",
  );
  for (const [key, label, min, max, step, value, unit] of model.controls) {
    const range = Array.isArray(unit)
      ? unit.join("، ")
      : unit === "text"
        ? "تا ۲۴ واحد متنی؛ پشتیبانی از متن فارسی و مورس بین‌المللی"
        : min + "–" + max + " " + unit + " (گام " + step + ")";
    lines.push("- " + label + " — " + range);
  }
  lines.push("");
}
await writeFile("docs/MODEL_VALIDATION.md", lines.join("\n") + "\n");
console.log(cases.length + " independent reference configurations passed.");
