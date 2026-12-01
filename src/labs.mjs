import { gearLab, gearDiagram } from "./gear.mjs";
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
  ...mechanicalDraw,
  ...electricDraw,
  ...otherDraw,
};
