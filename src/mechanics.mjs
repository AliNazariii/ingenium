import { fmt } from "./html.mjs";
import {
  angularSpeed,
  angleAt,
  sliderCrank,
  pressure,
  flowRate,
  potential,
  period,
  radians,
  degrees,
  tau,
  rk4,
  viscousDrag,
  clamp,
  springForce,
  transferPower,
} from "./physics.mjs";
export const steam = {
  controls: [
    ["dp", "اختلاف فشار در مدل", 5, 60, 1, 20, "kPa"],
    ["cutoff", "نقطهٔ قطع ورود بخار", 20, 100, 5, 60, "٪ از کورس"],
    ["rpm", "سرعت میل‌لنگ", 5, 90, 1, 30, "دور بر دقیقه"],
    ["load", "گشتاور بار روی محور", 0, 8, 0.1, 1, "N·m"],
  ],
  presets: [
    ["قطع زودهنگام بخار", { cutoff: 30 }],
    ["ورود طولانی‌تر بخار", { cutoff: 90 }],
    ["بار سنگین", { load: 7 }],
  ],
  read(p, s) {
    const angle = angleAt(p.rpm, s.t),
      stroke = 0.1,
      radius = stroke / 2,
      rod = 0.18,
      area = 0.004;
    const position =
      1 - (sliderCrank(angle, radius, rod) - (rod - radius)) / stroke;
    const rightward = Math.sin(angle) >= 0,
      travel = rightward ? position : 1 - position,
      admission = travel <= p.cutoff / 100;
    const work = (2 * p.dp * 1000 * area * stroke * p.cutoff) / 100,
      power = (work * p.rpm) / 60,
      margin = power - transferPower(p.load, angularSpeed(p.rpm));
    return {
      angle,
      position,
      rightward,
      admission,
      metrics: [
        ["کار در هر دور", work, "J"],
        ["توان تولیدی سیلندر", power, "W"],
        ["توان مازاد پس از تأمین بار", margin, "W"],
      ],
      cause:
        "محفظهٔ " +
        (rightward ? "چپ" : "راست") +
        " در مرحلهٔ کار است. " +
        (admission
          ? "مجرای ورود بخار باز است."
          : "مجرای ورود بخار بسته شده است.") +
        (margin < 0
          ? " در این بار، حفظ سرعت تعیین‌شده به توان خارجی نیاز دارد."
          : " در این سرعت، اختلاف فشار توان مورد نیاز بار روی محور را تأمین می‌کند."),
    };
  },
  limits:
    "سطح پیستون در این سیلندر دوطرفه ۰٫۰۰۴ متر مربع و طول کورس آن ۰٫۱ متر است. اختلاف فشار تا لحظهٔ قطع بخار ثابت می‌ماند و پس از آن صفر فرض می‌شود. سرعت چرخش را کاربر تعیین می‌کند. انبساط بخار، اتلاف گرما و دینامیک چرخ طیار در محاسبه وارد نمی‌شوند.",
  trials: [
    [{ dp: 15 }, { dp: 30 }],
    [{ cutoff: 30 }, { cutoff: 70 }],
  ],
};
export const clock = {
  controls: [
    ["length", "طول آونگ", 0.25, 1.5, 0.01, 1, "m"],
    ["amplitude", "دامنهٔ نوسان", 2, 14, 1, 6, "°"],
    ["height", "ارتفاع آغازین وزنه", 0.2, 2, 0.1, 1, "m"],
  ],
  presets: [
    ["آونگ ثانیه‌شمار", { length: 0.99 }],
    ["آونگ کوتاه", { length: 0.5 }],
    ["کوک کامل", { height: 2 }],
  ],
  read(p, s) {
    const T = period(p.length, 9.81) * (1 + radians(p.amplitude) ** 2 / 16),
      release = 0.0005,
      max = Math.floor(p.height / release);
    const beats = Math.min(max, Math.floor((s.t * 2) / T)),
      height = p.height - beats * release;
    const angle =
      beats === max ? 0 : radians(p.amplitude) * Math.cos((tau * s.t) / T);
    return {
      angle,
      beats,
      height,
      metrics: [
        ["فاصلهٔ دو تیک", T / 2, "s"],
        ["زمان روی صفحهٔ ساعت", beats, "s"],
        ["انرژی باقی‌ماندهٔ وزنه", potential(1, height), "J"],
      ],
      cause:
        beats === max
          ? "وزنه به پایین‌ترین نقطه رسیده است. برای کوک کردن ساعت، مدل را بازنشانی کنید."
          : "سازوکار گریز در هر نیم‌نوسان یک دندانه را آزاد می‌کند. عقربهٔ ساعت به‌ازای هر بار آزاد شدن دندانه، یک ثانیه جلو می‌رود.",
    };
  },
  limits:
    "وزنهٔ محرک یک کیلوگرم است و در هر تیک ۰٫۵ میلی‌متر پایین می‌آید. سازوکار گریز آرمانی است و دامنهٔ نوسان ثابت می‌ماند. برای زاویه‌های محدود این مدل، نخستین جملهٔ تصحیح دوره برحسب دامنه لحاظ شده است. هر تیک روی صفحه یک ثانیه شمرده می‌شود.",
  trials: [
    [{ length: 0.5 }, { length: 1.2 }, 10],
    [{ height: 0.5 }, { height: 1 }, 2],
  ],
};
export const hydraulic = {
  controls: [
    ["a1", "مساحت پیستون ورودی", 1, 12, 1, 4, "cm²"],
    ["a2", "مساحت پیستون خروجی", 12, 60, 1, 24, "cm²"],
    ["force", "نیروی اعمال‌شده", 5, 100, 5, 40, "N"],
    ["stroke", "کورس پیستون ورودی", 1, 10, 0.5, 6, "cm"],
  ],
  presets: [
    ["پیستون‌های هم‌مساحت", { a1: 12, a2: 12 }],
    ["مزیت مکانیکی زیاد", { a1: 2, a2: 40 }],
  ],
  read(p, s) {
    const pa = pressure(p.force, p.a1 * 1e-4),
      out = pa * p.a2 * 1e-4,
      travel = (p.stroke * p.a1) / p.a2;
    return {
      travel,
      fraction: Math.min(1, s.t / 2),
      metrics: [
        ["فشار", pa / 1000, "kPa"],
        ["نیروی خروجی", out, "N"],
        ["کورس کامل پیستون خروجی", travel, "cm"],
        ["دبی سیال", s.t < 2 ? flowRate(p.a1, p.stroke / 2) : 0, "cm³/s"],
      ],
      cause:
        "هر دو پیستون حجم یکسانی از مایع را جابه‌جا می‌کنند. در یک کورس کامل، پیستون خروجی به اندازهٔ " +
        fmt(Number(((travel / p.stroke) * 100).toFixed(1))) +
        "٪ از مسیر پیستون ورودی حرکت می‌کند. در شکل، یک کورس کامل دو ثانیه طول می‌کشد.",
    };
  },
  limits:
    "مایع تراکم‌ناپذیر و پیستون‌ها هم‌ترازند. آب‌بندها صلب‌اند و بار بیرونی با نیروی خروجی در تعادل است. جابه‌جایی بر پایهٔ کورس تعیین‌شده محاسبه می‌شود. اعداد، نیرو و مسافت کل کورس را نشان می‌دهند. پمپ و تغییرات گذرای فشار مدل نشده‌اند.",
  trials: [
    [{ a2: 20 }, { a2: 40 }, 2],
    [{ stroke: 3 }, { stroke: 6 }, 2],
  ],
};
export const bicycle = {
  controls: [
    ["front", "تعداد دندانه‌های طبق جلو", 28, 56, 1, 42, "دندانه"],
    ["rear", "تعداد دندانه‌های خورشیدی عقب", 12, 36, 1, 21, "دندانه"],
    ["cadence", "آهنگ رکاب‌زدن", 20, 120, 1, 60, "دور بر دقیقه"],
    ["diameter", "قطر چرخ", 0.5, 0.8, 0.01, 0.7, "m"],
  ],
  presets: [
    ["سربالایی", { front: 30, rear: 34 }],
    ["حرکت سریع در جاده", { front: 52, rear: 13 }],
  ],
  read(p, s) {
    const ratio = p.front / p.rear,
      rpm = p.cadence * ratio;
    return {
      angle: angleAt(p.cadence, s.t),
      rearAngle: angleAt(rpm, s.t),
      metrics: [
        ["سرعت چرخش چرخ", rpm, "دور بر دقیقه"],
        ["سرعت دوچرخه", ((Math.PI * p.diameter * rpm) / 60) * 3.6, "km/h"],
        ["نسبت گشتاور", 1 / ratio, "به ۱"],
      ],
      cause:
        "در هر دور رکاب، زنجیر به اندازهٔ " +
        fmt(p.front) +
        " گام روی هر دو چرخ‌زنجیر حرکت می‌کند. اگر خورشیدی عقب " +
        fmt(p.rear) +
        " دندانه داشته باشد، چرخ دوچرخه در هر دور رکاب " +
        fmt(ratio) +
        " دور می‌زند.",
    };
  },
  limits:
    "زنجیر در یک دنده درگیر است، کش نمی‌آید و نمی‌لغزد. ضامن هرزگرد درگیر است و لاستیک بدون لغزش می‌غلتد. سرعت از هندسهٔ سازوکار به‌دست می‌آید. مقاومت هوا، توان دوچرخه‌سوار و مقاومت غلتشی در مدل وارد نمی‌شوند.",
  trials: [
    [{ rear: 16 }, { rear: 32 }],
    [{ cadence: 40 }, { cadence: 80 }],
  ],
};
export const pendulum = {
  controls: [
    ["length", "طول آونگ", 0.25, 2, 0.05, 1, "m"],
    ["gravity", "شتاب گرانش", 1.6, 15, 0.01, 9.81, "m/s²"],
    ["angle", "زاویهٔ رهاسازی", 2, 100, 1, 12, "°"],
    ["damping", "ضریب میرایی", 0, 1.5, 0.05, 0, "s⁻¹"],
  ],
  presets: [
    ["نوسان کوچک", { angle: 5 }],
    ["نوسان بزرگ", { angle: 85 }],
    ["گرانش ماه", { gravity: 1.62 }],
  ],
  init: (p) => ({
    theta: radians(p.angle),
    velocity: 0,
    lastCross: null,
    measured: null,
  }),
  tick(p, s, h) {
    const [q, v] = rk4(s.theta, s.velocity, h, (a, b) => [
      b,
      (-p.gravity / p.length) * Math.sin(a) + viscousDrag(p.damping, b),
    ]);
    if (s.theta > 0 && q <= 0) {
      const t = s.t + (h * s.theta) / (s.theta - q);
      if (s.lastCross !== null) s.measured = t - s.lastCross;
      s.lastCross = t;
    }
    s.theta = q;
    s.velocity = v;
  },
  read(p, s) {
    return {
      metrics: [
        ["زاویه", degrees(s.theta), "°"],
        ["دوره در تقریب زاویهٔ کوچک", period(p.length, p.gravity), "s"],
        ["دورهٔ اندازه‌گیری‌شده", s.measured ?? "در انتظار اندازه‌گیری", "s"],
      ],
      cause:
        "وزنهٔ توپر از معادلهٔ غیرخطی پیروی می‌کند. دورخط، حل زاویهٔ کوچک و بدون میرایی را نشان می‌دهد. زمان‌سنج فاصلهٔ بین دو عبور متوالی از زاویهٔ صفر در جهت کاهش زاویه را می‌سنجد.",
    };
  },
  limits:
    "وزنه جرمی نقطه‌ای است و میله صلب و بی‌جرم است. میرایی با سرعت زاویه‌ای متناسب است. حل عددی به روش رونگه–کوتای مرتبهٔ چهار و با گام حداکثر یک‌صدوبیستم ثانیه انجام می‌شود. دوره پس از دو عبور هم‌جهت از نقطهٔ تعادل نمایش داده می‌شود.",
  trials: [
    [{ angle: 5 }, { angle: 85 }, 6],
    [{ angle: 5, length: 0.4 }, { length: 1.6 }, 8],
  ],
};
export const governor = {
  controls: [
    ["load", "گشتاور بار مقاوم", 0.1, 1.5, 0.05, 0.6, "N·m"],
    ["gain", "بهرهٔ بازخورد", 0.1, 3, 0.1, 1, "N·m·s/rad"],
    ["damping", "ضریب اصطکاک لزج محور", 0.02, 0.16, 0.01, 0.06, "N·m·s/rad"],
  ],
  presets: [
    ["تنظیم ملایم", { gain: 0.3 }],
    ["اصلاح سریع", { gain: 2.8, damping: 0.03 }],
  ],
  live: ["load", "gain", "damping"],
  init: () => ({
    omega: 10,
    drive: 1.2,
    angle: 0,
    history: [[0, 10]],
    nextSample: 0.05,
  }),
  tick(p, s, h) {
    const derivative = (w, drive) => {
      const command = clamp(1.2 + springForce(p.gain, w - 10), 0, 3.8);
      return [
        (drive - p.load + viscousDrag(p.damping, w)) / 0.35,
        (command - drive) / 0.65,
      ];
    };
    const [omega, drive] = rk4(s.omega, s.drive, h, derivative);
    s.angle += ((s.omega + omega) * h) / 2;
    s.omega = omega;
    s.drive = drive;
    if (s.t + h >= s.nextSample) {
      s.history.push([s.t + h, omega]);
      if (s.history.length > 160) s.history.shift();
      s.nextSample += 0.05;
    }
  },
  read(p, s) {
    return {
      metrics: [
        ["سرعت محور", s.omega, "rad/s"],
        ["گشتاور محرک", s.drive, "N·m"],
        ["خطای سرعت", 10 - s.omega, "rad/s"],
      ],
      cause:
        s.omega < 10
          ? "سرعت محور از مقدار هدف، یعنی ۱۰ رادیان بر ثانیه، کمتر است. گاورنر گشتاور بیشتری درخواست می‌کند و محرک با کمی تأخیر پاسخ می‌دهد."
          : "در سرعت هدف ۱۰ رادیان بر ثانیه یا بالاتر از آن، وزنه‌ها به سمت بیرون می‌روند و گشتاور محرک را محدود می‌کنند. نمودار هشت ثانیهٔ اخیر را نشان می‌دهد.",
    };
  },
  limits:
    "ممان لختی معادل محور ۰٫۳۵ کیلوگرم متر مربع است. مدل از تنظیم‌کنندهٔ تناسبی سرعت و محرک مرتبهٔ اول با ثابت زمانی ۰٫۶۵ ثانیه استفاده می‌کند. موقعیت وزنه‌ها نمایش تقریبی سرعت اندازه‌گیری‌شده است و از حل معادلات کامل اتصال‌ها به‌دست نمی‌آید.",
  trials: [
    [{ load: 0.6 }, { load: 1.2 }, 3],
    [{ load: 1.15, gain: 0.3 }, { gain: 2.8 }, 3],
  ],
};
