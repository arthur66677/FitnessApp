const EXERCISES_URL = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/dist/exercises.json';

// Бесплатный открытый каталог упражнений, не требующий API-ключа.
export async function getExercises() {
  const response = await fetch(EXERCISES_URL);
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Сервер вернул данные в неизвестном формате');
  }

  return data.slice(0, 12).map((exercise, index) => ({
    id: `api-${exercise.id || index}`,
    title: exercise.name || 'Упражнение без названия',
    type: exercise.category || 'Фитнес',
    duration: 10,
    calories: 0,
    level: exercise.level || 'Не указан',
    description: Array.isArray(exercise.instructions)
      ? exercise.instructions.join('\\n\\n')
      : 'Описание упражнения отсутствует.',
    equipment: exercise.equipment || 'Не требуется',
    muscles: [...(exercise.primaryMuscles || []), ...(exercise.secondaryMuscles || [])].join(', ') || 'Не указаны',
    force: exercise.force || 'Не указано',
    mechanic: exercise.mechanic || 'Не указана',
    isExternal: true,
  }));
}
