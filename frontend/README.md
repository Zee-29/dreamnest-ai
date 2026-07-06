# DreamNest AI — Frontend (Phase 2)

React + Vite + Tailwind frontend for DreamNest AI, styled with a pastel glassmorphism
design system (lilac / rose / butter yellow) and animated with Framer Motion.

## Quick Start

Make sure the backend (Phase 1) is running first at `http://localhost:5000`, then:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Visit `http://localhost:5173`.

## What's built so far (Phase 2)

- **Landing page**: hero with live search, categories, featured properties (pulled from the API), AI assistant promo, testimonials, stats, call-to-action
- **Property listing** page with filters (keyword, city, type, listing type, BHK, price range) and pagination
- **Property details** page with image gallery, amenities, nearby schools/hospitals, reviews (add/view), book-a-visit UI, and agent contact card
- **Login / Register** with JWT auth wired to the backend, role selection (buyer/seller)
- **Protected routes** + role-based access (ready for buyer/seller/admin areas)
- **404 page**
- Loading skeletons, responsive layout (mobile/tablet/desktop), reduced-motion support, visible focus states

## Placeholder pages

Routes for AI Assistant, Mortgage Calculator, Dashboard, Admin, Favorites, About, Contact,
FAQ, Privacy, Terms, and Forgot Password are wired up and navigable now, showing a
"Coming in a later phase" placeholder. This keeps navigation fully functional while
those phases are built next — no broken links anywhere in the app.

## Environment Variables

- `VITE_API_URL` — your backend's API base URL (defaults to `http://localhost:5000/api`)

## Design system

| Token | Value |
|---|---|
| Cream (background) | `#FDF6F0` |
| Lilac | `#E8D5F2` |
| Rose | `#FFD4E5` |
| Butter | `#FFF4C4` |
| Plum (text/CTA) | `#6B4C93` |
| Display font | Fraunces |
| Body font | Plus Jakarta Sans |
| Mono/data font | Space Mono |

## What's next

Phase 3 will wire up the AI Assistant chat UI to the `/api/ai/recommend` endpoint (already working in mock mode on the backend). Then dashboards (Phase 4), remaining pages (Phase 5), and the full beginner setup + deployment guide (Phase 6).
