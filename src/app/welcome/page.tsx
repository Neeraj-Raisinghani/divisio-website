import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coming Soon",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function WelcomePage() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      style={{ background: "var(--bg)", color: "var(--text)" }}
    >
      <p
        className="mb-4 text-xs font-medium uppercase tracking-[0.3em]"
        style={{ color: "var(--text-2)" }}
      >
        Divisio
      </p>
      <h1
        className="text-4xl font-semibold sm:text-5xl"
        style={{ fontFamily: "var(--font-display)", color: "var(--text)" }}
      >
        We&apos;re launching soon.
      </h1>
      <p
        className="mt-4 max-w-md text-balance text-base sm:text-lg"
        style={{ color: "var(--text-3)" }}
      >
        Something new is on its way. Check back shortly.
      </p>
    </main>
  );
}
