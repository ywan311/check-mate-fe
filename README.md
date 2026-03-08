# Check Mate FE

Expo + React Native 기반 모바일 앱 프로젝트입니다.

## 사전 요구사항

- Node.js 18+
- npm 또는 yarn
- Expo Go 앱 (실기기 테스트용)

## 설치

```bash
npm install
```

## 환경변수 설정

### 환경별 .env 파일

| 파일 | 용도 | Git |
|------|------|-----|
| `.env` | 기본값 (fallback) | ✅ 커밋 |
| `.env.example` | 템플릿 (필수 변수 목록) | ✅ 커밋 |
| `.env.local` | 로컬 개발용 (개인 설정) | ❌ 제외 |
| `.env.development` | 개발/스테이징 서버용 | ✅ 커밋 |
| `.env.production` | 운영 서버용 | ✅ 커밋 |

### 최초 설정

1. `.env.example`을 복사하여 `.env.local` 생성:

```bash
cp .env.example .env.local
```

2. `.env.local` 파일을 열어 본인 환경에 맞게 값 수정

> `.env.local`이 없어도 `start:local` 실행 시 `.env`로 fallback 됩니다.

### 환경변수 목록

| 변수명 | 설명 | 예시 |
|--------|------|------|
| `EXPO_PUBLIC_API_URL` | API 서버 URL | `http://localhost:8080` |
| `EXPO_PUBLIC_APP_ENV` | 앱 환경 | `local`, `dev`, `production` |

> ⚠️ **보안**: `EXPO_PUBLIC_` 접두사 변수는 앱 번들에 평문으로 포함됩니다. API 키, 비밀번호 등 민감 정보는 절대 넣지 마세요.

## 실행 방법

### 개발 서버 실행 (환경별)

```bash
# 기본 실행 (.env 또는 .env.local 사용)
npm start

# Local 환경 (localhost API)
npm run start:local

# Development 환경 (개발 서버 API)
npm run start:dev

# Production 환경 (운영 서버 API)
npm run start:prod
```

### 플랫폼별 실행

```bash
# iOS 시뮬레이터
npm run ios
npm run ios:local    # Local 환경
npm run ios:dev     # Dev 환경
npm run ios:prod    # Production 환경

# Android 에뮬레이터
npm run android
npm run android:local
npm run android:dev
npm run android:prod

# 웹 브라우저
npm run web
npm run web:local
npm run web:dev
npm run web:prod
```

## 빌드

```bash
# Development 환경으로 빌드
npm run build:dev

# Production 환경으로 빌드
npm run build:prod

# 웹 전용 빌드
npm run build:web:dev
npm run build:web:prod
```

## 코드에서 환경변수 사용

```tsx
import { env } from './src/config/env';

// API URL 사용
const response = await fetch(`${env.apiUrl}/api/users`);

// 환경 확인
if (env.appEnv === 'production') {
  // 프로덕션 전용 로직
}
```

또는 직접 접근:

```tsx
const apiUrl = process.env.EXPO_PUBLIC_API_URL;
```

## 스크립트 요약

| 스크립트 | 설명 |
|----------|------|
| `start` | 기본 개발 서버 |
| `start:local` | Local 환경 개발 서버 |
| `start:dev` | Dev 환경 개발 서버 |
| `start:prod` | Production 환경 개발 서버 |
| `ios`, `android`, `web` | 플랫폼별 실행 |
| `*:local`, `*:dev`, `*:prod` | 환경별 플랫폼 실행 |
| `build:dev` | Dev 환경 빌드 |
| `build:prod` | Production 환경 빌드 |
| `build:web:dev`, `build:web:prod` | 웹 빌드 |

## 기술 스택

- Expo SDK 50
- React Native
- TypeScript
