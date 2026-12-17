"use client";

import { useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import {
  Fieldset,
  Input,
  Option,
  Select,
  Textarea,
} from "@/components/ui/input";
import { Icon } from "@/components/ui/icon";
import {
  ENQUIRY_CHOICES,
  enquirySchema,
  type EnquiryKind,
} from "@/schemas/enquiry";

/**
 * The employer, partner, volunteer and contact forms.
 *
 * Validation only, like the interest form: there is no server action yet, and
 * the panel on a valid submit says so rather than thanking someone for a
 * message that went nowhere.
 */
type EnquiryValues = {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  website?: string;
  organization?: string;
  role?: string;
  roles?: string;
  interests?: string[];
  time?: string;
  topic?: string;
};

export function EnquiryForm({
  kind,
  successMessage,
}: {
  kind: EnquiryKind;
  successMessage: string;
}) {
  const t = useTranslations("enquiry");
  const tForms = useTranslations("forms");
  const [sent, setSent] = useState(false);

  /*
     One shape covering all four variants. The schema for a given kind makes
     the fields it needs required at validation time; the type only has to be
     wide enough to register them all, so the resolver is cast once here
     rather than the component being generic over four schemas.
  */
  const schema = enquirySchema(kind);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(schema) as unknown as Resolver<EnquiryValues>,
    shouldFocusError: false,
  });

  if (sent) {
    return (
      <div
        role="status"
        className="flex flex-col gap-3 rounded-[20px] border border-success bg-success-bg p-6"
      >
        <div className="flex items-start gap-3.5">
          <span className="mt-0.5 flex-none text-success">
            <Icon name="CircleCheck" size={24} />
          </span>
          <p className="text-lg">{successMessage}</p>
        </div>
        <p className="type-small font-semibold text-muted">{t("notWired")}</p>
      </div>
    );
  }

  const orgLabel =
    kind === "employer"
      ? t("fields.company")
      : kind === "volunteer"
        ? t("fields.workplace")
        : t("fields.organization");

  const choices =
    kind === "employer"
      ? ENQUIRY_CHOICES.employer
      : kind === "partner"
        ? ENQUIRY_CHOICES.partner
        : ENQUIRY_CHOICES.volunteer;

  const interestsLabel =
    kind === "employer"
      ? t("fields.interestsEmployer")
      : kind === "partner"
        ? t("fields.interestsPartner")
        : t("fields.interestsVolunteer");

  return (
    <form
      noValidate
      onSubmit={handleSubmit(
        () => setSent(true),
        (fieldErrors, event) => {
          // Focus the first field that needs fixing, in reading order.
          const form = event?.target;
          if (!(form instanceof HTMLFormElement)) return;
          const selector = Object.keys(fieldErrors)
            .map((name) => `[name="${name}"]`)
            .join(",");
          form.querySelector<HTMLElement>(selector)?.focus();
        },
      )}
      className="flex flex-col gap-5.5 rounded-[32px] border border-border bg-card p-6 shadow-soft md:p-12"
    >
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor={`${kind}-website`}>Website</label>
        <input
          id={`${kind}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5.5 sm:grid-cols-2">
        <Field
          id={`${kind}-name`}
          label={t("fields.name")}
          required
          error={errors.name && tForms("required")}
        >
          {({ describedBy }) => (
            <Input
              id={`${kind}-name`}
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby={describedBy}
              {...register("name")}
            />
          )}
        </Field>

        <Field
          id={`${kind}-email`}
          label={
            kind === "employer" ? t("fields.workEmail") : t("fields.email")
          }
          required
          error={errors.email && tForms("email")}
        >
          {({ describedBy }) => (
            <Input
              id={`${kind}-email`}
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={describedBy}
              {...register("email")}
            />
          )}
        </Field>

        {kind !== "contact" && (
          <Field
            id={`${kind}-organization`}
            label={orgLabel}
            required={kind !== "volunteer"}
            error={errors.organization && tForms("required")}
          >
            {({ describedBy }) => (
              <Input
                id={`${kind}-organization`}
                autoComplete="organization"
                aria-invalid={!!errors.organization}
                aria-describedby={describedBy}
                {...register("organization")}
              />
            )}
          </Field>
        )}

        {kind !== "contact" && (
          <Field id={`${kind}-role`} label={t("fields.role")}>
            {({ describedBy }) => (
              <Input
                id={`${kind}-role`}
                autoComplete="organization-title"
                aria-describedby={describedBy}
                {...register("role")}
              />
            )}
          </Field>
        )}

        <Field id={`${kind}-phone`} label={t("fields.phone")}>
          {({ describedBy }) => (
            <Input
              id={`${kind}-phone`}
              type="tel"
              autoComplete="tel"
              aria-describedby={describedBy}
              {...register("phone")}
            />
          )}
        </Field>

        {kind === "contact" && (
          <Field
            id={`${kind}-topic`}
            label={t("fields.topic")}
            required
            error={errors.topic && tForms("required")}
          >
            {({ describedBy }) => (
              <Select
                id={`${kind}-topic`}
                defaultValue=""
                aria-invalid={!!errors.topic}
                aria-describedby={describedBy}
                {...register("topic")}
              >
                <option value="" disabled>
                  {t("fields.topicPrompt")}
                </option>
                {ENQUIRY_CHOICES.topic.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            )}
          </Field>
        )}

        {kind === "volunteer" && (
          <Field id={`${kind}-time`} label={t("fields.time")}>
            {({ describedBy }) => (
              <Select
                id={`${kind}-time`}
                defaultValue=""
                aria-describedby={describedBy}
                {...register("time")}
              >
                <option value="">{t("fields.timePrompt")}</option>
                {ENQUIRY_CHOICES.time.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            )}
          </Field>
        )}
      </div>

      {kind !== "contact" && (
        <Fieldset legend={interestsLabel}>
          <div className="grid gap-1 sm:grid-cols-2">
            {choices.map((choice) => (
              <Option
                key={choice}
                type="checkbox"
                value={choice}
                label={choice}
                {...register("interests")}
              />
            ))}
          </div>
          {errors.interests && (
            <span className="flex items-center gap-2 type-small font-medium text-error">
              <Icon name="CircleAlert" size={16} />
              {t("pickOne")}
            </span>
          )}
        </Fieldset>
      )}

      {kind === "employer" && (
        <Field id={`${kind}-roles`} label={t("fields.roles")}>
          {({ describedBy }) => (
            <Textarea
              id={`${kind}-roles`}
              aria-describedby={describedBy}
              {...register("roles")}
            />
          )}
        </Field>
      )}

      <Field
        id={`${kind}-message`}
        label={
          kind === "contact" ? t("fields.contactMessage") : t("fields.message")
        }
        required={kind === "contact"}
        error={errors.message && tForms("required")}
      >
        {({ describedBy }) => (
          <Textarea
            id={`${kind}-message`}
            aria-invalid={!!errors.message}
            aria-describedby={describedBy}
            {...register("message")}
          />
        )}
      </Field>

      <div>
        <Button type="submit" size="lg" disabled={isSubmitting} noArrow>
          {isSubmitting
            ? t("submit.message")
            : kind === "volunteer"
              ? t("submit.volunteer")
              : t("submit.message")}
        </Button>
      </div>
    </form>
  );
}
