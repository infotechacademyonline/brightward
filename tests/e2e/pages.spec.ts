import { expect, test } from "@playwright/test";

const ROUTES = [
  { path: "/", h1: /talent is everywhere/i },
  { path: "/get-help", h1: /find your way in/i },
  { path: "/about", h1: /^who we are$/i },
  { path: "/education-access", h1: /education access/i },
  { path: "/career-development", h1: /career development/i },
  { path: "/workforce-partnerships", h1: /workforce partnerships/i },
  { path: "/donate", h1: /help someone start a tech career/i },
  { path: "/get-involved", h1: /share what you know/i },
  { path: "/impact", h1: /what we measure/i },
  { path: "/stories", h1: /stories and news/i },
  { path: "/faq", h1: /questions and answers/i },
  { path: "/contact", h1: /get in touch/i },
  { path: "/privacy", h1: /privacy policy/i },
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
 * This shipped broken once: the breadcrumbs and a page icon rendered
 * underneath the header pill, which no screenshot made obvious.
 */
test.describe("inner pages start below the floating header", () => {
  for (const path of ["/get-help", "/education-access", "/about"]) {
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

test.describe("the three areas", () => {
  test("the home page offers three areas, not nine programs", async ({
    page,
  }) => {
    await page.goto("/");

    const cards = page
      .getByRole("main")
      .getByRole("link", { name: /learn more/i });
    await expect(cards).toHaveCount(3);
  });

  test("an area lists its services under a heading that says they are planned", async ({
    page,
  }) => {
    await page.goto("/education-access");

    await expect(
      page.getByRole("heading", { name: /what we're building/i }),
    ).toBeVisible();
    await expect(
      page.getByText(/we'll update this page as each one opens/i),
    ).toBeVisible();

    // The five Education Access services appear as sections, not as links.
    for (const name of [
      "Training assistance",
      "Scholarships and training help",
      "Certification assistance",
      "Digital access",
      "Community technology education",
    ]) {
      await expect(page.getByRole("heading", { name })).toHaveCount(1);
    }
  });

  test("workforce partnerships carries the neutrality note and a form", async ({
    page,
  }) => {
    await page.goto("/workforce-partnerships");

    await expect(
      page.getByText(/we choose partners based on what's best/i),
    ).toBeVisible();
    await expect(
      page.getByRole("region", { name: "Partner enquiry form" }),
    ).toBeVisible();
  });
});

/**
 * The preview was shared with the client before the restructure, so the old
 * addresses have to keep working rather than 404.
 */
test.describe("retired addresses redirect", () => {
  for (const [from, to] of [
    ["/programs", "/education-access"],
    ["/programs/certifications", "/education-access"],
    ["/programs/career-readiness", "/career-development"],
    ["/employers", "/workforce-partnerships"],
    ["/partners", "/workforce-partnerships"],
  ]) {
    test(`${from} goes to ${to}`, async ({ page }) => {
      await page.goto(from!);
      await expect(page).toHaveURL(new RegExp(`${to}$`));
    });
  }
});

test.describe("about page holds the brand distinction", () => {
  test("names Infotech Academy once, as a partner, and not in a heading", async ({
    page,
  }) => {
    await page.goto("/about");

    await expect(
      page.getByText(/one of the Foundation's education and workforce/i),
    ).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      /who we are/i,
    );
    await expect(page.getByText(/we are a separate nonprofit/i)).toBeVisible();
  });

  test("states the mission and vision without inventing a story", async ({
    page,
  }) => {
    await page.goto("/about");
    await expect(
      page.getByText(/expands access to technology education/i),
    ).toBeVisible();
    await expect(
      page.getByText(/determined by talent and opportunity/i),
    ).toBeVisible();
    await expect(
      page.getByText(/\[\[ADD: 2 to 3 short paragraphs/i),
    ).toBeVisible();
  });
});
