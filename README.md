# Todo List App - Setup & Deployment Guide

A simple, modern todo list application built with Next.js and Supabase. This guide will walk you through setting up the project locally, configuring Supabase, and deploying to Vercel.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Setup](#local-setup)
3. [Supabase Setup](#supabase-setup)
4. [Environment Variables](#environment-variables)
5. [Running the Application](#running-the-application)
6. [Deploying to Vercel](#deploying-to-vercel)

## Prerequisites

Before you begin, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (version 18 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- A [Supabase](https://supabase.com/) account (free tier is sufficient)
- A [GitHub](https://github.com/) account (for deploying to Vercel)
- A [Vercel](https://vercel.com/) account (free tier is sufficient)

## Local Setup

### Step 1: Clone or Download the Project

If you have the project in a Git repository:

```bash
git clone <your-repository-url>
cd vibe-coding
```

If you have the project files locally, navigate to the project directory:

```bash
cd vibe-coding
```

### Step 2: Install Dependencies

Install all required packages:

```bash
npm install
```

This will install:
- Next.js (React framework)
- React and React DOM
- Supabase client library
- ESLint (for code linting)

### Step 3: Verify Installation

Check that everything is installed correctly:

```bash
npm list --depth=0
```

You should see all the dependencies listed without errors.

## Supabase Setup

### Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click **"New Project"**
4. Fill in the project details:
   - **Name**: Choose a name for your project (e.g., "todo-app")
   - **Database Password**: Create a strong password (save this securely)
   - **Region**: Choose the region closest to you
   - **Pricing Plan**: Select "Free" for development
5. Click **"Create new project"**
6. Wait for the project to be set up (this takes 1-2 minutes)

### Step 2: Create the Database Table

1. In your Supabase project dashboard, click on **"SQL Editor"** in the left sidebar
2. Click **"New query"**
3. Copy and paste the following SQL code:

```sql
-- Create the todos table
CREATE TABLE IF NOT EXISTS todos (
  id BIGSERIAL PRIMARY KEY,
  todo_item TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security (optional, but recommended)
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations
CREATE POLICY "Allow all operations on todos" ON todos
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

4. Click **"Run"** or press `Ctrl+Enter` (Windows/Linux) or `Cmd+Enter` (Mac)
5. You should see a success message confirming the table was created

### Step 3: Get Your Supabase Credentials

1. In your Supabase project dashboard, click on **"Settings"** (gear icon) in the left sidebar
2. Click on **"API"** under Project Settings
3. You'll need two values:
   - **Project URL**: Found under "Project URL" (looks like `https://xxxxx.supabase.co`)
   - **anon/public key**: Found under "Project API keys" → "anon" → "public" (starts with `eyJ...`)

**Important**: Keep these credentials secure and never commit them to version control!

## Environment Variables

### Step 1: Create Environment File

Create a file named `.env.local` in the root of your project:

```bash
touch .env.local
```

### Step 2: Add Your Supabase Credentials

Open `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

Replace:
- `your_project_url_here` with your Supabase Project URL
- `your_anon_key_here` with your Supabase anon/public key

**Example:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYxNjIzOTAyMiwiZXhwIjoxOTMxODE1MDIyfQ.abcdefghijklmnopqrstuvwxyz1234567890
```

### Step 3: Verify .env.local is in .gitignore

Make sure `.env.local` is listed in your `.gitignore` file to prevent committing sensitive credentials:

```bash
cat .gitignore | grep .env.local
```

If it's not there, add this line to `.gitignore`:
```
.env.local
```

## Running the Application

### Step 1: Start the Development Server

Run the development server:

```bash
npm run dev
```

You should see output like:
```
  ▲ Next.js 16.1.1
  - Local:        http://localhost:3000
  - Ready in 2.3s
```

### Step 2: Open the Application

1. Open your browser and navigate to [http://localhost:3000](http://localhost:3000)
2. You should see the welcome page
3. Click on **"Todo Application"** in the navigation to go to the todo list page
4. Try adding a todo item to test the connection to Supabase

### Step 3: Verify Database Connection

1. Go to the todo list page
2. Add a test todo item
3. Check your Supabase dashboard:
   - Go to **"Table Editor"** in the left sidebar
   - Click on the **"todos"** table
   - You should see your test todo item in the table

If you see the todo item in Supabase, your connection is working correctly! 🎉

## Deploying to Vercel

### Step 1: Push Your Code to GitHub

1. If you haven't already, initialize a Git repository:

```bash
git init
git add .
git commit -m "Initial commit"
```

2. Create a new repository on GitHub:
   - Go to [https://github.com/new](https://github.com/new)
   - Name your repository (e.g., "todo-app")
   - Choose public or private
   - **Don't** initialize with README, .gitignore, or license (you already have these)
   - Click **"Create repository"**

3. Push your code to GitHub:

```bash
git remote add origin https://github.com/your-username/your-repo-name.git
git branch -M main
git push -u origin main
```

Replace `your-username` and `your-repo-name` with your actual GitHub username and repository name.

### Step 2: Deploy to Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Sign up or log in (you can use your GitHub account for easy integration)
3. Click **"Add New..."** → **"Project"**
4. Import your GitHub repository:
   - Click **"Import Git Repository"**
   - Select your repository from the list
   - Click **"Import"**

### Step 3: Configure Project Settings

1. **Project Name**: Vercel will auto-detect it (you can change it if needed)
2. **Framework Preset**: Should auto-detect as "Next.js" (leave as is)
3. **Root Directory**: Leave as `./` (unless your Next.js app is in a subdirectory)
4. **Build Command**: Leave as `npm run build` (default)
5. **Output Directory**: Leave as `.next` (default)
6. **Install Command**: Leave as `npm install` (default)

### Step 4: Add Environment Variables

**This is crucial!** You need to add your Supabase credentials:

1. In the Vercel project configuration, scroll down to **"Environment Variables"**
2. Click **"Add"** and add the first variable:
   - **Name**: `NEXT_PUBLIC_SUPABASE_URL`
   - **Value**: Your Supabase Project URL (same as in `.env.local`)
   - **Environment**: Select all (Production, Preview, Development)
   - Click **"Save"**

3. Click **"Add"** again and add the second variable:
   - **Name**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Value**: Your Supabase anon/public key (same as in `.env.local`)
   - **Environment**: Select all (Production, Preview, Development)
   - Click **"Save"**

### Step 5: Deploy

1. Click **"Deploy"** button at the bottom
2. Wait for the deployment to complete (usually 1-3 minutes)
3. Once deployed, you'll see a success message with your live URL (e.g., `https://your-app.vercel.app`)

### Step 6: Verify Deployment

1. Click on your deployment URL to open the live site
2. Test the application:
   - Navigate to the todo list page
   - Add a todo item
   - Verify it appears and can be deleted
3. Check your Supabase dashboard to confirm todos are being saved to the database

## Troubleshooting

### Local Development Issues

**Problem**: `npm run dev` fails or takes too long
- **Solution**: Clear the `.next` folder and try again:
  ```bash
  rm -rf .next
  npm run dev
  ```

**Problem**: Cannot connect to Supabase
- **Solution**: 
  - Verify your `.env.local` file exists and has the correct values
  - Make sure you're using `NEXT_PUBLIC_` prefix for the environment variables
  - Restart the dev server after changing `.env.local`

**Problem**: Database errors when adding todos
- **Solution**:
  - Verify the `todos` table exists in Supabase
  - Check that Row Level Security policies are set up correctly
  - Verify your API keys are correct

### Deployment Issues

**Problem**: Build fails on Vercel
- **Solution**:
  - Check the build logs in Vercel dashboard
  - Ensure all dependencies are in `package.json`
  - Verify Node.js version compatibility

**Problem**: App works locally but not on Vercel
- **Solution**:
  - Double-check that environment variables are set in Vercel
  - Make sure environment variable names match exactly (case-sensitive)
  - Redeploy after adding/changing environment variables

**Problem**: Database connection fails on Vercel
- **Solution**:
  - Verify Supabase credentials are correctly set in Vercel
  - Check that your Supabase project is active
  - Ensure Row Level Security policies allow public access (if needed)

## Project Structure

```
vibe-coding/
├── app/
│   ├── components/
│   │   └── Navigation.js      # Navigation component
│   ├── todos/
│   │   └── page.js            # Todo list page
│   ├── globals.css            # Global styles
│   ├── layout.js              # Root layout
│   └── page.js                # Home page
├── lib/
│   └── supabase.js            # Supabase client configuration
├── public/                     # Static assets
├── .env.local                  # Environment variables (not in git)
├── .gitignore                  # Git ignore file
├── next.config.mjs            # Next.js configuration
├── package.json                # Dependencies
└── README.md                   # This file
```

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [React Documentation](https://react.dev)

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review the error messages in your browser console or terminal
3. Check the Supabase dashboard for database errors
4. Review Vercel deployment logs for build errors

---

**Happy coding! 🚀**
