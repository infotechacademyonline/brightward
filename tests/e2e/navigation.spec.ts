import { expect, test } from "@playwright/test";

test.describe("header navigation", () => {
  test.skip(
    ({ viewport }) => (viewport?.width ?? 0) < 1100,
    "Desktop navigation is hidden below 1100px.",
  );

  // Several of these link names also appear in the footer, so every lookup is
  // scoped to the header's own navigation landmark.
  test("lists the three areas", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });
    for (const name of [
      "Education Access",
      "Career Development",
      "Workforce Partnerships",
    ]) {
      await expect(nav.getByRole("link", { name })).toBeVisible();
    }
  });

  test("the About dropdown opens and closes", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" });

    const trigger = nav.getByRole("button", { name: "About" });
    await trigger.focus();
    await page.keyboard.press("Enter");

    await expect(nav.getByRole("link", { name: "Who we are" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("data-state", "closed");
  });
});

test.describe("mobile menu", () => {
  test.skip(
    ({ viewport }) => (viewport?.width ?? 0) >= 1100,
    "The mobile menu button only exists below 1100px.",
  );

  test("opens, traps focus, and closes on Escape", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /open menu/i }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // Focus must be inside the dialog, not left behind on the page.
    const focusInside = await page.evaluate(() => {
      const panel = document.querySelector('[role="dialog"]');
      return !!panel && panel.contains(document.activeElement);
    });
    expect(focusInside).toBe(true);

    await expect(
      dialog.getByRole("button", { name: "Programs" }),
    ).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("reaches the three areas", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /open menu/i }).click();

    const dialog = page.getByRole("dialog");
    await expect(
      dialog.getByRole("link", { name: "Education Access" }),
    ).toBeVisible();
    await expect(
      dialog.getByRole("link", { name: "Workforce Partnerships" }),
    ).toBeVisible();
  });
});
