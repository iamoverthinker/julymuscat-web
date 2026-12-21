import fs from "node:fs";
import path from "node:path";

export interface PlaceRecord {
  slug: string;
  name: string;
  name_en?: string | null;
  tier: string;
  eras: string[];
  continental: string;
  country: string;
  region: string;
  lat: number;
  lng: number;
  existence_status?: string | null;
  radius_meters?: number | null;
  description_kr_summary?: string | null;
  description_kr_detail?: string | null;
  description_en_detail?: string | null;
  type?: string | null;
  address_own_language?: string | null;
  address_kr?: string | null;
  address_books?: string | null;
  sources1?: string | null;
  sources2?: string | null;
  source_url?: string | null;
  viewing_notes?: string | null;
  updated_at: string;
  is_published: boolean;
}

function cleanText(value?: string | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export function formatPlaceLocation(place: PlaceRecord): string {
  const parts: string[] = [];
  for (const raw of [place.continental, place.country, place.region]) {
    const trimmed = cleanText(raw);
    if (!trimmed) continue;
    // Avoid duplicate labels such as "네덜란드 · 네덜란드"
    if (parts[parts.length - 1] !== trimmed) {
      parts.push(trimmed);
    }
  }
  return parts.join(" · ");
}

export function formatExistenceStatus(rawStatus?: string | null): string | null {
  const trimmed = cleanText(rawStatus);
  return trimmed.length > 0 ? trimmed : null;
}

/** Intentionally excludes source_url until URL references are curated later */
export function resolvePlaceSources(place: PlaceRecord): string[] {
  return [place.sources1, place.sources2]
    .map((v) => cleanText(v))
    .filter((v) => v.length > 0 && v !== "없음");
}

export function getPublishedPlaces(): PlaceRecord[] {
  const filePath = path.join(process.cwd(), "public", "data", "places.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  const records = JSON.parse(raw) as PlaceRecord[];
  return records.filter((item) => item.is_published);
}

export function getPlaceBySlug(slug: string): PlaceRecord | undefined {
  return getPublishedPlaces().find((item) => item.slug === slug);
}

export function formatTierLabel(rawTier: string): string {
  const normalized = cleanText(rawTier);
  if (normalized === "L1" || normalized.includes("방문유의")) return "방문유의";
  if (normalized === "L2" || normalized.includes("추모") || normalized.includes("기억")) {
    return "추모·기억";
  }
  return "역사현장";
}

export function getTierBadgeColor(rawTier: string): string {
  const normalized = cleanText(rawTier);
  if (normalized === "L1" || normalized.includes("방문유의")) return "#DC2626";
  if (normalized === "L2" || normalized.includes("추모") || normalized.includes("기억")) {
    return "#7C3AED";
  }
  return "#D97706";
}