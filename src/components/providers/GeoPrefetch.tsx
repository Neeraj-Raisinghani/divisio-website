"use client";
import { useEffect } from "react";
import { prefetchCountry } from "@/lib/geo";

/** Fires the IP geo lookup as early as possible so it's already cached by the time someone reaches /contact. */
export default function GeoPrefetch() {
  useEffect(() => {
    prefetchCountry();
  }, []);

  return null;
}
