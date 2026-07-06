# DreamNest AI — AI-Powered Real Estate Assistant

A full-stack MERN real estate platform with conversational AI property search, built with a custom pastel glassmorphism design system.

**Tech stack:** React (Vite) · Tailwind CSS · Framer Motion · Recharts · Node.js · Express · MongoDB · Mongoose · JWT · OpenAI API (with a built-in mock mode for development without an API key)

## Project structure
```
dreamnest-ai/
├── backend/     — Express + MongoDB REST API (see backend/README.md)
├── frontend/    — React + Vite website (see frontend/README.md)
└── BEGINNER_SETUP_GUIDE.md  — full step-by-step setup & deployment walkthrough
```

## New here? Start with the guide.
👉 **[BEGINNER_SETUP_GUIDE.md](./BEGINNER_SETUP_GUIDE.md)** walks through everything from installing Node.js to deploying live on Vercel + Render, assuming zero prior experience.

## Quick reference (if you already know MERN)

```bash
# Backend
cd backend
npm install
cp .env.example .env    # then fill in MONGO_URI, JWT_SECRET, etc.
npm run seed             # populate demo data
npm run dev               # http://localhost:5000

# Frontend (separate terminal)
cd frontend
npm install
cp .env.example .env
npm run dev               # http://localhost:5173
```

Demo logins after seeding:
| Role | Email | Password |
|---|---|---|
| Admin | admin@dreamnest.ai | admin123 |
| Seller | seller@dreamnest.ai | seller123 |
| Buyer | buyer@dreamnest.ai | buyer123 |

## Features
- Conversational AI property search ("2BHK under ₹60 lakh in Pune") — works in mock mode without an OpenAI key, upgrades automatically when one is added
- Full property CRUD with search, filters, and pagination
- JWT auth with buyer/seller/admin roles
- Favorites, saved searches, reviews, book-a-visit
- Admin dashboard with live analytics (Recharts)
- Interactive EMI/mortgage calculator
- Fully responsive, animated (Framer Motion), pastel glassmorphism UI throughout

## Deployment
- **Frontend** → Vercel (`vercel.json` included for SPA routing)
- **Backend** → Render or Railway
- **Database** → MongoDB Atlas (recommended) or local MongoDB

Full deployment steps are in `BEGINNER_SETUP_GUIDE.md`.
