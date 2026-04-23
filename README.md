# AI-Based Player Performance Prediction & Comparison Tool

Premium dark-theme MERN dashboard for player analytics, prediction, and comparison.

## Features
- JWT authentication with roles: Admin, Coach, Viewer
- Dashboard KPIs and recent activity
- Player CRUD (create restricted to Admin/Coach), list, details
- Performance prediction formula:
  - `(Recent Form × 0.4) + (Fitness × 0.2) + (Experience × 0.2) + (Consistency × 0.2)`
- Trend indicator: Improving/Declining
- Player comparison with highlighted winner per metric
- Leaderboard ranking by performance score
- Recharts data visualizations
- Search and sport filters
- Responsive sidebar + SaaS-style dark UI
- Bonus: simple AI insight chatbot endpoint/page

## Structure
- `client` – React + Tailwind + Vite
- `server` – Express + MongoDB + JWT

## Run locally
```bash
cp server/.env.example server/.env
npm install
npm run install:all
npm run seed
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:5000

## Seeded players
- Virat Kohli
- MS Dhoni
- Cristiano Ronaldo
- Lionel Messi
