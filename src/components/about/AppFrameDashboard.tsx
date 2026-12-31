"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

// A real, coded dashboard fragment — not a screenshot — for the app-frame
// section. Mirrors the actual product's layout: sidebar, stat tiles,
// recent expenses, group balances. Each group of rows cascades in as the
// dashboard scrolls into view, on top of the whole-card scroll reveal.

const APP_URL = "https://app.divisio.neerajraisinghani.com";

const navItems = [
  { label: "Dashboard", active: true, href: APP_URL },
  { label: "Groups", href: `${APP_URL}/groups` },
  { label: "Expenses", href: `${APP_URL}/expenses` },
  { label: "Settle Up", href: `${APP_URL}/settle-up` },
  { label: "Reports", href: `${APP_URL}/reports` },
];

const stats = [
  { label: "Total expenses", value: "₹24,700", delta: "+12%", up: true },
  { label: "Active groups", value: "3", delta: "+1", up: true },
  { label: "Your balance", value: "₹4,800", delta: "-8%", up: false },
  { label: "Pending settlements", value: "₹2,950", delta: "+5%", up: true },
];

const expenses = [
  { date: "15 Dec", title: "Hotel booking", group: "Goa Trip", paidBy: "Alex", amount: "₹12,400" },
  { date: "14 Dec", title: "Paragliding", group: "Goa Trip", paidBy: "Rohan", amount: "₹7,500" },
  { date: "13 Dec", title: "Beach dinner", group: "Goa Trip", paidBy: "Priya", amount: "₹4,800" },
];

const balances = [
  { name: "Alex (You)", amount: "+₹1,250", up: true, bg: "var(--color-blue-100)", fg: "var(--color-blue-700)" },
  { name: "Rohan", amount: "-₹3,400", up: false, bg: "var(--color-red-100)", fg: "var(--color-red-700)" },
  { name: "Priya", amount: "+₹850", up: true, bg: "var(--color-purple-100)", fg: "var(--color-purple-700)" },
  { name: "Dev", amount: "+₹640", up: true, bg: "var(--color-green-100)", fg: "var(--color-green-700)" },
];

const container = (stagger = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren: 0.1 } },
});

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.33, 1, 0.68, 1] } },
};

export default function AppFrameDashboard() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? "visible" : "hidden";

  return (
    <div style={{ display: "flex", minHeight: 460, background: "var(--bg)" }}>
      {/* Sidebar */}
      <div
        className="app-frame-sidebar"
        style={{
          width: 180,
          flexShrink: 0,
          borderRight: "1px solid var(--border)",
          padding: "var(--spacing-16) var(--spacing-12)",
          display: "none",
          background: "var(--surface)",
        }}
      >
        <div style={{ marginBottom: "var(--spacing-20)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
          <img src="/logo.svg" alt="Divisio" width={84} height={26} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="app-frame-nav-item"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--spacing-8)",
                padding: "9px 12px",
                borderRadius: "var(--radius-2)",
                background: item.active ? "var(--brand)" : "transparent",
                color: item.active ? "var(--on-brand)" : "var(--text-2)",
                fontWeight: item.active ? "var(--font-weight-semibold)" : "var(--font-weight-regular)",
                fontSize: 13,
                textDecoration: "none",
                transition: "background 0.15s, color 0.15s",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: item.active ? "var(--on-brand)" : "var(--border)",
                  flexShrink: 0,
                }}
              />
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "var(--spacing-16) var(--spacing-20)", minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "var(--spacing-16)", flexWrap: "wrap", gap: "var(--spacing-10)" }}>
          <div>
            <div style={{ color: "var(--text-2)", fontSize: 12, marginBottom: 2 }}>Monday, 16 December</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--font-weight-bold)", fontSize: 20, color: "var(--text)", letterSpacing: "-0.01em" }}>
              Good morning, Alex
            </div>
          </div>
          <div style={{ display: "flex", gap: "var(--spacing-8)" }}>
            <a
              href={`${APP_URL}/groups/new`}
              className="app-frame-btn"
              style={{ padding: "8px 14px", borderRadius: "var(--radius-2)", border: "1px solid var(--border)", color: "var(--text-2)", fontWeight: "var(--font-weight-medium)", fontSize: 13, textDecoration: "none" }}
            >
              Create group
            </a>
            <a
              href={`${APP_URL}/expenses/new`}
              className="app-frame-btn"
              style={{ padding: "8px 14px", borderRadius: "var(--radius-2)", background: "var(--brand)", color: "var(--on-brand)", fontWeight: "var(--font-weight-medium)", fontSize: 13, textDecoration: "none" }}
            >
              + Add expense
            </a>
          </div>
        </div>

        {/* Stat tiles */}
        <motion.div
          style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--spacing-10)", marginBottom: "var(--spacing-16)" }}
          className="app-frame-stats"
          variants={container(0.07)}
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={item} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-3)", padding: "var(--spacing-10) var(--spacing-12)" }}>
              <div style={{ color: "var(--text-2)", fontSize: 11, marginBottom: 6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.label}</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "var(--spacing-6)", flexWrap: "wrap" }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--font-weight-bold)", fontSize: 18, color: "var(--text)", letterSpacing: "-0.01em" }}>{s.value}</div>
                <div style={{ fontSize: 11, fontWeight: "var(--font-weight-semibold)", color: s.up ? "var(--color-green-600)" : "var(--color-red-500)" }}>{s.delta}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "var(--spacing-12)" }} className="app-frame-split">
          {/* Recent expenses */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-3)", padding: "var(--spacing-12)" }}>
            <div style={{ fontWeight: "var(--font-weight-semibold)", fontSize: 13, marginBottom: "var(--spacing-10)", color: "var(--text)" }}>Recent expenses</div>
            <motion.div
              style={{ display: "flex", flexDirection: "column" }}
              variants={container(0.09)}
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              {expenses.map((e, i) => (
                <motion.div
                  key={e.title}
                  variants={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "var(--spacing-8)",
                    padding: "10px 0",
                    borderTop: i === 0 ? "none" : "1px solid var(--border)",
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ color: "var(--text)", fontWeight: "var(--font-weight-medium)", fontSize: 13 }}>{e.title}</div>
                    <div style={{ color: "var(--text-2)", fontSize: 11, marginTop: 1 }}>{e.date} · {e.group} · {e.paidBy}</div>
                  </div>
                  <div style={{ fontWeight: "var(--font-weight-semibold)", fontSize: 13, color: "var(--text)", flexShrink: 0 }}>{e.amount}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Group balances */}
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-3)", padding: "var(--spacing-12)", display: "flex", flexDirection: "column" }}>
            <div style={{ fontWeight: "var(--font-weight-semibold)", fontSize: 13, marginBottom: "var(--spacing-10)", color: "var(--text)" }}>Group balances</div>
            <motion.div
              style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-10)", flex: 1 }}
              variants={container(0.09)}
              initial={initial}
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              {balances.map((b) => (
                <motion.div key={b.name} variants={item} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "var(--spacing-8)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)", minWidth: 0 }}>
                    <span
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        background: b.bg,
                        color: b.fg,
                        fontSize: 11,
                        fontWeight: "var(--font-weight-semibold)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {b.name[0]}
                    </span>
                    <span style={{ color: "var(--text)", fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.name}</span>
                  </div>
                  <span style={{ fontWeight: "var(--font-weight-semibold)", fontSize: 13, color: b.up ? "var(--color-green-600)" : "var(--color-red-500)", flexShrink: 0 }}>{b.amount}</span>
                </motion.div>
              ))}
            </motion.div>
            <a
              href={`${APP_URL}/settle-up`}
              className="app-frame-btn"
              style={{
                display: "block",
                marginTop: "var(--spacing-12)",
                padding: "9px 10px",
                borderRadius: "var(--radius-2)",
                background: "var(--brand)",
                color: "var(--on-brand)",
                textAlign: "center",
                fontWeight: "var(--font-weight-medium)",
                fontSize: 13,
                textDecoration: "none",
              }}
            >
              Settle up
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) {
          .app-frame-sidebar { display: block !important; }
        }
        @media (max-width: 560px) {
          .app-frame-stats { grid-template-columns: repeat(2, 1fr) !important; }
          .app-frame-split { grid-template-columns: 1fr !important; }
        }
        .app-frame-nav-item:hover { background: var(--brand-dim) !important; color: var(--brand-strong) !important; }
        .app-frame-btn { transition: filter 0.15s, background 0.15s; cursor: pointer; }
        .app-frame-btn:hover { filter: brightness(0.96); }
      `}</style>
    </div>
  );
}
