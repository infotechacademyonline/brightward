# CLAUDE.md: Brightward Digital Foundation website

## What this is

Marketing and intake website for Brightward Digital Foundation, a US nonprofit (Texas) that helps people facing barriers get into tech careers. Audiences: learners (most important, often on phones), donors, employers, partners, agencies.

Read these before any big task:

- `docs/01_Website_Content.md`: all copy. Source of truth for text.
- `docs/02_Claude_Design_Brief.md`: tokens, components, layouts, motion.
- `docs/03_Build_Plan.md`: architecture, tools, phases.
- `docs/design/`: approved designs from Claude Design. Match them.

## Commands

```
pnpm dev               # local dev
pnpm build             # production build
pnpm start             # serve the build
pnpm typecheck         # tsc --noEmit
pnpm lint              # eslint
pnpm format            # prettier --write
pnpm test              # vitest
pnpm test:e2e          # playwright (includes axe + screenshots)
pnpm copy-lint         # copy rules
pnpm copy-lint:strict  # also fails on [[ ]] placeholders
pnpm knip              # unused code
pnpm db:generate / db:migrate   # drizzle
pnpm sanity:typegen    # regenerate Sanity types
```

Run `pnpm typecheck && pnpm lint && pnpm test` before saying any task is done.

## Stack

Next.js (App Router) · React · TypeScript strict · Tailwind v4 tokens · shadcn/ui (Radix) · lucide-react · Motion (`motion/react`) · next-intl · Sanity · Neon Postgres + Drizzle · Zod · React Hook Form · Resend + React Email · Upstash rate limit · Cloudflare Turnstile · Sentry · GA4 (Consent Mode) · Vercel.
Do not add another UI, animation, state, styling or data-fetching library without asking.

## Architecture rules

- Server Components by default. `"use client"` only for interaction (forms, menus, motion). Keep client components small and at the leaves.
- Layers: `app/` pages compose `components/sections`. Sections use `components/ui`. UI uses tokens. Pages never style things directly.
- Data: Sanity queries live in `src/lib/sanity/queries.ts`, typed with TypeGen. Fetch with cache tags so the webhook can revalidate.
- Forms: schema in `src/schemas` (shared), Server Action in `src/server/actions`. Order is always: honeypot → Turnstile → rate limit → zod → save to DB → respond → `after()` for CRM, emails. Never call the CRM before the DB insert.
- Integrations go through adapters (`src/server/crm`, `src/server/email`). No vendor SDK imports outside them.
- Env vars only through `src/lib/env.ts`. Never read `process.env` directly elsewhere.
- Brand values (name, tagline, logo) only from `src/config/brand.ts`. Colors and fonts only from `src/styles/tokens.css`.

## Code style

- TypeScript strict, `noUncheckedIndexedAccess` on. No `any`. No `@ts-ignore` / `@ts-expect-error` without a reason comment.
- File names `kebab-case.tsx`. Components `PascalCase`. Hooks `useThing`. One component per file.
- Named exports, except where Next.js needs default exports (pages, layouts).
- Props typed with `type`, not `interface`, unless extending.
- Use `cn()` from `src/lib/utils.ts` to merge classes. Variants with `cva`.
- No raw hex colors, no arbitrary Tailwind values (`w-[37px]`) unless the design truly needs it and you leave a comment.
- No hard-coded user-facing text in components. It comes from Sanity or `src/i18n/messages/en.json`.
- Keep functions short. If a component passes ~150 lines, split it.
- Comments explain why, not what.

## Copy rules (the site must not read as AI-written)

- Use the copy from `docs/01_Website_Content.md` as written. Do not rewrite, shorten, "improve" or add marketing text. If copy is missing, use a `[[ ]]` placeholder and tell me.
- No em dashes (U+2014) anywhere in user-facing text. No spaced hyphens used as dashes.
- Banned words (copy-lint-ignore): empower, unlock, journey, seamless, leverage, cutting-edge, game-changer, transformative, holistic, robust, elevate, delve, thrive, embark, tapestry, "in today's world", "fast-paced".
- Never invent numbers, quotes, testimonials, partner names, people or photos.
- US English spelling.
- `pnpm copy-lint` must pass.

## Accessibility (WCAG 2.2 AA, required)

- Semantic HTML first. One `<h1>` per page, headings in order. Landmarks: header, nav, main, footer.
- Every interactive element is keyboard reachable with a visible focus ring (token `ring`). Tap targets ≥ 44px.
- Form fields: visible `<label>`, helper/error text linked with `aria-describedby`, `aria-invalid` on error, focus first error on submit, success/error messages in a live region.
- Images: meaningful `alt`, or `alt=""` if decorative. SVG decorations `aria-hidden="true"`.
- Use Radix (via shadcn) for menus, dialogs, accordions, tabs. Don't hand-roll them.
- Respect contrast rules in the design brief (gold is never text on light backgrounds; small blue text uses `primary-strong`).
- New pages and components need an axe test in Playwright.

## Motion rules

- Only `motion/react` with `LazyMotion` + `m` components. Root has `MotionConfig reducedMotion="user"`.
- Animate only `transform`, `opacity` and SVG `pathLength`.
- Use shared durations and easing from tokens. Hovers 150ms, menus 250ms, reveals 400 to 600ms, hero path ≤ 1.2s.
- Reveal once (`viewport={{ once: true }}`). No scroll-jacking, smooth-scroll libraries, text parallax or autoplay carousels.
- Use the existing `Reveal`, `Stagger`, `PathLine`, `CountUp` components before making new motion code.
- Motion must cause zero layout shift.

## Performance rules

- Targets: Lighthouse mobile Performance ≥ 90, Accessibility 100, LCP < 2.5s, CLS < 0.05, INP < 200ms, ≤ 150 KB gzipped JS per page.
- `next/image` for every image, with `sizes`. Hero image gets `priority`.
- Fonts only via `next/font`.
- Third-party scripts (GA4, donation widget) load after interaction or when in view, never block render.
- Don't import a whole library for one helper.

## Security and privacy

- Validate everything on the server, even if the client already did.
- Never log or send personal data (names, emails, phones) to analytics or Sentry. Scrub it.
- Keep the CSP in `next.config.ts` up to date when adding a third party.
- Secrets never in client code. Only `NEXT_PUBLIC_` values that are truly public.
- This site is separate from Infotech Academy and IRSL. Never reuse their accounts, keys, tracking IDs, CRM or domains.

## Testing

- Unit (Vitest): schemas, utils, adapters, any logic.
- Component (Testing Library): forms and interactive parts. Test by role and label, not class names.
- E2E (Playwright): each route loads at 375 and 1440, nav works, forms submit (mock CRM and email), axe has no serious or critical issues.
- Update screenshots only on purpose, and say so in the PR.

## Git

- Branches: `feat/…`, `fix/…`, `chore/…`, `docs/…`.
- Conventional commits. Small commits that each leave the app working.
- Never commit secrets, `.env*` (except `.env.example`), or generated Sanity types out of date.
- Don't push or merge to `main` unless I ask.

## Definition of Done (every task)

1. Matches the approved design on mobile (375) and desktop (1440).
2. Copy matches the content file. `pnpm copy-lint` passes.
3. Keyboard and screen reader friendly. axe test added or updated and passing.
4. Works with reduced motion on.
5. `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm test:e2e` all pass.
6. No new console errors or warnings.
7. New components shown on `/dev/design-system`.
8. You've told me what changed, what you tested, and anything you're unsure about.

## When unsure

Ask instead of guessing on: copy, brand choices, new dependencies, anything touching personal data, anything that changes the database schema.
