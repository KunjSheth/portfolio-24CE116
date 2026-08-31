# CHAROTAR UNIVERSITY OF SCIENCE AND TECHNOLOGY
## Faculty of Technology and Engineering (FTE)
### Department of Computer Engineering

**Subject:** Advanced Web Development Frameworks (ITUE301) | **Semester:** 5th  
**Student Name:** Kunj Sheth  
**Roll No / ID:** 24CE116  
**Branch:** B.Tech CE - 5th Semester  
**GitHub:** [KunjSheth](https://github.com/KunjSheth) | **Email:** 24ce116@charusat.edu.in  

---

## 🚀 Lab Practicals Portfolio (Practicals 1 to 7 Complete Implementation)

This repository contains the complete full-stack web development implementation covering all **7 Lab Practicals** required for the ITUE301 course.

---

## 🛠️ Technology Stack

- **Frontend:** React 18, Vite, React Router v6, Lucide Icons, Glassmorphism CSS Design System
- **Backend:** Node.js, Express.js framework
- **Database:** MongoDB, Mongoose ODM
- **Authentication & Security:** JSON Web Tokens (JWT), BcryptJS password hashing, CORS
- **State & Async:** `useState`, `useEffect`, `useContext` (AuthContext & ThemeContext), Fetch API

---

## 📂 Project Structure

```
student-portfolio P7 new/
├── backend/                      # Express + Node.js + MongoDB API Server
│   ├── config/
│   │   └── db.js                 # Mongoose database connection
│   ├── models/
│   │   ├── User.js               # Mongoose User Schema (email, hashed password)
│   │   └── Task.js               # Mongoose Task Schema (title, description, priority, completed)
│   ├── middleware/
│   │   ├── logger.js             # Request logging middleware (Method, URL, Timestamp)
│   │   ├── auth.js               # JWT verification middleware
│   │   └── errorHandler.js       # Centralized JSON error handler
│   ├── routes/
│   │   ├── authRoutes.js         # POST /register, POST /login, GET /me
│   │   └── taskRoutes.js         # GET, POST, PUT, DELETE /api/tasks
│   ├── .env                      # Environment variables configuration
│   ├── server.js                 # Server entry point (Port 5000)
│   └── package.json
│
└── frontend/                     # React 18 + Vite SPA
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx        # Practical 1: Accepts `name` and `themeColor` props
    │   │   ├── About.jsx         # Practical 1: Short bio & student info
    │   │   ├── Skills.jsx        # Practical 1: Accepts `skillList` props array & renders dynamically
    │   │   ├── Footer.jsx        # Practical 1: Footer contact info
    │   │   ├── NavBar.jsx        # Practical 2: Router Links & Light/Dark theme toggle
    │   │   ├── Spinner.jsx       # Practical 3: Async loading spinner component
    │   │   ├── ErrorMessage.jsx  # Practical 3: Async error message component with Retry button
    │   │   └── Toast.jsx         # Practical 6: Feedback notifications
    │   ├── context/
    │   │   ├── ThemeContext.jsx  # Practical 2: Light/Dark mode state
    │   │   └── AuthContext.jsx   # Practical 7: User JWT authentication context
    │   ├── pages/
    │   │   ├── Home.jsx          # Practical 1: Single-page layout composing components
    │   │   ├── Projects.jsx      # Practical 3: GitHub REST API integration with search filter
    │   │   ├── Contact.jsx       # Practical 2: Controlled form, useState live char counter & preview
    │   │   ├── TaskManager.jsx   # Practical 6 & 7: Full-Stack Task CRUD interface connected to MongoDB
    │   │   ├── Login.jsx         # Practical 7: User JWT sign in page
    │   │   ├── Register.jsx      # Practical 7: User registration page
    │   │   └── NotFound.jsx      # Practical 2 Supplementary: 404 error page
    │   ├── services/
    │   │   └── api.js            # Centralized API service methods
    │   ├── App.jsx               # Routes setup
    │   ├── main.jsx              # React root entry point
    │   └── index.css             # Glassmorphism design system
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 📑 Detailed Practical Implementation Checklist

### ✅ Practical 1: Introduction to React & Component Architecture
- [x] Scaffolding React project using Vite.
- [x] Created 4 independent reusable components: `Header.jsx`, `About.jsx`, `Skills.jsx`, `Footer.jsx`.
- [x] Props passing: `name` prop passed to `Header`, `skillList` array prop passed to `Skills`.
- [x] No code or JSX duplication across components.
- [x] Custom theme color prop applied as inline style in `Header.jsx`.

### ✅ Practical 2: State Management and Routing in React
- [x] Client-side routing with `react-router-dom` v6 (`BrowserRouter`, `Routes`, `Route`).
- [x] `NavBar.jsx` implemented with `<Link to="...">` without full page reload.
- [x] 4+ routes configured: `/` (Home), `/projects` (Projects), `/contact` (Contact), `/tasks` (TaskManager), `/login`, `/register`, `*` (404 Not Found).
- [x] `useState` hook used for controlled input on Contact page with **live character count**.
- [x] `useState` used for element visibility toggle (`Help Tooltip` & `Live Card Preview`).
- [x] Light/Dark mode theme toggle using `useState` and DOM class mutation.

### ✅ Practical 3: API Integration and Data Rendering in React
- [x] REST API integration using GitHub API (`https://api.github.com/users/KunjSheth/repos`).
- [x] Async states managed using `useEffect` and `useState`: `repos`, `loading`, `error`.
- [x] Loading spinner component (`Spinner.jsx`) shown while request is in progress.
- [x] Error message component (`ErrorMessage.jsx`) shown on API failure.
- [x] **Retry button** implemented to re-trigger API fetch.
- [x] Live search input to filter repositories dynamically by name.

### ✅ Practical 4: Building a RESTful API with Node.js and Express
- [x] Express backend server running on `http://localhost:5000`.
- [x] Global request logging middleware logging method, URL, and timestamp (`middleware/logger.js`).
- [x] 4 CRUD REST endpoints implemented:
  - `GET /api/tasks` - Fetch all tasks
  - `GET /api/tasks/:id` - Fetch single task (404 if missing)
  - `POST /api/tasks` - Create new task
  - `PUT /api/tasks/:id` - Update existing task
  - `DELETE /api/tasks/:id` - Delete task
- [x] Global error handling middleware defined last in the pipeline.

### ✅ Practical 5: MongoDB Integration and Schema Design with Mongoose
- [x] Mongoose connection configured with `.env` string fallback.
- [x] `Task` schema defined: `title` (required), `description`, `completed` (default false), `priority` (`low`/`medium`/`high`), `createdAt`.
- [x] Pre-save hook trimming whitespace from `title`.
- [x] All CRUD operations replaced with real Mongoose model calls (`Task.find()`, `Task.create()`, `Task.findByIdAndUpdate()`, `Task.findByIdAndDelete()`).
- [x] Validation errors returned as structured JSON responses.

### ✅ Practical 6: Full Stack Integration (React + Node + MongoDB)
- [x] Enabled CORS middleware on Express server (`app.use(cors())`).
- [x] Connected React `TaskManager.jsx` UI to backend Express endpoints.
- [x] Full CRUD operations (Create, View, Toggle Status/Priority, Delete with Modal Confirmation).
- [x] Toast feedback notifications on success and failure.
- [x] Async loading and error state handling across all write operations.

### ✅ Practical 7: Authentication and Middleware Pipeline
- [x] User registration (`POST /api/auth/register`) hashing passwords with `bcryptjs`.
- [x] User login (`POST /api/auth/login`) generating signed JWT tokens with 1-hour expiry.
- [x] `authMiddleware` (`middleware/auth.js`) protecting `/api/tasks` endpoints via `Authorization: Bearer <token>`.
- [x] `/api/auth/me` endpoint returning currently authenticated user details.
- [x] Frontend AuthContext state management and login/register UI pages.

---

## ⚡ How to Run the Application Locally

### Prerequisites
- Node.js (v18+) & npm installed.
- (Optional) MongoDB local service or MongoDB Atlas connection string.

### Step 1: Start the Backend Express Server
```bash
cd backend
npm install
npm run dev # or node server.js
```
The server will start at `http://localhost:5000`.

### Step 2: Start the Frontend React Dev Server
In a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The React SPA will start at `http://localhost:5173`. Open your browser and navigate to `http://localhost:5173`.

---

## 🧪 Testing Backend Endpoints (Postman / Thunder Client)

1. **Register User:** `POST http://localhost:5000/api/auth/register`  
   Body (JSON): `{ "name": "Kunj Sheth", "email": "kunj@example.com", "password": "password123" }`
2. **Login User:** `POST http://localhost:5000/api/auth/login`  
   Body (JSON): `{ "email": "kunj@example.com", "password": "password123" }`
3. **Get Tasks:** `GET http://localhost:5000/api/tasks`
4. **Create Task:** `POST http://localhost:5000/api/tasks`  
   Body (JSON): `{ "title": "Test Practical 4 API", "priority": "high" }`
5. **Delete Task:** `DELETE http://localhost:5000/api/tasks/<task_id>`
