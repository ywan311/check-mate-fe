import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { ScreenContainer, Card } from '../components/common';
import { useScheduleStore } from '../stores/scheduleStore';
import { styles } from './ScheduleScreen.styles';

/** 오늘 날짜 YYYY-MM-DD */
function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

/** 일정 화면. 오늘 일정 목록 표시 (추가 UI는 추후) */
export function ScheduleScreen() {
  const today = getTodayDate();
  const { getItemsByDate } = useScheduleStore();
  const items = getItemsByDate(today);

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <Text style={styles.title}>일정</Text>
        <Text style={styles.date}>{today}</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Card>
            <Text style={styles.emptyText}>등록된 일정이 없습니다</Text>
            <Text style={styles.emptySubtext}>
              일정 추가 기능은 곧 제공될 예정입니다
            </Text>
          </Card>
        }
        renderItem={({ item }) => (
          <Card style={styles.itemCard}>
            <View style={styles.timeRow}>
              <Text style={styles.time}>
                {item.startTime || '종일'}
                {item.endTime ? ` - ${item.endTime}` : ''}
              </Text>
            </View>
            <Text style={styles.itemTitle}>{item.title}</Text>
            {item.description ? (
              <Text style={styles.itemDesc}>{item.description}</Text>
            ) : null}
          </Card>
        )}
      />
    </ScreenContainer>
  );
}
