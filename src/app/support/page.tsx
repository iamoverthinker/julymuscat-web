import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "문의 및 오류 제보 — 칠월의 청포도",
};

export default function SupportPage() {
  return (
    <>
      <p className="eyebrow">SUPPORT & FEEDBACK</p>
      <h1>문의 및 오류 제보</h1>
      <p className="lead">
        유적지 좌표 오차, 역사적 사실 보완, 현지 안내판 변경 사항이나 앱 사용 중 불편한 점을 알려주시면 검토 후 데이터베이스에 반영합니다.
      </p>

      <div className="card">
        <strong>이메일 문의 및 데이터 제보</strong>
        <p style={{ marginTop: 8 }}>
          아래 이메일 주소로 장소명과 내용을 보내주시면 확인 후 답변드리겠습니다.
        </p>
        <p style={{ marginBottom: 0 }}>
          <strong>이메일:</strong>{" "}
          <a href="mailto:stby.atg@gmail.com" style={{ textDecoration: "underline" }}>
            stby.atg@gmail.com
          </a>
        </p>
      </div>

      <h2>자주 묻는 질문 (FAQ)</h2>

      <div className="card">
        <strong>Q. 현지에서 주변 유적지 알림이 울리지 않거나 늦게 울릴 때는 어떻게 하나요?</strong>
        <p style={{ marginTop: 8, marginBottom: 0 }}>
          1) 앱의 <strong>설정 → 알림 설정</strong>에서 [주변 유적지 알림 켜기] 및 원하는 유형·현존 상태 필터가 켜져 있는지 확인해 주세요.
          <br />
          2) iPhone의 <strong>설정 → 개인정보 보호 및 보안 → 위치 서비스 → 칠월의 청포도</strong>에서 위치 권한이 <strong>[항상]</strong>으로, <strong>[정확한 위치]</strong>가 켜져 있어야 백그라운드 접근 알림이 정상 작동합니다.
          <br />
          3) 앱 전환기에서 앱을 위로 스와이프해 강제 종료하면 iOS 시스템 정책상 백그라운드 위치 감지가 일시 중단될 수 있습니다.
          <br />
          4) 기본 알림 반경은 <strong>250m</strong>이며, iOS 지오펜싱은 배터리 절약을 위해 셀·Wi-Fi 신호 변화를 주로 활용하므로 환경에 따라 수십 초~2분 내외의 지연이나 누락이 발생할 수 있습니다.
        </p>
      </div>

      <div className="card">
        <strong>Q. 같은 장소 근처를 다시 지날 때 알림이 바로 또 울리나요?</strong>
        <p style={{ marginTop: 8, marginBottom: 0 }}>
          여행 중 잦은 알림으로 인한 피로를 줄이기 위해 한 번 알림이 발송된 장소는 24시간 동안 중복 알림을 보내지 않습니다.
        </p>
      </div>

      <div className="card">
        <strong>Q. 데이터가 없는 비행기 모드나 오프라인 상태에서도 쓸 수 있나요?</strong>
        <p style={{ marginTop: 8, marginBottom: 0 }}>
          네. 유적지 정보와 좌표가 앱 내부에 저장되어 있으므로 인터넷 연결 없이도 지도 핀 확인, 유적지 브리핑 열람, 반경 접근 알림이 모두 동작합니다.
        </p>
      </div>
    </>
  );
}