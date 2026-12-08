import type { Metadata } from "next";
import { wrap, heroSection } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Privacy Policy | Divisio",
  description: "How Divisio collects, uses, and protects your data.",
};

const h2: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "var(--font-size-xl)",
  fontWeight: "var(--font-weight-bold)",
  letterSpacing: "-0.01em",
  marginTop: "var(--spacing-10)",
  marginBottom: "var(--spacing-4)",
};

const h3: React.CSSProperties = {
  fontSize: "var(--font-size-base)",
  fontWeight: "var(--font-weight-semibold)",
  marginTop: "var(--spacing-6)",
  marginBottom: "var(--spacing-2)",
};

const p: React.CSSProperties = {
  fontSize: "var(--font-size-base)",
  color: "var(--text-2)",
  lineHeight: 1.75,
  marginBottom: "var(--spacing-4)",
};

const li: React.CSSProperties = {
  ...p,
  marginBottom: "var(--spacing-2)",
};

const tableWrap: React.CSSProperties = {
  marginBottom: "var(--spacing-6)",
  overflowX: "auto",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-3)",
};

const table: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "var(--font-size-sm)",
};

const th: React.CSSProperties = {
  textAlign: "left",
  padding: "var(--spacing-4) var(--spacing-5)",
  background: "var(--brand)",
  color: "var(--on-brand, #fff)",
  fontWeight: "var(--font-weight-semibold)",
  border: "1px solid var(--brand)",
};

const td: React.CSSProperties = {
  textAlign: "left",
  padding: "var(--spacing-4) var(--spacing-5)",
  color: "var(--text-2)",
  border: "1px solid var(--border)",
  verticalAlign: "top",
};

export default function PrivacyPage() {
  return (
    <>
      <section style={heroSection}>
        <div style={{ ...wrap, textAlign: "center" }}>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(34px, 5vw, 58px)",
              fontWeight: "var(--font-weight-bold)",
              letterSpacing: "-0.03em",
              lineHeight: 1.06,
              marginBottom: "var(--spacing-6)",
            }}
          >
            Privacy <span style={{ color: "var(--brand)" }}>Policy</span>.
          </h1>
          <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", maxWidth: 520, lineHeight: 1.7, margin: "0 auto" }}>
            Last updated: December 8, 2026.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 var(--spacing-12) var(--section-spacing)" }}>
        <div style={wrap}>
          <div className="legal-content">
            <p style={p}>
              This Privacy Policy explains what personal data Divisio collects when you use the Divisio website and
              app (together, the &quot;Service&quot;), why it is collected, who it&apos;s shared with, how long it is
              kept, and what control you have over it. By using the Service, you agree to the practices described
              here. If you don&apos;t agree, please don&apos;t use the Service.
            </p>
            <p style={p}>
              Divisio is operated by an individual (sole proprietor) based in India. This policy is written with
              India&apos;s Digital Personal Data Protection Act, 2023 (&quot;DPDP Act&quot;) in mind, in plain
              language rather than legal citation, and it covers users anywhere in the world who choose to use the
              Service.
            </p>

            <h2 id="p1" style={h2}>1. Definitions and interpretation</h2>
            <p style={p}>
              For the purposes of this Privacy Policy, the following terms shall, except where the context
              otherwise requires, bear the meanings set out below, and the singular shall include the plural and
              vice versa:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>&quot;Account&quot;</strong> means the registered profile a User creates to
                access the Service, howsoever provisioned (via Google sign-in or via email, one-time passcode, and
                password), together with all data, preferences, and settings associated therewith.</li>
              <li style={li}><strong>&quot;Data Principal&quot;</strong> has the meaning assigned to it under the
                DPDP Act, namely the individual to whom the personal data in question relates, and includes, where
                the context requires, a Ghost Member notwithstanding the absence of a registered Account.</li>
              <li style={li}><strong>&quot;Data Fiduciary&quot;</strong> means Divisio, in its capacity as the
                entity that, alone or in conjunction with others, determines the purpose and means of processing
                personal data under the DPDP Act.</li>
              <li style={li}><strong>&quot;Expense&quot;</strong> means any record of a shared or non-shared cost
                entered into the Service by a User, including all associated metadata (amount, currency,
                description, category, split configuration, attachments, and edit history).</li>
              <li style={li}><strong>&quot;Ghost Member&quot;</strong> means a natural person who has been included,
                by email address, in an Expense or Group by a User, notwithstanding that such person has not, at the
                relevant time, created an Account, as further particularised in Section 3.4 below.</li>
              <li style={li}><strong>&quot;Group&quot;</strong> means a persistent association of two or more Users
                (and, where applicable, Ghost Members) created within the Service for the purpose of recording and
                reconciling shared Expenses.</li>
              <li style={li}><strong>&quot;Personal Data&quot;</strong> means any data about an individual who is
                identifiable by or in relation to such data, as defined under the DPDP Act, and, for the avoidance of
                doubt, includes but is not limited to the categories enumerated in Section 3 hereof.</li>
              <li style={li}><strong>&quot;Processing&quot;</strong> means, in relation to Personal Data, the entire
                cycle of operations performed on such data, whether wholly or partly by automated means, including
                collection, recording, organisation, storage, adaptation, retrieval, use, disclosure, and erasure.</li>
              <li style={li}><strong>&quot;Service&quot;</strong> means, collectively, the Divisio website located at
                the domain through which this policy is published, and the Divisio application (howsoever accessed),
                including every feature, module, and sub-feature thereof, whether now existing or hereafter
                introduced.</li>
              <li style={li}><strong>&quot;Settlement&quot;</strong> means a self-reported record, entered by a User
                into the Service, asserting that a payment in satisfaction, whether in whole or in part, of a
                recorded balance has occurred outside the Service, as more particularly described in the{" "}
                <a href="/terms" style={{ color: "var(--brand)" }}>Terms of Service</a>.</li>
              <li style={li}><strong>&quot;User&quot;</strong> means any natural person who has created and
                maintains an Account, and, where the context so requires or permits, includes a Ghost Member.</li>
            </ul>
            <p style={p}>
              Headings and sub-headings in this policy are inserted for convenience of reference only and shall not
              affect the construction or interpretation of any provision hereof. Any reference to a Section is a
              reference to a Section of this Privacy Policy unless otherwise stated, and any reference to the
              singular includes the plural and, where the context requires, vice versa. Notwithstanding anything
              contained elsewhere in this document, in the event of any apparent conflict between a heading and the
              substantive text beneath it, the substantive text shall prevail.
            </p>

            <h2 id="p2" style={h2}>2. Scope: what this policy covers</h2>
            <p style={p}>
              This policy covers the Divisio website (the one you&apos;re reading right now) and the Divisio app
              (account sign-up, groups, expenses, balances, Insights, and the natural-language logging assistant).
              It applies to three kinds of people, each described separately below because their situation is
              genuinely different:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>Registered users</strong>: people with a Divisio account.</li>
              <li style={li}><strong>Ghost members</strong>: people added to a shared expense by a registered user
                before they have an account of their own. See Section 3.4.</li>
              <li style={li}><strong>Website visitors</strong>: people browsing this marketing site who have not
                signed up for anything. Far less is collected about visitors; see Section 8.</li>
            </ul>

            <h2 id="p3" style={h2}>3. What Divisio collects, in detail</h2>

            <h3 id="p3.1" style={h3}>3.1 Account data</h3>
            <p style={p}>
              When you sign up, either via Google sign-in or by email + one-time passcode + password, Divisio
              collects your name, email address, and a profile photo if you provide one. Your account is also linked at
              signup to a timestamped, versioned record of your acceptance of this policy and the{" "}
              <a href="/terms" style={{ color: "var(--brand)" }}>Terms of Service</a>
              {" "}(stored as <code>tos_accepted_at</code> and <code>tos_version_accepted</code>), so it is always
              clear which version of each document you agreed to.
            </p>
            <p style={p}>
              If you choose to add a phone number in your account settings, it is used only to help others identify
              you for payments (for example, matching a UPI-linked number), never for login, never for invites, and
              never shared with anyone outside your own account display.
            </p>
            <p style={p}>
              If you set a home/default currency, that preference is stored so dashboards and Insights can display
              converted totals in a currency that makes sense to you.
            </p>

            <h3 id="p3.2" style={h3}>3.2 Expense, group, and activity data</h3>
            <p style={p}>
              Anything you enter to use the Service: expense amounts, descriptions, categories, split types (equal,
              itemized, exact-amount, percentage), the group or non-group context an expense belongs to, the
              currency it was logged in, and any receipt or bill photo you attach. Every edit to an expense is kept
              as a permanent, append-only history entry (who changed what, and when) that is visible to everyone
              included in that expense&apos;s split, by design: this transparency is a core part of how disputes
              stay resolvable (see the <a href="/terms#t10" style={{ color: "var(--brand)" }}>Terms of Service</a>,
              Section 10).
            </p>
            <p style={p}>
              Divisio also stores your Activity Feed entries (new expenses, edits, settlements, and flags), your
              comments on expenses, your Friends list, and any flag you raise on a disputed expense or payment,
              together with the reason text you provide for that flag.
            </p>

            <h3 id="p3.3" style={h3}>3.3 Payment details you choose to display</h3>
            <p style={p}>
              If you add a UPI ID, phone number, bank account details, or an uploaded QR code to your profile so
              others know how to pay you back, it is stored so it can be shown to people who owe you money inside the
              Settle flow. <strong>Divisio never processes, moves, or has access to the actual funds, and is not a
              party to that payment</strong>; see the <a href="/terms#t6" style={{ color: "var(--brand)" }}>Terms of Service</a>, Section 6, for more on this. Where a UPI ID
              can be resolved to a display name through a verification service, that name may be shown to the payer
              as a confirmation step; this is an intent, not a guarantee, as some UPI handles cannot be resolved this
              way.
            </p>

            <h3 id="p3.4" style={h3}>3.4 Information about people who aren&apos;t Divisio users yet (&quot;ghost members&quot;)</h3>
            <p style={p}>
              If you add someone to a shared expense using their email address before they have a Divisio account,
              that email address, their name as you entered it, and the expense and split details they&apos;re part
              of are stored, and an email is sent inviting them to create an account. This means Divisio holds a
              non-user&apos;s personal data before they have agreed to anything, a gap that is treated honestly
              rather than pretended away:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>Every such invite email includes a plain explanation of why they&apos;re receiving it,
                who added them, what group or expense it relates to, and a direct link to request that their
                information be removed if they don&apos;t want to be included.</li>
              <li style={li}>A ghost member shows as &quot;Inactive&quot; everywhere in the product until they claim
                the invite; the moment they create an account using the exact email address the invite was sent to,
                the badge disappears and their history becomes fully theirs.</li>
              <li style={li}>Identity matching for a ghost invite is based on email only, never phone number, to
                avoid two disconnected identities forming for the same real person.</li>
              <li style={li}>If a ghost member never claims the invite, their placeholder record and the balances
                tied to it persist, since those balances are factual records of a shared cost, but no further
                expense can draw them in without a fresh invite.</li>
            </ul>
            <p style={p}>
              If you are a non-user who received such an email and want your data removed, email the address
              in Section 11 and the request will be acted on manually, including removing you from any expense splits where
              doing so does not corrupt another active user&apos;s accurate balance.
            </p>

            <h3 id="p3.5" style={h3}>3.5 Content sent to third-party AI</h3>
            <p style={p}>
              If you use AI Insights or the natural-language expense-logging assistant, the text you provide
              (amounts, descriptions, and names of people involved) is sent to a third-party AI model. See Section 5
              for the full disclosure on this, including the honest limitations of what has been verified.
            </p>

            <h3 id="p3.6" style={h3}>3.6 Usage, device, and log data</h3>
            <p style={p}>
              Standard technical data such as IP address, browser type and version, device type, operating system,
              pages visited, referring page, approximate location derived from IP, and timestamps of activity,
              collected automatically through the analytics tools listed in Section 5, and through ordinary server
              logs kept for security and debugging purposes.
            </p>

            <h3 id="p3.7" style={h3}>3.7 Communications with Divisio</h3>
            <p style={p}>
              If you contact Divisio through the website&apos;s contact form or by email, what you send
              (name, email, phone number if provided, and your message) is collected so a reply can be sent. Contact-form submissions
              pass through a spam-prevention check (reCAPTCHA) governed by Google&apos;s own privacy policy.
            </p>

            <h2 id="p4" style={h2}>4. Why it is collected, and the legal basis</h2>
            <p style={p}>
              Under the DPDP Act, the basis for processing your personal data is your <strong>consent</strong>,
              given at signup and renewed whenever a material change to this policy requires it, and in a small
              number of cases, Divisio&apos;s <strong>legitimate need</strong> to keep the Service secure, debuggable, and
              legally compliant (such as retaining basic logs to investigate abuse).
            </p>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Your data is used to</th>
                  <th style={th}>Which data</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style={td}>Create and operate your account and groups</td><td style={td}>Account data</td></tr>
                <tr><td style={td}>Calculate balances, simplify settlements, and show who owes whom</td><td style={td}>Expense and group data</td></tr>
                <tr><td style={td}>Show other users how to pay you</td><td style={td}>Payment details you&apos;ve chosen to display</td></tr>
                <tr><td style={td}>Send transactional emails: invites, settlement reminders, invite-link expiry notices, dormant-group reactivation nudges, account notices</td><td style={td}>Account and expense data, via Brevo</td></tr>
                <tr><td style={td}>Generate AI-powered insights and parse natural-language expense messages</td><td style={td}>Expense text, via OpenRouter</td></tr>
                <tr><td style={td}>Understand how the Service is used, to improve it</td><td style={td}>Usage and device data, via Divisio&apos;s analytics tools</td></tr>
                <tr><td style={td}>Respond to support requests and enforce the Terms of Service</td><td style={td}>Whatever you send, plus account/expense context as needed</td></tr>
                <tr><td style={td}>Detect and prevent abuse (ghost-invite spam, credential stuffing, scripted signups)</td><td style={td}>Usage and log data, rate-limit counters</td></tr>
              </tbody>
            </table>
            <p style={p}>
              Divisio does not sell your personal data to anyone, for any reason, and does not use your expense content
              for advertising.
            </p>

            <h2 id="p5" style={h2}>5. Third parties data is shared with</h2>
            <p style={p}>
              Not everything is built in-house. Below is every third party that receives some of your data
              today, what they receive, and why. This list will be updated, and registered users notified, if it
              changes.
            </p>

            <h3 id="p5.1" style={h3}>5.1 Third-party AI (important, please read)</h3>
            <p style={p}>
              Divisio&apos;s AI Insights feature and its natural-language expense-logging assistant work by sending
              some of your expense text, amounts, descriptions, and names of people involved, to a third-party AI
              service through <strong>OpenRouter</strong>, which routes requests to various underlying free-tier AI
              models as a cost-control measure (so this feature can remain free to use).
            </p>
            <p style={p}>
              <strong>Being direct about the risk here:</strong> these underlying models change over time, and each
              one has its own data-retention and training policy, which has not been individually and exhaustively
              verified for every model in rotation. Where feasible, steps are taken to reduce exposure (for example,
              avoiding sending more personal information than the feature actually needs, such as using generic
              placeholders instead of real names where possible). But if the idea of your expense descriptions
              passing through a third-party AI model bothers you, please avoid using the AI Insights and
              natural-language logging features. The core expense-splitting features of Divisio (manual expense
              entry, groups, balances, settlements) do not require them and work identically without them.
            </p>
            <p style={p}>
              This is explicitly flagged in Divisio&apos;s own internal product planning as the single highest residual privacy
              risk in the Service today, and it is the first thing intended to be hardened (model-by-model verification,
              stronger redaction before sending) as the product grows past its earliest stage.
            </p>

            <h3 id="p5.2" style={h3}>5.2 Analytics</h3>
            <p style={p}>
              The Divisio app uses <strong>Google Analytics</strong>, <strong>Google Search Console</strong>,{" "}
              <strong>Google Tag Manager</strong>, and <strong>PostHog</strong> to understand how people use the
              Service (which pages and features are used, general usage trends, funnel drop-off). These tools
              receive usage and device data (Section 3.6), not your expense content, account passwords, or payment
              details. This marketing website separately uses privacy-first, cookieless analytics; see Section 8.
            </p>

            <h3 id="p5.3" style={h3}>5.3 Email delivery</h3>
            <p style={p}>
              Divisio uses <strong>Brevo</strong> to send transactional emails (invites, reminders, link-expiry notices,
              reactivation nudges, account notices). Brevo receives the recipient&apos;s email address and the
              content of the email being sent, and is bound by its own data-processing terms as Divisio&apos;s email vendor.
            </p>

            <h3 id="p5.4" style={h3}>5.4 Hosting and infrastructure</h3>
            <p style={p}>
              The Service is hosted on standard cloud infrastructure and database providers, which process data as
              needed to run the Service (storage, compute, caching), under their own security and compliance
              standards. These providers are not used to profile or advertise to you.
            </p>

            <h3 id="p5.5" style={h3}>5.5 Payment rails you use directly</h3>
            <p style={p}>
              When you actually pay someone (UPI, bank transfer, cash, or anything else), that transaction happens
              entirely outside Divisio, between you and the other person, through whatever payment rail you both
              choose. Divisio is not a party to it, does not receive a copy of it, and your bank or payment app&apos;s
              own privacy policy governs that transaction, not this one.
            </p>

            <h3 id="p5.6" style={h3}>5.6 Legal disclosure</h3>
            <p style={p}>
              Personal data may be disclosed if required to by law, by a valid governmental or court order, or where
              there is a good-faith belief that disclosure is necessary to protect the rights, property, or safety of
              Divisio, its users, or the public.
            </p>

            <h2 id="p6" style={h2}>6. What Divisio does not do</h2>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0 }}>
              <li style={li}>Divisio does not process, hold, or move money of any kind, at any point.</li>
              <li style={li}>Divisio does not sell personal data.</li>
              <li style={li}>Divisio does not use your expense content to target you with ads.</li>
              <li style={li}>Divisio does not verify, mediate, or adjudicate the amounts, debts, or balances users record;
                see the Terms of Service.</li>
              <li style={li}>A phone number is not required for login, and a phone number is never used for
                invite-matching.</li>
            </ul>

            <h2 id="p7" style={h2}>7. Account deletion, group deletion, and data export</h2>

            <h3 id="p7.1" style={h3}>7.1 Deleting your account</h3>
            <p style={p}>
              You can delete your own account at any time, self-service, from your account settings. It takes effect
              immediately. Deleting your account marks it <strong>Inactive</strong> rather than erasing your
              transaction history: expenses, balances, and the friend ledger involving other users stay intact and
              accurate for the people who are still active, exactly as the amounts were at the time you left. No new
              expense can ever include you after this point, and anyone who tries is shown that your account is
              inactive, with a link they can share with you if you ever want to recreate your account and reclaim
              your history.
            </p>

            <h3 id="p7.2" style={h3}>7.2 Exporting your data</h3>
            <p style={p}>
              Before or at the time of deletion, you can export a full copy of your data as a downloadable Excel
              workbook covering every group and non-group expense you were part of, your friend ledger, and a
              summary tab with top-line totals. This is a user-triggered download, not an automatic email.
            </p>

            <h3 id="p7.3" style={h3}>7.3 Deleting a group</h3>
            <p style={p}>
              Deleting a group entirely is not currently a self-service action, specifically to protect the shared
              financial history of other members who may still need it. If you want a group removed, email the
              address in Section 11 and the request will be reviewed and handled manually.
            </p>

            <h3 id="p7.4" style={h3}>7.4 Leaving a group without deleting your account</h3>
            <p style={p}>
              You can exit any group at any time, self-service, whether you owe money or are owed money. Before you
              confirm, you&apos;re shown your current balance in that group as a heads-up, never as a block. Once you
              exit, your balance in that group persists exactly as it was, visible read-only both in that
              group&apos;s history and in the friend ledger that follows your relationship with that person across
              every group you shared.
            </p>

            <h2 id="p8" style={h2}>8. Cookies and tracking on this website</h2>
            <p style={p}>
              This marketing website (the pages you&apos;re browsing now, separate from the app) uses minimal,
              privacy-first analytics that do not require a cookie-consent banner because they do not track you
              individually across sites. The reCAPTCHA script on the contact page may set cookies as part of
              Google&apos;s own spam-detection system; see Google&apos;s Privacy Policy and Terms of Service, linked
              on the contact page, for details on that specific component.
            </p>
            <p style={p}>
              The Divisio app (a separate product from this website) uses the analytics tools listed in Section 5.2,
              which may use cookies or local storage to recognize you across sessions for the purpose of
              understanding usage patterns, not for third-party advertising.
            </p>

            <h2 id="p9" style={h2}>9. Data retention</h2>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Data type</th>
                  <th style={th}>How long it is kept</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style={td}>Account data</td><td style={td}>While your account is active; flips to Inactive, not deleted, on account deletion (Section 7.1)</td></tr>
                <tr><td style={td}>Expense, group, and activity data</td><td style={td}>Indefinitely, as the accurate shared record other users rely on, even after you leave a group or delete your account</td></tr>
                <tr><td style={td}>Ghost-member data</td><td style={td}>Until claimed, removed on request, or no longer tied to any active balance</td></tr>
                <tr><td style={td}>Payment details you display</td><td style={td}>Until you remove them from your account settings</td></tr>
                <tr><td style={td}>Content sent to third-party AI</td><td style={td}>Governed by the third-party model&apos;s own retention policy, outside Divisio&apos;s direct control; see Section 5.1</td></tr>
                <tr><td style={td}>Usage, device, and server logs</td><td style={td}>A limited rolling window, kept only as long as useful for security and debugging</td></tr>
                <tr><td style={td}>Contact-form submissions</td><td style={td}>Until resolved, then archived for a reasonable period for Divisio&apos;s own records</td></tr>
              </tbody>
            </table>

            <h2 id="p10" style={h2}>10. Your rights, and how to use them</h2>
            <p style={p}>
              Under the DPDP Act, and as a matter of Divisio&apos;s own policy regardless of where you&apos;re located, you can
              ask Divisio to:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>Access:</strong> be told what personal data Divisio holds about you.</li>
              <li style={li}><strong>Correct:</strong> fix inaccurate or incomplete data.</li>
              <li style={li}><strong>Erase:</strong> delete your data, subject to Section 7&apos;s limits around
                preserving other users&apos; accurate shared history.</li>
              <li style={li}><strong>Withdraw consent:</strong> stop a specific use of your data going forward
                (for example, opting out of AI Insights by simply not using that feature).</li>
              <li style={li}><strong>Nominate:</strong> in the event of your death or incapacity, nominate another
                individual to exercise these rights on your behalf, as provided under the DPDP Act.</li>
              <li style={li}><strong>Grievance redressal:</strong> raise a complaint about how your data has been
                handled; see Section 11 below for how and how fast a response can be expected.</li>
            </ul>
            <p style={p}>
              To exercise any of these, email the address in Section 11. Every privacy request is acknowledged
              within 7 days and resolved within 30 days as a target, given this is currently a one-person operation;
              you will be told directly if a specific request genuinely needs longer.
            </p>

            <h2 id="p11" style={h2}>11. Grievance Officer and contact</h2>
            <p style={p}>
              Questions about this policy, data access or correction requests, deletion requests (account, group, or
              ghost-member), consent withdrawal, or any other privacy-related concern, including formal grievances
              under the DPDP Act:
            </p>
            <p style={p}>
              <strong>Neeraj Raisinghani</strong>, Founder, Divisio<br />
              Email: <a href="mailto:divisio@neerajraisinghani.com" style={{ color: "var(--brand)" }}>divisio@neerajraisinghani.com</a>
            </p>
            <p style={p}>
              As Divisio is currently operated by a single individual, the founder also serves as the point of
              contact for grievance redressal under the DPDP Act, until the business grows to a point where a
              dedicated Grievance Officer is appointed and named here.
            </p>

            <h2 id="p12" style={h2}>12. Security</h2>
            <p style={p}>
              Reasonable technical and organizational measures are taken to protect your data, including encrypted
              connections (HTTPS) across the Service, hashed and salted passwords (never stored in plain text), and
              rate-limiting on login and signup endpoints to deter credential-stuffing and automated abuse. No
              system is perfectly secure, and as an early-stage product Divisio has not yet commissioned an independent
              security audit; this section will be updated if and when one is completed.
            </p>

            <h2 id="p13" style={h2}>13. International users and cross-border transfer</h2>
            <p style={p}>
              Divisio is designed to support multi-currency, multi-country trips and groups, so your data may be
              accessed by, or stored on infrastructure located in, a country other than your own as part of normal
              Service operation (for example, if a fellow group member or Divisio&apos;s infrastructure provider is based
              elsewhere). By using the Service, you consent to this transfer, which is handled under the same
              protections described throughout this policy.
            </p>

            <h2 id="p14" style={h2}>14. Children</h2>
            <p style={p}>
              Divisio is not directed at children, and does not knowingly collect data from anyone under 18. If
              you believe a child has created an account or been added as a ghost member, email the address in
              Section 11 and the relevant data will be removed promptly.
            </p>

            <h2 id="p15" style={h2}>15. Automated processing</h2>
            <p style={p}>
              AI Insights and the natural-language logging assistant perform automated interpretation of text you
              provide (for example, parsing &quot;paid 500 for dinner, split with Ravi and Ash&quot; into a
              structured expense). This is a convenience feature, not a decision that affects your legal rights or
              access to the Service: every automated interpretation is shown to you as a confirmation step before
              anything is finalized, and you can always fall back to manual entry.
            </p>

            <h2 id="p16" style={h2}>16. Changes to this policy</h2>
            <p style={p}>
              If a material change is made to this policy, the date at the top will be updated, the new
              version published here, and, for registered users, an email sent letting you know what changed. Continued use of
              the Service after a change takes effect means you accept the updated policy. If you do not agree with
              a change, you can delete your account as described in Section 7.1.
            </p>
          </div>
        </div>
      </section>

      <style>{`
        .legal-content ul {
          list-style: none;
          list-style-position: outside;
        }
        .legal-content ul > li {
          position: relative;
        }
        .legal-content ul > li::before {
          content: "";
          position: absolute;
          left: -12px;
          top: 0.85em;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--text);
        }
        .legal-content ul ul {
          margin-top: var(--spacing-2);
          margin-bottom: var(--spacing-2);
        }
        .legal-content ul ul > li::before {
          width: 4px;
          height: 4px;
          background: var(--text-3);
        }
        .legal-content table {
          margin-bottom: var(--spacing-6);
        }
      `}</style>
    </>
  );
}
