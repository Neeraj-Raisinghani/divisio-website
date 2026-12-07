"use client";

import { useEffect, useRef, useState } from "react";
import CircularGallery, { type GalleryItem } from "@/components/reactbits/CircularGallery";

// Each "photo" is the real product illustration composited onto a
// brand-colored ground, flattened on a canvas into one opaque PNG — the
// gallery's WebGL layer can't render a data-URI SVG's external <image>
// reference (browsers block that), so we draw the real icon ourselves.
const CARD_BG = ["#FF5E1F", "#2A2017", "#F3D9C8", "#FF5E1F", "#2A2017", "#F3D9C8"];
// Dark cards need the icon recolored light (cream) so it reads against them;
// light/orange cards keep the icon's own dark tone.
const DARK_CARD = [false, true, false, false, true, false];
const LIGHT_ICON = "#F7F1E4";

const SOURCE_ITEMS = [
  { title: "Debt Simplification", src: "/illustrations/debt-simplification-trimmed.png", href: "/product/debt-simplification" },
  { title: "Flexible Splits", src: "/illustrations/flexible-splits-trimmed.png", href: "/product/flexible-splits" },
  { title: "Group Management", src: "/illustrations/group-management-trimmed.png", href: "/product/group-management" },
  { title: "Real-time Balances", src: "/illustrations/real-time-balances-trimmed.png", href: "/product/real-time-balances" },
  { title: "Settle Summary", src: "/illustrations/settle-summary-trimmed.png", href: "/product/settle-summary" },
  { title: "Multi-Currency", src: "/illustrations/multi-currency-trimmed.png", href: "/product/multi-currency-support" },
];

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function composeCard(src: string, bg: string, recolor?: string): Promise<string> {
  const W = 640;
  const H = 800;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const icon = await loadImage(src);
  const box = 440;
  const scale = Math.min(box / icon.width, box / icon.height);
  const w = icon.width * scale;
  const h = icon.height * scale;

  let drawable: CanvasImageSource = icon;
  if (recolor) {
    // Treat the icon as a mask: fill its alpha shape with the recolor tone,
    // same technique as the site's own currentColor-mask icons.
    const tint = document.createElement("canvas");
    tint.width = icon.width;
    tint.height = icon.height;
    const tctx = tint.getContext("2d");
    if (tctx) {
      tctx.drawImage(icon, 0, 0);
      tctx.globalCompositeOperation = "source-in";
      tctx.fillStyle = recolor;
      tctx.fillRect(0, 0, icon.width, icon.height);
      drawable = tint;
    }
  }
  const x = (W - w) / 2;
  const y = (H - h) / 2 - 40;
  ctx.drawImage(drawable, x, y, w, h);

  return canvas.toDataURL("image/png");
}

// How many real card transitions the freeze lasts, each direction.
const PASSES_TARGET = 8;

export default function ProductGalleryScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<(GalleryItem & { href: string })[] | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let alive = true;
    Promise.all(
      SOURCE_ITEMS.map((item, i) =>
        composeCard(item.src, CARD_BG[i % CARD_BG.length], DARK_CARD[i % DARK_CARD.length] ? LIGHT_ICON : undefined).then((image) => ({
          image,
          text: item.title,
          href: item.href,
        }))
      )
    ).then((result) => {
      if (alive) setItems(result);
    });
    return () => {
      alive = false;
    };
  }, []);

  // Two-way scroll freeze: while the user scrolls down into this section,
  // real page scroll is held in place and the wheel input is redirected
  // into the gallery instead, until 10-12 cards have genuinely swapped
  // (tracked via onActiveChange, not just wheel ticks). Then it releases
  // and normal scrolling resumes from exactly where it was. The same
  // happens in reverse when scrolling back up into the section from below.
  const lockedRef = useRef(false);
  const lockDirRef = useRef<"down" | "up" | null>(null);
  const passesRef = useRef(0);
  const lockStartRef = useRef(0);
  const frozenYRef = useRef(0);
  // Edge-crossing state: a single shared threshold (the section's top edge
  // crossing the viewport's top edge) drives both directions — scrolling
  // down crosses it one way, scrolling back up crosses it the other way —
  // so both freezes land on the exact same spot by construction, and there's
  // no fragile re-arm-by-distance scheme to get stuck.
  const topPositiveRef = useRef<boolean | null>(null);
  // Safety net: if card transitions ever stop arriving mid-freeze (tiny
  // trackpad deltas that never cross a slot boundary, the user pausing
  // mid-scroll, etc.), the lock must never be able to stay engaged forever
  // and silently block scrolling everywhere else on the page.
  const SAFETY_MS = 4000;
  // Space to leave for the fixed, floating navbar so the heading never
  // ends up pinned underneath it once the freeze snaps into place.
  const NAV_CLEARANCE = 96;

  // The page has a global `scroll-behavior: smooth`, which would turn a
  // plain scrollTo into a multi-frame animation — meaning any wheel event
  // that lands mid-animation reads a stale rect and overshoots. Force a
  // truly synchronous jump by disabling it for just this one call.
  const snapTo = (y: number) => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, y);
    root.style.scrollBehavior = prev;
  };

  // Scroll anchoring is a browser feature that silently nudges the page's
  // scroll position to compensate when content above the viewport resizes
  // (e.g. a font or image finishing its load) — exactly the kind of layout
  // shift that can happen while this lock is engaged, right after a fresh
  // page load. It acts *before* our own scroll-listener correction can run,
  // so it can produce a one-frame visible jump that our drift-fix only
  // cleans up a tick later. Disabling it for the duration of the lock
  // removes that race at the source instead of chasing its symptom.
  const unlock = () => {
    lockedRef.current = false;
    lockDirRef.current = null;
    document.documentElement.style.overflowAnchor = "";
  };

  useEffect(() => {
    if (!lockedRef.current) return;
    passesRef.current += 1;
    if (passesRef.current >= PASSES_TARGET) unlock();
  }, [activeIndex]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const engage = (dir: "down" | "up") => {
      lockedRef.current = true;
      lockDirRef.current = dir;
      passesRef.current = 0;
      lockStartRef.current = Date.now();
      document.documentElement.style.overflowAnchor = "none";
      // Rounded to a whole pixel — window.scrollY is always an integer, so
      // comparing against an un-rounded float below would never match and
      // would cause a spurious re-snap (and visible jitter) on every single
      // scroll event, including the one our own snapTo() call just fired.
      frozenYRef.current = Math.round(section.getBoundingClientRect().top + window.scrollY - NAV_CLEARANCE);
      snapTo(frozenYRef.current);
    };

    // Runs on every scroll frame (much finer-grained than discrete wheel
    // ticks), so the exact instant the section crosses the trigger line is
    // caught and corrected before the user ever sees it pass — no visible
    // "goes up, then snaps back down" glitch from reacting a tick late.
    const onScroll = () => {
      if (lockedRef.current) {
        // Pin hard against the section's *live* position, not a pixel
        // remembered at lock-start — fonts/images above this section can
        // still be settling right after a fresh page load, shifting the
        // section's true offset after we've already locked. Re-deriving the
        // target from the current rect every tick means the freeze keeps
        // itself correct through any such layout shift, instead of fighting
        // it and producing jitter.
        const rect = section.getBoundingClientRect();
        const drift = rect.top - NAV_CLEARANCE;
        if (Math.abs(drift) > 1) {
          frozenYRef.current = Math.round(window.scrollY + drift);
          snapTo(frozenYRef.current);
        }
        return;
      }

      const rect = section.getBoundingClientRect();
      const topPositive = rect.top > NAV_CLEARANCE;

      if (topPositiveRef.current === null) {
        // First sample after mount — just establish the baseline, no
        // trigger yet (avoids a spurious engage if the page happens to
        // load already scrolled past this point).
        topPositiveRef.current = topPositive;
        return;
      }

      if (topPositiveRef.current && !topPositive) {
        // Section top crossed from below the viewport top to at/above it —
        // scrolling down, approaching from above.
        engage("down");
      } else if (!topPositiveRef.current && topPositive) {
        // Section top crossed back from at/above the viewport top to below
        // it — scrolling up, approaching from below.
        engage("up");
      }

      topPositiveRef.current = topPositive;
    };

    const onWheel = (event: WheelEvent) => {
      // Ignore our own dispatched (synthetic) events — otherwise dispatching
      // one here would re-enter this same capture-phase listener and recurse
      // forever instead of ever reaching the gallery's real handler.
      if (!event.isTrusted) return;

      if (lockedRef.current && Date.now() - lockStartRef.current > SAFETY_MS) {
        unlock();
      }

      if (!lockedRef.current) {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        // Hard guard: anywhere far from this section, do absolutely
        // nothing — not even stopPropagation — so scrolling through every
        // other section of the page is completely unaffected no matter
        // what internal state this component is in.
        if (rect.bottom < -vh || rect.top > vh * 2) return;
        // Not locked (the scroll listener engages the freeze, not this
        // handler): let the browser scroll normally, but stop the
        // gallery's own internal wheel handler (bubble phase) from ever
        // seeing the raw event and preventDefault-ing it just because the
        // cursor happens to be over the canvas.
        event.stopPropagation();
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      const target = section.querySelector('[role="region"]');
      if (!target) return;
      // Scrolling down spins the wheel one way, scrolling up spins it the
      // other way — deltaY's own sign already encodes that, so it's passed
      // straight through rather than being corrected to always match
      // lockDir's "forward" direction.
      target.dispatchEvent(
        new WheelEvent("wheel", { deltaX: event.deltaY * 1.8, deltaY: 0, bubbles: true, cancelable: true })
      );
    };

    // Capture phase: runs before the gallery's own bubble-phase listener,
    // so we fully control whether the raw event ever reaches it.
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={sectionRef} style={{ height: "90vh", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <div style={{ flexShrink: 0, padding: "clamp(16px, 3vh, 28px) var(--spacing-12) 0", textAlign: "center" }}>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(26px, 3vw, 38px)",
            fontWeight: "var(--font-weight-bold)",
            letterSpacing: "-0.025em",
            color: "var(--text)",
          }}
        >
          Every feature, in detail.
        </h2>
      </div>
      <div style={{ flex: 1, minHeight: 0, position: "relative" }}>
        {items && (
          <CircularGallery
            items={items}
            bend={2}
            textColor="#2A2017"
            borderRadius={0.06}
            scrollEase={0.22}
            itemSize={0.9}
            fadeEdges={0.03}
            snap={false}
            onActiveChange={(index) => setActiveIndex(index)}
            onItemClick={(item) => {
              const href = (item as unknown as { href?: string }).href;
              if (href) window.location.href = href;
            }}
          />
        )}
      </div>
    </div>
  );
}
