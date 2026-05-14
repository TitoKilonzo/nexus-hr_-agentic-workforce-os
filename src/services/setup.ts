import { databases, DATABASE_ID, COLLECTIONS } from './appwrite';
import { ID } from 'appwrite';

export const initializeSampleData = async () => {
  try {
    console.log('Initializing sample data...');

    // Sample Jobs
    const sampleJobs = [
      {
        title: 'Senior Software Engineer',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        status: 'Open',
        description: 'Lead development of our core platform using React, Node.js, and cloud technologies.'
      },
      {
        title: 'Product Manager',
        department: 'Product',
        location: 'Austin, TX',
        type: 'Full-time',
        status: 'Open',
        description: 'Drive product strategy and roadmap for our HR automation platform.'
      },
      {
        title: 'UX Designer',
        department: 'Design',
        location: 'San Francisco, CA',
        type: 'Contract',
        status: 'Closed',
        description: 'Design intuitive user experiences for our workforce management tools.'
      }
    ];

    for (const job of sampleJobs) {
      await databases.createDocument(DATABASE_ID, COLLECTIONS.JOBS, ID.unique(), job);
    }

    // Sample Candidates
    const sampleCandidates = [
      {
        name: 'Alice Johnson',
        email: 'alice.j@example.com',
        role: 'Software Engineer',
        experience: 5,
        skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
        status: 'New'
      },
      {
        name: 'Bob Smith',
        email: 'bob.s@example.com',
        role: 'Frontend Developer',
        experience: 3,
        skills: ['Vue', 'JavaScript', 'CSS', 'TypeScript'],
        status: 'Reviewed'
      },
      {
        name: 'Charlie Davis',
        email: 'charlie.d@example.com',
        role: 'Backend Developer',
        experience: 8,
        skills: ['Python', 'Django', 'AWS', 'Redis', 'PostgreSQL'],
        status: 'Interviewed'
      }
    ];

    for (const candidate of sampleCandidates) {
      await databases.createDocument(DATABASE_ID, COLLECTIONS.CANDIDATES, ID.unique(), candidate);
    }

    // Sample Employees
    const sampleEmployees = [
      {
        name: 'Sarah Miller',
        role: 'HR Manager',
        department: 'Human Resources',
        email: 'sarah.m@company.com',
        status: 'Active',
        hireDate: '2023-01-15'
      },
      {
        name: 'David Wilson',
        role: 'DevOps Engineer',
        department: 'Engineering',
        email: 'david.w@company.com',
        status: 'Active',
        hireDate: '2022-08-20'
      },
      {
        name: 'Elena Rodriguez',
        role: 'Marketing Specialist',
        department: 'Marketing',
        email: 'elena.r@company.com',
        status: 'Onboarding',
        hireDate: '2024-12-01'
      }
    ];

    for (const employee of sampleEmployees) {
      await databases.createDocument(DATABASE_ID, COLLECTIONS.EMPLOYEES, ID.unique(), employee);
    }

    // Sample Onboarding Tasks
    const sampleTasks = [
      {
        title: 'Sign NDAs & Compliance Docs',
        assignee: 'Elena Rodriguez',
        status: 'Completed',
        dueDate: '2024-12-05',
        description: 'Complete all legal documentation and compliance forms.'
      },
      {
        title: 'Setup GitHub & AWS Access',
        assignee: 'Elena Rodriguez',
        status: 'In Progress',
        dueDate: '2024-12-10',
        description: 'Configure development environment access and permissions.'
      },
      {
        title: 'Introductory call with Team',
        assignee: 'Elena Rodriguez',
        status: 'Pending',
        dueDate: '2024-12-15',
        description: 'Welcome meeting with department team members.'
      }
    ];

    for (const task of sampleTasks) {
      await databases.createDocument(DATABASE_ID, COLLECTIONS.ONBOARDING_TASKS, ID.unique(), task);
    }

    console.log('Sample data initialized successfully!');
  } catch (error) {
    console.error('Error initializing sample data:', error);
  }
};