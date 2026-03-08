import { useWindowDimensions } from 'react-native';
import { useMemo } from 'react';
import { BREAKPOINTS, type Breakpoint } from '../constants/breakpoints';

/** 화면 너비 기준 breakpoint 반환. 리사이즈 시 자동 반영 */
export function useBreakpoint() {
  const { width } = useWindowDimensions();

  return useMemo(() => {
    const isMobile = width < BREAKPOINTS.tablet;
    const isTablet = width >= BREAKPOINTS.tablet && width < BREAKPOINTS.desktop;
    const isDesktop = width >= BREAKPOINTS.desktop;

    const breakpoint: Breakpoint = isDesktop ? 'desktop' : isTablet ? 'tablet' : 'mobile';

    return {
      width,
      breakpoint,
      isMobile,
      isTablet,
      isDesktop,
    };
  }, [width]);
}
