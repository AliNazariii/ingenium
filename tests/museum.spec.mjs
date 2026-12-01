import { test, expect } from "@playwright/test";
import { models } from "../src/labs.mjs";
import { catalog } from "../src/catalog.mjs";
import { education } from "../src/education.mjs";
import { knowledgeNodes, relationships } from "../src/relationships.mjs";
const mobile = { width: 390, height: 844 };
async function fits(page) {
  const size = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    innerWidth,
  ]);
  expect(size[0]).toBeLessThanOrEqual(size[1]);
}
for (const [id, model] of Object.entries(models))
  test(
    id + " controls, presets, two investigations and mobile layout",
    async ({ page }) => {
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto("./#exhibit/" + id);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        catalog.find((e) => e.id === id).name,
      );
      const diagram = page.locator("#stage"),
        metrics = page.locator("#metrics");
      await expect(diagram).toBeVisible();
      await expect(metrics.locator("strong").first()).toBeVisible();
      for (const [
        key,
        label,
        min,
        max,
        step,
        defaultValue,
        unit,
        show,
      ] of model.controls) {
        if (show) await page.locator("#knob-train").selectOption("2");
        const control = page.locator("#knob-" + key);
        await expect(control).toBeVisible();
        if (Array.isArray(unit)) await control.selectOption(String(max));
        else if (unit === "text") await control.fill("HELLO 2");
        else {
          await control.focus();
          await control.press("End");
          await expect(control).toHaveValue(String(max));
        }
      }
      await page.locator("#preset").selectOption("0");
      if (!model.static) {
        await page.getByRole("button", { name: "▶ Play" }).click();
        await expect(page.locator("#sim-time")).not.toHaveText("0.00 s");
        await page.getByRole("button", { name: "Ⅱ Pause" }).click();
        const before = await page.locator("#sim-time").innerText();
        await page.getByText("Step", { exact: true }).click();
        await expect(page.locator("#sim-time")).not.toHaveText(before);
        await page.locator("#speed").selectOption(".25");
      }
      for (const ex of education[id].experiments) {
        const card = page
          .locator(".experiment")
          .filter({
            has: page.getByRole("heading", { name: ex.question, exact: true }),
          });
        await card.getByText("Start experiment").click();
        await card
          .locator("textarea")
          .fill("I predict the second setting changes the measured response.");
        await card.getByText("Run comparison", { exact: true }).click();
        await expect(card.locator(".observation")).toContainText("Baseline");
        await expect(card.locator(".observation")).toContainText(ex.why);
      }
      await page.getByRole("button", { name: "Reset", exact: true }).click();
      for (const [key, , , , , initial, , show] of model.controls)
        if (!show)
          await expect(page.locator("#knob-" + key)).toHaveValue(
            String(initial),
          );
      await page.setViewportSize(mobile);
      await fits(page);
      await expect(page.locator("svg#stage")).toBeVisible();
      expect(errors).toEqual([]);
    },
  );
test("home, discovery and search on keyboard and touch-size screens", async ({
  page,
}) => {
  await page.goto("./");
  await expect(
    page.getByRole("heading", { name: "The mechanics of invention." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Optics", exact: true }).click();
  await expect(page.locator(".cards .exhibit-card")).toHaveCount(2);
  await page.getByRole("navigation").getByText("Exhibits").click();
  await expect(page.locator(".exhibit-card")).toHaveCount(48);
  await page.getByLabel("Record type").selectOption("archive");
  await expect(page.locator(".exhibit-card")).toHaveCount(33);
  await page.getByLabel("Search catalog").fill("Vitruvius");
  await expect(page.locator(".exhibit-card").first()).toBeVisible();
  await page.getByRole("button", { name: "Search museum" }).click();
  await page.getByLabel("Search museum records").fill("Faraday");
  await expect(page.locator(".search-results a").first()).toBeVisible();
  await page.getByLabel("Search museum records").press("Enter");
  await expect(page.locator("dialog")).not.toBeVisible();
  await page.getByRole("navigation").getByText("Timeline").click();
  await page.getByLabel("Historical period").selectOption("1");
  await expect(page.getByText("Lever", { exact: true })).toBeVisible();
  await page.getByRole("navigation").getByText("Connections").click();
  await expect(page.locator(".edge-note")).toHaveCount(2);
  await page.locator(".graph-sheet a").first().click();
  await expect(page.locator("#focus")).not.toHaveValue("induction");
  await page.getByRole("navigation").getByText("Concepts").click();
  await page.getByLabel("All concepts").selectOption("Pressure");
  await expect(page.locator(".cards")).toContainText("Hydraulic press");
  for (const route of [
    "home",
    "collection",
    "timeline",
    "connections",
    "concepts",
    "exhibit/lever",
  ]) {
    await page.setViewportSize(mobile);
    await page.goto("./#" + route);
    await fits(page);
  }
});
test("typed relationships and sources resolve to real catalog or knowledge nodes", () => {
  const ids = new Set([...catalog, ...knowledgeNodes].map((e) => e.id));
  for (const e of relationships) {
    expect(ids.has(e.from) && ids.has(e.to)).toBeTruthy();
    expect(e.source.url).toMatch(/^https:\/\//);
    expect(e.detail.length).toBeGreaterThan(18);
  }
});
test("inspect representative plates and collect reproducible browser measurements", async ({
  page,
}, info) => {
  await page.goto("./");
  await page.locator(".hero-plate img").evaluate((img) => img.decode());
  const images = await page
    .locator(".live-card img")
    .evaluateAll(async (images) => {
      await Promise.all(images.map((i) => i.decode()));
      return images.every((i) => i.naturalWidth > 0);
    });
  expect(images).toBeTruthy();
  const capture = async (name) => {
    if (process.env.MUSEUM_SCREENSHOTS)
      await page.screenshot({ path: "docs/screenshots/" + name + ".png" });
  };
  await capture("museum-home");
  await page.setViewportSize(mobile);
  await capture("museum-mobile");
  await page.setViewportSize({ width: 1280, height: 950 });
  await page.goto("./#exhibit/steam");
  await page.locator("#step").click();
  await capture("steam-workbench");
  await page.goto("./#exhibit/gears");
  await page.getByText("▶ Play", { exact: true }).click();
  const perf = await page.evaluate(async () => {
    const start = performance.now(),
      gaps = [];
    let last = start;
    await new Promise((resolve) => {
      function tick(t) {
        gaps.push(t - last);
        last = t;
        if (t - start < 1200) requestAnimationFrame(tick);
        else resolve();
      }
      requestAnimationFrame(tick);
    });
    gaps.sort((a, b) => a - b);
    return {
      viewport: innerWidth,
      displayFrameSamples: gaps.length,
      p95FrameIntervalMs: Number(
        gaps[Math.floor(gaps.length * 0.95)].toFixed(2),
      ),
      simulatedSeconds: document.querySelector("#sim-time").textContent,
    };
  });
  await info.attach("browser-sample", {
    body: JSON.stringify(perf),
    contentType: "application/json",
  });
  console.log("Browser sample", perf);
});

test("a learner can inspect a component and compare a self-chosen setting", async ({
  page,
}) => {
  await page.setViewportSize(mobile);
  await page.goto("./#exhibit/gears");
  await page.getByLabel("Inspect a component").selectOption("Driver");
  await expect(page.locator('[data-part="Output"]')).toHaveAttribute(
    "opacity",
    ".28",
  );
  await page.getByText("Separate gears").click();
  await expect(page.locator("#stage")).toContainText("Parts tray");
  await expect(page.locator("#step")).toBeDisabled();
  await page.getByText("Reassemble gears").click();
  await page.getByText("Enlarge diagram").click();
  await expect(page.locator(".diagram-window")).toHaveClass(/expanded/);
  await fits(page);
  await page.getByText("Fit diagram").click();
  await page.getByText("Start experiment").first().click();
  await page
    .locator("textarea")
    .fill("64 output teeth should turn more slowly.");
  await page.locator("#knob-output").focus();
  await page.locator("#knob-output").press("End");
  await page.getByText("Use my settings").click();
  await expect(page.locator("#knob-output")).toHaveValue("64");
  await expect(page.locator(".observation")).toContainText("-9.38");
});
test("all catalog routes render their own name and source citations", async ({
  page,
}) => {
  for (const entry of catalog) {
    await page.goto("./#exhibit/" + entry.id);
    await expect(page.locator("h1")).toHaveText(entry.name);
    await expect(page.locator(".sources a").first()).toHaveAttribute(
      "href",
      /^https?:/,
    );
  }
});
