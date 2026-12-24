import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import AppCard from '../components/ui/AppCard';
import AppButton from '../components/ui/AppButton';
import StatusBadge from '../components/ui/StatusBadge';
import AppModal from '../components/ui/AppModal';
import { colors } from '../constants/theme';
import { useWorkoutStore } from '../store/useWorkoutStore';

export default function WorkoutDetailScreen({ route, navigation }) {
  const storedItem = useWorkoutStore(s => s.workouts.find(w => w.id === route.params.id));
  const item = storedItem || route.params.exercise;
  const isExternal = Boolean(route.params.exercise?.isExternal);
  const update = useWorkoutStore(s => s.updateWorkout);
  const remove = useWorkoutStore(s => s.deleteWorkout);
  const [modal, setModal] = useState(false);

  if (!item) return <SafeAreaView style={styles.page}><Text>Тренировка не найдена</Text></SafeAreaView>;
  const changeStatus = async status => { try { await update(item.id, { status }); setModal(false); } catch (e) { Alert.alert('Ошибка', e.message || 'Не удалось обновить тренировку'); } };

  return <SafeAreaView style={styles.page}>
    <ScrollView contentContainerStyle={{ padding: 18 }}>
      <Text style={styles.title}>{item.title}</Text>
      {isExternal ? <Text style={styles.muted}>Упражнение из открытого внешнего каталога Free Exercise DB</Text> : <StatusBadge status={item.status} />}
      <AppCard><Text style={styles.heading}>Информация</Text>
        {[['Тип', item.type], ['Длительность', isExternal ? 'Не указана' : `${item.duration} минут`], ['Калории', isExternal ? 'Не указаны' : `${item.calories} ккал`], ['Уровень', item.level], ...(!isExternal ? [['Дата', item.date]] : [])].map(([k, v]) => <View key={k} style={styles.line}><Text style={styles.muted}>{k}</Text><Text style={styles.value}>{v}</Text></View>)}
      </AppCard>
      <AppCard><Text style={styles.heading}>Описание и инструкции</Text><Text style={styles.muted}>{item.description}</Text></AppCard>
      {isExternal ? <AppCard><Text style={styles.heading}>Характеристики упражнения</Text>
        {[['Оборудование', item.equipment], ['Основные мышцы', item.muscles], ['Тип усилия', item.force], ['Механика', item.mechanic]].map(([k, v]) => <View key={k} style={styles.line}><Text style={styles.muted}>{k}</Text><Text style={styles.value}>{v}</Text></View>)}
      </AppCard> : <>
        <AppCard><Text style={styles.heading}>Тренер и место</Text><Text style={styles.value}>{item.coach.name} · {item.coach.phone}</Text><Text style={styles.muted}>{item.location.address}</Text></AppCard>
        <AppCard><Text style={styles.heading}>История</Text>{(item.history || []).map((h, i) => <Text key={i} style={styles.muted}>• {h.date}: {h.note}</Text>)}</AppCard>
        <AppButton title="Изменить статус" onPress={() => setModal(true)} style={{ marginBottom: 10 }} />
        <AppButton title="Удалить тренировку" variant="danger" onPress={() => Alert.alert('Удалить тренировку?', 'Это действие нельзя отменить.', [{ text: 'Отмена', style: 'cancel' }, { text: 'Удалить', style: 'destructive', onPress: async () => { try { await remove(item.id); navigation.goBack(); } catch (e) { Alert.alert('Ошибка', e.message || 'Не удалось удалить тренировку'); } } }])} />
      </>}
    </ScrollView>
    {!isExternal && <AppModal visible={modal} onClose={() => setModal(false)} title="Новый статус">{[['pending', 'Ожидает'], ['in_progress', 'В процессе'], ['completed', 'Выполнено'], ['cancelled', 'Отменено']].map(([status, label]) => <Text key={status} onPress={() => changeStatus(status)} style={styles.option}>{label}</Text>)}</AppModal>}
  </SafeAreaView>;
}
const styles = StyleSheet.create({ page: { flex: 1, backgroundColor: colors.BACKGROUND }, title: { fontSize: 25, fontWeight: '800', color: colors.TEXT, marginBottom: 12 }, heading: { fontSize: 16, fontWeight: '700', color: colors.TEXT, marginBottom: 12 }, line: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderColor: '#F1F5F9', gap: 12 }, muted: { fontSize: 13, color: colors.TEXT_MUTED, marginTop: 6, flex: 1 }, value: { fontSize: 13, color: colors.TEXT, fontWeight: '600', flex: 1, textAlign: 'right' }, option: { paddingVertical: 14, fontSize: 15, color: colors.TEXT, borderBottomWidth: 1, borderColor: colors.BORDER } });
