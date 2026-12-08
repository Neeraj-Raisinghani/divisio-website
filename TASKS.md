# Divisio Website — Task Tracker

Each task includes: what needs to be done, exactly how to do it, and why it matters.

> **This table is the single source of truth for task status.** Every time a task is requested, started, blocked, or finished — update the matching row (or add a new one) right here. Don't let this drift out of sync with the detailed sections below.

## Master Task Log

| # | Task | Status | Blocker / Notes |
|---|---|---|---|
| 1 | App Screenshot | ✅ Done | `public/divisio.png` added and wired into the homepage. |
| 2 | Demo Video | ⬜ Not started | No video embedded yet — placeholder was never replaced. |
| 3 | Contact Form Backend | ⬜ Not started | No `/api/contact` route exists; forms still don't send anywhere. |
| 4 | Email Address | ⏸️ Needs confirmation | Still `neeraj@divisio.in` everywhere — confirm this is the final address. |
| 5 | LinkedIn URL | ⏸️ Needs confirmation | Still `linkedin.com/in/neerajraisinghani` — confirm slug is correct. |
| 6 | App and Demo URLs | 🟡 Partially done | CTAs now point to `https://app.divisio.neerajraisinghani.com` (updated from placeholder), but not yet extracted into a shared `src/lib/config.ts` — still hardcoded in ~5 files. |
| 7 | Brand Colors | ✅ Done | `--brand` is the real orange (`--color-orange-500`), not the placeholder indigo. |
| 8 | Logo / Wordmark | ⏸️ Needs confirmation | Navbar/Footer still render `divisio` as styled text, no SVG logo. **Action: user to create the logo in Gemini**, then hand off the exported file for integration. |
| 9 | Favicon | 🟡 Partially done | `favicon.ico` exists; `apple-touch-icon.png` / web manifest not confirmed. |
| 10 | Per-page Metadata (SEO) | 🟡 Partially done | Most pages have `metadata` exports; `/contact` is a client component and still missing one. |
| 11 | OG Image | ✅ Done (different method) | Implemented as a dynamic `src/app/opengraph-image.tsx` (Satori) instead of a static PNG — same outcome. |
| 12 | Privacy Policy Page | ⬜ Not started | `/privacy` still 404s. Specific requirements now added (ghost-member consent disclosure, AI/LLM data-sharing disclosure) from the app's legal risk assessment — see full task entry. |
| 13 | Terms of Use Page | ⬜ Not started | `/terms` still 404s. Specific disclaimer language now added (payment-processor confusion, dispute/liability) from the app's legal risk assessment — see full task entry. |
| 14 | Sitemap | ✅ Done | `src/app/sitemap.ts` exists. |
| 15 | Canonical Domain & metadataBase | ✅ Done | Set in `src/app/layout.tsx`. |
| 16 | Vercel Analytics | ⬜ Not started | `@vercel/analytics` not in `package.json`. |
| 17 | Mobile Nav Active States | ⬜ Not started | Mobile menu links still don't highlight the current page. |
| 18 | Testimonials | ✅ Resolved (deferred honestly) | Fabricated-quote `TestimonialMarquee.tsx` deleted — never shipped real users' words as genuine. Replaced with an honest founder note (`FounderNote.tsx`) on the homepage. Revisit with real testimonials once actual users exist. |
| 19 | Changelog — Keep It Updated | 🔁 Ongoing | Living task — update with every release. |
| 20 | Custom 404 Pages per Subdomain | ⬜ Blocked | Needs the 3 subdomains confirmed before work can start. |
| 21 | Add Sileo to the app | ⬜ Blocked | Needs confirmation of which repo "the app" refers to. |
| 22 | Split Type Feature Pages | 🟡 Partially done | 4 of 7 nav-linked split types have real pages; 3 are live 404s; 5 more (income/headcount/usage/time/custom-formula) not started and not yet decided on. See section 22 below for the full breakdown. |
| 23 | Group / App Feature Set (product decisions) | ✅ Decided (nothing built yet) | All 19 app-level feature candidates now resolved (approved / rejected / future / split-path) — see section 23 for the full log. Note: this repo is the marketing site only; actual build happens in the app repo. |
| 24 | App Onboarding / First-Run Experience & Empty States | 🟡 Queued, not started | Surfaced in the round-2 senior-director gap audit (`PRODUCT_ROADMAP.md` decision #43) — what a brand-new user with zero groups/friends/expenses sees on first login was never designed, nor was an empty group's first-expense state. Needs a dedicated planning session (skeleton diagram + full journey), not an inline decision. |
| 25 | Website Content Alignment with Product Roadmap | ⬜ Not started | Site content (homepage, use-cases, product pages) needs a full pass to match everything already decided in `PRODUCT_ROADMAP.md` — current site lags several app-level decisions. See section 25. |
| 26 | Market Free-Text Expense Logging (channel-agnostic) | ⬜ Not started | Add a site section for "log an expense by just sending a text" — describe the capability generically, do not name Telegram or any specific channel/bot. See section 26. |
| 27 | App Analytics Stack | ⬜ Not started | Decided: Google Analytics, Google Search Console, Google Tag Manager, and PostHog — all on the **app** (not this website). Surfaced in the round-4 senior-director gap audit (`PRODUCT_ROADMAP.md` decision #49) — adding any analytics tool reopens the legal risk assessment (#42), since user behavior data now goes to additional third parties not covered in the existing Privacy Policy draft language. |
| 28 | Redis Infrastructure | ⬜ Not started | Decided: Redis will be set up for the app (`PRODUCT_ROADMAP.md` decision #62). No tech-stack doc exists in this repo (website only) — tracked here since there's nowhere else to check it against. Exact usage (caching, rate-limiting, etc.) to be detailed at implementation time. |
| 29 | About Page — Use Cases Section Real Images | ⬜ Not started | `src/components/about/UseCasesTabs.tsx` currently uses placeholder `picsum.photos` images (24 total, one per scenario across 6 tabs: Friend trips, Flatmates, Friend groups, Couples, Events, Work groups). User is generating the real images via their own AI agent. See section 29 for the exact spec to follow. |
| 30 | Logging Capabilities Section — Replace Image | ⬜ Not started | `src/components/product/LoggingCapabilitiesSection.tsx` currently uses `/divisio.png` at a fixed 4:3 (`aspectRatio: "4 / 3"`) aspect ratio. User is planning to swap it for a new image. See section 30 for the exact spec to follow. |
| 31 | "Find Your Way Around" Cards — Replace Placeholder Images | ⬜ Not started | `src/components/product/SubPagesSection.tsx`'s `ChromaGrid` feature cards (product page). All 20 features use a seeded `picsum.photos` placeholder (same approach as section 29's `UseCasesTabs.tsx`). User will swap in real images later. See section 31 for the exact spec to follow. |
| 32 | Run the Whole Site Through the Anti-Slop Skill | ⬜ Not started | Every page needs a pass through the `design-taste-frontend` (anti-slop) skill to catch generic/templated patterns site-wide, not just section by section. See section 32. |
| 33 | Slack Integration | ⬜ Not started | User flagged Slack as an upcoming channel alongside the existing Telegram bot (both on the **app**, not this website). No spec yet — scope, auth, and feature parity with the Telegram bot to be decided before any site copy or product page is written. |
| 34 | Sub-Product Page Template — Replace Placeholder Image | ⬜ Not started | `src/components/product/ProductPageTemplate.tsx` currently renders the shared `AppScreenshot` placeholder in its 16:9 image section (section 2 of 18) on every page built from the template. User will change this image later. |

**Legend:** ✅ Done · 🟡 Partially done · ⏸️ Needs confirmation/decision · ⬜ Not started · 🔁 Ongoing · 🚫 Blocked

---

## 1. App Screenshot

**What:** Replace the grey placeholder box on the home page with a real screenshot of the Divisio app.

**Why:** The placeholder exists only as a structural marker. A real screenshot is the single most persuasive element on a product landing page — it answers "what does this actually look like?" before the visitor has to imagine it. Visitors who can see the UI before signing up convert at a significantly higher rate.

**How:**
1. Take a screenshot of the app at a wide viewport (1280×800 minimum). Crop to show the most compelling view — ideally a populated group with a settle-up card visible.
2. Save it as `public/screenshot.png` (or `.webp` for better compression).
3. Open `src/app/page.tsx` and find the section labelled `{/* App screenshot */}`.
4. Replace the entire inner content of that `div` with:
   ```tsx
   import Image from "next/image";

   <div style={{ position: "relative", width: "100%", aspectRatio: "16/9" }}>
     <Image
       src="/screenshot.png"
       alt="Divisio app — group expense view with settle-up summary"
       fill
       style={{ objectFit: "cover", borderRadius: 16 }}
       priority
     />
   </div>
   ```
5. Add `priority` because this image is above the fold and should not lazy-load.
6. Optionally add a second screenshot for the mobile view and use `srcSet` or a separate `<picture>` element.

---

## 2. Demo Video

**What:** Replace the play-button placeholder on the home page with a real embedded video showing the app in use.

**Why:** Video is the fastest way to communicate a flow-based product. Expense splitting is a multi-step process — creating a group, logging expenses, hitting settle up. Text describes it; video proves it. A 60-second walkthrough removes the biggest objection ("I don't understand how it works") before the visitor reaches the CTA.

**How — YouTube embed:**
1. Upload your demo video to YouTube (unlisted is fine).
2. From the video page, click Share → Embed → copy the `src` URL (format: `https://www.youtube.com/embed/VIDEO_ID`).
3. In `src/app/page.tsx`, find the section labelled `{/* Demo video */}`.
4. Replace the placeholder `div` contents with:
   ```tsx
   <iframe
     src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
     title="Divisio demo"
     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
     allowFullScreen
     style={{ width: "100%", height: "100%", border: "none" }}
   />
   ```
5. The outer container already has `aspectRatio: "16/9"` and rounded borders — no other changes needed.

**How — Loom embed (alternative):**
1. Record in Loom, click Share → Embed.
2. Use the Loom embed URL (`https://www.loom.com/embed/VIDEO_ID`) in the same `<iframe>` above.

---

## 3. Contact Form Backend

**What:** Wire the contact form so that submitted messages actually reach you. Currently both forms (on `/contact` and on the home page contact banner) call `setSent(true)` immediately — nothing is sent anywhere.

**Why:** If a user reports a bug or asks a question through the form, it disappears silently. This is a trust and support problem that gets worse after launch.

**How — Option A: Resend (recommended, simplest):**
1. Sign up at resend.com — free tier allows 3,000 emails/month.
2. Install the package:
   ```bash
   npm install resend
   ```
3. Create `src/app/api/contact/route.ts`:
   ```ts
   import { Resend } from "resend";
   import { NextResponse } from "next/server";

   const resend = new Resend(process.env.RESEND_API_KEY);

   export async function POST(req: Request) {
     const { name, email, message } = await req.json();
     await resend.emails.send({
       from: "Divisio Contact <onboarding@resend.dev>",
       to: "neeraj@divisio.in",
       subject: `Message from ${name}`,
       text: `From: ${name} <${email}>\n\n${message}`,
     });
     return NextResponse.json({ ok: true });
   }
   ```
4. Add `RESEND_API_KEY=re_xxxx` to `.env.local` (get it from your Resend dashboard).
5. Update the form `onSubmit` handler in `src/app/contact/page.tsx` and the `ContactBanner` component in `src/app/page.tsx`:
   ```ts
   async function handleSubmit(e: React.FormEvent) {
     e.preventDefault();
     await fetch("/api/contact", {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify(form),
     });
     setSent(true);
   }
   ```
6. Add `RESEND_API_KEY` as an environment variable in your Vercel project settings (Settings → Environment Variables).

**How — Option B: Formspree (no backend code at all):**
1. Sign up at formspree.io and create a form — you get a form endpoint URL like `https://formspree.io/f/xabcdefg`.
2. Change the form's `action` to that URL and `method` to `POST`. Formspree handles delivery and gives you a dashboard.

---

## 4. Email Address

**What:** Confirm and update the email address used across the site. Currently set to `neeraj@divisio.in` in three places: the footer, the `/contact` page, and the About page.

**Why:** If this email doesn't exist or goes to the wrong inbox, every contact attempt from the site is lost.

**How:**
1. Decide on the email — either a personal address (`neeraj@...`) or a product one (`hello@divisio.in`, `support@divisio.in`).
2. Search and replace across the codebase:
   ```bash
   grep -r "neeraj@divisio.in" src/
   ```
3. Update each occurrence with the correct address.
4. If using a custom domain email, set it up via your domain registrar or use Resend/Postmark to receive on that address.

---

## 5. LinkedIn URL

**What:** Confirm the LinkedIn profile URL. Currently set to `linkedin.com/in/neerajraisinghani` in the footer, contact page, and About page.

**Why:** A broken or wrong LinkedIn link looks unprofessional and loses a trust signal — people check the builder's profile to evaluate credibility.

**How:**
1. Go to your LinkedIn profile → Edit public profile URL → confirm the exact slug.
2. Search for the current value:
   ```bash
   grep -r "neerajraisinghani" src/
   ```
3. Update all occurrences if the slug differs.

---

## 6. App and Demo URLs

**What:** Replace the two placeholder URLs used in every CTA button across the site:
- `https://app.divisio.in` → the real app URL
- `https://app.divisio.in/demo` → the real demo account URL

**Why:** Every CTA on the site points to these URLs. If they 404 or redirect incorrectly, the entire conversion funnel breaks.

**How:**
1. Once your app is deployed, find all occurrences:
   ```bash
   grep -r "app.divisio.in" src/
   ```
2. Replace with the real URLs. Consider extracting them to a config file to avoid updating 10+ places manually in future:
   Create `src/lib/config.ts`:
   ```ts
   export const APP_URL = "https://app.divisio.in";
   export const DEMO_URL = "https://app.divisio.in/demo";
   ```
   Then import and use `APP_URL` and `DEMO_URL` in every component instead of hardcoding the strings.

---

## Font Decision (Locked)

**Bricolage Grotesque is the approved display font — keep it.**

The team reviewed the font and confirmed Bricolage Grotesque is the right choice for headings and display text. Do not replace or swap it. It is loaded via `next/font/google` in `src/app/layout.tsx` as `--font-display`. DM Sans remains the body font (`--font-body`).

---

## 7. Brand Colors

**What:** Replace the placeholder indigo palette with Divisio's real brand colors once they are decided.

**Why:** The current palette (`#4F6EF7` indigo, `#F0A050` amber) is a reasonable neutral placeholder but it isn't a deliberate brand decision. A distinctive, considered color palette is a core part of product identity and makes the site memorable.

**How:**
1. All color tokens live in one place: `src/app/globals.css`, inside the `:root` block.
2. The tokens to update and what they control:

   | Token | Current value | Controls |
   |---|---|---|
   | `--brand` | `#4F6EF7` | CTA buttons, active nav links, accent text |
   | `--brand-dim` | `rgba(79,110,247,0.12)` | Chip backgrounds, feature section tints |
   | `--brand-border` | `rgba(79,110,247,0.25)` | Chip outlines |
   | `--settle` | `#F0A050` | Settle-up card accent, changelog badge |
   | `--settle-dim` | `rgba(240,160,80,0.12)` | Settle card background tint |
   | `--bg` | `#0C0C14` | Page background |
   | `--surface` | `#13131E` | Card backgrounds |
   | `--surface-2` | `#1A1A28` | Nested elements, input backgrounds |
   | `--text` | `#E6E6F0` | Primary text |
   | `--text-2` | `#9898B8` | Secondary / body text |
   | `--text-3` | `#55556A` | Captions, labels, placeholders |

3. Update `--brand` to your primary color. Derive `--brand-dim` by adding `0.12` opacity and `--brand-border` by adding `0.25` opacity to the same hue.
4. Test that the brand color has sufficient contrast on `--surface` (aim for WCAG AA: 4.5:1 for body text, 3:1 for large text). Use https://webaim.org/resources/contrastchecker/ to verify.

---

## 8. Logo / Wordmark

**What:** The navbar and footer currently render `divisio` as plain text. Replace with a proper SVG logo or styled wordmark when ready.

**Next step (owner: user):** Create the logo in Gemini. Once generated, export/save it and hand it off here so it can be wired into the navbar, footer, favicon, and OG image.

**Why:** A text-only wordmark works for launch but an actual logo — even a simple typographic lockup — signals a more finished product. It also allows for a favicon and OG image that carry a consistent mark.

**How:**
1. Export the logo as an SVG.
2. Save it to `public/logo.svg`.
3. In `src/components/Navbar.tsx`, replace the `<Link>` wordmark text with:
   ```tsx
   import Image from "next/image";
   <Link href="/">
     <Image src="/logo.svg" alt="Divisio" width={100} height={28} priority />
   </Link>
   ```
4. Do the same in `src/components/Footer.tsx`.
5. Consider a monochrome (white) version of the logo for the dark background, saved as `public/logo-white.svg`.

---

## 9. Favicon

**What:** Replace the default Next.js favicon at `src/app/favicon.ico` with the Divisio favicon.

**Why:** The favicon appears in browser tabs, bookmarks, and when the site is saved to a phone home screen. A default Next.js icon on a live product looks unfinished.

**How:**
1. Create a square icon (1024×1024 PNG) — typically a simplified mark or monogram from the logo.
2. Generate a favicon package at https://realfavicongenerator.net — it outputs `favicon.ico`, `apple-touch-icon.png`, and a web manifest.
3. Replace `src/app/favicon.ico` with the generated file.
4. Add the `apple-touch-icon.png` to `public/`.
5. In `src/app/layout.tsx`, add to the `metadata` export:
   ```ts
   icons: {
     icon: "/favicon.ico",
     apple: "/apple-touch-icon.png",
   },
   ```

---

## 10. Per-page Metadata (SEO)

**What:** Add page-specific `title` and `description` metadata to every page. Currently all pages inherit the generic root metadata from `layout.tsx`.

**Why:** Search engines use the page title and description in results. A `/features/debt-simplification` page that shows "Divisio — Split expenses, not friendships." in search results instead of "Debt Simplification — Divisio" misses the keyword and confuses visitors about what the page covers.

**How:**
Add the following export to each page file:

`src/app/features/debt-simplification/page.tsx`:
```ts
export const metadata = {
  title: "Debt Simplification — Divisio",
  description: "How Divisio uses a graph-reduction algorithm to settle group expenses in the minimum number of payments.",
};
```

`src/app/features/flexible-splits/page.tsx`:
```ts
export const metadata = {
  title: "Flexible Splits — Divisio",
  description: "Split equally, by exact amounts, percentages, or shares. Every group scenario handled.",
};
```

`src/app/features/real-time-balances/page.tsx`:
```ts
export const metadata = {
  title: "Real-time Balances — Divisio",
  description: "Group balances update the moment an expense is added. Powered by Supabase Realtime.",
};
```

`src/app/features/group-management/page.tsx`:
```ts
export const metadata = {
  title: "Group Management — Divisio",
  description: "Create unlimited groups for trips, flats, and squads. Invite via link, track full history.",
};
```

`src/app/features/settle-summary/page.tsx`:
```ts
export const metadata = {
  title: "Settle Summary — Divisio",
  description: "One screen showing exactly who pays whom — shareable directly to WhatsApp.",
};
```

`src/app/use-cases/page.tsx`:
```ts
export const metadata = {
  title: "Use Cases — Divisio",
  description: "Friend trips, flatmates, group outings. See how Divisio handles every shared expense scenario.",
};
```

`src/app/about/page.tsx`:
```ts
export const metadata = {
  title: "About — Divisio",
  description: "Why Divisio was built, and who built it.",
};
```

`src/app/contact/page.tsx`:
```ts
export const metadata = {
  title: "Contact — Divisio",
  description: "Get in touch with questions, bug reports, or feature requests.",
};
```

---

## 11. OG Image (Social Sharing Preview)

**What:** Add an Open Graph image that appears when the site URL is shared on WhatsApp, Twitter, LinkedIn, or iMessage.

**Why:** Without an OG image, link previews show a blank card or auto-extract an arbitrary image. Given that the target audience shares links over WhatsApp, a well-designed preview card significantly increases click-through from shares.

**How:**
1. Design a 1200×630px image. It should include: the Divisio logo/wordmark, the tagline "Split expenses, not friendships.", and a clean version of the app UI or brand color background. Export as PNG.
2. Save it to `public/og-image.png`.
3. In `src/app/layout.tsx`, update the `openGraph` metadata:
   ```ts
   openGraph: {
     title: "Divisio — Split expenses, not friendships.",
     description: "Track shared expenses and settle up with the fewest transactions possible.",
     type: "website",
     images: [{ url: "/og-image.png", width: 1200, height: 630 }],
   },
   ```
4. Also add Twitter card metadata:
   ```ts
   twitter: {
     card: "summary_large_image",
     title: "Divisio — Split expenses, not friendships.",
     description: "Track shared expenses and settle up with the fewest transactions possible.",
     images: ["/og-image.png"],
   },
   ```
5. Test the preview at https://opengraph.xyz before launch.

---

## 12. Privacy Policy Page

**What:** Create a `/privacy` page with Divisio's privacy policy. Currently linked in the footer but shows a 404.

**Why:** A privacy policy is legally required if you collect any personal data — which a contact form and user accounts both do. Without one, you are exposed to complaints under India's DPDP Act (Digital Personal Data Protection Act, 2023) and any other jurisdiction your users are in. Hosting providers and payment processors often also require one.

**How:**
1. Create `src/app/privacy/page.tsx`.
2. The policy must at minimum cover:
   - What data you collect (names, emails from the contact form; account data from app sign-ups)
   - How you use it (to respond to messages, to operate the service)
   - Whether you share it with third parties (Supabase, Vercel, Resend — name them)
   - How users can request deletion
   - Contact information for privacy queries
3. Use a privacy policy generator (e.g. https://www.iubenda.com or https://privacypolicygenerator.info) as a starting point, then customise for Divisio's specific stack.
4. Once the page exists, the footer link will resolve automatically (the `href="/privacy"` is already in `Footer.tsx`).

**Updated requirements from the app-level legal risk assessment** (`PRODUCT_ROADMAP.md` decision #42 — full scoring there), specific to how the Divisio **app** actually works, not just the generic website boilerplate above:
- **Ghost-member data disclosure (scored High risk):** a person added as a ghost/placeholder member (via phone/email, before they've ever signed up — see app roadmap #13) has their personal data collected without having agreed to anything yet. This needs its own disclosure — not just buried in the general Privacy Policy a non-user would never see — delivered **inside the ghost-member invite email itself**: "You've been added to a shared expense. [Adder]'s account added your [email] to track a shared cost. Create an account to manage this, or request your data be removed if you don't want to be included."
- **Third-party AI data-sharing disclosure (scored Critical risk):** expense data (amounts, descriptions, names) is sent to a free-tier third-party LLM (OpenRouter) for AI Insights and Telegram-bot parsing. The Privacy Policy must explicitly disclose this, and — before launch — each specific free model actually in use needs its own data-retention/training policy checked individually (not assumed to be safe because it's "just AI").
- **Flagged for real legal review, not a generic generator template:** the ghost-member consent question and broader India DPDP Act compliance, given the combination of financial data + non-consenting third-party data involved. The generator mentioned in step 3 above is a fine starting point for the generic boilerplate sections, but these two specific points should get a professional pass before this goes live.
- **Analytics third-party disclosure (added — `PRODUCT_ROADMAP.md` decision #50):** the app uses Google Analytics, Google Search Console, Google Tag Manager, and PostHog — each sends user behavior data to a third party and needs its own disclosure line, same treatment as the AI/LLM one above. Not yet drafted.
- **Invite-link expiry email disclosure (added — `PRODUCT_ROADMAP.md` decision #56):** when a group invite link expires, the person who generated it receives an email with a one-click regenerate option — worth a brief mention in the policy alongside the other transactional-email disclosures (ghost-invite emails, reminders), since it's another case of the app emailing a user automatically based on account activity.

---

## 13. Terms of Use Page

**What:** Create a `/terms` page with Divisio's terms of service. Currently linked in the footer but shows a 404.

**Why:** Terms define acceptable use, limit liability, and establish the legal relationship between Divisio and its users. Required before accepting user accounts and especially before any monetisation.

**How:**
1. Create `src/app/terms/page.tsx`.
2. Cover at minimum:
   - What the service is and what it is not (not a financial service, not a payment processor)
   - User responsibilities (accurate information, not abusing the platform)
   - Divisio's right to suspend accounts
   - Limitation of liability
   - Governing law (India)
3. Use a terms of service generator as a starting point. Keep it plain English — the target audience is Indian consumers, not enterprise legal teams.

**Updated requirements from the app-level legal risk assessment** (`PRODUCT_ROADMAP.md` decision #42 — full scoring there):
- **Payment-processor confusion disclaimer (scored High risk):** "Divisio is a record-keeping tool only. We do not process, hold, or transfer money. 'Settling' a debt is a self-reported record of a payment that happened outside the app — we do not verify it occurred."
- **Dispute/liability disclaimer (scored Medium risk, but a clause worth having regardless):** "Divisio does not verify, adjudicate, or guarantee any debt, balance, or payment recorded by users. All amounts are self-reported. Disputes between users are the users' own responsibility; Divisio provides a flagging tool (see app roadmap decision #40) for visibility only and does not mediate disputes."

---

## 14. Sitemap

**What:** Add an auto-generated sitemap at `/sitemap.xml` so search engines can discover and index all pages.

**Why:** Without a sitemap, search engine crawlers have to discover pages by following links. For a new site with no inbound links yet, some pages — especially the feature sub-pages — may take months to be indexed. A sitemap guarantees all pages are submitted immediately.

**How:**
1. Create `src/app/sitemap.ts`:
   ```ts
   import { MetadataRoute } from "next";

   export default function sitemap(): MetadataRoute.Sitemap {
     const base = "https://divisio.in"; // replace with real domain
     const pages = [
       "",
       "/features",
       "/features/debt-simplification",
       "/features/flexible-splits",
       "/features/real-time-balances",
       "/features/group-management",
       "/features/settle-summary",
       "/use-cases",
       "/about",
       "/changelog",
       "/contact",
       "/privacy",
       "/terms",
     ];
     return pages.map((path) => ({
       url: `${base}${path}`,
       lastModified: new Date(),
       changeFrequency: path === "" ? "weekly" : "monthly",
       priority: path === "" ? 1 : 0.7,
     }));
   }
   ```
2. Update `base` once the production domain is confirmed.
3. After deploying, submit the sitemap URL (`https://divisio.in/sitemap.xml`) to Google Search Console.

---

## 15. Canonical Domain & metadataBase

**What:** Set `metadataBase` in `layout.tsx` so Next.js can generate absolute URLs for OG images, canonical links, and the sitemap.

**Why:** Without `metadataBase`, any metadata that uses a relative URL (like `/og-image.png`) will be output as a relative path, which many social platforms and search engines cannot resolve correctly.

**How:**
In `src/app/layout.tsx`, update the `metadata` export:
```ts
export const metadata: Metadata = {
  metadataBase: new URL("https://divisio.in"), // replace with real domain
  // ... rest of metadata
};
```

---

## 16. Vercel Analytics

**What:** Add Vercel Analytics to track page views, top pages, and traffic sources — without cookies, without GDPR friction.

**Why:** You need to know which pages visitors land on, how long they stay, and where they drop off. Without analytics, you are flying blind on what's working on the site. Vercel Analytics is the right choice here because the site is already on Vercel, it requires zero configuration, and it is privacy-first (no consent banner needed).

**How:**
1. In the Vercel dashboard, go to your project → Analytics tab → Enable.
2. Install the package:
   ```bash
   npm install @vercel/analytics
   ```
3. In `src/app/layout.tsx`, import and add the component:
   ```tsx
   import { Analytics } from "@vercel/analytics/react";

   export default function RootLayout({ children }) {
     return (
       <html lang="en">
         <body>
           <Navbar />
           <main>{children}</main>
           <Footer />
           <Analytics />
         </body>
       </html>
     );
   }
   ```
4. Deploy. Analytics will start showing data within 24 hours.

---

## 17. Mobile Nav Active States

**What:** In the mobile menu, the current page is not visually highlighted. On desktop, the active link uses `var(--text)` instead of `var(--text-2)`. The mobile menu does not apply this distinction.

**Why:** Users should always be able to see where they are in the site. This is a basic navigation convention and its absence makes the site feel slightly unfinished on mobile.

**How:**
In `src/components/Navbar.tsx`, inside the mobile menu block, update each `<Link>` to check `pathname`:
```tsx
<Link
  key={l.href}
  href={l.href}
  style={{
    fontSize: 14,
    color: pathname === l.href ? "var(--text)" : "var(--text-2)",
    padding: "7px 0",
    fontWeight: pathname === l.href ? 500 : 400,
  }}
  onClick={() => setMobileOpen(false)}
>
  {l.label}
</Link>
```
Do the same for the feature links under the Product section.

---

## 18. Testimonials (Post-launch)

**What:** Re-add a testimonials section to the home page with real quotes from actual users.

**Why:** The placeholder testimonials were removed because fabricated social proof does more damage than no social proof — visitors can often tell, and it undermines trust. Real quotes from real users, even 2–3 short ones, are among the highest-converting elements on a product landing page.

**How:**
1. Collect quotes from early users — WhatsApp messages, DMs, or a short Typeform asking "How would you describe Divisio to a friend?". Screenshot or note the person's name and city.
2. Add a `testimonials` array to `src/app/page.tsx` (the structure already existed — see git history if needed).
3. Render it between the features grid and the use-cases strip, using the same card style as the rest of the page.
4. Always include the person's name and at least their city for credibility. Do not use stock photos.

---

## 19. Changelog — Keep It Updated

**What:** Add a new entry to `src/app/changelog/page.tsx` with every meaningful release.

**Why:** A live changelog builds trust by showing the product is actively maintained. For a new product, it signals momentum — visitors who come back see things have shipped since their last visit. It is also one of the first things developers and product-minded users check.

**How:**
Each entry in `src/app/changelog/page.tsx` follows this structure:
```ts
{
  version: "0.2.0",
  date: "November 2025",
  label: "Beta",           // Alpha / Beta / General Availability
  changes: [
    "Description of change 1",
    "Description of change 2",
  ],
}
```
Add new entries at the top of the `entries` array so the newest release appears first.
Keep the language user-facing ("You can now split by percentage") rather than technical ("Added percentage split type to SplitModal component").

---

## 20. Custom 404 Pages per Subdomain

**What:** Show a different 404 page depending on which domain the visitor is on — one for the main marketing site and one each for up to three subdomains (exact subdomains TBD).

**Why:** A generic 404 with no context is a dead end. Each subdomain serves a different audience (marketing visitor vs. app user vs. blog reader vs. docs reader), so the 404 should match where they are — different copy, different CTA, different link back to the right home.

**How (single Next.js app, middleware approach):**

1. In `src/middleware.ts`, read the `host` header on every request, extract the subdomain, and set a response header `x-subdomain` so the 404 page can read it:
   ```ts
   import { NextResponse } from "next/server";
   import type { NextRequest } from "next/server";

   export function middleware(req: NextRequest) {
     const host = req.headers.get("host") ?? "";
     const subdomain = host.split(".")[0]; // "app", "blog", "docs", or "divisio" / "www"
     const res = NextResponse.next();
     res.headers.set("x-subdomain", subdomain);
     return res;
   }
   ```

2. In `src/app/not-found.tsx`, read that header with `next/headers` and render the right UI:
   ```tsx
   import { headers } from "next/headers";

   const configs = {
     app:  { title: "Page not found", cta: "Back to dashboard", href: "https://app.divisio.in" },
     blog: { title: "Post not found", cta: "Browse all posts",  href: "https://blog.divisio.in" },
     docs: { title: "Page not found", cta: "Go to docs home",   href: "https://docs.divisio.in" },
     _default: { title: "Page not found", cta: "Go home", href: "/" },
   };

   export default async function NotFound() {
     const sub = (await headers()).get("x-subdomain") ?? "_default";
     const c = configs[sub as keyof typeof configs] ?? configs._default;
     return (
       <main>
         <h1>{c.title}</h1>
         <a href={c.href}>{c.cta}</a>
       </main>
     );
   }
   ```

3. Style each variant to match its context — app 404 uses the app shell colours, marketing 404 uses the site's design system tokens.

**Blocked on:** Confirm the three subdomains and what each 404 should say / link to before building.

---

## 21. Add Sileo to the app

**What:** Add the `sileo` package to the Divisio **app** (not this marketing website repo).

**How:**
```
npm install sileo
```
Reference: https://sileo.aaryan.design/

**Note:** This repo is the marketing site — confirm which repo "the app" refers to before installing, and check what Sileo actually does/its docs before wiring it in.

---

## 22. Split Type Feature Pages

**What:** Build dedicated `/product/*` pages for every split type listed in the nav bar's "Splitting" category, and decide whether to build and ship the additional split types that exist in planning but aren't on the site anywhere yet.

**Why:** The nav bar dropdown lists 15 product-area links total, but only 4 have real page content (bundled together on the `flexible-splits` page). The other 11 are live links that 404 (corrected count from a senior copy audit — this section previously under-counted it as 3). A visitor who clicks any unbuilt link today hits a broken page — worse than not listing the link at all.

**Decision:** All sub-product pages will be built from a single shared template/layout (same structure, styling, and section pattern throughout) rather than bespoke pages per split type. **Nav dropdown cleanup is explicitly deferred** — fix the links only after all the pages behind them exist, not before.

| # | Split type | On nav bar? | Page built? | Status | Blocker / Why |
|---|---|---|---|---|---|
| 1 | Equal Split | Yes | Yes (`flexible-splits`) | Done | — |
| 2 | Exact Amount Split | Yes | Yes (`flexible-splits`) | Done | — |
| 3 | Percentage Split | Yes | Yes (`flexible-splits`) | Done | — |
| 4 | Shares / Weight-Based Split | Yes | Yes (`flexible-splits`) | Done | — |
| 5 | Adjustment Split | Yes (`/product/adjustment-split`) | No | **Not done — 404 live** | Nav link exists, page was never built. Needs a dedicated page or a redirect into `flexible-splits` until one is written. |
| 6 | Itemized Split | Yes (`/product/itemized-split`) | No | **Not done — 404 live** | Same as above. |
| 7 | Reimbursement / Refund Split | Yes (`/product/reimbursement-refunds`) | No | **Not done — 404 live** | Same as above. |
| 8 | Income-Based Split | No | No | Not started | Not linked anywhere yet. Needs a product decision first — see "Worth building?" below. |
| 9 | Headcount Split | No | No | Not started | Same — needs a product decision first. |
| 10 | Usage-Based Split | No | No | Not started | Same — needs a product decision first. |
| 11 | Time-Based Split | No | No | Not started | Same — needs a product decision first. |
| 12 | Custom Formula Split | No | No | Not started | Biggest lift of the five (needs a rule engine). Lowest priority — build only if users actually ask for it. |

**Worth building (8–12)?** Recommendation: hold off. Finish rows 5–7 first (they're already promised via the nav and currently broken), then revisit 8–12 based on real user requests rather than building ahead of demand — especially #12, which needs a custom rule engine for what is likely a very small slice of users.

**How (for rows 5–7, once prioritized):**
1. Copy the structure of `src/app/product/flexible-splits/page.tsx` (hero + card list with example numbers).
2. Create `src/app/product/adjustment-split/page.tsx`, `src/app/product/itemized-split/page.tsx`, `src/app/product/reimbursement-refunds/page.tsx`.
3. Use the worked examples already provided (see chat history / this doc) for each page's example numbers.
4. Add matching `metadata` exports per page 10 above.

---

## 23. Group / App Feature Set (product decisions)

**What:** This is a decision log for app-level (not website) features proposed from a Splitwise-style feature comparison. These belong in the actual Divisio **app**, not this marketing site — tracked here only so the decisions aren't lost. Confirm which repo "the app" is (same open question as Task 21) before any of these get built.

| # | Feature | Decision | Why / Notes |
|---|---|---|---|
| 1 | Group Dashboard | ✅ Approved — will build | Confirmed: total expenses, pending, balances, top spender etc. |
| 2 | Group Categories | ❌ Rejected (replaced) | No category at the group level — only **expense categories** (per-expense, not per-group). |
| 3 | Simplified Settlements | ✅ Already core | This is the debt-simplification engine — already the product's main feature. |
| 4 | Expense Approval | ❌ Rejected | Adds too much complexity for the value it brings. |
| 5 | Group Roles (Admin/Member/Viewer) | ❌ Rejected | Same reason as Expense Approval — unnecessary complexity. |
| 6 | Attach Bills & Receipts | ✅ Approved | Allowed when entering an expense (photo/PDF attach on expense entry). |
| 7 | Recurring Expenses | ✅ Already planned | Already on the nav bar (Insights) — page not built yet (see Task 22). |
| 8 | Settlement Reminders | ✅ Already planned | Already on the nav bar as "Payment Reminders" — page not built yet (see Task 22). |
| 9 | Group Budget | ❌ Rejected | Question raised: "why do we need this?" — no clear use case, dropped. |
| 10 | Event / Trip Mode | ❌ Rejected | Question raised: "why do we need trip as a feature?" — dropped; trips remain a *use case*, not a dedicated mode. |
| 11 | Pairwise Balances | ✅ Already covered | Clarified: opening any single expense (e.g. "Dinner ₹1,000") shows the per-person split within that expense — this is core expense-view behavior, not a separate feature to build. |
| 12 | Multi-Currency | ✅ Already planned | Already on the nav bar (Groups) — page not built yet (see Task 22). |
| 13 | Settle via UPI | ❌ Rejected — do not mention | Explicit instruction: do not mention UPI anywhere. Consistent with the India-branding removal done earlier this session. |
| 14 | Expense Templates | ✅ Covered by core Add Expense flow | Clarified: logging an expense is a modal with title, description, amount, split method, group selector, and file attach — no separate "template" feature needed beyond this standard flow. |
| 15 | Family Mode | ❌ Rejected | Question raised: "why we need this?" — dropped, no clear use case. |
| 16 | Housemate Mode | ❌ Rejected | Question raised: "why we have to highlight this as a separate feature?" — dropped; flatmates stay a use case, not a distinct mode. |
| 17 | AI Insights | ✅ Approved — will build | Confirmed: "we will AI insights for sure." |
| 18 | Group Goals | 🔮 Future / backlog | Confirmed as "a future feature we might be building" — not now, keep on the radar. |
| 19 | Group Lending | 🟡 Split into two paths | **In-group lending**: no new work needed — it's already just a normal expense where the payer is the lender and the split is 100% to the borrower (one person, zero others). **Standalone lending** (no group context, e.g. "I lent ₹X to Y" with no group): needs new logic — a separate lightweight ledger (lender, borrower, amount, date, note, optional attachment) outside the group/expense model. Recommendation: ship in-group lending for free now; build the standalone ledger only if users actually ask for it. |

**Legend:** ✅ Approved/already planned · ❌ Rejected · ⏸️ Needs decision · 🔮 Future/backlog · 🟡 Partially decided

---

## 24. App Onboarding / First-Run Experience & Empty States

**What:** Design the first-run experience for a brand-new Divisio user — what they see the moment they sign up with zero groups, zero friends, and zero expenses — plus the empty state for a newly-created group before its first expense is logged.

**Why:** Surfaced in a round-2 senior-director gap audit (`PRODUCT_ROADMAP.md` decision #43). Decision #41 already fixed *reactivation* (a reminder email when a group goes fully dormant), but *activation* — the very first thing a new user experiences — was never designed at all. A blank dashboard on day one is a bigger risk to whether someone ever becomes a real user than anything that happens after they've already succeeded once with the product.

**How:** Needs a dedicated planning session — a skeleton diagram of the full first-run journey (signup → first action → first success moment), not something to define inline alongside other decisions. Queued, not started.

**Status:** 🟡 Queued for a dedicated planning session whenever the user is ready.

---

## 27. App Analytics Stack

**What:** Instrument the Divisio app with Google Analytics, Google Search Console, Google Tag Manager, and PostHog.

**Why:** Surfaced in the round-4 senior-director gap audit (`PRODUCT_ROADMAP.md` decision #49). Several strategy decisions (a proposed north-star metric, a 15–20%/60-day feature kill-criteria rule) assume something is measuring usage, but nothing was ever instrumented. Also important: adding any analytics tool means user behavior data now flows to additional third parties — this **reopens the legal risk assessment (#42)** and needs its own disclosure added to the Privacy Policy draft language (Task 12), the same way the AI/LLM data-sharing disclosure was handled.

**How:** Wire up the four tools on the app (not this marketing website, which already has its own separate Vercel Analytics task — Task 16). Add the corresponding third-party disclosure to the Privacy Policy once instrumented.

**Status:** ⬜ Not started — decided which tools to use; implementation and the Privacy Policy update are still pending.

---

## 29. About Page — Use Cases Section Real Images

**What:** Replace the 24 placeholder `picsum.photos` images in the About page's "Use cases" section (`src/components/about/UseCasesTabs.tsx`) with real generated images — one per scenario, 4 scenarios across each of the 6 tabs (Friend trips, Flatmates, Friend groups, Couples, Events, Work groups).

**Why:** The visual panel's size is locked to a fixed ratio so every image crops identically regardless of which tab/scenario is active — placeholders are there only to hold that layout until real art exists.

**Exact spec for the replacement images:**
- **Aspect ratio: 4:3 (fixed)** — the right-hand visual panel is locked to `aspectRatio: "4 / 3"` in the component, so anything other than 4:3 gets center-cropped via `object-fit: cover`.
- **Resolution: 1200×900 minimum**, landscape orientation (matches the current placeholder dimensions already wired in).
- **Composition: subject centered** — cropping is symmetric from the middle of the frame.

**How:** Each scenario object in the `TABS` array has an `image: "https://picsum.photos/seed/.../1200/900"` field — swap each URL for the real asset's path (e.g. `/images/use-cases/trips-1.jpg`) once generated. No other code changes needed; the render logic already swaps in whatever `scenario.image` points to.

**Status:** ⬜ Not started — user generating images via their own AI agent.

---

## 30. Logging Capabilities Section — Replace Image

**What:** Replace the current image (`public/divisio.png`) used in the "Logging capabilities" product section with a new image.

**Why:** User wants to swap the current screenshot for a different visual now that the surrounding section copy has been tightened.

**Exact spec for the replacement image:**
- **Aspect ratio: 4:3 (fixed)** — the visual panel is locked to `aspectRatio: "4 / 3"` in `src/components/product/LoggingCapabilitiesSection.tsx:144`, so anything other than 4:3 gets center-cropped via `object-fit: cover; object-position: left center`.
- Currently referenced via `<img src="/divisio.png" ... />` at `src/components/product/LoggingCapabilitiesSection.tsx:149`.

**How:** Once the new asset is ready, drop it into `public/` and update the `src` (and `alt` text if the image content changes) at that line. No other code changes needed.

**Status:** ⬜ Not started — new image not yet provided.

---

## 31. "Find Your Way Around" Cards — Replace Placeholder Images

**What:** `src/components/product/SubPagesSection.tsx` renders the product page's "Find your way around." section as a `ChromaGrid` of feature cards (`src/components/reactbits/ChromaGrid.tsx`), one tab per category (Settling, Balances, Insights, Logging, Groups), 20 features total.

**Current state:** All 20 features use a seeded `picsum.photos` placeholder (`placeholderImage(title)` in `SubPagesSection.tsx`, seeded off the feature title so each card gets a stable-but-random photo) — user explicitly asked for this (matches the same placeholder approach used in `UseCasesTabs.tsx`, see section 29).

**How:** Once real art exists per feature, set that feature's `image` field directly in the `categories` array in `SubPagesSection.tsx` and have the render use `item.image ?? placeholderImage(item.title)` instead of always calling `placeholderImage`.

**Status:** ⬜ Not started — picsum placeholders in place, real images to be generated later.

---

## 32. Run the Whole Site Through the Anti-Slop Skill

**What:** Run every page of the marketing site through the `design-taste-frontend` skill (the anti-slop frontend skill) to check for generic, templated, AI-slop visual patterns — not a one-off section fix, the entire site.

**Why:** Individual sections have been built and restyled piecemeal across many sessions. A full-site pass catches cross-page inconsistencies and leftover generic patterns (purple gradients, glossy blobs, uneven spacing, templated card layouts, etc.) that a section-by-section approach misses.

**How:** Invoke the `design-taste-frontend` skill against the site's pages (homepage, product, about, use-cases, etc.) and apply its checker/finish gate to each.

**Status:** ⬜ Not started.

---

## 25. Website Content Alignment with Product Roadmap

**What:** Review the entire marketing site against `PRODUCT_ROADMAP.md` and update content so it reflects what's actually been decided at the app level (dashboard, AI Insights, recurring expenses, settlement reminders, multi-currency, receipt attachments, etc.), not just the original 5-feature set.

**Why:** Surfaced during a senior-director brainstorm session — the roadmap has evolved well past what the site currently markets. Several approved features (section 23) have no presence on the site at all.

**Status:** Not started. No beachhead/segment change — use-cases stay generic across trips/flatmates/groups per existing product decision (no single wedge use case).

---

## 26. Market Free-Text Expense Logging (channel-agnostic)

**What:** Add a section to the site describing the ability to log an expense by sending a simple text message — framed generically ("just text us your expense"), with no mention of Telegram or any specific bot/channel by name.

**Why:** Surfaced during the same brainstorm session — this capability exists in the product roadmap as a near-term priority (the de facto answer to "no native mobile app") but has no presence on the marketing site at all.

**Status:** Not started.

---

## Terminology Standard (Locked)

**"Settle up"** is the standard verb phrase for the user action across all marketing copy (CTAs, body copy, FAQ). **"Settle Summary"** stays reserved strictly as the capitalized feature/page name. Avoid "settle" / "settlement" as loose synonyms in marketing copy going forward — "settlement" is fine in technical/roadmap docs only. Set during a senior copy audit, 2026-11-21.

---

### Session: 2026-11-21 — Senior copy audit against PRODUCT_ROADMAP.md

**What was fixed (copy now matches `PRODUCT_ROADMAP.md` as the single source of truth):**
- `src/components/FAQAccordion.tsx` — removed the false "deleted" claim (roadmap decision #6 is edit-only, append-only history) and corrected who can edit an expense (participants in that expense's split, not "anyone, any time")
- `src/components/FAQAccordion.tsx` + `src/app/page.tsx` (FAQ schema.org block) — multi-currency FAQ answer now promotes it as a shipping-plan feature (roadmap decisions #22/#30/#32 are fully spec'd) instead of a vague "on the roadmap" hedge
- `src/app/page.tsx` — FAQ schema.org `mainEntity` was out of sync with the visible `FAQAccordion` content (different text, missing 2 of 5 questions) — now mirrors it exactly
- `src/app/changelog/page.tsx` — removed "deleted" from the real-time balance update entry, same reason as above
- `src/app/about/page.tsx` — stats row "5 Core features" was stale (nav alone lists 15 product areas); replaced with "0 Spreadsheets needed" so it won't go stale as scope grows
- `src/components/Footer.tsx` — Privacy Policy / Website Terms are now real clickable links to `/privacy` and `/terms`. They currently 404 — acceptable for now since the site is in development phase with noindex/nofollow active

**Deferred / not fixed (explicit calls, not oversights):**
- Nav dropdown's 11 dead product links — fix only once all split-type sub-pages exist (single shared template, per decision logged in section 22)
- The unexplained "45 transfers → 9" stat on the homepage bento — revisit once those pages are built
- `src/app/product/flexible-splits/page.tsx` being orphaned from nav — same, resolve alongside the nav cleanup

---

## Completed Work Log

### Session: October 2024 — Design system, components, and visual polish

**Commits:** `9cae982`, `57b76db`, `7147e21`

#### What was done

**Design tokens (globals.css, lib/styles.ts)**
- Replaced every hardcoded `fontSize` / `fontWeight` value site-wide with CSS custom property tokens (`--font-size-*`, `--font-weight-*`)
- Added the full shadow token block from the Figma spec: `--shadow-xs` through `--shadow-3xl`, `--shadow-ring`
- Exception: `src/app/opengraph-image.tsx` intentionally keeps hardcoded values — Satori cannot resolve CSS custom properties at render time

**New components**
- `src/components/Button.tsx` — Sizes: `sm` / `md` / `lg`. Hierarchy: `primary` (brand fill) / `secondary` (brand-dim) / `ghost` (transparent + border). Shapes: `rounded` / `pill` / `square`. Renders as `<a>` when `href` is given, else `<button>`. Supports `disabled`, `leftIcon`, `rightIcon`, `iconOnly`
- `src/components/Tag.tsx` — Color variants: `blue` / `green` / `lime` / `orange` / `purple` / `red` / `dark`. Styles: `light` (soft tint) / `solid` (bold fill). Optional status dot
- `src/components/AppScreenshot.tsx` — Coded app mockup (expense table + balance panel + settle summary) using only CSS tokens. Later replaced on homepage by the real product image

**Color applied across the site**
- Homepage: numbered colored badges, per–use-case accent bars, blue CTA section
- About: green / blue / orange stat blocks
- Use cases: per-case tag pills and settle card accents
- Features index: Tag component per feature (blue / green / orange / purple / lime)
- Flexible splits: per-card colors (blue / green / orange / purple)
- Group management: per-card colors (blue / green / orange / purple / yellow / red)
- Real-time balances: `--color-green-600` / `--color-red-500` for positive / negative amounts
- Debt simplification: step cards colored by stage
- Changelog: colored timeline dots and entry labels

**UX cleanup**
- Removed all eyebrow / label headings above section titles across every page
- Removed emoji icons from use-cases section; replaced with a 4 × 32 px colored accent bar
- Navbar "Try it free" and all form submit buttons replaced with the Button component
- AppMock "Active" badge replaced with the Tag component

**Product screenshot (public/divisio.png)**
- Added real product showcase image (desktop dashboard + mobile app + settle-up panel)
- Homepage "Everything in one place" section now uses `next/image` to display this image instead of the coded AppScreenshot component

#### Why
User requested: design system token rollout, more color throughout the site, emoji and eyebrow removal, shadow tokens, Button and Tag components matching the Figma spec, and a real app screenshot on the homepage.

---

### Git / Vercel deployment rules (set October 2024)

These rules must be followed on every commit to this repo:

1. **Git author email** — always `186796428+Neeraj-Raisinghani@users.noreply.github.com`. Never the Gmail address. Vercel Hobby checks the commit author against the linked GitHub account; wrong email = deploy blocked.
2. **No `Co-Authored-By` lines** — Vercel Hobby treats unknown co-author emails as unauthorised collaborators and can block the deploy. Strip all `Co-Authored-By:` trailers from every commit message.
3. **Never force-push** — `git push --force` can desync Vercel's webhook, causing it to build a stale or wrong commit.

The local repo git config has been set to the correct email and name. Verify before committing with `git config user.email`.
