/**
 * 환경변수 설정
 * EXPO_PUBLIC_ 접두사가 붙은 변수만 앱에서 사용 가능합니다.
 * @see https://docs.expo.dev/guides/environment-variables/
 */

export const env = {
  /** API 기본 URL */
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8080',
  /** 앱 환경 (local | dev | production) */
  appEnv: (process.env.EXPO_PUBLIC_APP_ENV ?? 'local') as 'local' | 'dev' | 'production',
} as const;
