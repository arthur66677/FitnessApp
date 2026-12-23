import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';
import { colors } from '../constants/theme';
import { useWorkoutStore } from '../store/useWorkoutStore';
export default function LoginScreen() {
  const [email, setEmail] = useState('student@example.com'); const [password, setPassword] = useState('123456'); const [error, setError] = useState(''); const login = useWorkoutStore(s => s.login);
  return <SafeAreaView style={styles.page}><View style={styles.content}><Text style={styles.logo}>FIT<Text style={{ color: colors.PRIMARY }}>NESS</Text></Text><Text style={styles.heading}>С возвращением!</Text><Text style={styles.sub}>Войдите, чтобы продолжить тренировки</Text><AppInput label="Электронная почта" value={email} onChangeText={setEmail} placeholder="name@example.com" keyboardType="email-address" icon="✉"/><AppInput label="Пароль" value={password} onChangeText={setPassword} placeholder="Введите пароль" isPassword icon="🔒" error={error}/><AppButton title="Войти" onPress={() => { if (!email.includes('@') || password.length < 4) return setError('Проверьте почту и пароль'); setError(''); login(email); }} /><Text style={styles.note}>Демо: student@example.com / 123456</Text></View></SafeAreaView>;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: colors.BACKGROUND, justifyContent: 'center', padding: 24 }, content: { width: '100%' }, logo: { fontSize: 24, fontWeight: '900', color: colors.TEXT, marginBottom: 42 }, heading: { fontSize: 28, fontWeight: '800', color: colors.TEXT }, sub: { color: colors.TEXT_MUTED, marginTop: 8, marginBottom: 28 }, note: { textAlign: 'center', color: colors.TEXT_MUTED, fontSize: 12, marginTop: 18 } });
