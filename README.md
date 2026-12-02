# Ingenium

[راهنمای فارسی](README.fa.md)

**A Persian-language interactive museum of human invention.** Change the tooth count in a gear train, transmit a message in Morse, or measure how far a large pendulum swing departs from its small-angle prediction. The drawing and instrument readings come from the same model.

[Visit the museum](https://alinazariii.github.io/ingenium/) · [Open the gear workbench](https://alinazariii.github.io/ingenium/#exhibit/gears) · [Browse the historical timeline](https://alinazariii.github.io/ingenium/#timeline)

![Ingenium home page with an engraved stationary steam engine and illustrated exhibits](docs/screenshots/museum-home.png)

## Inside the museum

The collection has **48 sourced records** in six disciplines. **15 working exhibits** each include two guided experiments. The other 33 records describe the historical object, its operating sequence, enabling materials, contributors and limitations.

| Discipline | Working exhibits |
| --- | --- |
| Mechanical systems | Gear train, mechanical clock, hydraulic press, bicycle drivetrain, pendulum, centrifugal governor |
| Energy and thermodynamics | Steam engine, refrigerator and heat pump |
| Electricity and magnetism | Electric motor, generator, transformer, transistor |
| Optics and measurement | Telescope, camera |
| Communication and information | Telegraph |

Choose **شروع آزمایش** (start experiment), write a prediction, then use **اجرای مقایسه** for the suggested configurations or **مقایسه با تنظیمات من** to test a configuration you set yourself. The workbench compares the two model outputs at the same simulated time. Dynamic exhibits support playback, single steps and slower playback. The camera, telescope and transistor update immediately when their controls change.

The gear train, steam engine and mechanical clock can be taken apart on screen. In the steam engine and clock, choose **جدا کردن قطعات** (separate parts) beside the playback controls. The engine shows eight components, including its slide valve and connecting rod. The clock shows nine, including the escape wheel and its anchor. Select a part in the inspector to highlight it, then choose **مونتاژ دوباره** (reassemble) to return to the same instant. Press play or step to continue. **بزرگ‌نمایی شکل** (enlarge diagram) provides a scrollable close view on smaller screens.

The timeline dates specific objects, publications or experiments. The connections view follows **23 sourced relationships**, distinguishing documented history, technological dependencies and shared principles. The concept index and museum search connect the historical records with relevant labs. Press `/` to search by invention, contributor, principle, period or application.

## Run locally

Requires Node.js 22 or later. The museum uses native browser modules, original SVG artwork and locally bundled Persian fonts. The runtime has no third-party JavaScript dependencies.

```sh
git clone https://github.com/AliNazariii/ingenium.git
cd ingenium
npm ci
npm run dev
```

Open [the local museum](http://127.0.0.1:4173/). To run the production copy, stop the development server and use `npm run build` followed by `npm run preview`. Set `PORT` to choose another port.

## Verify the release

```sh
npm test
node scripts/validation-report.mjs
npm run build
npx playwright install chromium
npm run test:e2e
```

The Node suite checks reference cases, individual parameter effects, conservation laws, nonlinear periods, signal timing and parameter-range extremes. Playwright serves the built application and exercises all 15 labs, all 30 experiments and all 48 record routes. The suite also checks keyboard search, mobile overflow, manual comparisons and part inspection, including restoration of the steam engine and clock to their exact pre-disassembly poses. Set `MUSEUM_SCREENSHOTS=1` when running the browser suite to refresh the committed screenshots. Set `MUSEUM_URL` to a deployed site with a trailing slash to run the same suite there.

## Implementation

- `src/catalog.mjs`, `src/relationships.mjs` and `src/education.mjs` contain the invention records, typed graph and lessons.
- `src/physics.mjs` supplies shared equations and RK4 integration. Subject modules define controls, initialization, state evolution, measured outputs and comparison settings.
- `src/*-draw.mjs`, `src/drawing.mjs` and the gear renderer translate model state into SVG. The steam engine and clock share their component geometry between the working and separated views in `src/assemblies.mjs`. Collection plates are separate original drawings in `public/plates/`.
- `src/workbench.mjs` runs the simulation clock, parameter controls and investigations. Hash-based routes preserve shareable exhibit links under the GitHub Pages project path.
- `scripts/build.mjs` stages the site in `dist/`. The GitHub Actions workflow runs the scientific and browser suites before publishing to Pages on pushes to `main`.

## Research, validation and scope

[Research and design findings](docs/RESEARCH.md) · [Catalog source registry](docs/CATALOG_SOURCES.md) · [Equations, ranges and numerical results](docs/MODEL_VALIDATION.md) · [Progress and prioritized roadmap](docs/PROGRESS.md)

The models support classroom investigations. The steam engine prescribes crank speed, the thermal loop estimates steady heat flows from a fraction of Carnot performance, the motor uses averaged magnetic torque and the lenses use paraxial optics. Each workbench specifies the effects it omits. Expansion towards the long-term catalog target of roughly 100 records is tracked in the roadmap.

The museum runs right to left with Persian prose, labels, measurements and search. SI symbols and equations retain their scientific conventions. The telegraph also carries Persian text by transmitting UTF-8 bytes as hexadecimal Morse groups, a modern classroom extension.

All museum prose and diagrams were created for this project. The bundled Vazirmatn and Amiri fonts are distributed under their included SIL Open Font Licenses in [public/fonts](public/fonts/). External links identify research and historical evidence. Their publishers retain their respective rights.

[Mobile museum view](docs/screenshots/museum-mobile.png) · [Steam-engine workbench](docs/screenshots/steam-workbench.png)

