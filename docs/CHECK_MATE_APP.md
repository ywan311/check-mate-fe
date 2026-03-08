# Check Mate 앱 문서

> 간단한 일정 관리와 하루 체크리스트로 생산적인 하루를 보내세요

---

## 로컬 브라우저에서 확인하기

### 방법 1: 터미널에서 `w` 키 입력

Expo 서버가 실행 중일 때 (`npm start` 또는 `npm run start:local`):

```
› Press w │ open web
```

터미널에서 **`w`** 키를 누르면 브라우저가 자동으로 열립니다.

### 방법 2: 웹 전용으로 실행

```bash
npm run web:local
```

### 접속 URL

| 환경 | URL |
|------|-----|
| 로컬 (기본) | **http://localhost:8081** |
| 웹 전용 실행 시 | **http://localhost:8081** |

> Metro Bundler가 8081 포트를 사용합니다. 포트가 다를 경우 터미널에 표시된 URL을 확인하세요.

---

## 프로젝트 구조

```
src/
├── components/common/     # 공통 컴포넌트
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Card.tsx
│   ├── ScreenContainer.tsx
│   ├── Checkbox.tsx
│   └── index.ts
├── constants/
│   └── theme.ts           # 색상, 간격, 타이포그래피
├── stores/                # Zustand 상태관리
│   ├── authStore.ts
│   ├── checklistStore.ts
│   ├── scheduleStore.ts
│   ├── routineStore.ts
│   └── index.ts
├── screens/
│   ├── OnboardingScreen.tsx
│   ├── LoginScreen.tsx
│   ├── SignupScreen.tsx
│   ├── HomeScreen.tsx
│   ├── ChecklistScreen.tsx
│   ├── ScheduleScreen.tsx
│   ├── RoutineScreen.tsx
│   ├── StatisticsScreen.tsx
│   ├── SettingsScreen.tsx
│   └── index.ts
├── navigation/
│   ├── RootNavigator.tsx
│   └── MainTabNavigator.tsx
└── types/
    └── index.ts
```

---

## 화면 흐름

```
[온보딩] → [로그인] ↔ [회원가입]
              ↓
         [메인 탭]
    ┌──────┬──────┬──────┬──────┬──────┬──────┐
    │ 홈   │ 체크 │ 일정 │ 루틴 │ 통계 │ 설정 │
    └──────┴──────┴──────┴──────┴──────┴──────┘
```

---

## 페이지별 기능

| 화면 | 경로 | 기능 |
|------|------|------|
| **온보딩** | Onboarding | 앱 소개, 시작하기 버튼 |
| **로그인** | Login | 이메일/비밀번호 로그인 (mock) |
| **회원가입** | Signup | 닉네임, 이메일, 비밀번호 가입 (mock) |
| **홈** | Home | 오늘 체크리스트 진행률, 일정 미리보기 |
| **체크리스트** | Checklist | 항목 추가/체크/삭제 |
| **일정** | Schedule | 일정 목록 표시 |
| **루틴** | Routine | 루틴 템플릿 목록 |
| **통계** | Statistics | 완료율, 연속 달성일 (플레이스홀더) |
| **설정** | Settings | 프로필, 알림, 로그아웃 |

---

## 반응형 UI

| 화면 크기 | 브레이크포인트 | 네비게이션 | 레이아웃 |
|-----------|----------------|------------|----------|
| 모바일 | ~767px | 하단 탭 바 | 단일 컬럼 |
| 태블릿 | 768px~1023px | 하단 탭 바 | 단일 컬럼 |
| 데스크톱 | 1024px~ | 좌측 사이드바 | 2열 그리드 (홈) |

- **모바일/태블릿**: 하단 탭 네비게이션
- **데스크톱**: 좌측 사이드바 네비게이션
- **콘텐츠**: 데스크톱에서 최대 1200px 제한, 중앙 정렬

## 기술 스택

| 구분 | 기술 |
|------|------|
| 프레임워크 | Expo SDK 50, React Native |
| 언어 | TypeScript |
| 네비게이션 | React Navigation (Native Stack, Bottom Tabs) |
| 상태관리 | Zustand |
| 스타일링 | StyleSheet, theme constants |
| 반응형 | useBreakpoint, useWindowDimensions |

---

## 실행 스크립트

| 스크립트 | 설명 |
|----------|------|
| `npm start` | 기본 개발 서버 |
| `npm run start:local` | Local 환경 |
| `npm run start:dev` | Development 환경 |
| `npm run start:prod` | Production 환경 |
| `npm run web` | 웹 브라우저에서 실행 |
| `npm run web:local` | Local 환경 + 웹 |

---

## 환경변수

| 변수명 | 설명 |
|--------|------|
| `EXPO_PUBLIC_API_URL` | API 서버 URL |
| `EXPO_PUBLIC_APP_ENV` | 앱 환경 (local, dev, production) |

---

*문서 작성일: 2025년 3월*

*프로젝트명: Check Mate (check-mate-fe)*
