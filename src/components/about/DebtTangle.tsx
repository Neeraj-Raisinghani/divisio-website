"use client";

// The literal before/after of debt simplification: a tangled mesh of who-owes-whom
// collapsing into the minimum settle path. This is the about page's one real fact
// made visible, not a decorative diagram.

const NODES = [
  { id: "R", x: 54, y: 46 },
  { id: "K", x: 230, y: 20 },
  { id: "M", x: 392, y: 58 },
  { id: "S", x: 410, y: 192 },
  { id: "P", x: 206, y: 230 },
  { id: "J", x: 40, y: 180 },
];

const node = (id: string) => NODES.find((n) => n.id === id)!;

const TANGLED_EDGES: [string, string][] = [
  ["R", "K"], ["R", "M"], ["R", "P"], ["R", "J"],
  ["K", "M"], ["K", "S"], ["K", "P"],
  ["M", "S"], ["M", "P"],
  ["S", "P"], ["S", "J"],
  ["P", "J"],
];

const SETTLED_EDGES: [string, string][] = [
  ["J", "R"], ["P", "R"], ["S", "R"], ["K", "R"], ["M", "R"],
];

function GraphSvg({ edges, accent }: { edges: [string, string][]; accent?: boolean }) {
  return (
    <svg viewBox="0 0 452 258" width="100%" height="auto" role="presentation" aria-hidden="true">
      {edges.map(([a, b], i) => {
        const na = node(a);
        const nb = node(b);
        return (
          <line
            key={i}
            x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
            stroke={accent ? "var(--brand)" : "var(--border)"}
            strokeWidth={accent ? 2 : 1.3}
            strokeLinecap="round"
          />
        );
      })}
      {NODES.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r={17} fill="var(--bg)" stroke={accent ? "var(--brand)" : "var(--text-2)"} strokeWidth={1.4} />
          <text
            x={n.x} y={n.y + 4.5}
            textAnchor="middle"
            fontSize={12}
            fontFamily="var(--font-body)"
            fontWeight={600}
            fill={accent ? "var(--brand-strong)" : "var(--text-2)"}
          >
            {n.id}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function DebtTangle() {
  return (
    <div
      className="debt-tangle"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        gap: "var(--spacing-16)",
      }}
    >
      <figure style={{ margin: 0 }}>
        <GraphSvg edges={TANGLED_EDGES} />
        <figcaption style={{ marginTop: "var(--spacing-8)", fontSize: "var(--font-size-sm)", color: "var(--text-2)", textAlign: "center" }}>
          12 payments, before
        </figcaption>
      </figure>

      <div aria-hidden="true" style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--text-2)" }}>
        →
      </div>

      <figure style={{ margin: 0 }}>
        <GraphSvg edges={SETTLED_EDGES} accent />
        <figcaption style={{ marginTop: "var(--spacing-8)", fontSize: "var(--font-size-sm)", color: "var(--brand-strong)", fontWeight: 600, textAlign: "center" }}>
          5 payments, after
        </figcaption>
      </figure>

      <style>{`
        @media (max-width: 640px) {
          .debt-tangle { grid-template-columns: 1fr !important; }
          .debt-tangle > div { transform: rotate(90deg); }
        }
      `}</style>
    </div>
  );
}
