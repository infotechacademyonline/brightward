"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { newsletterSchema } from "@/schemas/newsletter";

/**
 * Footer newsletter signup.
 *
 * Client-side validation only at this stage: the server action, rate limiting
 * and the mailing-list adapter arrive in build-plan phase 5. The schema is
 * already shared from `src/schemas` so that phase reuses it rather than
 * restating the rules.
 */
export function NewsletterForm() {
  const t = useTranslations("footer.newsletter");
  const tForms = useTranslations("forms");
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const fieldId = useId();
  const errorId = `${fieldId}-error`;
  const helpId = `${fieldId}-help`;

  if (done) {
    return (
      <div role="status" className="flex items-start gap-3">
        <span className="mt-0.5 flex-none text-accent">
          <Icon name="CircleCheck" size={24} />
        </span>
        <p className="text-lg font-semibold">{t("success")}</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const result = newsletterSchema.safeParse({ email: email.trim() });
        if (!result.success) {
          setError(true);
          document.getElementById(fieldId)?.focus();
          return;
        }
        setDone(true);
      }}
    >
      <label htmlFor={fieldId} className="text-base font-semibold">
        {t("label")}
      </label>
      <div className="flex flex-nowrap gap-3 max-sm:flex-wrap">
        <input
          id={fieldId}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError(false);
          }}
          aria-invalid={error}
          aria-describedby={`${helpId} ${errorId}`}
          className={[
            "min-h-[50px] min-w-0 flex-1 rounded-input border px-4",
            "border-line-on-navy bg-on-navy/10 text-on-navy placeholder:text-on-navy-muted",
            "aria-invalid:border-error",
          ].join(" ")}
        />
        <Button type="submit" variant="light" noArrow>
          {t("submit")}
        </Button>
      </div>
      <span id={errorId} aria-live="polite">
        {error && (
          <span className="flex items-center gap-2 text-sm text-error">
            <Icon name="CircleAlert" size={16} />
            {tForms("email")}
          </span>
        )}
      </span>
      <span id={helpId} className="type-small text-on-navy-muted">
        {t("smallPrint")}
      </span>
    </form>
  );
}
