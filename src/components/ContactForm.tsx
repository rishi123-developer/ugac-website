"use client";

import { useId, useState } from "react";
import { CheckCircle2, Loader2, AlertCircle, Send } from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/config/site";

interface Values {
  name: string;
  email: string;
  topic: string;
  message: string;
  website: string; // honeypot, must stay empty
}

type Errors = Partial<Record<keyof Values, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success"; via: "endpoint" | "mailto" }
  | { kind: "error"; message: string };

const topics = ["General enquiry", "Collaboration", "Careers", "Media", "Other"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!emailPattern.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 20) e.message = "Please write at least 20 characters.";
  if (v.message.length > 3000) e.message = "Please keep your message under 3,000 characters.";
  return e;
}

export function ContactForm() {
  const uid = useId();
  const { email: contactEmail, formEndpoint } = siteConfig.contact;
  const configured = Boolean(formEndpoint || contactEmail);

  const [values, setValues] = useState<Values>({ name: "", email: "", topic: topics[0], message: "", website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (key: keyof Values, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched[key]) setErrors(validate(next));
  };

  const blur = (key: keyof Values) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(values));
  };

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (status.kind === "sending") return;

    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(found).length > 0) {
      const first = (["name", "email", "message"] as const).find((k) => found[k]);
      if (first) document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    // Bots fill hidden fields. Pretend success, send nothing.
    if (values.website) {
      setStatus({ kind: "success", via: "endpoint" });
      return;
    }

    if (!configured) {
      setStatus({
        kind: "error",
        message: "The contact channel has not been connected yet. Please check back soon.",
      });
      return;
    }

    setStatus({ kind: "sending" });
    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      topic: values.topic,
      message: values.message.trim(),
    };

    try {
      if (formEndpoint) {
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        setStatus({ kind: "success", via: "endpoint" });
      } else {
        const subject = encodeURIComponent(`[${siteConfig.name}] ${payload.topic} from ${payload.name}`);
        const body = encodeURIComponent(`${payload.message}\n\n— ${payload.name} (${payload.email})`);
        window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
        setStatus({ kind: "success", via: "mailto" });
      }
      setValues({ name: "", email: "", topic: topics[0], message: "", website: "" });
      setTouched({});
    } catch {
      setStatus({
        kind: "error",
        message: "Something went wrong sending your message. Please try again in a moment.",
      });
    }
  }

  const fieldClass = (key: keyof Values) =>
    clsx(
      "w-full rounded-xl border bg-white/[0.03] px-4 py-3.5 text-[0.95rem] text-white placeholder:text-slate-500 transition-colors duration-300",
      "focus:border-gold/60 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-gold/20",
      errors[key] ? "border-red-400/70" : "border-white/10 hover:border-white/20",
    );

  if (status.kind === "success") {
    return (
      <div role="status" className="glass flex flex-col items-start gap-4 rounded-3xl p-8 sm:p-10">
        <CheckCircle2 aria-hidden="true" className="h-10 w-10 text-gold" />
        <h3 className="font-display text-3xl text-white">
          {status.via === "mailto" ? "Your email app is opening." : "Message sent."}
        </h3>
        <p className="text-slate-400">
          {status.via === "mailto"
            ? "Review the draft and press send in your email app to complete your message."
            : "Thank you for reaching out. We will get back to you as soon as we can."}
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="mt-2 text-sm text-gold underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="glass rounded-3xl p-6 sm:p-10" aria-label="Contact form">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={`${uid}-name`} label="Name" error={errors.name}>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => blur("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
            className={fieldClass("name")}
          />
        </Field>
        <Field id={`${uid}-email`} label="Email" error={errors.email}>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => blur("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            className={fieldClass("email")}
          />
        </Field>
      </div>

      <div className="mt-6">
        <Field id={`${uid}-topic`} label="Topic">
          <select
            id={`${uid}-topic`}
            name="topic"
            value={values.topic}
            onChange={(e) => set("topic", e.target.value)}
            className={clsx(fieldClass("topic"), "appearance-none")}
          >
            {topics.map((t) => (
              <option key={t} value={t} className="bg-ink-800">
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-6">
        <Field id={`${uid}-message`} label="Message" error={errors.message}>
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={6}
            placeholder="Tell us a little about what you have in mind…"
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            onBlur={() => blur("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${uid}-message-err` : undefined}
            className={clsx(fieldClass("message"), "resize-y")}
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => set("website", e.target.value)}
          />
        </label>
      </div>

      {status.kind === "error" && (
        <p role="alert" className="mt-6 flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          {status.message}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">We use your details only to reply to your message.</p>
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ink shadow-[0_10px_40px_-10px_rgba(213,189,124,0.55)] transition-all duration-300 hover:bg-gold-300 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status.kind === "sending" ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message
              <Send aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-200">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-2 text-xs text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
