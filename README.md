# Full-Stack Quiz Builder

A full-stack web application for creating, viewing, and managing custom quizzes. Built as a technical assessment using modern web technologies.

## 🚀 Tech Stack

**Frontend:**

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- React Hook Form
- React Query (TanStack)
- Axios

**Backend:**

- Node.js & Express
- TypeScript (executed via `tsx`)
- Prisma ORM
- SQLite (for easy setup and evaluation)

## 📁 Project Structure

\`\`\`text
quiz-builder/
├── backend/ # Express API
│ ├── prisma/ # Database schema and SQLite DB
│ ├── src/ # Controllers, Routes, and Server setup
│ └── package.json
├── frontend/ # Next.js Application
│ ├── app/ # Pages and Routing (Next.js App Router)
│ ├── components/ # Reusable UI components (Modals, etc.)
│ ├── services/ # API integration layer
│ └── package.json
└── README.md
\`\`\`

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18+)
- npm or yarn

### 1. Backend Setup

1. Navigate to the backend directory:
   \`\`\`bash
   cd backend
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Create a \`.env\` file in the \`backend\` directory and add your environment variables:
   \`\`\`env
   PORT=5000
   DATABASE_URL="file:./dev.db"
   \`\`\`
4. Initialize the database and run migrations:
   \`\`\`bash
   npx prisma migrate dev --name init
   npx prisma generate
   \`\`\`
5. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`
   _The backend will run on http://localhost:5000_

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   \`\`\`bash
   cd frontend
   \`\`\`
2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`
3. Start the Next.js development server:
   \`\`\`bash
   npm run dev
   \`\`\`
   _The frontend will run on http://localhost:3000_

## 🎮 How to use the app

1. Open \`http://localhost:3000\` in your browser.
2. Click **"+ Create Quiz"** to navigate to the builder.
3. Enter a quiz title and add your questions dynamically. You can choose between:
   - Text Input
   - True/False (Boolean)
   - Multiple Choice (Select)
4. Save the quiz. You will be redirected to the dashboard.
5. From the dashboard, you can click **"View / Play"** to see the quiz details and structure, or **"Delete"** to remove it from the database.
