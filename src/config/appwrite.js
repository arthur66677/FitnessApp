import { Client, Account, TablesDB, ID, Query, Permission, Role } from 'react-native-appwrite';

// Appwrite Cloud project hosted in Frankfurt (FRA).
export const APPWRITE_ENDPOINT = 'https://fra.cloud.appwrite.io/v1';
export const APPWRITE_PROJECT_ID = '6b2d2a09001cae9dce37';
export const DATABASE_ID = 'fitness-db';
export const WORKOUTS_TABLE_ID = 'workouts';

const client = new Client()
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID)
  .setPlatform('com.fitnessapp.mobile');

export const account = new Account(client);
export const tablesDB = new TablesDB(client);
export { ID, Query, Permission, Role };
