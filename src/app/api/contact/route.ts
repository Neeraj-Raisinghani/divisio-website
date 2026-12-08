import { NextResponse, after } from "next/server";
import { isValidPhoneNumber } from "libphonenumber-js";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { getClientIp, getLocationFromIp } from "@/lib/geo-server";
import { parseUserAgent } from "@/lib/user-agent";
import { sendEmail } from "@/lib/brevo";
import { buildAdminEmailHtml, buildUserEmailHtml } from "@/lib/email-templates";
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
          htmlContent: buildAdminEmailHtml({
            safeName,
            safeEmail,
            safePhone,
            safeMessage,
            submittedAtUtc: new Date().toISOString(),
            submittedAtLocal: escapeHtml(meta?.submittedAtLocal ?? "Unknown"),
            timezone: escapeHtml(meta?.timezone ?? "Unknown"),
            ip: ip ?? "Unknown",
            city: location?.city ?? "Unknown",
            state: location?.region ?? "Unknown",
            country: location?.country ?? "Unknown",
            postal: location?.postal ?? "Unknown",
            mapLink:
              location?.latitude != null && location?.longitude != null
                ? `https://www.google.com/maps?q=${location.latitude},${location.longitude}`
                : "#",
            isp: escapeHtml(location?.isp ?? "Unknown"),
            device: `${device} · ${os} · ${browser}`,
            screen: escapeHtml(meta?.screen ?? "Unknown"),
            viewport: escapeHtml(meta?.viewport ?? "Unknown"),
            language: escapeHtml(meta?.language ?? "Unknown"),
            pageUrl: escapeHtml(meta?.pageUrl ?? "Unknown"),
            referrer: escapeHtml(meta?.referrer ?? "Direct"),
            userAgent: escapeHtml(userAgent ?? "Unknown"),
          }),
        }),
        sendEmail({
          sender: AUTO_REPLY_SENDER,
          to: [{ email, name }],
          replyTo: { email: TEAM_INBOX },
          subject: "Message received | Divisio!",
          htmlContent: buildUserEmailHtml({ safeFirstName: escapeHtml(firstName), safeMessage }),
        }),
      ]);
    } catch (err) {
      console.error("Contact form email send failed (background):", err);
      await enqueueFailedSubmission({ name, email, phone, message, reason: String(err) });
    }
  });

  return NextResponse.json({ ok: true });
}
