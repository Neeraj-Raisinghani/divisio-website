import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product",
  description: "Everything Divisio does: debt simplification, flexible splits, real-time balances, group management, and settle summary.",
  alternates: { canonical: "https://divisio.in/product" },
  openGraph: { title: "Product | Divisio", description: "Debt simplification, flexible splits, real-time balances, and more.", url: "https://divisio.in/product" },
};

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
