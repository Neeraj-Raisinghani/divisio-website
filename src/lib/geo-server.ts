type IpLocation = {
  city?: string;
  region?: string;
  country?: string;
  postal?: string;
  latitude?: number;
  longitude?: number;
  isp?: string;
};

const LOCAL_IPS = ["127.0.0.1", "::1"];

/**
 * Resolves a submitter's IP to city/region/country for context in notification emails.
 * Uses ip-api.com's free tier (45 req/min per IP, no key) instead of ipapi.co: ipapi.co's
 * unauthenticated tier shares its 1,000/day quota across every caller on the same egress
 * IP, and Vercel's serverless functions share a small pool of those IPs with thousands of
 * other projects, so that quota was exhausted by unrelated traffic regardless of this
 * site's own call volume.
 */
export async function getLocationFromIp(ip: string | null): Promise<IpLocation | null> {
  if (!ip || LOCAL_IPS.some((local) => ip.startsWith(local))) return null;

  try {
    const res = await fetch(`http://ip-api.com/json/${ip}`, { signal: AbortSignal.timeout(2000) });
    if (!res.ok) return null;
    const data = await res.json();
    if (data.status !== "success") return null;
    return {
      city: data.city,
      region: data.regionName,
      country: data.country,
      postal: data.zip,
      latitude: data.lat,
      longitude: data.lon,
      isp: data.isp,
    };
  } catch {
    return null;
  }
}

/** Pulls the real client IP out of common proxy headers (Vercel, nginx, Cloudflare). */
export function getClientIp(req: Request): string | null {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip");
}
