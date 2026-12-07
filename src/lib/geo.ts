const STORAGE_KEY = "divisio_geo_country";

let inFlight: Promise<string | null> | null = null;

async function fetchCountry(): Promise<string | null> {
  try {
    const res = await fetch("https://ipapi.co/json/");
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.country_code === "string" ? data.country_code : null;
  } catch {
    return null;
  }
}

/** Resolves to a 2-letter ISO country code for the visitor, or null if it can't be determined. Caches per session. */
export async function prefetchCountry(): Promise<string | null> {
  if (typeof window === "undefined") return null;

  const cached = sessionStorage.getItem(STORAGE_KEY);
  if (cached) return cached;

  if (!inFlight) {
    inFlight = fetchCountry().then((code) => {
      if (code) sessionStorage.setItem(STORAGE_KEY, code);
      inFlight = null;
      return code;
    });
  }

  return inFlight;
}
