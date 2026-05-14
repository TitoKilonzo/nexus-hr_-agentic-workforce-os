import { databases, DATABASE_ID, COLLECTIONS } from './appwrite';
import { ID, Query } from 'appwrite';
import { Job, Employee, Candidate, OnboardingTask, ChatMessage } from '../types';

// Jobs
export const getJobs = async (): Promise<Job[]> => {
  try {
    const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.JOBS);
    return response.documents.map(doc => ({
      ...doc,
      id: doc.$id
    })) as unknown as Job[];
  } catch (error) {
    console.error('Error fetching jobs:', error);
    return [];
  }
};

export const createJob = async (job: Omit<Job, '$id' | '$createdAt' | '$updatedAt'>): Promise<Job | null> => {
  try {
    const response = await databases.createDocument(DATABASE_ID, COLLECTIONS.JOBS, ID.unique(), job);
    return {
      ...response,
      id: response.$id
    } as unknown as Job;
  } catch (error) {
    console.error('Error creating job:', error);
    return null;
  }
};

export const updateJob = async (id: string, job: Partial<Job>): Promise<Job | null> => {
  try {
    const { $id, $createdAt, $updatedAt, id, ...updateData } = job;
    const response = await databases.updateDocument(DATABASE_ID, COLLECTIONS.JOBS, id, updateData);
    return {
      ...response,
      id: response.$id
    } as unknown as Job;
  } catch (error) {
    console.error('Error updating job:', error);
    return null;
  }
};

export const deleteJob = async (id: string): Promise<boolean> => {
  try {
    await databases.deleteDocument(DATABASE_ID, COLLECTIONS.JOBS, id);
    return true;
  } catch (error) {
    console.error('Error deleting job:', error);
    return false;
  }
};

// Employees
export const getEmployees = async (): Promise<Employee[]> => {
  try {
    const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.EMPLOYEES);
    return response.documents.map(doc => ({
      ...doc,
      id: doc.$id
    })) as unknown as Employee[];
  } catch (error) {
    console.error('Error fetching employees:', error);
    return [];
  }
};

export const createEmployee = async (employee: Omit<Employee, '$id' | '$createdAt' | '$updatedAt'>): Promise<Employee | null> => {
  try {
    const response = await databases.createDocument(DATABASE_ID, COLLECTIONS.EMPLOYEES, ID.unique(), employee);
    return {
      ...response,
      id: response.$id
    } as unknown as Employee;
  } catch (error) {
    console.error('Error creating employee:', error);
    return null;
  }
};

export const updateEmployee = async (id: string, employee: Partial<Employee>): Promise<Employee | null> => {
  try {
    const { $id, $createdAt, $updatedAt, id, ...updateData } = employee;
    const response = await databases.updateDocument(DATABASE_ID, COLLECTIONS.EMPLOYEES, id, updateData);
    return {
      ...response,
      id: response.$id
    } as unknown as Employee;
  } catch (error) {
    console.error('Error updating employee:', error);
    return null;
  }
};

export const deleteEmployee = async (id: string): Promise<boolean> => {
  try {
    await databases.deleteDocument(DATABASE_ID, COLLECTIONS.EMPLOYEES, id);
    return true;
  } catch (error) {
    console.error('Error deleting employee:', error);
    return false;
  }
};

// Candidates
export const getCandidates = async (): Promise<Candidate[]> => {
  try {
    const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.CANDIDATES);
    return response.documents.map(doc => ({
      ...doc,
      id: doc.$id
    })) as unknown as Candidate[];
  } catch (error) {
    console.error('Error fetching candidates:', error);
    return [];
  }
};

export const createCandidate = async (candidate: Omit<Candidate, '$id' | '$createdAt' | '$updatedAt' | 'id'>): Promise<Candidate | null> => {
  try {
    const response = await databases.createDocument(DATABASE_ID, COLLECTIONS.CANDIDATES, ID.unique(), candidate);
    return {
      ...response,
      id: response.$id
    } as unknown as Candidate;
  } catch (error) {
    console.error('Error creating candidate:', error);
    return null;
  }
};

export const updateCandidate = async (id: string, candidate: Partial<Candidate>): Promise<Candidate | null> => {
  try {
    const { $id, $createdAt, $updatedAt, id, ...updateData } = candidate;
    const response = await databases.updateDocument(DATABASE_ID, COLLECTIONS.CANDIDATES, id, updateData);
    return {
      ...response,
      id: response.$id
    } as unknown as Candidate;
  } catch (error) {
    console.error('Error updating candidate:', error);
    return null;
  }
};

export const deleteCandidate = async (id: string): Promise<boolean> => {
  try {
    await databases.deleteDocument(DATABASE_ID, COLLECTIONS.CANDIDATES, id);
    return true;
  } catch (error) {
    console.error('Error deleting candidate:', error);
    return false;
  }
};

// Onboarding Tasks
export const getOnboardingTasks = async (): Promise<OnboardingTask[]> => {
  try {
    const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.ONBOARDING_TASKS);
    return response.documents.map(doc => ({
      ...doc,
      id: doc.$id
    })) as unknown as OnboardingTask[];
  } catch (error) {
    console.error('Error fetching onboarding tasks:', error);
    return [];
  }
};

export const createOnboardingTask = async (task: Omit<OnboardingTask, '$id' | '$createdAt' | '$updatedAt'>): Promise<OnboardingTask | null> => {
  try {
    const response = await databases.createDocument(DATABASE_ID, COLLECTIONS.ONBOARDING_TASKS, ID.unique(), task);
    return {
      ...response,
      id: response.$id
    } as unknown as OnboardingTask;
  } catch (error) {
    console.error('Error creating onboarding task:', error);
    return null;
  }
};

export const updateOnboardingTask = async (id: string, task: Partial<OnboardingTask>): Promise<OnboardingTask | null> => {
  try {
    const { $id, $createdAt, $updatedAt, id, ...updateData } = task;
    const response = await databases.updateDocument(DATABASE_ID, COLLECTIONS.ONBOARDING_TASKS, id, updateData);
    return {
      ...response,
      id: response.$id
    } as unknown as OnboardingTask;
  } catch (error) {
    console.error('Error updating onboarding task:', error);
    return null;
  }
};

export const deleteOnboardingTask = async (id: string): Promise<boolean> => {
  try {
    await databases.deleteDocument(DATABASE_ID, COLLECTIONS.ONBOARDING_TASKS, id);
    return true;
  } catch (error) {
    console.error('Error deleting onboarding task:', error);
    return false;
  }
};

// Chat Messages
export const getChatMessages = async (): Promise<ChatMessage[]> => {
  try {
    const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.CHAT_MESSAGES, [
      Query.orderAsc('$createdAt')
    ]);
    return response.documents.map(doc => ({
      ...doc,
      id: doc.$id,
      timestamp: new Date(doc.$createdAt)
    })) as unknown as ChatMessage[];
  } catch (error) {
    console.error('Error fetching chat messages:', error);
    return [];
  }
};

export const createChatMessage = async (message: Omit<ChatMessage, '$id' | '$createdAt' | '$updatedAt'>): Promise<ChatMessage | null> => {
  try {
    const response = await databases.createDocument(DATABASE_ID, COLLECTIONS.CHAT_MESSAGES, ID.unique(), {
      ...message,
      timestamp: message.timestamp.toISOString()
    });
    return {
      ...response,
      id: response.$id,
      timestamp: new Date(response.timestamp)
    } as unknown as ChatMessage;
  } catch (error) {
    console.error('Error creating chat message:', error);
    return null;
  }
};