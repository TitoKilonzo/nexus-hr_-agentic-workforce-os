export interface Job {
  $id?: string;
  $createdAt?: string;
  $updatedAt?: string;
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  status: 'Open' | 'Closed' | 'Draft';
  description?: string;
}

export interface OnboardingTask {
  $id?: string;
  $createdAt?: string;
  $updatedAt?: string;
  id: string;
  title: string;
  assignee: string;
  status: 'Pending' | 'Completed' | 'In Progress';
  dueDate: string;
  description?: string;
}

export interface Employee {
  $id?: string;
  $createdAt?: string;
  $updatedAt?: string;
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  status: 'Active' | 'Onboarding' | 'Terminated';
  hireDate?: string;
  manager?: string;
}

export interface Candidate {
  $id?: string;
  $createdAt?: string;
  $updatedAt?: string;
  id: string;
  name: string;
  email: string;
  role: string;
  experience: number;
  skills: string[];
  summary?: string;
  rank?: number;
  status?: 'New' | 'Reviewed' | 'Interviewed' | 'Rejected' | 'Hired';
}

export interface ChatMessage {
  $id?: string;
  $createdAt?: string;
  $updatedAt?: string;
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
