# FitnessApp — задание «День 7» (Appwrite TablesDB)

Приложение подключается к Appwrite Cloud в регионе Frankfurt (FRA). В проекте используется **TablesDB**: база данных содержит таблицу `workouts`, а приложение работает со строками через `TablesDB` (`createRow`, `listRows`, `updateRow`, `deleteRow`).

## 1. Настройки проекта

Уже прописаны в `src/config/appwrite.js`:

- Endpoint: `https://fra.cloud.appwrite.io/v1`
- Project ID: `6b2d2a09001cae9dce37`
- Database ID: `fitness-db`
- Table ID: `workouts`
- Android package: `com.fitnessapp.mobile`

## 2. Структура таблицы `workouts`

В Appwrite Console откройте **Databases → Fitness Database → WorkOuts → Columns**. Должны быть следующие колонки:

| Key | Type | Size | Required |
|---|---|---:|---|
| `userId` | String / Varchar | 36 | Yes |
| `title` | String / Varchar | 120 | Yes |
| `type` | String / Varchar | 60 | Yes |
| `duration` | Integer | — | Yes |
| `calories` | Integer | — | Yes |
| `level` | String / Varchar | 40 | Yes |
| `date` | String / Varchar | 20 | Yes |
| `description` | String / Varchar | 2000 | No |
| `status` | String / Varchar | 30 | Yes |
| `coachName` | String / Varchar | 100 | No |
| `coachPhone` | String / Varchar | 40 | No |
| `locationAddress` | String / Varchar | 200 | No |
| `historyJson` | String / Varchar | 5000 | No |

Важно: имена колонок должны совпадать посимвольно, включая регистр. Если в интерфейсе Appwrite таблица отображается как `WorkOuts`, это нормально — код использует её ID `workouts`.

## 3. Индекс

Вкладка **Indexes → Create index**:

- Key: `userId_idx`
- Type: `Key`
- Column: `userId`
- Order: `ASC`

Дождитесь статуса `Available`.

## 4. Права доступа таблицы

Откройте **WorkOuts → Security**:

1. В блоке Permissions добавьте роль **Users** с разрешением **Create**. Это необходимо, чтобы вошедший пользователь мог создавать строки.
2. Включите **Row level security (RLS)** и нажмите Update.
3. Код приложения назначает каждой созданной строке разрешения `Read`, `Update` и `Delete` только для её владельца (`Role.user(userId)`). Поэтому не добавляйте `Read`, `Update` или `Delete` для роли `Users` на уровне всей таблицы, если хотите изолировать данные пользователей.

## 5. Авторизация и Android-платформа

- В Appwrite **Auth → Settings** включите **Email/Password**.
- В проекте должна быть добавлена Android-платформа с package name `com.fitnessapp.mobile`.
- API key в мобильном приложении не нужен. Не добавляйте секретный API key в исходники или `.env`, который попадёт в клиентскую сборку.

## 6. Установка и запуск

В терминале из папки `FitnessApp` выполните:

```bash
npm install
npx expo start
```

Откройте приложение через Expo Go или Android Emulator. Создайте аккаунт, затем добавьте тренировку. Она должна появиться в **WorkOuts → Rows** в Appwrite Console. Проверьте также редактирование статуса и удаление.

Если ранее установленный `package-lock.json` не соответствует `package.json`, команда `npm install` обновит lock-файл. Не используйте `npm ci` до этого обновления.

## 7. Что реализовано

- Регистрация, вход, восстановление сессии и выход через Appwrite Account.
- Чтение строк пользователя с фильтром `userId`.
- Создание, обновление и удаление тренировок через Appwrite TablesDB.
- Row-level permissions для чтения, изменения и удаления своих строк.
- Состояния загрузки и обработка ошибок.
