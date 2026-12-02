import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    /**
     * eslint-config-next already registers eslint-plugin-jsx-a11y, so the
     * plugin cannot be redefined here. These are the strict-preset rules worth
     * having on top of its defaults: WCAG 2.2 AA is a hard requirement, and
     * catching these while coding is much cheaper than catching them in the
     * axe run.
     */
    rules: {
      "jsx-a11y/label-has-associated-control": "error",
      "jsx-a11y/no-static-element-interactions": "error",
      "jsx-a11y/click-events-have-key-events": "error",
      "jsx-a11y/no-noninteractive-element-interactions": "error",
      "jsx-a11y/no-noninteractive-element-to-interactive-role": "error",
      /*
        Deliberately off: it cannot see a `<label htmlFor>` that sits beside
        the control rather than wrapping it, and it flags decorative canvases
        inside aria-hidden wrappers. `label-has-associated-control` below
        covers the case that actually matters, without the false positives.
      */
      "jsx-a11y/control-has-associated-label": "off",
      "jsx-a11y/anchor-is-valid": "error",
      "jsx-a11y/aria-role": "error",
      "jsx-a11y/no-redundant-roles": "error",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "test-results/**",
    "playwright-report/**",
    // Reference exports from Claude Design, not application code.
    "docs/design/**",
  ]),
]);

export default eslintConfig;
