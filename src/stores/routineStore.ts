import { create } from 'zustand';
import type { Routine } from '../types';

interface RoutineState {
  routines: Routine[];
  addRoutine: (name: string, items: { title: string }[]) => void;
  updateRoutine: (id: string, updates: Partial<Routine>) => void;
  removeRoutine: (id: string) => void;
  addRoutineItem: (routineId: string, title: string) => void;
  removeRoutineItem: (routineId: string, itemId: string) => void;
}

const generateId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);

/** 루틴 템플릿 전역 상태. 루틴 및 루틴 항목 CRUD */
export const useRoutineStore = create<RoutineState>((set, get) => ({
  routines: [],

  addRoutine: (name, items) => {
    const routineItems = items.map((item, index) => ({
      id: generateId(),
      title: item.title,
      order: index,
    }));

    set((state) => ({
      routines: [
        ...state.routines,
        {
          id: generateId(),
          name,
          items: routineItems,
          createdAt: new Date().toISOString(),
        },
      ],
    }));
  },

  updateRoutine: (id, updates) => {
    set((state) => ({
      routines: state.routines.map((r) => (r.id === id ? { ...r, ...updates } : r)),
    }));
  },

  removeRoutine: (id) => {
    set((state) => ({
      routines: state.routines.filter((r) => r.id !== id),
    }));
  },

  addRoutineItem: (routineId, title) => {
    const routine = get().routines.find((r) => r.id === routineId);
    if (!routine) return;

    const maxOrder = routine.items.length > 0 ? Math.max(...routine.items.map((i) => i.order)) : -1;
    const newItem = {
      id: generateId(),
      title,
      order: maxOrder + 1,
    };

    set((state) => ({
      routines: state.routines.map((r) =>
        r.id === routineId ? { ...r, items: [...r.items, newItem] } : r
      ),
    }));
  },

  removeRoutineItem: (routineId, itemId) => {
    set((state) => ({
      routines: state.routines.map((r) =>
        r.id === routineId ? { ...r, items: r.items.filter((i) => i.id !== itemId) } : r
      ),
    }));
  },
}));
