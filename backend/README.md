# DreamNest AI — Backend (Phase 1)

This is the backend API for DreamNest AI. The frontend will be added in later phases —
a full combined beginner setup + deployment guide will be delivered once both are ready.

## Quick Start

```bash
cd backend
npm install
cp .env.example .env
# edit .env with your own values (see below)
npm run dev
```

Server runs at `http://localhost:5000`. Visit `http://localhost:5000/api/health` to confirm it's alive.

## Seed demo data (recommended)

Populates the database with 3 demo users and 6 sample properties (with real photos):

```bash
npm run seed
```

Demo logins after seeding:
| Role   | Email                  | Password  |
|--------|------------------------|-----------|
| Admin  | admin@dreamnest.ai     | admin123  |
| Seller | seller@dreamnest.ai    | seller123 |
| Buyer  | buyer@dreamnest.ai     | buyer123  |

## Environment Variables

See `.env.example` for the full list. Key ones:
- `MONGO_URI` — your MongoDB connection string (local or Atlas)
- `JWT_SECRET` — any long random string, used to sign login tokens
- `USE_MOCK_AI=true` — keep this as `true` until you add a real `OPENAI_API_KEY`. The AI recommendation endpoint works fully in mock mode using a built-in rule-based parser (understands things like "2BHK under 60 lakh in Pune").

## API Endpoints (Phase 1)

**Auth**
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET  /api/auth/me` (protected)
- `PUT  /api/auth/me` (protected)
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password/:token`

**Properties**
- `GET    /api/properties` (supports `?keyword=&city=&type=&listingType=&minPrice=&maxPrice=&bhk=&page=&limit=`)
- `GET    /api/properties/featured`
- `GET    /api/properties/:id`
- `POST   /api/properties` (seller/admin)
- `PUT    /api/properties/:id` (owner/admin)
- `DELETE /api/properties/:id` (owner/admin)
- `POST   /api/properties/:id/reviews` (protected)
- `POST   /api/properties/:id/favorite` (protected)

**AI**
- `POST /api/ai/recommend` — body: `{ "message": "I want a 2BHK under 60 lakh in Pune" }`

**Admin** (all require admin role)
- `GET    /api/admin/stats`
- `GET    /api/admin/users`
- `PUT    /api/admin/users/:id/role`
- `DELETE /api/admin/users/:id`

## Test it with Postman/curl

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"buyer@dreamnest.ai","password":"buyer123"}'
```

## What's next

Phase 2 will add the React + Tailwind frontend (landing page, listings, property details, login/register).
Then AI chat UI, dashboards, and finally the full beginner setup + deployment guide referencing the real, final folder structure.
