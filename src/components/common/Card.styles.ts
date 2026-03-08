import { StyleSheet } from 'react-native';
import { colors } from '../../constants/theme';

/** 카드 컴포넌트 스타일 */
export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
});
