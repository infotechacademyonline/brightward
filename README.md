# Brightward Digital Foundation

Website for Brightward Digital Foundation, a nonprofit that helps people get
past the barriers between them and a technology career: training costs,
certification fees, equipment, career guidance and professional connections.

Brightward is not a school. It works with qualified education and training
providers and helps people reach the one that fits them.

## Stack

Next.js (App Router) · React · TypeScript strict · Tailwind v4 with the design
tokens as CSS variables · Radix primitives · Motion · next-intl · Zod ·
React Hook Form · Vitest · Playwright with axe.

## Commands

```bash
pnpm dev               # local dev server
pnpm build             # production build
pnpm start             # serve the build
pnpm typecheck         # tsc --noEmit
pnpm lint              # eslint
pnpm format            # prettier --write
pnpm test              # vitest
pnpm test:e2e          # playwright, including axe and screenshots
pnpm copy-lint         # copy rules
pnpm copy-lint:strict  # also fails on [[ ]] placeholders
pnpm knip              # unused files and exports
```

Run `pnpm typecheck && pnpm lint && pnpm test` before calling anything done.

## What is built

- Foundation: design tokens (light and dark), layout, component library,
  motion primitives, CI.
- Pages: home, get help with the interest form, programs, and a route for each
  of the nine programs.
- `/dev/design-system` shows every component in every state. It is not
  reachable in production.

Still to come: the remaining pages, the content management system, and the
server half of every form. Forms currently validate in the browser and send
nothing.

## Placeholders

Copy still contains `[[ ]]` placeholders for facts that do not exist yet:
contact details, program specifics, impact numbers, learner stories. They are
meant to be visible. `pnpm copy-lint:strict` fails while any remain, so a
production launch is blocked until they are replaced with real information.

Nothing in this site is invented. Where a fact is missing, the placeholder
names what is needed instead.

## Project documents

The content, design brief, build plan and branding guidance are not in this
repository. They hold internal planning and this repository is public. Ask the
team for them; `CLAUDE.md` expects them in `docs/`.

## Accessibility

WCAG 2.2 AA is a requirement, not a goal. Every route is tested with axe in
light and dark at 375px and 1440px, and there is a Playwright project that runs
the suite with reduced motion enabled.
