"use client";

import {
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export interface MagicBentoItem {
  id?: string | number;
  title?: string;
  description?: string;
  label?: string;
  icon?: ReactNode;
  image?: string;
  content?: ReactNode;
  colSpan?: number;
  rowSpan?: number;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (event: ReactMouseEvent) => void;
}

interface MagicBentoProps {
  items?: MagicBentoItem[];
  columns?: number;
  rowHeight?: number;
  gap?: number;
  radius?: number;
  theme?: "dark" | "light";
  glowColor?: string;
  textAutoHide?: boolean;
  enableBorderGlow?: boolean;
  enableSpotlight?: boolean;
  spotlightRadius?: number;
  enableStars?: boolean;
  particleCount?: number;
  enableTilt?: boolean;
  enableMagnetism?: boolean;
  clickEffect?: boolean;
  intro?: boolean;
  disableAnimations?: boolean;
  onItemClick?: (item: MagicBentoItem, index: number) => void;
  className?: string;
  style?: CSSProperties;
}

type RGB = [number, number, number];

const THEMES: Record<"dark" | "light", Record<string, string | number>> = {
  // Cloudflare's actual dark card tokens (--color-background-*, --color-foreground-100
  // #f0e3de, --color-border-100 #f0e3de20, --color-text-secondary #9a9390) mapped onto
  // MagicBento's existing theme-variable slots — color values only, the animation/physics
  // engine below (spotlight, border glow, click wave, intro stagger) is untouched.
  dark: {
    "--mb-surface": "linear-gradient(180deg, #1c1b1a 0%, #151414 100%)",
    "--mb-edge": "rgba(240, 227, 222, 0.13)",
    "--mb-highlight": "rgba(240, 227, 222, 0.08)",
    "--mb-shadow": "0 24px 48px -28px rgba(0, 0, 0, 0.85), 0 8px 18px -12px rgba(0, 0, 0, 0.6)",
    "--mb-tile": "linear-gradient(180deg, #2a2927 0%, #1f1e1c 100%)",
    "--mb-tile-edge": "rgba(240, 227, 222, 0.1)",
    "--mb-tile-highlight": "rgba(240, 227, 222, 0.14)",
    "--mb-tile-shadow": "0 4px 10px -4px rgba(0, 0, 0, 0.7)",
    "--mb-well": "rgba(240, 227, 222, 0.04)",
    "--mb-well-edge": "rgba(240, 227, 222, 0.08)",
    "--mb-ink": "#f0e3de",
    "--mb-muted": "#9a9390",
    "--mb-faint": "rgba(240, 227, 222, 0.3)",
    "--mb-line": "rgba(240, 227, 222, 0.1)",
    "--mb-secondary": "#9a9390",
    "--mb-secondary-ink": "#151414",
    "--mb-cursor-stroke": "rgba(21, 20, 20, 0.9)",
    "--mb-ring": "rgba(21, 20, 20, 0.85)",
    "--mb-focus": "rgba(240, 227, 222, 0.5)",
    "--mb-glow-alpha": 0.85,
    "--mb-spot-alpha": 0.07,
  },
  light: {
    "--mb-surface": "linear-gradient(180deg, #ffffff 0%, #f7f7f9 100%)",
    "--mb-edge": "rgba(24, 24, 27, 0.08)",
    "--mb-highlight": "rgba(255, 255, 255, 1)",
    "--mb-shadow": "0 24px 48px -30px rgba(24, 24, 27, 0.28), 0 8px 18px -14px rgba(24, 24, 27, 0.16)",
    "--mb-tile": "linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)",
    "--mb-tile-edge": "rgba(24, 24, 27, 0.08)",
    "--mb-tile-highlight": "rgba(255, 255, 255, 1)",
    "--mb-tile-shadow": "0 4px 10px -5px rgba(24, 24, 27, 0.22)",
    "--mb-well": "rgba(24, 24, 27, 0.025)",
    "--mb-well-edge": "rgba(24, 24, 27, 0.06)",
    "--mb-ink": "#18181b",
    "--mb-muted": "rgba(24, 24, 27, 0.6)",
    "--mb-faint": "rgba(24, 24, 27, 0.3)",
    "--mb-line": "rgba(24, 24, 27, 0.08)",
    "--mb-secondary": "#71717a",
    "--mb-secondary-ink": "#ffffff",
    "--mb-cursor-stroke": "#ffffff",
    "--mb-ring": "#ffffff",
    "--mb-focus": "rgba(24, 24, 27, 0.4)",
    "--mb-glow-alpha": 0.5,
    "--mb-spot-alpha": 0.035,
  },
};

const INK: Record<"dark" | "light", RGB> = { dark: [240, 227, 222], light: [24, 24, 27] };
const MIN_CELL = 150;
const MIN_PAIR = 200;
const STAGGER = 80;
const TILT = 6;
const MAGNET = 6;

const ROOT_CLASS =
  "magic-bento relative box-border grid w-full [grid-auto-flow:row_dense] text-[color:var(--mb-ink)] [-webkit-tap-highlight-color:transparent]";
const CELL_CLASS = "magic-bento__cell relative min-h-0 min-w-0 [--mb-delay:0ms]";
const CARD_CLASS =
  "magic-bento__card relative box-border isolate flex h-full w-full select-none flex-col overflow-hidden rounded-[var(--mb-radius)] text-[color:var(--mb-ink)] no-underline outline-none [background:var(--mb-surface)] [box-shadow:var(--mb-shadow)] [transform:perspective(900px)_translate3d(var(--mb-tx,0px),var(--mb-ty,0px),0)_rotateX(var(--mb-rx,0deg))_rotateY(var(--mb-ry,0deg))_scale(var(--mb-press,1))] data-[clickable]:cursor-pointer focus-visible:[box-shadow:var(--mb-shadow),0_0_0_2px_var(--mb-focus)]";
const IMAGE_CLASS = "pointer-events-none absolute inset-0 z-0 h-full w-full object-cover";
const SCRIM_CLASS = "pointer-events-none absolute inset-0 z-0";
const LIGHT_CLASS = "pointer-events-none absolute inset-0 z-[1] rounded-[inherit]";
const STARS_CLASS = "pointer-events-none absolute inset-0 z-[1] block h-full w-full";
const RIM_CLASS =
  "pointer-events-none absolute inset-0 z-[3] rounded-[inherit] [box-shadow:inset_0_0_0_1px_var(--mb-edge),inset_0_1px_0_var(--mb-highlight)]";
const BORDER_CLASS = "pointer-events-none absolute inset-0 z-[4] box-border rounded-[inherit] p-px";
const CONTENT_CLASS = "relative z-[2] box-border flex min-h-0 flex-1 flex-col gap-3 p-[var(--mb-pad)]";
const HEADER_CLASS =
  "flex min-w-0 items-center gap-2 text-[12px] leading-4 font-medium text-[color:var(--mb-muted)] [[data-image]_&]:text-[rgba(244,244,245,0.72)]";
const ICON_CLASS =
  "grid h-8 w-8 flex-none place-items-center rounded-[10px] text-[color:var(--mb-ink)] [background:var(--mb-well)] [[data-image]_&]:text-[#f4f4f5]";
const LABEL_CLASS = "overflow-hidden text-ellipsis whitespace-nowrap";
const TEXT_CLASS = "mt-auto flex flex-col gap-1";
const TITLE_CLASS =
  "m-0 font-[var(--font-display)] text-[16px] leading-5 font-semibold tracking-[-0.01em] text-[color:var(--mb-ink)] [[data-image]_&]:text-[#f4f4f5] [[data-autohide]_&]:line-clamp-1";
const DESCRIPTION_CLASS =
  "m-0 font-[var(--font-body)] text-[13px] leading-[1.45] text-[color:var(--mb-muted)] [[data-image]_&]:text-[rgba(244,244,245,0.72)] [[data-autohide]_&]:line-clamp-2";

const SCRIM_STYLE: CSSProperties = {
  background:
    "linear-gradient(to top, rgba(10, 9, 13, 0.82) 0%, rgba(10, 9, 13, 0.7) 14%, rgba(10, 9, 13, 0.46) 30%, rgba(10, 9, 13, 0.2) 46%, rgba(10, 9, 13, 0.05) 60%, rgba(10, 9, 13, 0) 72%)",
};

const FALLOFF = [1, 0.973, 0.837, 0.593, 0.317, 0.104, 0.009];

const glowStops = (alpha: string, weight: string) =>
  `${FALLOFF.map((fall, index) => `rgba(var(--mb-glow-rgb), calc(var(${alpha}) * var(${weight}, 0) * ${fall})) ${index * 15}%`).join(", ")}, rgba(var(--mb-glow-rgb), 0) 100%`;

const LIGHT_STYLE: CSSProperties = {
  background: `radial-gradient(var(--mb-spot-size) circle at var(--mb-x, -999px) var(--mb-y, -999px), ${glowStops("--mb-spot-alpha", "--mb-hot")})`,
};

const WAVE: [string, string][] = [
  ["0", "110px"],
  ["0.1", "80px"],
  ["0.32", "52px"],
  ["0.68", "28px"],
  ["0.94", "10px"],
  ["1", "3px"],
];

const BORDER_STYLE: CSSProperties = {
  background: `radial-gradient(var(--mb-border-size) circle at var(--mb-x, -999px) var(--mb-y, -999px), ${glowStops("--mb-glow-alpha", "--mb-near")}), radial-gradient(circle at var(--mb-wx, -999px) var(--mb-wy, -999px), ${WAVE.map(
    ([alpha, offset]) => `rgba(var(--mb-glow-rgb), calc(var(--mb-glow-alpha) * var(--mb-wa, 0) * ${alpha})) calc(var(--mb-wr, 0px) - ${offset})`
  ).join(", ")}, rgba(var(--mb-glow-rgb), 0) var(--mb-wr, 0px))`,
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
} as CSSProperties;

const STYLE = `
.magic-bento{--mb-spring:cubic-bezier(0.34, 1.4, 0.64, 1)}
@supports (transition-timing-function: linear(0,1)){.magic-bento{--mb-spring: linear( 0,0.0603,0.2033,0.3821,0.5633,0.7258,0.8584,0.9574,1.0242,1.0634,1.0809,1.0828,1.0747,1.0613,1.046,1.0313,1.0186,1.0085,1.0012,0.9965,0.994,0.9931,0.9933,0.9941,0.9953,0.9966,0.9978,0.9988,1 )}}
.magic-bento[data-intro] .magic-bento__cell{opacity: 0;transform: translate3d(0,16px,0) scale(0.97)}
.magic-bento[data-intro] .magic-bento__cell[data-state='in']{opacity: 1;transform: none;transition: opacity 420ms cubic-bezier(0.22,1,0.36,1) var(--mb-delay),transform 760ms var(--mb-spring) var(--mb-delay)}
`;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const parseRgb = (value?: string): RGB | null => {
  if (!value) return null;
  const text = String(value).trim();
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    const full = hex[1].length === 3 ? hex[1].replace(/./g, (digit) => digit + digit) : hex[1];
    const [r, g, b] = [0, 2, 4].map((index) => parseInt(full.slice(index, index + 2), 16));
    return [r, g, b];
  }
  const numbers = text.match(/[\d.]+/g);
  if (numbers && numbers.length >= 3 && /^(rgba?\(|[\d.\s,]+$)/i.test(text)) {
    const [r, g, b] = numbers.slice(0, 3).map((channel) => clamp(Math.round(parseFloat(channel)), 0, 255));
    return [r, g, b];
  }
  return null;
};

const inkFor = (rgb: RGB) => {
  const [r, g, b] = rgb.map((channel) => channel / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.55 ? "#121016" : "#ffffff";
};

interface CardState {
  hot: number;
  rx: number;
  ry: number;
  tx: number;
  ty: number;
  vrx: number;
  vry: number;
  vtx: number;
  vty: number;
  press: number;
  vpress: number;
  active: boolean;
  written: Record<string, string>;
}

interface WaveState {
  x: number;
  y: number;
  t: number;
  duration: number;
  reach: number;
}

/**
 * Port of React Bits' MagicBento — physics-driven bento grid with a cursor
 * spotlight, border glow, tilt/magnetism and a scroll-triggered staggered
 * intro. Animation engine kept intact from the source; only typed for TS.
 */
export default function MagicBento({
  items = [],
  columns = 4,
  rowHeight = 200,
  gap = 12,
  radius = 20,
  theme = "dark",
  glowColor,
  textAutoHide = true,
  enableBorderGlow = true,
  enableSpotlight = true,
  spotlightRadius = 300,
  enableTilt = false,
  enableMagnetism = false,
  clickEffect = true,
  intro = true,
  disableAnimations = false,
  onItemClick,
  className = "",
  style,
}: MagicBentoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const engineRef = useRef<{ sync: () => void } | null>(null);
  const [cols, setCols] = useState(Math.max(1, Math.round(columns)));

  const palette: "dark" | "light" = theme === "light" ? "light" : "dark";
  const glow = parseRgb(glowColor) ?? INK[palette];
  const settings = {
    columns: Math.max(1, Math.round(columns)),
    gap: Math.max(0, gap),
    enableBorderGlow,
    enableSpotlight,
    spotlightRadius: Math.max(40, spotlightRadius),
    enableTilt,
    enableMagnetism,
    clickEffect,
    intro,
    disableAnimations,
    glow,
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = !settingsRef.current.disableAnimations && !reduced;
    const playIntro = motion && settingsRef.current.intro;
    if (motion) root.dataset.motion = "";
    else delete root.dataset.motion;
    if (playIntro) root.dataset.intro = "";
    else delete root.dataset.intro;

    const pointer = { x: -1e5, y: -1e5, inside: false, down: -1 };
    const light = { x: -1e5, y: -1e5, near: 0, ready: false };
    const states: CardState[] = [];
    const wave: WaveState = { x: 0, y: 0, t: -1, duration: 1.1, reach: 800 };
    let rects: (DOMRect | null)[] = [];
    let bounds: DOMRect | null = null;
    let dirty = true;
    let raf = 0;
    let last = 0;
    let visible = true;
    let entered = !playIntro;
    let settleTimer = 0;
    let introTimer = 0;

    const stateFor = (index: number): CardState => {
      if (!states[index]) {
        states[index] = {
          hot: 0, rx: 0, ry: 0, tx: 0, ty: 0, vrx: 0, vry: 0, vtx: 0, vty: 0,
          press: 1, vpress: 0, active: false, written: {},
        };
      }
      return states[index];
    };

    const write = (element: HTMLElement, state: CardState, name: string, value: string) => {
      if (state.written[name] === value) return;
      state.written[name] = value;
      element.style.setProperty(name, value);
    };

    const measure = () => {
      dirty = false;
      bounds = root.getBoundingClientRect();
      rects = cellRefs.current.map((cell) => (cell ? cell.getBoundingClientRect() : null));
    };

    const startWave = (x: number, y: number, duration: number) => {
      if (!motion || !bounds) return;
      wave.x = x;
      wave.y = y;
      wave.t = 0;
      wave.duration = duration;
      wave.reach =
        Math.max(
          Math.hypot(x - bounds.left, y - bounds.top),
          Math.hypot(x - bounds.right, y - bounds.top),
          Math.hypot(x - bounds.left, y - bounds.bottom),
          Math.hypot(x - bounds.right, y - bounds.bottom)
        ) + 140;
    };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      if (dirty) measure();
      const s = settingsRef.current;
      const cards = cardRefs.current;
      let busy = false;

      const margin = s.spotlightRadius * 0.5;
      const near =
        pointer.inside &&
        bounds &&
        pointer.x > bounds.left - margin &&
        pointer.x < bounds.right + margin &&
        pointer.y > bounds.top - margin &&
        pointer.y < bounds.bottom + margin
          ? 1
          : 0;
      if (!light.ready && near) {
        light.x = pointer.x;
        light.y = pointer.y;
        light.ready = true;
      }
      const follow = 1 - Math.exp(-dt / 0.05);
      light.x += (pointer.x - light.x) * follow;
      light.y += (pointer.y - light.y) * follow;
      const fade = 1 - Math.exp(-dt / (near > light.near ? 0.12 : 0.4));
      light.near += (near - light.near) * fade;
      if (Math.abs(near - light.near) < 0.002) light.near = near;
      else busy = true;
      if (Math.abs(pointer.x - light.x) + Math.abs(pointer.y - light.y) > 0.3) busy = true;

      let waveRadius = 0;
      let waveAlpha = 0;
      if (wave.t >= 0) {
        wave.t += dt;
        const progress = Math.min(1, wave.t / wave.duration);
        waveRadius = wave.reach * (1 - Math.pow(1 - progress, 2.2));
        waveAlpha = Math.pow(1 - progress, 1.3);
        if (progress >= 1) {
          wave.t = -1;
          waveAlpha = 0;
        } else busy = true;
      }

      cards.forEach((card, index) => {
        const rect = rects[index];
        if (!card || !rect) return;
        const state = stateFor(index);
        const lx = light.x - rect.left;
        const ly = light.y - rect.top;
        const px = pointer.x - rect.left;
        const py = pointer.y - rect.top;
        const inside = pointer.inside && entered && px >= 0 && py >= 0 && px <= rect.width && py <= rect.height;

        if (inside !== state.active) {
          state.active = inside;
          if (inside) card.dataset.active = "";
          else delete card.dataset.active;
        }

        const hotTarget = inside && s.enableSpotlight ? 1 : 0;
        state.hot += (hotTarget - state.hot) * (1 - Math.exp(-dt / (hotTarget > state.hot ? 0.14 : 0.32)));
        if (Math.abs(hotTarget - state.hot) < 0.002) state.hot = hotTarget;
        else busy = true;

        const u = clamp(px / Math.max(1, rect.width), 0, 1) - 0.5;
        const v = clamp(py / Math.max(1, rect.height), 0, 1) - 0.5;
        const tilt = inside && s.enableTilt && motion;
        const magnet = inside && s.enableMagnetism && motion;
        const targets = [
          tilt ? -v * 2 * TILT : 0,
          tilt ? u * 2 * TILT : 0,
          magnet ? u * 2 * MAGNET : 0,
          magnet ? v * 2 * MAGNET : 0,
        ];
        const keys: [keyof CardState, keyof CardState][] = [
          ["rx", "vrx"], ["ry", "vry"], ["tx", "vtx"], ["ty", "vty"],
        ];
        const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
        const h = dt / steps;
        keys.forEach(([key, velocity], k) => {
          for (let step = 0; step < steps; step++) {
            (state[velocity] as number) += (170 * (targets[k] - (state[key] as number)) - 20 * (state[velocity] as number)) * h;
            (state[key] as number) += (state[velocity] as number) * h;
          }
          if (Math.abs(targets[k] - (state[key] as number)) < 0.002 && Math.abs(state[velocity] as number) < 0.01) {
            (state[key] as number) = targets[k];
            (state[velocity] as number) = 0;
          } else busy = true;
        });
        const pressTarget = pointer.down === index && s.clickEffect && motion ? 0.985 : 1;
        for (let step = 0; step < steps; step++) {
          state.vpress += (420 * (pressTarget - state.press) - 28 * state.vpress) * h;
          state.press += state.vpress * h;
        }
        if (Math.abs(pressTarget - state.press) < 0.0002 && Math.abs(state.vpress) < 0.001) {
          state.press = pressTarget;
          state.vpress = 0;
        } else busy = true;

        write(card, state, "--mb-x", `${lx.toFixed(1)}px`);
        write(card, state, "--mb-y", `${ly.toFixed(1)}px`);
        write(card, state, "--mb-near", (s.enableBorderGlow ? light.near : 0).toFixed(3));
        write(card, state, "--mb-hot", state.hot.toFixed(3));
        write(card, state, "--mb-rx", `${state.rx.toFixed(3)}deg`);
        write(card, state, "--mb-ry", `${state.ry.toFixed(3)}deg`);
        write(card, state, "--mb-tx", `${state.tx.toFixed(2)}px`);
        write(card, state, "--mb-ty", `${state.ty.toFixed(2)}px`);
        write(card, state, "--mb-press", state.press.toFixed(4));
        write(card, state, "--mb-wx", `${(wave.x - rect.left).toFixed(1)}px`);
        write(card, state, "--mb-wy", `${(wave.y - rect.top).toFixed(1)}px`);
        write(card, state, "--mb-wr", `${waveRadius.toFixed(1)}px`);
        write(card, state, "--mb-wa", waveAlpha.toFixed(3));
      });

      if (busy && visible) raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const cardIndex = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return -1;
      const card = target.closest(".magic-bento__card");
      return card instanceof HTMLElement ? cardRefs.current.indexOf(card) : -1;
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside = true;
      wake();
    };
    const onPointerOut = (event: PointerEvent) => {
      if (event.relatedTarget) return;
      pointer.inside = false;
      pointer.down = -1;
      wake();
    };
    const onPointerDown = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside = true;
      pointer.down = cardIndex(event.target);
      wake();
    };
    const release = () => {
      if (pointer.down < 0) return;
      pointer.down = -1;
      wake();
    };
    const onClick = (event: MouseEvent) => {
      const index = cardIndex(event.target);
      const card = cardRefs.current[index];
      if (!card) return;
      if (settingsRef.current.clickEffect) {
        if (dirty) measure();
        startWave(event.clientX, event.clientY, 1.1);
      }
      wake();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const card = cardRefs.current[cardIndex(event.target)];
      if (!card || event.target !== card || card.tagName === "A") return;
      event.preventDefault();
      card.click();
    };
    const onScroll = () => {
      dirty = true;
      wake();
    };

    const resizeObserver = new ResizeObserver(() => {
      const s = settingsRef.current;
      const width = root.clientWidth;
      const cell = (count: number) => (width - s.gap * (count - 1)) / count;
      const next = cell(s.columns) >= MIN_CELL ? s.columns : s.columns >= 2 && cell(2) >= MIN_PAIR ? 2 : 1;
      setCols(next);
      dirty = true;
      wake();
    });
    resizeObserver.observe(root);

    const enter = () => {
      entered = true;
      let order = 0;
      cellRefs.current.forEach((cell) => {
        if (!cell) return;
        cell.style.setProperty("--mb-delay", `${order++ * STAGGER}ms`);
        cell.dataset.state = "in";
      });
      if (dirty) measure();
      introTimer = window.setTimeout(() => {
        if (bounds) startWave(bounds.left, bounds.top, 1.7);
        wake();
      }, 260);
      settleTimer = window.setTimeout(() => {
        cellRefs.current.forEach((cell) => cell?.style.setProperty("--mb-delay", "0ms"));
      }, order * STAGGER + 2600);
      wake();
    };

    let gate: IntersectionObserver | null = null;
    if (playIntro && typeof IntersectionObserver !== "undefined") {
      gate = new IntersectionObserver(
        (entries, observer) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer.disconnect();
          enter();
        },
        { threshold: 0.15 }
      );
      gate.observe(root);
    } else {
      cellRefs.current.forEach((cell) => {
        if (!cell) return;
        cell.style.setProperty("--mb-delay", "0ms");
        cell.dataset.state = "in";
      });
    }

    const visibility = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        dirty = true;
        wake();
      }
    });
    visibility.observe(root);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointercancel", release, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll, { passive: true });
    document.addEventListener("pointerout", onPointerOut);
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKeyDown);

    engineRef.current = {
      sync: () => {
        cellRefs.current.forEach((cell) => {
          if (!cell || (!entered && playIntro)) return;
          if (cell.dataset.state !== "in") {
            cell.style.setProperty("--mb-delay", "0ms");
            cell.dataset.state = "in";
          }
        });
        dirty = true;
        wake();
      },
    };

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
      window.clearTimeout(introTimer);
      gate?.disconnect();
      visibility.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointerout", onPointerOut);
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKeyDown);
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useIsomorphicLayoutEffect(() => {
    engineRef.current?.sync();
  }, [items, cols, rowHeight, gap, radius, enableSpotlight, enableBorderGlow]);

  const ink = INK[palette];
  const accent = parseRgb(glowColor) ?? ink;
  const corner = Math.max(0, radius);
  const span = Math.max(1, cols);

  cellRefs.current.length = items.length;
  cardRefs.current.length = items.length;

  return (
    <div
      ref={rootRef}
      className={`${ROOT_CLASS} ${className}`.trim()}
      data-autohide={textAutoHide ? "" : undefined}
      style={
        {
          ...THEMES[palette],
          "--mb-glow-rgb": glow.join(", "),
          "--mb-accent-rgb": accent.join(", "),
          "--mb-accent-ink": inkFor(accent),
          "--mb-radius": `${corner}px`,
          "--mb-inner-radius": `${Math.round(clamp(corner * 0.5, 6, 12))}px`,
          "--mb-pad": `${Math.round(clamp(corner * 0.85, 14, 20))}px`,
          "--mb-spot-size": `${Math.max(40, spotlightRadius)}px`,
          "--mb-border-size": `${Math.round(Math.max(40, spotlightRadius) * 0.75)}px`,
          gridTemplateColumns: `repeat(${span}, minmax(0, 1fr))`,
          gridAutoRows: span === 1 ? `minmax(${rowHeight}px, auto)` : `${rowHeight}px`,
          gap: `${Math.max(0, gap)}px`,
          ...style,
        } as CSSProperties
      }
    >
      <style>{STYLE}</style>
      {items.map((entry, index) => {
        const clickable = Boolean(entry.href || entry.onClick || onItemClick);
        const handleClick = (event: ReactMouseEvent) => {
          entry.onClick?.(event);
          onItemClick?.(entry, index);
        };
        const body = (
          <>
            {entry.image && <img className={IMAGE_CLASS} src={entry.image} alt="" draggable={false} />}
            {entry.image && <span className={SCRIM_CLASS} style={SCRIM_STYLE} />}
            {enableSpotlight && <span className={LIGHT_CLASS} style={LIGHT_STYLE} />}
            <div className={CONTENT_CLASS}>
              {entry.content ?? (
                <>
                  {(entry.icon || entry.label) && (
                    <div className={HEADER_CLASS}>
                      {entry.icon && <span className={ICON_CLASS}>{entry.icon}</span>}
                      {entry.label && <span className={LABEL_CLASS}>{entry.label}</span>}
                    </div>
                  )}
                  {(entry.title || entry.description) && (
                    <div className={TEXT_CLASS}>
                      {entry.title && <h3 className={TITLE_CLASS}>{entry.title}</h3>}
                      {entry.description && <p className={DESCRIPTION_CLASS}>{entry.description}</p>}
                    </div>
                  )}
                </>
              )}
            </div>
            <span className={RIM_CLASS} />
            <span className={BORDER_CLASS} style={BORDER_STYLE} />
          </>
        );

        const setCardRef = (element: HTMLElement | null) => {
          cardRefs.current[index] = element;
        };
        const setCellRef = (element: HTMLDivElement | null) => {
          cellRefs.current[index] = element;
        };

        return (
          <div
            key={entry.id ?? index}
            ref={setCellRef}
            className={CELL_CLASS}
            style={{
              gridColumn: `span ${Math.min(span, Math.max(1, Math.round(entry.colSpan ?? 1)))}`,
              gridRow: `span ${Math.max(1, Math.round(entry.rowSpan ?? 1))}`,
            }}
          >
            {entry.href ? (
              <a ref={setCardRef} className={CARD_CLASS} data-clickable="" data-image={entry.image ? "" : undefined} href={entry.href} target={entry.target} rel={entry.rel} onClick={handleClick}>
                {body}
              </a>
            ) : (
              <div
                ref={setCardRef}
                className={CARD_CLASS}
                data-clickable={clickable ? "" : undefined}
                data-image={entry.image ? "" : undefined}
                role={clickable ? "button" : undefined}
                tabIndex={clickable ? 0 : undefined}
                aria-label={clickable ? entry.title : undefined}
                onClick={clickable ? handleClick : undefined}
              >
                {body}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
