import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "개인정보 처리방침 — 칠월의 청포도",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <p className="eyebrow">PRIVACY POLICY</p>
      <h1>개인정보 처리방침</h1>
      <p className="meta" style={{ marginBottom: 24 }}>
        시행일: 2026년 12월 20일
      </p>

      <p>
        <strong>칠월의 청포도(July Muscat)</strong>는 사용자의 개인정보와 위치 프라이버시를 최우선으로 보호합니다. 본 앱은 회원가입이나 로그인 절차가 없으며, 어떠한 개인정보나 위치 이력도 외부 서버로 수집·전송·저장하지 않습니다.
      </p>

      <h2>1. 수집하는 개인정보 항목</h2>
      <p>
        본 앱은 이름, 이메일, 전화번호, 기기 광고 식별자(IDFA), 계정 정보 및 사용자 위치 좌표를 포함한 <strong>어떠한 개인정보도 수집하지 않습니다.</strong> 또한 제3자 분석 SDK나 광고 추적 도구를 포함하지 않습니다.
      </p>

      <h2>2. 위치 정보의 처리 방식 (기기 내부 전용)</h2>
      <p>
        사용자가 앱 내 <strong>[주변 유적지 알림 켜기]</strong> 기능을 직접 활성화한 경우에 한해, iOS 시스템의 지오펜싱(CoreLocation) 기능을 사용하여 유적지 반경 진입 여부를 판별합니다.
      </p>
      <p>
        모든 위치 연산은 오직 사용자의 iPhone 기기 내부 메모리에서만 즉시 수행되며, 이동 경로와 현재 좌표는 외부 서버로 전송되거나 별도 파일로 기록되지 않습니다. 위치 권한을 허용하지 않더라도 지도 및 유적지 목록 열람 기능은 제한 없이 이용할 수 있습니다.
      </p>

      <h2>3. 기기 내 로컬 저장 데이터</h2>
      <p>
        오프라인 동작과 중복 알림 방지를 위해 아래 최소한의 상태 정보만 사용자의 기기 내부(SwiftData 및 UserDefaults)에 저장되며, 앱 삭제 시 함께 영구 삭제됩니다.
      </p>
      <ul className="clean-list" style={{ marginBottom: 16 }}>
        <li>오프라인 열람용 유적지 공개 데이터베이스 및 마지막 업데이트 시각</li>
        <li>24시간 내 동일 장소 중복 알림 방지를 위한 최근 알림 시각 기록</li>
        <li>사용자가 설정한 알림 활성화 여부 및 유형별·현존 상태별 수신 필터 설정</li>
      </ul>

      <h2>4. 외부 지도 앱 연결 및 정적 데이터 갱신</h2>
      <p>
        사용자가 상세 화면에서 지도 보기 버튼을 직접 누른 경우에만 해당 유적지의 공개 좌표를 Apple 지도 또는 Google 지도로 전달합니다. 유적지 정보 최신화를 위한 정적 JSON 데이터 내려받기 과정에서도 기기 식별자나 사용자 위치 정보는 전송되지 않습니다.
      </p>

      <h2>5. 문의처</h2>
      <p>
        개인정보 보호와 관련한 문의 사항은{" "}
        <Link href="/support" style={{ textDecoration: "underline" }}>
          문의 및 오류 제보 페이지
        </Link>{" "}
        또는 이메일(stby.atg@gmail.com)을 통해 접수하실 수 있습니다.
      </p>
    </>
  );
}