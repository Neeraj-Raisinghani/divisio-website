import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "Divisio | Split expenses, not friendships.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// satori (next/og) renders this to a static PNG and does not support CSS custom
// properties (var(--x)) — hex values below are copied literally from
// src/app/globals.css tokens (text/--color-primary-900, brand/--color-orange-500,
// --color-primary-200, --color-primary-500, on-brand/--color-primary-50) so the
// OG image stays visually in sync with the design system without using var().
export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/logo-on-dark.png"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          background: "#121212", // --text / --color-primary-900
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px 96px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- satori needs a plain img */}
        <img src={`data:image/png;base64,${logo}`} alt="" width={194} height={60} style={{ marginBottom: 36 }} />

        <div style={{ display: "flex", fontSize: 68, fontWeight: 800, color: "#EDEDED", letterSpacing: "-0.04em", lineHeight: 1.02, marginBottom: 28 }}>
          Split expenses, not friendships.
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#999999", lineHeight: 1.5, maxWidth: 700 }}>
          Track shared costs and settle with the fewest transfers possible. Built for friend groups, trips, and flatmates.
        </div>

        <div style={{
          display: "flex",
          marginTop: 48,
          padding: "14px 28px",
          borderRadius: 12,
          background: "#1055C9",
          color: "#FFFFFF",
          fontSize: 18,
          fontWeight: 600,
        }}>
          divisio.neerajraisinghani.com
        </div>
      </div>
    ),
    { ...size }
  );
}
