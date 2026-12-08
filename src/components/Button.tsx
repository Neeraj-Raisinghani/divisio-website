"use client";
import { type CSSProperties, type ReactNode } from "react";
import SpecularButton from "@/components/SpecularButton";

type Size      = "lg" | "md" | "sm";
type Hierarchy = "primary" | "secondary" | "ghost";
type Shape     = "rounded" | "pill" | "square";

// Brand color as literal hex — SpecularButton's WebGL probe reads fillStyle
// off a detached canvas with no DOM cascade, so a CSS var() string would not
// resolve. Keep these in sync with --brand / --brand-strong / --on-brand.
const SPECULAR_RADIUS: Record<Shape, number> = { rounded: 8, pill: 999, square: 0 };
const SPECULAR_BRAND = {
  tint: "#FF5E1F",
  textColor: "#FFFFFF",
  lineColor: "#FFFFFF",
  // Same as `tint`, not a darker shade — a darker baseColor was blending
  // into the glass fill and making the resting button look muddy/too dark.
  baseColor: "#FF5E1F",
};

interface ButtonProps {
  children?: ReactNode;
  size?: Size;
  hierarchy?: Hierarchy;
  shape?: Shape;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  iconOnly?: ReactNode;
  disabled?: boolean;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  style?: CSSProperties;
  className?: string;
}

const radius: Record<Shape, string> = {
  rounded: "var(--radius-2)",
  pill:    "var(--radius-full)",
  square:  "var(--radius-0)",
};

const sizes: Record<Size, CSSProperties> = {
  lg: { fontSize: "var(--font-size-base)", padding: "12px var(--spacing-10)",  gap: "var(--spacing-4)",  height: "var(--spacing-24)" },
  md: { fontSize: "var(--font-size-sm)",   padding: "9px var(--spacing-8)",   gap: "var(--spacing-3)",  height: "var(--spacing-20)" },
  sm: { fontSize: "var(--font-size-xs)",   padding: "6px var(--spacing-6)",   gap: "var(--spacing-2)",  height: "var(--spacing-16)" },
};

const iconOnlySizes: Record<Size, CSSProperties> = {
  lg: { width: "var(--spacing-24)", height: "var(--spacing-24)", padding: 0 },
  md: { width: "var(--spacing-20)", height: "var(--spacing-20)", padding: 0 },
  sm: { width: "var(--spacing-16)", height: "var(--spacing-16)", padding: 0 },
};

const hierarchyStyles: Record<Hierarchy, { normal: CSSProperties; hover: CSSProperties; active: CSSProperties }> = {
  primary: {
    normal: { background: "var(--brand)", color: "var(--on-brand)", border: "1px solid transparent", transform: "translateY(0)" },
    hover:  { background: "color-mix(in srgb, var(--brand) 80%, transparent)" },
    active: { transform: "translateY(1px)" },
  },
  secondary: {
    normal: { background: "var(--surface)", color: "var(--text)", border: "1px solid var(--border)", transform: "translateY(0)" },
    hover:  { background: "var(--brand)", color: "var(--on-brand)", borderColor: "var(--brand)" },
    active: { transform: "translateY(1px)" },
  },
  ghost: {
    normal: { background: "transparent", color: "var(--text-2)", border: "1px solid transparent", transform: "translateY(0)" },
    hover:  { background: "var(--brand)", color: "var(--on-brand)" },
    active: { transform: "translateY(1px)" },
  },
};

const disabledStyle: CSSProperties = {
  background: "var(--surface-2)",
  color: "var(--text-3)",
  border: "1px solid var(--border)",
  cursor: "not-allowed",
  opacity: 0.6,
};

export default function Button({
  children,
  size = "md",
  hierarchy = "primary",
  shape = "rounded",
  leftIcon,
  rightIcon,
  iconOnly,
  disabled = false,
  href,
  onClick,
  type = "button",
  style,
  className,
}: ButtonProps) {
  const isIconOnly = !!iconOnly;
  const isExternal = !!href && /^https?:\/\//.test(href);

  // Primary CTAs get the React Bits-style specular/glow effect sitewide.
  // Icon-only chrome buttons (e.g. a small close/menu button) skip it —
  // a WebGL context per tiny icon button is wasted cost for no visible gain.
  if (hierarchy === "primary" && !isIconOnly) {
    return (
      <SpecularButton
        size={size}
        radius={SPECULAR_RADIUS[shape]}
        tint={SPECULAR_BRAND.tint}
        tintOpacity={1}
        textColor={SPECULAR_BRAND.textColor}
        lineColor={SPECULAR_BRAND.lineColor}
        baseColor={SPECULAR_BRAND.baseColor}
        href={href}
        onClick={onClick}
        disabled={disabled}
        type={type}
        className={className}
        style={style}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {leftIcon && <span style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>{leftIcon}</span>}
        {children}
        {rightIcon && <span style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>{rightIcon}</span>}
      </SpecularButton>
    );
  }

  const sizeStyle = isIconOnly ? iconOnlySizes[size] : sizes[size];
  const hStyle = hierarchyStyles[hierarchy];

  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius[shape],
    fontFamily: "var(--font-body)",
    fontWeight: "var(--font-weight-semibold)",
    letterSpacing: "-0.01em",
    cursor: disabled ? "not-allowed" : "pointer",
    textDecoration: "none",
    transition: "background 0.15s, opacity 0.15s, transform 0.1s ease-out",
    outline: "none",
    whiteSpace: "nowrap",
    boxSizing: "border-box",
    ...sizeStyle,
    ...(disabled ? disabledStyle : hStyle.normal),
    ...style,
  };

  const inner = isIconOnly ? iconOnly : (
    <>
      {leftIcon && <span style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>{leftIcon}</span>}
      {children && <span>{children}</span>}
      {rightIcon && <span style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>{rightIcon}</span>}
    </>
  );

  function handleMouseEnter(e: React.MouseEvent<HTMLElement>) {
    if (!disabled) Object.assign((e.currentTarget as HTMLElement).style, hStyle.hover);
  }
  function handleMouseLeave(e: React.MouseEvent<HTMLElement>) {
    if (!disabled) Object.assign((e.currentTarget as HTMLElement).style, hStyle.normal);
  }
  function handleMouseDown(e: React.MouseEvent<HTMLElement>) {
    if (!disabled) Object.assign((e.currentTarget as HTMLElement).style, hStyle.active);
  }
  function handleMouseUp(e: React.MouseEvent<HTMLElement>) {
    if (!disabled) Object.assign((e.currentTarget as HTMLElement).style, hStyle.hover);
  }

  if (href) {
    return (
      <a
        href={href}
        style={base}
        className={className}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      style={base}
      className={className}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {inner}
    </button>
  );
}
