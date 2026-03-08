import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../constants/theme';

/** 온보딩 화면 스타일 */
export const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  title: {
    ...typography.h1,
    fontSize: 36,
    color: colors.primary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    fontSize: 18,
    color: colors.textSecondary,
    lineHeight: 28,
    textAlign: 'center',
    marginBottom: spacing.xl * 2,
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
  },
});
