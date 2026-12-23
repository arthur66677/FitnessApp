import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../../constants/theme';
export default function AppInput({ label, value, onChangeText, placeholder, error, icon, isPassword, multiline, numberOfLines, ...props }) {
  const [focused, setFocused] = useState(false); const [visible, setVisible] = useState(false);
  return <View style={styles.wrap}><Text style={styles.label}>{label}</Text><View style={[styles.inputWrap, { borderColor: error ? colors.ERROR : focused ? colors.PRIMARY : colors.BORDER, minHeight: multiline ? 100 : 48 }]}>
    {icon ? <Text style={styles.icon}>{icon}</Text> : null}<TextInput {...props} value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#94A3B8" secureTextEntry={isPassword && !visible} multiline={multiline} numberOfLines={numberOfLines} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={[styles.input, multiline && { textAlignVertical: 'top' }]} />
    {isPassword ? <Text onPress={() => setVisible(!visible)} style={styles.eye}>{visible ? 'Скрыть' : 'Показать'}</Text> : null}</View>{error ? <Text style={styles.error}>{error}</Text> : null}</View>;
}
const styles = StyleSheet.create({ wrap: { marginBottom: 14 }, label: { color: colors.TEXT, fontSize: 13, fontWeight: '600', marginBottom: 7 }, inputWrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, backgroundColor: '#fff' }, input: { flex: 1, paddingVertical: 12, color: colors.TEXT, fontSize: 15 }, icon: { marginRight: 8 }, eye: { color: colors.PRIMARY, fontSize: 12 }, error: { color: colors.ERROR, fontSize: 12, marginTop: 4 } });
