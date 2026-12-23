import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { initialWorkouts } from '../data/workouts';

export const useWorkoutStore = create(persist((set, get) => ({
  workouts: initialWorkouts,
  user: { name: 'Александр', email: 'student@example.com', isLoggedIn: false },
  loading: false,
  login: (email) => set({ user: { name: email?.split('@')[0] || 'Спортсмен', email, isLoggedIn: true } }),
  logout: () => set({ user: { name: '', email: '', isLoggedIn: false } }),
  loadWorkouts: async () => { set({ loading: true }); await new Promise(resolve => setTimeout(resolve, 600)); set({ loading: false }); return get().workouts; },
  addWorkout: (workout) => set(state => ({ workouts: [{ ...workout, id: String(Date.now()), history: [{ status: workout.status || 'pending', date: new Date().toISOString().slice(0, 10), note: 'Создано' }] }, ...state.workouts] })),
  updateWorkout: (id, changes) => set(state => ({ workouts: state.workouts.map(item => item.id === id ? { ...item, ...changes, history: changes.status && changes.status !== item.status ? [...(item.history || []), { status: changes.status, date: new Date().toISOString().slice(0, 10), note: 'Статус изменён' }] : item.history } : item) })),
  deleteWorkout: (id) => set(state => ({ workouts: state.workouts.filter(item => item.id !== id) })),
}), { name: 'fitness-workouts', storage: createJSONStorage(() => AsyncStorage) }));
