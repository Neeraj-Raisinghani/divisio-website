import type { Metadata } from "next";
import { wrap } from "@/lib/styles";
import AppScreenshot from "@/components/AppScreenshot";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Every Divisio release documented. See what has shipped and what is coming next.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/changelog" },
  openGraph: { images: ["/opengraph-image"], title: "Changelog | Divisio", description: "Every release documented. We ship fast and tell you what changed.", url: "https://divisio.neerajraisinghani.com/changelog" },
};

type Tag = "Launch" | "Feature" | "Improvement";

const tagConfig: Record<Tag, { dot: string; color: string }> = {
  Launch:      { dot: "var(--color-orange-500)", color: "var(--color-orange-500)" },
  Feature:     { dot: "var(--color-blue-500)",    color: "var(--color-blue-600)" },
  Improvement: { dot: "var(--color-green-500)",   color: "var(--color-green-700)" },
};

const entries: {
  version: string;
  date: string;
  tag: Tag;
  title: string;
  summary: string;
  items: { heading: string; body: string }[];
}[] = [
  {
    version: "v0.1",
    date: "October 2025",
    tag: "Launch",
    title: "Alpha release",
    summary:
      "Divisio ships. Create a group, log an expense, and get the split handled with the minimum number of transactions, rather than a plain equal division.",
    items: [
      { heading: "Group creation & expense logging", body: "Start a group, invite everyone with a shareable link, and log expenses with equal splits in seconds." },
      { heading: "Debt simplification algorithm", body: "A graph-reduction algorithm collapses every IOU in a group down to the minimum number of transfers needed to settle up." },
      { heading: "Real-time balance updates", body: "Balances recalculate the moment an expense is added or edited. Everyone in the group sees the same numbers, instantly." },
    ],
  },
];

export default function ChangelogPage() {
  return (
    <main>
      {/* ── HERO ── */}
      <section style={{ padding: "120px var(--spacing-12) var(--section-spacing)" }}>
        <div style={{ ...wrap, textAlign: "center" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(34px, 5vw, 58px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.06, maxWidth: 560, margin: "0 auto" }}>
            Product <span style={{ color: "var(--brand)" }}>changelog</span>
          </h1>
          <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", marginTop: "var(--spacing-10)", maxWidth: 480, margin: "var(--spacing-10) auto 0", lineHeight: 1.65 }}>
            Every shipped feature, algorithm change, and fix, documented in the open and updated with every release.
          </p>
        </div>
      </section>

      {/* ── ENTRIES ── */}
      <section style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
        {entries.map((entry) => (
          <article key={entry.version} id={entry.version} className="cl-entry" style={{ borderBottom: "1px solid var(--border)" }}>
            <div style={{ ...wrap }}>
              <div className="cl-grid" style={{ display: "grid", gridTemplateColumns: "180px 2px 1fr", gap: "var(--spacing-24)", padding: "56px 0 72px", alignItems: "start" }}>

                {/* Left meta, sticky */}
                <div style={{ position: "sticky", top: 120, display: "flex", flexDirection: "column", gap: "var(--spacing-8)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-5)" }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: tagConfig[entry.tag].dot, flexShrink: 0 }} />
                    <span style={{ fontSize: "var(--font-size-xs)", fontWeight: "var(--font-weight-semibold)", letterSpacing: "0.06em", textTransform: "uppercase", color: tagConfig[entry.tag].color }}>
                      {entry.tag}
                    </span>
                  </div>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-2xl)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.02em", lineHeight: 1, margin: 0, color: "var(--text)" }}>
                    {entry.version}
                  </p>
                  <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-3)", margin: 0 }}>
                    {entry.date}
                  </p>
                </div>

                {/* Vertical progress rail between date and heading */}
                <div className="cl-rail" style={{ alignSelf: "stretch", width: 2, borderRadius: "var(--radius-full)", background: "var(--border)", position: "relative", overflow: "hidden", minHeight: "100%" }}>
                  <span className="cl-fill" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "38%", borderRadius: "var(--radius-full)", background: tagConfig[entry.tag].dot }} />
                </div>

                {/* Right content */}
                <div>
                  <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.02em", lineHeight: 1.15, color: "var(--text)", margin: "0 0 var(--spacing-10)" }}>
                    {entry.title}
                  </h2>
                  <p style={{ fontSize: "var(--font-size-base)", lineHeight: 1.7, color: "var(--text-2)", margin: "0 0 var(--spacing-20)", maxWidth: 560 }}>
                    {entry.summary}
                  </p>

                  {/* Banner */}
                  <div style={{
                    width: "100%", maxWidth: 640, aspectRatio: "16 / 9", overflow: "hidden",
                    marginBottom: "var(--spacing-24)", borderRadius: "var(--radius-3)", border: "1px solid var(--border)",
                    background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <div style={{ width: "100%" }}>
                      <AppScreenshot />
                    </div>
                  </div>

                  {/* Change items */}
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column" }}>
                    {entry.items.map((item, j) => (
                      <li key={item.heading} style={{ padding: "var(--spacing-14) 0", borderBottom: j < entry.items.length - 1 ? "1px solid var(--border)" : "none" }}>
                        <div style={{ display: "flex", gap: "var(--spacing-6)", alignItems: "center", marginBottom: "var(--spacing-4)" }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--brand)", flexShrink: 0 }} />
                          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-md)", fontWeight: "var(--font-weight-semibold)", color: "var(--text)", margin: 0 }}>{item.heading}</h3>
                        </div>
                        <p style={{ fontSize: "var(--font-size-sm)", lineHeight: 1.65, color: "var(--text-2)", margin: 0, paddingLeft: 16 }}>{item.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}

        <div style={{ ...wrap, padding: "var(--spacing-24) 24px" }}>
          <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-3)" }}>More coming soon.</p>
        </div>
      </section>

      <style>{`
        @media (max-width: 767px) {
          .cl-grid { grid-template-columns: 1fr !important; gap: var(--spacing-12) !important; }
          .cl-grid > div:first-child { position: static !important; flex-direction: row !important; align-items: center !important; flex-wrap: wrap; gap: var(--spacing-12) !important; }
          .cl-rail { display: none; }
        }

        .cl-entry { view-timeline-name: --cl-entry-progress; view-timeline-axis: block; view-timeline-inset: 0% 20%; }

        @keyframes cl-rail-fill {
          from { height: 0%; }
          to   { height: 100%; }
        }

        @supports (animation-timeline: view()) {
          .cl-fill {
            height: 0%;
            animation-name: cl-rail-fill;
            animation-timeline: --cl-entry-progress;
            animation-range: cover 0% cover 100%;
            animation-fill-mode: both;
            animation-duration: 1ms; /* driven by scroll, duration is irrelevant but required */
          }
        }
      `}</style>
    </main>
  );
}
