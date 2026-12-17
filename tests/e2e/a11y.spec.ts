import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/**
 * These genuinely take longer than a normal test: each one scrolls the whole
 * page to settle the reveals, then runs a full axe sweep over it. At the
 * default 30s they go flaky on a busy machine, which teaches everyone to
 * ignore them.
 */
test.describe.configure({ timeout: 90_000 });

/**
 * WCAG 2.2 AA is a hard requirement here: workforce boards and government
 * partners ask about it. This runs in all four project combinations, so the
 * dark palette is checked for contrast as carefully as the light one.
 */
/**
 * Scroll the page and let the reveals finish before measuring.
 *
 * Without this, axe samples elements mid-fade and reports their blended
 * colours as contrast failures: a link caught at 60% opacity measures #7294c2
 * rather than #2b5fa3. Those are artefacts of the animation, not of the
 * design, and they hide the real failures underneath.
 */
async function settle(page: Page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) =>
        requestAnimationFrame(() => resolve(null)),
      );
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
}

async function blockingViolations(page: Page) {
  await settle(page);
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();

  return results.violations
    .filter(
      (violation) =>
        violation.impact === "serious" || violation.impact === "critical",
    )
    .map((violation) => ({
      id: violation.id,
      nodes: violation.nodes.map((node) => ({
        target: node.target.join(" "),
        why: node.failureSummary,
      })),
    }));
}

const ROUTES = [
  "/",
  "/get-help",
  "/programs",
  "/programs/certifications",
  "/programs/community-classes",
  "/about",
  "/employers",
  "/partners",
  "/donate",
  "/get-involved",
  "/impact",
  "/stories",
  "/faq",
  "/contact",
  "/privacy",
];

for (const route of ROUTES) {
  test(`${route} has no serious or critical accessibility violations`, async ({
    page,
  }) => {
    await page.goto(route);
    expect(await blockingViolations(page)).toEqual([]);
  });
}

test("the interest form is accessible while showing errors", async ({
  page,
}) => {
  await page.goto("/get-help");
  await page.getByRole("button", { name: "Submit inquiry" }).click();
  await expect(page.getByText("Please fill this in.").first()).toBeVisible();

  expect(await blockingViolations(page)).toEqual([]);
});

test("the mobile menu is accessible while open", async ({ page, viewport }) => {
  test.skip((viewport?.width ?? 0) >= 1100, "No mobile menu at this width.");

  await page.goto("/");
  await page.getByRole("button", { name: /open menu/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();

  expect(await blockingViolations(page)).toEqual([]);
});
