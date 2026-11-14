// src/app/api/contact/route.ts
// ─────────────────────────────────────────────────────────────────────────────
// Portfolio contact form — calls Brevo directly (no Firebase Cloud Functions).
// Sends two professional HTML emails in parallel:
//   1. Admin notification (you) — rich dark-theme card with reply button
//   2. Visitor confirmation — branded light-theme email with your signature
//
// Required env vars:
//   BREVO_API_KEY  — from app.brevo.com → Settings → API Keys
//   CONTACT_EMAIL  — your email (default: jvimal858@gmail.com)
// ─────────────────────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server";

interface ContactBody {
  name: string;
  email: string;
  message: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatIST(date = new Date()): string {
  return (
    date.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }) + " IST"
  );
}

function buildAdminEmail(name: string, email: string, message: string, adminEmail: string): object {
  const receivedAt = formatIST();
  return {
    sender: { name: "Portfolio Contact Form", email: adminEmail },
    replyTo: { name, email },
    to: [{ email: adminEmail, name: "Vimal Jain" }],
    subject: `📬 New Inquiry from ${name} — Portfolio`,
    htmlContent: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>New Portfolio Inquiry</title>
</head>
<body style="margin:0;padding:20px;background:#0a0a0a;font-family:'Segoe UI',Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#111111;border-radius:14px;overflow:hidden;border:1px solid #1e1e1e;box-shadow:0 4px 32px rgba(0,0,0,0.6);">

    <!-- Gradient Header -->
    <div style="background:linear-gradient(135deg,#059669 0%,#0284c7 100%);padding:28px 32px 24px;">
      <p style="color:rgba(255,255,255,0.65);font-family:monospace;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;margin:0 0 6px 0;">portfolio.vimaljain.dev</p>
      <h1 style="color:#ffffff;margin:0;font-size:22px;font-weight:700;letter-spacing:-0.3px;">📬 New Inquiry Received</h1>
    </div>

    <!-- Sender Info Cards -->
    <div style="padding:24px 32px 0;">
      <table style="width:100%;border-collapse:separate;border-spacing:0 10px;">
        <tr>
          <td style="background:#1a1a1a;border-radius:8px;padding:14px 18px;vertical-align:top;width:48%;">
            <p style="color:#6b7280;font-size:10px;text-transform:uppercase;letter-spacing:1.5px;margin:0 0 5px 0;font-family:monospace;">From</p>
            <p style="color:#f9fafb;font-size:15px;font-weight:600;margin:0;">${name}</p>
          </td>
          <td style="width:4%;"></td>
          <td style="background:#1a1a1a;border-radius:8px;padding:14px 18px;vertical-align:top;width:48%;">
            <p style="color:#6b7280;font-size:10px;text-transform:uppercase;letter-spacing:1.5px;margin:0 0 5px 0;font-family:monospace;">Email</p>
            <a href="mailto:${email}" style="color:#34d399;font-size:14px;font-weight:600;text-decoration:none;word-break:break-all;">${email}</a>
          </td>
        </tr>
        <tr>
          <td colspan="3" style="background:#1a1a1a;border-radius:8px;padding:14px 18px;">
            <p style="color:#6b7280;font-size:10px;text-transform:uppercase;letter-spacing:1.5px;margin:0 0 5px 0;font-family:monospace;">Received At</p>
            <p style="color:#f9fafb;font-size:14px;font-weight:500;margin:0;">${receivedAt}</p>
          </td>
        </tr>
      </table>
    </div>

    <!-- Message -->
    <div style="padding:16px 32px 24px;">
      <p style="color:#6b7280;font-size:10px;text-transform:uppercase;letter-spacing:1.5px;margin:0 0 10px 0;font-family:monospace;">Message</p>
      <div style="background:#1a1a1a;border-left:3px solid #059669;border-radius:0 10px 10px 0;padding:18px 22px;white-space:pre-wrap;color:#d1d5db;font-size:14px;line-height:1.8;">${message}</div>
    </div>

    <!-- Reply CTA -->
    <div style="padding:0 32px 28px;text-align:center;">
      <a href="mailto:${email}?subject=Re%3A%20Your%20Portfolio%20Inquiry"
         style="display:inline-block;background:linear-gradient(135deg,#059669,#0284c7);color:#ffffff;text-decoration:none;padding:13px 36px;border-radius:8px;font-size:14px;font-weight:700;letter-spacing:0.5px;">
        ↩&nbsp;&nbsp;Reply to ${name}
      </a>
    </div>

    <!-- Footer -->
    <div style="border-top:1px solid #1e1e1e;padding:14px 32px;background:#0d0d0d;text-align:center;">
      <p style="color:#3a3a3a;font-size:11px;margin:0;">Sent automatically from your portfolio contact form.</p>
    </div>
  </div>
</body>
</html>`,
  };
}

function buildConfirmationEmail(name: string, email: string, message: string, adminEmail: string): object {
  return {
    sender: { name: "Vimal Jain", email: adminEmail },
    replyTo: { name: "Vimal Jain", email: adminEmail },
    to: [{ email, name }],
    subject: `Got your message, ${name}! I'll be in touch soon — Vimal Jain`,
    htmlContent: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Message Received — Vimal Jain</title>
</head>
<body style="margin:0;padding:20px;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;box-shadow:0 2px 16px rgba(0,0,0,0.06);">

    <!-- Gradient Header -->
    <div style="background:linear-gradient(135deg,#059669 0%,#0284c7 100%);padding:32px;">
      <p style="color:rgba(255,255,255,0.75);font-family:monospace;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;margin:0 0 8px 0;">Vimal Jain · Portfolio</p>
      <h1 style="color:#ffffff;margin:0;font-size:24px;font-weight:700;letter-spacing:-0.5px;">Hey ${name}, message received! 👋</h1>
    </div>

    <!-- Body -->
    <div style="padding:32px;">
      <p style="color:#374151;font-size:15px;line-height:1.8;margin:0 0 14px 0;">Hi <strong>${name}</strong>,</p>
      <p style="color:#374151;font-size:15px;line-height:1.8;margin:0 0 14px 0;">
        Thanks for reaching out! I've received your message and truly appreciate you taking the time to connect.
        I personally review every inquiry and will get back to you within
        <strong style="color:#059669;">24–48 hours</strong>.
      </p>
      <p style="color:#374151;font-size:15px;line-height:1.8;margin:0 0 28px 0;">
        In the meantime, feel free to explore my projects on GitHub or connect with me on LinkedIn.
      </p>

      <!-- Message Copy -->
      <div style="background:#f9fafb;border-left:4px solid #059669;border-radius:0 10px 10px 0;padding:18px 22px;margin-bottom:32px;">
        <p style="color:#9ca3af;font-size:10px;text-transform:uppercase;letter-spacing:1.5px;margin:0 0 10px 0;font-family:monospace;">📋 Your Message</p>
        <p style="color:#374151;font-size:14px;line-height:1.8;margin:0;white-space:pre-wrap;">${message}</p>
      </div>

      <!-- Signature -->
      <div style="border-top:1px solid #e5e7eb;padding-top:24px;">
        <p style="color:#6b7280;font-size:14px;margin:0 0 4px 0;">Best regards,</p>
        <p style="color:#111827;font-size:20px;font-weight:800;margin:0 0 2px 0;letter-spacing:-0.5px;">Vimal Jain</p>
        <p style="color:#6b7280;font-size:13px;margin:0 0 20px 0;">Full-Stack Software Engineer · Node.js · MERN · AI &nbsp;|&nbsp; Surat, Gujarat, India</p>
        <div>
          <a href="https://github.com/Vimaljain0611"
             style="display:inline-block;background:#111827;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:7px;font-size:12px;font-weight:700;margin-right:10px;">
            ⌨&nbsp;GitHub
          </a>
          <a href="https://www.linkedin.com/in/vimal-jain-dev/"
             style="display:inline-block;background:#0a66c2;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:7px;font-size:12px;font-weight:700;margin-right:10px;">
            in&nbsp;LinkedIn
          </a>
          <a href="mailto:jvimal858@gmail.com"
             style="display:inline-block;background:#ea4335;color:#ffffff;text-decoration:none;padding:9px 18px;border-radius:7px;font-size:12px;font-weight:700;">
            ✉&nbsp;Email
          </a>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:16px 32px;text-align:center;">
      <p style="color:#9ca3af;font-size:12px;margin:0;">
        You're receiving this because you submitted the contact form at
        <a href="https://vimaljain.dev" style="color:#059669;text-decoration:none;">vimaljain.dev</a>
      </p>
    </div>
  </div>
</body>
</html>`,
  };
}

// ─── Route Handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  let body: ContactBody;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const { name, email, message } = body;

  // ── Validation ─────────────────────────────────────────────────────────────
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { error: "Name, email, and message are required fields." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.trim().length < 10) {
    return NextResponse.json(
      { error: "Message must be at least 10 characters long." },
      { status: 400 }
    );
  }

  const brevoApiKey = process.env.BREVO_API_KEY;
  const adminEmail = process.env.CONTACT_EMAIL || "jvimal858@gmail.com";

  // ── Dev mode (no API key configured) ──────────────────────────────────────
  if (!brevoApiKey) {
    console.log("[contact] Dev mode — BREVO_API_KEY not set. Would send:");
    console.log("  → Admin notification to:", adminEmail);
    console.log("  → Confirmation to:", email, "from:", name);
    return NextResponse.json({ ok: true });
  }

  // ── Send via Brevo API ─────────────────────────────────────────────────────
  try {
    const [resAdmin, resConfirm] = await Promise.all([
      fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": brevoApiKey,
          "content-type": "application/json",
        },
        body: JSON.stringify(buildAdminEmail(name, email, message, adminEmail)),
      }),
      fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": brevoApiKey,
          "content-type": "application/json",
        },
        body: JSON.stringify(buildConfirmationEmail(name, email, message, adminEmail)),
      }),
    ]);

    if (!resAdmin.ok || !resConfirm.ok) {
      const errText = await resAdmin.text().catch(() => "");
      console.error("[contact] Brevo error:", errText);
      throw new Error("Brevo API rejected the request: " + errText);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Email dispatch failed:", err);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}
