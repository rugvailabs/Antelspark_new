"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowRight, Mail, CheckCircle2, AlertCircle } from "lucide-react";

const SKILL_AREAS = [
  "Software Development",
  "AI & Machine Learning",
  "Data Engineering & BI",
  "Cloud & DevOps",
  "UI/UX & Design",
  "Digital Marketing & SEO",
  "QA & Testing",
  "Project Management",
  "Other",
];

const EXPERIENCE_LEVELS = ["0–2 years", "3–5 years", "6–10 years", "10+ years"];

const AVAILABILITY_OPTIONS = ["Full-time", "Part-time", "Project-based / Contract"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"name" | "email" | "about", string>>;

export default function FreelancerContent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [skillArea, setSkillArea] = useState(SKILL_AREAS[0]);
  const [experience, setExperience] = useState(EXPERIENCE_LEVELS[0]);
  const [availability, setAvailability] = useState(AVAILABILITY_OPTIONS[0]);
  const [portfolio, setPortfolio] = useState("");
  const [about, setAbout] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "failed">("idle");
  const [mailtoHref, setMailtoHref] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors: Errors = {};
    if (!name.trim()) nextErrors.name = "Tell us your name.";
    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!about.trim()) nextErrors.about = "Tell us a little about your experience.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      skillArea,
      experience,
      availability,
      portfolio: portfolio.trim(),
      about: about.trim(),
    };

    // Fallback in case the server-side send fails — a pre-filled mailto
    // link the applicant can open themselves instead.
    const subject = `New freelancer application — ${payload.name}`;
    const bodyLines = [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      `Phone: ${payload.phone || "—"}`,
      `Primary skill area: ${payload.skillArea}`,
      `Experience: ${payload.experience}`,
      `Availability: ${payload.availability}`,
      `Portfolio / LinkedIn / GitHub: ${payload.portfolio || "—"}`,
      "",
      payload.about,
    ];
    setMailtoHref(`mailto:hr@antelspark.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`);

    setStatus("submitting");
    try {
      const res = await fetch("/api/freelancer-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setStatus(res.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setPhone("");
    setSkillArea(SKILL_AREAS[0]);
    setExperience(EXPERIENCE_LEVELS[0]);
    setAvailability(AVAILABILITY_OPTIONS[0]);
    setPortfolio("");
    setAbout("");
    setErrors({});
    setMailtoHref("");
    setStatus("idle");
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
            href="mailto:hr@antelspark.com"
            className="group inline-flex items-center gap-2.5 font-wi-display text-2xl font-extrabold lowercase text-wi-graphite transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange sm:text-3xl"
          >
            <Mail size={22} strokeWidth={1.75} className="shrink-0 text-wi-orange" />
            hr@antelspark.com
          </a>
          <p className="mt-6 max-w-[34ch] font-wi-body text-[14px] leading-relaxed text-wi-graphite/65">
            Prefer to email us directly? Reach out anytime at the address
            above — or fill in the form and it goes straight to our HR
            team.
          </p>
        </div>

        {/* form, or the result panel once it's been submitted */}
        {status === "sent" ? (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-5 border border-wi-graphite/20 bg-wi-stone px-8 py-10 sm:px-10"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-wi-orange/15 text-wi-orange">
              <CheckCircle2 size={22} strokeWidth={2} />
            </span>
            <h3 className="font-wi-display text-2xl font-extrabold uppercase leading-tight text-wi-graphite sm:text-3xl">
              Thanks for applying.
            </h3>
            <p className="max-w-[48ch] font-wi-body text-[14.5px] leading-relaxed text-wi-graphite/70">
              Your application has been sent to our HR team — we&rsquo;ll
              reach out soon if it&rsquo;s a fit.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-1 inline-flex items-center gap-2 font-wi-mono text-[11px] uppercase tracking-[0.1em] text-wi-graphite/60 transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
            >
              Submit another application
            </button>
          </motion.div>
        ) : status === "failed" ? (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start gap-5 border border-wi-orange-deep/40 bg-wi-stone px-8 py-10 sm:px-10"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-wi-orange-deep/15 text-wi-orange-deep">
              <AlertCircle size={22} strokeWidth={2} />
            </span>
            <h3 className="font-wi-display text-2xl font-extrabold uppercase leading-tight text-wi-graphite sm:text-3xl">
              That didn&rsquo;t send.
            </h3>
            <p className="max-w-[48ch] font-wi-body text-[14.5px] leading-relaxed text-wi-graphite/70">
              Something went wrong sending your application automatically.
              Try again, or open an email draft with everything already
              filled in.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="inline-flex items-center gap-2.5 rounded-[3px] bg-wi-orange px-6 py-3.5 font-wi-mono text-[12px] font-medium uppercase tracking-[0.08em] text-wi-graphite transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange focus-visible:ring-offset-2 focus-visible:ring-offset-wi-stone"
              >
                Try Again
              </button>
              <a
                href={mailtoHref}
                className="group inline-flex items-center gap-2 font-wi-mono text-[11px] uppercase tracking-[0.1em] text-wi-graphite/60 transition-colors hover:text-wi-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange"
              >
                Open Email Draft Instead
                <ArrowRight size={13} strokeWidth={2} className="transition-transform duration-150 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        ) : (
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
                placeholder="jane@email.com"
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Field label="Phone (optional)">
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
                className={inputClass(false)}
                placeholder="+1 555 000 0000"
              />
            </Field>
            <Field label="Portfolio / LinkedIn / GitHub (optional)">
              <input
                type="url"
                value={portfolio}
                onChange={(e) => setPortfolio(e.target.value)}
                className={inputClass(false)}
                placeholder="https://"
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <Field label="Primary Skill Area">
              <select
                value={skillArea}
                onChange={(e) => setSkillArea(e.target.value)}
                className={`${inputClass(false)} appearance-none`}
              >
                {SKILL_AREAS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Experience">
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className={`${inputClass(false)} appearance-none`}
              >
                {EXPERIENCE_LEVELS.map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Availability">
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className={`${inputClass(false)} appearance-none`}
              >
                {AVAILABILITY_OPTIONS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field label="Tell us about your experience" error={errors.about}>
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              rows={6}
              className={`${inputClass(!!errors.about)} resize-none`}
              placeholder="What have you worked on, and what kind of freelance work are you looking for?"
            />
          </Field>

          <div className="pt-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="group inline-flex items-center gap-2.5 rounded-[3px] bg-wi-orange px-8 py-4 font-wi-mono text-[12.5px] font-medium uppercase tracking-[0.08em] text-wi-graphite transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wi-orange focus-visible:ring-offset-2 focus-visible:ring-offset-wi-stone-paper disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {status === "submitting" ? "Sending…" : "Submit Application"}
              <ArrowRight size={15} strokeWidth={2} className="transition-transform duration-150 group-hover:translate-x-1" />
            </button>
          </div>
        </form>
        )}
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
  children: ReactNode;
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
