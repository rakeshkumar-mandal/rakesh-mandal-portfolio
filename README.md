# Rakesh Kumar Mandal — MERN Stack Developer Portfolio

A full-stack developer portfolio built from scratch with a dark glassmorphic UI, Three.js particle background, and a modular, JWT-protected admin dashboard — not a template.

- **Live Site**: https://rakeshkumarmandal.vercel.app/
- **GitHub**: https://github.com/rakeshkumar-mandal
- **LinkedIn**: https://www.linkedin.com/in/rakesh-kumar-mandal/
- **Contact**: rakeshmandaltech@gmail.com

---

## Features

**Public Site**
- Optimized Three.js particle background (reduced particles on mobile + `prefers-reduced-motion` support)
- Route-based code splitting (`React.lazy` + `Suspense`) for fast initial load
- Scroll progress bar & smooth Back-to-Top button
- Typing animation cycling through developer roles
- Scroll-triggered animations with `IntersectionObserver` + `MutationObserver`
- Projects fetched live from MongoDB (with fallback data)
- "How I Build Apps" engineering workflow section
- Experience timeline, training milestones, and resume download
- Contact form with email notifications via Resend

**Admin Dashboard** (JWT-protected, modular & responsive)
- Split into clean tab components (`OverviewTab`, `ProjectsTab`, `MessagesTab`, `AnalyticsTab`, `ProjectForm`)
- Custom glassmorphic `ConfirmModal` & auto-dismiss `Toast` notifications
- Add, edit, toggle visibility, and delete projects without redeploying
- Manage contact messages (mark read, delete)
- Visitor analytics (total visits, today, this week, unique IPs)
- Global & endpoint-specific rate limiting + Helmet security headers

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router v7, Axios, Three.js |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose) |
| Auth & Security | JWT, bcryptjs, Helmet, CORS, express-rate-limit |
| Email | Resend |
| Deployment | Vercel (frontend) · Render (backend) |

---

## Project Structure

```text
portfolio-mern/
├── server/
│   ├── middleware/          # JWT auth, rate limiters
│   ├── models/              # User, Project, Message, Analytics
│   ├── routes/              # auth, projects, contact, analytics, resume, github
│   ├── utils/seeder.js      # seeds admin user + sample projects
│   ├── .env.example         # backend environment template
│   └── index.js             # Express entry point
└── client/
    ├── src/
    │   ├── components/
    │   │   ├── admin/       # OverviewTab, ProjectsTab, MessagesTab, AnalyticsTab,
    │   │   │                # ProjectForm, MessageCard, ConfirmModal, Toast
    │   │   └── ...          # Navbar, Hero, About, Skills, Projects, ScrollControls, etc.
    │   ├── context/         # AuthContext (JWT session)
    │   ├── hooks/           # useScrollReveal
    │   ├── pages/           # Home, AdminLogin, Admin, NotFound
    │   └── utils/api.js     # Axios instance + auth interceptor
    └── .env.example         # frontend environment template
```

---

## Run Locally

```bash
git clone https://github.com/rakeshkumar-mandal/rakesh-mandal-portfolio
cd rakesh-mandal-portfolio
npm run install-all
```

1. Copy `server/.env.example` → `server/.env` and fill in your MongoDB, JWT, and Resend values.
2. *(Optional)* Leave `VITE_API_URL` commented out in `client/.env` for local dev — Vite automatically proxies `/api` to `http://localhost:5000/api`.
   In Vercel production settings, set `VITE_API_URL` to your deployed backend URL (e.g. `https://your-backend.onrender.com/api`).
3. Seed the database and start both apps:

```bash
npm run seed   # creates admin user + sample projects
npm run dev    # runs client (5173) + server (5000)
```

---

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/login` | — | Admin login |
| GET | `/api/auth/me` | ✓ | Current admin user |
| GET | `/api/projects` | — | Public visible projects |
| GET | `/api/projects/all` | ✓ | All projects (admin) |
| POST | `/api/projects` | ✓ | Create project |
| PUT | `/api/projects/:id` | ✓ | Update project |
| DELETE | `/api/projects/:id` | ✓ | Delete project |
| POST | `/api/contact` | — | Submit contact form |
| GET | `/api/contact` | ✓ | View messages |
| PUT | `/api/contact/:id/read` | ✓ | Mark message as read |
| DELETE | `/api/contact/:id` | ✓ | Delete message |
| POST | `/api/analytics` | — | Track page visit |
| GET | `/api/analytics` | ✓ | View analytics |
| GET | `/api/resume/download` | — | Download resume PDF |
| GET | `/api/github` | — | Cached GitHub profile & repo stats |
