import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../../constants/theme';
export default function AppButton({ title, onPress, variant = 'primary', size = 'md', loading = false, disabled = false, leftIcon, style }) {
  const bg = { primary: colors.PRIMARY, secondary: '#CCFBF1', outline: 'transparent', danger: colors.ERROR }[variant];
  const fg = variant === 'primary' || variant === 'danger' ? '#fff' : colors.PRIMARY_DARK;
  return <Pressable onPress={onPress} disabled={disabled || loading} style={({ pressed }) => [styles.button, { backgroundColor: bg, borderColor: variant === 'outline' ? colors.PRIMARY : bg, paddingVertical: size === 'sm' ? 9 : size === 'lg' ? 16 : 13, opacity: disabled ? 0.5 : pressed ? 0.8 : 1 }, style]}>
    {loading ? <ActivityIndicator color={fg} /> : <Text style={[styles.text, { color: fg }]}>{leftIcon ? `${leftIcon}  ` : ''}{title}</Text>}
  </Pressable>;
}
const styles = StyleSheet.create({ button: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 18, alignItems: 'center', justifyContent: 'center' }, text: { fontSize: 15, fontWeight: '600' } });
