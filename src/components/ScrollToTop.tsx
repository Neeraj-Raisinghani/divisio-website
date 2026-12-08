"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Forces every route change to land on the hero section instead of wherever the previous page's scroll position happened to be. */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
