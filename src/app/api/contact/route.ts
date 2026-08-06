// src/app/api/contact/route.ts
// Secure API endpoint for contact form submissions.
// Forwards the submission with a secret verification token to your Firebase Serverless Function
// (or directly to Brevo if BREVO_API_KEY is present on the server).

import { NextRequest, NextResponse } from "next/server";

interface ContactBody {
  name: string;
  email: string;
  message: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  let body: ContactBody;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const { name, email, message } = body;

  // Basic validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  if (message.trim().length < 10) {
    return NextResponse.json(
      { error: "Message is too short." },
      { status: 400 }
    );
  }

  const firebaseFunctionUrl = process.env.FIREBASE_FUNCTION_URL;
  const contactSecret = process.env.CONTACT_SECRET || "vimal-portfolio-secret-key";
  const brevoApiKey = process.env.BREVO_API_KEY;
  const adminEmail = process.env.CONTACT_EMAIL || "jvimal858@gmail.com";

  // ── 1. If Firebase Function URL is configured, forward with secret token ─────
  if (firebaseFunctionUrl) {
    try {
      const res = await fetch(firebaseFunctionUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-contact-secret": contactSecret,
        },
        body: JSON.stringify({ name, email, message, secret: contactSecret }),
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        console.error("[Firebase Function Contact Error]", errJson);
        throw new Error(errJson.error ?? "Firebase Function execution failed");
      }

      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[contact] Forwarding to Firebase Function failed:", err);
      return NextResponse.json(
        { error: "Failed to send message via Firebase Function. Please try again later." },
        { status: 500 }
      );
    }
  }

  // ── 2. Direct Brevo API fallback (if BREVO_API_KEY is configured on site) ────
  if (brevoApiKey) {
    try {
      const adminMailPayload = {
        sender: { name: `${name} (via Portfolio)`, email: adminEmail },
        replyTo: { name, email },
        to: [{ email: adminEmail, name: "Vimal Jain" }],
        subject: `[Portfolio Inquiry] New message from ${name}`,
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; color: #0f1417; background-color: #ffffff; border: 1px solid #e0e0e0; border-radius: 8px;">
            <h2 style="color: #059669; margin-top: 0;">New Contact Form Submission</h2>
            <p style="margin: 8px 0;"><strong>Sender Name:</strong> ${name}</p>
            <p style="margin: 8px 0;"><strong>Sender Email:</strong> <a href="mailto:${email}" style="color: #059669;">${email}</a></p>
            <hr style="border: 0; border-top: 1px solid #eeeeee; margin: 16px 0;" />
            <p style="margin: 8px 0;"><strong>Message:</strong></p>
            <div style="background-color: #f8f7f4; padding: 14px; border-radius: 6px; white-space: pre-wrap; font-size: 14px; line-height: 1.6; color: #111619;">${message}</div>
          </div>
        `,
      };

      const confirmationMailPayload = {
        sender: { name: "Vimal Jain", email: adminEmail },
        replyTo: { name: "Vimal Jain", email: adminEmail },
        to: [{ email: email, name: name }],
        subject: `Thank you for reaching out, ${name}! — Vimal Jain`,
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px; color: #0f1417; background-color: #ffffff; border: 1px solid #e0e0e0; border-radius: 8px;">
            <h2 style="color: #059669; margin-top: 0;">Thank you for contacting me, ${name}!</h2>
            <p style="font-size: 15px; line-height: 1.6;">Hi ${name},</p>
            <p style="font-size: 14px; line-height: 1.6;">I have received your message and appreciate you taking the time to connect. I will review your inquiry and get back to you as soon as possible.</p>
            <hr style="border: 0; border-top: 1px solid #eeeeee; margin: 16px 0;" />
            <p style="font-size: 13px; color: #666666; margin-bottom: 6px;"><strong>Copy of your submitted message:</strong></p>
            <blockquote style="background-color: #f8f7f4; padding: 12px; border-left: 4px solid #059669; margin: 0; font-size: 13px; color: #333333; white-space: pre-wrap;">${message}</blockquote>
            <br/>
            <p style="font-size: 14px; line-height: 1.5; margin-bottom: 0;">
              Best regards,<br/>
              <strong>Vimal Jain</strong><br/>
              <span style="color: #666666; font-size: 13px;">React • MERN • AI Developer</span><br/>
              <a href="https://github.com/vimalj0611" style="color: #059669; text-decoration: none; font-size: 13px;">GitHub</a> &nbsp;•&nbsp;
              <a href="https://in.linkedin.com/in/vimal-jain-dev/" style="color: #059669; text-decoration: none; font-size: 13px;">LinkedIn</a>
            </p>
          </div>
        `,
      };

      const [resAdmin, resConfirmation] = await Promise.all([
        fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            accept: "application/json",
            "api-key": brevoApiKey,
            "content-type": "application/json",
          },
          body: JSON.stringify(adminMailPayload),
        }),
        fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            accept: "application/json",
            "api-key": brevoApiKey,
            "content-type": "application/json",
          },
          body: JSON.stringify(confirmationMailPayload),
        }),
      ]);

      if (!resAdmin.ok || !resConfirmation.ok) {
        throw new Error("Failed to dispatch emails via Brevo API.");
      }

      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[contact] Brevo email dispatch failed:", err);
      return NextResponse.json(
        { error: "Failed to send message via email service. Please try again later." },
        { status: 500 }
      );
    }
  }

  // ── 3. Dev Mode Fallback (when neither Firebase URL nor Brevo key is set) ─────
  console.log("[contact] Dev mode — No Firebase URL / Brevo key set. Would dispatch 2 emails:");
  console.log("--> Mail 1 (Admin notification to " + adminEmail + "):", { from: email, name, message });
  console.log("--> Mail 2 (Auto-confirmation to " + email + "):", { to: email, name });

  return NextResponse.json({ ok: true });
}
