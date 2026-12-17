import { expect, test } from "@playwright/test";

/**
 * Every internal link on the site must resolve.
 *
 * This exists because it did not: the header, the footer and three of the
 * four cards on the home page pointed at pages that had not been built, and
 * the first person to notice was the client, clicking through a deployed
 * site. A link that 404s is invisible to a build and to every test that only
 * visits pages by name, so this one collects the links the site actually
 * renders and follows each of them.
 */
const SEEDS = [
  "/",
  "/about",
  "/get-help",
  "/education-access",
  "/career-development",
  "/workforce-partnerships",
  "/donate",
  "/get-involved",
  "/impact",
  "/stories",
  "/faq",
  "/contact",
];

test.describe("no broken links", () => {
  // Crawling the whole site once is slower than a single page check.
  test.describe.configure({ timeout: 300_000 });

  test("every internal link the site renders resolves", async ({
    page,
    request,
  }) => {
    const found = new Map<string, string>();

    for (const seed of SEEDS) {
      const response = await page.goto(seed);
      expect(response?.status(), `${seed} itself`).toBeLessThan(400);

      const hrefs = await page.evaluate(() =>
        [...document.querySelectorAll("a[href]")]
          .map((a) => a.getAttribute("href")!)
          // Internal paths only: no mailto, tel, external or in-page jumps.
          .filter((href) => href.startsWith("/")),
      );

      for (const href of hrefs) {
        const path = href.split("#")[0]!;
        if (path && !found.has(path)) found.set(path, seed);
      }
    }

    expect(found.size).toBeGreaterThan(10);

    const broken: string[] = [];
    for (const [path, seenOn] of found) {
      const response = await request.get(path);
      if (response.status() >= 400) {
        broken.push(`${path} (${response.status()}, linked from ${seenOn})`);
      }
    }

    expect(broken).toEqual([]);
  });
});
