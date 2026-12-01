import { fmt } from "./html.mjs";
import {
  tau,
  angleAt,
  angularSpeed,
  current,
  induction,
  magneticMoment,
  clamp,
} from "./physics.mjs";
export const motor = {
  controls: [
    ["volts", "ولتاژ تغذیه", 1, 9, 0.5, 4, "V"],
    ["load", "گشتاور بار", 0, 0.12, 0.005, 0.025, "N·m"],
    ["field", "میدان مغناطیسی", 0.2, 0.8, 0.05, 0.5, "T"],
  ],
  presets: [
    ["بار سبک", { load: 0.01 }],
    ["بار سنگین", { load: 0.1 }],
    ["میدان ضعیف", { field: 0.25 }],
  ],
  init: () => ({ omega: 0, angle: Math.PI / 4 }),
  live: ["volts", "field", "load"],
  tick(p, s, h) {
    const k = magneticMoment(100, 1, 0.002) * p.field,
      drag = 0.002,
      R = 4,
      J = 0.003;
    const equilibrium = ((k * p.volts) / R - p.load) / (drag + (k * k) / R);
    const a = (drag + (k * k) / R) / J;
    const time =
      equilibrium < 0 ? Math.min(h, Math.log1p(s.omega / -equilibrium) / a) : h;
    const decay = Math.exp(-a * time);
    s.angle += equilibrium * time + ((s.omega - equilibrium) * (1 - decay)) / a;
    s.omega =
      time < h ? 0 : Math.max(0, equilibrium + (s.omega - equilibrium) * decay);
  },
  read(p, s) {
    const k = 0.2 * p.field,
      amps = current(p.volts - k * s.omega, 4);
    return {
      amps,
      metrics: [
        ["سرعت محور", (s.omega * 60) / tau, "دور بر دقیقه"],
        ["جریان", amps, "A"],
        ["گشتاور موتور", k * amps, "N·m"],
      ],
      cause:
        s.omega < 0.01
          ? "وقتی موتور ساکن است، نیروی محرکهٔ الکتریکیِ برگشتی صفر است. محور زمانی شروع به چرخش می‌کند که گشتاور موتور از گشتاور بار بیشتر شود."
          : "چرخش سیم‌پیچ یک نیروی محرکهٔ الکتریکیِ برگشتی پدید می‌آورد. کموتاتور در هر نیم‌دور، اتصال‌های روتور را جابه‌جا می‌کند تا جهت گشتاور ثابت بماند.",
    };
  },
  limits:
    "موتور جریان مستقیم با رابطهٔ میانگین kₜ = kₑ = NBA مدل می‌شود. سیم‌پیچ ۱۰۰ دور دارد، مساحت هر دور ۰٫۰۰۲ متر مربع و مقاومت آن ۴ اهم است. اصطکاک لزج خطی و کموتاسیون آرمانی‌اند. خودالقایی و گشتاور دندانه‌ای در مدل وارد نمی‌شوند. بارِ مقاوم می‌تواند محور را متوقف کند. شکل یک دور نماینده از سیم‌پیچ را نشان می‌دهد.",
  trials: [
    [{ volts: 3 }, { volts: 6 }, 8],
    [{ volts: 5, load: 0.02 }, { load: 0.07 }, 8],
  ],
};
export const generator = {
  controls: [
    ["rpm", "سرعت چرخش", 5, 120, 1, 30, "دور بر دقیقه"],
    ["turns", "تعداد دور سیم‌پیچ", 10, 200, 5, 100, "دور"],
    ["field", "شدت میدان مغناطیسی", 0.1, 1, 0.05, 0.5, "T"],
    ["phase", "زاویهٔ آغازین سیم‌پیچ", 0, 355, 5, 30, "°"],
  ],
  presets: [
    ["چرخش آهسته", { rpm: 15 }],
    ["چرخش سریع", { rpm: 90 }],
    ["یک‌چهارم دور", { phase: 90 }],
  ],
  read(p, s) {
    const omega = angularSpeed(p.rpm),
      angle = angleAt(p.rpm, s.t) + (p.phase * Math.PI) / 180,
      peak = p.turns * p.field * 0.015 * omega,
      voltage = induction(p.turns, p.field, 0.015, omega, angle);
    return {
      angle,
      peak,
      voltage,
      metrics: [
        ["ولتاژ القایی", voltage, "V"],
        ["ولتاژ اوج", peak, "V"],
        ["بسامد", p.rpm / 60, "Hz"],
      ],
      cause:
        "سیم‌پیچ در میدان یکنواخت می‌چرخد. هرچه شار مغناطیسی پیوندی سریع‌تر تغییر کند، ولتاژ القایی بزرگ‌تر می‌شود. نمودار، مقدار و علامت ولتاژ را در دو ثانیهٔ گذشته با همین سرعت نشان می‌دهد.",
    };
  },
  limits:
    "نیروی محرکهٔ الکتریکیِ مدار باز در میدان یکنواخت، سینوسی است. مساحت هر دور سیم‌پیچ ۰٫۰۱۵ متر مربع است و حلقه‌های لغزان آرمانی‌اند. مدل از مقاومت سیم، بار الکتریکی و تغییر شکل میدان صرف‌نظر می‌کند.",
  trials: [
    [{ rpm: 30 }, { rpm: 60 }],
    [{ turns: 50 }, { turns: 100 }],
  ],
};
export const transformer = {
  controls: [
    ["primary", "تعداد دور سیم‌پیچ اولیه", 10, 100, 5, 40, "دور"],
    ["secondary", "تعداد دور سیم‌پیچ ثانویه", 10, 150, 5, 80, "دور"],
    ["volts", "ولتاژ متناوب اولیه", 1, 6, 0.5, 3, "V RMS"],
    ["resistance", "مقاومت بار", 10, 100, 5, 40, "Ω"],
  ],
  presets: [
    ["افزایندهٔ ولتاژ", { primary: 30, secondary: 90 }],
    ["کاهندهٔ ولتاژ", { primary: 80, secondary: 20 }],
  ],
  read(p, s) {
    const volts = (p.volts * p.secondary) / p.primary,
      amps = current(volts, p.resistance),
      power = volts * amps;
    return {
      volts,
      amps,
      phase: tau * s.t,
      metrics: [
        ["ولتاژ ثانویه", volts, "V RMS"],
        ["جریان ثانویه", amps, "A RMS"],
        ["توان ورودی و خروجی", power, "W"],
      ],
      cause:
        "از هر دور سیم‌پیچ، شار متغیر یکسانی می‌گذرد. تعداد دورهای ثانویه " +
        fmt(p.secondary / p.primary) +
        " برابر اولیه است و ولتاژ ثانویه نیز به همین نسبت تغییر می‌کند.",
    };
  },
  limits:
    "سیم‌پیچ‌ها کوپل مغناطیسی کامل دارند و بار کاملاً مقاومتی است. برای دیده شدن تغییرات، ورودی سینوسی با بسامد یک هرتز انتخاب شده است. مقاومت سیم‌پیچ‌ها، اشباع هسته، جریان مغناطیس‌کننده و تلفات جریان گردابی لحاظ نمی‌شوند. شکل سیم‌پیچ‌ها شماتیک است.",
  trials: [
    [{ primary: 40, secondary: 40 }, { secondary: 80 }],
    [
      { primary: 20, secondary: 30 },
      { primary: 40, secondary: 60 },
    ],
  ],
};
export const transistor = {
  controls: [
    ["base", "جریان بیس", 0, 250, 1, 40, "µA"],
    ["beta", "بهرهٔ جریان β", 40, 200, 5, 100, ""],
    ["volts", "ولتاژ تغذیهٔ کلکتور", 2, 9, 0.5, 5, "V"],
    ["resistance", "مقاومت کلکتور", 100, 2000, 50, 500, "Ω"],
  ],
  presets: [
    ["قطع", { base: 0 }],
    ["تقویت", { base: 30 }],
    ["اشباع", { base: 180 }],
  ],
  read(p) {
    const ceiling = (p.volts - 0.2) / p.resistance,
      amps = clamp(p.beta * p.base * 1e-6, 0, ceiling),
      vce = p.volts - amps * p.resistance;
    const region =
      p.base === 0 ? "Cutoff" : amps >= ceiling ? "Saturation" : "Active";
    return {
      amps,
      vce,
      ceiling,
      region,
      metrics: [
        ["جریان کلکتور", amps * 1000, "mA"],
        ["ولتاژ کلکتور", vce, "V"],
        [
          "ناحیهٔ کار",
          { Cutoff: "قطع", Saturation: "اشباع", Active: "فعال" }[region],
          "",
        ],
      ],
      cause:
        region === "Cutoff"
          ? "در این مدل، وقتی جریان بیس صفر است، مسیر جریان کلکتور باز می‌ماند."
          : region === "Active"
            ? "جریان کلکتور برابر با β برابرِ جریان بیس است. با افزایش جریان، افت ولتاژ روی مقاومت بار بیشتر می‌شود و ولتاژ کلکتور کاهش می‌یابد."
            : "مدار کلکتور جریان را محدود می‌کند. در این مدل، افزایش بیشتر جریان بیس نمی‌تواند ولتاژ کلکتور را از ۰٫۲ ولت پایین‌تر ببرد.",
    };
  },
  limits:
    "این تقریب ایستا برای ترانزیستور NPN، بهره را ثابت و ولتاژ اشباع را ۰٫۲ ولت می‌گیرد. خط بار و خانوادهٔ منحنی‌های مشخصه از حل تقریبی مدار جریان مستقیم به دست می‌آیند. ذخیرهٔ بار، نشتی و اثر دما در نظر گرفته نمی‌شوند.",
  static: true,
  trials: [
    [{ base: 20 }, { base: 40 }],
    [{ base: 150 }, { base: 220 }],
  ],
};
