"use client";

import { useEffect, useRef, useState } from "react";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import * as Dialog from "@radix-ui/react-dialog";
import * as Accordion from "@radix-ui/react-accordion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { aboutLinks, mainNav, programs } from "@/config/nav";
import { BrandMark } from "@/components/layout/brand-mark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const navLink = cn(
  "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-pill border-0 bg-transparent px-3.5",
  "duration-fast text-[15px] font-medium text-ink no-underline transition-colors",
  "hover:bg-surface hover:text-ink data-[state=open]:bg-surface",
);

const dropdownPanel = cn(
  "absolute top-[calc(100%+18px)] left-1/2 origin-top -translate-x-1/2",
  "rounded-panel border border-border bg-card p-2.5 shadow-raised",
  "data-[state=closed]:pointer-events-none data-[state=closed]:scale-[0.98] data-[state=closed]:opacity-0",
  "duration-menu transition-[opacity,transform] ease-brand-out",
);

const dropdownLink = cn(
  "flex min-h-11 items-center gap-2.5 rounded-xl px-3",
  "duration-fast text-[15px] font-medium text-ink no-underline transition-colors",
  "hover:bg-surface hover:text-ink",
);

/** The gold path, rising left to right. The site's one recurring motif. */
function PathFlourish() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 64"
      preserveAspectRatio="none"
      className="h-16 w-full"
    >
      <path
        d="M2 60 C 56 58, 84 32, 104 22 S 142 6, 158 4"
        stroke="var(--accent)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="158" cy="4" r="4" fill="var(--accent)" />
    </svg>
  );
}

export function SiteHeader() {
  const t = useTranslations("nav");
  const tA11y = useTranslations("a11y");
  const tPrograms = useTranslations("programs");
  const tActions = useTranslations("actions");

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled((was) => {
        const now = y > 40;
        return now === was ? was : now;
      });

      // Written straight to a custom property: no re-render per scroll frame.
      const bar = progressRef.current;
      if (bar) {
        const max = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        bar.style.setProperty("--progress", Math.min(1, y / max).toFixed(4));
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "duration-menu pointer-events-none fixed inset-x-0 z-50 transition-[top] ease-brand",
        scrolled ? "top-2.5" : "top-4",
      )}
    >
      <div
        className={cn(
          "pointer-events-auto relative mx-auto flex w-[calc(100%-32px)] max-w-wrap items-center justify-between gap-5",
          "h-15 rounded-pill border border-border pr-2 pl-4.5 lg:h-17 lg:pr-2.5 lg:pl-6",
          "bg-[color-mix(in_srgb,var(--card)_92%,transparent)] backdrop-blur-sm",
          "transition-[box-shadow,border-color,background-color] duration-300",
          scrolled ? "shadow-soft" : "shadow-[0_1px_2px_rgba(22,43,73,0.03)]",
        )}
      >
        <BrandMark
          label={tA11y("homeLink")}
          size="sm"
          className="lg:[&>span:first-child]:text-[24px] lg:[&>span:last-child]:text-[7.6px]"
        />

        {/* Desktop navigation. Radix handles keyboard and hover intent. */}
        <NavigationMenu.Root
          aria-label={tA11y("mainNav")}
          className="max-lg:hidden"
          delayDuration={100}
        >
          <NavigationMenu.List className="flex list-none items-center gap-0.5">
            {mainNav.map((item) => {
              if (!item.hasDropdown) {
                return (
                  <NavigationMenu.Item key={item.id}>
                    <NavigationMenu.Link asChild>
                      <Link href={item.href} className={navLink}>
                        {t(item.id)}
                      </Link>
                    </NavigationMenu.Link>
                  </NavigationMenu.Item>
                );
              }

              const isPrograms = item.id === "programs";

              return (
                <NavigationMenu.Item key={item.id} className="relative">
                  <NavigationMenu.Trigger className={navLink}>
                    {t(item.id)}
                    <span className="duration-menu transition-transform ease-brand data-[state=open]:rotate-180 [[data-state=open]_&]:rotate-180">
                      <Icon name="ChevronDown" size={14} />
                    </span>
                  </NavigationMenu.Trigger>

                  <NavigationMenu.Content
                    className={cn(
                      dropdownPanel,
                      isPrograms
                        ? "grid w-[740px] grid-cols-[210px_minmax(0,1fr)] gap-4 p-3.5"
                        : "w-[230px]",
                    )}
                  >
                    {isPrograms ? (
                      <>
                        <div className="on-ink flex flex-col justify-between gap-4 rounded-[18px] bg-navy p-5.5 text-on-navy">
                          <PathFlourish />
                          <div className="flex flex-col gap-2">
                            <span className="font-head text-lg leading-snug font-bold">
                              {t("programsBlurb")}
                            </span>
                            <NavigationMenu.Link asChild>
                              <Link
                                href="/programs"
                                className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent no-underline"
                              >
                                {t("allPrograms")}
                                <Icon name="ArrowRight" size={18} />
                              </Link>
                            </NavigationMenu.Link>
                          </div>
                        </div>
                        <ul className="grid list-none grid-cols-2 gap-x-1.5 gap-y-0.5">
                          {programs.map((program) => (
                            <li key={program.slug}>
                              <NavigationMenu.Link asChild>
                                <Link
                                  href={`/programs/${program.slug}`}
                                  className={dropdownLink}
                                >
                                  {tPrograms(`${program.slug}.title`)}
                                </Link>
                              </NavigationMenu.Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <ul className="grid list-none gap-0.5">
                        {aboutLinks.map((link) => (
                          <li key={link.id}>
                            <NavigationMenu.Link asChild>
                              <Link href={link.href} className={dropdownLink}>
                                {t(`aboutLinks.${link.id}`)}
                              </Link>
                            </NavigationMenu.Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </NavigationMenu.Content>
                </NavigationMenu.Item>
              );
            })}
          </NavigationMenu.List>
        </NavigationMenu.Root>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <ButtonLink
            href="/donate"
            variant="donate"
            noArrow
            className="min-h-11 px-4 text-[15px] lg:min-h-12 lg:px-5.5 lg:text-base"
          >
            {tActions("donate")}
          </ButtonLink>

          {/* Mobile menu. Dialog gives us the focus trap and Escape for free. */}
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger
              aria-label={tA11y("openMenu")}
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border border-border bg-card text-ink lg:hidden"
            >
              <Icon name="Menu" size={20} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content className="fixed inset-0 z-60 flex flex-col bg-page">
                <Dialog.Title className="sr-only">
                  {tA11y("mainNav")}
                </Dialog.Title>
                <div className="flex h-19 flex-none items-center justify-between border-b border-border px-4">
                  <BrandMark label={tA11y("homeLink")} size="sm" />
                  <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <Dialog.Close
                      aria-label={tA11y("closeMenu")}
                      className="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border border-border bg-card text-ink"
                    >
                      <Icon name="X" size={20} />
                    </Dialog.Close>
                  </div>
                </div>

                <nav
                  aria-label={tA11y("mainNav")}
                  className="flex-1 overflow-y-auto px-4 pt-2 pb-6"
                >
                  <Accordion.Root type="multiple">
                    <Accordion.Item value="programs">
                      <Accordion.Header>
                        <Accordion.Trigger className="group flex min-h-[62px] w-full cursor-pointer items-center justify-between border-0 border-b border-border bg-transparent p-0 text-left font-head text-2xl font-bold tracking-[-0.02em] text-ink hover:text-primary-strong">
                          {t("programs")}
                          <span className="duration-menu transition-transform group-data-[state=open]:rotate-180">
                            <Icon name="ChevronDown" size={18} />
                          </span>
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="overflow-hidden">
                        <Link
                          href="/programs"
                          className="flex min-h-11 items-center pl-3 font-semibold text-primary-strong no-underline"
                        >
                          {t("allPrograms")}
                        </Link>
                        {programs.map((program) => (
                          <Link
                            key={program.slug}
                            href={`/programs/${program.slug}`}
                            className="flex min-h-11 items-center pl-3 text-base text-ink no-underline"
                          >
                            {tPrograms(`${program.slug}.title`)}
                          </Link>
                        ))}
                      </Accordion.Content>
                    </Accordion.Item>

                    {mainNav
                      .filter((item) => !item.hasDropdown)
                      .map((item) => (
                        <Link
                          key={item.id}
                          href={item.href}
                          className="flex min-h-[62px] items-center border-b border-border font-head text-2xl font-bold tracking-[-0.02em] text-ink no-underline hover:text-primary-strong"
                        >
                          {t(item.id)}
                        </Link>
                      ))}

                    <Accordion.Item value="about">
                      <Accordion.Header>
                        <Accordion.Trigger className="group flex min-h-[62px] w-full cursor-pointer items-center justify-between border-0 border-b border-border bg-transparent p-0 text-left font-head text-2xl font-bold tracking-[-0.02em] text-ink hover:text-primary-strong">
                          {t("about")}
                          <span className="duration-menu transition-transform group-data-[state=open]:rotate-180">
                            <Icon name="ChevronDown" size={18} />
                          </span>
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="overflow-hidden">
                        {aboutLinks.map((link) => (
                          <Link
                            key={link.id}
                            href={link.href}
                            className="flex min-h-11 items-center pl-3 text-base text-ink no-underline"
                          >
                            {t(`aboutLinks.${link.id}`)}
                          </Link>
                        ))}
                      </Accordion.Content>
                    </Accordion.Item>
                  </Accordion.Root>
                </nav>

                <div className="grid flex-none gap-3 border-t border-border bg-surface p-4">
                  <ButtonLink href="/donate" variant="donate" size="lg" noArrow>
                    {tActions("donate")}
                  </ButtonLink>
                  <ButtonLink href="/get-help" size="lg">
                    {tActions("getHelp")}
                  </ButtonLink>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>

        {/* Reading progress. Decorative, so it is hidden from assistive tech. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 -bottom-px h-0.5 overflow-hidden rounded-pill"
        >
          <span
            ref={progressRef}
            className="block h-full origin-left bg-accent"
            style={{ transform: "scaleX(var(--progress, 0))" }}
          />
        </span>
      </div>
    </header>
  );
}
