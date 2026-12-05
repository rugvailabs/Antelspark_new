"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Mail, CheckCircle2 } from "lucide-react";

const PROJECT_TYPES = [
  "Development",
  "AI & Technology",
  "Digital & Design",
  "Business Solutions",
  "Not sure yet",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactContent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors: Errors = {};
    if (!name.trim()) nextErrors.name = "Tell us your name.";
    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!message.trim()) nextErrors.message = "Tell us a little about the project.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = `New project enquiry — ${name.trim()}`;
    const bodyLines = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Company: ${company.trim() || "—"}`,
      `Interested in: ${projectType}`,
      "",
      message.trim(),
    ];
    const mailto = `mailto:hello@antelspark.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    setSent(true);
    window.location.href = mailto;
  }

  return (
    <section className="wi-noise relative bg-wi-stone-paper px-6 py-24 text-wi-graphite sm:px-10 sm:py-32">
      <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 gap-16 sm:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] sm:gap-10">
        {/* direct contact rail */}
        <div className="sm:sticky sm:top-28 sm:self-start">
          <p className="mb-5 flex items-center gap-2.5 font-wi-mono text-[11px] uppercase tracking-[0.2em] text-wi-orange">
            <span className="inline-block h-1.5 w-1.5 bg-wi-orange" />
            Direct
          </p>
          <a
            href="mailto:hello@antelspark.com"
            className="group inline-flex items-center gap-2.5 font-wi-display text-2xl font-extrabold lowercase text-wi-graphite transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange sm:text-3xl"
          >
            <Mail size={22} strokeWidth={1.75} className="shrink-0 text-wi-orange" />
            hello@antelspark.com
            <ArrowUpRight size={18} strokeWidth={2} className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <p className="mt-6 max-w-[34ch] font-wi-body text-[14px] leading-relaxed text-wi-graphite/65">
            Prefer the form? Fill it in and we&rsquo;ll open a message addressed
            to our team with everything attached — nothing is sent without
            you reviewing it first in your own email client.
          </p>
        </div>

        {/* form */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Field label="Name" error={errors.name}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className={inputClass(!!errors.name)}
                placeholder="Jane Doe"
              />
            </Field>
            <Field label="Email" error={errors.email}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className={inputClass(!!errors.email)}
                placeholder="jane@company.com"
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Field label="Company (optional)">
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                autoComplete="organization"
                className={inputClass(false)}
                placeholder="Company name"
              />
            </Field>
            <Field label="What are you looking for?">
              <select
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className={`${inputClass(false)} appearance-none`}
              >
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Tell us about the project" error={errors.message}>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className={`${inputClass(!!errors.message)} resize-none`}
              placeholder="What are you trying to solve?"
            />
          </Field>

          <div className="flex flex-col items-start gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="group inline-flex items-center gap-2.5 rounded-[3px] bg-wi-orange px-8 py-4 font-wi-mono text-[12.5px] font-medium uppercase tracking-[0.08em] text-wi-graphite transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange focus-visible:ring-offset-2 focus-visible:ring-offset-wi-stone-paper"
            >
              Send Message
              <ArrowRight size={15} strokeWidth={2} className="transition-transform duration-150 group-hover:translate-x-1" />
            </button>

            {sent ? (
              <p className="flex items-center gap-2 font-wi-mono text-[11px] uppercase tracking-[0.1em] text-wi-olive">
                <CheckCircle2 size={15} strokeWidth={2} />
                Opening your email client…
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-[3px] border bg-transparent px-4 py-3 font-wi-body text-[14.5px] text-wi-graphite placeholder:text-wi-graphite/40 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-wi-orange [color-scheme:light] ${
    hasError ? "border-wi-orange-deep" : "border-wi-steel-line"
  }`;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-wi-mono text-[10px] uppercase tracking-[0.14em] text-wi-steel">
        {label}
      </span>
      {children}
      {error ? (
        <span className="font-wi-mono text-[10.5px] text-wi-orange-deep">{error}</span>
      ) : null}
    </label>
  );
}
