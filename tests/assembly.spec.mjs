import { test, expect } from "@playwright/test";

const exhibits = {
  steam: [
    "منبع و لولهٔ بخار",
    "محفظهٔ شیر",
    "شیر کشویی",
    "سیلندر",
    "پیستون و میلهٔ آن",
    "چرخ طیار",
    "شاتون",
    "میل‌لنگ",
  ],
  clock: [
    "قرقره و بند",
    "وزنهٔ محرک",
    "چرخ‌دندهٔ کوچک",
    "چرخ‌دندهٔ بزرگ",
    "چرخ گریز",
    "لنگر گریز",
    "آونگ",
    "صفحهٔ ساعت",
    "عقربهٔ ثانیه‌شمار",
  ],
};

for (const [id, names] of Object.entries(exhibits)) {
  test(
    id + " disassembles the moving model and resumes from the same pose",
    async ({ page }) => {
      await page.clock.install({ time: new Date("2026-01-01T10:00:00Z") });
      await page.clock.pauseAt(new Date("2026-01-01T10:00:10Z"));
      await page.goto("./#exhibit/" + id);
      // Start from a non-default configuration and a pose beyond the first clock tick.
      await page.locator("#preset").selectOption("1");
      const stage = page.locator("#stage");
      const play = page.locator("#play");
      const step = page.getByRole("button", { name: "یک گام" });
      const toggle = page.getByRole("button", { name: "جدا کردن قطعات" });
      const inspector = page.getByLabel("بررسی یک جزء");
      const timer = page.locator("#sim-time");
      await play.click();
      await page.clock.runFor(1350);
      const original = await stage.innerHTML();
      const time = await timer.innerText();
      expect(time).not.toBe("۰٫۰۰ ثانیه");
      const readings = await page.locator("#metrics").innerText();
      await toggle.focus();
      await page.keyboard.press("Enter");
      const reassemble = page.getByRole("button", { name: "مونتاژ دوباره" });
      await expect(reassemble).toHaveAttribute("aria-pressed", "true");
      await expect(stage).toHaveAccessibleName(/قطعات جداشده/);
      await expect(play).toBeDisabled();
      await expect(step).toBeDisabled();
      expect(await inspector.locator("option").allTextContents()).toEqual([
        "همهٔ اجزا",
        ...names,
      ]);

      const shapes = await stage
        .locator("[data-part] > g")
        .evaluateAll((groups) => groups.map((g) => g.innerHTML));
      expect(shapes).toHaveLength(names.length);
      for (const shape of shapes) {
        expect(shape.length).toBeGreaterThan(0);
        expect(original).toContain(shape);
      }
      await inspector.selectOption(names.at(-1));
      await expect(stage.locator('[data-part][opacity=".28"]')).toHaveCount(
        names.length - 1,
      );
      await expect(stage.locator("[data-part]:not([opacity])")).toHaveAttribute(
        "data-part",
        names.at(-1),
      );
      await inspector.selectOption("");
      const tray = await stage.innerHTML();
      await page.clock.runFor(900);
      expect(await stage.innerHTML()).toBe(tray);
      await expect(timer).toHaveText(time);
      await expect(page.locator("#metrics")).toHaveText(readings, {
        useInnerText: true,
      });

      await reassemble.click();
      expect(await stage.innerHTML()).toBe(original);
      await expect(toggle).toHaveAttribute("aria-pressed", "false");
      await expect(page.locator("#preset")).toHaveValue("1");
      await expect(play).toHaveText("▶ اجرا");
      await step.click();
      await expect(timer).not.toHaveText(time);
      const afterStep = await timer.innerText();
      await play.click();
      await page.clock.runFor(500);
      await expect(timer).not.toHaveText(afterStep);
    },
  );

  test(
    id + " labels fit their parts on mobile and reset restores assembly",
    async ({ page }, info) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("./#exhibit/" + id);
      await page.getByRole("button", { name: "جدا کردن قطعات" }).click();
      await page.evaluate(() => document.fonts.ready);
      const stage = page.locator("#stage");
      const cells = stage.locator("[data-part]");
      expect(await cells.locator("text").allTextContents()).toEqual(names);
      const allFit = await cells.evaluateAll((groups) =>
        groups.every((group) => {
          const cell = group.querySelector("rect").getBoundingClientRect();
          const shape = group.querySelector("g").getBoundingClientRect();
          const label = group.querySelector("text").getBoundingClientRect();
          return (
            shape.left >= cell.left &&
            shape.right <= cell.right &&
            shape.top >= cell.top &&
            shape.bottom < label.top &&
            label.left >= cell.left &&
            label.right <= cell.right &&
            label.bottom <= cell.bottom
          );
        }),
      );
      expect(allFit).toBe(true);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const screenshot = info.outputPath(id + "-parts.png");
      await stage.screenshot({ path: screenshot });
      await info.attach(id + "-parts", {
        path: screenshot,
        contentType: "image/png",
      });
      await page.getByRole("button", { name: "بزرگ‌نمایی شکل" }).click();
      await expect(page.locator(".diagram-window")).toHaveClass(/expanded/);
      await page.getByRole("button", { name: "مونتاژ دوباره" }).click();
      await page.getByRole("button", { name: "جدا کردن قطعات" }).click();
      await page.getByRole("button", { name: "بازنشانی" }).click();
      await expect(stage).toHaveAttribute("viewBox", "0 0 540 260");
      await expect(
        page.getByRole("button", { name: "جدا کردن قطعات" }),
      ).toHaveAttribute("aria-pressed", "false");
      await expect(page.locator("#step")).toBeEnabled();
    },
  );
}
