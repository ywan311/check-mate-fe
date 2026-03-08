/** 로그인 사용자 정보 */
export interface User {
  id: string;
  email: string;
  nickname: string;
}

/** 체크리스트 한 줄 (날짜별) */
export interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
  order: number;
  date: string; // YYYY-MM-DD
  createdAt: string;
}

/** 일정 한 건 */
export interface ScheduleItem {
  id: string;
  title: string;
  description?: string;
  date: string; // YYYY-MM-DD
  startTime?: string; // HH:mm
  endTime?: string; // HH:mm
  createdAt: string;
}

/** 루틴 템플릿 (이름 + 항목 목록) */
export interface Routine {
  id: string;
  name: string;
  items: RoutineItem[];
  createdAt: string;
}

/** 루틴 안의 항목 하나 */
export interface RoutineItem {
  id: string;
  title: string;
  order: number;
}

/** 루트 스택 라우트 파라미터 */
export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  Signup: undefined;
  Main: undefined;
};

/** 메인 탭 라우트 파라미터 */
export type MainTabParamList = {
  Home: undefined;
  Checklist: undefined;
  Schedule: undefined;
  Routine: undefined;
  Statistics: undefined;
  Settings: undefined;
};
