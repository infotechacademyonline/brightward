import { describe, expect, it } from "vitest";
import messages from "@/i18n/messages/en.json";
import {
  aboutLinks,
  areaSlugs,
  footerNav,
  mainNav,
  serviceIcons,
} from "@/config/nav";
import { isIconName } from "@/components/ui/icon";

type Area = {
  slug: string;
  title: string;
  oneLine: string;
  services: string[];
};

/**
 * `nav.ts` holds structure and `en.json` holds copy, which only works if the
 * two agree. A missing key would otherwise surface as a raw key rendered on
 * the page, so it is cheaper to catch here.
 */
describe("navigation and copy stay in step", () => {
  const areas = messages.areas.items as Area[];

  it("has copy for each of the three areas", () => {
    expect(areas.map((area) => area.slug)).toEqual([...areaSlugs]);
    for (const area of areas) {
      expect(area.title.length).toBeGreaterThan(0);
      expect(area.oneLine.length).toBeGreaterThan(0);
    }
  });

  it("covers every service exactly once across the areas", () => {
    const listed = areas.flatMap((area) => area.services);
    const known = Object.keys(serviceIcons).sort();

    expect([...listed].sort()).toEqual(known);
    expect(new Set(listed).size).toBe(listed.length);
  });

  it("has a title and a one-line summary for every service", () => {
    for (const service of Object.keys(serviceIcons)) {
      const entry =
        messages.programs[service as keyof typeof messages.programs];
      expect(entry, `missing copy for ${service}`).toBeDefined();
      expect(entry.title.length).toBeGreaterThan(0);
      expect(entry.oneLine.length).toBeGreaterThan(0);
    }
  });

  it("uses only icons the registry knows", () => {
    for (const icon of Object.values(serviceIcons)) {
      expect(isIconName(icon), `unknown icon ${icon}`).toBe(true);
    }
    for (const area of areas) {
      const icon = (area as unknown as { icon: string }).icon;
      expect(isIconName(icon), `unknown icon ${icon}`).toBe(true);
    }
  });

  it("has a label for every nav and footer link", () => {
    for (const item of mainNav) {
      expect(messages.nav[item.id as keyof typeof messages.nav]).toBeTruthy();
    }
    for (const link of aboutLinks) {
      expect(messages.nav.aboutLinks[link.id]).toBeTruthy();
    }
    for (const link of footerNav.forYou) {
      expect(messages.footer.forYou[link.id]).toBeTruthy();
    }
    for (const link of footerNav.learnMore) {
      expect(messages.footer.learnMore[link.id]).toBeTruthy();
    }
    for (const link of footerNav.legal) {
      expect(messages.footer.legal[link.id]).toBeTruthy();
    }
  });
});

/**
 * The same rules `copy-lint` enforces, applied to the shipped strings. This
 * catches a bad edit at test time rather than at the end of a CI run.
 */
describe("copy rules", () => {
  const flat: Array<[string, string]> = [];
  (function walk(value: unknown, path: string) {
    if (typeof value === "string") flat.push([path, value]);
    else if (Array.isArray(value))
      value.forEach((item, i) => walk(item, `${path}[${i}]`));
    else if (value && typeof value === "object")
      for (const [key, inner] of Object.entries(value))
        walk(inner, path ? `${path}.${key}` : key);
  })(messages, "");

  it("uses no em dashes", () => {
    expect(flat.filter(([, text]) => text.includes("—"))).toEqual([]);
  });

  it("uses none of the banned words", () => {
    const banned = [
      "empower",
      "unlock",
      "journey",
      "seamless",
      "leverage",
      "cutting-edge",
      "game-changer",
      "transformative",
      "holistic",
      "robust",
      "elevate",
      "delve",
      "thrive",
      "embark",
      "tapestry",
      "fast-paced",
    ];
    const offenders = flat.filter(([, text]) =>
      banned.some((word) => new RegExp(`\\b${word}`, "i").test(text)),
    );
    expect(offenders).toEqual([]);
  });

  it("keeps placeholders visible so copy-lint strict can block a launch", () => {
    expect(
      flat.filter(([, text]) => /\[\[.+\]\]/.test(text)).length,
    ).toBeGreaterThan(0);
  });
});
