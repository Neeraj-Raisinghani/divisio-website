const SCORE_THRESHOLD = Number(process.env.RECAPTCHA_SCORE_THRESHOLD ?? 0.5);

/** Verifies a reCAPTCHA v3 token against Google, requiring the expected action and a minimum score. */
export async function verifyRecaptcha(token: string, expectedAction: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return false;

  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    });
    const data = await res.json();
    if (!data.success || data.action !== expectedAction || data.score < SCORE_THRESHOLD) {
      console.error("reCAPTCHA verification failed:", JSON.stringify(data));
    }
    return data.success === true && data.action === expectedAction && data.score >= SCORE_THRESHOLD;
  } catch (err) {
    console.error("reCAPTCHA verification request failed:", err);
    return false;
  }
}
