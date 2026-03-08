import React from 'react';
import { View, ViewStyle, TouchableOpacity } from 'react-native';
import { spacing } from '../../constants/theme';
import { styles } from './Card.styles';

/** 카드 패딩 크기 (theme.spacing 키) */
interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  padding?: keyof typeof spacing;
}

/** 카드 컨테이너. onPress 시 터치 가능 카드로 동작 */
export function Card({ children, style, onPress, padding = 'md' }: CardProps) {
  const paddingValue = spacing[padding];

  const content = (
    <View style={[styles.card, { padding: paddingValue }, style]}>{children}</View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}
