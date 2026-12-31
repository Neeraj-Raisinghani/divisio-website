# Divisio — Product Roadmap & Brainstorm Log

This is the app-level product thinking log (not website content — see `TASKS.md` for the marketing site). Captured from an ongoing product-brainstorming session. Living document: update it every time a new feature is discussed, decided, or rejected.

---

## The Working Thesis

A pattern emerged from the decisions made so far: Divisio is consistently **rejecting anything that adds administrative/configuration overhead** (Group Roles, Expense Approval, Group Budget, Trip Mode, Family Mode, Housemate Mode) and **approving anything that adds effortless visibility** (Group Dashboard, AI Insights, Recurring Expenses, Reminders).

**Working positioning: "effortless visibility over configurable control."** Every new feature candidate should be filtered through this before anything else — if a feature reintroduces admin burden the product is explicitly trying to remove, that's a strong reason to reject it on its own, not just "too complex."

**Open question (unresolved):** what does a user actually *fire* to *hire* Divisio? Two candidate answers:
1. They fire **Splitwise** — meaning the real competitor is a direct feature-for-feature alternative.
2. They fire **doing nothing / informal tracking** (a WhatsApp thread, a shared note, memory) — meaning the real competitor is inertia, and the winning move isn't more features, it's removing friction at the moment of logging an expense (see "Friction-at-entry" below).

This needs to be settled (at least as a working hypothesis) because it changes where engineering effort should go: richer settle-up logic vs. a radically faster expense-entry flow.

---

## Decided Feature Set (from TASKS.md Section 23)

| Feature | Decision |
|---|---|
| Group Dashboard | ✅ Approved |
| Simplified Settlements (debt simplification) | ✅ Core / already the product |
| Attach Bills & Receipts | ✅ Approved |
| Recurring Expenses | ✅ Approved |
| Settlement Reminders | ✅ Approved — spec refined below |
| Multi-Currency | ✅ Approved |
| AI Insights | ✅ Approved |
| Pairwise Balances | ✅ Already covered (per-expense split view) |
| Expense Templates | ✅ Covered by core Add Expense flow |
| Group Categories | ❌ Rejected (expense-level categories only) |
| Expense Approval | ❌ Rejected — reintroduces admin overhead |
| Group Roles | ❌ Rejected — reintroduces admin overhead |
| Group Budget | ❌ Rejected — no clear use case |
| Event / Trip Mode | ❌ Rejected — stays a use case, not a mode |
| Settle via UPI | ❌ Rejected — do not mention UPI anywhere |
| Family Mode | ❌ Rejected |
| Housemate Mode | ❌ Rejected |
| Group Goals | 🔮 Future / backlog |
| Group Lending | ✅ Fully resolved — no new engineering needed in either direction. In-group: a normal expense with 100% split to one person. Standalone (no group): a **non-group expense** (first-class concept, decided later this session) between the two people, same 100%-to-one-person split. Both are just expense entries — the earlier plan for a separate "lending ledger" entity is dropped entirely. |
| Expense Comments | ✅ Resolved — already approved via decision #6 ("Expense Permissions & Commenting"): everyone included in an expense's split can comment on it |

---

## New Candidates From This Brainstorm

### 1. Member Leaving a Group Mid-Trip — ✅ FINALIZED
**Problem:** Splitwise handles this badly — it hard-blocks leaving or removing a member with a non-zero balance ("You can't leave this group because you have a balance"), forcing a full settle first in both directions (owing and owed).

**Options considered:** A. Auto-redistribute balance to remaining members · B. Block exit until balance = ₹0 (Splitwise's approach) · C. Ghost debt — leave anytime, balance persists read-only.

**Final decision — a refined version of Option C, settled across several rounds:**
- **Exit is always self-service and immediate, in both directions** — whether the leaving member owes money or is owed money, nothing blocks them from leaving. (Rejected the idea of blocking only debtors: the debt is tracked either way regardless of a block, so a block only adds friction without adding real protection, and it would break symmetry between the two cases.)
- **The balance is never deleted, forgiven, or force-settled.** It persists exactly as it was, visible **read-only** both (a) in that group's history, and (b) in the person-to-person ("friend") ledger that follows the relationship across every group they share — so the debt stays visible and socially accountable even after the group relationship ends.
- **Before confirming exit, the user is shown their current balance in that group** (owed or owing) as a heads-up — informational, not a gate. This is a confirmation screen, not a blocking condition.
- **Pre-exit screen spec, refined with exact numbers:** shows a breakdown of what they owe vs. what they're owed, plus the net. Three cases:
  - **Net = ₹0:** tell the user plainly it's safe to leave — no pending obligation either way.
  - **Net negative (they owe overall):** show exactly what amount they owe and to whom.
  - **Net positive (they're owed overall):** show exactly what amount they're owed and from whom, **plus a "Send Reminder" button right there on the same screen** — they can nudge people to pay before or as they exit, without needing a separate trip through the app.
- **An optional "settle before you go" flow exists for anyone who wants to use it** (not required): it defaults to pre-filling the exact outstanding amount (zero typing, one-tap full settle), with a manual override available for a partial amount. This reuses the "Record a Payment" feature (see #3 below) rather than needing new logic.
- **Hard enforcement rule:** once a member has exited a group, they drop out of that group's *active member list* and can never be included in any new expense added to that group going forward. Every expense they were already part of before leaving is untouched and still shows their original split, exactly as it was.
- **Personal "remove from my list" option (round-8 audit) — distinct from the already-rejected delete-group feature (#11):** after exiting, a member can optionally hide that group from their own groups list, since they have no further use for it. This is purely a personal decluttering toggle — it doesn't touch the underlying data at all. The frozen, read-only history and the cross-group friend-ledger entries (the core guarantee of this whole decision) still exist exactly as they were for anyone else who still needs them; nothing is deleted, only hidden from that one person's own view.
- **"Everyone has left" case (round-8 audit) — confirmed as a non-issue, not a new decision:** if literally every member exits a group, nothing new needs to be designed — it's just N independent applications of this same rule. Each person who left already sees their own frozen, read-only snapshot up to the moment they left (nothing after); the group simply has zero active viewers left, which is the natural extreme case of "dormant" (#9), not a separate mechanic.

**Why this beats Splitwise's approach:** it removes the debtor/creditor asymmetry entirely (a creditor isn't held hostage waiting for others to pay them before they're allowed to leave), and it doesn't quietly let debts disappear — it just stops pretending someone is still an active group member when they aren't. The accountability mechanism is persistent visibility (group history + friend ledger), not an exit wall.

**Status:** ✅ Finalized. Ready to spec as a build task once prioritized.

---

### 2. Settlement Reminders — refined spec
**Decided:** Two reminder paths:
- **Automatic**: sent every month.
- **Manual**: a "Send Reminder" button available anytime, so a user isn't stuck waiting for the monthly cycle if they want to nudge someone now.

**Status:** ✅ Spec confirmed. Ready to build alongside Task 22's reminder page.

---

### 3. Balance View + Partial Settlement ("Record a Payment")
**Decided:** Every amount owed *against* you should roll up into:
- One total number (everything you owe, across everyone).
- A breakdown by group and by person — who you owe, and which group that debt belongs to.

**Settling a debt is not all-or-nothing.** A user can:
- Mark the whole balance settled in one action (pay in full), **or**
- Record a partial payment (e.g. "I paid ₹2,000 against a ₹5,000 trip expense") and the app recalculates the remaining balance (₹3,000 left) rather than requiring the full amount to close it out.

**This is a distinct feature from "Simplified Settlements."** Simplification decides *who pays whom the fewest times*; this is about *how much of that payment has actually happened so far*. Needs its own entity: a "Payment" record (separate from an "Expense" record) that reduces an existing balance without being a new shared cost.

**Status:** ✅ Approved — needs a data model decision (new `Payment` entity distinct from `Expense`).

---

### 4. Notifications + Activity Feed (both directions) — ✅ FINALIZED
**Decided:** Every user gets notified both ways — when a new expense is added *and* when a repayment happens. Each of these also writes an entry into the group's **Activity Feed** (already planned as a nav item under Insights — see Task 22).

**Visibility scope — resolved:** the activity feed is visible to the **whole group** (every currently-active member), not restricted pair-to-pair. This is what actually makes the "social acknowledgment loop" idea work (e.g. a lightweight "✓ Ravi settled ₹2,000" moment) — a pair-only version would be invisible to everyone else and lose the accountability effect entirely. It's also simpler to build: visibility is just "is this member still active in the group," which decision #1 already defines precisely (an exited member stops seeing/receiving new feed entries, same as they stop being included in new expenses).

**Explicit tie to decision #1:** notifications follow active membership exactly the same way the feed and new-expense inclusion do — a member keeps receiving group expense/activity notifications only for as long as they remain an active member. The moment they exit (decision #1), notifications for that group stop immediately, while everything from before they left remains untouched in their history.

**Status:** ✅ Finalized — both notification direction and feed visibility scope are settled.

---

### 6. Expense Permissions & Commenting — ✅ FINALIZED (superseded/refined — see below)
**Original decision:** only the person who originally added an expense could edit or delete it; everyone included in its split could comment.

**Resolved — feed logging:** yes, every edit/delete automatically posts into the group Activity Feed (decision #4), so a balance change is never silent.

**SUPERSEDED (round-6+ discussion) — final edit-permission and frozen-expense design, replacing the earlier "correction-entry only" approach from the round-3 audit:**

After walking through several options (locked-forever with no recourse → correction-entry-only → direct-edit-with-feed-logging), the final design is a hybrid, closer to how Splitwise actually handles this:

- **Every expense has a full, permanent history embedded directly in its own view** — who added it, when, where, and every subsequent edit (who changed what, old value → new value) — visible to everyone in the group, inline on the expense itself. Not a separate activity-feed lookup; it's the default view of the expense.
- **Edit rights are scoped to anyone who was a participant in that specific expense** (included in its split) — not just the original adder, and not the whole group at large. This replaces the earlier "adder-only, frozen forever once they leave" rule. An exited member who was part of the split is excluded from editing going forward (consistent with #1's "no further actions after leaving"), but the *other* participants who are still active can fix a mistake directly, rather than needing a separate correction entry.
- **Hard requirement, non-negotiable:** the history log itself must be **append-only and immutable** — nobody can ever edit or delete a past history entry, only add new ones on top. If the history itself could be tampered with, the whole transparency guarantee collapses. This is what makes direct editing safe without needing a separate correction-entry mechanism.
- **Commenting remains allowed** for everyone who was part of the split, same as before.
- **Admin/Co-Admin roles — explicitly deferred to a possible future version, not decided now.** Flagged plainly: if ever built, this would be a real, deliberate departure from the "no roles" thesis that defines the rest of this product, not a small addition — worth treating as a major decision if it's ever revisited, not a default assumption.

**Why this replaces the correction-entry approach:** the correction-entry design (round 3) ran into a real, concrete conflict once we tried to write a test scenario for it (#54, Scenario 3) — a correction needed to reference an exited member's original entry, which collided with decision #59 (no negative amounts) and raised an unresolved question about whether corrections count as "new expenses" exited members can't be part of. The edit-in-place-with-immutable-history design avoids all of that: there's one expense record, not two to mentally net together, and no ambiguity about whether an exited member is being "added to something new."

**Status:** ✅ Finalized under the superseded design above — no open questions remaining.

---

### 7. Group Balance List (Settle Summary view) — ✅ FINALIZED
**Decided:** Inside a group, the balance list shows only the relationships that actually have a non-zero amount — not a full matrix of every member against every other member. E.g. in a 10-person group, if A only owes 3 of the other 9 people, only those 3 relationships show up for A, not all 9. This is a display/filtering requirement on top of the existing debt-simplification engine (already core to the product) rather than a new feature — it's the same balance data, just rendered without noise.

**Status:** ✅ Finalized — ties directly into the existing Group Dashboard (Task 22) and Settle Summary nav item.

---

### 8. Receipt/Attachment Visibility — ✅ FINALIZED
**Decided:** An expense's attached receipt/photo is viewable by everyone who is part of that expense, but not editable by anyone except the original adder (same ownership rule as decision #6). Consistent, no special-case logic needed beyond the expense-level edit permission already decided.

**Status:** ✅ Finalized.

---

### 9. Settled/Dormant Groups — ✅ FINALIZED (minimal version)
**Decided:** Once every balance in a group reaches zero, the group simply sits there dormant — no formal "archive" or "close out" state is needed for the MVP. It stays in the list, inactive, doing nothing, until someone adds a new expense to it again.

**Possible later refinement (not decided, not urgent):** a lightweight visual indicator (e.g. a small "✓ All settled" badge) could reduce clutter in a long group list without needing full archiving mechanics — worth revisiting only if dormant groups actually become a navigation annoyance in practice.

**Status:** ✅ Finalized as the MVP behavior — no archiving system needed.

---

### 11. Deleting a Group — ✅ FINALIZED
**Decided:** No "delete group" feature is planned. Consistent with decision #9 — a group with no activity just sits dormant forever, which handles the vast majority of cases without needing a destructive action at all.

**One real obligation flagged:** the website's planned Privacy Policy (Task 12 in TASKS.md) will promise users a way to request data deletion. That can't be skipped for legal/compliance reasons — but it doesn't need to be a self-serve in-app "delete group" button. Recommendation: handle actual deletion requests manually at the account level (support-driven), not as a per-group in-app feature. Keeps the product surface minimal while still meeting the compliance promise.

**Status:** ✅ Finalized — no in-app delete-group feature; deletion requests handled via account-level support process instead.

---

### 12. Group Metadata Editing — ✅ FINALIZED
**Decided:** Renaming a group and changing its photo is allowed after creation, by **any member** — not creator-only. Consistent with the no-roles thesis.

**Status:** ✅ Fully finalized.

---

### 13. Joining a Group / Adding Members — ✅ FINALIZED
**Problem:** Needed a journey that handles both self-join (invite link, already live on the website today) and directly adding someone by phone/email/contact — including the case where that person doesn't have an account yet.

**Decided design:**
- A **persistent Friends list** per user — this reuses the same underlying data as the cross-group friend-ledger already decided in #1, just surfaced as a people-list. Friends can be added manually (phone/email/contact-picker) or accumulate automatically from shared groups.
- Two ways into a group: **self-join via invite link** (no signup required to view, matches existing site copy), or **directly added by phone/email/contact-picker** for speed when the adder already knows who they want.
- **Non-app-user handling — resolved as a single combined flow:** the moment an expense is entered that includes a friend without an account, they're added to the group immediately showing an **"Inactive"** badge, and balances accrue against them right away (the ghost/placeholder part). At the same instant, they receive an **email** — "X has added you to the group," with the expense detail, and a button to create an account directly. The moment they create that account, the "Inactive" badge is removed, and — per the earlier invite decision — they and every other current member of the group are added to each other's friend lists immediately.

**Why this matters:** this is one of the strongest friction-at-entry wins available (see #17) — nobody is blocked from splitting a bill just because a friend hasn't installed anything yet, and the invite isn't a separate manual step — it's automatic the moment they're included in an expense.

**Identity-matching mechanism — resolved (phone number dropped, email-only):** a ghost member is matched and restricted by **email only**, not phone number. The invited person is locked to signing up with the exact email the invite was sent to — if they try to sign up with any other email (e.g. a different Google account), they see nothing and no merge happens. This closes the mismatch risk between ghost-invite matching and Google OAuth signup (#31) that would otherwise leave two disconnected identities. Once claimed, the user can change their email freely afterward — the restriction only applies at the moment of claiming the invite. **Phone number is added later, by the user themselves, in their own account settings — purely for payment purposes (UPI etc., #28), never used for invite-matching or identity.** Confirmed (round-7 audit): since only one channel (email) is ever used for identity/matching, the risk of the same real person ending up as two separate, un-mergeable ghost records is much narrower than first flagged — it would require someone being invited under two genuinely different email addresses, a real-world edge case rather than a system design gap.

**New refinement — adding someone to a single expense, not the whole group (round-7 audit):** if a group has members A/B/C/D and someone adds **Ravi** (not currently in the group) to one specific expense, a pop-up explains: *"Ravi isn't part of this group — adding him here will invite him to join and he'll be able to see everything in the group. Share the invite?"*
- **If yes:** send the normal group invite (reuses the existing ghost/email-invite flow above).
- **If no:** ask whether to add this as a **non-group expense** instead. If yes, it's converted automatically — no re-entering amount, split, or any other detail already filled in — reusing the existing non-group-expense mechanics (#19) rather than building anything new.

**Status:** ✅ Fully finalized — ghost-member and email-invite confirmed as one combined flow (Option A), not two separate actions; identity-matching restricted to email only; single-expense-add flow specified.

---

### 14. Split Rounding — ✅ FINALIZED
**Decided:** Equal split, no remainder "dumped" onto one person. Every person's share is shown at full fractional (paise) precision rather than rounding and assigning the leftover to whoever added the expense or some other rule.

**Status:** ✅ Finalized.

---

### 15. Backfilling Past Expenses — ✅ FINALIZED
**Decided:** Yes — an expense can be logged for a past date, not only "now."

**Status:** ✅ Finalized.

---

### 16. Platform — ✅ FINALIZED (for now)
**Decided:** Web app only today; a native mobile app is planned but not yet built.

**Strategic implication worth flagging:** this materially raises the priority of the **Telegram bot** idea from #17/friction-at-entry — with no native mobile app yet, a chat-based bot isn't just a nice-to-have quick-entry option, it's currently the *only* fast, mobile-friendly way to log an expense without opening a browser. Worth treating it as a near-term priority rather than a future nice-to-have, given this constraint.

**Status:** ✅ Finalized — web-only now, mobile later. Telegram bot priority raised as a consequence.

---

### 17. Friction-at-Entry Thesis (explained, not yet a decision)
**The idea:** the real competitor for a large chunk of potential users isn't Splitwise — it's the informal habit of texting running totals on WhatsApp or just trusting memory. If that's true, the highest-leverage feature isn't a richer settle screen, it's making the *first* expense entry faster than typing a message.

**Concrete probes to answer before building anything here:**
- How many taps does it currently take to log an expense, start to finish?
- Could an expense be added from outside the app entirely — a share-sheet, a notification action, a widget — rather than requiring a full app open + navigate?

**Decided solutions (two concrete entry points, both approved):**
- **Expense upload** — upload a receipt/bill image and have it parsed into an expense automatically (amount, maybe merchant/items), instead of manual entry.
- **Telegram bot** — text the bot in plain language ("paid 500 for dinner, split with Ravi and Ash") and it logs the expense directly, no app open required. This is the strongest answer yet to "beat the WhatsApp text message" — it meets the user exactly where the informal habit already lives.

**Status:** ✅ Both approved as the friction-at-entry solution.

---

### 18. Telegram Bot — Build Spec — ✅ MOSTLY FINALIZED
- **Setup/account linking:** a one-time "Connect Telegram" deep link (`t.me/YourBot?start=CODE`) generated in-app, which auto-sends a matching code to the bot on tap — ties the Telegram chat to the Divisio account permanently. Chosen over raw phone-number matching since Telegram doesn't always expose phone numbers to bots and numbers can change.
- **Default group assignment:** a logged expense defaults to a **non-group (personal) expense** unless a group is explicitly named in the message. Safest default — avoids silently misattributing an expense to the wrong group.
- **Confirmation:** yes — the bot always shows a confirmation ("Logged ₹500 — Dinner, split 3 ways ✅?") before finalizing an expense.
- **Build approach:** create the bot via **@BotFather** (free, ~2 min), implement the receiving side with **grammY** behind a webhook in the existing backend — no separate always-on polling server needed.
- **Welcome/greeting message — required:** the moment account-linking succeeds (right after the user taps "START" and `/start CODE` is received), the bot must reply with a welcome message confirming the connection and briefly explaining how to use it — e.g. "You're connected! Just text me things like 'add 600 for dinner, split with Ravi and Ash' and I'll log it for you."
- **Interaction model — resolved (reversed from the earlier guided-button proposal): full free-text natural language parsing.** A single message like *"add 600 for dinner to A and B with equally splitting"* parses directly into amount (₹600), description (dinner), participants (A, B matched against the friend list), and split method (equal) — no buttons, no commands, no step-by-step flow. This is the explicit choice over the guided-button alternative I'd suggested.
  - Flow: user sends one free-text message → bot parses it → bot shows the confirmation screen (per decision #8) with everything it understood filled in → one tap/reply to finalize.
  - **Group assignment — both directions confirmed:** if the message names a group, the expense is added into that group; if no group is named, it follows decision #6's default and logs as a non-group expense. Both directions explicitly required, not just the default case.
- **Parse-failure handling — resolved:** the bot rejects the ambiguous/incomplete message outright (doesn't silently guess) and asks a targeted follow-up question for whatever's missing or unclear (unrecognized name, missing amount, ambiguous split method, etc.).
  - **This creates a new underlying concept: a "Draft/Pending Expense."** Until the follow-up is answered and the expense is actually finalized, it exists in an incomplete state that the system must remember.
  - **Reminder schedule — refined with a hard cap (resolves the orphaned-draft risk flagged in the round-2 audit):** every 24 hours for the first 3 days, then every 48 hours after that, up to a maximum of **10 reminders total** — after the 10th, the bot stops nagging entirely. The draft itself is never deleted — the user can still manually come back and finish it anytime, the bot just stops proactively reminding. This bounded schedule also naturally resolves what happens to a draft tied to a deleted account (#33 flips the account to "Inactive" rather than destroying it, so the capped reminders simply stop on their own rather than nagging a dead account forever).
  - **Every such reminder must include a "Turn off this reminder" option**, so a user who decides not to finish logging it isn't nagged indefinitely before the 10-reminder cap is even reached — dismissing it presumably discards or archives that specific draft.
- **Move a non-group expense into a group — resolved, fully specified:**
  - User can move a non-group expense into **an existing group**, or **create a new group on the spot** if none fits.
  - All participants of that non-group expense are **auto-added** to the destination group (whether it's existing or brand-new) if they aren't already members.
  - Once added to the group, those people are also added to everyone's **friend list** — same cascade mechanic as the email-invite flow (#13).
  - **This is a move, not a copy:** the expense is reclassified as a group expense, not duplicated. It stops counting as a non-group expense anywhere (dashboards, balances, insights) once moved — no double-counting.
  - In the non-group expense list/tab, the original entry isn't deleted — it's shown as **"Moved to [Group Name]"** with a link to that group, so the history/breadcrumb isn't lost even though the live balance only lives in the group now.
  - **Who can move it — confirmed:** only the original adder of the expense can move it, same ownership rule as all other edits (decision #6).
  - **Batch moving — approved.** Multiple non-group expenses can be multi-selected and moved into one group (existing or new) in a single action, reusing the same move logic per item rather than new engineering. If the selected expenses don't all share identical participants, the destination group gets the **union** of everyone across all selected expenses, not just one expense's people. The multi-select is restricted to expenses the current user actually added (consistent with the ownership rule above).
  - **Simplification setting for a group created this way — confirmed (round-3 audit):** no special case. A brand-new group spawned from this "move" flow follows the exact same rule as any other newly-created group (#35) — it inherits the mover's account-level simplification default.

**Status:** ✅ Fully finalized — no open items remain in the Telegram bot spec. New data concept introduced: Draft/Pending Expense (distinct from a finalized Expense), needed to support the follow-up + reminder loop.

---

### 19. AI Insights — Build Spec — ✅ FINALIZED
**Suggested approach:** hybrid — deterministic computation for all numbers, LLM used only for the narrative/summary layer. Keeps figures accurate (no hallucinated totals) and keeps API call volume low (fits a free-tier budget).

- **Group-level insights:** category breakdown, top spender, month-over-month trend, biggest single expense, who's currently carrying the most balance.
- **Personal/friend-level insights (aggregated across groups):** "you've spent the most with Ravi this month," lifetime totals settled, most-active groups.
- **Non-group expenses are included in Insights too — scope clarified:** "non-group expense" means the same thing Splitwise already has — a **shared expense between people** (still split with at least one other person, e.g. a spontaneous one-off dinner with a friend) that doesn't require a formal group to be created first. This is **not** a pivot into personal/solo finance tracking — it's still core expense-splitting, just without the group container. Smaller, safer scope than originally flagged.
  - **Participants:** not limited to 1:1 — a non-group expense can include any number of people, using the exact same add-participant mechanics as a group expense: pick from existing friends, or add a brand-new person by phone/email, which triggers the same ghost-member + email-invite flow already decided (#13). No new mechanism needed — this is the group-expense participant system applied without a group container.
- **Delivery:** surfaced inside the existing account-level and group-level dashboard tabs (not a separate chatbot UI) as always-on computed stats, with a periodic (weekly/monthly) AI-generated natural-language digest layered on top.
- **Chatbot-style interface — rejected for now, reframed as a phase-2 extension:** don't build a third, separate chat UI for insights since the dashboards already exist. Instead, the Telegram bot (decision #18) could later be extended to *answer* natural-language questions about spending data ("how much did I spend on food this month?"), reusing the same bot infrastructure rather than duplicating it.
- **LLM provider — OpenRouter free API keys/models, with a hard constraint confirmed: stay free, no paid tier, period.** Not "budget for paid later" — explicitly, no money spent on this regardless of usage growth. Practical implications of that constraint: (1) abstract the LLM call behind your own interface so swapping between free models/providers is cheap when one gets deprecated or rate-limited; (2) use OpenRouter's model-fallback list feature (an ordered list of free models to try in sequence) to absorb individual model rate limits; (3) still keep a graceful fallback message ("I'm a bit busy, try again shortly") for the case where every free option in the list is exhausted at once — since free tiers can have shared/combined limits across models, not fully independent ones; (4) still check each model's data-retention/training terms before sending real financial data through it — free doesn't mean the privacy question goes away.

**Status:** ✅ Fully finalized — non-group-expense scope confirmed (same shared-expense model as Splitwise, not a pivot to solo finance tracking), free-only LLM constraint confirmed.

---

## Open Questions — Toward "Best Product in the Industry"

These are the questions worth answering to push Divisio past feature-parity thinking and toward an actual differentiated bet. Answer any/all and I'll fold them back into this doc:

1. ~~Who is the beachhead user?~~ **ANSWERED:** No beachhead segment — one unified product and go-to-market across trips/flatmates/friend groups equally. The underlying engine (splitting, settlements, groups) is identical regardless of segment, so there's no reason to favor one in the build. The only segment-aware touchpoint: at group creation, the user can **optionally** pick a category (trip / flat / friends / etc.) purely to drive default **suggestions** — e.g. relevant expense categories, maybe an icon nudge. It never gates functionality, and it's not stored as a persistent "mode." Title, description, icon, and (for trips) dates stay fully user-controlled either way. *Note: this is deliberately distinct from the already-rejected "Group Categories" feature (a structural classification/filtering system) — this is a one-time, optional, suggestion-only input, not a new persistent feature.*
2. ~~What's the viral loop, if any?~~ **ANSWERED (already implied by decision #13):** when someone joins a group via the email-invite flow, they're added to the friend list of *every* current member of that group, not just the person who invited them. So each new group join cascades the whole group's friend graph outward in one step, rather than growing one pairwise connection at a time — stronger than Splitwise's plain 1:1 invite model.
3. ~~What's the monetization shape?~~ **ANSWERED:** No fixed monetization — deliberately deferred, not rejected outright. Nothing currently approved needs a paywall to exist, so there's no urgency. Natural trigger to revisit: whenever a feature candidate specifically *needs* monetization to justify its cost (e.g. AI Insights compute, a premium Telegram bot tier).
4. ~~What's the one metric that would tell you Divisio is winning?~~ **DEFERRED, with a candidate on the table:** no number adopted yet. Suggested starting hypothesis, not yet confirmed: **"% of groups with an active balance that reach ₹0 within 14 days"** — measures whether the core promise (simplified settlement + reminders + frictionless logging) actually closes debts, not just vanity usage like downloads or expenses logged.
5. ~~Is there a moment of delight you want to be famous for?~~ **SUGGESTED (needs your confirmation):** not debt-simplification alone — Splitwise already has a version of that ("simplify debts" toggle). The genuinely unclaimed moment, built entirely from this session's decisions: **"you can split a bill with someone who has never heard of Divisio — they're already in the group the moment you add the expense, and the second they sign up, their whole history is already there waiting for them"** (the ghost-member + email-claim + friend-cascade combo, decisions #1/#13). Close second, given the web-only constraint (#16): **"log an expense without ever opening the app"** via the Telegram bot.
   - **DEFERRED BY CHOICE (not forgotten):** two follow-up questions were asked here — any real users yet (even a friend-group pilot)? Is the web app live/usable today? — explicitly set aside for now while the focus stays on product definition. Revisit later.
6. ~~What would make you kill a feature after shipping it?~~ **SUGGESTED, CONFIRMATION DEFERRED BY CHOICE:** for any non-core feature (e.g. Group Goals once built, or the standalone Group Lending ledger), set the rule *before* shipping: if fewer than ~15–20% of active groups touch it within 60 days of launch, cut it or fold it into something else rather than maintaining unused surface area indefinitely. Protects the "effortless visibility over configurable control" thesis from slow feature-creep clutter. Not yet confirmed — explicitly deferred for now, revisit later.

### 20. Recurring Expenses — Build Spec — ✅ FINALIZED
**Decided:** At Add Expense time, the user gets a "recurring?" toggle. If enabled, they set the recurrence terms (interval, e.g. weekly/monthly). The system then **auto-creates the expense directly at each interval** — not as a draft requiring confirmation, it just appears each cycle. It inherits the original expense's context: if the original was in a group, each recurrence shows in that group; if it was a non-group expense, each recurrence stays a non-group expense.

**Note on this choice:** this is a genuine, deliberate departure from the Draft/Pending Expense confirmation pattern used elsewhere (Telegram bot) — recurring expenses fire silently/automatically rather than needing a tap to confirm each time. Worth being aware this is an intentional exception, not an inconsistency.

**Resolved — the #1 contradiction (senior-director audit, round 2):** decision #1 says an exited member can never be included in any new expense; a silently auto-firing recurring expense could otherwise violate that the moment any of its participants leaves the group. Fix: **when any participant in a recurring series exits the group, the series automatically pauses.** The leaving member sees a warning that the recurring expense will be discontinued; every other participant is notified that it's been disabled. **Any remaining member** (not creator-locked — a deliberate, named exception to the adder-only edit rule in #6, specific to resuming a paused recurring series after a participant change) can then update the split/participants and either close the series permanently or resume it with the adjusted details.

**Status:** ✅ Finalized — resolves the #1/#20 contradiction flagged in the round-2 audit.

---

### 21. Settle / Record-a-Payment — Modal Spec — ✅ FINALIZED (expanded)
**Decided:** Clicking "Settle" opens a single compact modal, deliberately designed for the fewest possible clicks (2–3 things handled together on one screen, not a multi-step wizard):
- **Amount** defaults to the full outstanding balance with that person, combining both group and non-group debts into one number — editable for a partial payment (per decision #3).
- **Payment method selection — expanded:** the payer picks from whichever methods the *recipient* has configured in their own account settings (per the broadened #28 — UPI, bank transfer, etc.):
  - **UPI:** shows a QR code (auto-generated from the UPI ID if possible) plus the UPI ID itself as text, with a copy button.
  - **Bank/wire transfer:** shows the account details with a copy button right next to them.
  - After paying, the user taps "Paid," with an **optional** image/screenshot upload of the payment as proof.
- **"Paid outside Divisio" / other method** — for cash or any method not listed: select that option (exact wording for this choice — e.g. "Cash," "Other" — still to be finalized later, flagged by the user as a wording decision to make when building). Same as above: screenshot is optional. **If no screenshot is provided, the payment is simply marked as done** based on self-report alone — same honor-system model either way, just without requiring a specific payment method to be selected first.

**Resolves the earlier open "verification" question:** settling is self-reported with optional supporting evidence (a screenshot), not a mandatory two-party confirmation. Consistent with the product's low-friction, no-forced-admin-action thesis.

**Status:** ✅ Finalized. One small wording decision (exact label for the "cash/other" option) deferred to build time.

---

### 22. Multi-Currency — Conversion Mechanics — ✅ FINALIZED
**Decided:** Auto-calculate the exchange rate from a free rate API (e.g. Frankfurter API or exchangerate-api.com — no paid key needed) at the moment the expense is entered, and **lock that rate into the expense permanently** so it never drifts even if market rates change later. A manual override is also available, for the real-world case where someone exchanged cash at a different rate than the market rate (common while traveling).

**Status:** ✅ Finalized.

---

### 23. Notification Channel — ✅ FINALIZED
**Decided:** Email, plus an **in-app notification panel** inside the web app that pushes notifications there.

**Worth flagging (not yet addressed):** an in-app panel only reaches someone while the tab is open — on web (decision #16, no native mobile app yet), there's no way to reach someone who isn't currently in the app except email. True browser push notifications (via the Web Push API) are a possible future enhancement if "reminders feel too easy to miss" becomes a real complaint — not required now, just noting the limitation honestly.

**Status:** ✅ Finalized as email + in-app panel for now.

---

## Capture Notes

- This file should be updated every time a new feature is discussed in a product-brainstorming context, same discipline as `TASKS.md`.
- Anything that moves from "brainstorm" to "committed, ready to build" should be mirrored into `TASKS.md` as a tracked task once it has a clear owner (this repo for website content, the app repo for product features).

---

### 24. Export & Reports — ✅ FINALIZED
**Decided:** Export format is **Excel**, a full multi-tab workbook: a **Group Balance** tab, a **Friends** tab, an **Overall/summary** tab with clear top-line numbers, and possibly more tabs beyond those. **Permission:** any member of a group can download that group's export, not creator-only — consistent with the no-roles thesis.

**Status:** ✅ Finalized.

---

### 25. Group Dashboard — Stat List — ✅ FINALIZED
**Decided, using an "actionability" filter — a stat earns a place on the Dashboard only if it helps answer "do I need to act right now?":**

**v1 Dashboard set:**
- **Your current balance in this group** (owe/owed) — the single highest-signal number.
- **Total pending/outstanding** — group-level version of the same question.
- **The filtered who-owes-whom balance list** (not a new stat — this is decision #7, surfaced here as the most actionable item of all).
- **Total spent (all-time)** — scale/context.
- **Most recent activity** — flags a stale/inactive group.

**Everything else pushed to the Insights tab instead (decision #19), not the Dashboard:** top spender, biggest single expense, average expense size, category breakdown, spending trend %, day-of-week breakdown, currency breakdown, most active member, member count, group age. These are descriptive/analytical rather than decision-driving, and keeping them off the Dashboard avoids duplicating surface area between two tabs showing overlapping numbers.

**Status:** ✅ Finalized.

---

### 26. Search — ✅ FINALIZED
**Decided:** Search is available across expenses, groups, friends, amounts, or anything else — a live, type-ahead results list (Google-search-style: results populate while typing, no separate "submit search" step). Selecting a result navigates directly to that expense's detail view.

**Status:** ✅ Finalized.

---

### 27. Recurring Expenses — Edit/Cancel Behavior — ✅ FINALIZED
**Decided:** Fully editable and cancellable after creation.

**Editing a recurring occurrence** shows the three-way picker Google Calendar uses: **"This event" / "This and following events" / "All events"** — scoping matters here because an amount or split change may only apply to one month, every future month, or the entire history.

**Stopping a recurring series is a single action — no picker.** A user who wants to stop a series just taps "Stop series" and confirms. There is no meaningful reason to scope a stop — if you want it gone, it's gone. Future cycles are cancelled, no further occurrences fire. The three-way picker does **not** appear for a stop action; showing it would add friction to a decision that has only one real answer.

**Extended (ties to #65 — both conversion directions now decided):**
- **One-time → recurring:** covered by #65 — toggle on from the expense edit view, no picker needed (only one entry exists), series fires from the next cycle.
- **Recurring → one-time (stop):** single "Stop series" action with one confirmation. No picker. Past occurrences remain in history exactly as they are. The stop writes one entry in the immutable inline history of the occurrence it was triggered from ("Ravi stopped the recurring series — [date]").

**Status:** ✅ Finalized — extends decisions #20 and #65.

---

### 28. Payment Methods Setup — ✅ FINALIZED (with a flagged dependency)
**Decided:** Users add their payment details in account settings — broadened beyond UPI-only to **any method they want to receive money through**: UPI ID, phone number, QR code upload, bank account details, or any other such detail. No fixed list of allowed types — flexible, so the user decides how they want to be paid.

**Intent, not yet guaranteed:** if the account-holder's real name can be resolved from the UPI ID/QR code, it should definitely be shown (e.g. "Paying to: John Doe") so the payer can confirm they're sending money to the right person before settling.

**Real dependency flagged:** resolving a name from a UPI VPA typically requires a **UPI VPA-verification API**, which in practice usually means partnering with a payment gateway (Razorpay, Cashfree, etc.) as a registered merchant — not generally a free, self-serve lookup. This may become a real integration/cost decision later, separate from the "no paid APIs" rule already set for the LLM (#19) — that rule was specifically about AI costs, this would be a different kind of dependency to evaluate on its own terms if pursued.

**Status:** ✅ Core setup finalized; name-resolution is an intent, not yet confirmed as technically/financially feasible.

---

### 29. Removing a Friend — 🔮 FUTURE / BACKLOG
**Decided:** Not supported for now — explicitly deferred, may ship in the future.

**Status:** 🔮 Backlog.

---

### 30. Default/Home Currency — ✅ FINALIZED
**Decided:** Yes, users can set a default/home currency in their profile. This resolves an open thread from decision #19 (AI Insights) — aggregate insights/dashboard numbers can now be normalized and displayed in a user's home currency even when individual expenses were logged in other currencies.

**Status:** ✅ Finalized.

---

### 31. Authentication / Sign-up — ✅ FINALIZED
**Decided:** Users can sign up via **Google OAuth**, or by entering an **email + verifying an OTP + setting a password**. Exact mechanics (session handling, password reset flow, etc.) to be worked out during implementation.

**Status:** ✅ Finalized at the product level.

---

### 32. Multi-Currency Settlement Engine — ✅ FINALIZED
**Problem:** Decision #22 covers *displaying* a converted amount, but the debt-simplification engine's actual job — netting balances to find the fewest transfers — needs one consistent currency to do the math in. Left undefined until now.

**Decided (my suggested mechanism, approved):**
- **Each group has its own "settlement currency,"** set at group creation (defaults to the creator's home currency, changeable) — a new, group-level setting distinct from a user's personal home currency (#30).
- Every expense, regardless of what currency it was logged in, is converted into the group's settlement currency at entry time (reusing #22's locked-rate-at-entry mechanism). The simplification engine always nets balances in that one internal currency — never mixing currencies in the math.
- **Critical aggregation rule, made explicit (confirmed via a worked example):** each expense is converted **individually, at its own locked entry-date rate**, and only the already-converted amounts are summed/netted. The total is never computed by summing the raw original-currency amounts and applying one blanket rate (e.g. today's settlement-day rate) at the end — that would silently create or destroy value depending on how rates moved, and would defeat the entire purpose of locking a rate at entry (#22). Worked example: a $10 expense entered when the rate was 90, and a $19 expense entered when the rate was 95, sum to **(10×90) + (19×95) = ₹2,705** — not (10+19)×100 using a later settlement-day rate. This is the one place in the whole currency pipeline most likely to be implemented wrong, so it's called out explicitly here rather than left implicit.
- **Display is per-viewer:** when showing a specific person their final "you pay X ₹___" result, it's converted from the group's settlement currency into **that viewer's own home currency** (#30), using a fresh/live rate at view-time (display-only conversion, not locked like an expense entry).
- **The actual payment is shown in both currencies** (e.g. "₹830 (≈ $10.00)") rather than forcing a single currency onto two people who may have different home currencies — since the real-world payment rail (UPI, cash, etc.) is between the two humans, not something the app controls directly.
- **Effective rate display, at final settlement — resolved as a *weighted* average, not a plain mean, median, or mode.** Formula: **total converted amount ÷ total original amount** (weighted by transaction size, consistent with the aggregation rule above — not a simple average of the individual rates, which would under-weight larger expenses). Worked example: a $10 expense at rate 90 and a $19 expense at rate 95 give an effective rate of ₹2,705 ÷ $29 = **₹93.28**, not the plain mean of 92.5. Median and mode were explicitly considered and rejected — both ignore transaction size entirely, and mode is close to meaningless for continuous exchange rates that rarely repeat exactly. The UI shows this effective rate alongside the current/live rate and the difference (e.g. "Your expenses averaged ₹93.28/$. Today's rate is ₹100/$ — a difference of ₹6.72, ≈7.2%") — purely informational context, not used in the actual settlement math, which is already correct per the aggregation rule above.

**Status:** ✅ Finalized.

---

### 33. Account Deletion — ✅ FINALIZED
**Decided:** Yes — users can delete their own account entirely. This is a separate feature from the already-decided "no delete group" (#11) — that was specifically about destroying a *group*, this is a user removing their *own account*.

**Resolved — the #1 contradiction (senior-director audit, round 2):** account deletion does **not** destroy financial history. It flips the account into the same **"Inactive"** state already used for unclaimed ghost members (#13) — a clean reuse of existing mechanics rather than new logic. Only the account itself is gone; every expense, balance, and the person-to-person friend ledger (#1) stays exactly as it was for everyone else, preserving the "debt never disappears" guarantee. Going forward, **nobody can include that inactive person in any new expense** — if someone tries, the UI shows them as inactive and shares a link they could use to recreate their account (and presumably re-claim their history, same as a ghost member claiming theirs).

**Status:** ✅ Finalized — resolves the #1/#33 contradiction flagged in the round-2 audit.

**Status:** ✅ Finalized at the product level.

---

### 34. Expense Category List & Auto-Suggestion — ✅ FINALIZED
**Decided:** When a user enters an expense title, the system **automatically suggests/selects a category** based on that title, with a manual override always available.

**Suggested implementation approach (approved):** a **simple keyword/dictionary matcher first** (e.g. "pizza/dinner/restaurant" → Food, "uber/flight/taxi" → Travel) — fast, free, no API call, covers the vast majority of titles. Fall back to the LLM (already used for AI Insights/Telegram parsing, #19) only for titles the dictionary can't confidently match — same "deterministic-first, AI as the exception-handler" philosophy already applied elsewhere, keeping the common case free and instant.

**Final category list — ✅ enumerated:** Food & Drink · Groceries · Travel & Transport · Accommodation · Utilities · Entertainment · Shopping · Household & Maintenance · Health · Subscriptions · Gifts · Other. Deliberately kept short (12, not 30+) so the auto-suggestion stays meaningfully useful without forcing a choice between too many near-duplicate options, and covers all three supported use cases (trips, flatmates, friend groups) without needing use-case-specific categories.

**Keyword dictionary for the matcher — ✅ finalized:**
- **Food & Drink:** restaurant, dinner, lunch, breakfast, brunch, pizza, burger, cafe, coffee, tea, snacks, dessert, ice cream, bakery, bar, pub, drinks, beer, wine, biryani, thali, buffet, takeaway, delivery, zomato, swiggy, mcdonald's, kfc, domino's, starbucks
- **Groceries:** curd, milk, tomato, potato, onion, chili, vegetables, fruits, rice, atta, dal, oil, sugar, salt, eggs, bread, butter, paneer, supermarket, grocery, kirana, bigbasket, blinkit, zepto, dmart
- **Travel & Transport:** flight, cab, fuel, tickets, train, vehicle rental, bus, metro, subway, tram, taxi, uber, ola, petrol, diesel, toll, parking, railway, airport, boarding pass, luggage, rental car, bike rental, auto, rickshaw
- **Accommodation:** hotel, rent, villa, room, hostel, resort, airbnb, lodge, guesthouse, dorm, booking, stay, checkin, deposit, pg, flat, apartment
- **Utilities:** electricity, water, wifi, gas, recharge, internet, broadband, dth, cable, mobile bill, lpg, cylinder, maintenance bill, society charges, meter
- **Entertainment:** movies, events, games, concerts, cinema, theatre, show, ticket, amusement park, bowling, arcade, sports, match, gaming, party, club, festival, carnival
- **Shopping:** clothes, shoes, accessories, mall, store, online shopping, amazon, flipkart, myntra, electronics, gadgets, cosmetics, makeup, jewelry, bag, watch
- **Household & Maintenance:** repairs, cleaning, supplies, plumber, electrician, carpenter, maid, laundry detergent, dish soap, tissue, broom, bulb, furniture, appliance, pest control, painting
- **Health:** medical, pharmacy, hospital charges, medicine, doctor, clinic, checkup, dentist, lab test, prescription, insurance, physiotherapy, vitamins, first aid
- **Subscriptions:** netflix, spotify, amazon prime, disney+, hotstar, ott, music plan, software plan, cloud storage, gym membership, magazine, saas, icloud, youtube premium
- **Gifts:** gift, present, birthday, anniversary, wedding gift, flowers, greeting card, surprise, gift card, hamper
- **Other:** no keyword list — fallback only, reached via the LLM fallback (per the mechanism above) when nothing else matches confidently.

**Status:** ✅ Fully finalized — mechanism, category list, and keyword dictionary are all done.

---

### 60. Accessibility Baseline — ✅ FINALIZED (deliberately scoped)
**Problem (senior-director gap audit, round 7):** accessibility (screen readers, keyboard navigation, color contrast) had never been mentioned once across 59 prior decisions.

**Decided:** given solo/small-team, pre-launch, free-tier constraints, a dedicated accessibility push is deliberately deferred post-launch — a legitimate, common choice at this stage, not an oversight now that it's been explicitly considered. **One baseline is kept for free, though:** use standard semantic HTML and standard components (real `<button>`, `<form>`, etc.) rather than custom non-semantic widgets, which costs nothing extra and preserves basic keyboard/screen-reader compatibility without a dedicated accessibility investment.

**Status:** ✅ Finalized — deliberate deferral, with a free baseline kept.

---

### 61. General Backend Rate-Limiting (Auth/API) — ✅ FINALIZED
**Problem (senior-director gap audit, round 7):** specific abuse cases already have rate-limiting (ghost-invites #38, LLM calls #19), but nothing protects the signup/login/general API endpoints themselves from being hammered directly (credential-stuffing, account enumeration, scripted abuse).

**Decided:** basic rate-limiting on auth endpoints (signup, login) is explicitly in scope before launch — confirmed as a requirement, not left as an unstated assumption.

**Status:** ✅ Finalized — confirmed in scope, implementation detail for build time.

---

### 62. Redis — ✅ FINALIZED
**Decided:** a Redis instance will be set up for the app's infrastructure needs (caching, rate-limiting counters, etc. — exact usage to be detailed at implementation time). Noting: no tech-stack document exists in this repo (this is the marketing website repo; the app's actual build lives in a separate codebase) — this decision is tracked here and in `TASKS.md` instead, since there's nowhere else to check it against from this repo.

**Status:** ✅ Finalized at the product level — also tracked in `TASKS.md`.

---

### 63. Real-Time Balance Delivery Mechanism — ✅ FINALIZED
**Problem (senior-director gap audit, round 8):** the website already markets "Real-time Balances" with "live updates the moment an expense is added," but no decision had ever been made about the actual delivery mechanism — true live push vs. simply refetching data when a screen is opened. A real gap sitting under an existing marketing promise, not a hypothetical.

**Decided — "make the group logic like WhatsApp":** true live push, same experience as a WhatsApp group chat — when someone adds an expense, everyone else who has the app open sees the balance update instantly, with zero action required on their part (no pull-to-refresh, no reopening the screen).

**Technical building block this requires:** a **live/push connection** (WebSockets, or a managed real-time service such as Supabase Realtime, Pusher, or Firebase Realtime Database) rather than the simpler refetch-on-open approach. This is a more involved build than the alternative, but it's what makes the existing website promise actually true rather than an overstatement.

**Status:** ✅ Finalized.

---

### 35. Debt-Simplification Toggle — ✅ FINALIZED
**Decided:** Simplification is **on by default**, and only ever applies at the **group level** — a group has a fixed, stable set of members across many expenses, which is what makes graph-reduction meaningful. **Non-group expenses are never simplified**, full stop — there's no stable membership pool to simplify across (each non-group expense can involve a totally different set of people), so raw amounts always show there (corrects an earlier version of this decision, round-3 audit).

**Two levels of the toggle, clarified (round-3 audit):**
- **Account level = a personal default preference**, not a separate simplification mode for non-group expenses. It determines the starting on/off state only for a **newly created** group.
- **Joining an existing group follows that group's own existing setting**, not the joiner's personal account default — the setting belongs to the group's history, not to whoever happens to join later.
- **Group level = a per-group override at any time**, any member can flip it for that specific group whenever they want (no owner-only control, consistent with the no-roles thesis), independent of what the account-level default says.

**Off-state behavior — confirmed (round-3 audit; was previously just an unconfirmed assumption):** when off, the user sees the **raw, un-simplified individual debts** between members instead of the minimum-transfer recommendation. Simple on/off, no partial states.

**Status:** ✅ Finalized.

---

### 36. Full Account Data Export (tied to Account Deletion) — ✅ FINALIZED
**Decided:** Before/during account deletion (#33), the user gets an **option to export all of their data** — across every group and non-group expense, not just one group at a time like #24. This is a user-triggered download, not an automatic email send.

**Status:** ✅ Finalized.

---

### 37. Split Validation — ✅ FINALIZED
**Decided:** Hard validation — if a percentage split doesn't add up to 100%, or an exact-amount split doesn't sum to the total bill, the expense **cannot be recorded** until it's corrected. An error is shown; no partial/invalid save allowed.

**Resolved — interaction with the Telegram bot's free-text parsing (round-2 audit):** when a natural-language message produces amounts that don't quite sum to the total (e.g. "I paid 333, A paid 333, B paid 333" against a ₹1,000 bill — off by ₹1 from natural rounding in speech), the bot **rejects the input outright** and asks a follow-up question letting the user know the amounts don't match up — same reject-and-clarify pattern already used for any other parse failure (#18), no separate tolerance/graceful-fix behavior. Consistent, no new logic needed beyond what #18 already specifies.

**Status:** ✅ Finalized.

---

### 38. Ghost-Member Abuse Prevention — ✅ FINALIZED
**Decided, layered approach — no new admin surface, each piece cheap:**
- **Rate-limit new ghost-invites per account** (e.g. a daily cap on brand-new, never-seen phone numbers/emails one account can add) — invisible to legitimate use, blocks mass-spam patterns.
- **Existing design already deters abuse somewhat inherently** — a ghost member only gets created attached to a real expense amount, not as a bare contact add, so there's little payoff for an attacker to fake-log expenses against random numbers.
- **Use a reputable email provider** (e.g. Resend, Postmark) for sending invites rather than building deliverability/abuse detection in-house — they already throttle suspicious patterns to protect their own reputation.
- **A simple "report this" link in the invite email** — no roles, no admin panel; reaches the team manually, consistent with the existing manual support process for account/group deletion requests (#11).

**Status:** ✅ Finalized.

---

### 39. Itemized Split — Full Mechanic — ✅ FINALIZED
**Problem:** "Itemized Split" was approved as a name in the Splitting category, but the actual mechanic — and critically, how tax/tip/delivery fees get distributed — was never specified.

**Decided (from a worked example):**
- **Core mechanic:** select each bill item → assign it to one or more people → the app divides that item's cost evenly among just the people assigned to it → sum each person's item totals across the whole bill. Worked example: Pizza ₹800 (Neeraj & Ravi → ₹400 each), Burger ₹300 (Ashish only), Pasta ₹400 (Neeraj only), Cold Drink ₹200 (all 4 → ₹50 each), Ice Cream ₹300 (Ravi & Ashish → ₹150 each) → final per-person totals: Neeraj ₹850, Ravi ₹600, Ashish ₹500, 4th friend ₹50 — summing to the ₹2,000 bill.
- **Tax/tip/delivery distribution — proportional by default, not a user choice.** Each person pays a share of the extra charges equal to their percentage of the item subtotal: `Person's Fee Share = (Person's Item Total ÷ Total Item Total) × Total Tax/Tip/Delivery`. Worked example: Neeraj's ₹850 is 42.5% of the ₹2,000 subtotal, so he takes 42.5% of the ₹200 in GST+service charge (₹85), for a final ₹935. This is the fairest and most widely-used method (same approach Splitwise and most POS/accounting systems use), and locking it as the default rather than offering equal/selective distribution as user-facing options keeps this consistent with "don't make them configure things."
- **This is distinct from Equal Split** (everyone pays the bill ÷ headcount regardless of consumption) — Itemized Split is specifically for bills where people ordered meaningfully different things.

**Status:** ✅ Finalized.

---

### 40. Dispute / Flag Mechanism — ✅ FINALIZED
**Problem (senior-director gap audit):** decision #6 locks an expense permanently once its adder leaves the group — nobody can ever edit or delete it again. Combined with zero dispute mechanism anywhere in the product, a genuine mistake (a fat-fingered amount, a wrongly-included person) becomes permanently uncorrectable the moment the adder is gone, with no recourse at all. This also compounds the honor-system "Record a Payment" (#21) — a falsely-claimed settlement has no way to be contested either.

**Decided — a narrow escape hatch, not a reversal of #6:**
- Any current member included in a **locked** expense (adder has left) can **flag it** with a short reason. Flagging does **not** change the numbers and does **not** require approval from anyone — it's visibility, not an edit.
- A flagged expense shows a visible marker (e.g. "⚠️ Disputed by Ravi") both on the expense itself and as an Activity Feed entry (#4), so the whole group sees it's contested rather than silently assuming it's correct.
- **Resolution stays social/manual** — someone can add a corrected expense, or the group can informally agree to adjust elsewhere. No approval workflow, no admin arbitration, no roles — consistent with the "effortless visibility over configurable control" thesis applied to this specific failure mode instead of being contradicted by it.
- Same mechanic applies to a disputed "Record a Payment" claim — the person who was supposedly paid can flag it if they never received it.

**Confirmed still needed after #6 was superseded (direct editing by participants, immutable inline history):** flagging stays, even though participants can now edit directly — it covers the case where someone wants to raise a concern or start a discussion *before* committing to an edit, or disagrees that an edit is warranted at all. Not made redundant by direct-edit rights; the two serve different moments (raising doubt vs. actually fixing something).

**Confirmed — no approval flow, ever, for an edit.** Whoever edits last simply wins — there's no review/approval step before a change takes effect. If two participants disagree about the "correct" value (e.g. one edits to ₹8,000, another believes it should be ₹8,500), the live number just reflects the latest edit, with the full back-and-forth visible forever in the expense's immutable inline history (#6). Explicitly confirmed: "this is not for corporate, we want to make this simple" — no gatekeeping, full transparency instead.

**Status:** ✅ Finalized.

---

### 41. Retention / Reactivation — ✅ FINALIZED
**Problem (senior-director gap audit):** once a group goes fully dormant (#9), nothing in the product ever brings that user back. Acquisition mechanics (ghost-members, friend-cascade, Telegram bot) are strong, but there's no corresponding reactivation loop — and with no fixed monetization (strategy Q3) and no beachhead segment (strategy Q1), repeat usage is the default growth strategy, currently unaddressed.

**Decided:** the cheapest possible fix — not a new feature, a single automated email. When a group has been fully dormant (balance at ₹0, per #9) for roughly 30 days, send one email: *"Your [Group Name] trip is all settled up. Starting something new?"* with a one-tap "Create a group" link. Reuses the existing email pipeline — no new infrastructure.

**Status:** ✅ Finalized.

---

### 42. Legal Risk Assessment (via `legal:legal-risk-assessment`) — 🟠 ASSESSED, ACTION NEEDED
**Problem (senior-director gap audit):** zero legal/liability framing exists anywhere for a product that tracks real debts between real people. Ran a structured severity × likelihood risk assessment rather than guessing.

| # | Risk | Severity | Likelihood | Score | Level |
|---|---|---|---|---|---|
| A | Users conflating Divisio with an actual payment processor, blaming it when money doesn't arrive even though Divisio never touches it | Moderate (3) | Likely (4) | 12 | 🟠 High |
| B | Collecting personal data (name/phone/email) of **ghost members who never consented** — they're in the system before agreeing to anything | High (4) | Possible (3) | 12 | 🟠 High |
| C | Sending real financial expense data to a **free-tier third-party LLM** (OpenRouter) whose data-retention/training terms vary per model and aren't individually verified | High (4) | Likely (4) | 16 | 🔴 Critical |
| D | No admin/moderation path for abuse (harassment via fake debts, disputed claims) beyond manual support | Moderate (3) | Unlikely at current scale (2) | 6 | 🟡 Medium |
| E | Users treating a logged "debt" as legally enforceable, then disputing that Divisio is responsible for resolving it | Moderate (3) | Possible (3) | 9 | 🟡 Medium |

**Recommended language, by area:**
- **(A):** "Divisio is a record-keeping tool only. We do not process, hold, or transfer money. 'Settling' a debt is a self-reported record of a payment that happened outside the app — we do not verify it occurred."
- **(B):** a **separate disclosure in the ghost-member invite email itself** (not the general ToS, which an unregistered person never sees): "You've been added to a shared expense. [Adder]'s account added your [email] to track a shared cost. Create an account to manage this, or request your data be removed if you don't want to be included." This closes the consent gap directly.
- **(D)/(E):** "Divisio does not verify, adjudicate, or guarantee any debt, balance, or payment recorded by users. All amounts are self-reported. Disputes between users are the users' own responsibility; Divisio provides a flagging tool (#40) for visibility only and does not mediate disputes."

**Flagged as needing a real lawyer, not boilerplate:**
- **(C) — the critical-scored risk.** Not a generic "AI disclaimer" problem: each specific free OpenRouter model actually in use needs its data-retention/training policy checked individually before launch, plus a technical mitigation where feasible (e.g. stripping real names before sending text to the parser — "Person A/B" instead of real names — reducing exposure even if a model's policy turns out to be permissive).
- **(B) and broader DPDP (India) compliance** (already flagged generically in `TASKS.md` Task 12) — needs real legal drafting given the specific combination of financial data + non-consenting ghost-member data, not a generic privacy-policy generator template.

**Status:** 🟠 Assessed — recommended language captured above; (C) and (B)/DPDP compliance explicitly flagged as needing real legal review before launch, not something to self-serve with boilerplate.

---

### 43. Onboarding / First-Run Experience & Empty States — 🟡 QUEUED FOR DEDICATED SESSION
**Problem (senior-director gap audit, round 2):** decision #41 fixed *reactivation* (bringing a user back after a group goes dormant), but *activation* — what a brand-new user with zero groups, zero friends, zero expenses actually sees the first time they log in — was never designed at all. Also untouched: what a brand-new, empty group looks like before its first expense.

**Decided:** this needs its own proper planning session — a skeleton diagram and a full first-run journey, not something to define inline alongside other decisions. Also tracked as a task in `TASKS.md`.

**Status:** 🟡 Queued — not started, scheduled as a dedicated planning session whenever the user is ready.

---

### 44. Debt-Simplification Algorithm — Partial Payment Interaction — ✅ FINALIZED
**Problem (senior-director gap audit, round 3):** decisions #3 (partial payments) and #7/#25/#35 (simplified minimum-transfer recommendation) can conflict. Example: the plan says "pay Ravi ₹1,000," user pays ₹400. If the algorithm re-runs full optimization from the raw ledger, it could now recommend "pay Ashish ₹600" instead — a different person than the one the partial payment already went toward.

**Decided — Option B: always show the freshest, fully recalculated optimal plan.** No locked pairings, no special-case memory of a prior recommendation. Worked example: you owe Ravi ₹600, pay him ₹200 (remaining ₹400); Ravi then adds a separate expense owing Ashish ₹400, which nets Ravi to zero. The balance screen now correctly says **"pay Ashish ₹400"** instead of Ravi — and this is the behavior that actually delivers on "fewest transfers": Option A would have cost 3 total payments in this example (you→Ravi ₹200, you→Ravi ₹400, Ravi→Ashish ₹400); Option B costs only 2 (you→Ravi ₹200, you→Ashish ₹400), with Ravi never having to pay anything since your direct payment already covers his debt.

**Why this is the right call:** it matches how Splitwise itself behaves (a payment reduces a direct pairwise balance; the simplified view is always a live recalculation from current balances, never a locked recommendation) — so nobody has to learn new, unfamiliar behavior. It's also simpler to build (no "locked pairing" state to track). Full transparency is preserved via raw ledger entries (always visible) and the Activity Feed (#4) explaining the underlying chain whenever a reassignment happens.

**Status:** ✅ Finalized.

---

### 45. Debt-Simplification Algorithm — Exited/Inactive Members — ✅ FINALIZED
**Problem (senior-director gap audit, round 3):** #1/#33 say an exited or inactive member's balance "persists exactly as it was," but it was never stated whether the simplification *algorithm* treats that balance as a frozen, locked edge, or still tries to fold it into a fresh global optimization.

**Decided:** confirmed — the exited/inactive member's existing balance is a **frozen, locked edge**, never re-optimized. The simplification algorithm continues to optimize normally only among the group's remaining **active** members. This was the assumed answer, now explicitly confirmed rather than left implicit.

**Status:** ✅ Finalized.

---

### 46. Telegram Bot — Settling via Text — ✅ FINALIZED
**Problem (senior-director gap audit, round 3):** #18 specs adding and moving expenses via bot text, but never addresses whether **Record a Payment (#21)** is reachable through the bot at all.

**Feasibility confirmed:** technically straightforward given the existing architecture — the bot already parses free text into a confirmed action that calls the same backend the web app uses (#18). Adding settlement support just means teaching the parser to distinguish two intents: *"I paid Ravi 500"* (a settlement) vs. *"add 500 for dinner"* (a new expense), then routing to the right one.

**Decided — approved:** the security concern isn't actually specific to Telegram. #21 is honor-system regardless of which client triggers it — a compromised **web** account has exactly the same power to falsely mark a debt settled as a compromised Telegram account would. Restricting settlement to the web app wouldn't close the real risk (account compromise in general), it would just make the bot less useful while leaving the same door open elsewhere. Settling via bot text is approved, parsing the two intents (settlement vs. new expense) as described above.

**Status:** ✅ Finalized.

---

### 47. Multi-Currency — Exchange Rate Caching — ✅ FINALIZED
**Problem (senior-director gap audit, round 3):** #22 said rates are fetched "at the moment the expense is entered," which read literally means one live API call *per expense* — at even moderate usage this would exhaust almost any free-tier rate-limit (e.g. ~1,500 calls/month) within days.

**Decided:** exchange rates behave like real-world forex/card-network rates — they don't need per-second accuracy, generally changing about once a day in practice. **Fetch the rate once per day per currency pair, cache it, and reuse that cached value for every expense entered that day.** The next day, fetch and cache a new value. This is not stated as a public-facing claim on the website — it's purely an internal caching strategy — and it cuts API call volume by orders of magnitude versus calling per-expense.

**Status:** ✅ Finalized — resolves the free-tier exhaustion risk flagged in the round-3 audit.

---

### 48. Free-Tier Infrastructure at Scale — Email Volume — 🟡 NOTED, PROVIDER TBD
**Problem (senior-director gap audit, round 3):** most attention so far has gone to the LLM free-tier (#19), but **email volume** is a more likely first point of failure — invites (#13), reminders (#2/#41), reactivation emails (#41), and legal disclosures (#42) all fire through the same pipeline, and typical free email tiers (e.g. ~3,000/month, ~100/day on common plans) can be exhausted by volume across features well before the LLM ever becomes a bottleneck.

**Decided (provisional):** use a **dedicated subdomain** for sending, and **Brevo** as the email provider — with one honest caveat: Brevo's current free-tier limits were not independently verified before choosing it, so this should be confirmed (or an alternative found) before depending on it at any real scale, rather than assumed to have "no limits."

**Status:** 🟡 Provider chosen, limits not yet verified — flag to revisit before launch.

---

### 49. Manual Support Process — ✅ FINALIZED (smaller surface than originally flagged)
**Problem (senior-director gap audit, round 4):** four separate decisions (#11 group deletion, #33 account deletion, #38 abuse reports, #40 disputes) were all assumed to route to an undefined "manual support," with no owner, inbox, triage order, or logging.

**Resolved — each of the four actually has its own specific, already-adequate answer, once examined individually:**
- **Account deletion (#33):** no manual process needed at all — fully self-service, one click, immediate. (Corrects the original framing, which wrongly lumped this in as manual.)
- **Abuse/spam reports (#38):** logged in a **Google Sheet** — simple, concrete, sufficient for this stage.
- **Disputes (#40):** **by design, Divisio has no role here at all** — the comment thread on each expense is the entire mechanism, consistent with the ToS language already drafted in #42 ("Divisio does not verify, adjudicate, or mediate disputes"). Adding a support queue here would actually contradict that decision, not support it.
- **Group deletion (#11):** the only one of the four that genuinely needs a human — routed through the website's **contact email and contact form** (ties to `TASKS.md` Task 3/4).

**Why this is a better answer than the original recommendation:** the "four things routing to one vague process" framing overstated the problem — three of the four need no manual process at all once properly scoped, and only group deletion requires an actual human reading a message.

**Status:** ✅ Finalized.

---

### 50. Analytics / Instrumentation — ✅ DECIDED (tools chosen; legal follow-up pending)
**Problem (senior-director gap audit, round 4):** strategy decisions (the proposed north-star metric, the 15–20%/60-day feature kill-criteria rule) assume usage is being measured, but no analytics plan existed anywhere, and under the "free, privacy-conscious" constraint, any third-party analytics tool reopens the legal risk assessment (#42) — user behavior data flowing to a new third party needs its own Privacy Policy disclosure, the same category of issue as the AI/LLM one already flagged.

**Decided:** **Google Analytics, Google Search Console, Google Tag Manager, and PostHog** — all on the app. Also tracked as `TASKS.md` Task 27.

**Still pending:** adding the corresponding third-party disclosure language to the Privacy Policy (Task 12) now that these tools are confirmed, same treatment as the AI/LLM disclosure in #42.

**Status:** ✅ Tools decided. ⏸️ Privacy Policy disclosure update still pending.

---

### 51. Debt-Simplification Performance — Running Balance vs. Full Re-derivation — ✅ FINALIZED
**Problem (senior-director gap audit, round 4):** decision #44 ("always recompute fresh, never lock a pairing") was ambiguous about *what* gets recomputed. Two very different implementations both satisfy the words "always fresh": (a) re-deriving every member's net balance from the *entire historical expense ledger* on every balance-screen view — which gets slower as a group accumulates more history; or (b) maintaining a **running net balance per person**, updated incrementally the instant each new expense or payment happens — with only the *simplification step* (turning current balances into minimum-transfer pairs) computed fresh on each view.

**Decided: Option (b).** Running balance per person, updated incrementally per transaction (cheap, standard ledger design); only the simplification step runs fresh on each view. Delivers everything #44 wants (always-current recommendations, no stale locked pairings) without the performance risk of re-scanning full history on every view, regardless of how much history a group accumulates.

**Status:** ✅ Finalized.

---

### 52. Migration / Import from Splitwise — ✅ FINALIZED
**Problem (senior-director gap audit, round 5):** Divisio's entire positioning is aimed at winning users away from Splitwise, but nothing addressed what happens to someone's existing history when they switch — a real switching-cost problem in this category.

**Decided:** build an importer for **friends/contacts, past expenses, groups, and group expenses** — supporting both **CSV and Excel** file imports. **Mechanism: parse Splitwise's user-triggered export files** (CSV/Excel), not their API — the API has historically required developer approval and current third-party access policy wasn't independently verified, so building around the export format guarantees it works for any user who wants to switch, with no dependency on Splitwise granting anything.

**Status:** ✅ Finalized.

---

### 53. Settlement Currency Change Mid-Group-Life — ✅ FINALIZED
**Problem (senior-director gap audit, round 5):** #32 solved historical-rate aggregation for individual expenses, but #32 also allows the group's settlement currency itself to be changed after creation — and switching it reopens the exact same bug class. Worked example: a group's settlement currency is USD from day one; two expenses are logged directly in USD (no conversion ever needed, so no rate was ever recorded for them). Months later, the group switches to INR. Converting the whole historical USD total using one single rate on the switch date would silently create or destroy value depending on how rates moved — the exact bug #32 already ruled out, just triggered by a currency switch instead of a settlement.

**Decided:** apply the same #32 principle to a full currency switch — **convert every historical expense using its own original entry-date's exchange rate**, retroactively looked up even for expenses that never needed a locked rate before (since they were already in the group's currency at the time). Requires a **historical** rate-lookup capability (not just "today's rate"), which most free exchange-rate APIs support via a historical endpoint — confirmed feasible, just a previously-unneeded requirement.

**UX refined — settled vs. unsettled expenses differ only in whether live balances get touched, not in display:**
- **Already-settled expenses** (no live balance impact anymore): not recalculated for any balance math — but still **display both the original value and the converted value side by side**, same as unsettled ones (upgraded from an earlier, lighter "small secondary value" treatment — settled and unsettled now get equal, full display treatment).
- **Not-yet-settled expenses** (still affecting a live balance): a confirmation pop-up shows exactly what the conversion will become *before* the switch is applied, requiring explicit user approval. **Hard requirement, explicitly confirmed by the user: the preview number and the actual post-approval number must match exactly** — not an estimate that gets refined later, the same precise calculation (each expense converted at its own historical entry-date rate, per the rule above) is what's shown in the preview and what's actually applied. No gap is acceptable between what the user approved and what they got. After approval, the expense view shows **both the original value and the converted value side by side**, never hiding the original.

**Status:** ✅ Finalized.

---

### 54. Debt-Simplification Engine — Test/Validation Plan — ✅ FINALIZED (all 4 scenarios locked)
**Problem (senior-director gap audit, round 5):** multiple subtle, easy-to-get-wrong edge cases have already surfaced purely through conversation (partial-payment reshuffling #44, frozen-expense correction entries #6/#45, running-balance-vs-full-recompute #51, historical-rate aggregation #32/#53) — a strong signal that correctness in this part of the product is being assumed, not verified, despite it being the part where being wrong means real money disputes between real friends.

**Decided:** write a deliberate set of test scenarios (exact numbers, exact expected output) together — the user and Claude, co-authored.

**Scenario 1 — Partial payment reshuffle (Ravi/Ashish case) — ✅ LOCKED:**
- **Setup:** Group, settlement currency INR, debt simplification ON. Members: Me, Ravi, Ashish (all active).
- **Events:** (1) Ravi pays ₹600 for dinner, split equally → I owe Ravi ₹300. (2) I pay Ravi ₹100 partial → remaining I owe Ravi ₹200. (3) Ashish pays ₹200 for Ravi's train ticket → Ravi owes Ashish ₹200.
- **Expected net balances after event 3:** Me −₹200, Ravi ₹0 (owed ₹200 by me, owes ₹200 to Ashish — nets to zero), Ashish +₹200.
- **Expected simplified recommendation:** "I pay Ashish ₹200" — Ravi drops out entirely. Total payments across the whole scenario: 2 (₹100 to Ravi + ₹200 to Ashish), not 3.
- **Pass/fail criteria:** (1) fails if the system ever recommends "pay Ravi" for the remaining ₹200 after event 3, or if Ravi shows any non-zero balance; (2) **fails if the Activity Feed/balance view doesn't explain *why* the reassignment happened** (e.g. "reassigned because Ravi's balance with Ashish settled to zero") — a correct-but-opaque result that only shows the bare final number without context still fails, since silent reassignment is exactly the confusion #44 was built to prevent.

**Scenario 2 — Mid-group currency switch — ✅ LOCKED:**
- **Setup:** Group "Europe Trip," settlement currency starts as USD, debt simplification ON. Members: Me, Ravi (both active).
- **Events:** (1) Day 1: I pay $100, rate that day ₹83/$, split equally → Ravi owes me $50 (locked at ₹83 → ₹4,150). (2) Day 10: I pay $50 for taxi, rate that day ₹85/$, split equally → Ravi owes me $25 more (locked at ₹85 → ₹2,125). (3) Day 15: Ravi hasn't paid anything yet — fully unsettled. Someone switches the group's settlement currency from USD to INR.
- **Expected balance before the switch:** Ravi owes me $75 total ($50 + $25).
- **Expected pop-up at the switch:** shows the precise conversion using each expense's own locked rate — $50 at ₹83 (= ₹4,150), $25 at ₹85 (= ₹2,125) — total **₹6,275**, never ($75 × Day 15's rate).
- **Expected state after approval:** group's default currency is now INR; balance screen shows Ravi owes me ₹6,275; both historical expenses (Day 1 and Day 10) display both their original USD value and the converted INR value side by side.
- **Pass/fail criteria:** fails if the pop-up or final balance uses a single blanket rate instead of each expense's own locked rate; fails if either historical expense hides its original USD value after the switch.

**Scenario 3 — partial payment interacting with a direct edit of a past expense (updated for the superseded #6 design) — ✅ LOCKED:**
- **Setup:** Group "Flat Trip." Members: Me, Ravi, Priya.
- **Events:** (1) Priya pays ₹10,000 for a hotel, split equally between Me and Ravi (not Priya) → I owe Priya ₹5,000, Ravi owes Priya ₹5,000. (2) I pay Priya ₹2,000 partial → remaining I owe Priya ₹3,000. (3) Priya leaves the group — per #1, she can no longer edit this expense or be included in any new one. (4) It turns out the real hotel cost was ₹8,000, not ₹10,000. **Ravi** (an active participant in this expense) **edits the expense directly**, changing the amount from ₹10,000 to ₹8,000.
- **Expected state after the edit:** the expense now shows **₹8,000**, split equally → I owe Priya ₹4,000, Ravi owes Priya ₹4,000. My already-recorded ₹2,000 partial payment must still apply correctly against the new total: I owe Priya ₹4,000 − ₹2,000 already paid = **₹2,000 remaining**. Ravi owes Priya the full **₹4,000** (unpaid).
- **The expense's inline history must show both states, permanently:** original entry (Priya added, ₹10,000, [date]) and the edit (Ravi edited, ₹10,000 → ₹8,000, [date]) — both visible to everyone in the group on the expense itself, never deletable.
- **Pass/fail criteria:** (1) fails if my ₹2,000 partial payment is lost, duplicated, or miscounted after the edit; (2) fails if the inline history doesn't show both the original value and the edit with who/when; (3) fails if Priya is shown as able to edit this expense after leaving; (4) fails if anyone other than Me, Ravi, or Priya (i.e. someone not part of this expense's split) is able to edit it.

**Scenario 4 — exited member's existing debts still get netted to cut payments, corrected mid-discussion — ✅ LOCKED:**
- **Setup:** Group of 3 — Me, Ravi, Priya.
- **Events:** (1) Priya lent me ₹500 → **I owe Priya ₹500**. (2) I lent Ravi ₹500 → **Ravi owes me ₹500**. (3) **I leave the group.**
- **Net positions:** Me = −₹500 (owe Priya) + ₹500 (owed by Ravi) = **₹0**. Priya is owed ₹500. Ravi owes ₹500.
- **Corrected mechanism (superseding the earlier, wrong framing that exited members are fully excluded from optimization):** an exited member's **existing** debts still get netted against each other to minimize total payments — they're only barred from being given a **new** obligation, never from having their old numbers cancel out. Since I net to exactly zero, I'm skipped from the chain entirely, even though I'm the one who left.
- **Expected result:** the simplified recommendation is **"Ravi pays Priya ₹500 directly"** — 1 payment, not 2 (Me→Priya ₹500 and Ravi→Me ₹500 separately). Nobody asked me to do anything new; my existing numbers just cancelled out.
- **Pre-exit screen (per the refined #1 spec):** before I confirm leaving, I see my net balance is ₹0 and am told it's safe to leave — no pending obligation either way, even though I technically had two separate debts.
- **Pass/fail criteria:** fails if the system keeps me in the payment chain after I've left despite netting to zero; fails if it recommends "I pay Priya" or "Ravi pays me" instead of "Ravi pays Priya" directly; fails if the pre-exit screen doesn't correctly show "safe to leave" when the net is zero despite non-zero gross balances on each side.

**Status:** ✅ All 4 scenarios locked. Test-writing phase for #54 complete — ready to hand off for implementation/QA.

---

### 55. Signup Consent Mechanics — ✅ FINALIZED
**Problem (senior-director gap audit, round 5):** the ToS/Privacy Policy *language* was drafted (#42), but the signup-flow mechanics of actually capturing consent were never decided.

**Decided:** a checkbox at signup ("I agree to the Terms and Privacy Policy") required before an account is created. Stored directly on the existing user record in the database — no separate consent-management service needed — as two simple fields: **`tos_accepted_at`** (timestamp) and **`tos_version_accepted`** (which version they agreed to). If the policies change later, affected users are **emailed about the change**, consistent with versioning the acceptance so it's always clear which version applies to whom.

**Status:** ✅ Finalized.

---

### 56. Group Invite Link Security — ✅ FINALIZED
**Problem (senior-director gap audit, round 6):** decision #13's self-join invite link had no stated expiry, use-cap, or revocation — a link forwarded or posted somewhere and later found by a stranger could let them join a private group and see everyone's names, expenses, and balances with zero friction, directly undercutting the privacy posture built everywhere else (ghost-member consent, DPDP compliance, #42).

**Decided — Option E (combining time-based expiry with manual regeneration), after weighing five options (A. time expiry alone, B. use-capped, C. manual-regenerate-only, D. approval-gated join — rejected, reintroduces an approval flow against the core thesis, E. chosen):**
- The link **auto-expires** after a set window (e.g. 7–14 days), so a stale leaked link naturally stops working even if nobody notices.
- **Any member** can manually **regenerate** the link at any time, instantly invalidating the old one — proactive control, no roles needed.
- **UX requirement:** the expiry must be visibly shown next to the link ("This link expires in 6 days"), and regenerating it must show a clear confirmation ("Old link is now invalid — new link ready to share"), so nobody is surprised by either an expired link or an accidentally-invalidated one others still needed.
- **On expiry, the person who generated the link gets an email** telling them it's expired, with a **one-click regenerate-and-reshare** option right in the email — no need to open the app just to refresh a dead link.
- **The link-generation screen itself includes standard share options** — copy link, social share icons, etc. — not just a bare link to manually copy.

**Status:** ✅ Finalized.

---

### 57. Timezone / "Day Boundary" Ambiguity — ✅ FINALIZED
**Problem (senior-director gap audit, round 6):** decisions #47 ("once per day" exchange-rate caching) and #18/#20 (24h/48h reminder schedules) never specified whose clock defines "a day" — and multi-timezone groups are an explicit supported use case (international trips, multi-currency). Worked example: a member in India logs an expense at 12:30 AM "Jan 11" their local time — at that exact moment it's still 7:00 PM "Jan 10" in the UK and 11:00 AM "Jan 10" on the US West Coast. If day-boundary logic followed whichever member happened to be logging the expense, the same real moment could lock a different day's exchange rate depending purely on who added it.

**Decided:** split the backend math clock from the user-facing display clock. **All correctness-driving logic (exchange-rate cache refresh, reminder timers, recurring-expense firing schedule) runs on a single fixed clock — UTC** — invisible to users, so there is never more than one possible "today" for the math to disagree about. **Displayed dates always show the viewer's own local time** — nobody ever sees "UTC" in the UI, they just see a sensible local date, while the math underneath never has an ambiguous day boundary.

**Status:** ✅ Finalized.

---

### 58. Recurring Expenses × Settlement Currency Switch — ✅ FINALIZED (corrected during discussion)
**Problem (senior-director gap audit, round 6):** decision #53 handles historical expenses when a group's settlement currency switches, but decision #20's recurring series — a template that keeps firing future expenses automatically — was never reconciled with that switch. Same contradiction pattern as round 2's #1-vs-#20 bug, different trigger.

**Decided (refined mid-discussion — the first version of this answer was incomplete and is corrected here):** a recurring expense does not store a fixed currency at creation — it always fires using whatever the group's settlement currency is at that moment, so there's no separate "re-denomination event" needed; everything before a switch stays correctly converted via #53's historical rule, everything after naturally adopts the new currency.

**Critical correction:** it's not enough to just relabel the stored amount in the new currency — **the stored amount itself must also be converted** at switch time, using the current rate, since this is a forward-looking template, not a locked historical entry. Worked example: a recurring "Rent" expense at **$500/month**, group switches from USD to INR — naively keeping the number "500" and just relabeling it ₹500 would be off by roughly 83x from the real rent. The correct behavior: convert $500 to its real INR equivalent (e.g. ₹41,500 at the current rate) at the moment of the switch, and that converted amount is what the series fires with from then on — only the currency label changes automatically for free; the actual value must be converted too, or every future recurrence silently breaks.

**Status:** ✅ Finalized.

---

### 59. Expense Amount Validation — ✅ FINALIZED
**Problem (senior-director gap audit, round 6):** decision #37 validates that a split sums correctly, but nothing validated the expense amount itself — a ₹0 or negative amount could be entered (typo, bot-parsing glitch, copy-paste error) with the only recourse being the after-the-fact dispute-flag/correction-entry system (#40/#6), rather than preventing it at entry for free.

**Decided:** amount must be **strictly greater than zero** — no negative values, no exact zero. Any positive value is valid, down to very small decimals (e.g. ₹0.00001).

**Status:** ✅ Finalized.

---

### 64. Telegram Bot — Receipt Photo Upload — ✅ FINALIZED
**Decided:** the bot accepts a photo of a bill/receipt sent as a message, in addition to free-text (#18). It reuses the same OCR/parsing pipeline already built for Expense Upload (#17) rather than building a second parser, pulling the amount (and merchant, where readable) off the image. From there it follows the exact same flow already specified for text: the bot shows a confirmation ("Logged ₹600 — Dinner, split 3 ways, confirm?") before finalizing, and falls back to a targeted follow-up question (per #18's parse-failure handling) if anything's unclear from the image, such as who to split it with.

**Why this needed no new engineering decision:** the bot already has a working confirm-before-finalizing loop (#18) and the receipt-OCR pipeline already exists (#17) for the web app's Expense Upload. This is wiring the second into the first, not inventing new parsing logic.

**Status:** ✅ Finalized.

---

### 65. Converting a One-Time Expense to Recurring — ✅ FINALIZED
**Problem:** Decision #20 specified that recurring is set at Add Expense time, but a user may forget to toggle it, or may only realize an expense (rent, a subscription, a weekly meal split) is going to repeat after they've already logged the first one as a one-off. With no post-creation conversion path, their only option would be to delete the original and re-enter it — losing any comments, edit history, or partial payments already attached.

**Decided — "from this point forward" conversion, available from the same edit flow (#6/#27):**
- Any participant in an expense's split (not just the original adder — consistent with the edit-rights rule in #6) can open the expense, enable the recurring toggle, and set an interval. This is an edit and therefore writes an entry in the expense's immutable inline history ("Ravi turned this into a monthly recurring expense — [date]").
- The existing expense itself is **not changed** — it stays as a one-time historical entry with its original date, amount, and split intact. Converting it to recurring does not retroactively backfill any missed cycles; it only fires future occurrences from the **next** scheduled cycle onward.
- Once converted, the series behaves exactly like any recurring expense created from scratch (#20, #27): it can be edited ("this and following events"), paused if a participant leaves (#20), or cancelled entirely (#27). The original one-time entry that triggered the series is shown in the expense list as the first entry, visually linked to the series it spawned.
- **No "make this retroactive" option is offered** — filling in past cycles the user didn't log is a decision, not a system default, and silently back-creating expenses would be unexpected behavior. If they want past cycles logged, they can use backdating (#15) on separate manual entries.
- **The recurring toggle is disabled (greyed out with a tooltip) if the expense already belongs to a recurring series** — an occurrence cannot be forked into a second, separate series from itself. Only a standalone one-time expense can be converted.

**Status:** ✅ Finalized — extends decisions #6, #20, and #27.

---

### 60. Slack Integration — ⬜ OPEN
**Status:** Flagged by the founder as an upcoming channel, alongside the existing Telegram bot (#46). No spec has been written yet.

**Open questions before this can be finalized:** does Slack reach feature parity with the Telegram bot (settling via text, per #46, in addition to logging new expenses per #18/#19)? What's the auth/connection model (Slack app install flow vs. a per-user linking code)? Is this a personal-DM bot, a channel-based bot for a shared group chat, or both? None of this is decided — do not write site copy or a product page for it until it is.
