# Divisio Marketing Site — Information Architecture

Produced with the `information-architecture` skill, from `PRODUCT_ROADMAP.md` only. The current live site's structure and copy were deliberately ignored as input.

## 1. Executive Summary

Divisio's product thesis is **"effortless visibility over configurable control"** — every roadmap decision either adds visibility (dashboards, insights, reminders) or rejects admin/configuration overhead (roles, approval, budgets, modes). The site's structure should mirror that thesis: lead with the two things a competitor can't easily copy — the **ghost-member invite / friend-cascade loop** and the **friction-at-entry tools** (Telegram bot, receipt upload) — rather than leading with "debt simplification," which Splitwise already has a version of.

**Gap stated per the skill's data-availability rule:** no card sort, tree test, or first-click test was run — there is no user research to validate labels or groupings against real audience mental models. The structure below is a reasoned hypothesis from the product roadmap alone, not a validated IA. Recommend a closed card sort with 5–8 target users (trip organizers, flatmates, friend-group members) before finalizing nav labels.

## 2. Audience & Mental Models (inferred, not tested)

No audience research exists in the roadmap beyond one answered strategic question: **no beachhead segment** — trips, flatmates, and friend groups are treated as equally primary, with no feature gating by segment. So the IA should not fork into segment-specific nav paths (no "For Trips" / "For Flatmates" top-level split) — one product, optionally-labeled use cases, consistent with roadmap decision on beachhead user (Open Questions #1).

Likely visitor mental model, inferred from positioning: *"I've used Splitwise, it's exhausting / my group never settles up — is this different, and how?"* — so the IA should answer **"how is this different"** before **"what are the full feature mechanics."**

## 3. Sitemap

**Pattern: hub-and-spoke**, with the homepage as the cornerstone and each differentiator and product-mechanic getting a dedicated detail page reachable from hub sections — not a strict tree (product mechanics cross-reference each other, e.g. Multi-Currency references Debt Simplification).

```
/ (Home — the hub)
├── /how-it-works              (friction-at-entry: Telegram bot + receipt upload + ghost-invite flow)
├── /product                   (hub for product mechanic detail pages)
│   ├── /product/debt-simplification
│   ├── /product/flexible-splits        (equal / exact / percentage / itemized)
│   ├── /product/real-time-balances
│   ├── /product/group-management       (no-roles, exit/leave, ghost debt, metadata editing)
│   ├── /product/settle-summary         (settle flow, partial payments, payment methods)
│   ├── /product/multi-currency
│   └── /product/ai-insights
├── /switch-from-splitwise      (import tooling — currently has zero presence on the site)
├── /use-cases                  (trips / flatmates / friend groups — suggestion-only, not gated)
├── /security-and-privacy       (record-keeping-tool-only posture, ghost-member consent, data handling)
├── /faq
├── /changelog
├── /about
├── /contact
├── /privacy
└── /terms
```

**Cross-references (non-hierarchy relationships):**
- `/product/debt-simplification` ↔ `/product/multi-currency` (simplification nets in one settlement currency)
- `/product/group-management` ↔ `/security-and-privacy` (ghost debt / exit behavior is also a trust claim)
- `/how-it-works` ↔ `/product/*` (friction-at-entry tools feed into every product mechanic)
- `/switch-from-splitwise` ↔ `/faq` (import mechanics answer a likely FAQ question too — keep both, cross-link)

## 4. URL Structure

Pattern already in use by the current codebase (`/product/[mechanic]`) is sound — kept as the one convention, applied consistently:

```
/                              home
/how-it-works                  flat page
/product                       section landing
/product/[mechanic]            detail page, one per differentiator
/switch-from-splitwise         flat page
/use-cases                     flat page (single page, not per-segment URLs — no beachhead segment)
/security-and-privacy          flat page
/faq                           flat page
/changelog                     flat page
/about /contact /privacy /terms flat pages
```

No dates, no session params, all lowercase-hyphenated — matches existing convention, no change needed here.

## 5. Navigation

**Primary nav (5–6 items max):**
1. How it works
2. Product *(dropdown → the 7 mechanic pages)*
3. Switch from Splitwise
4. Use cases
5. FAQ

**Utility nav (top-right):** Contact · "Get started" CTA button

**Footer nav (comprehensive):**
- Product: the 7 mechanic links
- Company: About · Changelog · Use Cases · FAQ · Contact
- Trust: Security & Privacy · Terms · Privacy Policy
- Switch: Switch from Splitwise

**Breadcrumbs:** only needed under `/product/*` (2 levels deep) — `Home / Product / Debt Simplification`.

## 6. Taxonomy

**Categories (controlled, 7 — the product mechanics):** Debt Simplification · Flexible Splits · Real-Time Balances · Group Management · Settle Summary · Multi-Currency · AI Insights. One mechanic, one page — no overlap by design (each is already a discrete roadmap decision area).

**Use-case tags (not a structural nav fork, just optional on-page labeling):** Trips · Flatmates · Friend Groups — applied only as copy/icon flavor on `/use-cases`, never gating content, consistent with the roadmap's explicit "suggestion-only, never gates functionality" rule.

## 7. Labels (unvalidated — flagged)

- **"Product" not "Features"** — "Features" reads like a checklist/comparison page; "Product" supports deeper mechanic pages with real explanation, matching how dense the roadmap's mechanics actually are.
- **"How it works" not "Getting Started"** — the real hook is the friction-at-entry story (bot/receipt-upload/ghost-invite), which is a *differentiation* narrative, not an onboarding tutorial.
- **"Switch from Splitwise" not "Import" or "Migration"** — names the competitor directly, which the roadmap's own positioning implicitly invites (#52 exists specifically to win Splitwise users).
- **Avoid "Solutions" and "Resources"** — both are catch-all labels the skill's own failure-pattern list warns against; nothing in the roadmap needs either.
- **Label validation gap:** none of the above have been tree-tested. Recommend a first-click test on the primary nav labels before launch.

## 8. Implementation Notes

- `/product/group-management` is the one page most likely to need expansion — it currently has no equivalent concept on the roadmap-driven list (the live site deleted its features pages during this session's work; re-platform content under `/product/*` rather than the old `/features/*` path).
- `/security-and-privacy` is new — the roadmap explicitly surfaces real legal risk (#42) that has zero current website presence; this page functions as both a trust page and a soft legal-disclosure surface ("we don't touch your money," ghost-member consent).
- `/switch-from-splitwise` is new and currently has zero presence on the live site despite being a fully finalized decision (#52) — this is the single highest-leverage missing page given it directly answers "why should I switch."
