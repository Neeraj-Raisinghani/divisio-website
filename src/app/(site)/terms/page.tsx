import type { Metadata } from "next";
import { wrap, heroSection } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Terms of Service | Divisio",
  description: "The terms that govern your use of Divisio.",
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

const subUl: React.CSSProperties = {
  paddingLeft: "var(--spacing-6)",
  margin: "var(--spacing-2) 0 var(--spacing-4)",
};

const subLi: React.CSSProperties = {
  ...p,
  fontSize: "var(--font-size-sm)",
  marginBottom: "var(--spacing-2)",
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

const link: React.CSSProperties = { color: "var(--brand)" };

export default function TermsPage() {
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
            Terms of Service.
          </h1>
          <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", maxWidth: 520, lineHeight: 1.7, margin: "0 auto" }}>
            Last updated: December 8, 2026. The complete terms and conditions governing your use of Divisio, set out
            in full.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 var(--spacing-12) var(--section-spacing)" }}>
        <div style={wrap}>
          <div className="legal-content">
            <h2 id="t1" style={h2}>1. Definitions and interpretation</h2>
            <p style={p}>
              For the purposes of these Terms of Service (&quot;Terms,&quot; &quot;Agreement,&quot; or
              &quot;ToS&quot;), the following expressions shall, except where the context otherwise requires, bear
              the meanings set out below, and the singular shall include the plural and vice versa:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>&quot;Account&quot;</strong> means the registered profile a User creates to
                access the Service, howsoever provisioned.</li>
              <li style={li}><strong>&quot;Content&quot;</strong> or <strong>&quot;User Content&quot;</strong> means
                any Expense description, category label, receipt image, comment, dispute flag, or other material a
                User submits to the Service.</li>
              <li style={li}><strong>&quot;Expense&quot;</strong> means any record of a shared or non-shared cost
                entered into the Service, including all associated metadata (amount, currency, description,
                category, split configuration, attachments, and edit history).</li>
              <li style={li}><strong>&quot;Ghost Member&quot;</strong> means a natural person included, by email
                address, in an Expense or Group by a User, notwithstanding that such person has not yet created an
                Account; see Section 7.</li>
              <li style={li}><strong>&quot;Group&quot;</strong> means a persistent association of two or more Users
                created within the Service to record and reconcile shared Expenses.</li>
              <li style={li}><strong>&quot;Indemnified Parties&quot;</strong> means the Operator and, to the extent
                applicable, any contractor, service provider, or successor engaged by the Operator in connection
                with the Service.</li>
              <li style={li}><strong>&quot;Operator,&quot; &quot;we,&quot; &quot;us,&quot; or
                &quot;our&quot;</strong> means Neeraj Raisinghani, an individual, sole proprietor, operating Divisio
                from India.</li>
              <li style={li}><strong>&quot;Service&quot;</strong> means, collectively, the Divisio website and the
                Divisio application, including every feature, module, and sub-feature thereof, whether now existing
                or hereafter introduced.</li>
              <li style={li}><strong>&quot;Settlement&quot;</strong> means a self-reported record, entered by a User,
                asserting that a payment in satisfaction, whether in whole or in part, of a recorded balance has
                occurred outside the Service.</li>
              <li style={li}><strong>&quot;User,&quot; &quot;you,&quot; or &quot;your&quot;</strong> means the
                individual accessing or using the Service, and, where the context so requires or permits, includes a
                Ghost Member.</li>
            </ul>
            <p style={p}>
              Headings in this Agreement are inserted for convenience of reference only and shall not affect its
              construction. Any reference to a Section is a reference to a Section of these Terms unless otherwise
              stated. In the event of any apparent conflict between a heading and the substantive text beneath it,
              the substantive text shall prevail.
            </p>

            <h2 id="t2" style={h2}>2. Acceptance of Terms and binding agreement</h2>
            <p style={p}>
              These Terms constitute a legally binding agreement between you and the Operator. By accessing,
              registering for, logging into, or otherwise using the Service in any capacity whatsoever, you
              unequivocally acknowledge that you have read, understood, and agree to be bound by these Terms in
              their entirety, including our{" "}
              <a href="/privacy" style={link}>Privacy Policy</a>, which is incorporated herein by reference and
              forms an integral part of this Agreement. If you do not agree to these Terms in their entirety, you
              are expressly prohibited from accessing or using the Service and must immediately cease all use
              thereof.
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>These Terms supersede all prior and contemporaneous agreements, representations, and
                understandings, whether oral or written, between you and the Operator relating to the subject
                matter hereof.</li>
              <li style={li}>The Operator reserves the right to modify these Terms at any time in accordance with
                Section 19. Your continued use of the Service after the effective date of any modification
                constitutes your binding acceptance of the modified Terms.</li>
              <li style={li}>If you are accessing or using the Service on behalf of a legal entity (for example, to
                track a shared company expense pool), you represent and warrant that you have full authority to
                bind that entity to these Terms.</li>
              <li style={li}>The Operator&apos;s failure to enforce any provision of these Terms shall not be
                construed as a waiver of the Operator&apos;s right to enforce such provision in the future; see
                Section 20.</li>
            </ul>

            <h2 id="t3" style={h2}>3. Eligibility and capacity to contract</h2>
            <p style={p}>
              Access to and use of the Service is strictly conditional upon the User satisfying all of the following
              eligibility requirements, which shall remain satisfied throughout the duration of your use of the
              Service:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>You are at least eighteen (18) years of age. The Service is not directed to, and may
                not be used by, any person under the age of eighteen (18) years.</li>
              <li style={li}>You have the full legal capacity, power, and authority to enter into, execute, and
                perform your obligations under this Agreement under the laws of your jurisdiction of residence.</li>
              <li style={li}>Your entry into and performance of this Agreement does not violate any applicable law,
                regulation, court order, or contractual obligation by which you are bound.</li>
              <li style={li}>You are not a person who has been previously suspended or permanently banned from
                using the Service by the Operator.</li>
            </ul>
            <p style={p}>
              Where the Operator becomes aware that a registered Account is held by an individual below the minimum
              age threshold, the Operator shall, without undue delay, permanently delete such Account and all
              associated data in accordance with the{" "}
              <a href="/privacy" style={link}>Privacy Policy</a>. The Operator reserves the right to request
              documentary evidence of age or identity from any user at any time and to suspend or terminate any
              Account pending satisfactory verification of eligibility.
            </p>

            <h2 id="t4" style={h2}>4. User account registration and security</h2>
            <p style={p}>
              To access the core features of the Service, you are required to register for an Account. By
              registering, you represent, warrant, and undertake compliance with all of the following obligations:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>All information provided during registration is, and shall at all times remain, true,
                accurate, current, and complete.</li>
              <li style={li}>You are solely and exclusively responsible for maintaining the confidentiality of your
                login credentials, and for all activity that occurs under your Account, whether or not personally
                performed by you.
                <ul style={subUl}>
                  <li style={subLi}>If you believe your Account has been compromised, contact us immediately at the
                    address in Section 22.</li>
                </ul>
              </li>
              <li style={li}>You may only maintain one Account per person, except where a Ghost Member placeholder
                exists for you because another User added you to an Expense before you signed up; that placeholder
                merges into your real Account the moment you claim it with the matching email address; see
                Section 7.</li>
              <li style={li}>You shall not transfer, sell, assign, or otherwise permit any third party to access or
                use your Account, nor create an Account on behalf of any other person or impersonate any person or
                entity in connection with the Service.</li>
              <li style={li}>You can delete your own Account at any time, self-service, with immediate effect; see
                our <a href="/privacy" style={link}>Privacy Policy</a>, Section 7.1.</li>
            </ul>
            <p style={p}>
              The Operator shall not be liable for any loss, damage, cost, or liability of any kind arising from
              your failure to maintain the confidentiality of your Account credentials or from any unauthorised use
              of your Account. The Operator reserves the right to refuse registration, suspend, or terminate any
              Account at its sole discretion, with or without cause, subject to Section 14.

            </p>

            <h2 id="t5" style={h2}>5. What Divisio is</h2>
            <p style={p}>
              Divisio is a tool that helps groups of people (trips, flatmates, friend groups, couples, or any ad-hoc
              pair) track shared Expenses, see who owes whom, and simplify who needs to pay whom to settle up. In
              practice, this includes:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>Recording Expenses, splitting them (equally, by exact amount, by percentage, or by
                item), and attaching receipts.
                <ul style={subUl}>
                  <li style={subLi}>Every Expense keeps a permanent, visible edit history: who added it, who changed
                    what, and when.</li>
                  <li style={subLi}>A split must mathematically add up to the total; the Service will not let you
                    save an Expense that doesn&apos;t.</li>
                </ul>
              </li>
              <li style={li}>Calculating net balances within a Group, and simplifying them into the fewest number of
                payments needed to settle everyone up.</li>
              <li style={li}>Letting you record a Settlement, in full or in part, as having happened outside the
                Service.</li>
              <li style={li}>Sending reminders, notifications, and an Activity Feed so balances stay visible without
                anyone having to ask.</li>
              <li style={li}>Optional AI-powered features (Insights, and a natural-language logging assistant) that
                interpret your Expense text to save you typing; see Section 9.</li>
            </ul>
            <p style={p}>
              Divisio is, at its core, a record-keeping and coordination tool, not a financial product.
            </p>

            <h2 id="t6" style={h2}>6. What Divisio is not (important, please read this section fully)</h2>
            <p style={p}>
              <strong>Divisio is not a payment processor, bank, electronic money institution, or financial
              institution of any kind. We do not process, hold, transfer, or have custody of any money, at any
              point, under any circumstances.</strong>
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>Any UPI ID, phone number, bank account detail, or QR code shown in the app is
                information one User chose to display in their own profile so another User knows how to pay them.
                <ul style={subUl}>
                  <li style={subLi}>That payment, if it happens, happens entirely outside Divisio, directly between
                    the two people, using whatever payment rail they agree on (UPI, bank transfer, cash, or anything
                    else).</li>
                  <li style={subLi}>Divisio is not a party to that payment, has no visibility into whether it
                    cleared, and bears no responsibility for payment failures, wrong account numbers, fraud by
                    either party, or any dispute about the underlying transaction.</li>
                </ul>
              </li>
              <li style={li}>A Settlement is a <strong>self-reported record</strong> that a payment happened
                somewhere else. <strong>We do not verify that the payment actually occurred.</strong> A Settlement
                can optionally be supported by an uploaded screenshot, but even that is not independently verified
                by us.</li>
              <li style={li}>If someone falsely marks a debt as paid, or disputes that they ever owed it, that is a
                dispute between Users, not something Divisio investigates, mediates, or has any power to reverse;
                see Section 10.</li>
            </ul>

            <h2 id="t7" style={h2}>7. Ownership of User Content; ghost members; licence grant</h2>
            <p style={p}>
              As between you and the Operator, you retain full and exclusive ownership of all Expense descriptions,
              receipt images, comments, and other original Content you create, upload, or submit through the
              Service. The Operator makes no claim of ownership over your Content. By submitting Content, you grant
              the Operator the following limited licence, and make the following representations:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>Licence grant:</strong> a limited, non-exclusive, non-transferable,
                non-sublicensable, royalty-free licence to access, store, process, transmit, and use your Content
                solely to the extent necessary to operate the Service for you and the other people you&apos;ve
                shared it with, including the third-party disclosures described in our{" "}
                <a href="/privacy" style={link}>Privacy Policy</a>, Section 5.</li>
              <li style={li}><strong>Duration:</strong> this licence is granted for the duration of your active use
                of the Service and terminates upon the permanent deletion of your Account, except with respect to
                Content that other active Users still rely on for an accurate shared balance (see{" "}
                <a href="/privacy" style={link}>Privacy Policy</a>, Section 7).</li>
              <li style={li}><strong>No prohibited uses:</strong> the Operator shall not use your Content for
                advertising, behavioural profiling, or sale or transfer to any third party for a purpose unrelated
                to operating the Service.</li>
              <li style={li}><strong>Your representations:</strong> you represent that you have all necessary
                rights to submit your Content, that it does not infringe any third party&apos;s rights, and that it
                is not defamatory, unlawful, or otherwise objectionable.</li>
            </ul>
            <h3 style={h3}>7.1 Adding a Ghost Member</h3>
            <p style={p}>
              If you add someone to a shared Expense before they have a Divisio Account (a &quot;Ghost
              Member&quot;), you represent to us that you have a genuine, good-faith basis for including them,
              meaning they actually shared that Expense with you in real life.
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>Divisio will email them directly, explain why they&apos;re being contacted, name who
                added them, and give them a way to request removal of their data; see our{" "}
                <a href="/privacy" style={link}>Privacy Policy</a>, Section 3.4.</li>
              <li style={li}>They show as &quot;Inactive&quot; in the Group until they claim the invite.</li>
              <li style={li}>Abusing this feature, meaning adding people in bad faith, to harass someone, to falsely
                implicate them in a debt they never had, or to spam strangers with invite emails, is a violation of
                these Terms and may result in your Account being suspended or terminated, and may be reported to the
                relevant email provider as abuse.</li>
            </ul>

            <h2 id="t8" style={h2}>8. Acceptable use policy and prohibited conduct</h2>
            <p style={p}>
              Your use of the Service is at all times subject to the following restrictions, established to protect
              the integrity, security, and availability of the Service and the rights of all Users. By using the
              Service, you agree that you shall not, directly or indirectly, whether through your own actions or by
              facilitating the actions of any third party:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>Use the Service for anything illegal, fraudulent, or intended to harass, defraud, or
                financially harm another person.</li>
              <li style={li}>Add people to Groups or Expenses in bad faith, fabricate debts that never existed, or
                spam Ghost Member invites to people who never agreed to anything.</li>
              <li style={li}>Attempt to gain unauthorised access to any part of the Service, its underlying
                servers, databases, or administrative systems, or to the Accounts or data of any other User.</li>
              <li style={li}>Engage in any form of reverse engineering, disassembly, or decompilation of the
                Service, or attempt to derive its underlying source code, algorithms, or data models.</li>
              <li style={li}>Deploy any automated tools, bots, crawlers, or scrapers to access, extract data from,
                or interact with the Service without the Operator&apos;s express prior written consent.</li>
              <li style={li}>Introduce any malicious code, virus, trojan horse, worm, or other harmful or disruptive
                code into the Service.</li>
              <li style={li}>Interfere with or disrupt the Service, including probing or attacking our
                infrastructure, or attempting to bypass rate limits on signup, login, or invite endpoints.</li>
              <li style={li}>Use the natural-language logging assistant or AI Insights to submit content that is
                abusive, unlawful, or designed to manipulate the underlying AI model into unsafe behaviour.</li>
              <li style={li}>Resell, sublicense, or commercially exploit the Service without our written permission.</li>
            </ul>
            <p style={p}>
              The Operator reserves the right, in its sole discretion and without obligation to provide prior
              notice or reasons, to investigate any suspected violation, remove or disable access to offending
              Content, and suspend or permanently terminate the Account of any User found to be in breach. How a
              violation is typically handled, depending on severity:
            </p>
            <table style={table}>
              <thead>
                <tr>
                  <th style={th}>Violation</th>
                  <th style={th}>Typical response</th>
                </tr>
              </thead>
              <tbody>
                <tr><td style={td}>A single false or mistaken ghost-member invite</td><td style={td}>Warning, and removal of the invite on request</td></tr>
                <tr><td style={td}>Repeated ghost-invite spam</td><td style={td}>Rate-limiting, then account suspension</td></tr>
                <tr><td style={td}>Harassment or fabricated debts targeting a specific person</td><td style={td}>Immediate account suspension, reviewed manually</td></tr>
                <tr><td style={td}>Attempting to access another user&apos;s account or data</td><td style={td}>Immediate account termination</td></tr>
                <tr><td style={td}>Scraping, infrastructure abuse, or bypassing rate limits</td><td style={td}>Immediate account termination, possible IP block</td></tr>
              </tbody>
            </table>

            <h2 id="t9" style={h2}>9. Nature of AI-generated content and disclaimer</h2>
            <p style={p}>
              The Service incorporates third-party artificial intelligence technology, via OpenRouter, to generate
              AI Insights and to interpret natural-language Expense text. Users must understand the nature and
              limitations of this content before relying on it:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>Automated generation:</strong> AI-generated Insights and interpreted Expenses
                are produced automatically by third-party language-model computation without human review or
                editorial oversight, and do not reflect the personal judgement of any human being.</li>
              <li style={li}><strong>Not financial or professional advice:</strong> AI Insights are provided solely
                for informational and convenience purposes, to help you understand your own recorded spending. They
                do not constitute financial advice, accounting advice, tax advice, or a professional assessment of
                any kind.</li>
              <li style={li}><strong>Inherent limitations:</strong> AI-generated content may contain inaccuracies,
                misinterpretations, or omissions. A natural-language expense message may be parsed incorrectly; this
                is precisely why every parsed Expense is shown to you as a confirmation step before it is finalised,
                and you remain responsible for verifying it before confirming.</li>
              <li style={li}><strong>No reliance:</strong> the Operator expressly disclaims any responsibility for
                decisions made or actions taken by Users in reliance on AI-generated content, to the extent that
                reliance occurs after you have had the opportunity to review and confirm the output.</li>
              <li style={li}><strong>Data exposure:</strong> use of these features sends some of your Expense text
                to a third-party AI model; see our <a href="/privacy" style={link}>Privacy Policy</a>, Section 5.1,
                for the full, honest disclosure on this point, including what we have not independently verified.</li>
            </ul>

            <h2 id="t10" style={h2}>10. Disputes between users</h2>
            <p style={p}>
              <strong>Divisio does not verify, mediate, arbitrate, or adjudicate any Expense, balance, debt, or
              Settlement recorded by Users.</strong> All amounts are self-reported, and the entire system is built
              on an honour model, deliberately, because that is the kind of simple, low-friction tool Divisio sets
              out to be.
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>If you believe an Expense is wrong, or a Settlement wasn&apos;t actually made, you can
                flag it for visibility.
                <ul style={subUl}>
                  <li style={subLi}>Flagging does not change the numbers and does not require anyone&apos;s
                    approval; it only places a visible marker on the Expense and in the Group&apos;s Activity Feed.</li>
                  <li style={subLi}>The affected Expense keeps a full, permanent, append-only edit history, so
                    everyone in the Group can see exactly what changed, who changed it, and when.</li>
                </ul>
              </li>
              <li style={li}>Anyone who was a participant in a specific Expense&apos;s split can edit that Expense
                directly (not just whoever originally added it); whoever edits last is reflected as the live number,
                with the full history always visible underneath.</li>
              <li style={li}>Resolving a disagreement, whether about an amount, a split, or whether a payment really
                happened, is entirely between the people involved. <strong>Divisio does not arbitrate who is
                right</strong>, does not have a support queue for this, and does not reverse, lock, or adjudicate
                any entry on anyone&apos;s behalf.</li>
            </ul>

            <h2 id="t11" style={h2}>11. Analytics, cookies, and tracking technologies</h2>
            <p style={p}>
              The Operator uses certain analytics and tracking technologies in connection with the Service to
              understand usage, diagnose technical issues, and inform product decisions. By using the Service, you
              acknowledge the Operator&apos;s use of such technologies as described here and in greater detail in
              our <a href="/privacy" style={link}>Privacy Policy</a>, Section 8.
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>Google Analytics, Google Search Console, and Google Tag Manager:</strong>
                deployed on the Divisio app to collect usage and device data, such as pages visited and general
                usage trends.</li>
              <li style={li}><strong>PostHog:</strong> a product-analytics platform used within the app to
                understand feature usage, not to collect the content of your Expenses.</li>
              <li style={li}><strong>reCAPTCHA (contact form):</strong> used on this website&apos;s contact page to
                detect and prevent automated spam submissions, governed by Google&apos;s own privacy policy.</li>
              <li style={li}><strong>No advertising technologies:</strong> the Operator does not deploy advertising
                cookies, retargeting pixels, or any technology whose primary purpose is to serve targeted or
                behavioural advertising in connection with the Service.</li>
            </ul>

            <h2 id="t12" style={h2}>12. Service availability, modifications, and discontinuation</h2>
            <p style={p}>
              The Operator shall use commercially reasonable efforts to maintain the availability of the Service,
              but makes no representation or guarantee that the Service will be available on an uninterrupted,
              continuous, or error-free basis. The Service may be subject to periods of unavailability arising from
              planned maintenance, unplanned outages, failures of third-party infrastructure providers (including
              database, hosting, email, or AI API providers), or events of force majeure as described in Section 20.
            </p>
            <p style={p}>
              The Operator reserves the right, at any time and without prior notice, to modify, update, reduce,
              replace, or discontinue any feature of the Service, and to impose usage or rate limits on any User.
              Where the Operator determines a modification is significant, it will use reasonable efforts to notify
              registered Users by email in advance. The Operator shall not be liable for any loss or damage arising
              from any modification, suspension, or discontinuation of the Service.
            </p>

            <h2 id="t13" style={h2}>13. Pricing and future fees</h2>
            <p style={p}>
              The Service is currently provided to Users on a no-charge basis, in full, with no paid tier. The
              Operator reserves the right to introduce paid plans, premium features, or other fee-based
              functionality in the future.
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>Prior disclosure:</strong> before introducing any charge applicable to a
                feature currently provided free, the Operator shall give registered Users advance notice by email,
                clearly specifying the nature, amount, and effective date of the charge.</li>
              <li style={li}><strong>No surprise lock-out:</strong> existing core expense-splitting functionality
                will not be locked behind a surprise paywall without clear advance notice.</li>
              <li style={li}><strong>Separate terms:</strong> any future paid plan will be governed by its own
                pricing terms, presented to you at the time of purchase.</li>
            </ul>

            <h2 id="t14" style={h2}>14. Termination and suspension</h2>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>Termination by you:</strong> you may terminate your Account and use of the
                Service at any time, self-service, with immediate effect, as described in Section 4.</li>
              <li style={li}><strong>Suspension by the Operator:</strong> the Operator may temporarily suspend your
                access where it reasonably believes suspension is necessary, including suspected violation of these
                Terms, suspected fraudulent or abusive activity, or security risk.</li>
              <li style={li}><strong>Termination by the Operator for cause:</strong> the Operator may permanently
                terminate your Account, immediately and without prior notice, where you have breached these Terms,
                where required by law or a regulatory authority, or where continued provision of the Service would
                expose the Operator or any third party to legal liability.</li>
              <li style={li}><strong>Effect of termination:</strong> all rights and licences granted to you under
                these Terms immediately cease, you must stop using the Service, and your data is handled per our{" "}
                <a href="/privacy" style={link}>Privacy Policy</a>, Section 7. Sections 15, 16, 17, 18, and 20
                survive termination.</li>
              <li style={li}>Termination does not affect any rights or liabilities that accrued prior to the date
                of termination.</li>
            </ul>

            <h2 id="t15" style={h2}>15. Disclaimer of warranties</h2>
            <p style={p}>
              To the fullest extent permissible under applicable law, the Service is provided &quot;as is,&quot;
              &quot;as available,&quot; and &quot;with all faults,&quot; without warranties of any kind, whether
              express, implied, or statutory, including any implied warranty of merchantability, fitness for a
              particular purpose, satisfactory quality, or non-infringement.
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>The Operator makes no warranty that the Service will be available on a continuous,
                uninterrupted, or error-free basis, or that any defect will be identified or corrected within any
                particular timeframe.</li>
              <li style={li}>The Operator makes no warranty that any balance, Insight, or AI-generated output
                obtained through the Service will be accurate, complete, or fit for any particular purpose,
                including as a system of record for tax, legal, or accounting purposes.</li>
              <li style={li}>The Operator makes no warranty that the Service is free of harmful code, or that it is
                fully secure or immune from unauthorised access, notwithstanding the security measures described in
                our <a href="/privacy" style={link}>Privacy Policy</a>, Section 12.</li>
              <li style={li}>No oral or written advice given by the Operator shall create any warranty not
                expressly stated in these Terms.</li>
            </ul>
            <p style={p}>
              Nothing in these Terms shall be construed to exclude or limit any warranty that cannot lawfully be
              excluded or limited under applicable consumer-protection law.
            </p>

            <h2 id="t16" style={h2}>16. Limitation of liability</h2>
            <p style={p}>
              To the maximum extent permitted by law, the Operator is not liable for any indirect, incidental,
              special, consequential, or punitive damages arising from your use of the Service, including, without
              limitation, any loss resulting from:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>A miscalculated, delayed, or disputed balance.</li>
              <li style={li}>A self-reported Settlement that turned out to be false.</li>
              <li style={li}>Any dispute between Users over an amount, a split, or whether a payment happened.</li>
              <li style={li}>A payment sent to the wrong person using payment details displayed in the app.</li>
              <li style={li}>Loss of access to your Account, or to data tied to an Account that has been deleted or
                marked Inactive.</li>
              <li style={li}>Any output of AI Insights or the natural-language logging assistant, including a
                misinterpreted Expense that was confirmed by you before being finalised.</li>
            </ul>
            <p style={p}>
              Without prejudice to the exclusion above, the Operator&apos;s total aggregate liability to you for all
              direct losses arising out of or related to these Terms or the Service, regardless of the form of
              action or legal theory on which the claim is based, is limited to the amount (if any) you paid us in
              the twelve (12) months before the claim arose, which, since the Service is currently free, is zero.
              This cap applies to the totality of all claims by you against the Operator, whether brought
              concurrently or sequentially. Nothing in this Section excludes or limits any liability that cannot
              lawfully be excluded or limited under applicable law.
            </p>

            <h2 id="t17" style={h2}>17. Indemnification</h2>
            <p style={p}>
              To the fullest extent permitted by applicable law, you agree to defend, indemnify, and hold harmless
              the Indemnified Parties from any claim, loss, liability, or expense (including reasonable legal fees)
              arising out of or relating to:
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}>Your breach of any provision of these Terms, including your obligations regarding
                Account security, acceptable use, and the Content licence in Section 7.</li>
              <li style={li}>Your Content, including any claim that it infringes the rights of a third party, or
                that it is defamatory, unlawful, or otherwise harmful.</li>
              <li style={li}>Your use of the Service in a manner inconsistent with these Terms or in violation of
                any applicable law.</li>
              <li style={li}>Any claim brought by a third party arising from your conduct on or through the
                Service, including your addition of a Ghost Member under Section 7.1.</li>
            </ul>
            <p style={p}>
              The Operator reserves the right, at your expense, to assume exclusive control of the defence of any
              matter otherwise subject to indemnification by you, in which case you agree to cooperate fully. You
              shall not settle any such claim without the Operator&apos;s prior written consent.
            </p>

            <h2 id="t18" style={h2}>18. Governing law, jurisdiction, and dispute resolution</h2>
            <p style={p}>
              These Terms, and any dispute arising out of or in connection with them, including their formation,
              validity, or enforceability, shall be governed by and construed in accordance with the laws of India,
              without regard to conflict-of-law principles. Subject to the informal-resolution step below, the
              courts of competent jurisdiction in India shall have exclusive jurisdiction over any dispute arising
              out of or in connection with these Terms.
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>Informal resolution:</strong> before initiating any formal proceeding, you
                agree to first contact the Operator in writing at the address in Section 22 and attempt in good
                faith to resolve the dispute informally for a period of no less than thirty (30) calendar days.</li>
              <li style={li}><strong>Exception for injunctive relief:</strong> nothing in this Section limits either
                party&apos;s right to seek urgent injunctive or interim relief from a court of competent
                jurisdiction where necessary to prevent irreparable harm.</li>
              <li style={li}><strong>Individual claims only:</strong> to the maximum extent permitted by applicable
                law, any claim between you and the Operator must be brought on an individual basis, and not as a
                plaintiff or class member in any purported class, collective, or representative proceeding.</li>
            </ul>

            <h2 id="t19" style={h2}>19. Amendments to these Terms</h2>
            <p style={p}>
              The Operator reserves the right to amend these Terms at any time, in its discretion, to reflect
              changes in applicable law, the operation of the Service, or for any other reason the Operator
              determines to be appropriate.
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>Material amendments:</strong> where an amendment materially and adversely
                affects your rights, the Operator will use reasonable efforts to email registered Users in advance
                of the effective date.</li>
              <li style={li}><strong>Non-material amendments:</strong> corrections of typographical errors or
                purely administrative updates may be published without prior notice, with the &quot;Last
                updated&quot; date revised accordingly.</li>
              <li style={li}><strong>Acceptance:</strong> continued use of the Service after an amendment takes
                effect constitutes your acceptance of it. If you object, your remedy is to stop using the Service
                and delete your Account before the effective date.</li>
            </ul>

            <h2 id="t20" style={h2}>20. Miscellaneous provisions</h2>
            <p style={p}>
              Each provision in this Section is independently enforceable, notwithstanding any failure or
              unenforceability of any other provision.
            </p>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0, marginBottom: "var(--spacing-4)" }}>
              <li style={li}><strong>Entire agreement:</strong> these Terms, together with our{" "}
                <a href="/privacy" style={link}>Privacy Policy</a>, constitute the entire agreement between you and
                the Operator regarding the Service, and supersede all prior understandings on the same subject.</li>
              <li style={li}><strong>Severability:</strong> if any provision is held invalid or unenforceable, that
                provision shall be modified to the minimum extent necessary to make it enforceable, and the
                remaining provisions shall continue in full force and effect.</li>
              <li style={li}><strong>No waiver:</strong> no failure or delay by the Operator in exercising any
                right under these Terms shall operate as a waiver of that right.</li>
              <li style={li}><strong>Assignment:</strong> you may not assign or transfer your rights or obligations
                under these Terms without the Operator&apos;s prior written consent. The Operator may assign these
                Terms without restriction, including in connection with any transfer of the business.</li>
              <li style={li}><strong>No third-party beneficiaries:</strong> these Terms are entered into solely
                between you and the Operator, and confer no right on any third party, except as expressly provided
                in Section 17.</li>
              <li style={li}><strong>Force majeure:</strong> the Operator shall not be liable for any delay or
                failure to perform resulting from causes beyond its reasonable control, including natural disasters,
                internet or power outages, cyberattacks, or the failure of a third-party infrastructure provider.</li>
              <li style={li}><strong>Language:</strong> these Terms are drawn up in the English language, and the
                English version shall prevail over any translation.</li>
            </ul>

            <h2 id="t21" style={h2}>21. Related document</h2>
            <p style={p}>
              These Terms work together with our{" "}
              <a href="/privacy" style={link}>Privacy Policy</a>, which explains in detail what data we collect,
              why, who it&apos;s shared with, and what control you have over it, including the specific disclosures
              around Ghost Member data (see <a href="/privacy#p3.4" style={link}>Privacy Policy, Section 3.4</a>)
              and third-party AI (see <a href="/privacy#p5.1" style={link}>Privacy Policy, Section 5.1</a>)
              referenced throughout. Please read both documents.
            </p>

            <h2 id="t22" style={h2}>22. Contact information</h2>
            <p style={p}>
              All enquiries, notices, or formal correspondence relating to these Terms must be directed to the
              Operator in writing at the address below. The Operator will endeavour to respond to substantive
              enquiries within a reasonable time, but no response time is guaranteed.
            </p>
            <p style={p}>
              <strong>Operator:</strong> Neeraj Raisinghani, sole proprietor and operator of Divisio<br />
              <strong>Email:</strong> <a href="mailto:divisio@neerajraisinghani.com" style={link}>divisio@neerajraisinghani.com</a>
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
