type Sender = { name: string; email: string };
type Recipient = { name?: string; email: string };

type SendEmailArgs = {
  sender: Sender;
  to: Recipient[];
  replyTo?: Recipient;
  subject: string;
  htmlContent: string;
};

const MAX_ATTEMPTS = 3;
const BASE_DELAY_MS = 500;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Sends one transactional email via Brevo's API, retrying with exponential
 * backoff on transient failures (network errors, 429, 5xx). A 4xx other than
 * 429 means the request itself is bad (bad sender, invalid payload) — retrying
 * won't fix that, so it fails fast instead of wasting attempts.
 */
export async function sendEmail({ sender, to, replyTo, subject, htmlContent }: SendEmailArgs) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) throw new Error("BREVO_API_KEY is not set.");

  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "api-key": apiKey,
        },
        body: JSON.stringify({ sender, to, replyTo, subject, htmlContent }),
      });

      if (res.ok) return;

      const body = await res.text();
      const retryable = res.status === 429 || res.status >= 500;
      lastError = new Error(`Brevo send failed (${res.status}): ${body}`);
      if (!retryable) throw lastError;
    } catch (err) {
      lastError = err;
    }

    if (attempt < MAX_ATTEMPTS) {
      await sleep(BASE_DELAY_MS * 2 ** (attempt - 1));
    }
  }

  throw lastError;
}

const FOOTER = `
  <div style="padding: 16px 0; border-top: 1px solid #eee; color: #888; font-size: 12px;">
    Divisio · <a href="https://neerajraisinghani.com" style="color: #888;">neerajraisinghani.com</a> ·
    <a href="https://www.linkedin.com/in/neeraj-raisinghani/" style="color: #888;">LinkedIn</a>
  </div>
`;

/** Internal dossier style — dark header bar, for the admin notification. */
export function emailShellAdmin(bodyHtml: string): string {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a1a;">
      <div style="padding: 20px 24px; background: #15120f; border-radius: 8px 8px 0 0;">
        <span style="font-size: 18px; font-weight: 700; letter-spacing: -0.01em; color: #fff;">Divisio</span>
        <span style="font-size: 12px; color: #999; margin-left: 8px;">contact form</span>
      </div>
      <div style="padding: 24px; border: 1px solid #eee; border-top: none;">
        ${bodyHtml}
      </div>
      ${FOOTER}
    </div>
  `;
}

/** Friendlier, lighter style with no header bar — for the visitor-facing auto-reply. */
export function emailShellUser(bodyHtml: string): string {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Inter, Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a1a;">
      <div style="padding: 24px 0 16px; border-bottom: 2px solid #FF5E1F;">
        <span style="font-size: 20px; font-weight: 700; letter-spacing: -0.01em;">Divisio</span>
      </div>
      <div style="padding: 24px 0;">
        ${bodyHtml}
      </div>
      ${FOOTER}
    </div>
  `;
}
