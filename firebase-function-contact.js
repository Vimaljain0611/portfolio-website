// firebase-function-contact.js
// Firebase Cloud Function for Brevo Dual-Email Dispatch
// Keep your BREVO_API_KEY and CONTACT_SECRET stored safely inside Firebase Function environment!

const functions = require("firebase-functions");
const fetch = require("node-fetch");

exports.contactHandler = functions.https.onRequest(async (req, res) => {
  // CORS setup
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Headers", "Content-Type, x-contact-secret");

  if (req.method === "OPTIONS") {
    return res.status(204).send("");
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, message, secret: bodySecret } = req.body || {};

  // Secret Verification Token check from site
  const expectedSecret = process.env.CONTACT_SECRET || functions.config().contact?.secret || "vimal-portfolio-secret-key";
  const headerSecret = req.headers["x-contact-secret"] || bodySecret;

  if (expectedSecret && headerSecret !== expectedSecret) {
    console.error("Unauthorized contact request: secret token mismatch");
    return res.status(401).json({ error: "Unauthorized request" });
  }

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  // Internal Brevo API Key stored safely inside Firebase Function Environment / Secrets
  const brevoApiKey = process.env.BREVO_API_KEY || functions.config().brevo?.key;
  const adminEmail = process.env.CONTACT_EMAIL || "jvimal858@gmail.com";

  if (!brevoApiKey) {
    console.error("BREVO_API_KEY missing in Firebase Function configuration");
    return res.status(500).json({ error: "Email provider key not configured on server" });
  }

  try {
    // ── 1. Admin Notification Email ──────────────────────────────────────────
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

    // ── 2. Visitor Auto-Confirmation Email ───────────────────────────────────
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

    // Dispatch both emails in parallel
    const [resAdmin, resConfirm] = await Promise.all([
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

    if (!resAdmin.ok || !resConfirm.ok) {
      throw new Error("Failed to dispatch one or both emails via Brevo");
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Firebase Cloud Function Brevo error:", err);
    return res.status(500).json({ error: "Failed to process email dispatch." });
  }
});
