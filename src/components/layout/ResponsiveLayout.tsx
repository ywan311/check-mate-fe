import React from 'react';
import { View } from 'react-native';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { styles } from './ResponsiveLayout.styles';

/** 데스크톱에서만 콘텐츠 최대 너비/중앙 정렬 적용 */
interface ResponsiveLayoutProps {
  children: React.ReactNode;
  /** 데스크톱에서 콘텐츠 최대 너비 (0 = 제한 없음) */
  maxContentWidth?: number;
}

/** 데스크톱일 때만 래퍼로 감싸서 최대 너비 제한 */
export function ResponsiveLayout({ children, maxContentWidth = 1200 }: ResponsiveLayoutProps) {
  const { isDesktop } = useBreakpoint();

  if (!isDesktop) {
    return <>{children}</>;
  }

  return (
    <View style={styles.wrapper}>
      <View style={[styles.content, maxContentWidth > 0 && { maxWidth: maxContentWidth }]}>
        {children}
      </View>
    </View>
  );
}
