import { expect, test } from "@playwright/test";

/** Scroll in steps a human could produce, letting frames render in between. */
async function scrollThrough(page: import("@playwright/test").Page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) =>
        requestAnimationFrame(() => resolve(null)),
      );
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
  });
}

test.describe("home page", () => {
  test("renders every section heading exactly once", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { level: 1, name: /talent is everywhere/i }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

    for (const name of [
      /where do you fit/i,
      /ability isn't the problem/i,
      /the brightward pathway/i,
      /careers we help people move into/i,
      /what we offer/i,
      /who we're here for/i,
      /we measure what matters/i,
      /need entry-level tech talent/i,
      /help someone take the first step/i,
    ]) {
      await expect(page.getByRole("heading", { name })).toHaveCount(1);
    }
  });

  test("every revealed section becomes visible when scrolled past", async ({
    page,
  }) => {
    await page.goto("/");
    await scrollThrough(page);

    // Nothing may be left stranded at opacity 0 once it has passed the fold.
    const stranded = await page.evaluate(() => {
      const ids = [
        "audience-heading",
        "why-heading",
        "path-heading",
        "fields-heading",
        "offer-heading",
        "served-heading",
        "impact-heading",
        "stories-heading",
      ];
      return ids.filter((id) => {
        let node: HTMLElement | null = document.getElementById(id);
        while (node && node !== document.body) {
          if (getComputedStyle(node).opacity !== "1") return true;
          node = node.parentElement;
        }
        return false;
      });
    });

    expect(stranded).toEqual([]);
  });

  test("does not scroll sideways", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("the skip link is the first stop and reaches main", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");

    const skip = page.getByRole("link", { name: /skip to main content/i });
    await expect(skip).toBeFocused();
    await skip.press("Enter");
    await expect(page.locator("#main")).toBeVisible();
  });

  test("the theme toggle switches and survives a reload", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const before = await html.getAttribute("data-theme");

    await page
      .getByRole("button", { name: /switch between light and dark/i })
      .click();
    const after = await html.getAttribute("data-theme");
    expect(after).not.toBe(before);
    expect(["light", "dark"]).toContain(after);

    await page.reload();
    await expect(html).toHaveAttribute("data-theme", after!);
  });

  test("claims no contact details the Foundation does not have", async ({
    page,
  }) => {
    await page.goto("/");

    // The sample address and number came off at the client's request. Neither
    // the fake details nor a bracketed stand-in should be on a live page.
    const body = await page.locator("body").innerText();
    expect(body).not.toContain("hello@yourdomain.org");
    expect(body).not.toContain("hello@brightwardfoundation.org");
    expect(body).not.toMatch(/\(512\) 555-0142/);
    expect(body).not.toMatch(/\[\[ADD:/);

    // The nonprofit status line is accurate and stays.
    await expect(
      page.getByText(/applied for 501\(c\)\(3\) status/i),
    ).toBeVisible();
  });

  test("shows no photo placeholder or learner-story note", async ({ page }) => {
    await page.goto("/");
    const body = await page.locator("body").innerText();
    expect(body).not.toMatch(/real people, real starts/i);
    expect(body).not.toMatch(/Photo:/i);
    expect(body).not.toMatch(/working through a lab/i);
  });
});
