import { test, expect } from "@playwright/test";
test("investigate a gear reduction from prediction to measurements", async ({
  page,
}) => {
  await page.goto("./#exhibit/gears");
  await page.getByRole("button", { name: "یک گام", exact: true }).click();
  await expect(page.locator("#sim-time")).toHaveText("۰٫۰۳ ثانیه");
  await page.getByRole("button", { name: "شروع آزمایش" }).first().click();
  await page.locator("textarea").fill("سرعت خروجی نصف می‌شود.");
  await page.getByText("اجرای مقایسه").click();
  await expect(page.locator(".observation")).toContainText("۱۵ دور بر دقیقه");
  await page.getByText("بازنشانی", { exact: true }).click();
  await expect(page.locator("#sim-time")).toHaveText("۰٫۰۰ ثانیه");
});
