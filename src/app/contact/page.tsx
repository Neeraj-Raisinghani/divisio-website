"use client";
import { useState } from "react";
import { wrap, heroSection, eyebrow } from "@/lib/styles";
import Button from "@/components/Button";

// Note: metadata cannot be exported from a "use client" component.
// Move to a layout.tsx or a server wrapper if per-page metadata is needed here.

const inputStyle: React.CSSProperties = {
  padding: "var(--spacing-6) var(--spacing-8)",
  borderRadius: "var(--radius-3)",
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  color: "var(--text)",
  fontSize: "var(--font-size-sm)",
  outline: "none",
  width: "100%",
  fontFamily: "var(--font-body)",
};

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <>
      <section style={heroSection}>
        <div style={{ ...wrap, textAlign: "center" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(34px, 5vw, 58px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.06, marginBottom: "var(--spacing-10)" }}>
            We read everything.
          </h1>
          <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", maxWidth: 440, lineHeight: 1.7, margin: "0 auto" }}>
            Bug to report, feature to suggest, or just want to say hi? We reply fast.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 var(--spacing-12) var(--section-spacing)" }}>
        <div style={wrap}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-20)", alignItems: "center", maxWidth: 640, margin: "0 auto" }}>
            <div style={{ width: "100%" }}>
              {sent ? (
                <div style={{ padding: "var(--spacing-16) var(--spacing-14)", borderRadius: "var(--radius-4)", background: "var(--surface)", border: "1px solid var(--border)", textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-md)", fontWeight: "var(--font-weight-bold)", marginBottom: "var(--spacing-4)" }}>Message sent.</div>
                  <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)" }}>We&apos;ll get back to you within a day or two.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-7)" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-3)" }}>
                    <label style={{ fontSize: "var(--font-size-xs)", fontWeight: "var(--font-weight-medium)", color: "var(--text-2)" }}>Name</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Arjun Mehta" style={inputStyle} required />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-3)" }}>
                    <label style={{ fontSize: "var(--font-size-xs)", fontWeight: "var(--font-weight-medium)", color: "var(--text-2)" }}>Email</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="arjun@example.com" style={inputStyle} required />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-3)" }}>
                    <label style={{ fontSize: "var(--font-size-xs)", fontWeight: "var(--font-weight-medium)", color: "var(--text-2)" }}>Message</label>
                    <textarea name="message" value={form.message} onChange={handleChange} placeholder="I&apos;d love to see..." rows={5} style={{ ...inputStyle, resize: "vertical" }} required />
                  </div>
                  <Button type="submit" size="md" hierarchy="primary" shape="rounded" style={{ alignSelf: "flex-start" }}>Send message</Button>
                </form>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-16)", alignItems: "center", textAlign: "center", width: "100%" }}>
              <div>
                <div style={{ ...eyebrow, marginBottom: "var(--spacing-5)" }}>Email</div>
                <a href="mailto:divisio@neerajraisinghani.com" style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)" }}>divisio@neerajraisinghani.com</a>
              </div>
              <div>
                <div style={{ ...eyebrow, marginBottom: "var(--spacing-5)" }}>LinkedIn</div>
                <a href="https://linkedin.com/in/neerajraisinghani" target="_blank" rel="noopener noreferrer" style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)" }}>linkedin.com/in/neerajraisinghani</a>
              </div>
              <div>
                <div style={{ ...eyebrow, marginBottom: "var(--spacing-5)" }}>Website</div>
                <a href="https://neerajraisinghani.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)" }}>neerajraisinghani.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
