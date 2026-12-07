"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Script from "next/script";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import PhoneInput, { isValidPhoneNumber, getCountryCallingCode, type Country } from "react-phone-number-input";
import { wrap, heroSection } from "@/lib/styles";
import Button from "@/components/Button";
import { prefetchCountry } from "@/lib/geo";
import { enqueueSubmission, peekQueue, removeFromQueue } from "@/lib/contact-queue";

gsap.registerPlugin(useGSAP);

// Note: metadata cannot be exported from a "use client" component.
// Move to a layout.tsx or a server wrapper if per-page metadata is needed here.
// react-phone-number-input's CSS is imported globally in globals.css — importing
// it here (in a non-root client file) is unreliable under Next's App Router.

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

type CountrySelectProps = {
  value?: string;
  onChange: (value: string | undefined) => void;
  options: { value?: string; label: string; divider?: boolean }[];
  iconComponent: React.ComponentType<{ country?: string; label?: string }>;
};

function CountrySelect({ value, onChange, options, iconComponent: Icon }: CountrySelectProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch("");
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // Scroll the selected country into view within the list only, never the page.
  useLayoutEffect(() => {
    if (!open || !listRef.current || !selectedRef.current) return;
    const list = listRef.current;
    const el = selectedRef.current;
    list.scrollTop = el.offsetTop - list.clientHeight / 2 + el.clientHeight / 2;
  }, [open]);

  const current = options.find((o) => o.value === value);
  const countries = options.filter((o) => o.value && !o.divider);
  const filtered = countries.filter((o) => o.label.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="ct-code-select" ref={ref}>
      <button type="button" className="ct-code-trigger" onClick={() => setOpen((v) => !v)} aria-haspopup="listbox" aria-expanded={open}>
        <span className="ct-code-trigger-code">{current?.value ? `+${getCountryCallingCode(current.value as Country)}` : ""}</span>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className="ct-code-panel" role="listbox">
          <input autoFocus value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search country..." className="ct-code-search" />
          <div className="ct-code-list" ref={listRef}>
            {filtered.map((o) => (
              <button
                type="button"
                key={o.value}
                ref={o.value === value ? selectedRef : undefined}
                role="option"
                aria-selected={o.value === value}
                className={`ct-code-option${o.value === value ? " ct-code-option-active" : ""}`}
                onClick={() => { onChange(o.value); setOpen(false); setSearch(""); }}
              >
                {o.value && <Icon country={o.value} label={o.label} />}
                <span className="ct-code-option-label">{o.label}</span>
                {o.value && <span className="ct-code-option-dial">+{getCountryCallingCode(o.value as Country)}</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const CHANNELS = [
  {
    label: "Email",
    value: "divisio@neerajraisinghani.com",
    href: "mailto:divisio@neerajraisinghani.com",
    icon: (
      <path d="M2 4h14v11H2V4Zm0 0 7 6 7-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/neeraj-raisinghani",
    href: "https://www.linkedin.com/in/neeraj-raisinghani/",
    icon: (
      <>
        <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" fill="none" />
        <path d="M6 7.5v5M6 5.5v.01M9.5 12.5V9.3c0-.95.7-1.6 1.6-1.6s1.4.65 1.4 1.6v3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </>
    ),
  },
  {
    label: "Website",
    value: "neerajraisinghani.com",
    href: "https://neerajraisinghani.com",
    icon: (
      <>
        <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.4" fill="none" />
        <path d="M2 9h14M9 2c2 2.2 2 11.8 0 14M9 2c-2 2.2-2 11.8 0 14" stroke="currentColor" strokeWidth="1.4" fill="none" />
      </>
    ),
  },
];

type FieldErrors = { name?: string; email?: string; phone?: string; message?: string };

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const sentRef = useRef<HTMLDivElement>(null);
  const sentMarkRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!sent) return;
      gsap.set(sentRef.current, { opacity: 0, y: 10 });
      gsap.set(sentMarkRef.current, { scale: 0 });
      gsap.to(sentRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" });
      gsap.to(sentMarkRef.current, { scale: 1, duration: 0.5, delay: 0.1, ease: "back.out(2.5)" });
    },
    { dependencies: [sent], scope: sentRef }
  );
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [phone, setPhone] = useState<string | undefined>();
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [defaultCountry, setDefaultCountry] = useState<Country>("IN");
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    prefetchCountry().then((code) => {
      if (code) setDefaultCountry(code as Country);
    });
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  }

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) next.email = "An email address is required.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (!phone) next.phone = "A phone number is required.";
    else if (!isValidPhoneNumber(phone)) next.phone = "Enter a valid phone number.";
    if (!form.message.trim()) next.message = "A message is required.";
    return next;
  }

  async function getFreshRecaptchaToken(): Promise<string> {
    if (!RECAPTCHA_SITE_KEY || !window.grecaptcha) {
      throw new Error("Spam protection failed to load. Please refresh and try again.");
    }
    return new Promise<string>((resolve, reject) => {
      window.grecaptcha!.ready(() => {
        window.grecaptcha!
          .execute(RECAPTCHA_SITE_KEY, { action: "contact_form" })
          .then(resolve)
          .catch(reject);
      });
    });
  }

  // One attempt: a fresh token every time, since reCAPTCHA tokens are single-use
  // and expire after ~2 minutes — reusing one across retries would just fail.
  async function attemptSubmit(fields: { name: string; email: string; phone: string; message: string }): Promise<Response> {
    const recaptchaToken = await getFreshRecaptchaToken();
    const meta = {
      submittedAtLocal: new Date().toLocaleString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      screen: `${window.screen.width}x${window.screen.height}`,
      viewport: `${window.innerWidth}x${window.innerHeight}`,
      language: navigator.language,
      pageUrl: window.location.href,
      referrer: document.referrer || "Direct",
    };
    return fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, recaptchaToken, meta }),
    });
  }

  // Retries a submission a few times in the foreground, then — if still failing —
  // hands it off to the durable localStorage queue instead of giving up outright.
  async function submitWithRetries(fields: { name: string; email: string; phone: string; message: string }): Promise<boolean> {
    const MAX_ATTEMPTS = 3;
    let res: Response | undefined;
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      try {
        res = await attemptSubmit(fields);
        // 4xx means the server rejected this request itself (bad input, failed
        // bot check) — retrying the exact same submission won't change that.
        if (res.ok || (res.status >= 400 && res.status < 500)) break;
      } catch {
        res = undefined;
      }
      if (attempt < MAX_ATTEMPTS) await new Promise((r) => setTimeout(r, 600 * attempt));
    }
    return !!res?.ok;
  }

  // Flushes anything sitting in the durable queue (from a previous failed visit).
  // Silent either way — success removes it, failure just leaves it for next time.
  async function flushQueue() {
    for (const item of peekQueue()) {
      const ok = await submitWithRetries(item);
      if (ok) removeFromQueue(item.id);
    }
  }

  useEffect(() => {
    flushQueue();
    const interval = setInterval(flushQueue, 60_000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    const fields = { ...form, phone: phone ?? "" };
    const ok = await submitWithRetries(fields);

    // The visitor never sees a failure state here. If every foreground retry
    // failed, the submission is queued durably instead of lost — flushQueue()
    // keeps trying it quietly on this and future visits.
    if (!ok) {
      enqueueSubmission(fields);
      console.error("Contact form submission failed after retries — queued for background retry.");
    }

    setSubmitting(false);
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: "", email: "", message: "" });
      setPhone(undefined);
    }, 4000);
  }

  return (
    <>
      {RECAPTCHA_SITE_KEY && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`}
          strategy="afterInteractive"
        />
      )}
      <section style={heroSection}>
        <div style={{ ...wrap, textAlign: "center" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(34px, 5vw, 58px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.06, marginBottom: "var(--spacing-10)" }}>
            What&apos;s not <span style={{ color: "var(--brand)" }}>working</span>?
          </h1>
          <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", maxWidth: 440, lineHeight: 1.7, margin: "0 auto" }}>
            Bug, feature idea, or just saying hi. One message, no ticket number, no forms within forms.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 var(--spacing-12) var(--section-spacing)" }}>
        <div style={wrap}>
          <div className="ct-box">
            <div className="ct-split-left">
              <h2 className="ct-left-heading">Pick a channel</h2>
              <p className="ct-left-sub">Same inbox either way, read by the same person. Use whichever one you already have open and skip the form entirely if you&apos;d rather.</p>
              <div className="ct-channels-col">
                {CHANNELS.map((c) => (
                  <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined} className="ct-channel-item">
                    <span className="ct-channel-icon">
                      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                        {c.icon}
                      </svg>
                    </span>
                    <div>
                      <div className="ct-channel-label">{c.label}</div>
                      <div className="ct-channel-value">{c.value}</div>
                    </div>
                  </a>
                ))}
              </div>
              <div className="ct-reply-stat">
                <div className="ct-reply-value">&lt; 1 day</div>
                <div className="ct-reply-label">Typical reply time, any channel</div>
              </div>
            </div>

            <div className="ct-split-right">
              {sent ? (
                <div className="ct-sent" ref={sentRef}>
                  <span className="ct-sent-mark" aria-hidden="true" ref={sentMarkRef}>✓</span>
                  <div>
                    <div className="ct-sent-title">Message sent.</div>
                    <p className="ct-sent-sub">A reply is coming within a day, at the email you gave.</p>
                  </div>
                </div>
              ) : (
                <>
                  <form onSubmit={handleSubmit} noValidate className="ct-form">
                    <div className="ct-grid-2">
                      <div className="ct-field-group">
                        <div className={`ct-m3-field${errors.name ? " ct-m3-field-error" : ""}`}>
                          <input id="ct-name" name="name" value={form.name} onChange={handleChange} placeholder=" " className="ct-field" aria-invalid={!!errors.name} />
                          <label className="ct-m3-label" htmlFor="ct-name">Name</label>
                        </div>
                        {errors.name && <p className="ct-error-text">{errors.name}</p>}
                      </div>

                      <div className="ct-field-group">
                        <div className={`ct-m3-field${errors.email ? " ct-m3-field-error" : ""}`}>
                          <input
                            id="ct-email"
                            name="email"
                            type="email"
                            pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                            title="Please enter a valid email address."
                            value={form.email}
                            onChange={handleChange}
                            placeholder=" "
                            className="ct-field"
                            aria-invalid={!!errors.email}
                          />
                          <label className="ct-m3-label" htmlFor="ct-email">Email</label>
                        </div>
                        {errors.email && <p className="ct-error-text">{errors.email}</p>}
                      </div>

                      <div className="ct-field-group ct-field-group-phone">
                        <div className={`ct-m3-field ct-m3-field-phone${phone || phoneFocused ? " ct-m3-field-filled" : ""}${errors.phone ? " ct-m3-field-error" : ""}`}>
                          <PhoneInput
                            id="ct-phone"
                            defaultCountry={defaultCountry}
                            value={phone}
                            onChange={(v) => { setPhone(v); setErrors((prev) => ({ ...prev, phone: undefined })); }}
                            placeholder=" "
                            className="ct-field-phone"
                            numberInputProps={{ className: "ct-field-phone-input" }}
                            onFocus={() => setPhoneFocused(true)}
                            onBlur={() => setPhoneFocused(false)}
                            countrySelectComponent={CountrySelect}
                          />
                          <label className="ct-m3-label" htmlFor="ct-phone">Phone number</label>
                        </div>
                        {errors.phone && <p className="ct-error-text">{errors.phone}</p>}
                      </div>

                      <div className="ct-field-group ct-field-group-message">
                        <div className={`ct-m3-field ct-m3-field-area${errors.message ? " ct-m3-field-error" : ""}`}>
                          <textarea id="ct-message" name="message" value={form.message} onChange={handleChange} placeholder=" " rows={5} className="ct-field ct-field-area" aria-invalid={!!errors.message} />
                          <label className="ct-m3-label" htmlFor="ct-message">Message</label>
                        </div>
                        {errors.message && <p className="ct-error-text">{errors.message}</p>}
                      </div>
                    </div>

                    <Button type="submit" size="md" hierarchy="primary" shape="rounded" disabled={submitting} style={{ width: "100%", justifyContent: "center" }}>
                      {submitting ? "Sending…" : "Submit form"}
                    </Button>
                    <p className="ct-recaptcha-disclaimer">
                      This site is protected by reCAPTCHA and the Google{" "}
                      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>{" "}
                      and{" "}
                      <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>{" "}
                      apply.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .ct-box {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          align-items: stretch;
          border: 1px solid var(--border);
          border-radius: var(--radius-4);
          background: var(--surface);
          overflow: hidden;
        }
        .ct-split-left {
          display: flex;
          flex-direction: column;
          padding: var(--spacing-24);
          border-right: 1px solid var(--border);
        }
        .ct-reply-stat {
          margin-top: auto;
          padding-top: var(--spacing-20);
          border-top: 1px solid var(--border);
        }
        .ct-reply-value {
          font-family: var(--font-display);
          font-size: var(--font-size-xl);
          font-weight: var(--font-weight-bold);
          color: var(--brand);
          letter-spacing: -0.01em;
        }
        .ct-reply-label {
          font-size: var(--font-size-xs);
          color: var(--text-2);
          margin-top: var(--spacing-2);
        }
        .ct-split-right {
          padding: var(--spacing-24);
          display: flex;
          flex-direction: column;
        }
        .ct-split-right:has(.ct-sent) {
          align-items: center;
          justify-content: center;
          text-align: center;
          min-height: 320px;
        }
        .ct-left-heading {
          font-family: var(--font-display);
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-bold);
          letter-spacing: -0.015em;
          color: var(--text);
          margin-bottom: var(--spacing-6);
        }
        .ct-left-sub {
          font-size: var(--font-size-sm);
          color: var(--text-2);
          line-height: 1.6;
          margin-bottom: var(--spacing-20);
          max-width: 42ch;
        }
        .ct-channels-col {
          display: flex;
          flex-direction: column;
        }
        .ct-channel-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-10);
          padding: var(--spacing-12) 0;
          border-top: 1px solid var(--border);
          text-decoration: none;
          transition: gap 0.15s;
        }
        .ct-channel-item:first-child {
          border-top: none;
        }
        .ct-channel-item:hover {
          gap: var(--spacing-14);
        }
        .ct-channel-icon {
          flex-shrink: 0;
          width: 36px;
          height: 36px;
          border: 1px solid var(--border);
          border-radius: var(--radius-3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text);
          transition: color 0.2s, border-color 0.2s, box-shadow 0.2s;
        }
        .ct-channel-item:hover .ct-channel-icon {
          color: var(--brand);
          border-color: var(--brand);
          box-shadow: 0 0 0 4px var(--brand-dim), 0 0 14px color-mix(in srgb, var(--brand) 50%, transparent);
        }
        .ct-channel-label {
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          color: var(--text-2);
          margin-bottom: 2px;
        }
        .ct-channel-value {
          font-size: var(--font-size-sm);
          color: var(--text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 220px;
        }
        .ct-channel-item:hover .ct-channel-value {
          color: var(--brand);
        }
        .ct-form {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-20);
        }
        .ct-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-16);
        }
        .ct-field-group-message,
        .ct-field-group-phone {
          grid-column: 1 / -1;
        }
        .ct-m3-field-phone {
          padding: 0;
        }
        .ct-field-phone.PhoneInput {
          display: flex;
          flex-wrap: nowrap;
          align-items: center;
          width: 100%;
          box-sizing: border-box;
          padding: var(--spacing-14) var(--spacing-12);
        }
        .ct-m3-field-phone .PhoneInputCountry {
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          gap: var(--spacing-6);
          margin-right: var(--spacing-10);
          padding-right: var(--spacing-10);
          border-right: 1px solid var(--border);
        }
        .ct-code-select {
          position: relative;
          display: flex;
        }
        .ct-code-trigger {
          display: flex;
          align-items: center;
          gap: var(--spacing-6);
          border: none;
          background: none;
          cursor: pointer;
          padding: 0;
          color: var(--text);
        }
        .ct-code-trigger-code {
          font-weight: var(--font-weight-semibold);
        }
        .ct-code-trigger svg {
          flex-shrink: 0;
          color: var(--text-3);
        }
        .ct-code-panel {
          position: absolute;
          top: calc(100% + var(--spacing-16));
          left: calc(var(--spacing-12) * -1);
          width: 260px;
          max-height: 320px;
          display: flex;
          flex-direction: column;
          border: 1px solid var(--border);
          border-radius: var(--radius-3);
          background: var(--surface);
          box-shadow: 0 12px 32px -12px rgba(0, 0, 0, 0.2);
          z-index: 20;
          overflow: hidden;
        }
        .ct-code-search {
          border: none;
          border-bottom: 1px solid var(--border);
          outline: none;
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          padding: var(--spacing-10) var(--spacing-12);
        }
        .ct-code-list {
          overflow-y: auto;
        }
        .ct-code-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--spacing-8);
          width: 100%;
          border: none;
          background: none;
          cursor: pointer;
          text-align: left;
          font-family: var(--font-body);
          font-size: var(--font-size-sm);
          color: var(--text);
          padding: var(--spacing-8) var(--spacing-12);
        }
        .ct-code-option .PhoneInputCountryIcon {
          width: 18px;
          flex-shrink: 0;
          box-shadow: none;
          border-radius: var(--radius-1);
          overflow: hidden;
        }
        .ct-code-option-label {
          flex: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .ct-code-option-dial {
          flex-shrink: 0;
          color: var(--text-2);
        }
        .ct-code-option:hover {
          background: var(--brand-dim);
          color: var(--brand);
        }
        .ct-code-option-active {
          color: var(--brand);
          font-weight: var(--font-weight-semibold);
        }
        .ct-field-phone-input {
          flex: 1 1 auto;
          min-width: 0;
          width: auto;
          border: none;
          outline: none;
          background: none;
          color: var(--text);
          font-family: var(--font-body);
          font-size: var(--font-size-base);
          line-height: 1.5;
          padding: 0;
        }
        .ct-field-phone-input::placeholder {
          color: transparent;
        }
        .ct-m3-field-phone .ct-m3-label {
          left: calc(var(--spacing-12) + 66px);
        }
        .ct-m3-field-filled .ct-m3-label {
          left: var(--spacing-12);
          top: 0;
          transform: translateY(-50%) scale(0.75);
          background: var(--surface);
          color: var(--text-2);
        }
        .ct-field-group {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-6);
        }
        .ct-label {
          font-size: var(--font-size-sm);
          color: var(--text);
          font-weight: var(--font-weight-semibold);
        }
        .ct-required {
          color: var(--color-red-500, #e5484d);
        }
        .ct-m3-field {
          position: relative;
          border: 1px solid var(--border);
          border-radius: var(--radius-3);
          background: var(--surface);
          transition: border-color 0.15s;
        }
        .ct-m3-field:focus-within {
          border-color: var(--brand);
          box-shadow: inset 0 0 0 1px var(--brand);
        }
        .ct-m3-field-error {
          border-color: var(--color-red-500, #e5484d);
        }
        .ct-m3-field-error:focus-within {
          border-color: var(--color-red-500, #e5484d);
          box-shadow: inset 0 0 0 1px var(--color-red-500, #e5484d);
        }
        .ct-m3-field-error .ct-m3-label {
          color: var(--color-red-500, #e5484d);
        }
        .ct-error-text {
          font-size: var(--font-size-xs);
          color: var(--color-red-500, #e5484d);
          margin: 0;
        }
        .ct-field {
          width: 100%;
          box-sizing: border-box;
          display: block;
          border: none;
          outline: none;
          background: none;
          color: var(--text);
          font-family: var(--font-body);
          font-size: var(--font-size-base);
          line-height: 1.5;
          padding: var(--spacing-14) var(--spacing-12);
        }
        .ct-field::placeholder {
          color: transparent;
        }
        .ct-m3-label {
          position: absolute;
          left: var(--spacing-12);
          top: 50%;
          transform: translateY(-50%);
          font-size: var(--font-size-base);
          color: var(--text-3);
          pointer-events: none;
          transform-origin: left top;
          transition: transform 0.15s ease, top 0.15s ease, color 0.15s ease;
          background: transparent;
          padding: 0 4px;
        }
        .ct-field:focus + .ct-m3-label,
        .ct-field:not(:placeholder-shown) + .ct-m3-label {
          top: 0;
          transform: translateY(-50%) scale(0.75);
          background: var(--surface);
          color: var(--text-2);
        }
        .ct-field:focus + .ct-m3-label {
          color: var(--brand);
        }
        .ct-m3-field-area .ct-m3-label {
          top: var(--spacing-20);
          transform: none;
        }
        .ct-m3-field-area .ct-field:focus + .ct-m3-label,
        .ct-m3-field-area .ct-field:not(:placeholder-shown) + .ct-m3-label {
          top: 0;
          transform: translateY(-50%) scale(0.75);
        }
        .ct-field-area {
          resize: vertical;
          line-height: 1.6;
          min-height: 108px;
        }
        .ct-sent {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-14);
          padding: var(--spacing-8) 0;
        }
        .ct-sent-mark {
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: var(--brand-dim);
          color: var(--brand);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-bold);
        }
        .ct-sent-title {
          font-family: var(--font-display);
          font-size: var(--font-size-md);
          font-weight: var(--font-weight-bold);
          color: var(--text);
          margin-bottom: var(--spacing-4);
        }
        .ct-sent-sub {
          font-size: var(--font-size-sm);
          color: var(--text-2);
          line-height: 1.6;
          max-width: 36ch;
        }
        .grecaptcha-badge {
          visibility: hidden;
        }
        .ct-recaptcha-disclaimer {
          font-size: var(--font-size-xs);
          color: var(--text-3);
          line-height: 1.6;
          text-align: center;
          margin: 0;
        }
        .ct-recaptcha-disclaimer a {
          color: var(--text-2);
          text-decoration: underline;
        }
        .ct-recaptcha-disclaimer a:hover {
          color: var(--brand);
        }
        @media (max-width: 760px) {
          .ct-box {
            grid-template-columns: 1fr;
          }
          .ct-split-left {
            border-right: none;
            border-bottom: 1px solid var(--border);
          }
        }
        @media (max-width: 640px) {
          .ct-grid-2 {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
