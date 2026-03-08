import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { ScreenContainer, Card, Checkbox } from '../components/common';
import { colors } from '../constants/theme';
import { useChecklistStore } from '../stores/checklistStore';
import { styles } from './ChecklistScreen.styles';

/** 오늘 날짜 YYYY-MM-DD */
function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

/** 오늘의 체크리스트. 항목 추가/체크/삭제 */
export function ChecklistScreen() {
  const [newItemTitle, setNewItemTitle] = useState('');
  const today = getTodayDate();

  const { getItemsByDate, addItem, toggleItem, removeItem } = useChecklistStore();
  const items = getItemsByDate(today);

  const handleAdd = () => {
    const title = newItemTitle.trim();
    if (title) {
      addItem(today, title);
      setNewItemTitle('');
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>오늘의 체크리스트</Text>
        <Text style={styles.date}>{today}</Text>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="할 일 추가..."
          placeholderTextColor={colors.textSecondary}
          value={newItemTitle}
          onChangeText={setNewItemTitle}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[styles.addButton, !newItemTitle.trim() && styles.addButtonDisabled]}
          onPress={handleAdd}
          disabled={!newItemTitle.trim()}
        >
          <Text style={styles.addButtonText}>추가</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>오늘 할 일을 추가해보세요</Text>
        }
        renderItem={({ item }) => (
          <Card style={styles.itemCard} padding="md">
            <View style={styles.itemRow}>
              <TouchableOpacity
                style={styles.itemContent}
                onPress={() => toggleItem(item.id)}
                activeOpacity={0.7}
              >
                <Checkbox
                  checked={item.completed}
                  onToggle={() => toggleItem(item.id)}
                  label=""
                />
                <Text
                  style={[
                    styles.itemTitle,
                    item.completed && styles.itemTitleCompleted,
                  ]}
                  numberOfLines={1}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => removeItem(item.id)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={styles.deleteText}>삭제</Text>
              </TouchableOpacity>
            </View>
          </Card>
        )}
      />
    </ScreenContainer>
  );
}
