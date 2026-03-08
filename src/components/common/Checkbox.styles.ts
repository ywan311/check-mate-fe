import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../constants/theme';

/** 체크박스 컴포넌트 스타일 */
export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
  box: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  check: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  label: {
    ...typography.body,
    color: colors.text,
    marginLeft: spacing.sm,
  },
});
