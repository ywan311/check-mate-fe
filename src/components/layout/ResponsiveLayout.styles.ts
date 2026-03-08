import { StyleSheet } from 'react-native';

/** 데스크톱 시 콘텐츠 중앙/최대 너비 래퍼 스타일 */
export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
  },
  content: {
    flex: 1,
    width: '100%',
  },
});
