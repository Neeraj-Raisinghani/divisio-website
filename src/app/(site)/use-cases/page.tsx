import type { Metadata } from "next";
import UseCasesContent from "@/components/use-cases/UseCasesContent";

export const metadata: Metadata = {
  title: "Use Cases",
  description: "Divisio works for friend trips, flatmates, and ongoing friend groups. Track shared expenses and settle up with the minimum number of transfers.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/use-cases" },
  openGraph: { images: ["/opengraph-image"], title: "Use Cases | Divisio", description: "Friend trips, flatmates, ongoing groups. Settle with the fewest transfers possible.", url: "https://divisio.neerajraisinghani.com/use-cases" },
};

export default function UseCasesPage() {
  return <UseCasesContent />;
}
