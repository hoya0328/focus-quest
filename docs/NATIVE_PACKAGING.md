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

### 앱 출시 투두 (2026-12-08 기준)

**1. 계정 (소유자 직접)**
- [ ] Apple Developer Program 가입·결제
- [ ] Bundle ID `com.hoya0328.focusquest` 확정, App Store Connect에 앱 생성
- [ ] Google Play Console 가입·결제

**2. 심사 보완 (계정 없이 지금 가능)**
- [x] 캠프 채팅·닉네임 부적절 표현 가림 (`lib/silent-camp.ts`, 신고·차단과 함께)
- [x] 이용약관의 부적절 콘텐츠 금지·제재 조항 확인 ("함께하는 캠프" 절)
- [x] 개인정보 처리방침에 앱 로컬 알림 설명 추가
- [ ] 심사용 데모 계정 생성 (소유자 직접, 아래 심사 메모 참고)
- [ ] 스토어 설명 초안 확인 (아래, 소유자)

**2-1. 웹 파일 내장으로 전환 (제출 전 필수, 보류 중: 소유자 지시 후 착수)**

현재 `server.url`은 [Capacitor 문서](https://capacitorjs.com/docs/config)상 정식 출시용이 아니다. 2026-12-08 임시 Vite 빌드로 첫 화면·이미지 표시를 확인했다(타이머·로그인 미확인, 코드 미반영).

- [ ] 앱 전용 Vite 빌드(`app/page.tsx` 진입, 전역 CSS 3개)를 `webDir`로 지정하고 `server.url` 제거
- [ ] `next/image`를 앱 빌드에서 `img`로 대체 (그대로면 React #130 흰 화면)
- [ ] `NEXT_PUBLIC_SUPABASE_URL`·`ANON_KEY` 등 빌드 값 주입
- [ ] 계정 삭제·문의 API를 절대 주소로 호출하고 앱 출처 허용 (`/api/account`는 같은 출처만 허용)
- [ ] 가입 메일·비밀번호 재설정·캠프 초대 링크를 `PUBLIC_SERVICE_URL` 기준으로 생성
- [ ] 개인정보 처리방침·약관 링크를 웹 주소로 연결
- [ ] 앱에서 서비스 워커·방문 분석 끄기
- [ ] CI에 앱 빌드 단계 추가, `tests/native-app.test.mjs`와 위 "iOS 앱" 설명 갱신

전환 후에는 웹 배포가 앱에 반영되지 않으며, 앱 변경은 새 버전 심사가 필요하다.

**3. iPhone 빌드·검증 (Apple 가입 후)**
- [ ] 서명·TestFlight 업로드 CI 구성 (API 키는 CI 비밀값으로 보관)
- [ ] 실기기: 잠금·앱 종료 상태의 알림
- [ ] 실기기: 배경음 (무음 스위치·화면 잠금)
- [ ] 실기기: 가입 메일 인증·로그인·계정 삭제
- [ ] 실기기: PDF 업로드, 노치·홈 인디케이터, 전체 화면 버튼(iPhone에서 반응이 없을 수 있음), 오프라인 화면
- [ ] 스크린샷: iPhone 6.9형·iPad 13형 (제출 시점 규격 확인)
- [ ] 심사 제출

**4. Android (Play Console 가입 후)**
- [ ] TWA 프로젝트 생성, Digital Asset Links 배포
- [ ] 테스터 12명 이상, 14일 연속 비공개 테스트
- [ ] 프로덕션 출시 신청

**함께 진행**
- [ ] 베타 테스터 15~20명 모집 (Android 테스트 요건과 겸용)

### 스토어 정보 초안

- 이름: Focus Quest
- 부제: 집중이 모험이 되는 타이머
- 카테고리: 생산성 (보조: 교육)
- 키워드: 포모도로,타이머,공부,집중,스터디,뽀모도로,공시,수험생
- 설명: 공부와 작업을 위한 포모도로 타이머입니다. 동료를 고르고 25분 동안 집중하면 산을 오르고, 유적을 헤엄치고, 호수에서 낚시하는 모험이 완성됩니다. 중간에 멈췄다면 5분짜리 작은 목표로 다시 시작할 수 있어요. 가입하지 않아도 바로 사용할 수 있습니다.
- 개인정보 처리방침 URL: https://focus-quest.hoya0328.workers.dev/privacy
- 개인정보 수집 라벨 후보: 이메일, 사용자 ID, 사용자 콘텐츠(공부 기록·PDF·캠프 대화·문의), 사용 데이터. 추적 없음. 제출 전 `PRIVACY_IMPLEMENTATION.md`와 대조한다.

### 심사 메모 초안

App Store Connect의 App Review 정보에 입력한다. 데모 계정은 심사 전용 이메일로 앱에서 가입·메일 인증을 마친 뒤 비밀번호를 App Store Connect에만 적는다(저장소·채팅에 남기지 않는다).

> Focus Quest is a Pomodoro focus timer. The timer works without an account: choose a companion and tap the start button. The demo account is only needed for cloud sync, PDF study materials and private camps.
> Notifications: turn on the end-of-session alert in timer settings, then lock the device.
> Private camps are invite-code only. Chat is not stored, objectionable words are masked, and members can block or report others.
> Account deletion: sign in, open the account menu, and choose delete account.
> There are no purchases.

- 지원 URL: https://focus-quest.hoya0328.workers.dev/terms (문의 이메일 포함)

### 심사 위험

| 지침 | 위험 | 대응 |
| --- | --- | --- |
| 4.2 최소 기능 | 웹을 감싼 앱으로 판단해 거절 가능. 현재 네이티브 기능은 로컬 알림뿐 | 거절되면 잠금화면 타이머(Live Activity)·위젯 추가 |
| 1.2 사용자 콘텐츠 | 비공개 캠프 채팅. 단어 목록 가림은 우회 가능 | 신고·차단·약관 제재 병행, 지적되면 서버 검사 추가 |
| 3.1.1 결제 | 가격대를 묻는 Plus 관심 조사가 외부 결제 예고로 보일 수 있음 | 지적되면 앱에서 숨김 |
| 5.1.1(v) 계정 삭제 | 앱 안 계정 삭제 필요 | 기존 기능 사용, 실기기 확인 |
