/** 앱 공통 색상 */
export const colors = {
  primary: '#6366F1',
  primaryDark: '#4F46E5',
  secondary: '#8B5CF6',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#1E293B',
  textSecondary: '#64748B',
  border: '#E2E8F0',
} as const;

/** 기본 간격 (px) */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

/** 반응형 간격 (모바일/데스크톱) */
export const responsiveSpacing = {
  mobile: spacing,
  desktop: {
    xs: 6,
    sm: 12,
    md: 20,
    lg: 24,
    xl: 40,
  } as const,
} as const;

/** 기본 타이포그래피 */
export const typography = {
  h1: { fontSize: 28, fontWeight: '700' as const },
  h2: { fontSize: 24, fontWeight: '600' as const },
  h3: { fontSize: 20, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  bodySmall: { fontSize: 14, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '400' as const },
} as const;

/** 데스크톱용 타이포 (더 큰 폰트) */
export const typographyDesktop = {
  h1: { fontSize: 32, fontWeight: '700' as const },
  h2: { fontSize: 26, fontWeight: '600' as const },
  h3: { fontSize: 22, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  bodySmall: { fontSize: 14, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '400' as const },
} as const;

/** 데스크톱 콘텐츠 최대 너비 (px) */
export const maxContentWidth = 1200;
