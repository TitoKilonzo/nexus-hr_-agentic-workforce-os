# Nexus HR - Agentic Workforce OS

<div align="center">
<img width="1200" height="475" alt="Nexus HR Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## Overview

Nexus HR is an autonomous AI-powered Human Resources Operating System that orchestrates the entire workforce lifecycle. Built with React, TypeScript, and Appwrite, it features intelligent candidate ranking, automated onboarding sequences, and real-time employee support through neural networks.

## Features

- **Autonomous Recruitment**: AI-powered candidate ranking and sourcing
- **Intelligent Onboarding**: Automated employee onboarding workflows
- **Employee Support**: AI-driven HR policy assistance
- **Real-time Analytics**: Live workforce metrics and insights
- **Secure Authentication**: Appwrite-powered user management
- **Database Integration**: Full CRUD operations with Appwrite

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Appwrite (Database, Authentication, Functions)
- **AI**: Google Gemini 3.0 for candidate analysis and HR support
- **Build Tool**: Vite

## Prerequisites

- Node.js 18+
- npm or yarn
- Appwrite Cloud account or self-hosted instance

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd nexus-hr_-agentic-workforce-os
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Appwrite

#### Option A: Appwrite Cloud (Recommended)

1. Go to [Appwrite Cloud](https://cloud.appwrite.io) and create an account
2. Create a new project
3. Note your Project ID from the project settings

#### Option B: Self-hosted Appwrite

Follow the [Appwrite installation guide](https://appwrite.io/docs/installation) for local setup.

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Appwrite Configuration
VITE_APPWRITE_ENDPOINT="https://cloud.appwrite.io/v1"
VITE_APPWRITE_PROJECT_ID="your-project-id-here"
VITE_APPWRITE_DATABASE_ID="hr-workforce-db"

# Gemini AI API Key (for AI features)
GEMINI_API_KEY="your-gemini-api-key-here"
```

### 5. Set Up Appwrite Database

#### Create Database
1. In your Appwrite console, go to Database
2. Create a new database with ID: `hr-workforce-db`

#### Create Collections

Create the following collections with these attributes:

**Jobs Collection** (`jobs`)
- `title` (string, required)
- `department` (string, required)
- `location` (string, required)
- `type` (string, required) - "Full-time", "Part-time", "Contract"
- `status` (string, required) - "Open", "Closed", "Draft"
- `description` (string, optional)

**Employees Collection** (`employees`)
- `name` (string, required)
- `role` (string, required)
- `department` (string, required)
- `email` (string, required)
- `status` (string, required) - "Active", "Onboarding", "Terminated"
- `hireDate` (string, optional)
- `manager` (string, optional)

**Candidates Collection** (`candidates`)
- `name` (string, required)
- `email` (string, required)
- `role` (string, required)
- `experience` (number, required)
- `skills` (string array, required)
- `summary` (string, optional)
- `rank` (number, optional) - 1-10 AI ranking score
- `status` (string, optional) - "New", "Reviewed", "Interviewed", "Rejected", "Hired"

**Onboarding Tasks Collection** (`onboarding_tasks`)
- `title` (string, required)
- `assignee` (string, required)
- `status` (string, required) - "Pending", "Completed", "In Progress"
- `dueDate` (string, required)
- `description` (string, optional)

**Chat Messages Collection** (`chat_messages`)
- `role` (string, required) - "user" or "assistant"
- `content` (string, required)
- `timestamp` (string, required)

### 6. Configure Authentication

In your Appwrite project settings:
1. Go to Authentication
2. Enable Email/Password authentication
3. Configure any additional auth methods if needed

### 7. Run the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Usage

### First Time Setup

1. **Demo Login**: Use the hidden demo credentials below for a quick preview without Appwrite setup.
   - Demo email: `architect@nexus-hr.org`
   - Demo password: `demo-password`
2. **Create an Account**: If you want real Appwrite-backed authentication, use the login screen to create your first admin account.
3. **Add Sample Data**: The app will work with empty collections, but you can add sample jobs and candidates.

### Key Workflows

#### Recruitment Pipeline
1. **Add Jobs**: Create job postings in the Recruitment view
2. **Import Candidates**: Manually add candidates or use resume parsing
3. **AI Ranking**: Use the "Compute AI Rankings" button to get AI-powered candidate scores
4. **Manage Candidates**: Edit, delete, or move candidates through the pipeline

#### Employee Management
1. **Onboarding**: Track employee onboarding progress
2. **Support**: Use AI-powered HR policy assistance
3. **Analytics**: Monitor workforce metrics on the dashboard

#### System Administration
- View system architecture and AI agent status
- Configure HR policies and automation rules
- Monitor API integrations and system health

## API Integration

The app integrates with:
- **Google Gemini AI**: For resume analysis, candidate ranking, and HR policy responses
- **Appwrite**: For database operations, authentication, and real-time updates

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run TypeScript checks
```

### Project Structure

```
src/
├── components/          # React components
│   ├── DashboardView.tsx
│   ├── RecruitmentView.tsx
│   ├── OnboardingView.tsx
│   ├── SupportView.tsx
│   ├── ArchitectureView.tsx
│   └── LoginView.tsx
├── services/            # External service integrations
│   ├── appwrite.ts      # Appwrite configuration
│   ├── database.ts      # Database operations
│   └── aiService.ts     # AI integrations
├── constants.ts         # Mock data (for development)
├── types.ts            # TypeScript type definitions
└── main.tsx           # Application entry point
```

## Security

- **Authentication**: Secure user authentication via Appwrite
- **Data Encryption**: All data encrypted at rest and in transit
- **Access Control**: Role-based permissions for different user types
- **Audit Logging**: Comprehensive logging of all system activities

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation in the `/docs` folder
- Contact the development team

---

**Built with ❤️ for the future of HR automation**
