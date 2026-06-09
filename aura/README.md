# Aura E-Commerce Store

Full-stack mini e-commerce app — **Angular 17 (standalone)** + **Bootstrap 5** + **Node.js/Express** + **MongoDB** + **JWT**.

## Project Structure
```
aura-ecommerce/
├── backend/      # Node.js + Express + MongoDB
└── frontend/     # Angular 17 standalone components
```

## Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Angular CLI: `npm i -g @angular/cli`

---

## Backend Setup
```bash
cd backend
npm install
cp .env.example .env     # edit MONGO_URI + JWT_SECRET
npm run seed             # seed sample products + demo user
npm run dev              # http://localhost:5000
```

**Demo login:** `demo@aura.com` / `demo1234`

### API Endpoints
| Method | Endpoint | Auth |
|--------|----------|------|
| POST   | /api/auth/register | – |
| POST   | /api/auth/login    | – |
| GET    | /api/products      | – |
| GET    | /api/products/:id  | – |
| GET    | /api/cart          | JWT |
| POST   | /api/cart          | JWT |
| DELETE | /api/cart/:id      | JWT |
| POST   | /api/orders        | JWT |
| GET    | /api/orders        | JWT |

---

## Frontend Setup
```bash
cd frontend
npm install
ng serve                 # http://localhost:4200
```
Edit `src/environments/environment.ts` if backend URL differs.

---

## Deployment

### Backend → Render
1. Push repo to GitHub
2. Render → New Web Service → root = `backend`
3. Build: `npm install` · Start: `node server.js`
4. Env vars: `MONGO_URI`, `JWT_SECRET`, `PORT=5000`
5. Use **MongoDB Atlas** for the DB

### Frontend → Vercel
1. Vercel → New Project → root = `frontend`
2. Framework preset: **Angular**
3. Build: `ng build` · Output: `dist/aura-ecommerce/browser`
4. Update `environment.prod.ts` `apiUrl` to your Render URL

---

## Features
- JWT authentication with route guard
- Product listing with search + price filter
- Product details with image zoom
- Cart with qty updates, remove, animated totals
- Checkout with validation + success animation
- Angular Animations API (route transitions, stagger, fade, scale, shake)
- Bootstrap 5 responsive UI, navbar, footer
- Toast notifications
- Clean services / models / guards architecture

