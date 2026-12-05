import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ApplicationPayload = {
  name: string;
  email: string;
  phone: string;
  skillArea: string;
  experience: string;
  availability: string;
  portfolio: string;
  about: string;
};

function isApplicationPayload(value: unknown): value is ApplicationPayload {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.name === "string" &&
    typeof v.email === "string" &&
    typeof v.phone === "string" &&
    typeof v.skillArea === "string" &&
    typeof v.experience === "string" &&
    typeof v.availability === "string" &&
    typeof v.portfolio === "string" &&
    typeof v.about === "string"
  );
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);

  if (!isApplicationPayload(body)) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  const { name, email, phone, skillArea, experience, availability, portfolio, about } = body;

  if (!name.trim() || !EMAIL_PATTERN.test(email.trim()) || !about.trim()) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const { TITAN_SMTP_USER, TITAN_SMTP_PASS, HR_EMAIL } = process.env;
  if (!TITAN_SMTP_USER || !TITAN_SMTP_PASS) {
    console.error("freelancer-apply: TITAN_SMTP_USER/TITAN_SMTP_PASS not configured.");
    return NextResponse.json({ error: "Email is not configured." }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: "smtpout.secureserver.net",
    port: 465,
    secure: true,
    auth: { user: TITAN_SMTP_USER, pass: TITAN_SMTP_PASS },
  });

  const bodyLines = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    `Phone: ${phone.trim() || "—"}`,
    `Primary skill area: ${skillArea}`,
    `Experience: ${experience}`,
    `Availability: ${availability}`,
    `Portfolio / LinkedIn / GitHub: ${portfolio.trim() || "—"}`,
    "",
    about.trim(),
  ];

  try {
    await transporter.sendMail({
      from: TITAN_SMTP_USER,
      to: HR_EMAIL || TITAN_SMTP_USER,
      replyTo: email.trim(),
      subject: `New freelancer application — ${name.trim()}`,
      text: bodyLines.join("\n"),
    });
  } catch (err) {
    console.error("freelancer-apply: failed to send mail", err);
    return NextResponse.json({ error: "Failed to send application." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
