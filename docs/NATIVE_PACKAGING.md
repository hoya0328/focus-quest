# Focus Quest 설치·네이티브 패키징 기준

## 현재 제공 범위

- 웹과 동일한 계정·기록을 사용하는 설치형 PWA
- Android·데스크톱 Chromium의 설치 프롬프트
- iOS Safari의 홈 화면 추가 안내
- 192px·512px 일반 아이콘과 512px maskable 아이콘
- Service Worker 오프라인 셸, Web Push, 지원 브라우저의 작은 타이머

## 스토어 패키징 전제

Focus Quest는 Supabase 인증과 Cloudflare API를 사용하는 온라인 서비스이므로 정적 웹 파일을 앱에 복사하는 방식보다 검증된 운영 도메인을 기준으로 패키징한다. Android는 TWA, iOS는 실제 네이티브 기능을 포함한 얇은 셸을 우선 검토한다.

스토어 제출에는 다음 외부 조건이 필요하다.

1. Apple Developer·Google Play Console 계정과 각 스토어의 비용
2. 패키지 ID와 서명 인증서
3. Android Digital Asset Links의 인증서 지문
4. iOS 알림·위젯·Live Activity를 구현하고 서명할 macOS/Xcode 환경
5. 개인정보 처리방침, 이용약관, 스토어 심사용 화면과 실기기 QA

이 저장소에는 서명키·인증서·프로비저닝 프로파일을 넣지 않는다. 현재 PWA가 공개 베타의 정식 설치 경로이며, 네이티브 셸은 위 조건을 승인한 뒤 별도 릴리스 산출물로 만든다.

## iOS 앱 (App Store)

`ios/`는 Capacitor 셸이며 `capacitor.config.json`의 `server.url`로 운영 사이트를 불러온다. 화면·기능·계정은 웹과 같고, 웹을 배포하면 앱에도 반영된다. 따라서 **앱 전용 동작(`lib/native-app.ts`)은 웹을 배포해야 앱에서 동작한다.**

| 항목 | 값·동작 |
| --- | --- |
| Bundle ID | `com.hoya0328.focusquest` (App Store Connect 등록 후에는 변경 불가) |
| 최소 iOS | 16.0, iPhone·iPad |
| 알림 | 집중 종료·매일 출발 알림을 기기 로컬 알림으로 예약 (Web Push 미사용) |
| 앱에서 다른 점 | 설치 안내는 "설치됨" 표시, Google 로그인 숨김, 작은 타이머 미지원 |
| 이메일 인증·비밀번호 재설정 | 메일 링크는 Safari에서 열리며, 이후 앱에서 로그인 |
| 오프라인 | `native-web/index.html` 연결 안내 화면 |
| 빌드 검증 | GitHub Actions `iOS build` (서명 없는 시뮬레이터 빌드) |

설정이나 플러그인을 바꾸면 `npx cap sync ios`를 실행한다. Capacitor CLI는 Node 24 이상이 필요하다.

### 제출 전 할 일

1. Apple Developer Program 가입·결제 (계정 소유자 직접)
2. App Store Connect에 위 Bundle ID로 앱 생성
3. 서명·TestFlight 업로드 경로 구성 (API 키는 저장소에 넣지 않고 CI 비밀값으로 보관)
4. 실기기 TestFlight 검증: 알림(잠금·앱 종료), 배경음, 로그인, PDF 업로드, 노치·홈 인디케이터
5. 스크린샷: iPhone 6.9형과 iPad 13형 (제출 시점의 App Store Connect 규격 확인)
6. 심사용 데모 계정 준비

### 스토어 정보 초안

- 이름: Focus Quest
- 부제: 집중이 모험이 되는 타이머
- 카테고리: 생산성 (보조: 교육)
- 키워드: 포모도로,타이머,공부,집중,스터디,뽀모도로,공시,수험생
- 설명: 공부와 작업을 위한 포모도로 타이머입니다. 동료를 고르고 25분 동안 집중하면 산을 오르고, 유적을 헤엄치고, 호수에서 낚시하는 모험이 완성됩니다. 중간에 멈췄다면 5분짜리 작은 목표로 다시 시작할 수 있어요. 가입하지 않아도 바로 사용할 수 있습니다.
- 개인정보 처리방침 URL: https://focus-quest.hoya0328.workers.dev/privacy
- 개인정보 수집 라벨 후보: 이메일, 사용자 ID, 사용자 콘텐츠(공부 기록·PDF·캠프 대화·문의), 사용 데이터. 추적 없음. 제출 전 `PRIVACY_IMPLEMENTATION.md`와 대조한다.

### 심사 위험

| 지침 | 위험 | 대응 |
| --- | --- | --- |
| 4.2 최소 기능 | 웹을 감싼 앱으로 판단해 거절 가능. 현재 네이티브 기능은 로컬 알림뿐 | 거절되면 잠금화면 타이머(Live Activity)·위젯 추가 |
| 1.2 사용자 콘텐츠 | 비공개 캠프 채팅. 신고·차단은 있으나 부적절 표현 필터 확인 필요 | 제출 전 점검 |
| 3.1.1 결제 | 가격대를 묻는 Plus 관심 조사가 외부 결제 예고로 보일 수 있음 | 지적되면 앱에서 숨김 |
| 5.1.1(v) 계정 삭제 | 앱 안 계정 삭제 필요 | 기존 기능 사용, 실기기 확인 |
