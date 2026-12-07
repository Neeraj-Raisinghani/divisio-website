import { NextResponse, after } from "next/server";
import { isValidPhoneNumber } from "libphonenumber-js";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { getClientIp, getLocationFromIp } from "@/lib/geo-server";
import { parseUserAgent } from "@/lib/user-agent";
import { sendEmail, emailShellAdmin, emailShellUser } from "@/lib/brevo";
import { ADMIN_NOTIFICATION_SENDER, AUTO_REPLY_SENDER, TEAM_INBOX } from "@/lib/email-senders";
import { escapeHtml } from "@/lib/escape-html";
import { enqueueFailedSubmission } from "@/lib/contact-queue-server";

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

type Meta = {
  submittedAtLocal?: string;
  timezone?: string;
  screen?: string;
  viewport?: string;
  language?: string;
  pageUrl?: string;
  referrer?: string;
};

export async function POST(req: Request) {
  const { name, email, phone, message, recaptchaToken, meta } = (await req.json()) as {
    name: string;
    email: string;
    phone: string;
    message: string;
    recaptchaToken: string;
    meta?: Meta;
  };

  if (!name || !email || !phone || !message || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }
  if (!isValidPhoneNumber(phone)) {
    return NextResponse.json({ error: "Invalid phone number." }, { status: 400 });
  }
  const ip = getClientIp(req);

  // This is the only lookup that gates the response — it decides whether the
  // submission is accepted at all. Everything else (IP geolocation, both
  // emails) is just enrichment for the notification email, so it's deferred
  // into after() below instead of sitting on the critical path.
  const isHuman = await verifyRecaptcha(recaptchaToken, "contact_form");

  if (!recaptchaToken || !isHuman) {
    return NextResponse.json({ error: "Verification failed." }, { status: 403 });
  }

  const userAgent = req.headers.get("user-agent");
  const { browser, os, device } = parseUserAgent(userAgent);

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br>");
  const firstName = name.split(" ")[0];

  // Validation and the bot check are done — respond right away. The emails
  // themselves don't need to finish before the visitor sees "Message sent";
  // after() keeps the serverless function alive just long enough to send them.
  after(async () => {
    try {
      const location = await getLocationFromIp(ip);
      await Promise.all([
        sendEmail({
          sender: ADMIN_NOTIFICATION_SENDER,
          to: [{ email: TEAM_INBOX }],
          replyTo: { email, name },
          subject: `New message from ${name} | Divisio contact form!`,
          htmlContent: emailShellAdmin(`
            <h2 style="margin: 0 0 16px;">New message</h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 6px 0; color: #888; width: 140px; vertical-align: top;">Name</td><td style="padding: 6px 0;">${safeName}</td></tr>
              <tr><td style="padding: 6px 0; color: #888; vertical-align: top;">Email</td><td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #1a1a1a;">${safeEmail}</a></td></tr>
              <tr><td style="padding: 6px 0; color: #888; vertical-align: top;">Phone</td><td style="padding: 6px 0;">${safePhone}</td></tr>
              <tr><td style="padding: 6px 0; color: #888; vertical-align: top;">Message</td><td style="padding: 6px 0; white-space: pre-wrap;">${safeMessage}</td></tr>
            </table>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <table style="width: 100%; border-collapse: collapse; font-size: 12px; color: #888;">
              <tr><td style="padding: 4px 0; width: 140px; vertical-align: top;">Submitted (UTC)</td><td style="padding: 4px 0;">${new Date().toISOString()}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">Submitted (local)</td><td style="padding: 4px 0;">${escapeHtml(meta?.submittedAtLocal ?? "Unknown")}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">Timezone</td><td style="padding: 4px 0;">${escapeHtml(meta?.timezone ?? "Unknown")}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">IP address</td><td style="padding: 4px 0;">${ip ?? "Unknown"}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">City</td><td style="padding: 4px 0;">${location?.city ?? "Unknown"}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">State</td><td style="padding: 4px 0;">${location?.region ?? "Unknown"}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">Country</td><td style="padding: 4px 0;">${location?.country ?? "Unknown"}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">Device</td><td style="padding: 4px 0;">${device} · ${os} · ${browser}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">Screen / viewport</td><td style="padding: 4px 0;">${escapeHtml(meta?.screen ?? "Unknown")} / ${escapeHtml(meta?.viewport ?? "Unknown")}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">Browser language</td><td style="padding: 4px 0;">${escapeHtml(meta?.language ?? "Unknown")}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">Page URL</td><td style="padding: 4px 0;">${escapeHtml(meta?.pageUrl ?? "Unknown")}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">Referrer</td><td style="padding: 4px 0;">${escapeHtml(meta?.referrer ?? "Direct")}</td></tr>
              <tr><td style="padding: 4px 0; vertical-align: top;">User agent</td><td style="padding: 4px 0; word-break: break-all;">${escapeHtml(userAgent ?? "Unknown")}</td></tr>
            </table>
          `),
        }),
        sendEmail({
          sender: AUTO_REPLY_SENDER,
          to: [{ email, name }],
          replyTo: { email: TEAM_INBOX },
          subject: "Message received | Divisio!",
          htmlContent: emailShellUser(`
            <h2 style="margin: 0 0 16px;">Thanks for reaching out, ${escapeHtml(firstName)}!</h2>
            <p style="color: #888; font-size: 13px; margin-bottom: 4px;">Your message:</p>
            <p style="white-space: pre-wrap; border-left: 2px solid #FF5E1F; padding-left: 12px; margin: 0 0 20px;">${safeMessage}</p>
            <p>A reply is coming within a day. Reply directly to this email if anything's urgent.</p>
            <p style="margin-top: 24px;">Talk soon,<br>The Divisio team</p>
          `),
        }),
      ]);
    } catch (err) {
      console.error("Contact form email send failed (background):", err);
      await enqueueFailedSubmission({ name, email, phone, message, reason: String(err) });
    }
  });

  return NextResponse.json({ ok: true });
}
