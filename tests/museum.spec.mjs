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
    async ({ page }, info) => {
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
        await page.getByRole("button", { name: "▶ اجرا" }).click();
        await expect(page.locator("#sim-time")).not.toHaveText("۰٫۰۰ ثانیه");
        await page.getByRole("button", { name: "Ⅱ مکث" }).click();
        const before = await page.locator("#sim-time").innerText();
        await page.getByText("یک گام", { exact: true }).click();
        await expect(page.locator("#sim-time")).not.toHaveText(before);
        await page.locator("#speed").selectOption(".25");
      }
      for (const ex of education[id].experiments) {
        const card = page.locator(".experiment").filter({
          has: page.getByRole("heading", { name: ex.question, exact: true }),
        });
        await card.getByText("شروع آزمایش").click();
        await card
          .locator("textarea")
          .fill(
            "پیش‌بینی می‌کنم با تغییر تنظیمات، مقدار اندازه‌گیری‌شده تغییر کند.",
          );
        await card.getByText("اجرای مقایسه", { exact: true }).click();
        await expect(card.locator(".observation")).toContainText("حالت آغازین");
        await expect(card.locator(".observation")).toContainText(ex.why);
      }
      await page.getByRole("button", { name: "بازنشانی", exact: true }).click();
      for (const [key, , , , , initial, , show] of model.controls)
        if (!show)
          await expect(page.locator("#knob-" + key)).toHaveValue(
            String(initial),
          );
      if (process.env.MUSEUM_INSPECT_DIAGRAMS) {
        await page
          .locator("#stage")
          .screenshot({ path: info.outputPath(id + ".png") });
      }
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
    page.getByRole("heading", { name: "اختراع‌ها چگونه کار می‌کنند؟" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "نورشناسی", exact: true }).click();
  await expect(page.locator(".cards .exhibit-card")).toHaveCount(2);
  await page.getByRole("navigation").getByText("نمایشگاه‌ها").click();
  await expect(page.locator(".exhibit-card")).toHaveCount(48);
  await page.getByLabel("نوع اثر").selectOption("archive");
  await expect(page.locator(".exhibit-card")).toHaveCount(33);
  await page.getByLabel("جست‌وجو در گنجینه").fill("اهرم");
  await expect(page.locator(".exhibit-card").first()).toBeVisible();
  await page.getByRole("button", { name: "جست‌وجو در موزه" }).click();
  await page.getByLabel("جست‌وجو در آثار موزه").fill("فاراده");
  await expect(page.locator(".search-results a").first()).toBeVisible();
  await page.getByLabel("جست‌وجو در آثار موزه").press("Enter");
  await expect(page.locator("dialog")).not.toBeVisible();
  await page.getByRole("navigation").getByText("خط زمان").click();
  await page.getByLabel("دورهٔ تاریخی").selectOption("1");
  await expect(page.getByText("اهرم", { exact: true })).toBeVisible();
  await page.getByRole("navigation").getByText("پیوندها").click();
  await expect(page.locator(".edge-note")).toHaveCount(2);
  await page.locator(".graph-sheet a").first().click();
  await expect(page.locator("#focus")).not.toHaveValue("induction");
  await page.getByRole("navigation").getByText("مفاهیم").click();
  await page.getByLabel("همهٔ مفاهیم").selectOption("فشار");
  await expect(page.locator(".cards")).toContainText("پرس هیدرولیک");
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
  await page.getByText("▶ اجرا", { exact: true }).click();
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
  await page.getByLabel("بررسی یک جزء").selectOption("محرک");
  await expect(page.locator('[data-part="خروجی"]')).toHaveAttribute(
    "opacity",
    ".28",
  );
  await page.getByText("جدا کردن چرخ‌دنده‌ها").click();
  await expect(page.locator("#stage")).toContainText("قطعات جداشده");
  await expect(page.locator("#step")).toBeDisabled();
  await page.getByText("مونتاژ دوباره").click();
  await page.getByText("بزرگ‌نمایی شکل").click();
  await expect(page.locator(".diagram-window")).toHaveClass(/expanded/);
  await fits(page);
  await page.getByText("اندازهٔ اصلی").click();
  await page.getByText("شروع آزمایش").first().click();
  await page
    .locator("textarea")
    .fill("64 output teeth should turn more slowly.");
  await page.locator("#knob-output").focus();
  await page.locator("#knob-output").press("End");
  await page.getByText("مقایسه با تنظیمات من").click();
  await expect(page.locator("#knob-output")).toHaveValue("64");
  await expect(page.locator(".observation")).toContainText("۹٫۳۸");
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

test("Persian typography, RTL navigation and normalized Persian search", async ({
  page,
}) => {
  await page.goto("./");
  await expect(page.locator("html")).toHaveAttribute("lang", "fa");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(
      () =>
        document.fonts.check("16px Vazirmatn") &&
        document.fonts.check("32px Amiri"),
    ),
  ).toBeTruthy();
  await page.getByRole("button", { name: "جست‌وجو در موزه" }).click();
  await page.getByLabel("جست‌وجو در آثار موزه").fill("مكانيك");
  await expect(page.locator(".search-results a").first()).toBeVisible();
  await page.getByLabel("جست‌وجو در آثار موزه").fill("۱۸۳۱");
  await expect(page.locator(".search-results a").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).not.toBeVisible();
  for (const entry of catalog) {
    await page.goto("./#exhibit/" + entry.id);
    await expect(page.locator("h1")).toHaveText(entry.name);
    const copy = await page.locator("main").innerText();
    expect(copy).not.toMatch(
      /\b(Working model|Guided experiments|Historical context|Run comparison|Collector current|Controls|Reset|Select a|Search records)\b/i,
    );
  }
});
