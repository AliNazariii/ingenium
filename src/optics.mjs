import { fmt } from "./html.mjs";
import { thinLens } from "./physics.mjs";
export const objectDistances = [Infinity, 1000, 2000, 5000, 10000];
export const telescope = {
  controls: [
    ["objective", "فاصلهٔ کانونی عدسی شیئی", 100, 300, 5, 200, "mm"],
    ["eye", "فاصلهٔ کانونی عدسی چشمی", 20, 80, 5, 50, "mm"],
    ["spacing", "فاصلهٔ دو عدسی", 120, 550, 1, 250, "mm"],
    [
      "object",
      "فاصلهٔ جسم",
      0,
      4,
      1,
      0,
      ["بسیار دور (∞)", "۱ متر", "۲ متر", "۵ متر", "۱۰ متر"],
    ],
  ],
  presets: [
    [
      "تنظیم برای جسم دور",
      { objective: 200, eye: 50, spacing: 250, object: 0 },
    ],
    [
      "تنظیم برای جسم نزدیک",
      { objective: 200, eye: 50, spacing: 300, object: 1 },
    ],
  ],
  read(p) {
    const u = objectDistances[p.object],
      image = thinLens(p.objective, u),
      eyeObject = p.spacing - image;
    const exit = Math.abs(eyeObject) < 1e-9 ? 0 : thinLens(p.eye, eyeObject),
      target = image + p.eye;
    return {
      u,
      image,
      exit,
      target,
      metrics: [
        ["فاصلهٔ تصویر شیئی", image, "mm"],
        ["فاصلهٔ عدسی‌ها برای خروجی موازی", target, "mm"],
        ["بزرگ‌نمایی زاویه‌ای (∞)", -p.objective / p.eye, "×"],
        ["فاصلهٔ تصویر نهایی", exit, "mm"],
      ],
      cause:
        "عدسی شیئی پرتوهای موازی یا واگرا را در یک تصویر میانی جمع می‌کند. " +
        (!Number.isFinite(exit)
          ? "پرتوهای خروجی موازی‌اند."
          : exit === 0
            ? "تصویر میانی روی عدسی چشمی قرار دارد."
            : exit > 0
              ? "پرتوهای خروجی در سوی دیگر عدسی چشمی به هم می‌رسند."
              : "امتداد پرتوهای واگرای خروجی به تصویر مجازی می‌رسد.") +
        " فاصلهٔ تصویر نهایی از عدسی چشمی اندازه‌گیری می‌شود.",
    };
  },
  limits:
    "عدسی‌ها نازک، همگرا و آرمانی‌اند و پرتوها زاویهٔ کوچکی با محور دارند. شکل، پرتوهای یک نقطهٔ خارج از محور را تا لبهٔ نمودار دنبال می‌کند. بزرگ‌نمایی زاویه‌ایِ مرجع برای جسم بسیار دور و پرتوهای خروجی موازی است. فاصلهٔ مثبتِ تصویر نهایی یعنی تصویر در سمت خروجی عدسی چشمی تشکیل می‌شود.",
  static: true,
  trials: [
    [
      { eye: 50, spacing: 250 },
      { eye: 25, spacing: 225 },
    ],
    [{ object: 0 }, { object: 1 }],
  ],
};
export const camera = {
  controls: [
    ["focal", "فاصلهٔ کانونی عدسی", 25, 100, 5, 50, "mm"],
    ["fnumber", "عدد دیافراگم", 2, 16, 0.5, 4, ""],
    ["shutter", "زمان باز بودن شاتر", 1, 100, 1, 10, "ms"],
    ["subject", "فاصلهٔ سوژه", 0.5, 10, 0.1, 2, "m"],
    ["focus", "فاصلهٔ تنظیم فوکوس", 0.5, 10, 0.1, 2, "m"],
  ],
  presets: [
    ["فوکوس روی سوژه", {}],
    ["خارج از فوکوس", { focus: 1 }],
    ["نور کم", { fnumber: 2, shutter: 40 }],
  ],
  read(p) {
    const v = thinLens(p.focal, p.subject * 1000),
      sensor = thinLens(p.focal, p.focus * 1000),
      aperture = p.focal / p.fnumber;
    const blur = aperture * Math.abs(1 - sensor / v),
      exposure = (p.shutter / 10) * (4 / p.fnumber) ** 2;
    const focus = p.focus * 1000,
      h = (p.focal * p.focal) / (p.fnumber * 0.03),
      near = (focus * h) / (h + focus - p.focal),
      far =
        h > focus - p.focal ? (focus * h) / (h - focus + p.focal) : Infinity;
    return {
      v,
      sensor,
      aperture,
      blur,
      exposure,
      near,
      far,
      metrics: [
        ["قطر دایرهٔ تاری", blur, "mm"],
        ["نوردهی نسبی", exposure, "×"],
        ["فاصلهٔ صفحهٔ تصویر", v, "mm"],
      ],
      cause:
        "اگر قطر قابل قبول دایرهٔ تاری را ۰٫۰۳ میلی‌متر بگیریم، عمق میدان از " +
        fmt(near / 1000) +
        " متر تا " +
        (Number.isFinite(far) ? fmt(far / 1000) + " متر" : "بی‌نهایت") +
        " است. با بیشتر شدن زمان باز بودن شاتر، نور بیشتری از این صحنهٔ ثابت به حسگر می‌رسد.",
    };
  },
  limits:
    "عدسی نازک، پرتوها تک‌رنگ و سوژه ساکن است. مبنای مقایسهٔ نوردهی، عدد دیافراگم ۴ و زمان شاتر ۱۰ میلی‌ثانیه است. پراش، ابیراهی و حرکت در محاسبهٔ تاری منظور نمی‌شوند. فاصلهٔ بین صفحه‌ها در نمودار بزرگ‌نمایی شده تا دیده شود.",
  static: true,
  trials: [
    [{ focus: 1.5, fnumber: 4 }, { fnumber: 8 }],
    [
      { fnumber: 4, shutter: 10 },
      { fnumber: 8, shutter: 40 },
    ],
  ],
};
