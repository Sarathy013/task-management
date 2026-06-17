# Taskly Deployment Guide

Deploy the Taskly full-stack task management system — MongoDB Atlas (database), Render (Express + Socket.io backend), and Vercel (React + Vite frontend).

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Database Setup — MongoDB Atlas](#2-database-setup--mongodb-atlas)
3. [Backend Deployment — Render](#3-backend-deployment--render)
4. [Frontend Deployment — Vercel](#4-frontend-deployment--vercel)
5. [Environment Variable Reference](#5-environment-variable-reference)
6. [Post-Deployment Verification](#6-post-deployment-verification)
7. [Updating Environment Variables](#7-updating-environment-variables)
8. [Troubleshooting](#8-troubleshooting)
9. [Security Considerations](#9-security-considerations)
10. [Local Running](#10-local-running)

---

## 1. Prerequisites

- **GitHub** account (for repository hosting)
- **MongoDB Atlas** account (free tier)
- **Render** account (free tier)
- **Vercel** account (free tier)
- Node.js 18+ installed locally

---

## 2. Database Setup — MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign in.
2. Create a **shared free tier (M0)** cluster.
3. Under **Database Access**, create a database user with read/write access. Save the username and password.
4. Under **Network Access**, add `0.0.0.0/0` to allow connections from anywhere (Render uses dynamic IPs).
5. Click **Connect** → **Drivers** and copy the connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/task_db?retryWrites=true&w=majority
   ```
   Replace `<username>` and `<password>` with your credentials. `task_db` is the database name.

---

## 3. Backend Deployment — Render

Render natively supports WebSockets, making it a great fit for the Socket.io backend.

### 3.1 Prepare the Repository

Push your project to GitHub. The repo should have this structure:

```
taskly/
├── backend/
│   ├── src/
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── DEPLOYMENT.md
```

### 3.2 Create the Web Service

1. Log in to [Render Dashboard](https://dashboard.render.com).
2. Click **New +** → **Web Service**.
3. Connect your GitHub repository.
4. Configure the service:

   | Setting            | Value                        |
   |--------------------|------------------------------|
   | **Name**           | `taskly-backend`             |
   | **Root Directory** | `backend`                    |
   | **Runtime**        | `Node`                       |
   | **Build Command**  | `npm install`                |
   | **Start Command**  | `node src/server.js`         |
   | **Plan**           | Free                         |

5. Add environment variables under **Advanced** → **Add Environment Variable**:

   | Variable       | Value                                                         |
   |----------------|---------------------------------------------------------------|
   | `PORT`         | `5000` (Render overrides this, but set it for clarity)        |
   | `MONGODB_URI`  | Your MongoDB Atlas connection string                          |
   | `JWT_SECRET`   | A secure random string (see security section below)           |
   | `CLIENT_URL`   | `https://your-frontend-domain.vercel.app` (add after step 4)  |
   | `NODE_VERSION` | `20`                                                          |

6. Click **Create Web Service**. Render builds and deploys automatically.
7. Once deployed, your backend URL will be: `https://taskly-backend.onrender.com`

> **Important:** The free Render service spins down after 15 minutes of inactivity. The first request after idle will have a ~30-second cold start delay. Consider the **Starter** plan ($7/mo) for zero-downtime production use.

---

## 4. Frontend Deployment — Vercel

### 4.1 Configure for Client-Side Routing

Since React Router handles routing on the client, Vercel automatically handles SPA fallback with its framework preset — no additional config needed.

### 4.2 Deploy

1. Log in to [Vercel Dashboard](https://vercel.com).
2. Click **Add New** → **Project**.
3. Import your GitHub repository.
4. Configure:

   | Setting             | Value                        |
   |---------------------|------------------------------|
   | **Root Directory**  | `frontend`                   |
   | **Framework Preset**| `Vite`                       |
   | **Build Command**   | `npm run build`              |
   | **Output Directory**| `dist`                       |

5. Add environment variables:

   | Variable           | Value                                                   |
   |--------------------|---------------------------------------------------------|
   | `VITE_API_URL`     | `https://taskly-backend.onrender.com/api`               |
   | `VITE_SOCKET_URL`  | `https://taskly-backend.onrender.com`                   |

6. Click **Deploy**. Vercel builds and hosts your site in seconds.

### 4.3 Link Backend to Frontend

1. Copy your Vercel deployment URL: `https://taskly.vercel.app`
2. Go to Render Dashboard → **Environment** → update `CLIENT_URL` to `https://taskly.vercel.app`
3. Click **Manual Deploy** → **Clear build cache & deploy** to restart the backend with the updated CORS origin.

---

## 5. Environment Variable Reference

### Backend (`backend/.env`)

| Variable      | Required | Description                                    | Example                                                    |
|---------------|----------|------------------------------------------------|------------------------------------------------------------|
| `PORT`        | No       | Server port (Render provides its own)          | `5000`                                                     |
| `MONGODB_URI` | Yes*     | MongoDB connection string                      | `mongodb+srv://user:pass@cluster.mongodb.net/task_db?retryWrites=true&w=majority` |
| `JWT_SECRET`  | Yes      | Secret key for signing JWT tokens              | `e0f7f34c9c104e769e46a782e4e8f123`                        |
| `CLIENT_URL`  | Yes      | Frontend URL for CORS                          | `https://taskly.vercel.app`                                |

*\*If omitted locally, the backend auto-starts an in-memory MongoDB server.*

### Frontend (`frontend/.env`)

| Variable          | Required | Description                        | Example                                    |
|-------------------|----------|------------------------------------|--------------------------------------------|
| `VITE_API_URL`    | Yes      | Backend API base URL (with `/api`) | `https://taskly-backend.onrender.com/api`  |
| `VITE_SOCKET_URL` | Yes      | Backend root URL for WebSocket     | `https://taskly-backend.onrender.com`      |

---

## 6. Post-Deployment Verification

### Backend Health Check

```bash
curl https://taskly-backend.onrender.com
# Expected: {"message":"Welcome to the Task Management API. Server is running."}
```

### API Test

```bash
# Register a user
curl -X POST https://taskly-backend.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","password":"Test1234!"}'
# Expected: 201 Created with user data and token

# Login
curl -X POST https://taskly-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test1234!"}'
# Expected: 200 OK with user data and token
```

### Frontend Verification

1. Open `https://taskly.vercel.app` in your browser.
2. Register a new account.
3. Create, edit, and delete tasks.
4. Open the same app in a second browser tab and verify tasks sync in real-time via Socket.io.
5. Toggle the theme (light/dark) and color palette.
6. Test the drag-and-drop Kanban board.

---

## 7. Updating Environment Variables

### Render

1. Go to Render Dashboard → **Environment**.
2. Update the variable and click **Save**.
3. The service auto-restarts with the new values.

### Vercel

1. Go to Vercel Dashboard → **Settings** → **Environment Variables**.
2. Add or update variables.
3. Redeploy the project (or Vercel will prompt you to redeploy).

---

## 8. Troubleshooting

### Backend won't start

- **Check logs** in Render Dashboard → **Logs**.
- Ensure `MONGODB_URI` is correct and the Atlas IP whitelist includes `0.0.0.0/0`.
- Verify `JWT_SECRET` is set and non-empty.

### Frontend shows blank page

- Open browser DevTools → **Console** for errors.
- Verify `VITE_API_URL` and `VITE_SOCKET_URL` point to the correct Render URL.
- Check that the Render URL is reachable (the free tier cold-starts in ~30s).

### CORS errors in browser

- Confirm `CLIENT_URL` in Render environment variables matches your Vercel domain exactly (no trailing slash).
- Redeploy the Render service after updating `CLIENT_URL`.

### Socket.io not connecting

- Open `https://taskly-backend.onrender.com` in a browser — if it hangs, the server is cold-starting.
- Ensure `VITE_SOCKET_URL` does **not** include `/api`.
- Verify WebSockets are not blocked by a corporate firewall.

### 404 on page refresh (Vercel)

- Vercel handles SPA fallback automatically with the Vite framework preset. If you see 404s, ensure the **Framework Preset** is set to `Vite`.

---

## 9. Security Considerations

- **JWT_SECRET**: Generate a strong secret:
  ```bash
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
  ```
- **HTTPS**: Both Render and Vercel provide TLS certificates automatically.
- **Rate Limiting**: The backend uses `express-rate-limit` (configured in `authRoutes.js` and `taskRoutes.js`).
- **Helmet**: Security headers are applied via `helmet` middleware.
- **Input Validation**: Zod or Joi schemas should be used for request validation (extend as needed).
- **MongoDB Injection**: Mongoose sanitizes queries by default.
- **Never commit secrets**: `.env` is in `.gitignore`; use `.env.example` for documentation.

---

## 10. Local Running

```bash
# 1. Backend
cd backend
npm install
npm run dev     # Starts with nodemon & in-memory MongoDB

# 2. Frontend
cd frontend
npm install
npm run dev     # Starts Vite dev server on http://localhost:5173
```

The backend auto-detects a missing `MONGODB_URI` and spins up an in-memory MongoDB server, so no local MongoDB installation is required.
