import { describe, expect, it } from "vitest";
import messages from "@/i18n/messages/en.json";
import { aboutLinks, footerNav, mainNav, programs } from "@/config/nav";
import { isIconName } from "@/components/ui/icon";

/**
 * `nav.ts` holds structure and `en.json` holds copy, which only works if the
 * two agree. A missing key would otherwise surface as a raw key rendered on
 * the page, so it is cheaper to catch here.
 */
describe("navigation and copy stay in step", () => {
  it("every program has a title and a one-line summary", () => {
    for (const program of programs) {
      const entry = messages.programs[program.slug];
      expect(entry, `missing copy for ${program.slug}`).toBeDefined();
      expect(entry.title.length).toBeGreaterThan(0);
      expect(entry.oneLine.length).toBeGreaterThan(0);
    }
  });

  it("every program icon is one the Icon registry knows", () => {
    for (const program of programs) {
      expect(isIconName(program.icon), `unknown icon ${program.icon}`).toBe(
        true,
      );
    }
  });

  it("every main nav item has a label", () => {
    for (const item of mainNav) {
      expect(messages.nav[item.id as keyof typeof messages.nav]).toBeTruthy();
    }
  });

  it("every About and footer link has a label", () => {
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
    const offenders = flat.filter(([, text]) => text.includes("—"));
    expect(offenders).toEqual([]);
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
    const placeholders = flat.filter(([, text]) => /\[\[.+\]\]/.test(text));
    expect(placeholders.length).toBeGreaterThan(0);
  });
});
