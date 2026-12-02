import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import messages from "@/i18n/messages/en.json";
import { NewsletterForm } from "@/components/layout/newsletter-form";

function renderForm() {
  return render(
    <NextIntlClientProvider locale="en" messages={messages}>
      <NewsletterForm />
    </NextIntlClientProvider>,
  );
}

describe("NewsletterForm", () => {
  it("labels the field visibly and links its help text", () => {
    renderForm();
    const input = screen.getByLabelText("Email address");
    expect(input).toBeInTheDocument();
    expect(input).toHaveAccessibleDescription(/unsubscribe at any time/i);
  });

  it("explains the problem in words, not just colour", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.type(screen.getByLabelText("Email address"), "not-an-email");
    await user.click(screen.getByRole("button", { name: "Sign me up" }));

    expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();
    expect(screen.getByLabelText("Email address")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("returns focus to the field that needs fixing", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.type(screen.getByLabelText("Email address"), "nope");
    await user.click(screen.getByRole("button", { name: "Sign me up" }));

    expect(screen.getByLabelText("Email address")).toHaveFocus();
  });

  it("confirms success in a live region", async () => {
    const user = userEvent.setup();
    renderForm();

    await user.type(screen.getByLabelText("Email address"), "sam@example.org");
    await user.click(screen.getByRole("button", { name: "Sign me up" }));

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent(/you're on the list/i);
  });

  it("clears the error as soon as the field is edited again", async () => {
    const user = userEvent.setup();
    renderForm();

    const input = screen.getByLabelText("Email address");
    await user.type(input, "nope");
    await user.click(screen.getByRole("button", { name: "Sign me up" }));
    expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument();

    await user.type(input, "x");
    expect(screen.queryByText(/please enter a valid email/i)).toBeNull();
  });
});
