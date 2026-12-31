import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Export & Reports",
  description: "Download a group's balances, friend ledger, and summary numbers as one Excel workbook, any member can.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/export-reports" },
  openGraph: { images: ["/opengraph-image"], title: "Export & Reports | Divisio", description: "A full multi-tab workbook, available to any member of the group, rather than only its creator.", url: "https://divisio.neerajraisinghani.com/product/export-reports" },
};

export default function ExportReportsPage() {
  return (
    <ProductPageTemplate
      category="Insights"
      title={<>Export &amp; <span style={{ color: "var(--brand)" }}>reports</span>.</>}
      lead="Take a group's whole financial picture out of Divisio as one spreadsheet, ready to forward, archive, or dig into on your own terms."
      problem={[
        "A group's balance screen tells the story on the surface, but sometimes that's not enough. A trip's organizer wants to send every participant a clean record of who owes what. A flatmate wants a copy they can keep outside the app. None of this should require screenshotting a balance list or retyping numbers into a new sheet by hand.",
        "It also shouldn't be locked to whoever happened to create the group. A balance affects everyone in it equally, so the export does too, any member can pull the same workbook, at any time, without asking the creator to do it for them.",
      ]}
      stepsIntro="One download produces the whole picture, split across tabs so each view stays readable on its own."
      steps={[
        { n: "1", title: "Open the group", body: "Go to any group you're a member of. No special role or permission needed, being in the group is enough.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Choose export", body: "Trigger the export from the group's menu. The workbook is generated on the spot from the current state of the ledger.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Group Balance tab", body: "Every member's net position in that group, laid out the same way the in-app balance screen shows it.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Friends tab", body: "A per-person breakdown of what's owed to or from each individual member, beyond the net group total.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Overall summary tab", body: "Top-line numbers for the whole group: total spent, total settled, and the headline figures someone skimming the file would want first.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Download and share freely", body: "The file is a standard Excel workbook. Forward it, archive it, or open it in any spreadsheet tool, it isn't locked to Divisio.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "One trip, exported as a three-tab workbook",
        total: "42,500.00",
        shares: [
          { name: "Group Balance tab: outstanding", amount: "6,200.00" },
          { name: "Friends tab: owed to Priya", amount: "3,100.00" },
          { name: "Summary tab: total spent", amount: "42,500.00" },
        ],
      }}
      example={[
        <>
          Any member of the trip group, not just whoever created it, opens the group menu and taps Export. All{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> tabs of the
          workbook generate on the spot and download straight to their device, no email, no waiting, no asking the
          creator to do it for them.
        </>,
        <>
          The trip's <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹42,500</span> total
          spend, the <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹6,200</span> still
          outstanding, and what each person owes are all already sitting across those{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> tabs, no app
          required to open it, just Excel, Google Sheets, or any spreadsheet tool.
        </>,
      ]}
      details={[
        { title: "Group Balance tab", body: "Every member's net position in the group, matching exactly what the in-app balance view shows at the moment of export." },
        { title: "Friends tab", body: "Breaks the same balances down person to person, so it's clear exactly who owes whom, rather than a single net figure per member." },
        { title: "Overall summary tab", body: "The top-line numbers for the whole group in one place: total spent, total settled, and the headline figures a quick skim needs." },
        { title: "Any member can export", body: "Not restricted to whoever created the group. Every member sees the same export option and gets the same workbook." },
      ]}
      related={[
        { label: "AI Insights", href: "/product/ai-insights", description: "The same numbers, summarized in plain language." },
        { label: "Full Account Export", href: "/product/full-account-export", description: "Every group at once, instead of one at a time." },
        { label: "Group Dashboard", href: "/product/group-dashboard", description: "Where the export option lives inside a group." },
      ]}
      faq={[
        { q: "What file format does the export produce?", a: "A standard Excel workbook (.xlsx), with multiple tabs inside a single file. It opens in Excel, Google Sheets, or any spreadsheet tool." },
        { q: "What tabs are inside the workbook?", a: "A Group Balance tab, a Friends tab, and an Overall summary tab with top-line numbers for the whole group." },
        { q: "Who is allowed to export a group's data?", a: "Any member of the group, not only the person who created it. The export option is available the same way to everyone in the group." },
        { q: "Does the export cover just one group?", a: "Yes, this export is scoped to a single group at a time. To pull every group and non-group expense in one go, use the full account data export instead." },
        { q: "Is the export a live, always-updating file?", a: "No, it's a snapshot. The workbook reflects the group's state at the exact moment it was generated, and won't update itself afterward." },
        { q: "What does the Friends tab show that the Group Balance tab doesn't?", a: "Group Balance shows each member's single net position in the group. Friends breaks that down into the specific amounts owed to or from each other individual member." },
        { q: "Can I export as often as I want?", a: "Yes, there's no limit on how many times a group's export can be generated. Each download reflects the latest numbers at that moment." },
        { q: "Does exporting affect the live balances in the app?", a: "No, exporting only reads the current state and writes it to a file. It never changes any balance, payment, or expense record." },
        { q: "Can I export a group I've already left?", a: "The export option lives inside an active group view. For a full record after leaving groups entirely, the full account data export covers every group's history in one file." },
      ]}
      ctaHeadline="Take the numbers with you."
      ctaDescription="One download, three tabs, the whole group's financial picture, available to every member rather than only the one who started it."
    />
  );
}
