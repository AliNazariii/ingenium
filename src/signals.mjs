import { fmt } from "./html.mjs";
import { signalArrival } from "./physics.mjs";
export const alphabet = Object.fromEntries(
  "A .- B -... C -.-. D -.. E . F ..-. G --. H .... I .. J .--- K -.- L .-.. M -- N -. O --- P .--. Q --.- R .-. S ... T - U ..- V ...- W .-- X -..- Y -.-- Z --.. 0 ----- 1 .---- 2 ..--- 3 ...-- 4 ....- 5 ..... 6 -.... 7 --... 8 ---.. 9 ----."
    .match(/\S+ \S+/g)
    .map((s) => s.split(" ")),
);
const letters = Object.fromEntries(
  Object.entries(alphabet).map(([a, b]) => [b, a]),
);
let cachedKey = "",
  cached;
export function encode(message, wpm) {
  // International Morse carries the hex digits of UTF-8 bytes for Persian
  // messages. This is a reversible classroom encoding layered on Morse.
  const source = message.trim();
  const utf8 = /[^A-Za-z0-9 ]/u.test(source);
  const text = utf8
    ? Array.from(new TextEncoder().encode(source), (byte) =>
        byte.toString(16).padStart(2, "0").toUpperCase(),
      ).join(" ")
    : source.toUpperCase().replace(/ +/g, " ");
  const cacheKey = wpm + "|" + utf8 + "|" + text;
  if (cacheKey === cachedKey && cached) return cached;
  const unit = 1.2 / wpm,
    marks = [];
  let units = 0,
    previous = "";
  for (const char of text) {
    if (char === " ") {
      previous = " ";
      continue;
    }
    if (marks.length) units += previous === " " ? 7 : 3;
    [...alphabet[char]].forEach((symbol, i) => {
      if (i) units++;
      const duration = symbol === "-" ? 3 : 1;
      marks.push({ start: units * unit, end: (units + duration) * unit });
      units += duration;
    });
    previous = char;
  }
  cachedKey = cacheKey;
  cached = { unit, marks, duration: units * unit, text, utf8 };
  return cached;
}
function receiveSymbols(signal, time) {
  let output = "",
    code = "",
    previousEnd = 0;
  for (const mark of signal.marks) {
    const gap = (mark.start - previousEnd) / signal.unit;
    if (code && gap > 2 && time >= previousEnd + 2 * signal.unit) {
      output += letters[code] ?? "?";
      code = "";
    }
    if (gap > 6 && time >= previousEnd + 6 * signal.unit) output += " ";
    if (time < mark.end) return output;
    code += mark.end - mark.start > 2 * signal.unit ? "-" : ".";
    previousEnd = mark.end;
  }
  return (
    output +
    (code && time >= previousEnd + 2 * signal.unit
      ? (letters[code] ?? "?")
      : "")
  );
}
export function receive(signal, time) {
  const output = receiveSymbols(signal, time);
  if (!signal.utf8) return output;
  const bytes = output
    .split(" ")
    .filter((pair) => /^[0-9A-F]{2}$/.test(pair))
    .map((pair) => Number.parseInt(pair, 16));
  // Streaming mode waits for complete multi-byte characters.
  return new TextDecoder().decode(Uint8Array.from(bytes), { stream: true });
}
export const telegraph = {
  controls: [
    ["message", "پیام فارسی یا لاتین", 0, 0, 1, "سلام", "text"],
    ["wpm", "سرعت ارسال", 5, 30, 1, 12, "واژه بر دقیقه"],
    ["delay", "تأخیر خط", 0, 1, 0.05, 0.25, "s"],
  ],
  presets: [
    ["پیام درخواست کمک", { message: "SOS" }],
    ["پیام سلام", { message: "سلام" }],
  ],
  read(p, s) {
    const seq = encode(p.message, p.wpm),
      remote = signalArrival(s.t, p.delay),
      on = (t) => seq.marks.some((m) => t >= m.start && t < m.end);
    return {
      seq,
      remote,
      tx: on(s.t),
      rx: on(remote),
      decoded: receive(seq, remote),
      metrics: [
        ["مدت هر نقطه", seq.unit, "s"],
        ["زمان ارسال پیام", seq.duration, "s"],
        ["پیام دریافتی", receive(seq, remote) || "…", ""],
      ],
      cause: seq.utf8
        ? "برای فرستادن متن فارسی، ابتدا هر نویسه به بایت‌های UTF-8 و هر بایت به دو رقم مبنای شانزده تبدیل می‌شود. کلید همین رقم‌ها را با مورس می‌فرستد و گیرنده از پالس‌ها متن را بازمی‌سازد."
        : seq.text
          ? "کلید به‌ازای هر نقطه یا خط بسته می‌شود. گیرنده با " +
            fmt(p.delay) +
            " ثانیه تأخیر پاسخ می‌دهد و حروف را از مدت نشانه‌ها و فاصلهٔ میانشان تشخیص می‌دهد."
          : "برای ساختن دنبالهٔ پالس‌ها، پیامی وارد کنید.",
    };
  },
  limits:
    "مدل از حروف و ارقام مورس بین‌المللی و قرارداد سرعت بر پایهٔ واژهٔ PARIS استفاده می‌کند. برای متن فارسی و نشانه‌های ویژه، موزه یک لایهٔ آموزشی UTF-8 روی مورس به کار می‌برد. این روش بازسازی خط تلگراف تاریخی ایران نیست. تأخیر یک‌طرفه ثابت است، رله آرمانی است و خط نویز ندارد. گیرنده پس از دو واحد سکوت حرف را ثبت می‌کند؛ فاصلهٔ بین دو نشانه یک واحد و فاصلهٔ بین دو حرف سه واحد است.",
  trials: [
    [{ message: "I" }, { message: "EE" }, 2],
    [{ message: "SOS", wpm: 10 }, { wpm: 20 }, 5],
  ],
};
export const refrigerator = {
  controls: [
    ["cold", "مخزن سرد", -20, 10, 1, 0, "°C"],
    ["hot", "مخزن گرم", 20, 55, 1, 30, "°C"],
    ["eff", "درصدی از ضریب عملکرد کارنو", 15, 65, 1, 40, "٪"],
    ["work", "توان ورودی", 20, 250, 5, 100, "W"],
  ],
  presets: [
    ["اختلاف دمای کم", { cold: 5, hot: 25 }],
    ["فریزر", { cold: -18, hot: 35 }],
  ],
  read(p, s) {
    const cop = ((p.eff / 100) * (p.cold + 273.15)) / (p.hot - p.cold),
      qc = cop * p.work,
      qh = qc + p.work;
    return {
      phase: s.t % 4,
      metrics: [
        ["ضریب عملکرد سرمایشی", cop, ""],
        ["آهنگ جذب گرما", qc, "W"],
        ["آهنگ دفع گرما", qh, "W"],
        ["توان ورودی", p.work, "W"],
      ],
      cause:
        "بخش سرد با آهنگ " +
        fmt(Number(qc.toFixed(1))) +
        " وات گرما جذب می‌کند. این گرما همراه با کارِ کمپرسور به بخش گرم می‌رسد. ضریب عملکرد گرمایشیِ همین دستگاه در نقش پمپ گرمایی برابر است با " +
        fmt(cop + 1) +
        ".",
    };
  },
  limits:
    "محاسبهٔ جریان پایای گرما بر پایهٔ درصد تعیین‌شده از ضریب عملکرد سرمایشیِ چرخهٔ برگشت‌پذیر است. نشانگر برای دیدن ترتیب چهار مرحله، هر ثانیه یک مرحله جلو می‌رود. مدل، خواص مبرد و زمان واقعی مرحله‌ها را محاسبه نمی‌کند.",
  trials: [
    [{ hot: 25 }, { hot: 45 }],
    [{ work: 75 }, { work: 150 }],
  ],
};
