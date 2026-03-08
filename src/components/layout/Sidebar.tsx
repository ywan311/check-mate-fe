import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { spacing } from '../../constants/theme';
import type { MainTabParamList } from '../../types';
import { styles } from './Sidebar.styles';

/** 탭별 라벨/아이콘 설정 (데스크톱 사이드바용) */
const tabConfig: { name: keyof MainTabParamList; label: string; icon: string }[] = [
  { name: 'Home', label: '홈', icon: '🏠' },
  { name: 'Checklist', label: '체크', icon: '✓' },
  { name: 'Schedule', label: '일정', icon: '📅' },
  { name: 'Routine', label: '루틴', icon: '🔄' },
  { name: 'Statistics', label: '통계', icon: '📊' },
  { name: 'Settings', label: '설정', icon: '⚙️' },
];

type SidebarProps = Pick<BottomTabBarProps, 'state' | 'navigation'>;

/** 데스크톱용 좌측 사이드바. 탭 네비게이션 대체 */
export function Sidebar({ state, navigation }: SidebarProps) {
  const insets = useSafeAreaInsets();
  const currentRoute = state.routes[state.index]?.name;

  return (
    <View style={[styles.sidebar, { paddingTop: insets.top + spacing.md }]}>
      <Text style={styles.logo}>Check Mate</Text>
      <View style={styles.nav}>
        {tabConfig.map((tab) => {
          const isFocused = currentRoute === tab.name;
          return (
            <TouchableOpacity
              key={tab.name}
              style={[styles.navItem, isFocused && styles.navItemActive]}
              onPress={() => navigation.navigate(tab.name)}
              activeOpacity={0.7}
            >
              <Text style={styles.navIcon}>{tab.icon}</Text>
              <Text style={[styles.navLabel, isFocused && styles.navLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
