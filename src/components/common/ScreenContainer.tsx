import React from 'react';
import { View, ViewStyle, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing, maxContentWidth } from '../../constants/theme';
import { useBreakpoint } from '../../hooks/useBreakpoint';
import { styles } from './ScreenContainer.styles';

/** 스크롤/패딩/키보드 회피/데스크톱 최대 너비 지원 */
interface ScreenContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  padding?: boolean;
  style?: ViewStyle;
  keyboardAvoiding?: boolean;
  /** 데스크톱에서 콘텐츠 최대 너비 (0이면 제한 없음) */
  maxWidth?: number;
}

/** 화면 공통 레이아웃. SafeArea, 반응형 패딩/최대 너비 적용 */
export function ScreenContainer({
  children,
  scrollable = false,
  padding = true,
  style,
  keyboardAvoiding = false,
  maxWidth = maxContentWidth,
}: ScreenContainerProps) {
  const insets = useSafeAreaInsets();
  const { isDesktop } = useBreakpoint();

  // 데스크톱에서는 패딩 더 넓게
  const horizontalPadding = isDesktop ? spacing.lg : (padding ? spacing.md : 0);

  const containerStyle = [
    styles.container,
    {
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingHorizontal: padding ? horizontalPadding : 0,
    },
    isDesktop && maxWidth > 0 && styles.centered,
    isDesktop && maxWidth > 0 && { maxWidth },
    style,
  ];

  const content = scrollable ? (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.scrollContent,
        padding && { paddingHorizontal: horizontalPadding },
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={containerStyle}>{children}</View>
  );

  if (keyboardAvoiding) {
    return (
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        {content}
      </KeyboardAvoidingView>
    );
  }

  const wrapperStyle = [
    styles.container,
    { paddingTop: insets.top, paddingBottom: insets.bottom },
    isDesktop && maxWidth > 0 && styles.centered,
    isDesktop && maxWidth > 0 && { maxWidth },
  ];

  return scrollable ? (
    <View style={wrapperStyle}>
      {content}
    </View>
  ) : (
    content
  );
}
