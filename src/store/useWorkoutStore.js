import { create } from 'zustand';
import {
  getCurrentUser, registerUser, loginUser, logoutUser,
  listUserWorkouts, createWorkout, updateWorkoutDocument, deleteWorkoutDocument,
} from '../services/appwriteService';

export const useWorkoutStore = create((set, get) => ({
  workouts: [],
  user: { name: '', email: '', $id: null, isLoggedIn: false },
  loading: false,
  authLoading: true,
  error: null,
  apiExercises: [], apiLoading: false, apiError: null,
  initializeAuth: async () => {
    set({ authLoading: true });
    try {
      const user = await getCurrentUser();
      if (user) {
        set({ user: { name: user.name, email: user.email, $id: user.$id, isLoggedIn: true } });
        await get().loadWorkouts();
      }
    } catch (error) {
      set({ error: error.message || 'Не удалось проверить сессию Appwrite' });
    } finally { set({ authLoading: false }); }
  },
  login: async (email, password) => {
    set({ authLoading: true, error: null });
    try {
      const user = await loginUser(email, password);
      set({ user: { name: user.name, email: user.email, $id: user.$id, isLoggedIn: true } });
      await get().loadWorkouts();
    } catch (error) { set({ error: error.message || 'Не удалось войти' }); throw error; }
    finally { set({ authLoading: false }); }
  },
  register: async (name, email, password) => {
    set({ authLoading: true, error: null });
    try {
      const user = await registerUser(name, email, password);
      set({ user: { name: user.name, email: user.email, $id: user.$id, isLoggedIn: true }, workouts: [] });
      await get().loadWorkouts();
    } catch (error) { set({ error: error.message || 'Не удалось зарегистрироваться' }); throw error; }
    finally { set({ authLoading: false }); }
  },
  logout: async () => {
    await logoutUser();
    set({ user: { name: '', email: '', $id: null, isLoggedIn: false }, workouts: [], error: null });
  },
  loadWorkouts: async () => {
    const userId = get().user.$id;
    if (!userId) return [];
    set({ loading: true, error: null });
    try { const workouts = await listUserWorkouts(userId); set({ workouts }); return workouts; }
    catch (error) { set({ error: error.message || 'Не удалось загрузить тренировки' }); return []; }
    finally { set({ loading: false }); }
  },
  addWorkout: async workout => {
    const userId = get().user.$id;
    const created = await createWorkout({ ...workout, history: [{ status: workout.status || 'pending', date: new Date().toISOString().slice(0, 10), note: 'Создано' }] }, userId);
    set(state => ({ workouts: [created, ...state.workouts] }));
    return created;
  },
  updateWorkout: async (id, changes) => {
    const current = get().workouts.find(item => item.id === id);
    if (!current) return;
    const updated = await updateWorkoutDocument(id, current, changes, get().user.$id);
    set(state => ({ workouts: state.workouts.map(item => item.id === id ? updated : item) }));
  },
  deleteWorkout: async id => {
    await deleteWorkoutDocument(id);
    set(state => ({ workouts: state.workouts.filter(item => item.id !== id) }));
  },
}));
