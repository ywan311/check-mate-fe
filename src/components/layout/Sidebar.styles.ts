import { StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../constants/theme';

/** 데스크톱 좌측 사이드바 스타일 */
export const styles = StyleSheet.create({
  sidebar: {
    width: 240,
    minWidth: 240,
    backgroundColor: colors.surface,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
  },
  logo: {
    ...typography.h3,
    color: colors.primary,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.sm,
  },
  nav: {},
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: 12,
    marginBottom: spacing.xs,
  },
  navItemActive: {
    backgroundColor: colors.primary + '15',
  },
  navIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
  },
  navLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  navLabelActive: {
    color: colors.primary,
    fontWeight: '600',
  },
});
