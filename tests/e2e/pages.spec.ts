import { expect, test } from "@playwright/test";

const ROUTES = [
  { path: "/", h1: /talent is everywhere/i },
  { path: "/get-help", h1: /find your way in/i },
  { path: "/programs", h1: /^our programs$/i },
  { path: "/programs/certifications", h1: /certification assistance/i },
  { path: "/programs/digital-access", h1: /digital access/i },
];

test.describe("every built route", () => {
  for (const route of ROUTES) {
    test(`${route.path} loads with exactly one h1`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBeLessThan(400);

      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(
        page.getByRole("heading", { level: 1, name: route.h1 }),
      ).toBeVisible();
    });

    test(`${route.path} does not scroll sideways`, async ({ page }) => {
      await page.goto(route.path);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

/**
 * The header floats over the page, so every inner page has to start below it.
 * This shipped broken once: the breadcrumbs and the program icon rendered
 * underneath the header pill, which no screenshot made obvious.
 */
test.describe("inner pages start below the floating header", () => {
  for (const path of ["/get-help", "/programs", "/programs/certifications"]) {
    test(path, async ({ page }) => {
      await page.goto(path);
      const clearance = await page.evaluate(() => {
        const header = document
          .querySelector("header > div")!
          .getBoundingClientRect();
        const main = document.getElementById("main")!;
        const first = main
          .querySelector("nav, h1, span")!
          .getBoundingClientRect();
        return Math.round(first.top - header.bottom);
      });
      expect(clearance).toBeGreaterThanOrEqual(0);
    });
  }
});

test.describe("programs", () => {
  test("lists all nine programs, each linking to its own route", async ({
    page,
  }) => {
    await page.goto("/programs");
    const cards = page
      .getByRole("main")
      .getByRole("link", { name: /read more/i });
    await expect(cards).toHaveCount(9);
  });

  test("a program detail page has breadcrumbs and the sibling list", async ({
    page,
  }) => {
    await page.goto("/programs/certifications");

    const crumbs = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(crumbs.getByRole("link", { name: "Home" })).toBeVisible();
    await expect(crumbs.getByRole("link", { name: "Programs" })).toBeVisible();

    // The current program is marked, not linked away from.
    const aside = page.getByRole("complementary");
    await expect(
      aside.getByRole("link", { name: "Certification assistance" }),
    ).toHaveAttribute("aria-current", "page");

    await aside.getByRole("link", { name: "Digital access" }).click();
    await expect(page).toHaveURL(/\/programs\/digital-access$/);
  });

  test("unresolvable programs 404 rather than rendering empty", async ({
    page,
  }) => {
    const response = await page.goto("/programs/not-a-real-program");
    expect(response?.status()).toBe(404);
  });
});

test.describe("placeholders are visible rather than invented", () => {
  test("the scholarships page admits it has no scholarship details yet", async ({
    page,
  }) => {
    await page.goto("/programs/scholarships");
    await expect(
      page.getByText(/\[\[ADD: current scholarship names/i),
    ).toBeVisible();
  });

  test("the certifications page does not claim a settled exam list", async ({
    page,
  }) => {
    await page.goto("/programs/certifications");
    await expect(
      page.getByText(/\[\[CONFIRM the list you support/i),
    ).toBeVisible();
  });
});
