import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { ScreenContainer, Card, Button } from '../components/common';
import { useAuthStore } from '../stores/authStore';
import { styles } from './SettingsScreen.styles';

/** 설정 화면. 계정 정보, 앱 설정, 로그아웃 */
export function SettingsScreen() {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert('로그아웃', '로그아웃 하시겠습니까?', [
      { text: '취소', style: 'cancel' },
      { text: '로그아웃', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.header}>
        <Text style={styles.title}>설정</Text>
      </View>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>계정</Text>
        <View style={styles.profileRow}>
          <View>
            <Text style={styles.nickname}>{user?.nickname ?? '게스트'}</Text>
            <Text style={styles.email}>{user?.email ?? '로그인되지 않음'}</Text>
          </View>
        </View>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>앱 설정</Text>
        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <Text style={styles.menuText}>알림 설정</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <Text style={styles.menuText}>테마</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </Card>

      <Button
        title="로그아웃"
        onPress={handleLogout}
        variant="outline"
        style={styles.logoutButton}
      />

      <Text style={styles.version}>Check Mate v1.0.0</Text>
    </ScreenContainer>
  );
}
