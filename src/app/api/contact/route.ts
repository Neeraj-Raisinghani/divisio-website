import { NextResponse, after } from "next/server";
import { isValidPhoneNumber } from "libphonenumber-js";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { getClientIp, getLocationFromIp } from "@/lib/geo-server";
import { parseUserAgent } from "@/lib/user-agent";
import { sendEmail } from "@/lib/brevo";
import { buildAdminEmailHtml, buildUserEmailHtml } from "@/lib/email-templates";
import { ADMIN_NOTIFICATION_SENDER, AUTO_REPLY_SENDER, TEAM_INBOX } from "@/lib/email-senders";
import { escapeHtml } from "@/lib/escape-html";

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

  const location = await getLocationFromIp(ip);

  // The team notification is the only record of a message, so the visitor is
  // told it was sent only after Brevo accepts it.
  try {
    await sendEmail({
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
    });
  } catch (err) {
    console.error("Contact form notification failed:", err);
    return NextResponse.json({ error: "Message not sent." }, { status: 502 });
  }

  // The confirmation to the visitor is a courtesy, so it does not hold up the response.
  after(() =>
    sendEmail({
      sender: AUTO_REPLY_SENDER,
      to: [{ email, name }],
      replyTo: { email: TEAM_INBOX },
      subject: "Message received | Divisio!",
      htmlContent: buildUserEmailHtml({ safeFirstName: escapeHtml(firstName), safeMessage }),
    }).catch((err) => console.error("Contact form confirmation failed:", err)),
  );

  return NextResponse.json({ ok: true });
}
