"use client";
import { useState, type FormEvent } from "react";
export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    setState("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setState("success");
    } catch {
      setState("error");
    }
  }
  return (
    <form
      onSubmit={submit}
      aria-busy={state === "sending"}
      id="enquiry"
      action="https://formspree.io/f/moewqjwy"
      method="POST"
    >
      <label htmlFor="name">Your name</label>
      <input
        autoComplete="name"
        id="name"
        name="name"
        maxLength={120}
        required
      />
      <label htmlFor="email">Email</label>
      <input
        autoComplete="email"
        id="email"
        name="email"
        maxLength={254}
        required
        type="email"
      />
      <label htmlFor="business">Business name (optional)</label>
      <input
        autoComplete="organization"
        id="business"
        name="business"
        maxLength={200}
      />
      <label htmlFor="problem">What would you like to improve?</label>
      <textarea
        id="problem"
        name="message"
        maxLength={5000}
        placeholder="I spend Friday afternoons checking which Xero invoices are overdue…"
        required
      ></textarea>
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        hidden
      />
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      <p>
        <small>
          Your details will only be used to respond to your enquiry.
        </small>
      </p>
      <div
        role="status"
        className={state === "error" ? "form-error" : undefined}
      >
        {state === "success"
          ? "Thanks for getting in touch! I’ll be in touch soon."
          : state === "error"
            ? "I couldn’t send your enquiry. Your details are still here — please try again."
            : null}
      </div>
    </form>
  );
}
