import { create } from 'zustand';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  isOnboarded: boolean;
  setUser: (user: User | null) => void;
  setOnboarded: (value: boolean) => void;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, nickname: string) => Promise<void>;
  logout: () => void;
}

/** 인증 상태. 로그인/회원가입/온보딩 여부 (현재 mock, API 연동 예정) */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isOnboarded: false,

  setUser: (user) => set({ user }),

  setOnboarded: (isOnboarded) => set({ isOnboarded }),

  login: async (email, password) => {
    // TODO: API 연동
    set({
      user: {
        id: '1',
        email,
        nickname: email.split('@')[0],
      },
    });
  },

  signup: async (email, password, nickname) => {
    // TODO: API 연동
    set({
      user: {
        id: '1',
        email,
        nickname,
      },
    });
  },

  logout: () => set({ user: null }),
}));
