import React from 'react';
import { Text, View } from 'react-native';
const config = { pending: ['Ожидает', '#FEF3C7', '#92400E'], in_progress: ['В процессе', '#DBEAFE', '#1D4ED8'], completed: ['Выполнено', '#DCFCE7', '#166534'], cancelled: ['Отменено', '#FEE2E2', '#991B1B'] };
export const getStatusConfig = status => config[status] || config.pending;
export default function StatusBadge({ status }) { const [label, bg, color] = getStatusConfig(status); return <View style={{ backgroundColor: bg, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 30, alignSelf: 'flex-start' }}><Text style={{ color, fontSize: 11, fontWeight: '700' }}>{label}</Text></View>; }
