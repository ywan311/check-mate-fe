import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button, Input, ScreenContainer } from '../components/common';
import { useAuthStore } from '../stores/authStore';
import type { RootStackParamList } from '../types';
import { styles } from './SignupScreen.styles';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Signup'>;
};

/** 회원가입 화면. 닉네임/이메일/비밀번호 입력 (현재 mock) */
export function SignupScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const signup = useAuthStore((s) => s.signup);

  const handleSignup = async () => {
    if (!email || !password || !nickname) {
      setError('모든 필드를 입력해주세요.');
      return;
    }
    if (password.length < 6) {
      setError('비밀번호는 6자 이상이어야 합니다.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await signup(email, password, nickname);
      // authStore 변경으로 RootNavigator가 Main 탭으로 전환
    } catch {
      setError('회원가입에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scrollable keyboardAvoiding maxWidth={480}>
      <View style={styles.content}>
        <Text style={styles.title}>회원가입</Text>
        <Text style={styles.subtitle}>새 계정을 만들어 시작하세요</Text>

        <Input
          label="닉네임"
          placeholder="닉네임을 입력하세요"
          value={nickname}
          onChangeText={setNickname}
        />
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
          placeholder="6자 이상 입력하세요"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button title="가입하기" onPress={handleSignup} loading={loading} style={styles.button} />

        <TouchableOpacity
          style={styles.loginLink}
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
        >
          <Text style={styles.loginText}>
            이미 계정이 있으신가요? <Text style={styles.loginTextBold}>로그인</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
