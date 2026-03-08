import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../constants/theme';

/** 일정 화면 스타일 */
export const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  date: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  list: {
    paddingBottom: spacing.xl,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  emptySubtext: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  itemCard: {
    marginBottom: spacing.md,
  },
  timeRow: {
    marginBottom: spacing.xs,
  },
  time: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  itemTitle: {
    ...typography.body,
    color: colors.text,
    fontWeight: '500',
  },
  itemDesc: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});
