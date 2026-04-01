# Online Quiz & Leaderboard System ✅
Groq AI + JWT Auth + RBAC + Timer Quiz UI

✅ React (Vite) + TailwindCSS (Interactive Quiz UI + countdown timer + leaderboard)  
✅ Node.js + Express + MongoDB Atlas  
✅ AI: Groq generates quiz questions (4 options + correctIndex)  
✅ Admin creates quiz → Groq called instantly → questions stored  
✅ Security: JWT, bcrypt, RBAC, validation, sanitization, Helmet, rate-limit, optional CSRF  
✅ Deployable: Vercel + Render free tier

---

## Folder Structure
```
quiz-leaderboard-groq-rbac/
  frontend/
  backend/
  README.md
```

---

# Features

## User/Student
- View quizzes
- Take quiz with timer
- Submit answers
- View leaderboard

## Admin
- Create quizzes using Groq AI (dynamic topic-based questions)
- Delete quizzes
- Track scores via leaderboard

---

# 1) Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm start
```

Backend: `http://localhost:5000`

Fill `.env`:
- `MONGODB_URI`
- `JWT_SECRET`
- `GROQ_API_KEY`

---

# 2) Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend: `http://localhost:5173`

---

# RBAC - Create Admin
All signups are created as `role=user`.

Make admin:
MongoDB Atlas → `users` collection → change role:
```json
"role": "admin"
```

Login again → admin panel enabled.

---

# Groq AI Setup
From console.groq.com:
```
GROQ_API_KEY=...
GROQ_MODEL=llama-3.1-8b-instant
```

---

# Deployment (Free Tier)

## Backend → Render
- Root: `backend`
- Build: `npm install`
- Start: `npm start`

## Frontend → Vercel
- Root: `frontend`
- Env var:
```
VITE_API_BASE_URL=https://<render-backend-url>
```

---

# Security Notes (Viva)
- bcrypt hashing
- JWT + token expiry
- logout invalidation (blacklist TTL)
- helmet security headers
- rate limiter
- validation + sanitization
- optional CSRF (`ENABLE_CSRF=1`)
- HTTPS-ready

---

## Author
Final Year BTech Mini Project - Online Quiz & Leaderboard System
