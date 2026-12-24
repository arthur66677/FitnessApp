import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabNavigator from './MainTabNavigator';
import LoginScreen from '../screens/LoginScreen';
import WorkoutDetailScreen from '../screens/WorkoutDetailScreen';
import AddWorkoutScreen from '../screens/AddWorkoutScreen';
import { colors } from '../constants/theme';
import { useWorkoutStore } from '../store/useWorkoutStore';
const Stack = createNativeStackNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: colors.BACKGROUND, card: '#fff', primary: colors.PRIMARY, text: colors.TEXT, border: colors.BORDER } };
export default function RootNavigator() {
  const loggedIn = useWorkoutStore(s => s.user.isLoggedIn);
  const authLoading = useWorkoutStore(s => s.authLoading);
  const initializeAuth = useWorkoutStore(s => s.initializeAuth);
  useEffect(() => { initializeAuth(); }, []);
  if (authLoading) return <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.BACKGROUND }}><ActivityIndicator size="large" color={colors.PRIMARY} /></View>;
  return <NavigationContainer theme={theme}><Stack.Navigator screenOptions={{ headerTintColor: colors.PRIMARY, headerTitleStyle: { fontWeight: '700' }, headerShadowVisible: false, contentStyle: { backgroundColor: colors.BACKGROUND }, animation: 'slide_from_right' }}>
    {!loggedIn ? <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} /> : <>
      <Stack.Screen name="Main" component={MainTabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="WorkoutDetail" component={WorkoutDetailScreen} options={{ title: 'Детали тренировки' }} />
      <Stack.Screen name="AddWorkout" component={AddWorkoutScreen} options={{ title: 'Создать тренировку', presentation: 'modal' }} />
    </>}
  </Stack.Navigator></NavigationContainer>;
}
