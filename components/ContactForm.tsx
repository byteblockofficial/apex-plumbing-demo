"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

function validate(data: FormData): Record<string, string> {
  const errs: Record<string, string> = {};
  const name = String(data.get("name") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();

  if (!name) errs.name = "Your name is required.";
  if (!phone) errs.phone = "A phone number is required so we can call you back.";
  else if (!/^[\d\s()+-]{7,20}$/.test(phone)) errs.phone = "Please enter a valid UK phone number.";
  if (!message) errs.message = "Please tell us what you need help with.";
  return errs;
}

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const errs = validate(data);

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setState("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });

      setState(res.ok ? "success" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div
        role="alert"
        className="bg-green-50 border border-green-200 rounded-lg p-6 text-center"
      >
        <p className="text-lg font-semibold text-green-800 mb-2">
          Message sent!
        </p>
        <p className="text-green-700">
          We&apos;ll get back to you within the hour during business hours.
          For emergencies, call us directly on{" "}
          <a href="tel:01610000000" className="font-semibold underline">
            0161 000 0000
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Contact enquiry form"
      className="space-y-5"
    >
      {state === "error" && (
        <div role="alert" className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800 text-sm">
          Something went wrong. Please try again or call us on{" "}
          <a href="tel:01610000000" className="underline font-semibold">0161 000 0000</a>.
        </div>
      )}

      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-[var(--color-text)] mb-1">
          Name <span aria-hidden="true" className="text-[var(--color-error)]">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-required="true"
          aria-describedby={errors.name ? "name-error" : undefined}
          aria-invalid={!!errors.name}
          className={`w-full rounded-md border px-4 py-3 text-[var(--color-text)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] ${
            errors.name ? "border-[var(--color-error)]" : "border-[var(--color-border)]"
          }`}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="mt-1 text-sm text-[var(--color-error)]">
            {errors.name}
          </p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-[var(--color-text)] mb-1">
          Phone number <span aria-hidden="true" className="text-[var(--color-error)]">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          aria-required="true"
          aria-describedby={errors.phone ? "phone-error" : "phone-hint"}
          aria-invalid={!!errors.phone}
          className={`w-full rounded-md border px-4 py-3 text-[var(--color-text)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] ${
            errors.phone ? "border-[var(--color-error)]" : "border-[var(--color-border)]"
          }`}
        />
        {!errors.phone && (
          <p id="phone-hint" className="mt-1 text-xs text-[var(--color-text-muted)]">
            So we can call you back
          </p>
        )}
        {errors.phone && (
          <p id="phone-error" role="alert" className="mt-1 text-sm text-[var(--color-error)]">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Email — optional */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[var(--color-text)] mb-1">
          Email address{" "}
          <span className="text-[var(--color-text-muted)] font-normal">(optional)</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className="w-full rounded-md border border-[var(--color-border)] px-4 py-3 text-[var(--color-text)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[var(--color-text)] mb-1">
          What do you need help with?{" "}
          <span aria-hidden="true" className="text-[var(--color-error)]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-required="true"
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={!!errors.message}
          className={`w-full rounded-md border px-4 py-3 text-[var(--color-text)] bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] resize-y ${
            errors.message ? "border-[var(--color-error)]" : "border-[var(--color-border)]"
          }`}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="mt-1 text-sm text-[var(--color-error)]">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={state === "submitting"}
        className="w-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold py-3.5 px-7 rounded-md min-h-[48px] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {state === "submitting" ? "Sending…" : "Send enquiry"}
      </button>

      <p className="text-xs text-[var(--color-text-muted)] text-center">
        By submitting this form you agree to us contacting you about your enquiry.
      </p>
    </form>
  );
}
