const TIER_LEGEND = [
  {
    code: "L1",
    label: "방문유의",
    color: "#DC2626",
    summary: "침략·전쟁의 주역이나 전범을 합사·배향하거나 침략을 미화하는 시설",
  },
  {
    code: "L2",
    label: "추모·기억",
    color: "#7C3AED",
    summary:
      "순국·희생의 아픔이 깃든 현장과 이를 기리는 추모 시설. 전란·강제동원·학살 희생자 추모비, 독립운동가 순국지 등",
  },
  {
    code: "L3",
    label: "역사현장",
    color: "#D97706",
    summary: "강제동원 현장·독립운동 활동지·교류 유적 등 역사의 무대",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <p className="eyebrow">JULY MUSCAT</p>
      <h1>칠월의 청포도</h1>
      <p className="lead">
        당신의 행복한 여행이 조금 더
        <br />
        의미 있는 여정이 될 수 있길 바라며
      </p>

      <div className="card">
        <strong>기획 배경과 취지</strong>
        <p style={{ marginTop: 10 }}>
          매년 해외로 떠나는 한국인은 3천만 명, 그중 가깝지만 먼 나라 일본을 방문하는 한국인은 1천만 명에 이르는 시대가 되었습니다.
        </p>
        <p>
          저도 일본 여행을 좋아하고 자주 다녔지만, 그간 무심코 지나치는 장소에도 내가 미처 알지 못했던 역사가 깃들어 있을 수 있다는 생각에, 늘 마음 한편이 무거웠고 행동 하나하나에도 신중해질 수밖에 없었습니다.
        </p>
        <p>
          칠월의 청포도는 익숙한 관광지부터 평범한 도심공원, 자주 걷던 길 옆의 건물에 한국사의 흔적이 남아있는 곳이 있다면, 여행 중에 혹시 모르고 그냥 지나치는 일이 없었으면 하는 마음에 만들게 되었습니다.
        </p>
        <p style={{ marginBottom: 0 }}>
          처음엔 일본에 있는 유적지부터 시작하게 됐지만, 점차 관심을 전 세계로 돌려 현재 전 세계에 남겨진 혹은 사라진 역사의 흔적들에도 가닿고자 노력하고 있습니다. 부족하겠지만 여러분의 소중한 세계 여행에 조금이나마 도움이 될 수 있었으면 좋겠습니다.
        </p>
      </div>

      <div className="card">
        <strong>장소 구분 기준</strong>
        <div className="legend-list">
          {TIER_LEGEND.map((item) => (
            <div key={item.code} className="legend-row">
              <span className="legend-badge">
                <span className="legend-dot" style={{ backgroundColor: item.color }} />
                {item.label}
              </span>
              <span className="meta">{item.summary}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="meta" style={{ marginTop: 20 }}>
        수록된 유적지 정보는 역사 자료 등을 바탕으로 지속적으로 업데이트하겠습니다.
      </p>
    </>
  );
}