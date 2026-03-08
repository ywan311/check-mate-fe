import React from 'react';
import { View, Text } from 'react-native';
import { Card, ScreenContainer } from '../components/common';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { useAuthStore } from '../stores/authStore';
import { useChecklistStore } from '../stores/checklistStore';
import { useScheduleStore } from '../stores/scheduleStore';
import { styles } from './HomeScreen.styles';

/** 오늘 날짜 YYYY-MM-DD 반환 */
function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

/** 홈 대시보드. 체크리스트 진행률 + 오늘 일정 미리보기 */
export function HomeScreen() {
  const { isDesktop } = useBreakpoint();
  const user = useAuthStore((s) => s.user);
  const getChecklistItems = useChecklistStore((s) => s.getItemsByDate);
  const getScheduleItems = useScheduleStore((s) => s.getItemsByDate);

  const today = getTodayDate();
  const checklistItems = getChecklistItems(today);
  const scheduleItems = getScheduleItems(today);
  const completedCount = checklistItems.filter((i) => i.completed).length;
  const totalCount = checklistItems.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const checklistCard = (
    <Card style={styles.card}>
      <Text style={styles.cardTitle}>오늘의 체크리스트</Text>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>
      <Text style={styles.progressText}>
        {completedCount} / {totalCount} 완료 ({progress}%)
      </Text>
    </Card>
  );

  const scheduleCard = (
    <Card style={styles.card}>
      <Text style={styles.cardTitle}>오늘의 일정</Text>
      {scheduleItems.length === 0 ? (
        <Text style={styles.emptyText}>등록된 일정이 없습니다</Text>
      ) : (
        scheduleItems.slice(0, 3).map((item) => (
          <View key={item.id} style={styles.scheduleItem}>
            <Text style={styles.scheduleTime}>
              {item.startTime || '종일'}
            </Text>
            <Text style={styles.scheduleTitle}>{item.title}</Text>
          </View>
        ))
      )}
    </Card>
  );

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <Text style={styles.greeting}>
          안녕하세요, {user?.nickname ?? '게스트'}님 👋
        </Text>
        <Text style={styles.date}>{today}</Text>
      </View>

      {/* 데스크톱에서는 두 카드 가로 배치 */}
      <View style={[styles.cardsContainer, isDesktop && styles.cardsRow]}>
        <View style={[styles.cardWrapper, isDesktop && styles.cardWrapperFirst]}>
          {checklistCard}
        </View>
        <View style={styles.cardWrapper}>
          {scheduleCard}
        </View>
      </View>
    </ScreenContainer>
  );
}
