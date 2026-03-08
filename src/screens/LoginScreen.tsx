import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Input, ScreenContainer } from '../components/common';
import { useAuthStore } from '../stores/authStore';
import type { RootStackParamList } from '../types';
import { styles } from './LoginScreen.styles';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

/** 로그인 화면. 이메일/비밀번호 입력 후 로그인 (현재 mock) */
export function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const login = useAuthStore((s) => s.login);

  const handleLogin = async () => {
    if (!email || !password) {
      setError('이메일과 비밀번호를 입력해주세요.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      // authStore 변경으로 RootNavigator가 Main 탭으로 전환
    } catch {
      setError('로그인에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scrollable keyboardAvoiding maxWidth={480}>
      <View style={styles.content}>
        <Text style={styles.title}>로그인</Text>
        <Text style={styles.subtitle}>Check Mate에 오신 것을 환영합니다</Text>

        <Input
          label="이메일"
          placeholder="email@example.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <Input
          label="비밀번호"
          placeholder="비밀번호를 입력하세요"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button title="로그인" onPress={handleLogin} loading={loading} style={styles.button} />

        <TouchableOpacity
          style={styles.signupLink}
          onPress={() => navigation.navigate('Signup')}
          activeOpacity={0.7}
        >
          <Text style={styles.signupText}>
            계정이 없으신가요? <Text style={styles.signupTextBold}>회원가입</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
