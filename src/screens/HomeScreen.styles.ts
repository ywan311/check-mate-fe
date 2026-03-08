import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../constants/theme';

/** 홈 화면 스타일 */
export const styles = StyleSheet.create({
  header: {
    marginBottom: spacing.lg,
  },
  greeting: {
    ...typography.h2,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  date: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  cardsContainer: {
    marginBottom: spacing.md,
  },
  cardsRow: {
    flexDirection: 'row',
  },
  cardWrapper: {
    flex: 1,
  },
  cardWrapperFirst: {
    marginRight: spacing.md,
  },
  card: {
    marginBottom: spacing.md,
    flex: 1,
  },
  cardTitle: {
    ...typography.h3,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  progressText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  emptyText: {
    ...typography.body,
    color: colors.textSecondary,
  },
  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  scheduleTime: {
    ...typography.caption,
    color: colors.textSecondary,
    width: 60,
  },
  scheduleTitle: {
    ...typography.body,
    color: colors.text,
    flex: 1,
  },
});
