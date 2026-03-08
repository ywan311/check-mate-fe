import { create } from 'zustand';
import type { ChecklistItem } from '../types';

interface ChecklistState {
  items: ChecklistItem[];
  getItemsByDate: (date: string) => ChecklistItem[];
  addItem: (date: string, title: string) => void;
  toggleItem: (id: string) => void;
  updateItem: (id: string, title: string) => void;
  removeItem: (id: string) => void;
}

const generateId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

/** 체크리스트 전역 상태. 날짜별 항목 CRUD */
export const useChecklistStore = create<ChecklistState>((set, get) => ({
  items: [],

  /** 해당 날짜(YYYY-MM-DD) 항목만 order 순으로 반환 */
  getItemsByDate: (date) => {
    return get()
      .items.filter((item) => item.date === date)
      .sort((a, b) => a.order - b.order);
  },

  addItem: (date, title) => {
    const items = get().items.filter((i) => i.date === date);
    const maxOrder = items.length > 0 ? Math.max(...items.map((i) => i.order)) : -1;

    set((state) => ({
      items: [
        ...state.items,
        {
          id: generateId(),
          title,
          completed: false,
          order: maxOrder + 1,
          date,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
  },

  toggleItem: (id) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      ),
    }));
  },

  updateItem: (id, title) => {
    set((state) => ({
      items: state.items.map((item) => (item.id === id ? { ...item, title } : item)),
    }));
  },

  removeItem: (id) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    }));
  },
}));
