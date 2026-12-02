import { defineConfig, devices } from "@playwright/test";

/**
 * Overridable with PW_PORT. A leftover server on the default port is the
 * worst kind of failure here: the suite runs green or red against a build
 * from an hour ago, and nothing in the output says so.
 */
const PORT = Number(process.env.PW_PORT ?? 3100);
const baseURL = `http://127.0.0.1:${PORT}`;

/**
 * The reduced-motion suite asserts on emulation that only its own project
 * turns on, so every other project skips that file. This has to live on the
 * projects rather than at the top level, where it would exclude the file from
 * its own project too.
 */
const skipReducedMotion = /reduced-motion\.spec\.ts/;

/**
 * Tests run against the production build, not the dev server: the build plan
 * asks for it (section 13 step 7) and it is the only way the speed and
 * hydration behaviour under test matches what visitors get.
 *
 * Every route is checked at 375 and 1440, in light and dark, because the dark
 * palette is a first-class part of the approved design and has its own
 * contrast risk.
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html"]] : [["list"]],
  expect: {
    // Font rasterisation differs just enough between machines.
    toHaveScreenshot: { maxDiffPixelRatio: 0.01 },
  },
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "desktop-light",
      testIgnore: skipReducedMotion,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
        colorScheme: "light",
      },
    },
    {
      name: "desktop-dark",
      testIgnore: skipReducedMotion,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
        colorScheme: "dark",
      },
    },
    // 375 exactly, which is the width the brief and the design use, rather
    // than a device preset that would quietly test 390.
    {
      name: "mobile-light",
      testIgnore: skipReducedMotion,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 375, height: 812 },
        isMobile: false,
        hasTouch: true,
        colorScheme: "light",
      },
    },
    {
      name: "mobile-dark",
      testIgnore: skipReducedMotion,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 375, height: 812 },
        isMobile: false,
        hasTouch: true,
        colorScheme: "dark",
      },
    },
    {
      // Asserts the marquee stops, reveals settle and the horizon holds still.
      name: "reduced-motion",
      testMatch: /reduced-motion\.spec\.ts/,
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
        reducedMotion: "reduce",
      },
    },
  ],
  webServer: {
    command: `pnpm build && pnpm start --port ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
    stdout: "pipe",
  },
});
