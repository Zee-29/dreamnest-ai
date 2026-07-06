# DreamNest AI — Beginner Setup & Deployment Guide

This guide assumes you are opening this project for the first time on a Windows laptop and have never deployed a MERN app before. Follow it top to bottom — nothing is skipped.

**Project structure you have:**
```
dreamnest-ai/
├── backend/     (Node.js + Express + MongoDB API)
├── frontend/    (React + Vite website)
```

---

## A. Software You Need to Install

Install these in order. Each one explained so you know *why* it's needed.

### 1. Node.js (LTS version)
**Download:** https://nodejs.org
**Why:** Node.js runs JavaScript outside the browser — it powers both your backend server and the tools (`npm`, Vite) that build your frontend. Without it, none of the `npm install` or `npm run dev` commands will work.
Choose the **LTS** (Long Term Support) version, not "Current."

After installing, verify it worked. Open **Command Prompt** (search "cmd" in the Windows Start menu) and type:
```bash
node -v
npm -v
```
You should see version numbers (e.g. `v20.x.x` and `10.x.x`). If you see "not recognized," restart your laptop and try again — Windows sometimes needs a restart to register new PATH entries.

### 2. Git
**Download:** https://git-scm.com/downloads
**Why:** Git tracks changes to your code and is required to upload your project to GitHub. During installation, keep all default options selected unless you know what you're changing.

Verify:
```bash
git --version
```

### 3. Visual Studio Code (VS Code)
**Download:** https://code.visualstudio.com
**Why:** This is the code editor you'll use to open, view, and edit the project files.

### 4. MongoDB — choose ONE option
You need somewhere to store your data (users, properties). Pick whichever is easier for you:

**Option A — MongoDB Atlas (recommended for beginners, no local install)**
- Go to https://www.mongodb.com/cloud/atlas/register
- Create a free account and a free "M0" cluster
- Under **Database Access**, create a username and password
- Under **Network Access**, click "Add IP Address" → "Allow access from anywhere" (0.0.0.0/0) — fine for development
- Click "Connect" → "Drivers" → copy the connection string, which looks like:
  ```
  mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/dreamnest
  ```
  Replace `<username>` and `<password>` with what you created. This full string is your `MONGO_URI`.

**Option B — MongoDB Community Server (runs on your own laptop)**
**Download:** https://www.mongodb.com/try/download/community
Install with default settings, including "Install as a Service" (so it runs automatically). Your local connection string will be:
```
mongodb://127.0.0.1:27017/dreamnest
```

### 5. MongoDB Compass
**Download:** https://www.mongodb.com/try/download/compass
**Why:** A visual tool to see your database — browse users, properties, and collections without writing queries. Paste your `MONGO_URI` into Compass to connect and look around.

### 6. Postman
**Download:** https://www.postman.com/downloads
**Why:** Lets you test your backend API directly (e.g., "does login actually work?") before connecting the frontend. Very useful for debugging.

### 7. Browser
Use **Google Chrome** (https://www.google.com/chrome) or any modern browser. No extensions are required for this project.

---

## B. Opening the Project

1. **Extract the ZIP file**: Right-click the downloaded `.zip` → "Extract All..." → choose a simple location like `C:\Projects\dreamnest-ai`.
2. **Open in VS Code**: Open VS Code → `File` → `Open Folder` → select the extracted `dreamnest-ai` folder.
3. **Open the integrated terminal**: In VS Code, go to `Terminal` → `New Terminal` (or press `` Ctrl+` ``). This opens a command line inside VS Code, already pointed at your project folder.
4. **Open a second terminal**: You'll run the backend and frontend at the same time, so you need two terminals open side by side. Click the `+` icon in the terminal panel, or `Terminal` → `Split Terminal`.
5. **Navigate into each folder**, one per terminal:

   Terminal 1 (backend):
   ```bash
   cd backend
   ```

   Terminal 2 (frontend):
   ```bash
   cd frontend
   ```
6. **Install dependencies** in both terminals:
   ```bash
   npm install
   ```
   This reads `package.json` and downloads every library the project needs into a `node_modules` folder. This can take 1–3 minutes the first time. Do this in **both** the backend and frontend terminals.

---

## C. Environment Variables

Environment variables hold secrets and settings (database passwords, API keys) that should never be typed directly into your code or uploaded to GitHub. Each folder has a `.env.example` file showing what's needed — you copy it to a real `.env` file and fill in your own values.

### Backend: `backend/.env`
In Terminal 1:
```bash
cd backend
copy .env.example .env
```
(On Windows Command Prompt, `copy` works. If you're using Git Bash or PowerShell, use `cp .env.example .env` instead.)

Now open `backend/.env` in VS Code and fill in:

| Variable | What it means | Example |
|---|---|---|
| `PORT` | Which port the backend server listens on | `5000` |
| `MONGO_URI` | Your MongoDB connection string from Step A.4 | `mongodb://127.0.0.1:27017/dreamnest` |
| `JWT_SECRET` | A random secret string used to sign login tokens — make up any long random text | `a8f3k29dksoxpqz93kdjfoe` |
| `JWT_EXPIRES_IN` | How long a login session lasts | `7d` |
| `OPENAI_API_KEY` | Your OpenAI key, if you have one (get one at https://platform.openai.com/api-keys) | `sk-...` |
| `USE_MOCK_AI` | Set to `true` to use the built-in AI simulator (no OpenAI key needed) or `false` to use real OpenAI | `true` |
| `CLIENT_URL` | The URL your frontend runs on, so the backend allows it to connect | `http://localhost:5173` |
| `NODE_ENV` | Tells the app if it's in development or production | `development` |

**Beginner tip:** Leave `USE_MOCK_AI=true` for now. The AI search feature still works fully — it just uses a simpler built-in system instead of calling OpenAI, so you don't need to pay for or set up an API key right away.

### Frontend: `frontend/.env`
In Terminal 2:
```bash
cd frontend
copy .env.example .env
```

Open `frontend/.env`:

| Variable | What it means | Example |
|---|---|---|
| `VITE_API_URL` | The address of your backend API | `http://localhost:5000/api` |

Leave this as-is for local development — it already points at your local backend.

---

## D. Running the Project

### Step 1 — Seed the database (do this once)
This fills your database with demo users and properties so the site isn't empty. In Terminal 1 (backend folder):
```bash
npm run seed
```
You should see output ending in:
```
✅ Seed complete!
   Admin login:  admin@dreamnest.ai / admin123
   Seller login: seller@dreamnest.ai / seller123
   Buyer login:  buyer@dreamnest.ai / buyer123
```
If this fails, see the "MongoDB connection failed" fix below before continuing.

### Step 2 — Start the backend
Still in Terminal 1:
```bash
npm run dev
```
**Success looks like:**
```
✅ MongoDB connected: <your host>
🚀 DreamNest AI backend running on http://localhost:5000
```
Leave this terminal running — closing it stops your backend.

### Step 3 — Start the frontend
In Terminal 2 (frontend folder):
```bash
npm run dev
```
**Success looks like:**
```
VITE ready in 300 ms
➜  Local:   http://localhost:5173/
```

### Step 4 — Open the site
Open your browser and go to:
```
http://localhost:5173
```
You should see the DreamNest AI landing page with real property images. Try logging in with `buyer@dreamnest.ai` / `buyer123`.

---

## E. Fixing Common Errors

**`npm install` fails or hangs**
- Check your internet connection.
- Delete the `node_modules` folder and `package-lock.json` file in the folder that failed, then run `npm install` again.

**"Module not found" errors when running the app**
- You likely ran `npm run dev` from the wrong folder, or skipped `npm install`. Run `npm install` again in that specific folder (`backend` or `frontend`).

**"Port already in use" (e.g., port 5000 or 5173 already in use)**
- Something else is already using that port. Either close the other program, or change the port:
  - Backend: edit `PORT=5000` in `backend/.env` to another number like `5001`.
  - Frontend: run `npm run dev -- --port 5174` instead.
  - If you change the backend port, also update `VITE_API_URL` in `frontend/.env` to match.

**"MongoDB connection failed" / `MongooseServerSelectionError`**
- If using **Atlas**: double check your username/password in the connection string (no `<` `>` brackets should remain), and confirm you allowed network access from anywhere in Atlas's Network Access settings.
- If using **local MongoDB**: make sure the MongoDB service is actually running. Search "Services" in Windows, find "MongoDB," and make sure its status is "Running."

**OpenAI API errors** (only relevant if `USE_MOCK_AI=false`)
- Confirm your `OPENAI_API_KEY` is correct and has available credit/quota at https://platform.openai.com/usage.
- As a quick fix, set `USE_MOCK_AI=true` in `backend/.env` and restart the backend — the AI search still works using the built-in simulator.

**CORS errors** (browser console shows "blocked by CORS policy")
- Make sure `CLIENT_URL` in `backend/.env` exactly matches the URL your frontend is actually running on (including the port), then restart the backend.

**Blank white page in the browser**
- Open the browser's Developer Tools (press `F12`) and check the **Console** tab for a red error message — it usually tells you exactly what's wrong.
- Make sure both backend and frontend terminals are still running with no errors.
- Try a hard refresh: `Ctrl + Shift + R`.

**Environment variable changes not taking effect**
- After editing any `.env` file, you must **stop and restart** that server (press `Ctrl+C` in its terminal, then run `npm run dev` again). Environment variables are only read once, when the server starts.

---

## F. Uploading to GitHub

### 1. Create a GitHub account
Go to https://github.com and sign up if you don't have an account.

### 2. Create a new repository
- Click the `+` icon (top right) → "New repository"
- Name it, e.g., `dreamnest-ai`
- Leave it **Public** (or Private if you prefer) and do **not** check "Add a README" (you already have one)
- Click "Create repository" — GitHub will show you a page with commands; keep this page open

### 3. Initialize Git in your project
In VS Code's terminal, at the root `dreamnest-ai` folder (not inside backend or frontend):
```bash
cd ..
git init
```
(If you were inside `frontend`, run `cd ..` once to get to the project root first.)

### 4. Create a `.gitignore` file
This prevents `node_modules` and your secret `.env` files from being uploaded. Both `backend` and `frontend` already ignore these via their own `.gitignore`-worthy patterns, but confirm by creating one at the project root with:
```
node_modules/
.env
dist/
```

### 5. Commit your project
```bash
git add .
git commit -m "Initial commit - DreamNest AI"
```

### 6. Connect to GitHub and push
Copy the two commands GitHub showed you after creating the repository — they'll look like this (use your actual username/repo name):
```bash
git remote add origin https://github.com/YOUR-USERNAME/dreamnest-ai.git
git branch -M main
git push -u origin main
```
You may be prompted to log in to GitHub in your browser the first time — follow the prompts.

Refresh your GitHub repository page — you should see all your files there.

---

## G. Deploying the Frontend to Vercel

### 1. Create a Vercel account
Go to https://vercel.com and sign up using your GitHub account (easiest option — click "Continue with GitHub").

### 2. Import your repository
- Click "Add New..." → "Project"
- Find and select your `dreamnest-ai` repository → "Import"

### 3. Configure the project
- **Root Directory**: click "Edit" and select `frontend` (important — otherwise Vercel tries to build the whole repo instead of just the frontend)
- **Framework Preset**: Vercel should auto-detect "Vite"
- **Environment Variables**: add one:
  - Key: `VITE_API_URL`
  - Value: your backend's live URL once deployed, e.g. `https://dreamnest-backend.onrender.com/api` (you'll get this in Section H — for now you can leave it pointing at localhost and update it after deploying the backend)

### 4. Deploy
Click "Deploy." Vercel will build and host your site, then give you a live URL like `https://dreamnest-ai.vercel.app`.

### 5. Verify
Visit the live URL. If property data doesn't load, it's because `VITE_API_URL` still points at `localhost` — update it once your backend is live (Section H), then redeploy.

### Redeploying after changes
Any time you push new commits to GitHub (`git add .` → `git commit -m "..."` → `git push`), Vercel automatically rebuilds and redeploys your site — no extra steps needed.

---

## H. Deploying the Backend to Render

### 1. Create a Render account
Go to https://render.com and sign up (GitHub sign-in works here too).

### 2. Create a new Web Service
- Click "New +" → "Web Service"
- Connect your `dreamnest-ai` GitHub repository

### 3. Configure the service
- **Root Directory**: `backend`
- **Runtime**: Node
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Instance Type**: Free tier is fine for a portfolio project

### 4. Add environment variables
In the Render dashboard, under "Environment," add each variable from your `backend/.env` file:
```
PORT=10000
MONGO_URI=<your Atlas connection string — Render can't reach a MongoDB running on your own laptop, so you must use Atlas here>
JWT_SECRET=<your secret>
JWT_EXPIRES_IN=7d
USE_MOCK_AI=true
CLIENT_URL=<your Vercel frontend URL, e.g. https://dreamnest-ai.vercel.app>
NODE_ENV=production
```
**Important:** if you were using a local MongoDB during development, switch to MongoDB Atlas (Section A.4, Option A) for deployment — Render cannot connect to a database running on your personal laptop.

### 5. Deploy
Click "Create Web Service." Render will install dependencies and start your server. Watch the logs — you should eventually see:
```
✅ MongoDB connected
🚀 DreamNest AI backend running on http://localhost:10000
```

### 6. Get your backend URL
Render gives you a URL like `https://dreamnest-backend.onrender.com`. Test it by visiting `https://dreamnest-backend.onrender.com/api/health` in your browser — you should see a small JSON response confirming it's alive.

### 7. Connect frontend to backend
Go back to Vercel → your project → Settings → Environment Variables → update `VITE_API_URL` to:
```
https://dreamnest-backend.onrender.com/api
```
Then go to the "Deployments" tab and click "Redeploy" so the frontend picks up the change.

### 8. Seed your live database (optional but recommended)
Render's free tier doesn't give you a persistent terminal, so the easiest way to seed your Atlas database with demo data is to run the seed script from your own laptop, pointed at Atlas:
```bash
cd backend
# temporarily set MONGO_URI in your local .env to your Atlas connection string
npm run seed
```

---

## I. Final Checklist

Go through this list before calling your deployment done:

- [ ] Frontend runs locally (`npm run dev` in `frontend`, loads at `localhost:5173`)
- [ ] Backend runs locally (`npm run dev` in `backend`, loads at `localhost:5000`)
- [ ] MongoDB is connected (backend terminal shows "MongoDB connected", Compass can see your data)
- [ ] Demo data is seeded (`npm run seed` completed successfully)
- [ ] Images load correctly on the landing page and listings
- [ ] Login works with a demo account (`buyer@dreamnest.ai` / `buyer123`)
- [ ] The AI assistant responds to a message like "2BHK under 60 lakh in Pune"
- [ ] OpenAI API works — *or* `USE_MOCK_AI=true` is set and the AI still responds fine either way
- [ ] GitHub repository is created and your code is pushed (`git push` succeeded, files visible on GitHub)
- [ ] Vercel deployment is live and loads without errors
- [ ] Render backend deployment is live (`/api/health` returns a response)
- [ ] `VITE_API_URL` on Vercel points at your live Render backend URL, and you've redeployed after changing it
- [ ] The live website is publicly accessible from any device (test on your phone, not just your laptop)

Once every box is checked, your project is genuinely live and shareable — safe to put in a portfolio, resume, or interview.
