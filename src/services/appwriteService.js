import {
  account,
  tablesDB,
  DATABASE_ID,
  WORKOUTS_TABLE_ID,
  ID,
  Query,
  Permission,
  Role,
} from '../config/appwrite';

const tableReadyError = 'Не найдена база fitness-db или таблица workouts. Проверьте Database ID и Table ID в Appwrite.';

function safeJson(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function mapWorkout(row) {
  return {
    id: row.$id,
    title: row.title,
    type: row.type,
    duration: row.duration,
    calories: row.calories,
    level: row.level,
    date: row.date,
    description: row.description || '',
    status: row.status || 'pending',
    coach: {
      name: row.coachName || 'Мой тренер',
      phone: row.coachPhone || 'Не указан',
    },
    location: { address: row.locationAddress || 'Не указано' },
    history: safeJson(row.historyJson, []),
  };
}

function rowData(workout, userId) {
  return {
    userId,
    title: String(workout.title || '').slice(0, 120),
    type: String(workout.type || 'Фитнес').slice(0, 60),
    duration: Math.max(0, Math.round(Number(workout.duration) || 0)),
    calories: Math.max(0, Math.round(Number(workout.calories) || 0)),
    level: String(workout.level || 'Средний').slice(0, 40),
    date: String(workout.date || new Date().toISOString().slice(0, 10)).slice(0, 20),
    description: String(workout.description || '').slice(0, 2000),
    status: String(workout.status || 'pending').slice(0, 30),
    coachName: String(workout.coach?.name || 'Мой тренер').slice(0, 100),
    coachPhone: String(workout.coach?.phone || 'Не указан').slice(0, 40),
    locationAddress: String(workout.location?.address || 'Не указано').slice(0, 200),
    historyJson: JSON.stringify(workout.history || []).slice(0, 5000),
  };
}

function throwReadable(error) {
  if (error?.code === 404) throw new Error(tableReadyError);
  if (error?.code === 401) throw new Error('Сессия Appwrite истекла. Войдите в аккаунт ещё раз.');
  if (error?.code === 403) throw new Error('Недостаточно прав Appwrite. Проверьте разрешение Users → Create и Row level security.');
  throw error;
}

export async function getCurrentUser() {
  try {
    return await account.get();
  } catch (error) {
    // A missing session is expected when the app is opened before sign-in.
    if (error?.code === 401) return null;
    throw error;
  }
}

export async function registerUser(name, email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  await account.create({ userId: ID.unique(), email: normalizedEmail, password, name: name.trim() });
  await account.createEmailPasswordSession({ email: normalizedEmail, password });
  return account.get();
}

export async function loginUser(email, password) {
  await account.createEmailPasswordSession({ email: email.trim().toLowerCase(), password });
  return account.get();
}

export async function logoutUser() {
  try {
    await account.deleteSession({ sessionId: 'current' });
  } catch (error) {
    if (error?.code !== 401) throw error;
  }
}

export async function listUserWorkouts(userId) {
  try {
    const result = await tablesDB.listRows({
      databaseId: DATABASE_ID,
      tableId: WORKOUTS_TABLE_ID,
      queries: [Query.equal('userId', [userId]), Query.limit(100)],
    });
    return result.rows.map(mapWorkout);
  } catch (error) {
    return throwReadable(error);
  }
}

export async function createWorkout(workout, userId) {
  const data = rowData(workout, userId);
  try {
    const row = await tablesDB.createRow({
      databaseId: DATABASE_ID,
      tableId: WORKOUTS_TABLE_ID,
      rowId: ID.unique(),
      data,
      permissions: [
        Permission.read(Role.user(userId)),
        Permission.update(Role.user(userId)),
        Permission.delete(Role.user(userId)),
      ],
    });
    return mapWorkout(row);
  } catch (error) {
    return throwReadable(error);
  }
}

export async function updateWorkoutDocument(id, current, changes, userId) {
  const merged = {
    ...current,
    ...changes,
    history: changes.status && changes.status !== current.status
      ? [...(current.history || []), {
          status: changes.status,
          date: new Date().toISOString().slice(0, 10),
          note: 'Статус изменён',
        }]
      : (current.history || []),
  };
  try {
    const row = await tablesDB.updateRow({
      databaseId: DATABASE_ID,
      tableId: WORKOUTS_TABLE_ID,
      rowId: id,
      data: rowData(merged, userId),
    });
    return mapWorkout(row);
  } catch (error) {
    return throwReadable(error);
  }
}

export async function deleteWorkoutDocument(id) {
  try {
    await tablesDB.deleteRow({
      databaseId: DATABASE_ID,
      tableId: WORKOUTS_TABLE_ID,
      rowId: id,
    });
  } catch (error) {
    return throwReadable(error);
  }
}
