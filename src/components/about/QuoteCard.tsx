"use client";

import Button from "@/components/Button";
import Highlight from "@/components/Highlight";

// From Uiverse.io by gharsh11032000 - https://uiverse.io/gharsh11032000/tidy-termite-70
// MIT License, Copyright (c) gharsh11032000 (Harsh Gupta)
//
// Adapted from the original testimonial-card markup: no name/role header
// (this is a stated belief, not a customer quote), brand tokens in place of
// the original's hardcoded black/blue, and the CTA points at /product
// instead of "View more", using the site's own Button component rather than
// the original's bespoke underline-link style. Hover lift and shadow are
// unchanged.

export default function QuoteCard() {
  return (
    <div className="about-quote-card">
      <div className="about-quote-card-content">
        <svg viewBox="0 0 24 24" className="about-quote-card-mark" aria-hidden="true">
          <path
            fill="currentColor"
            d="M4.58341 17.3211C3.55316 16.2274 3 15 3 13.0103C3 9.51086 5.45651 6.37366 9.03059 4.82318L9.92328 6.20079C6.58804 8.00539 5.93618 10.346 5.67564 11.822C6.21263 11.5443 6.91558 11.4466 7.60471 11.5105C9.40908 11.6778 10.8312 13.159 10.8312 15C10.8312 16.933 9.26416 18.5 7.33116 18.5C6.2581 18.5 5.23196 18.0095 4.58341 17.3211ZM14.5834 17.3211C13.5532 16.2274 13 15 13 13.0103C13 9.51086 15.4565 6.37366 19.0306 4.82318L19.9233 6.20079C16.588 8.00539 15.9362 10.346 15.6756 11.822C16.2126 11.5443 16.9156 11.4466 17.6047 11.5105C19.4091 11.6778 20.8312 13.159 20.8312 15C20.8312 16.933 19.2642 18.5 17.3312 18.5C16.2581 18.5 15.232 18.0095 14.5834 17.3211Z"
          />
        </svg>
        <p className="about-quote-card-para">
          <Highlight
            text="A good expense splitter shouldn't make you do the math. It should hand you the answer, already reduced to the fewest payments possible."
            query={["shouldn't make you do the math", "fewest payments possible"]}
          />
        </p>
        <div className="about-quote-card-footer">
          <span className="about-quote-card-attribution">The idea behind Divisio</span>
          <Button href="/product" size="md" hierarchy="secondary" shape="rounded" className="about-quote-card-cta">
            See how it works
          </Button>
        </div>
      </div>

      <style>{`
        .about-quote-card {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: var(--spacing-24);
          border-radius: var(--radius-4);
          overflow: hidden;
          line-height: 1.6;
          background: var(--surface);
          border: 1px solid var(--border);
          transition: all 0.48s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .about-quote-card:hover {
          box-shadow: 8px 8px var(--brand);
          border-color: var(--brand);
          transform: translate(-8px, -8px);
        }
        .about-quote-card-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-16);
          color: var(--text);
          text-align: center;
          transition: all 0.48s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .about-quote-card-mark {
          width: 40px;
          height: 40px;
          color: var(--brand);
        }
        .about-quote-card-para {
          z-index: 1;
          font-family: var(--font-display);
          font-size: clamp(20px, 2.6vw, 28px);
          font-weight: var(--font-weight-semibold);
          letter-spacing: -0.02em;
          line-height: 1.45;
          transition: all 0.48s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .about-quote-card-footer {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-8);
        }
        .about-quote-card-attribution {
          font-size: var(--font-size-sm);
          color: var(--text-2);
        }
        .about-quote-card-cta {
          transition: background 0.48s cubic-bezier(0.23, 1, 0.32, 1), color 0.48s cubic-bezier(0.23, 1, 0.32, 1), border-color 0.48s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .about-quote-card:hover .about-quote-card-cta {
          background: var(--brand) !important;
          color: var(--on-brand) !important;
          border-color: var(--brand) !important;
        }
      `}</style>
    </div>
  );
}
