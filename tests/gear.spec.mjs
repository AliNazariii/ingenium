import { test, expect } from "@playwright/test";
test("investigate a gear reduction from prediction to measurements", async ({
  page,
}) => {
  await page.goto("./#exhibit/gears");
  await page.getByRole("button", { name: "Step", exact: true }).click();
  await expect(page.locator("#sim-time")).toHaveText("0.03 s");
  await page.getByRole("button", { name: "Start experiment" }).first().click();
  await page.locator("textarea").fill("The output speed should halve.");
  await page.getByText("Run comparison").click();
  await expect(page.locator(".observation")).toContainText("15 rpm");
  await page.getByText("Reset", { exact: true }).click();
  await expect(page.locator("#sim-time")).toHaveText("0.00 s");
});
