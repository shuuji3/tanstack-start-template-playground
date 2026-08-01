import type { CalilLibrary } from "../types/calil";

const BASE_URL = "https://api.calil.jp";

export async function fetchLibraries(params: {
  geocode?: string;
  pref?: string;
  city?: string;
  systemid?: string;
  limit?: number;
}): Promise<CalilLibrary[]> {
  const appkey = import.meta.env.VITE_CALIL_API_KEY;
  const query = new URLSearchParams({ appkey, format: "json", callback: "no" });
  if (params.geocode) query.set("geocode", params.geocode);
  if (params.pref) query.set("pref", params.pref);
  if (params.city) query.set("city", params.city);
  if (params.systemid) query.set("systemid", params.systemid);
  if (params.limit) query.set("limit", String(params.limit));

  const res = await fetch(`${BASE_URL}/library?${query}`);
  if (!res.ok) throw new Error(`Calil API error: ${res.status}`);

  return res.json();
}
