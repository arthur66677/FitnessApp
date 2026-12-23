import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
export default function AppCard({ children, onPress, style }) { const Box = onPress ? Pressable : View; return <Box onPress={onPress} style={[styles.card, style]}>{children}</Box>; }
const styles = StyleSheet.create({ card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#EEF2F6', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2 } });
