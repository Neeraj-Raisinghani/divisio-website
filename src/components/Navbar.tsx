"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Button from "@/components/Button";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DivideIcon,
  ReceiptIcon,
  PercentCircleIcon,
  PieChart01Icon,
  SlidersHorizontalIcon,
  ShoppingBag01Icon,
  CardExchange01Icon,
  UserGroup02Icon,
  TrendingUpIcon,
  CopyLinkIcon,
  Globe02Icon,
  GitBranchIcon,
  WhatsappIcon,
  FileExportIcon,
  BellIcon,
  Comment01Icon,
  Activity01Icon,
  AnalyticsUpIcon,
  RepeatIcon,
  DashboardCircleIcon,
  Attachment01Icon,
  Search01Icon,
  TelegramIcon,
  AiSearchIcon,
  ShuffleIcon,
  UserRemove01Icon,
  Add01Icon,
  Camera01Icon,
  History,
  CheckmarkCircle02Icon,
  Message01Icon,
  BellDotIcon,
  FileDownloadIcon,
} from "@hugeicons/core-free-icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const productCategories = [
  {
    title: "Splitting",
    items: [
      { href: "/product/equal-split", label: "Equal Split", icon: DivideIcon },
      { href: "/product/exact-amounts", label: "Exact Amounts", icon: ReceiptIcon },
      { href: "/product/percentage-split", label: "Percentage Split", icon: PercentCircleIcon },
      { href: "/product/split-by-shares", label: "Split by Shares", icon: PieChart01Icon },
      { href: "/product/adjustment-split", label: "Adjustment Split", icon: SlidersHorizontalIcon },
      { href: "/product/itemized-split", label: "Itemized Split", icon: ShoppingBag01Icon },
      { href: "/product/reimbursement-refunds", label: "Reimbursement & Refunds", icon: CardExchange01Icon },
      { href: "/product/flexible-splits", label: "Flexible Splits", icon: ShuffleIcon },
    ],
  },
  {
    title: "Groups",
    items: [
      { href: "/product/group-management", label: "Group Management", icon: UserGroup02Icon },
      { href: "/product/real-time-balances", label: "Real-time Balances", icon: TrendingUpIcon },
      { href: "/product/ghost-member-invites", label: "Invite via Link", icon: CopyLinkIcon },
      { href: "/product/multi-currency-support", label: "Multi-currency Support", icon: Globe02Icon },
      { href: "/product/group-dashboard", label: "Group Dashboard", icon: DashboardCircleIcon },
      { href: "/product/non-group-expenses", label: "Non-group Expenses", icon: UserRemove01Icon },
    ],
  },
  {
    title: "Logging",
    items: [
      { href: "/product/add-expense", label: "Add Expense", icon: Add01Icon },
      { href: "/product/expense-upload", label: "Expense Upload", icon: Camera01Icon },
      { href: "/product/bills-receipts", label: "Attach Bills & Receipts", icon: Attachment01Icon },
      { href: "/product/expense-edit-history", label: "Expense Edit History", icon: History },
    ],
  },
  {
    title: "Settling Up",
    items: [
      { href: "/product/debt-simplification", label: "Debt Simplification", icon: GitBranchIcon },
      { href: "/product/settle-summary", label: "Settle Summary", icon: WhatsappIcon },
      { href: "/product/record-a-payment", label: "Record a Payment", icon: CheckmarkCircle02Icon },
      { href: "/product/settle-via-text", label: "Settle via Text", icon: Message01Icon },
      { href: "/product/export-reports", label: "Export & Reports", icon: FileExportIcon },
      { href: "/product/payment-reminders", label: "Payment Reminders", icon: BellIcon },
      { href: "/product/telegram-bot", label: "Telegram Bot Settling", icon: TelegramIcon },
    ],
  },
  {
    title: "Insights",
    items: [
      { href: "/product/spending-insights", label: "Spending Insights", icon: AnalyticsUpIcon },
      { href: "/product/expense-comments", label: "Expense Comments", icon: Comment01Icon },
      { href: "/product/activity-feed", label: "Activity Feed", icon: Activity01Icon },
      { href: "/product/notifications", label: "Notifications", icon: BellDotIcon },
      { href: "/product/recurring-expenses", label: "Recurring Expenses", icon: RepeatIcon },
      { href: "/product/ai-insights", label: "AI Insights", icon: AiSearchIcon },
      { href: "/product/search", label: "Search", icon: Search01Icon },
      { href: "/product/full-account-export", label: "Full Account Export", icon: FileDownloadIcon },
    ],
  },
];

const productFeatures = productCategories.flatMap((c) => c.items);

const aboutLink = { label: "About", href: "/about" };

const topLinks = [
  { label: "Use Cases", href: "/use-cases" },
  { label: "Changelog", href: "/changelog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const dropRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openProduct = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setProductOpen(true);
  };
  const closeProduct = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setProductOpen(false), 200);
  };

  // Scroll-scrubbed pill formation: a single --nav-progress var (0→1 over the
  // first 90px of scroll) drives every property via CSS calc(), instead of a
  // boolean `scrolled` flag that snapped all properties at once.
  useGSAP(() => {
    const progress = { value: 0 };
    const quickSet = gsap.quickSetter(navRef.current, "--nav-progress");

    ScrollTrigger.create({
      start: 0,
      end: 90,
      onUpdate: (self) => {
        gsap.to(progress, {
          value: self.progress,
          duration: 0.35,
          ease: "power2.out",
          overwrite: true,
          onUpdate: () => quickSet(progress.value),
        });
      },
    });
  }, { scope: navRef });

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setProductOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isProductActive = pathname.startsWith("/product");

  return (
    <nav
      ref={navRef}
      style={{
        position: "fixed", top: 0, insetInline: 0, zIndex: 50,
        padding: "calc(var(--nav-progress) * 12px) calc(var(--nav-progress) * 16px) 0",
        ...( { "--nav-progress": 0 } as CSSProperties ),
      }}
    >
      <div
        style={{
          maxWidth: "calc(var(--container-width) - var(--nav-progress) * 440px)",
          margin: "0 auto",
          position: "relative",
          borderRadius: "calc(var(--nav-progress) * var(--radius-full))",
          padding: "0 calc(var(--spacing-12) + var(--nav-progress) * 16px)",
          boxSizing: "content-box",
        }}
      >
        {/* Backdrop layer — fully styled at full strength, opacity alone is scrubbed by scroll so no color-mix/blur interpolation is needed */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute", inset: 0,
            borderRadius: "inherit",
            border: "1px solid var(--border)",
            background: "color-mix(in srgb, var(--surface) 70%, transparent)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: "var(--shadow-md)",
            opacity: "var(--nav-progress)",
            pointerEvents: "none",
          }}
        />
      <div style={{ height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "var(--spacing-3)" }}>
          <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 28, height: 28, borderRadius: "var(--radius-2)", background: "var(--brand)", flexShrink: 0,
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--on-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: "var(--font-weight-bold)", fontSize: "var(--font-size-md)", letterSpacing: "-0.03em", color: "var(--text)" }}>
            divisio
          </span>
        </Link>

        {/* Desktop nav links — centered independent of logo/CTA */}
        <div
          style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", alignItems: "center", gap: "var(--spacing-14)", whiteSpace: "nowrap" }}
          className="hidden md:flex"
        >
          <Link href={aboutLink.href} style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-medium)", color: "var(--text)", transition: "color 0.15s", whiteSpace: "nowrap", flexShrink: 0 }}>
            {aboutLink.label}
          </Link>

          {/* Product dropdown */}
          <div style={{ position: "relative" }} ref={dropRef} onMouseEnter={openProduct} onMouseLeave={closeProduct}>
            <Link
              href="/product"
              onFocus={openProduct}
              onBlur={closeProduct}
              onClick={() => setProductOpen(false)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: "var(--font-size-sm)", fontFamily: "var(--font-body)", fontWeight: "var(--font-weight-medium)",
                color: isProductActive ? "var(--brand)" : "var(--text)",
                display: "flex", alignItems: "center", gap: "var(--spacing-2)", padding: "var(--spacing-0)",
                transition: "color 0.15s",
              }}
            >
              Product
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transition: "transform 0.15s", transform: productOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            {productOpen && (
              <div
                style={{ position: "fixed", top: "52px", left: "50%", transform: "translateX(-50%)" }}
                onMouseEnter={openProduct}
                onMouseLeave={closeProduct}
              >
              <div style={{
                background: "var(--surface)",
                border: "1px solid var(--border)", borderRadius: "var(--radius-4)",
                padding: "var(--spacing-10)", width: "min(92vw, 1040px)", boxShadow: "var(--shadow-lg)",
                whiteSpace: "normal",
              }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "var(--spacing-6)" }}>
                  {productCategories.map((cat) => (
                    <div key={cat.title}>
                      <div style={{ fontSize: "var(--font-size-xs)", fontWeight: "var(--font-weight-semibold)", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--brand)", padding: "0 var(--spacing-3)", marginBottom: "var(--spacing-3)" }}>
                        {cat.title}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        {cat.items.map((f) => (
                          <Link
                            key={f.label} href={f.href}
                            onClick={() => setProductOpen(false)}
                            className="product-link"
                            style={{ display: "flex", alignItems: "center", gap: "var(--spacing-3)", padding: "var(--spacing-3)", borderRadius: "var(--radius-2)" }}
                          >
                            <span className="product-link-icon" style={{
                              display: "inline-flex", alignItems: "center", justifyContent: "center",
                              width: 26, height: 26, borderRadius: "var(--radius-2)", flexShrink: 0,
                              background: "var(--brand-dim)", color: "var(--brand)",
                            }}>
                              <HugeiconsIcon icon={f.icon} size={15} strokeWidth={2} />
                            </span>
                            <div className="product-link-text" style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-medium)", color: pathname === f.href ? "var(--brand)" : "var(--text)", whiteSpace: "nowrap" }}>{f.label}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <style>{`
                  .product-link { transition: background 0.18s ease, transform 0.18s ease; }
                  .product-link:hover { background: var(--brand-dim); transform: translateX(2px); }
                  .product-link-icon { transition: background 0.18s ease, color 0.18s ease; }
                  .product-link:hover .product-link-icon { background: var(--text); color: var(--on-brand); }
                  .product-link-text { transition: color 0.18s ease; }
                  .product-link:hover .product-link-text { color: var(--brand); }
                `}</style>
              </div>
              </div>
            )}
          </div>

          {topLinks.map((l) => (
            <Link key={l.href} href={l.href} style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-medium)", color: "var(--text)", transition: "color 0.15s", whiteSpace: "nowrap", flexShrink: 0 }}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA — stays right-aligned while links float centered */}
        <div className="hidden md:flex" style={{ alignItems: "center" }}>
          <Button href="https://app.divisio.neerajraisinghani.com" size="sm" hierarchy="primary" shape="rounded">Get started</Button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: "var(--spacing-2)", color: "var(--text)" }} aria-label="Toggle menu">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            {mobileOpen
              ? <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              : <><line x1="3" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><line x1="3" y1="14" x2="13" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>
            }
          </svg>
        </button>
      </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", padding: "var(--spacing-8) var(--spacing-12) var(--spacing-10)", display: "flex", flexDirection: "column", gap: "var(--spacing-1)" }}>
          <Link href={aboutLink.href} style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", padding: "7px 0" }} onClick={() => setMobileOpen(false)}>{aboutLink.label}</Link>
          <Link href="/product" style={{ fontSize: "var(--font-size-xs)", fontWeight: "var(--font-weight-semibold)", letterSpacing: "0.08em", textTransform: "uppercase", color: isProductActive ? "var(--brand)" : "var(--text-3)", padding: "var(--spacing-4) 0 var(--spacing-2)" }} onClick={() => setMobileOpen(false)}>Product</Link>
          {productFeatures.map((f) => (
            <Link key={f.label} href={f.href} style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", padding: "7px 0" }} onClick={() => setMobileOpen(false)}>{f.label}</Link>
          ))}
          <div style={{ borderTop: "1px solid var(--border)", marginTop: "var(--spacing-4)", paddingTop: "var(--spacing-4)", display: "flex", flexDirection: "column", gap: "var(--spacing-1)" }}>
            {topLinks.map((l) => (
              <Link key={l.href} href={l.href} style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", padding: "7px 0" }} onClick={() => setMobileOpen(false)}>{l.label}</Link>
            ))}
          </div>
          <Button href="https://app.divisio.neerajraisinghani.com" size="md" hierarchy="primary" shape="rounded" style={{ marginTop: "var(--spacing-5)", width: "100%", justifyContent: "center" }}>Get started</Button>
        </div>
      )}
    </nav>
  );
}
