import fs from "node:fs";
import path from "node:path";

export interface PlaceRecord {
  slug: string;
  name: string;
  tier: string;
  tiers?: string[];
  eras: string[];
  continental: string;
  country: string;
  region: string;
  lat: number;
  lng: number;
  radius_meters?: number;
  description_kr_summary: string;
  description_kr_detail?: string;
  viewing_notes: string;
  address_kr: string;
  sources1?: string;
  sources2?: string;
  source_url?: string;
  sources?: string[];
  updated_at: string;
  is_published: boolean;
}

export function formatPlaceLocation(place: PlaceRecord): string {
  const parts: string[] = [];
  for (const raw of [place.continental, place.country, place.region]) {
    const trimmed = (raw ?? "").trim();
    if (!trimmed) continue;
    // Avoid duplicate labels such as "네덜란드 · 네덜란드"
    if (parts[parts.length - 1] !== trimmed) {
      parts.push(trimmed);
    }
  }
  return parts.join(" · ");
}

export function resolvePlaceSources(place: PlaceRecord): string[] {
  const individual = [place.sources1, place.sources2, place.source_url]
    .map((v) => (typeof v === "string" ? v.trim() : ""))
    .filter((v) => v.length > 0 && v !== "없음");
  if (individual.length > 0) {
    return individual;
  }
  if (Array.isArray(place.sources)) {
    return place.sources
      .map((v) => v.trim())
      .filter((v) => v.length > 0 && v !== "없음");
  }
  return [];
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
  const normalized = rawTier.trim();
  if (normalized === "L1" || normalized.includes("방문유의")) return "방문유의";
  if (normalized === "L2" || normalized.includes("추모") || normalized.includes("기억")) {
    return "추모·기억";
  }
  return "관람유의";
}

export function getTierBadgeColor(rawTier: string): string {
  const normalized = rawTier.trim();
  if (normalized === "L1" || normalized.includes("방문유의")) return "#DC2626";
  if (normalized === "L2" || normalized.includes("추모") || normalized.includes("기억")) {
    return "#CA8A04";
  }
  return "#D97706";
}