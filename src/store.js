import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCounterStore = create(
  persist(
    (set) => ({
      count: 0, 

      incrementCount: () => set((state) => ({ 
        count: state.count < 100 ? state.count + 1 : state.count 
      })),

      decrementCount: () => set((state) => ({ 
        count: state.count > 0 ? state.count - 1 : state.count 
      })),

      resetCount: () => set({ count: 0 }),

      incrementByFive: () => set((state) => ({
        count: state.count + 5 <= 15 ? state.count + 5 : 15
      })),

      decrementByFive: () => set((state) => ({
        count: state.count - 5 >= 0 ? state.count - 5 : 0
      })),
    }),
    {
      name: 'counter-storage', 
    }
  )
);