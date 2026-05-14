import { Client, Databases, Account, Functions } from 'appwrite';

const client = new Client();

client
  .setEndpoint(process.env.VITE_APPWRITE_ENDPOINT || 'https://cloud.appwrite.io/v1')
  .setProject(process.env.VITE_APPWRITE_PROJECT_ID || '');

export const databases = new Databases(client);
export const account = new Account(client);
export const functions = new Functions(client);

export const DATABASE_ID = process.env.VITE_APPWRITE_DATABASE_ID || 'hr-workforce-db';
export const COLLECTIONS = {
  JOBS: 'jobs',
  EMPLOYEES: 'employees',
  CANDIDATES: 'candidates',
  ONBOARDING_TASKS: 'onboarding_tasks',
  CHAT_MESSAGES: 'chat_messages'
};

export default client;