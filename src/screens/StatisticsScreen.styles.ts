import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../constants/theme';

/** 통계 화면 스타일 */
export const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  card: {
    marginBottom: spacing.md,
  },
  cardTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  placeholder: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
