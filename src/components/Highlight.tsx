import type { ReactNode } from "react";

// Minimal highlight-match splitter (see git history for the Chakra UI
// `<Highlight>` version this stands in for — that component is blocked by
// a @saas-ui/chakra-preset / @ark-ui/react version conflict in this repo).
// The resting look is the original flat tint; the hover flourish (pen-tip
// triangle flag) is adapted from a pasted CodePen-style link hover
// (SCSS `&` nesting, `mix()` color blending), reworked as plain CSS with
// `color-mix()` against this project's own tokens and scoped under
// `site-highlight` so it can't collide with other styles.
export interface HighlightProps {
  text: string;
  query: string | string[];
  ignoreCase?: boolean;
  matchAll?: boolean;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default function Highlight({ text, query, ignoreCase = true, matchAll = true }: HighlightProps): ReactNode {
  const queries = (Array.isArray(query) ? query : [query]).filter(Boolean);
  if (queries.length === 0) return text;

  const pattern = queries.map(escapeRegExp).join("|");
  const re = new RegExp(`(${pattern})`, ignoreCase ? "gi" : "g");
  const parts = text.split(re);

  let matched = false;
  return (
    <>
      {parts.map((part, i) => {
        const isMatch = queries.some((q) => (ignoreCase ? part.toLowerCase() === q.toLowerCase() : part === q));
        if (isMatch && (matchAll || !matched)) {
          matched = true;
          return (
            <mark key={i} className="site-highlight">
              {part}
            </mark>
          );
        }
        return <span key={i}>{part}</span>;
      })}
      <style>{`
        .site-highlight {
          position: relative;
          display: inline-block;
          background: var(--brand-dim);
          color: var(--brand-strong);
          padding: 0 0.15em;
          border-radius: var(--radius-1);
        }
        .site-highlight::after {
          will-change: transform;
          content: "";
          display: block;
          position: absolute;
          z-index: -1;
          bottom: 2px;
          right: -10px;
          border: 7px solid transparent;
          border-left-color: var(--brand-dim);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 50ms ease-out;
        }
        .site-highlight:hover {
          background: color-mix(in srgb, var(--brand-dim) 60%, var(--brand) 40%);
          transition: background 100ms ease-out;
        }
        .site-highlight:hover::after {
          border-left-color: color-mix(in srgb, var(--brand-dim) 60%, var(--brand) 40%);
          transform: none;
          transition: transform 50ms ease-out 100ms, border-left-color 100ms ease-out;
        }
      `}</style>
    </>
  );
}
