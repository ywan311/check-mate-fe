import React from 'react';
import { createBottomTabNavigator, type BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { HomeScreen } from '../screens/HomeScreen';
import { ChecklistScreen } from '../screens/ChecklistScreen';
import { ScheduleScreen } from '../screens/ScheduleScreen';
import { RoutineScreen } from '../screens/RoutineScreen';
import { StatisticsScreen } from '../screens/StatisticsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { Sidebar } from '../components/layout';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { colors, typography } from '../constants/theme';
import type { MainTabParamList } from '../types';

const Tab = createBottomTabNavigator<MainTabParamList>();

/** 탭 한글 라벨 */
const tabLabels: Record<keyof MainTabParamList, string> = {
  Home: '홈',
  Checklist: '체크',
  Schedule: '일정',
  Routine: '루틴',
  Statistics: '통계',
  Settings: '설정',
};

/** 탭 아이콘 (이모지). focused 시 불투명도 높음 */
function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  const icons: Record<string, string> = {
    Home: '🏠',
    Checklist: '✓',
    Schedule: '📅',
    Routine: '🔄',
    Statistics: '📊',
    Settings: '⚙️',
  };
  return <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.5 }}>{icons[name] || '•'}</Text>;
}

/** 메인 탭 네비게이션. 데스크톱이면 좌측 사이드바, 모바일이면 하단 탭 */
export function MainTabNavigator() {
  const { isDesktop } = useBreakpoint();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        headerTitle: tabLabels[route.name],
        headerTitleStyle: {
          fontSize: typography.h3.fontSize,
          fontWeight: typography.h3.fontWeight,
          color: colors.text,
        },
        tabBarLabel: tabLabels[route.name],
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
        tabBarPosition: isDesktop ? 'left' : 'bottom',
        tabBar: isDesktop ? (props: BottomTabBarProps) => <Sidebar {...props} /> : undefined,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Checklist" component={ChecklistScreen} />
      <Tab.Screen name="Schedule" component={ScheduleScreen} />
      <Tab.Screen name="Routine" component={RoutineScreen} />
      <Tab.Screen name="Statistics" component={StatisticsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
