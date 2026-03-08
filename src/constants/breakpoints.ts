/**
 * 반응형 브레이크포인트
 * - mobile: ~767px
 * - tablet: 768px ~ 1023px
 * - desktop: 1024px~
 */
export const BREAKPOINTS = {
  tablet: 768,
  desktop: 1024,
} as const;

export type Breakpoint = 'mobile' | 'tablet' | 'desktop';
