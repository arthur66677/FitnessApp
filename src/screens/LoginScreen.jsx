import React, { useState } from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View, Alert } from 'react-native';
import AppInput from '../components/ui/AppInput';
import AppButton from '../components/ui/AppButton';
import { colors } from '../constants/theme';
import { useWorkoutStore } from '../store/useWorkoutStore';
export default function LoginScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const login = useWorkoutStore(s => s.login); const register = useWorkoutStore(s => s.register);
  const submit = async () => {
    setError('');
    if (!email.includes('@') || password.length < 8 || (isRegister && !name.trim())) return setError('Введите корректную почту, пароль от 8 символов и имя для регистрации.');
    setBusy(true);
    try { if (isRegister) await register(name, email, password); else await login(email, password); }
    catch (e) { setError(e.message || 'Ошибка авторизации. Проверьте данные и настройки Appwrite.'); }
    finally { setBusy(false); }
  };
  return <SafeAreaView style={styles.page}><View style={styles.content}>
    <Text style={styles.logo}>FIT<Text style={{ color: colors.PRIMARY }}>NESS</Text></Text>
    <Text style={styles.heading}>{isRegister ? 'Создать аккаунт' : 'С возвращением!'}</Text>
    <Text style={styles.sub}>{isRegister ? 'Зарегистрируйтесь, чтобы сохранять тренировки' : 'Войдите, чтобы продолжить тренировки'}</Text>
    {isRegister && <AppInput label="Ваше имя" value={name} onChangeText={setName} placeholder="Имя" />}
    <AppInput label="Электронная почта" value={email} onChangeText={setEmail} placeholder="name@example.com" keyboardType="email-address" autoCapitalize="none" icon="✉" />
    <AppInput label="Пароль (минимум 8 символов)" value={password} onChangeText={setPassword} placeholder="Введите пароль" isPassword icon="🔒" error={error} />
    {busy ? <ActivityIndicator color={colors.PRIMARY} style={{ marginVertical: 12 }} /> : <AppButton title={isRegister ? 'Зарегистрироваться' : 'Войти'} onPress={submit} />}
    <Text onPress={() => { setIsRegister(v => !v); setError(''); }} style={styles.switch}>{isRegister ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Зарегистрироваться'}</Text>
    <Text style={styles.note}>Аккаунт и данные тренировок хранятся в вашем проекте Appwrite.</Text>
  </View></SafeAreaView>;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: colors.BACKGROUND, justifyContent: 'center', padding: 24 }, content: { width: '100%' }, logo: { fontSize: 24, fontWeight: '900', color: colors.TEXT, marginBottom: 42 }, heading: { fontSize: 28, fontWeight: '800', color: colors.TEXT }, sub: { color: colors.TEXT_MUTED, marginTop: 8, marginBottom: 28 }, switch: { color: colors.PRIMARY, textAlign: 'center', fontWeight: '700', marginTop: 20 }, note: { textAlign: 'center', color: colors.TEXT_MUTED, fontSize: 12, marginTop: 18 } });
