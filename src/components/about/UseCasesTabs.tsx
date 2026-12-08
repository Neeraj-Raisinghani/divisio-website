"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type ChatMessage = { from: "me" | "them"; text: string };

// `image` is optional: when a scenario has a real screenshot to show, set
// its path here and the visual panel renders that instead of the chat mock
// below — no other changes needed to swap a scenario over once art exists.
type Scenario = { title: string; text: string; messages: ChatMessage[]; footer: string; image?: string };

type TabData = {
  id: string;
  label: string;
  accent: string;
  accentBg: string;
  title: string;
  description: string;
  chatName: string;
  chatSub: string;
  scenarios: Scenario[];
};

// Adapted from a Gallabox-style tabs + accordion layout: tabs across the
// top, a left-column accordion (one scenario open at a time) next to a
// right-column visual that swaps to match whichever scenario is open —
// not a single static mock per tab. Single-hue brand ramp (not the mixed
// blue/green/orange used on the standalone /use-cases page), so each tab
// reads as a shade of the same identity.
const TABS: TabData[] = [
  {
    id: "trips",
    label: "Friend trips",
    accent: "var(--brand)",
    accentBg: "var(--brand-dim)",
    title: "Trip expense automation",
    description: "Hotel split across 6, paragliding only 4 went. Divisio tracks every nuance and clearly shows the minimum transfers it takes to settle, not 45, not 20.",
    chatName: "Goa Trip",
    chatSub: "4 members",
    scenarios: [
      {
        title: "Hotel cost split",
        text: "Split across everyone who stayed, evenly or by custom share.",
        messages: [
          { from: "them", text: "Logged: Hotel booking, ₹12,400" },
          { from: "me", text: "Split equally across all 4?" },
          { from: "them", text: "Done. You're owed ₹3,100 from Rohan." },
        ],
        footer: "Settle: 4 payments for the whole trip",
        image: "https://picsum.photos/seed/trip1/1200/900",
      },
      {
        title: "Activity-only splits",
        text: "Paragliding, scuba, anything only some of the group joined.",
        messages: [
          { from: "them", text: "Logged: Paragliding, ₹7,500" },
          { from: "me", text: "Only the 2 who went" },
          { from: "them", text: "Split between Priya and Dev." },
        ],
        footer: "Settle: 1 extra transfer, not a full recalc",
        image: "https://picsum.photos/seed/trip2/1200/900",
      },
      {
        title: "Unequal food bills",
        text: "Log exact amounts per person when portions aren't equal.",
        messages: [
          { from: "them", text: "Logged: Beach dinner, ₹4,800" },
          { from: "me", text: "Not equal, Alex had extra drinks" },
          { from: "them", text: "Updated: Alex ₹1,800, others ₹1,000 each." },
        ],
        footer: "Settle: exact shares, no rounding fights",
        image: "https://picsum.photos/seed/trip3/1200/900",
      },
    ],
  },
  {
    id: "flatmates",
    label: "Flatmates",
    accent: "var(--brand)",
    accentBg: "var(--brand-dim)",
    title: "Monthly balance automation",
    description: "Rent, electricity, gas, groceries. Flatmate expenses repeat and accumulate, so Divisio always keeps a running balance instead of a full monthly reset.",
    chatName: "4B Flatmates",
    chatSub: "3 members",
    scenarios: [
      {
        title: "Rent, split equally",
        text: "Paid by one person, divided across the flat automatically.",
        messages: [
          { from: "them", text: "Logged: Rent, ₹36,000 (paid by Meera)" },
          { from: "me", text: "Split 3 ways" },
          { from: "them", text: "You and Kabir each owe Meera ₹12,000." },
        ],
        footer: "Settle: 2 transfers to Meera",
        image: "https://picsum.photos/seed/flat1/1200/900",
      },
      {
        title: "Fluctuating utilities",
        text: "Electricity and gas change every month, balance updates live.",
        messages: [
          { from: "them", text: "Logged: Electricity bill, ₹2,850" },
          { from: "me", text: "Add it to this month's balance" },
          { from: "them", text: "Done. Running balance updated for everyone." },
        ],
        footer: "Settle: 2 transfers per flatmate, per month",
        image: "https://picsum.photos/seed/flat2/1200/900",
      },
      {
        title: "Rotating subscriptions",
        text: "The Netflix or Spotify plan, same split, whoever pays this time.",
        messages: [
          { from: "them", text: "Logged: Netflix, ₹649 (paid by Kabir this month)" },
          { from: "me", text: "Same 3-way split as always" },
          { from: "them", text: "Logged. Rotation remembered for next month." },
        ],
        footer: "Settle: folded into the monthly round",
        image: "https://picsum.photos/seed/flat3/1200/900",
      },
    ],
  },
  {
    id: "groups",
    label: "Friend groups",
    accent: "var(--brand)",
    accentBg: "var(--brand-dim)",
    title: "Live balance automation",
    description: "Dinners, concerts, a group Spotify plan. Smaller, frequent expenses, so Divisio completely keeps a live balance everyone can check, no reconstruction.",
    chatName: "Weekend Crew",
    chatSub: "6 members",
    scenarios: [
      {
        title: "Restaurant bills",
        text: "Unequal portions, logged exactly as everyone ordered it.",
        messages: [
          { from: "them", text: "Logged: Dinner at The Grill, ₹4,800" },
          { from: "me", text: "Split by what everyone actually ordered" },
          { from: "them", text: "Done. Balances updated for all 6." },
        ],
        footer: "Settle: 3 transfers to clear the month",
        image: "https://picsum.photos/seed/group1/1200/900",
      },
      {
        title: "Tickets bought for everyone",
        text: "One person buys the tickets, the group repays automatically.",
        messages: [
          { from: "them", text: "Logged: Concert tickets, ₹6,000 (paid by Sam)" },
          { from: "me", text: "Split across all 6" },
          { from: "them", text: "Everyone now owes Sam ₹1,000." },
        ],
        footer: "Settle: folded into the next round",
        image: "https://picsum.photos/seed/group2/1200/900",
      },
      {
        title: "Shared subscriptions",
        text: "A group plan, split the exact same way every single month.",
        messages: [
          { from: "them", text: "Logged: Group Spotify, ₹179" },
          { from: "me", text: "Same split as last month" },
          { from: "them", text: "Logged automatically, no need to re-enter it." },
        ],
        footer: "Settle: one line, every month",
        image: "https://picsum.photos/seed/group3/1200/900",
      },
    ],
  },
  {
    id: "couples",
    label: "Couples",
    accent: "var(--brand)",
    accentBg: "var(--brand-dim)",
    title: "Shared recurring costs automation",
    description: "Rent, groceries, date nights. Couples rarely \"settle up\" the way friends do, so Divisio always just keeps one running balance that never truly resets.",
    chatName: "Me & Priya",
    chatSub: "2 people",
    scenarios: [
      {
        title: "Shared rent & groceries",
        text: "One monthly pool, split however you've agreed, not strictly 50/50.",
        messages: [
          { from: "them", text: "Logged: Groceries, ₹2,400" },
          { from: "me", text: "Split our usual 60/40" },
          { from: "them", text: "Balance updated, no settling needed yet." },
        ],
        footer: "Settle: whenever you want, not forced monthly",
        image: "https://picsum.photos/seed/couple1/1200/900",
      },
      {
        title: "Uneven splits by share",
        text: "Not every couple splits equally, set a custom share once and forget it.",
        messages: [
          { from: "them", text: "Logged: Internet bill, ₹1,200" },
          { from: "me", text: "Same 60/40 as rent" },
          { from: "them", text: "Applied automatically this time too." },
        ],
        footer: "Settle: shares remembered, no re-entering",
        image: "https://picsum.photos/seed/couple2/1200/900",
      },
      {
        title: "Date nights & gifts",
        text: "The small stuff that usually goes untracked between partners.",
        messages: [
          { from: "them", text: "Logged: Dinner, ₹1,800" },
          { from: "me", text: "My treat, don't split" },
          { from: "them", text: "Logged as a gift, not added to the balance." },
        ],
        footer: "Settle: only what you choose to split",
        image: "https://picsum.photos/seed/couple3/1200/900",
      },
    ],
  },
  {
    id: "events",
    label: "Events",
    accent: "var(--brand)",
    accentBg: "var(--brand-dim)",
    title: "One-off event collections",
    description: "Weddings, bachelor parties, reunions. One group with a fixed end date, often with far more contributors than a usual trip would undoubtedly ever have.",
    chatName: "Priya's Wedding",
    chatSub: "12 contributors",
    scenarios: [
      {
        title: "Collect before you spend",
        text: "Ask everyone to chip in upfront instead of reimbursing after.",
        messages: [
          { from: "them", text: "Logged: Venue deposit, ₹60,000" },
          { from: "me", text: "Split across all 12 contributors" },
          { from: "them", text: "Everyone owes ₹5,000 each." },
        ],
        footer: "Settle: 12 payments before the big day",
        image: "https://picsum.photos/seed/event1/1200/900",
      },
      {
        title: "Uneven contributions",
        text: "Not everyone pays the same, the organizer fronts more up front.",
        messages: [
          { from: "them", text: "Logged: Decor, ₹15,000 (paid by Meera)" },
          { from: "me", text: "Split among the 6 who agreed to it" },
          { from: "them", text: "Only those 6 now owe Meera." },
        ],
        footer: "Settle: only the people who opted in",
        image: "https://picsum.photos/seed/event2/1200/900",
      },
      {
        title: "A fixed end date",
        text: "Once the event's over, one final settle-up clears it completely.",
        messages: [
          { from: "them", text: "Event marked complete" },
          { from: "me", text: "Show the final settle-up" },
          { from: "them", text: "3 transfers clear everyone involved." },
        ],
        footer: "Settle: 3 transfers, then the group's done",
        image: "https://picsum.photos/seed/event3/1200/900",
      },
    ],
  },
  {
    id: "work",
    label: "Work groups",
    accent: "var(--brand)",
    accentBg: "var(--brand-dim)",
    title: "Informal office splits",
    description: "Lunch orders, team outings, the office snack run. Nothing goes through expense software, it's clearly just colleagues settling up casually right here.",
    chatName: "Team Lunch",
    chatSub: "7 colleagues",
    scenarios: [
      {
        title: "Lunch orders",
        text: "Someone places the order, everyone owes their share, logged in seconds.",
        messages: [
          { from: "them", text: "Logged: Lunch order, ₹2,100 (paid by Arjun)" },
          { from: "me", text: "Split across the 7 who ordered" },
          { from: "them", text: "Everyone now owes Arjun ₹300." },
        ],
        footer: "Settle: 1 transfer sorts it all",
        image: "https://picsum.photos/seed/work1/1200/900",
      },
      {
        title: "Team outings",
        text: "A team dinner or offsite activity, split only among who actually came.",
        messages: [
          { from: "them", text: "Logged: Team dinner, ₹8,400" },
          { from: "me", text: "Only the 7 who attended" },
          { from: "them", text: "Split evenly across the 7." },
        ],
        footer: "Settle: 2 transfers after the outing",
        image: "https://picsum.photos/seed/work2/1200/900",
      },
      {
        title: "Recurring snack runs",
        text: "The office coffee or snack fund, same group, same split every week.",
        messages: [
          { from: "them", text: "Logged: Snacks, ₹650 (paid by Dev, as usual)" },
          { from: "me", text: "Same weekly split" },
          { from: "them", text: "Logged automatically this week too." },
        ],
        footer: "Settle: folded into the week's total",
        image: "https://picsum.photos/seed/work3/1200/900",
      },
    ],
  },
  {
    id: "remote",
    label: "Remote friends",
    accent: "var(--brand)",
    accentBg: "var(--brand-dim)",
    title: "Split across cities, countries, currencies",
    description: "Friends who don't live near each other anymore, still splitting a joint gift, a shared subscription, or a flight booked for a reunion. Different currencies, one balance.",
    chatName: "The Og Group",
    chatSub: "5 members, 3 countries",
    scenarios: [
      {
        title: "Booked in one currency, split in another",
        text: "One person books flights or a stay abroad, everyone else repays from wherever they are.",
        messages: [
          { from: "them", text: "Logged: Reunion Airbnb, $400 (paid by Meera, USD)" },
          { from: "me", text: "Split across all 5" },
          { from: "them", text: "Rate locked at booking. You owe ₹6,640." },
        ],
        footer: "Settle: 4 transfers, each shown in their own currency",
        image: "https://picsum.photos/seed/remote1/1200/900",
      },
      {
        title: "A joint gift, long distance",
        text: "Chipping in for a wedding gift or a surprise when nobody's in the same room.",
        messages: [
          { from: "them", text: "Logged: Gift for Arjun's wedding, ₹15,000" },
          { from: "me", text: "Split across the 4 of us" },
          { from: "them", text: "Everyone owes ₹3,750, no reminders needed yet." },
        ],
        footer: "Settle: whenever, balance just sits there",
        image: "https://picsum.photos/seed/remote2/1200/900",
      },
      {
        title: "A shared subscription across time zones",
        text: "A group plan nobody wants to cancel just because everyone moved away.",
        messages: [
          { from: "them", text: "Logged: Group iCloud plan, $9.99" },
          { from: "me", text: "Same split as always" },
          { from: "them", text: "Logged automatically, converted for everyone." },
        ],
        footer: "Settle: one line, every month, no time-zone coordination",
        image: "https://picsum.photos/seed/remote3/1200/900",
      },
    ],
  },
  {
    id: "clubs",
    label: "Clubs & dues",
    accent: "var(--brand)",
    accentBg: "var(--brand-dim)",
    title: "Recurring dues for a fixed group",
    description: "A fantasy league, a book club, a five-a-side team. Same group, a repeating buy-in, and nobody wants to be the one chasing payments every cycle.",
    chatName: "Fantasy League",
    chatSub: "8 members",
    scenarios: [
      {
        title: "Season buy-in, split once",
        text: "Everyone pays in at the start, one clean split across the whole roster.",
        messages: [
          { from: "them", text: "Logged: League entry fee, ₹4,000 (paid by Arjun)" },
          { from: "me", text: "Split across all 8" },
          { from: "them", text: "Everyone owes Arjun ₹500." },
        ],
        footer: "Settle: 7 transfers before the season starts",
        image: "https://picsum.photos/seed/clubs1/1200/900",
      },
      {
        title: "Recurring court or venue booking",
        text: "The weekly five-a-side slot, same group, same split, booked again each week.",
        messages: [
          { from: "them", text: "Logged: Turf booking, ₹1,600 (paid by Dev, as usual)" },
          { from: "me", text: "Same weekly split" },
          { from: "them", text: "Logged automatically again this week." },
        ],
        footer: "Settle: folded into the week's total",
        image: "https://picsum.photos/seed/clubs2/1200/900",
      },
      {
        title: "Prize pool payouts",
        text: "Whoever wins gets paid out by the group, not by whoever's holding the pool.",
        messages: [
          { from: "them", text: "Logged: Monthly prize payout, ₹2,000 (owed to Priya)" },
          { from: "me", text: "Split the payout across the 7 who didn't win" },
          { from: "them", text: "Done. Priya is owed ₹2,000, shared 7 ways." },
        ],
        footer: "Settle: fewest transfers to pay the winner",
        image: "https://picsum.photos/seed/clubs3/1200/900",
      },
    ],
  },
  {
    id: "community",
    label: "Community",
    accent: "var(--brand)",
    accentBg: "var(--brand-dim)",
    title: "A collection for a shared cause",
    description: "A neighborhood fund, a community event, a cause everyone's chipping in for. Larger, looser groups than a usual friend circle, still needing one visible, fair balance.",
    chatName: "Diwali Fund",
    chatSub: "22 contributors",
    scenarios: [
      {
        title: "Collect before spending",
        text: "Everyone pledges an amount upfront, before the event or cause is funded.",
        messages: [
          { from: "them", text: "Logged: Community Diwali fund target, ₹22,000" },
          { from: "me", text: "Split across 22 contributors" },
          { from: "them", text: "Everyone owes ₹1,000 each." },
        ],
        footer: "Settle: 22 payments before the event",
        image: "https://picsum.photos/seed/community1/1200/900",
      },
      {
        title: "Uneven pledges, by choice",
        text: "Not everyone commits the same amount, some give more, some less.",
        messages: [
          { from: "them", text: "Logged: Decorations fund, ₹8,000" },
          { from: "me", text: "Custom amounts, not equal split" },
          { from: "them", text: "Recorded exactly as pledged, per person." },
        ],
        footer: "Settle: exact pledges, no forced equality",
        image: "https://picsum.photos/seed/community2/1200/900",
      },
      {
        title: "A visible, shared ledger",
        text: "Anyone in the group can see exactly what's been collected and spent so far.",
        messages: [
          { from: "them", text: "Fund status: ₹18,000 collected, ₹6,000 spent" },
          { from: "me", text: "Show the breakdown to everyone" },
          { from: "them", text: "Visible to all 22 contributors, live." },
        ],
        footer: "Settle: full transparency, no single treasurer",
        image: "https://picsum.photos/seed/community3/1200/900",
      },
    ],
  },
  {
    id: "leaving",
    label: "When someone leaves",
    accent: "var(--brand)",
    accentBg: "var(--brand-dim)",
    title: "A fair exit, even with a balance open",
    description: "A roommate moving out, a friend leaving a trip early. Exiting is never blocked by what's owed, and the balance stays visible instead of vanishing.",
    chatName: "Flat 4B",
    chatSub: "Priya left the group",
    scenarios: [
      {
        title: "Moving out mid-lease",
        text: "A flatmate leaves with an open balance. They exit immediately, nothing is force-settled first.",
        messages: [
          { from: "them", text: "Priya is leaving Flat 4B" },
          { from: "me", text: "Her balance: owes ₹3,200 to Rahul" },
          { from: "them", text: "Exit confirmed. Balance stays visible, read-only." },
        ],
        footer: "Settle: whenever she's ready, no block on leaving",
        image: "https://picsum.photos/seed/leaving1/1200/900",
      },
      {
        title: "Leaving a trip while owed money",
        text: "Someone exits early but others still owe them. They get a nudge button on the way out.",
        messages: [
          { from: "them", text: "Dev is leaving Goa Trip 2026" },
          { from: "me", text: "He's owed ₹2,000 from 3 people" },
          { from: "them", text: "Send Reminder sent before he exits." },
        ],
        footer: "Settle: reminder sent, exit isn't delayed by it",
        image: "https://picsum.photos/seed/leaving2/1200/900",
      },
      {
        title: "The debt outlives the group",
        text: "After someone leaves, the balance still shows up in the friend ledger between the two of you.",
        messages: [
          { from: "them", text: "Flat 4B: Priya's history is now frozen" },
          { from: "me", text: "Check the friend ledger with Rahul" },
          { from: "them", text: "₹3,200 still owed, tracked outside the group." },
        ],
        footer: "Settle: tracked person-to-person, group or not",
        image: "https://picsum.photos/seed/leaving3/1200/900",
      },
    ],
  },
];

const SHARED_STYLES = `
  .use-cases-tabs-sections {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-24);
    margin-top: var(--spacing-24);
  }
  .use-cases-tabs-section {
    scroll-margin-top: 96px;
  }
  .use-cases-tabs-section-head {
    display: flex;
    align-items: baseline;
    gap: var(--spacing-8);
    padding-top: var(--spacing-20);
    margin-bottom: var(--spacing-12);
  }
  .use-cases-tabs-section-no {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-bold);
  }
  .use-cases-tabs-section-label {
    font-family: var(--font-display);
    font-size: clamp(18px, 2vw, 22px);
    font-weight: var(--font-weight-semibold);
    color: var(--text);
  }
  .use-cases-tabs-bar {
    display: grid;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    background: var(--surface);
  }
  .use-cases-tabs-tab {
    display: block;
    text-align: center;
    text-decoration: none;
    padding: var(--spacing-12) var(--spacing-10);
    border: none;
    border-right: 1px solid var(--border);
    border-bottom: 2px solid transparent;
    background: var(--surface);
    color: var(--text-2);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
  }
  .use-cases-tabs-tab:last-child { border-right: none; }
  .use-cases-tabs-tab:hover { color: var(--text); }
  .use-cases-tabs-tab[data-active] {
    border-bottom-color: var(--brand);
    color: var(--text);
  }
  .use-cases-tabs-body {
    display: grid;
    grid-template-columns: 1fr 1fr;
    /* Fixed, not min-height: with normalized copy length and a fixed
       cap on the expanded scenario text, content never needs more
       room than this, so the section's height stays constant across
       every tab/scenario — nothing to resize, so nothing to "bump".
       grid-template-rows pins the row itself to this height — a plain
       height set on the grid container alone doesn't stop an implicit
       auto-sized row from growing past it if content is taller, which
       is exactly what was spilling the image into the next section. */
    grid-template-rows: 480px;
    height: 480px;
    overflow: hidden;
  }
  .use-cases-tabs-info {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: var(--spacing-20);
    border-right: 1px solid var(--border);
  }
  .use-cases-tabs-title {
    font-family: var(--font-display);
    font-size: clamp(22px, 2.6vw, 30px);
    font-weight: var(--font-weight-bold);
    letter-spacing: -0.02em;
    line-height: 1.15;
    color: var(--text);
    margin-bottom: var(--spacing-8);
  }
  .use-cases-tabs-desc {
    font-size: var(--font-size-sm);
    color: var(--text-2);
    line-height: 1.7;
  }
  .use-cases-tabs-scenarios {
    display: flex;
    flex-direction: column;
    margin-top: var(--spacing-16);
  }
  .use-cases-tabs-scenario {
    position: relative;
    border-top: 1px solid var(--border);
  }
  .use-cases-tabs-scenario-accent {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background: var(--accent);
    transform: scaleY(0);
    transform-origin: top;
  }
  .use-cases-tabs-scenario-q {
    display: block;
    width: 100%;
    text-align: left;
    padding: var(--spacing-10) var(--spacing-10) var(--spacing-10) var(--spacing-12);
    border: none;
    background: none;
    cursor: pointer;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--text);
  }
  .use-cases-tabs-scenario-a {
    box-sizing: border-box;
    padding: 0 var(--spacing-12) var(--spacing-12) var(--spacing-12);
    overflow: hidden;
  }
  .use-cases-tabs-scenario-text {
    font-size: var(--font-size-sm);
    color: var(--text-2);
    line-height: 1.6;
    margin: 0;
  }
  .use-cases-tabs-visual-col {
    height: 100%;
    min-height: 0;
  }
  .use-cases-tabs-visual {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: var(--spacing-20);
    overflow: hidden;
    border-radius: var(--radius-4);
    flex: 1;
    min-height: 0;
  }
  .use-cases-tabs-image {
    position: absolute;
    inset: 0;
  }
  .use-cases-tabs-image img {
    transition: opacity 0.5s ease;
  }
  .use-cases-tabs-card {
    width: 100%;
    max-width: 340px;
    background: var(--surface);
    border-radius: var(--radius-3);
    box-shadow: var(--shadow-xl);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    animation: use-cases-card-in 0.25s ease-out;
  }
  @keyframes use-cases-card-in {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .use-cases-tabs-card-header {
    display: flex;
    align-items: center;
    gap: var(--spacing-8);
    padding: var(--spacing-10) var(--spacing-12);
    border-bottom: 1px solid var(--border);
  }
  .use-cases-tabs-card-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-bold);
    flex-shrink: 0;
  }
  .use-cases-tabs-card-name {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--text);
  }
  .use-cases-tabs-card-sub {
    font-size: var(--font-size-xs);
    color: var(--text-2);
  }
  .use-cases-tabs-card-messages {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-8);
    padding: var(--spacing-14);
  }
  .use-cases-tabs-card-bubble {
    max-width: 85%;
    padding: var(--spacing-8) var(--spacing-10);
    border-radius: var(--radius-3);
    font-size: var(--font-size-xs);
    line-height: 1.5;
  }
  .use-cases-tabs-card-footer {
    padding: var(--spacing-10) var(--spacing-14);
    border-top: 1px solid var(--border);
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-semibold);
  }
  @media (max-width: 760px) {
    .use-cases-tabs-body { grid-template-columns: 1fr; grid-template-rows: auto; height: auto; overflow: visible; }
    .use-cases-tabs-info { border-right: none; border-bottom: 1px solid var(--border); }
  }
`;

function TabSection({ tab, index, showIndex = true }: { tab: TabData; index: number; showIndex?: boolean }) {
  const [activeScenario, setActiveScenario] = useState(0);
  // These are slow-loading remote placeholder images (see TASKS.md #29) —
  // fading the container in as soon as it mounts, before the photo itself
  // has actually downloaded, means the real pixels "pop" in abruptly a beat
  // later. Tracking load state per URL and gating the fade on it instead
  // means the photo only ever appears once it's genuinely ready.
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  const scenario = tab.scenarios[activeScenario];
  const imageLoaded = scenario.image ? loadedImages.has(scenario.image) : false;

  const scenariosRef = useRef<HTMLDivElement>(null);
  const accentRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const answerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      const DURATION = 0.35;
      const EASE = "power3.out";

      accentRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.to(el, { scaleY: i === activeScenario ? 1 : 0, duration: DURATION, ease: EASE });
      });

      answerRefs.current.forEach((el, i) => {
        if (!el) return;
        const isOpen = i === activeScenario;
        gsap.to(el, {
          height: isOpen ? el.scrollHeight : 0,
          opacity: isOpen ? 1 : 0,
          duration: DURATION,
          ease: EASE,
        });
      });
    },
    { dependencies: [activeScenario], scope: scenariosRef }
  );

  return (
    <div id={tab.id} className="use-cases-tabs-section">
      <div className="use-cases-tabs-body">
        <div className="use-cases-tabs-info" style={{ order: index % 2 === 1 ? 2 : 1 }}>
          <div>
            <h3 className="use-cases-tabs-title">{tab.title}</h3>
            <p className="use-cases-tabs-desc">{tab.description}</p>
          </div>
          <div className="use-cases-tabs-scenarios" ref={scenariosRef}>
            {tab.scenarios.map((s, i) => {
              const open = i === activeScenario;
              return (
                <div
                  key={s.title}
                  className="use-cases-tabs-scenario"
                  style={{ ["--accent" as string]: tab.accent }}
                >
                  <span
                    className="use-cases-tabs-scenario-accent"
                    ref={(el) => {
                      accentRefs.current[i] = el;
                    }}
                    style={{ transform: open ? "scaleY(1)" : "scaleY(0)" }}
                  />
                  <button type="button" className="use-cases-tabs-scenario-q" onClick={() => setActiveScenario(i)}>
                    {s.title}
                  </button>
                  <div
                    className="use-cases-tabs-scenario-a"
                    ref={(el) => {
                      answerRefs.current[i] = el;
                    }}
                    style={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                  >
                    <p className="use-cases-tabs-scenario-text">{s.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div
          className="use-cases-tabs-visual-col"
          style={{ order: index % 2 === 1 ? 1 : 2, display: "flex", flexDirection: "column" }}
        >
          <div
            className="use-cases-tabs-visual"
            style={{
              ...(scenario.image
                ? { padding: 0, alignSelf: "stretch", background: tab.accentBg }
              : { background: `linear-gradient(135deg, color-mix(in srgb, ${tab.accentBg} 55%, white 45%), ${tab.accent})` }),
          }}
        >
          {scenario.image ? (
            <div className="use-cases-tabs-image">
              <Image
                key={scenario.image}
                src={scenario.image}
                alt={scenario.title}
                fill
                style={{ objectFit: "contain", opacity: imageLoaded ? 1 : 0 }}
                sizes="(max-width: 760px) 100vw, 50vw"
                onLoad={() => {
                  const src = scenario.image;
                  if (!src) return;
                  setLoadedImages((prev) => (prev.has(src) ? prev : new Set(prev).add(src)));
                }}
              />
            </div>
          ) : (
            <div className="use-cases-tabs-card" key={`${tab.id}-${activeScenario}`}>
              <div className="use-cases-tabs-card-header">
                <span className="use-cases-tabs-card-avatar" style={{ background: tab.accentBg, color: tab.accent }}>
                  {tab.chatName[0]}
                </span>
                <div>
                  <div className="use-cases-tabs-card-name">{tab.chatName}</div>
                  <div className="use-cases-tabs-card-sub">{tab.chatSub}</div>
                </div>
              </div>
              <div className="use-cases-tabs-card-messages">
                {scenario.messages.map((m, i) => (
                  <div
                    key={i}
                    className="use-cases-tabs-card-bubble"
                    style={
                      m.from === "me"
                        ? { alignSelf: "flex-end", background: tab.accent, color: "var(--on-brand)" }
                        : { alignSelf: "flex-start", background: "var(--surface-2)", color: "var(--text)" }
                    }
                  >
                    {m.text}
                  </div>
                ))}
              </div>
              <div className="use-cases-tabs-card-footer" style={{ color: tab.accent }}>
                {scenario.footer}
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}

function TabSwitcher({ tabs }: { tabs: TabData[] }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="use-cases-tabs use-cases-tabs--switcher">
      <div className="use-cases-tabs-bar" style={{ gridTemplateColumns: `repeat(${tabs.length}, 1fr)` }}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(i)}
            className="use-cases-tabs-tab"
            data-active={i === activeTab || undefined}
            style={{ ["--accent" as string]: t.accent }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <TabSection tab={tabs[activeTab]} index={0} showIndex={false} />

      <style>{SHARED_STYLES}</style>
      <style>{`
        .use-cases-tabs--switcher .use-cases-tabs-visual {
          border-radius: 0;
        }
      `}</style>
    </div>
  );
}

export default function UseCasesTabs({ initialTabId, limit }: { initialTabId?: string; limit?: number }) {
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tabs = limit ? TABS.slice(0, limit) : TABS;

  useEffect(() => {
    if (!initialTabId) return;
    const el = sectionRefs.current[initialTabId];
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [initialTabId]);

  useGSAP(() => {
    const sections = gsap.utils.toArray<HTMLElement>(".use-cases-tabs-section");
    sections.forEach((section) => {
      gsap.set(section, { opacity: 0, y: 28 });
      ScrollTrigger.create({
        trigger: section,
        start: "top 85%",
        once: true,
        onEnter: () => gsap.to(section, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }),
      });
    });
  });

  if (limit) {
    return <TabSwitcher tabs={tabs} />;
  }

  return (
    <div className="use-cases-tabs use-cases-tabs--full">
      <nav className="use-cases-jumpnav" aria-label="Jump to a use case">
        <div className="use-cases-jumpnav-track">
          {[...tabs, ...tabs].map((t, i) => (
            <a key={`${t.id}-${i}`} href={`#${t.id}`} className="use-cases-jumpnav-chip" tabIndex={i < tabs.length ? 0 : -1}>
              {t.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="use-cases-tabs-sections">
        {tabs.map((t, i) => (
          <div key={t.id} ref={(el) => { sectionRefs.current[t.id] = el; }}>
            <TabSection tab={t} index={i} showIndex />
          </div>
        ))}
      </div>

      <style>{SHARED_STYLES}</style>
      <style>{`
        .use-cases-jumpnav {
          overflow: hidden;
          padding-top: var(--spacing-24);
          padding-bottom: var(--spacing-24);
          margin-bottom: var(--spacing-24);
          mask-image: linear-gradient(to right, transparent, black var(--spacing-24), black calc(100% - var(--spacing-24)), transparent);
        }
        .use-cases-jumpnav-track {
          display: flex;
          flex-wrap: nowrap;
          width: max-content;
          gap: var(--spacing-8);
          animation: use-cases-jumpnav-scroll 28s linear infinite;
        }
        .use-cases-jumpnav:hover .use-cases-jumpnav-track {
          animation-play-state: paused;
        }
        @keyframes use-cases-jumpnav-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .use-cases-jumpnav-track {
            animation: none;
          }
        }
        .use-cases-jumpnav-chip {
          display: inline-block;
          flex: none;
          white-space: nowrap;
          text-decoration: none;
          padding: var(--spacing-6) var(--spacing-14);
          border: 1px solid var(--border);
          border-radius: var(--radius-full);
          background: var(--surface);
          color: var(--text-2);
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .use-cases-jumpnav-chip:hover {
          border-color: var(--brand);
          color: var(--text);
          background: var(--brand-dim);
        }
        .use-cases-tabs--full .use-cases-tabs-info {
          border-right: none;
        }
        .use-cases-tabs--full .use-cases-tabs-body {
          grid-template-columns: 1fr 1fr;
          grid-template-rows: auto;
          height: auto;
        }
        .use-cases-tabs--full .use-cases-tabs-visual-col {
          height: auto;
        }
        .use-cases-tabs--full .use-cases-tabs-visual {
          aspect-ratio: 4 / 3;
          flex: none;
          width: 100%;
        }
        .use-cases-tabs--full .use-cases-tabs-sections {
          gap: var(--spacing-24);
        }
        .use-cases-tabs--full .use-cases-tabs-sections > div + div {
          margin-top: var(--spacing-24);
        }
        @media (max-width: 760px) {
          .use-cases-tabs--full .use-cases-tabs-body {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
