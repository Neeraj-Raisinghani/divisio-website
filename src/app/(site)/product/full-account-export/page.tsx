import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Full Account Export",
  description: "Download every group and every non-group expense in one go, before or during account deletion.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/full-account-export" },
  openGraph: { images: ["/opengraph-image"], title: "Full Account Export | Divisio", description: "One download covers every group's history at once, instead of one group at a time.", url: "https://divisio.neerajraisinghani.com/product/full-account-export" },
};

export default function FullAccountExportPage() {
  return (
    <ProductPageTemplate
      category="Insights"
      title={<>Full account <span style={{ color: "var(--brand)" }}>export</span>.</>}
      lead="Everything across every group and every non-group expense, in one download, before closing the account for good."
      problem={[
        "A single group export covers one group at a time, which works fine until someone wants the whole picture at once. Someone who's been splitting expenses for years across a dozen groups shouldn't have to open each one individually and export it separately just to end up with their own complete financial history in one place.",
        "This matters most right before deleting an account. Once an account is marked for deletion, the history inside it still matters to the other people in its groups, so it can't simply vanish. The full export exists so leaving can still mean keeping a copy of everything first.",
      ]}
      stepsIntro="A single, user-triggered download, not something that happens automatically or gets emailed out."
      steps={[
        { n: "1", title: "Open account settings", body: "The full export lives alongside account-level controls, not inside any one group's menu.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Trigger the export", body: "It's a deliberate action you take, a button you press. Nothing is sent out automatically or on a schedule.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Every group gets included", body: "Not one group at a time. Every group the account has ever been part of is pulled into the same export.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Non-group expenses included too", body: "One-off expenses logged outside any formal group are part of the same file, not left out.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Download the file directly", body: "It's a direct download, not an email attachment sent somewhere else. The copy stays in your own hands.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Then delete the account if ready", body: "Deletion flips the account to Inactive rather than erasing it outright, since other members still rely on the shared history. Exporting first means a personal copy exists either way.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "A closing account, pulled into one download",
        total: "12",
        currency: "",
        shares: [
          { name: "Groups exported", amount: "12" },
          { name: "Years of history", amount: "6" },
          { name: "Files produced", amount: "1" },
        ],
      }}
      example={[
        <>
          Someone who's split expenses across <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>12</span> groups
          over <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>6</span> years decides to close their
          account. <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>1</span> download pulls every group,
          plus every non-group expense, into a single file instead of exporting each one separately.
        </>,
        <>
          The account then flips to Inactive rather than vanishing outright, since the history still matters to
          everyone else across those <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>12</span> groups,
          but a personal copy of all <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>6</span> years
          already exists either way.
        </>,
      ]}
      details={[
        { title: "Every group, one file", body: "Covers every group the account has ever belonged to, in a single export, instead of requiring a separate download per group." },
        { title: "Non-group expenses included", body: "One-off expenses logged outside any formal group are pulled into the same export, so nothing personal gets left behind." },
        { title: "User-triggered, not automatic", body: "The export only happens when it's actively requested. It is never generated or emailed out on its own." },
        { title: "Built for account deletion", body: "Designed to be used before or during account deletion, which marks the account Inactive rather than deleting the shared history outright." },
      ]}
      related={[
        { label: "Export & Reports", href: "/product/export-reports", description: "The per-group version of this same export." },
        { label: "AI Insights", href: "/product/ai-insights", description: "A summarized view of the same account history." },
        { label: "Group Management", href: "/product/group-management", description: "How groups and membership work day to day." },
      ]}
      faq={[
        { q: "What exactly does a full account export include?", a: "Every group the account has ever been part of, plus every non-group expense, all in a single downloadable file." },
        { q: "How is this different from a regular group export?", a: "A regular group export covers one group at a time. The full account export pulls every group and non-group expense together in one go." },
        { q: "Is the export sent to me automatically?", a: "No. It's a user-triggered download. Nothing is generated or emailed out without actively requesting it first." },
        { q: "Why would I need this before deleting my account?", a: "Deleting an account flips it to Inactive rather than erasing its financial history outright, since other people in shared groups still rely on that history. The export lets a personal copy of everything be kept first." },
        { q: "What happens to my account after deletion?", a: "It becomes Inactive rather than being wiped. Group history involving an inactive account stays visible to the other members who depended on it." },
        { q: "Do I have to export before I can delete my account?", a: "No, exporting isn't a required step to delete. It's offered so there's a personal copy available beforehand for anyone who wants one." },
        { q: "Can I request this export without deleting my account?", a: "Yes, the full export is available any time from account settings, independent of whether deletion is planned." },
        { q: "What file format is the export delivered in?", a: "The same structured workbook format as the per-group export, covering every group and non-group expense together." },
        { q: "Will my balances still show correctly to others after I go Inactive?", a: "Yes. The balances and history tied to an inactive account remain visible and accurate to the other members of its groups, which is exactly why deletion marks it Inactive instead of removing the data." },
      ]}
      ctaHeadline="Keep your own copy first."
      ctaDescription="Every group, every non-group expense, in one download, ready whenever an account needs to be closed for good."
    />
  );
}
