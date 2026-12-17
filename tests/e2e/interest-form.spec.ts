import { expect, test, type Page } from "@playwright/test";

/**
 * Scoped to the form itself: the footer newsletter also has a field labelled
 * "Email address", so page-wide lookups match two elements.
 */
function form(page: Page) {
  return page.getByRole("region", { name: "Interest form" });
}

test.describe("interest form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/get-help");
  });

  test("every field has a visible label", async ({ page }) => {
    for (const label of [
      "First name",
      "Last name",
      "Email address",
      "Phone number",
      "ZIP code",
      "State",
    ]) {
      await expect(form(page).getByLabel(label, { exact: true })).toBeVisible();
    }
  });

  test("refuses an empty submission and says what is wrong in words", async ({
    page,
  }) => {
    await form(page).getByRole("button", { name: "Submit inquiry" }).click();

    await expect(
      form(page).getByText("Please fill this in.").first(),
    ).toBeVisible();
    await expect(
      form(page).getByLabel("First name", { exact: true }),
    ).toHaveAttribute("aria-invalid", "true");
    // Nothing may look like it succeeded.
    await expect(form(page).getByRole("status")).toHaveCount(0);
  });

  test("validates the formats it claims to", async ({ page }) => {
    await form(page)
      .getByLabel("Email address", { exact: true })
      .fill("not-an-email");
    await form(page).getByLabel("ZIP code", { exact: true }).fill("12");
    await form(page).getByRole("button", { name: "Submit inquiry" }).click();

    await expect(
      form(page).getByText(
        "Please enter a valid email, like name@example.com.",
      ),
    ).toBeVisible();
    await expect(
      form(page).getByText("Please enter a 5-digit ZIP code."),
    ).toBeVisible();
  });

  test("moves focus to the first field that needs fixing", async ({ page }) => {
    await form(page).getByRole("button", { name: "Submit inquiry" }).click();
    await expect(
      form(page).getByLabel("First name", { exact: true }),
    ).toBeFocused();
  });

  test("a complete submission is acknowledged and says it is not wired up", async ({
    page,
  }) => {
    const f = form(page);
    await f.getByLabel("First name", { exact: true }).fill("Sam");
    await f.getByLabel("Last name", { exact: true }).fill("Rivera");
    await f
      .getByLabel("Email address", { exact: true })
      .fill("sam@example.org");
    await f.getByLabel("Phone number", { exact: true }).fill("512 555 0142");
    await f.getByLabel("ZIP code", { exact: true }).fill("78701");
    await f.getByLabel("State", { exact: true }).selectOption("Texas");
    await f.getByLabel(/I am 18 or older/).check();
    await f
      .getByLabel("What area interests you most?", { exact: true })
      .selectOption("Cybersecurity");
    await f.getByRole("radio", { name: "None yet" }).check();
    await f.getByLabel(/Brightward can contact me/).check();

    await f.getByRole("button", { name: "Submit inquiry" }).click();

    const status = f.getByRole("status");
    await expect(status).toContainText("Thanks, Sam.");
    // The honest part: this must not read as a delivered application.
    await expect(status).toContainText(/not connected yet/i);
  });

  test("the consent checkbox links to a privacy policy that exists", async ({
    page,
  }) => {
    const link = form(page).getByRole("link", { name: "privacy policy" });
    await expect(link).toHaveAttribute("href", "/privacy");

    await link.click();
    await expect(page).toHaveURL(/\/privacy$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      /privacy policy/i,
    );
  });

  test("the submit button does not call this a final application", async ({
    page,
  }) => {
    await expect(
      form(page).getByRole("button", { name: "Submit inquiry" }),
    ).toBeVisible();
    await expect(
      form(page).getByRole("button", { name: /send my application/i }),
    ).toHaveCount(0);
  });

  test("the honeypot is off screen and out of the tab order", async ({
    page,
  }) => {
    const pot = page.locator("#website");
    await expect(pot).toHaveAttribute("tabindex", "-1");
    await expect(pot).toHaveAttribute("autocomplete", "off");

    // Parked far to the left, where no sighted visitor will meet it.
    const box = await pot.boundingBox();
    expect(box!.x).toBeLessThan(-1000);

    // And hidden from assistive technology by its wrapper.
    const hidden = await pot.evaluate(
      (node) => !!node.closest('[aria-hidden="true"]'),
    );
    expect(hidden).toBe(true);
  });
});
