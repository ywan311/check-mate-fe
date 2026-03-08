import { StyleSheet } from 'react-native';
import { colors, spacing } from '../../constants/theme';

/** 화면 컨테이너 스타일 */
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centered: {
    alignSelf: 'center',
    width: '100%',
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  },
});
