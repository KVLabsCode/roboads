"use client";

import { useEffect, useRef } from "react";
import Honeypot from "@/components/forms/Honeypot";
import { formValues, useFormSubmit } from "@/lib/useFormSubmit";

export default function ContactForm() {
  const { state, error, submit, sending } = useFormSubmit("/api/contact");
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state === "sent") statusRef.current?.focus();
  }, [state]);

  if (state === "sent") {
    return (
      <p ref={statusRef} tabIndex={-1} role="status" className="kv-form-status">
        Thanks. We&rsquo;ll get back to you soon.
      </p>
    );
  }

  return (
    <form
      className="kv-form-stack"
      onSubmit={(e) => {
        e.preventDefault();
        submit({ form: "contact", ...formValues(e.currentTarget) });
      }}
    >
      <Honeypot />
      <div className="kv-field">
        <label htmlFor="ct-name">Name</label>
        <input id="ct-name" name="name" type="text" required autoComplete="name" className="kv-input" />
      </div>
      <div className="kv-field">
        <label htmlFor="ct-email">Email</label>
        <input id="ct-email" name="email" type="email" required autoComplete="email" inputMode="email" className="kv-input" />
      </div>
      <div className="kv-field">
        <label htmlFor="ct-company">Company (optional)</label>
        <input id="ct-company" name="company" type="text" autoComplete="organization" className="kv-input" />
      </div>
      <div className="kv-field">
        <label htmlFor="ct-message">Message</label>
        <textarea id="ct-message" name="message" required rows={6} maxLength={4000} className="kv-input" />
      </div>
      {error && (
        <p className="kv-form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="kv-btn kv-btn-dark" disabled={sending}>
        {sending ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
