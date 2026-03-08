import React from 'react';
import { View, Text } from 'react-native';
import { Button, ScreenContainer } from '../components/common';
import { useAuthStore } from '../stores/authStore';
import { styles } from './OnboardingScreen.styles';

/** 앱 최초 실행 시 보여주는 온보딩. 시작하기 시 로그인으로 전환 */
export function OnboardingScreen() {
  const setOnboarded = useAuthStore((s) => s.setOnboarded);

  const handleGetStarted = () => {
    setOnboarded(true);
    // authStore 변경으로 RootNavigator가 Login 화면으로 전환
  };

  return (
    <ScreenContainer padding maxWidth={600}>
      <View style={styles.content}>
        <Text style={styles.title}>Check Mate</Text>
        <Text style={styles.subtitle}>
          간단한 일정 관리와{'\n'}하루 체크리스트로{'\n'}생산적인 하루를 보내세요
        </Text>
        <View style={styles.buttonContainer}>
          <Button title="시작하기" onPress={handleGetStarted} size="lg" />
        </View>
      </View>
    </ScreenContainer>
  );
}
