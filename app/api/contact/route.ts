import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isValidEmail(value: string): boolean {
  // pragmatic validation (frontend also validates)
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(req: Request) {
  try {
    const body: unknown = await req.json();
    const { name, phone, email, message } = (body ?? {}) as Partial<ContactPayload>;

    if (
      !isNonEmptyString(name) ||
      !isNonEmptyString(phone) ||
      !isNonEmptyString(email) ||
      !isNonEmptyString(message)
    ) {
      return NextResponse.json(
        { ok: false, message: "Invalid payload. Required: name, phone, email, message." },
        { status: 400 },
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, message: "Invalid email format." },
        { status: 400 },
      );
    }

    const SMTP_HOST = process.env.SMTP_HOST;
    const SMTP_PORT = process.env.SMTP_PORT;
    const SMTP_USER = process.env.SMTP_USER;
    const SMTP_PASS = process.env.SMTP_PASS;
    const EMAIL_CONTACT = process.env.EMAIL_CONTACT;

    if (
      !SMTP_HOST ||
      !SMTP_PORT ||
      !SMTP_USER ||
      !SMTP_PASS ||
      !EMAIL_CONTACT
    ) {
      return NextResponse.json(
        { ok: false, message: "Missing server email configuration." },
        { status: 500 },
      );
    }

    const port = Number(SMTP_PORT);
    if (!Number.isFinite(port) || port <= 0) {
      return NextResponse.json(
        { ok: false, message: "Invalid SMTP_PORT." },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465, // typical SMTPS
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    const subject = `[NTK SERVICES] Tư vấn mới từ ${name}`;
    const text = [
      `Tên: ${name}`,
      `SĐT: ${phone}`,
      `Email: ${email}`,
      "",
      "Nội dung:",
      message,
    ].join("\n");

    await transporter.sendMail({
      from: `"NTK Services Website" <${SMTP_USER}>`,
      to: EMAIL_CONTACT,
      replyTo: email,
      subject,
      text,
    });

    return NextResponse.json({ ok: true, message: "Email sent successfully." });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Failed to send email." },
      { status: 500 },
    );
  }
}

