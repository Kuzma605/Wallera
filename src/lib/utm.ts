/**
 * UTM source tracking. Reads utm_source/medium/campaign from the URL once per
 * session and keeps them in sessionStorage, so a lead submitted on any page
 * still carries the channel the visitor arrived from.
 */
export interface UtmTags {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
}

const KEY = "wallera_utm";
const FIELDS = ["utm_source", "utm_medium", "utm_campaign"] as const;

export function getUtmTags(): UtmTags {
  if (typeof window === "undefined") return {};
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl: UtmTags = {};
    for (const f of FIELDS) {
      const v = params.get(f)?.trim();
      if (v) fromUrl[f] = v.slice(0, 120);
    }
    if (Object.keys(fromUrl).length) {
      sessionStorage.setItem(KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }
    const saved = sessionStorage.getItem(KEY);
    return saved ? (JSON.parse(saved) as UtmTags) : {};
  } catch {
    return {};
  }
}
