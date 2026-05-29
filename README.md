# ConvertKit Funnel Demo

A complete, production-ready eCommerce sales funnel built with React + Vite + Tailwind CSS (frontend) and Node.js + Express + MongoDB (backend).

**Live demo flow:** Landing Page → Checkout → Upsell → Thank You

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, Tailwind CSS 3, React Router 6, Axios |
| Backend | Node.js 18+, Express 4, Mongoose 8 |
| Database | MongoDB Atlas |
| Deployment | Vercel (frontend), Render (backend) |

---

## Project Structure

```
convertkit-funnel-demo/
├── client/                  # React/Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── hooks/           # useCountdown custom hook
│   │   ├── lib/             # Analytics helpers (GA4 + Meta Pixel)
│   │   └── pages/           # LandingPage, CheckoutPage, UpsellPage, ThankYouPage
│   └── index.html
├── server/                  # Express backend
│   ├── middleware/          # API key auth
│   ├── models/              # Lead, Order Mongoose models
│   └── routes/              # /api/leads, /api/orders
├── shopify-demo/            # Standalone Shopify Liquid section demo
├── vercel.json              # SPA rewrite rule for Vercel
└── README.md
```

---

## Environment Variables

### Backend (`server/.env`)

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/funnel-demo
PORT=5000
API_KEY=your_secure_admin_key_here
CLIENT_URL=https://your-vercel-frontend-url.vercel.app
```

### Frontend (`client/.env`)

```env
VITE_API_URL=https://your-render-backend-url.onrender.com
VITE_GA4_ID=G-XXXXXXXXXX
VITE_META_PIXEL_ID=XXXXXXXXXX
```

---

## Local Development

### Prerequisites

- Node.js 18+
- A MongoDB Atlas free cluster (or local MongoDB)

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/convertkit-funnel-demo.git
cd convertkit-funnel-demo
```

### 2. Set up the backend

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and API key
npm install
npm run dev
# Server starts on http://localhost:5000
```

### 3. Set up the frontend

```bash
cd ../client
cp .env.example .env
# Edit .env — set VITE_API_URL=http://localhost:5000
npm install
npm run dev
# Frontend starts on http://localhost:5173
```

### 4. Test the funnel

Open `http://localhost:5173` and walk through: Landing → Checkout → Upsell → Thank You.

To test the admin endpoint:

```bash
curl -H "x-api-key: your_admin_key_here" http://localhost:5000/api/orders
```

---

## API Reference

| Method | Endpoint | Auth | Body | Response |
|---|---|---|---|---|
| POST | `/api/leads` | None | `{ name, email, phone }` | `{ success, leadId }` |
| POST | `/api/orders` | None | `{ leadEmail, productName?, price?, upsellAccepted? }` | `{ success, orderId }` |
| GET | `/api/orders` | `x-api-key` header | — | `{ success, orders[] }` |

---

## Deployment

### Step 1 — MongoDB Atlas

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and create a free account.
2. Create a **free M0 cluster** (any region).
3. Under **Security → Database Access**, add a user with read/write access. Note the username and password.
4. Under **Security → Network Access**, click **Add IP Address → Allow Access from Anywhere** (`0.0.0.0/0`).
5. Under **Deployment → Clusters**, click **Connect → Drivers** and copy your connection string.
6. Replace `<password>` in the string with your actual password. This is your `MONGODB_URI`.

---

### Step 2 — Push to GitHub

```bash
cd convertkit-funnel-demo
git init
git add .
git commit -m "feat: initial production build"
git remote add origin https://github.com/YOUR_USERNAME/convertkit-funnel-demo.git
git branch -M main
git push -u origin main
```

---

### Step 3 — Deploy Backend to Render

1. Go to [render.com](https://render.com) and sign in (free tier available).
2. Click **New → Web Service** and connect your GitHub account.
3. Select the `convertkit-funnel-demo` repo.
4. Configure the service:
   - **Name**: `convertkit-funnel-api`
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: `Node`
5. Under **Environment Variables**, add:
   - `MONGODB_URI` — your Atlas connection string
   - `PORT` — `5000`
   - `API_KEY` — a strong random string
   - `CLIENT_URL` — your Vercel URL (add after frontend is deployed)
6. Click **Create Web Service**. Render will build and deploy automatically.
7. Copy your Render service URL (e.g., `https://convertkit-funnel-api.onrender.com`).

---

### Step 4 — Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in.
2. Click **Add New → Project** and import your GitHub repo.
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Under **Environment Variables**, add:
   - `VITE_API_URL` — your Render backend URL (e.g., `https://convertkit-funnel-api.onrender.com`)
   - `VITE_GA4_ID` — your GA4 Measurement ID (optional)
   - `VITE_META_PIXEL_ID` — your Meta Pixel ID (optional)
5. Click **Deploy**.
6. Copy your Vercel URL (e.g., `https://convertkit-funnel-demo.vercel.app`).

---

### Step 5 — Connect Frontend URL to Backend

1. Go back to Render → your backend service → **Environment**.
2. Update `CLIENT_URL` to your Vercel frontend URL.
3. Click **Save Changes** — Render will redeploy automatically.

---

## Shopify Section Demo

Open `shopify-demo/index.html` directly in a browser (no server needed). It shows:

- The full Liquid section code with syntax highlighting
- Step-by-step Shopify theme installation instructions
- A live rendered preview of how it looks in a storefront

---

## Features

- **15-minute countdown** on Landing Page with live tick
- **10-minute countdown** on Upsell Page
- **Session guard** — direct `/upsell` access redirects to `/`
- **Form validation** with inline error messages on Checkout
- **MongoDB persistence** for leads and orders
- **API key protection** on admin GET endpoint
- **Meta Pixel + GA4** events fire on Thank You (production only)
- **Social share buttons** with pre-filled copy
- **Mobile-first** responsive layout throughout
- **Sticky buy button** appears on scroll on mobile

---

## License

MIT
