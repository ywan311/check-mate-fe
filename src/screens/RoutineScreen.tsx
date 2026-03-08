import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { ScreenContainer, Card } from '../components/common';
import { useRoutineStore } from '../stores/routineStore';
import { styles } from './RoutineScreen.styles';

/** 루틴 템플릿 목록. 반복 루틴 표시 (추가 UI는 추후) */
export function RoutineScreen() {
  const { routines } = useRoutineStore();

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <Text style={styles.title}>루틴</Text>
        <Text style={styles.subtitle}>반복되는 일상을 템플릿으로 관리하세요</Text>
      </View>

      <FlatList
        data={routines}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Card>
            <Text style={styles.emptyText}>등록된 루틴이 없습니다</Text>
            <Text style={styles.emptySubtext}>
              아침 루틴, 저녁 루틴 등을 추가해보세요
            </Text>
          </Card>
        }
        renderItem={({ item }) => (
          <Card style={styles.itemCard}>
            <Text style={styles.routineName}>{item.name}</Text>
            {item.items.map((routineItem) => (
              <View key={routineItem.id} style={styles.routineItem}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.routineItemText}>{routineItem.title}</Text>
              </View>
            ))}
          </Card>
        )}
      />
    </ScreenContainer>
  );
}
