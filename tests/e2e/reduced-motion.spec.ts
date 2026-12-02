import { expect, test } from "@playwright/test";

/**
 * Everything must have a reduced-motion version where items simply appear
 * (brief section 9). This project runs with `reducedMotion: "reduce"`.
 */
test.describe("reduced motion", () => {
  test("the fields marquee does not scroll", async ({ page }) => {
    await page.goto("/");

    const animation = await page
      .locator(".marquee-track")
      .first()
      .evaluate((node) => getComputedStyle(node).animationName);

    expect(animation).toBe("none");
  });

  test("content is visible without having to wait for an animation", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.6);
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((resolve) =>
          requestAnimationFrame(() => resolve(null)),
        );
      }
      // Let React commit the reveals the scroll just triggered.
      await new Promise((resolve) => setTimeout(resolve, 400));
    });

    const stranded = await page.evaluate(() =>
      ["audience-heading", "offer-heading", "served-heading"].filter((id) => {
        let node: HTMLElement | null = document.getElementById(id);
        while (node && node !== document.body) {
          if (getComputedStyle(node).opacity !== "1") return true;
          node = node.parentElement;
        }
        return false;
      }),
    );

    expect(stranded).toEqual([]);
  });

  test("the hero canvas still renders a frame", async ({ page }) => {
    await page.goto("/");
    const painted = await page
      .locator("canvas")
      .first()
      .evaluate((node) => {
        const canvas = node as HTMLCanvasElement;
        return canvas.width > 0 && canvas.height > 0;
      });
    expect(painted).toBe(true);
  });
});
