import { thinLens } from "./physics.mjs";
export const objectDistances = [Infinity, 1000, 2000, 5000, 10000];
export const telescope = {
  controls: [
    ["objective", "Objective focal length", 100, 300, 5, 200, "mm"],
    ["eye", "Eyepiece focal length", 20, 80, 5, 50, "mm"],
    ["spacing", "Lens spacing", 120, 550, 1, 250, "mm"],
    [
      "object",
      "Object distance",
      0,
      4,
      1,
      0,
      ["Distant (∞)", "1 m", "2 m", "5 m", "10 m"],
    ],
  ],
  presets: [
    ["Distant focus", { objective: 200, eye: 50, spacing: 250, object: 0 }],
    ["Near focus", { objective: 200, eye: 50, spacing: 300, object: 1 }],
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
        ["Objective image", image, "mm"],
        ["Collimated spacing", target, "mm"],
        ["Afocal gain (∞)", -p.objective / p.eye, "×"],
        ["Final image¹", exit, "mm"],
      ],
      cause:
        "The objective brings parallel or diverging rays to an intermediate image. " +
        (!Number.isFinite(exit)
          ? "The emerging rays are parallel."
          : exit === 0
            ? "The intermediate image lies on the eyepiece."
            : exit > 0
              ? "The emerging rays meet beyond the eyepiece."
              : "The emerging rays diverge from a virtual image.") +
        " ¹Measured from the eyepiece.",
    };
  },
  limits:
    "Paraxial, ideal converging thin lenses. Diagram traces an off-axis object point and clips rays at the drawing boundary. The afocal gain is the distant-object, collimated reference. Positive final image distance is downstream of the eyepiece.",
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
    ["focal", "Lens focal length", 25, 100, 5, 50, "mm"],
    ["fnumber", "Aperture f-number", 2, 16, 0.5, 4, ""],
    ["shutter", "Shutter duration", 1, 100, 1, 10, "ms"],
    ["subject", "Subject distance", 0.5, 10, 0.1, 2, "m"],
    ["focus", "Focus distance", 0.5, 10, 0.1, 2, "m"],
  ],
  presets: [
    ["Sharp subject", {}],
    ["Defocused", { focus: 1 }],
    ["Low light", { fnumber: 2, shutter: 40 }],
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
        ["Blur diameter", blur, "mm"],
        ["Relative exposure", exposure, "×"],
        ["Image plane", v, "mm"],
      ],
      cause:
        "At a 0.03 mm acceptable blur circle, the modeled depth of field extends from " +
        (near / 1000).toFixed(2) +
        " m to " +
        (Number.isFinite(far) ? (far / 1000).toFixed(2) + " m" : "infinity") +
        ". Longer shutter time collects more light from this stationary scene.",
    };
  },
  limits:
    "Thin lens, monochromatic rays and a stationary subject. Exposure is relative to f/4 at 10 ms. Blur excludes diffraction, aberrations and motion. The ray inset magnifies plane separation for visibility.",
  static: true,
  trials: [
    [{ focus: 1.5, fnumber: 4 }, { fnumber: 8 }],
    [
      { fnumber: 4, shutter: 10 },
      { fnumber: 8, shutter: 40 },
    ],
  ],
};
