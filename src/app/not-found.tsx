import Image from "next/image";
import { wrap, heroSection } from "@/lib/styles";
import Button from "@/components/Button";

export const metadata = {
  title: "Page not found — Divisio",
};

export default function NotFound() {
  return (
    <section
      style={{
        ...heroSection,
        padding: "clamp(84px, 12vh, 112px) var(--spacing-12) clamp(16px, 4vh, 32px)",
        minHeight: "100dvh",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div style={{ ...wrap, textAlign: "center" }}>
        <div style={{ width: "100%", maxWidth: "min(80vw, 56vh, 620px)", margin: "0 auto var(--spacing-10)" }}>
          <Image
            src="/404-illustration.svg"
            alt=""
            width={871}
            height={684}
            style={{ width: "100%", height: "auto" }}
            priority
          />
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(52px, 10vh, 116px)",
            fontWeight: "var(--font-weight-bold)",
            letterSpacing: "-0.04em",
            lineHeight: 1,
            color: "var(--brand)",
            marginBottom: "var(--spacing-10)",
          }}
        >
          404
        </div>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(26px, 4.5vh, 42px)",
            fontWeight: "var(--font-weight-bold)",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginBottom: "var(--spacing-10)",
          }}
        >
          Oops, no page found.
        </h1>
        <p
          style={{
            fontSize: "var(--font-size-base)",
            color: "var(--text-2)",
            lineHeight: 1.6,
            maxWidth: 440,
            margin: "0 auto var(--spacing-12)",
          }}
        >
          The page you're looking for doesn't exist or has moved. Let's get you back on track.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "var(--spacing-8)" }}>
          <Button href="/" size="lg" hierarchy="primary">
            Back to home
          </Button>
          <Button href="/contact" size="lg" hierarchy="secondary">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
