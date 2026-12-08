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

/** Resolves a submitter's IP to city/region/country for context in notification emails. No API key (free tier). */
export async function getLocationFromIp(ip: string | null): Promise<IpLocation | null> {
  if (!ip || LOCAL_IPS.some((local) => ip.startsWith(local))) return null;

  try {
    const res = await fetch(`https://ipapi.co/${ip}/json/`);
    if (!res.ok) return null;
    const data = await res.json();
    if (data.error) return null;
    return {
      city: data.city,
      region: data.region,
      country: data.country_name,
      postal: data.postal,
      latitude: data.latitude,
      longitude: data.longitude,
      isp: data.org,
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
