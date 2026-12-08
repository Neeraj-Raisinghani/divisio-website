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
