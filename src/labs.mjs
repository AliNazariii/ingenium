import { gearLab, gearDiagram, gearParts } from "./gear.mjs";
import {
  clock,
  clockParts,
  steam,
  steamParts,
  partsViewBox,
} from "./assemblies.mjs";
import * as mechanical from "./mechanics.mjs";
import * as electrical from "./electric.mjs";
import { camera, telescope } from "./optics.mjs";
import { telegraph, refrigerator } from "./signals.mjs";
import * as mechanicalDraw from "./mechanical-draw.mjs";
import * as electricDraw from "./electric-draw.mjs";
import * as otherDraw from "./other-draw.mjs";
export const models = {
  gears: gearLab,
  ...mechanical,
  ...electrical,
  camera,
  telescope,
  telegraph,
  refrigerator,
};
export const diagrams = {
  gears: gearDiagram,
  steam,
  clock,
  ...mechanicalDraw,
  ...electricDraw,
  ...otherDraw,
};
export const inspections = {
  gears: { draw: gearParts, action: "جدا کردن چرخ‌دنده‌ها" },
  steam: { draw: steamParts, action: "جدا کردن قطعات", viewBox: partsViewBox },
  clock: { draw: clockParts, action: "جدا کردن قطعات", viewBox: partsViewBox },
};
