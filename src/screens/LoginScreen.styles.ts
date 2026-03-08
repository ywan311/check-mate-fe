import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../constants/theme';

/** 로그인 화면 스타일 */
export const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: spacing.xl * 2,
    paddingHorizontal: spacing.md,
  },
  title: {
    ...typography.h1,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  button: {
    marginTop: spacing.md,
  },
  error: {
    ...typography.bodySmall,
    color: colors.error,
    marginBottom: spacing.sm,
  },
  signupLink: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  signupText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  signupTextBold: {
    color: colors.primary,
    fontWeight: '600',
  },
});
