import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The root layout hands client components a trimmed message catalogue, to keep
 * server-only copy out of the HTML payload. The trade is that a namespace left
 * off that list does not degrade quietly: next-intl throws and the component
 * vanishes from the page. That is exactly how the interest form shipped broken
 * once.
 *
 * So: find every namespace a client component asks for, and prove the layout
 * passes it.
 */
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return walk(full);
    return full.endsWith(".tsx") ? [full] : [];
  });
}

describe("client components only ask for messages the layout sends", () => {
  const layout = readFileSync("src/app/[locale]/layout.tsx", "utf8");
  const clientBlock = layout.slice(layout.indexOf("const clientMessages"));

  const files = walk("src/components").filter((file) =>
    readFileSync(file, "utf8").startsWith('"use client"'),
  );

  it("finds the client components to check", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each(files)("%s", (file) => {
    const source = readFileSync(file, "utf8");
    const namespaces = [
      ...source.matchAll(/useTranslations\("([^"]+)"\)/g),
    ].map((match) => match[1]!);

    for (const namespace of namespaces) {
      // "home.path" is satisfied by a `home: { path: … }` entry.
      const [root, child] = namespace.split(".");
      expect(
        clientBlock.includes(`${root}:`),
        `${file} reads "${namespace}" but the layout does not pass "${root}"`,
      ).toBe(true);

      if (child) {
        expect(
          clientBlock.includes(`"${root}", "${child}"`) ||
            clientBlock.includes(`${child}:`),
          `${file} reads "${namespace}" but the layout does not pass "${child}"`,
        ).toBe(true);
      }
    }
  });
});
