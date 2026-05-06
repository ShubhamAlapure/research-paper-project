# AI Research Platform

A production-ready AI-powered research assistant built with Next.js 15 and FastAPI.

## Project Structure

- `frontend/`: Next.js 15 application with Clerk authentication.
- `backend/`: FastAPI backend with Groq (Llama 3.3) and Neon PostgreSQL.

## Deployment Instructions

### 1. GitHub Push
1. Create a new repository on GitHub named `research-paper-project`.
2. Run the following commands in your terminal:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/research-paper-project.git
   git branch -M main
   git push -u origin main
   ```

### 2. Backend Deployment (Recommended: Railway or Render)
1. Link your GitHub repository.
2. Set the root directory to `backend/`.
3. Add the following Environment Variables:
   - `GROQ_API_KEY`
   - `NEON_DATABASE_URL`
4. Set the start command to: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

### 3. Frontend Deployment (Vercel)
1. Import your GitHub repository to Vercel.
2. Set the **Root Directory** to `frontend/`.
3. Add the following Environment Variables in Vercel:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`
   - `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
   - `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`
   - `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard`
   - `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard`
   - `NEXT_PUBLIC_API_URL`: Your deployed backend URL (e.g., `https://your-backend.railway.app`)
   - `GROQ_API_KEY`: Required if used directly in frontend (not recommended, better in backend)
   - `NEON_DATABASE_URL`: Required for any server-side database calls.
