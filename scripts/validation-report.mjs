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
  ["gears","20:40 teeth, 30 rpm input",{},0,0,-15],
  ["steam","20 kPa, 100% admission, 0.004 m² piston, 0.1 m stroke",{cutoff:100},0,0,16],
  ["clock","1.00 m pendulum at 6°, first corrected half-period",{},0,0,1.0037208],
  ["motor","4 V, 0.025 N·m load, after 10 s",{},10,0,159.1549],
  ["generator","Quarter-turn at 60 rpm",{phase:90,rpm:60},0,0,4.712389],
  ["transformer","40:80 turns with 3 V RMS primary",{},0,0,6],
  ["hydraulic","40 N on 4 cm² feeding 24 cm²",{},0,1,240],
  ["bicycle","42:21 teeth, 60 rpm cadence, 0.70 m wheel",{},0,1,15.833627],
  ["pendulum","1 m, 60°, 9.81 m/s², undamped. Elliptic-integral reference",{angle:60},8,2,2.152875],
  ["telescope","200 mm objective with object at 1 m",{object:1},0,0,250],
  ["camera","f/8 at 40 ms compared with f/4 at 10 ms",{fnumber:8,shutter:40},0,1,1],
  ["telegraph","EE at 12 WPM, five dot units",{message:"EE"},0,1,.5],
  ["transistor","5 V, 500 Ω, 0.2 V saturation",{base:180},0,0,9.6],
  ["refrigerator","0°C cold, 30°C hot, 40% of Carnot, 100 W work",{},0,2,464.2],
  ["governor","10 rad/s target, 1.2 N·m load, after 30 s",{load:1.2},30,0,9.433962]
];
const names=new Map(catalog.map(e=>[e.id,e.name]));
const lines=["# Scientific model validation","",
  "Run `npm test` for the assertions and `node scripts/validation-report.mjs` to regenerate the reference table and parameter ranges from the checked-out models. The table uses an absolute tolerance of 0.001 in the stated unit. The unit suite includes tighter conservation, direction, timing and scaling checks.","",
  "| Exhibit | Reference configuration | Reading | Expected | Computed |","| --- | --- | --- | ---: | ---: |"];
for(const [id,description,overrides,seconds,index,expected] of cases){
 const model=models[id],p={...defaults(model),...overrides},s=initial(model,p);advance(model,s,p,seconds);
 const [reading,actual,unit]=model.read(p,s).metrics[index];
 assert.ok(Math.abs(actual-expected)<.001,id+" expected "+expected+" but got "+actual);
 lines.push("| "+[names.get(id),description,reading+" ("+(unit||"dimensionless")+")",expected,Number(actual.toFixed(6))].join(" | ")+" |");
}
lines.push("","## Units and integration","",
 "Scientific calculations convert rpm to radians per second, areas from cm² to m², and microamps to amperes. Ray calculations use millimetres throughout. The thermal model adds 273.15 to Celsius temperatures before forming a Carnot ratio. Power is work per second and moment times angular speed. The simulation clock uses seconds.","",
 "The pendulum and governor integrate two first-order states using RK4 with steps of at most 1/120 s. Pendulum periods use interpolated same-direction zero crossings. The reference suite independently evaluates the elliptic integral for release angles of 5°, 60° and 95°, with a time tolerance of 0.0001 s. The motor integrates its linear shaft equation exactly over each time interval and holds a stalled shaft stationary after a finite zero-speed crossing.","",
 "All combinations of minimum and maximum parameter values are exercised for finite dynamic state. A separate sensitivity test changes each control and checks the observable solution under a relevant disturbance. An ideal focal image can be at infinity and appears as ∞.","","## Governing rules, valid ranges and omissions","");
for(const [id,model] of Object.entries(models)){
 lines.push("### "+names.get(id),"",education[id].equation,"",model.limits,"");
 for(const [key,label,min,max,step,value,unit] of model.controls){
  const range=Array.isArray(unit)?unit.join(", "):unit==="text"?"up to 24 input characters, letters A–Z and digits 0–9":min+"–"+max+" "+unit+" (step "+step+")";
  lines.push("- "+label+" — "+range);
 }
 lines.push("");
}
await writeFile("docs/MODEL_VALIDATION.md",lines.join("\n")+"\n");
console.log(cases.length+" independent reference configurations passed.");
