"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChromaGrid, type ChromaItem } from "@/components/reactbits/ChromaGrid";

gsap.registerPlugin(useGSAP);

const ACCENTS = ["#FF5E1F", "#FF7A40", "#FFA366", "#FFC08C"];

// Placeholder photo per feature (see TASKS.md section 31) — seeded picsum.photos
// URL, one per title, same placeholder approach used in UseCasesTabs.
function placeholderImage(title: string) {
  const seed = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `https://picsum.photos/seed/${seed}/600/600`;
}

// Features from the RICE pass over PRODUCT_ROADMAP.md with a score above 3,
// grouped under single-word categories and ordered highest-RICE-first within
// each — page links and in-page anchors mixed together within each group,
// since that's how a visitor thinks about them.
const categories = [
  {
    label: "Splitting",
    items: [
      { title: "Equal Split", description: "Divide a cost evenly, in just one tap.", href: "/product/equal-split" },
      { title: "Exact Amounts", description: "Type the exact number each person owes.", href: "/product/exact-amounts" },
      { title: "Percentage Split", description: "Split any cost by percentage per person.", href: "/product/percentage-split" },
      { title: "Split by Shares", description: "Weight a split by shares, not percent.", href: "/product/split-by-shares" },
      { title: "Adjustment Split", description: "Start equal, then nudge a few amounts.", href: "/product/adjustment-split" },
      { title: "Itemized Split", description: "Split a bill line by line, instead of as a single total.", href: "/product/itemized-split" },
      { title: "Reimbursement & Refunds", description: "Reverse or correct a logged expense fast.", href: "/product/reimbursement-refunds" },
      { title: "Flexible Splits", description: "Split equal, exact, percent, or by shares.", href: "/product/flexible-splits" },
    ],
  },
  {
    label: "Groups",
    items: [
      { title: "Group Management", description: "Create, join, and manage groups with ease.", href: "/product/group-management" },
      { title: "Real-time Balances", description: "Balances update the moment you log a cost.", href: "/product/real-time-balances" },
      { title: "Ghost-member Invites", description: "Split with someone before they do sign up.", href: "/product/ghost-member-invites" },
      { title: "Multi-currency", description: "Spend in any currency, settle in just one.", href: "/product/multi-currency-support" },
      { title: "Group Dashboard", description: "Every group's top stats shown at a glance.", href: "/product/group-dashboard" },
      { title: "Non-group Expenses", description: "Split one-off costs, with no group needed.", href: "/product/non-group-expenses" },
    ],
  },
  {
    label: "Logging",
    items: [
      { title: "Add Expense", description: "Log a cost in only a couple of quick taps.", href: "/product/add-expense" },
      { title: "Expense Upload", description: "Snap a receipt and skip typing it all out.", href: "/product/expense-upload" },
      { title: "Bills & Receipts", description: "Attach the proof right on the expense now.", href: "/product/bills-receipts" },
      { title: "Expense Edit History", description: "Every edit here stays visible, not silent.", href: "/product/expense-edit-history" },
    ],
  },
  {
    label: "Settling",
    items: [
      { title: "Debt Simplification", description: "Settle every group in the fewest payments.", href: "/product/debt-simplification" },
      { title: "Settle Summary", description: "One screen here shows exactly who owes it.", href: "/product/settle-summary" },
      { title: "Record a Payment", description: "Mark a payment full or partial, instantly.", href: "/product/record-a-payment" },
      { title: "Settle via Text", description: "Pay a friend back without opening the app.", href: "/product/settle-via-text" },
      { title: "Export & Reports", description: "Download your group ledger file, any time.", href: "/product/export-reports" },
      { title: "Payment Reminders", description: "Nudge a friend before a debt goes stale.", href: "/product/payment-reminders" },
      { title: "Telegram Bot", description: "Just text the bot, it logs it for you too.", href: "/product/telegram-bot" },
    ],
  },
  {
    label: "Insights",
    items: [
      { title: "Spending Insights", description: "See exactly where your group's money goes.", href: "/product/spending-insights" },
      { title: "Expense Comments", description: "Clarify or flag a cost, right on the expense.", href: "/product/expense-comments" },
      { title: "Activity Feed", description: "A running log of everything the group did.", href: "/product/activity-feed" },
      { title: "Notifications", description: "See every update right the moment it hits.", href: "/product/notifications" },
      { title: "Recurring Expenses", description: "Set this once, it logs itself every cycle.", href: "/product/recurring-expenses" },
      { title: "AI Insights", description: "Ask it anything about the group's spending.", href: "/product/ai-insights" },
      { title: "Search", description: "Find any expense, group, or friend, quick.", href: "/product/search" },
      { title: "Full Account Export", description: "Every expense and group, in just one file.", href: "/product/full-account-export" },
    ],
  },
];

export default function SubPagesSection() {
  const [active, setActive] = useState(0);
  const selectorRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const { contextSafe } = useGSAP({ scope: selectorRef });

  const moveIndicator = contextSafe((index: number, animate: boolean) => {
    const button = buttonRefs.current[index];
    const indicator = indicatorRef.current;
    const container = selectorRef.current;
    if (!button || !indicator || !container) return;

    const containerBox = container.getBoundingClientRect();
    const buttonBox = button.getBoundingClientRect();
    const left = buttonBox.left - containerBox.left;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!animate || reduced) {
      gsap.set(indicator, { x: left, width: buttonBox.width });
      return;
    }

    gsap.to(indicator, {
      x: left,
      width: buttonBox.width,
      duration: 0.5,
      ease: "power3.out",
    });
  });

  useGSAP(
    () => {
      moveIndicator(active, false);
    },
    { scope: selectorRef, dependencies: [] }
  );

  const handleSelect = (index: number) => {
    setActive(index);
    moveIndicator(index, true);
  };

  return (
    <section style={{ padding: "var(--section-spacing) var(--spacing-12)" }}>
      <div
        style={{
          maxWidth: "var(--container-width)",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "var(--spacing-16)",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(26px, 3vw, 38px)",
            fontWeight: "var(--font-weight-bold)",
            letterSpacing: "-0.025em",
            lineHeight: 1.15,
            color: "var(--text)",
            textAlign: "center",
          }}
        >
          Find your way around.
        </h2>

        <div
          ref={selectorRef}
          className="subpages-selector"
          style={{
            position: "relative",
            width: "100%",
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "var(--spacing-4)",
            padding: "var(--spacing-6)",
            borderRadius: "var(--radius-full)",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            boxSizing: "border-box",
          }}
        >
          <div
            ref={indicatorRef}
            aria-hidden
            style={{
              position: "absolute",
              top: "var(--spacing-6)",
              left: 0,
              height: "calc(100% - 2 * var(--spacing-6))",
              borderRadius: "var(--radius-full)",
              background: "var(--brand)",
              willChange: "transform, width",
              zIndex: 0,
            }}
          />
          {categories.map((c, i) => {
            const isActive = i === active;
            return (
              <button
                key={c.label}
                ref={(el) => {
                  buttonRefs.current[i] = el;
                }}
                onClick={() => handleSelect(i)}
                style={{
                  position: "relative",
                  zIndex: 1,
                  flex: "1 1 0",
                  padding: "var(--spacing-8) var(--spacing-18)",
                  borderRadius: "var(--radius-full)",
                  border: "none",
                  background: "transparent",
                  fontSize: "var(--font-size-sm)",
                  fontWeight: "var(--font-weight-semibold)",
                  color: isActive ? "var(--on-brand)" : "var(--text-2)",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "color 0.25s ease",
                }}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        <div key={active} style={{ width: "100%" }}>
          <ChromaGrid
            items={categories[active].items.map(
              (item, i): ChromaItem => ({
                image: placeholderImage(item.title),
                title: item.title,
                subtitle: item.description,
                accent: ACCENTS[i % ACCENTS.length],
                url: item.href,
              })
            )}
            columns={4}
            minCardWidth={130}
            gap={10}
            theme="light"
            aspectRatio="4 / 3"
            cardAspectRatio="1 / 1"
            cardRadius={10}
          />
        </div>
      </div>

    </section>
  );
}
