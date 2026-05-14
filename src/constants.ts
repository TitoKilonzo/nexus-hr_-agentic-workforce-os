import { Job, Employee, OnboardingTask } from './types';
import { Candidate } from './services/aiService';

export const MOCK_JOBS: Job[] = [
  { id: '1', title: 'Senior Software Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time', status: 'Open' },
  { id: '2', title: 'Product Manager', department: 'Product', location: 'Austin, TX', type: 'Full-time', status: 'Open' },
  { id: '3', title: 'UX Designer', department: 'Design', location: 'San Francisco, CA', type: 'Contract', status: 'Closed' },
];

export const MOCK_CANDIDATES: Candidate[] = [
  { id: '101', name: 'Alice Johnson', email: 'alice.j@example.com', role: 'Software Engineer', experience: 5, skills: ['React', 'Node.js', 'PostgreSQL'] },
  { id: '102', name: 'Bob Smith', email: 'bob.s@example.com', role: 'Frontend Developer', experience: 3, skills: ['Vue', 'JavaScript', 'CSS'] },
  { id: '103', name: 'Charlie Davis', email: 'charlie.d@example.com', role: 'Backend Dev', experience: 8, skills: ['Python', 'Django', 'AWS', 'Redis'] },
];

export const MOCK_EMPLOYEES: Employee[] = [
  { id: 'e1', name: 'Sarah Miller', role: 'HR Manager', department: 'Human Resources', email: 'sarah.m@company.com', status: 'Active' },
  { id: 'e2', name: 'David Wilson', role: 'DevOps Engineer', department: 'Engineering', email: 'david.w@company.com', status: 'Active' },
  { id: 'e3', name: 'Elena Rodriguez', role: 'Marketing Specialist', department: 'Marketing', email: 'elena.r@company.com', status: 'Onboarding' },
];

export const MOCK_ONBOARDING: OnboardingTask[] = [
  { id: 't1', title: 'Sign NDAs & Compliance Docs', assignee: 'Elena Rodriguez', status: 'Completed', dueDate: '2024-05-10' },
  { id: 't2', title: 'Setup GitHub & AWS Access', assignee: 'Elena Rodriguez', status: 'In Progress', dueDate: '2024-05-12' },
  { id: 't3', title: 'Introary call with Team', assignee: 'Elena Rodriguez', status: 'Pending', dueDate: '2024-05-15' },
];

export const HR_POLICY_CONTEXT = `
Nexus HR Company Policy Handbook:
1. PTO: Employees get 20 days of paid time off per year. Unlimited sick leave as long as a doctor's note is provided for more than 3 consecutive days.
2. Benefits: Full health, dental, and vision insurance starting day 1. 401k matching up to 4%.
3. Remote Work: We follow a hybrid model - 2 days in office (Tue/Thu), 3 days remote.
4. Professional Development: $2000 annual budget for courses, conferences, and books.
5. Office Hours: Standard hours are 9 AM to 5 PM, but flexible shifts can be discussed with managers.
`;
