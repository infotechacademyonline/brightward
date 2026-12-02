"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import {
  Consent,
  Fieldset,
  Input,
  Option,
  Select,
  Textarea,
} from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import { Placeholder } from "@/components/ui/placeholder";
import { US_STATES } from "@/components/forms/us-states";
import {
  EXPERIENCE_LEVELS,
  INTEREST_AREAS,
  NEEDS,
  REFERRALS,
  SITUATIONS,
  interestSchema,
  type InterestInput,
} from "@/schemas/interest";

/**
 * The interest form.
 *
 * Validation only at this stage. There is no server action, no database and
 * no CRM until build-plan phase 5, and the panel shown on a valid submit says
 * so rather than thanking someone for a message that went nowhere. The schema
 * is already the shared one, so phase 5 adds the server half without
 * restating a single rule.
 *
 * Three short groups rather than one long column, because the whole thing is
 * sixteen fields and on a phone that is a lot of scrolling without a landmark.
 */
export function InterestForm() {
  const t = useTranslations("interestForm");
  const tForms = useTranslations("forms");
  const [submitted, setSubmitted] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<InterestInput>({
    resolver: zodResolver(interestSchema),
    // We move focus ourselves, below, in DOM order. Leaving this on means the
    // library focuses by schema key order afterwards and undoes that.
    shouldFocusError: false,
    defaultValues: { situation: [], needs: [] },
  });

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col gap-3 rounded-[20px] border border-success bg-success-bg p-6"
      >
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 flex-none text-success">
            <Icon name="CircleCheck" size={24} />
          </span>
          <p className="text-lg">
            {t("success", { firstName: submitted })}{" "}
            <Placeholder>{t("successPlaceholder")}</Placeholder>{" "}
            {t("successAfter")}
          </p>
        </div>
        {/* Nobody should leave this page believing their details were sent. */}
        <p className="type-small font-semibold text-muted">{t("notWired")}</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(
        (values) => setSubmitted(values.firstName),
        (fieldErrors, event) => {
          /*
            Focus the first field that needs fixing, in the order the page
            reads. The errors object is keyed by schema order, which is not
            the same thing, and the library's own focus pass follows that key
            order too: an empty form would send you to a checkbox near the
            bottom rather than to the first name field.
          */
          const form = event?.target;
          if (!(form instanceof HTMLFormElement)) return;
          const selector = Object.keys(fieldErrors)
            .map((name) => `[name="${name}"]`)
            .join(",");
          form.querySelector<HTMLElement>(selector)?.focus();
        },
      )}
      className="flex flex-col gap-0 rounded-[32px] border border-border bg-card p-6 shadow-soft md:p-14"
    >
      <h2 className="type-h3">{t("heading")}</h2>
      <p className="mt-2 text-muted">{t("intro")}</p>

      {/* Honeypot: off-screen, never announced, never tabbed into. */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <Fieldset legend={t("groups.about")} className="mt-10 gap-5.5">
        <div className="grid gap-5.5 sm:grid-cols-2">
          <Field
            id="firstName"
            label={t("fields.firstName")}
            required
            error={errors.firstName && tForms("required")}
          >
            {({ describedBy }) => (
              <Input
                id="firstName"
                autoComplete="given-name"
                aria-invalid={!!errors.firstName}
                aria-describedby={describedBy}
                {...register("firstName")}
              />
            )}
          </Field>

          <Field
            id="lastName"
            label={t("fields.lastName")}
            required
            error={errors.lastName && tForms("required")}
          >
            {({ describedBy }) => (
              <Input
                id="lastName"
                autoComplete="family-name"
                aria-invalid={!!errors.lastName}
                aria-describedby={describedBy}
                {...register("lastName")}
              />
            )}
          </Field>

          <Field
            id="email"
            label={t("fields.email")}
            required
            error={errors.email && tForms("email")}
          >
            {({ describedBy }) => (
              <Input
                id="email"
                type="email"
                autoComplete="email"
                aria-invalid={!!errors.email}
                aria-describedby={describedBy}
                {...register("email")}
              />
            )}
          </Field>

          <Field
            id="phone"
            label={t("fields.phone")}
            required
            helper={t("fields.phoneHelp")}
            error={errors.phone && tForms("phone")}
          >
            {({ describedBy }) => (
              <Input
                id="phone"
                type="tel"
                autoComplete="tel"
                aria-invalid={!!errors.phone}
                aria-describedby={describedBy}
                {...register("phone")}
              />
            )}
          </Field>

          <Field
            id="zip"
            label={t("fields.zip")}
            required
            helper={t("fields.zipHelp")}
            error={errors.zip && tForms("zip")}
          >
            {({ describedBy }) => (
              <Input
                id="zip"
                inputMode="numeric"
                autoComplete="postal-code"
                aria-invalid={!!errors.zip}
                aria-describedby={describedBy}
                {...register("zip")}
              />
            )}
          </Field>

          <Field
            id="state"
            label={t("fields.state")}
            required
            error={errors.state && tForms("required")}
          >
            {({ describedBy }) => (
              <Select
                id="state"
                defaultValue=""
                autoComplete="address-level1"
                aria-invalid={!!errors.state}
                aria-describedby={describedBy}
                {...register("state")}
              >
                <option value="" disabled>
                  {t("fields.statePrompt")}
                </option>
                {US_STATES.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </Select>
            )}
          </Field>
        </div>

        <div className="flex flex-col gap-2">
          <Consent
            label={
              <>
                {t("fields.ageConfirm")}{" "}
                <Placeholder>{t("fields.ageConfirmPlaceholder")}</Placeholder>
              </>
            }
            aria-invalid={!!errors.ageConfirm}
            {...register("ageConfirm")}
          />
          {errors.ageConfirm && (
            <span className="flex items-center gap-2 type-small font-medium text-error">
              <Icon name="CircleAlert" size={16} />
              {tForms("consent")}
            </span>
          )}
        </div>
      </Fieldset>

      <Fieldset
        legend={t("groups.interests")}
        className="mt-11 gap-5.5 border-t border-border pt-11"
      >
        <Field
          id="interest"
          label={t("fields.interest")}
          required
          error={errors.interest && tForms("required")}
        >
          {({ describedBy }) => (
            <Select
              id="interest"
              defaultValue=""
              aria-invalid={!!errors.interest}
              aria-describedby={describedBy}
              {...register("interest")}
            >
              <option value="" disabled>
                {t("fields.interestPrompt")}
              </option>
              {INTEREST_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </Select>
          )}
        </Field>

        <Fieldset legend={t("fields.experience")}>
          <div className="grid gap-1 sm:grid-cols-2">
            {EXPERIENCE_LEVELS.map((level) => (
              <Option
                key={level}
                type="radio"
                value={level}
                label={level}
                {...register("experience")}
              />
            ))}
          </div>
          {errors.experience && (
            <span className="flex items-center gap-2 type-small font-medium text-error">
              <Icon name="CircleAlert" size={16} />
              {tForms("required")}
            </span>
          )}
        </Fieldset>

        <Fieldset legend={t("fields.situation")}>
          <div className="grid gap-1 sm:grid-cols-2">
            {SITUATIONS.map((item) => (
              <Option
                key={item}
                type="checkbox"
                value={item}
                label={item}
                {...register("situation")}
              />
            ))}
          </div>
        </Fieldset>
      </Fieldset>

      <Fieldset
        legend={t("groups.needs")}
        className="mt-11 gap-5.5 border-t border-border pt-11"
      >
        <Fieldset legend={t("fields.needs")}>
          <div className="grid gap-1 sm:grid-cols-2">
            {NEEDS.map((item) => (
              <Option
                key={item}
                type="checkbox"
                value={item}
                label={item}
                {...register("needs")}
              />
            ))}
          </div>
        </Fieldset>

        <Field id="referral" label={t("fields.referral")}>
          {({ describedBy }) => (
            <Select
              id="referral"
              defaultValue=""
              aria-describedby={describedBy}
              {...register("referral")}
            >
              <option value="">{t("fields.referralPrompt")}</option>
              {REFERRALS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          )}
        </Field>

        <Field id="message" label={t("fields.message")}>
          {({ describedBy }) => (
            <Textarea
              id="message"
              aria-describedby={describedBy}
              {...register("message")}
            />
          )}
        </Field>

        <div className="flex flex-col gap-2">
          <Consent
            label={t("fields.consent")}
            aria-invalid={!!errors.consent}
            {...register("consent")}
          />
          {errors.consent && (
            <span className="flex items-center gap-2 type-small font-medium text-error">
              <Icon name="CircleAlert" size={16} />
              {tForms("consent")}
            </span>
          )}
        </div>
      </Fieldset>

      <div className="mt-10">
        <Button type="submit" size="lg" disabled={isSubmitting} noArrow>
          {isSubmitting ? t("sending") : t("submit")}
        </Button>
      </div>
    </form>
  );
}
