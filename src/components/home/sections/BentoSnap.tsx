"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion, Variants } from "framer-motion";
import { BentoCard, BentoGrid } from "@/components/BentoCard";
import {
  Airplane01Icon,
  Home01Icon,
  UserGroupIcon,
  Luggage01Icon,
  FlashIcon,
  MusicNote01Icon,
} from "@hugeicons/core-free-icons";

const TILES = [
  {
    title: "Friend trips",
    body: "Goa, Manali, Thailand. Log expenses as you go, settle when you land back home. Works across hotels, activities, and food, even when different people join different days.",
    href: "/use-cases#trips",
    icon: Airplane01Icon,
    colSpan: 2 as const,
  },
  {
    title: "Flatmates",
    body: "Rent, electricity, groceries, the Netflix plan. Monthly balances, zero confusion.",
    href: "/use-cases#flatmates",
    icon: Home01Icon,
    colSpan: 1 as const,
  },
  {
    title: "Friend groups",
    body: "Dinners, concerts, road trips. Everyone always knows where they stand.",
    href: "/use-cases#groups",
    icon: UserGroupIcon,
    colSpan: 1 as const,
  },
  {
    title: "Hotel & activity splits",
    body: "Hotel for everyone, paragliding for just four. Divisio handles both.",
    href: "/use-cases#trips",
    icon: Luggage01Icon,
    colSpan: 1 as const,
  },
  {
    title: "Utility bills that fluctuate",
    body: "Rent, gas, and electricity change every month. Divisio keeps a running balance so the monthly settlement is one quick round of transfers, not a reconstruction.",
    href: "/use-cases#flatmates",
    icon: FlashIcon,
    colSpan: 1 as const,
    rowSpan: 2 as const,
    dark: true,
  },
  {
    title: "Shared subscriptions",
    body: "A group Spotify or OTT plan, split the same way every single month without anyone having to ask who paid last time or chase anyone down for it.",
    href: "/use-cases#groups",
    icon: MusicNote01Icon,
    colSpan: 2 as const,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function BentoSnap() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <BentoGrid>
        {TILES.map((t) => <BentoCard key={t.title} {...t} />)}
      </BentoGrid>
    );
  }

  return (
    <motion.div ref={ref} variants={containerVariants} initial="hidden" animate={inView ? "visible" : "hidden"}>
      <BentoGrid>
        {TILES.map((t) => (
          <motion.div
            key={t.title}
            variants={tileVariants}
            style={{ gridColumn: t.colSpan === 2 ? "span 2" : undefined, gridRow: t.rowSpan === 2 ? "span 2" : undefined }}
          >
            <BentoCard {...t} />
          </motion.div>
        ))}
      </BentoGrid>
    </motion.div>
  );
}
