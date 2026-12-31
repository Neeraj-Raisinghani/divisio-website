import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import GeoPrefetch from "@/components/providers/GeoPrefetch";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-cta-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://divisio.neerajraisinghani.com"),
  title: {
    default: "Divisio | Split expenses, not friendships.",
    template: "%s | Divisio",
  },
  description:
    "Track shared expenses and settle up with the fewest transactions possible. Built for friend groups, trips, and flatmates.",
  keywords: [
    "expense splitting",
    "split expenses",
    "group expenses",
    "shared expenses app",
    "trip expense tracker",
    "flatmate expenses",
    "debt simplification",
    "settle up",
    "Splitwise alternative",
  ],
  authors: [{ name: "Neeraj Raisinghani", url: "https://neerajraisinghani.com" }],
  creator: "Neeraj Raisinghani",
  publisher: "Divisio",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    title: "Divisio | Split expenses, not friendships.",
    description:
      "Track shared expenses and settle up with the fewest transactions possible. Built for friend groups, trips, and flatmates.",
    url: "https://divisio.neerajraisinghani.com",
    siteName: "Divisio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Divisio | Split expenses, not friendships.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Divisio | Split expenses, not friendships.",
    description:
      "Track shared expenses and settle up with the fewest transactions possible. Built for friend groups, trips, and flatmates.",
    images: ["/opengraph-image"],
    creator: "@neerajraisinghani",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable} ${instrumentSerif.variable}`}>
      <body>
        <GeoPrefetch />
        {children}
        <Script src="https://instant.page/5.2.0" type="module" integrity="sha384-jnZyxPjiipYXnSU0ygqeac2q7CVYMbh84q0uHVRRxEtvFPiQYbXWUorga2aqZJ0z" strategy="afterInteractive" />
      </body>
    </html>
  );
}
