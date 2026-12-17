import Link from "next/link";
import {
  formatPlaceLocation,
  formatTierLabel,
  getPublishedPlaces,
  getTierBadgeColor,
} from "@/lib/places";

export default function HomePage() {
  const places = getPublishedPlaces();

  return (
    <>
      <p className="eyebrow">JULY MUSCAT · iOS UTILITY</p>
      <h1>칠월의 청포도</h1>
      <p className="lead">
        해외여행 중 우연히 만나는 역사의 흔적. 그 날, 그 곳의 기억을 떠올려 볼 수 있도록 안내해 드립니다.
      </p>

      <div className="card">
        <strong>핵심 원칙</strong>
        <p style={{ marginTop: 8 }}>
          - <strong>회원가입·서버 전송 없음:</strong> 모든 좌표 계산과 반경 감지는 iPhone 내부에서만 처리되며 외부 서버로 위치 기록을 전송하지 않습니다.
        </p>
        <p>
          - <strong>로밍 데이터 없이 동작:</strong> 유적지 데이터베이스가 앱에 내장되어 있어 통신이 약한 현지에서도 지도 열람과 접근 알림이 작동합니다.
        </p>
        <p style={{ marginBottom: 0 }}>
          - <strong>행동 강요가 아닌 객관적 안내:</strong> 특정 행동을 강요하지 않습니다. 확인된 사료만을 바탕으로 해당 장소에 대한 안내만 드립니다.
        </p>
      </div>

      <h2>수록 유적지 미리보기 ({places.length}곳)</h2>
      <div className="place-grid">
        {places.map((place) => (
          <Link key={place.slug} href={`/place/${place.slug}`} className="place-link-card">
            <span
              className="badge"
              style={{ backgroundColor: getTierBadgeColor(place.tier) }}
            >
              {formatTierLabel(place.tier)}
            </span>
            <div style={{ fontWeight: 700, fontSize: "1.05rem", marginBottom: 4 }}>
              {place.name}
            </div>
            <div className="meta" style={{ marginBottom: 8 }}>
              {formatPlaceLocation(place)} · {place.eras.join(", ")}
            </div>
            <p style={{ marginBottom: 0, fontSize: "0.93rem" }}>{place.description_kr_summary}</p>
          </Link>
        ))}
      </div>
    </>
  );
}