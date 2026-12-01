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
  const text = message
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .trim()
    .replace(/ +/g, " ");
  const cacheKey = wpm + "|" + text;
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
  cached = { unit, marks, duration: units * unit, text };
  return cached;
}
export function receive(signal, time) {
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
export const telegraph = {
  controls: [
    ["message", "Message (A–Z, 0–9)", 0, 0, 1, "SOS", "text"],
    ["wpm", "Sending speed", 5, 30, 1, 12, "WPM"],
    ["delay", "Line delay", 0, 1, 0.05, 0.25, "s"],
  ],
  presets: [
    ["Distress call", { message: "SOS" }],
    ["Greeting", { message: "HELLO" }],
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
        ["Dot time", seq.unit, "s"],
        ["Sender duration", seq.duration, "s"],
        ["Received", receive(seq, remote) || "…", ""],
      ],
      cause: seq.text
        ? "The key closes for each mark. The receiver follows " +
          p.delay.toFixed(2) +
          " s later and identifies letters from mark lengths and gaps."
        : "Enter a message containing letters or digits to generate a pulse sequence.",
    };
  },
  limits:
    "International Morse letters and digits, PARIS speed convention. Unsupported characters are omitted. Fixed one-way delay, ideal relay, no noise. Receiver commits a letter after two quiet units, between the one- and three-unit gaps.",
  trials: [
    [{ message: "I" }, { message: "EE" }, 2],
    [{ message: "SOS", wpm: 10 }, { wpm: 20 }, 5],
  ],
};
export const refrigerator = {
  controls: [
    ["cold", "Cold reservoir", -20, 10, 1, 0, "°C"],
    ["hot", "Warm reservoir", 20, 55, 1, 30, "°C"],
    ["eff", "Fraction of Carnot COP", 15, 65, 1, 40, "%"],
    ["work", "Work input", 20, 250, 5, 100, "W"],
  ],
  presets: [
    ["Mild temperature lift", { cold: 5, hot: 25 }],
    ["Freezer", { cold: -18, hot: 35 }],
  ],
  read(p, s) {
    const cop = ((p.eff / 100) * (p.cold + 273.15)) / (p.hot - p.cold),
      qc = cop * p.work,
      qh = qc + p.work;
    return {
      phase: s.t % 4,
      metrics: [
        ["Cooling COP", cop, ""],
        ["Heat absorbed", qc, "W"],
        ["Heat rejected", qh, "W"],
        ["Work input", p.work, "W"],
      ],
      cause:
        "The cold side absorbs heat at " +
        qc.toFixed(1) +
        " W. Compressor work joins this heat at the warm side. Viewed as a heat pump, the heating COP is " +
        (cop + 1).toFixed(2) +
        ".",
    };
  },
  limits:
    "Steady heat flows use a chosen fraction of reversible cooling COP. The four-stage marker advances one stage per display second for inspection. It indicates sequence only. Refrigerant properties and cycle timing are omitted.",
  trials: [
    [{ hot: 25 }, { hot: 45 }],
    [{ work: 75 }, { work: 150 }],
  ],
};
