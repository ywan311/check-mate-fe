import { create } from 'zustand';
import type { ScheduleItem } from '../types';

interface ScheduleState {
  items: ScheduleItem[];
  getItemsByDate: (date: string) => ScheduleItem[];
  addItem: (item: Omit<ScheduleItem, 'id' | 'createdAt'>) => void;
  updateItem: (id: string, item: Partial<ScheduleItem>) => void;
  removeItem: (id: string) => void;
}

const generateId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

/** 일정 전역 상태. 날짜별 일정 CRUD, startTime 기준 정렬 */
export const useScheduleStore = create<ScheduleState>((set, get) => ({
  items: [],

  getItemsByDate: (date) => {
    return get()
      .items.filter((item) => item.date === date)
      .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || ''));
  },

  addItem: (item) => {
    set((state) => ({
      items: [
        ...state.items,
        {
          ...item,
          id: generateId(),
          createdAt: new Date().toISOString(),
        },
      ],
    }));
  },

  updateItem: (id, updates) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }));
  },

  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },
}));
