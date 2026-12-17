import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  formatPlaceLocation,
  formatTierLabel,
  getPlaceBySlug,
  getPublishedPlaces,
  getTierBadgeColor,
  resolvePlaceSources,
} from "@/lib/places";

export function generateStaticParams() {
  return getPublishedPlaces().map((place) => ({
    slug: place.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);
  if (!place) {
    return { title: "장소를 찾을 수 없음 — 칠월의 청포도" };
  }
  return {
    title: `${place.name} — 칠월의 청포도`,
    description: place.description_kr_summary,
  };
}

function isHttpUrl(value: string): boolean {
  return value.startsWith("http://") || value.startsWith("https://");
}

export default async function PlaceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) {
    notFound();
  }

  const sources = resolvePlaceSources(place);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
  const appleMapsUrl = `https://maps.apple.com/?ll=${place.lat},${place.lng}&q=${encodeURIComponent(place.name)}`;

  return (
    <>
      <div style={{ marginBottom: 18 }}>
        <Link href="/" className="meta">
          ← 전체 수록 장소 목록으로
        </Link>
      </div>

      <span
        className="badge"
        style={{ backgroundColor: getTierBadgeColor(place.tier) }}
      >
        {formatTierLabel(place.tier)}
      </span>

      <h1>{place.name}</h1>
      <p className="meta" style={{ marginBottom: 20 }}>
        {formatPlaceLocation(place)} · {place.eras.join(", ")}
      </p>

      <div className="card">
        <strong>핵심내용</strong>
        <p style={{ marginTop: 8, marginBottom: 0 }}>{place.description_kr_summary}</p>
      </div>

      {place.description_kr_detail && place.description_kr_detail.trim().length > 0 && (
        <div className="card">
          <strong>상세내용</strong>
          <p style={{ marginTop: 8, marginBottom: 0 }}>{place.description_kr_detail}</p>
        </div>
      )}

      <div className="card">
        <strong>현장 관람 및 촬영 유의점</strong>
        <p style={{ marginTop: 8, marginBottom: 0 }}>{place.viewing_notes}</p>
      </div>

      <div className="card">
        <strong>주소 및 상세 위치</strong>
        <p style={{ marginTop: 8 }}>{place.address_kr}</p>
        <p className="meta" style={{ marginBottom: 0 }}>
          좌표: {place.lat.toFixed(5)}, {place.lng.toFixed(5)}
        </p>
        <div className="button-row">
          <a href={appleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Apple 지도로 보기
          </a>
          <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn">
            Google 지도로 보기
          </a>
        </div>
      </div>

      {sources.length > 0 && (
        <div style={{ marginTop: 24 }}>
          <p className="meta" style={{ fontWeight: 700, marginBottom: 6 }}>
            참고 사료 및 출처
          </p>
          {sources.map((src, index) => (
            <p
              key={`${index}-${src}`}
              className="meta"
              style={{ marginBottom: 4, wordBreak: "break-all" }}
            >
              {isHttpUrl(src) ? (
                <>
                  •{" "}
                  <a
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "underline" }}
                  >
                    {src}
                  </a>
                </>
              ) : (
                `• ${src}`
              )}
            </p>
          ))}
        </div>
      )}
    </>
  );
}