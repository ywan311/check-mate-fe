import React from 'react';
import { View, Text } from 'react-native';
import { ScreenContainer, Card } from '../components/common';
import { styles } from './StatisticsScreen.styles';

/** 통계 화면. 완료율/연속 달성일 등 (플레이스홀더) */
export function StatisticsScreen() {
  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <Text style={styles.title}>통계</Text>
        <Text style={styles.subtitle}>나의 활동을 한눈에 확인하세요</Text>
      </View>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>이번 주 완료율</Text>
        <Text style={styles.placeholder}>데이터 수집 중...</Text>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>연속 달성일</Text>
        <Text style={styles.placeholder}>0일</Text>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.cardTitle}>전체 완료 현황</Text>
        <Text style={styles.placeholder}>통계 기능은 곧 제공될 예정입니다</Text>
      </Card>
    </ScreenContainer>
  );
}
