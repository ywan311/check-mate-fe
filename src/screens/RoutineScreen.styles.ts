import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../constants/theme';

/** 루틴 화면 스타일 */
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
  routineName: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  routineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  bullet: {
    ...typography.body,
    color: colors.primary,
    marginRight: spacing.sm,
  },
  routineItemText: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
});
