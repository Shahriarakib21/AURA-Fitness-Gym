# AURA Fitness & Gym Management Platform

Welcome to the full-stack version of AURA Fitness, a premium gym management platform designed as a scalable monorepo.

## Project Structure

```
├── backend/                  # Node.js + Express + Mongoose Backend
│   ├── src/
│   │   ├── config/           # Database configurations (MongoDB)
│   │   ├── controllers/      # MVC controllers (Auth, Bookings, Workouts)
│   │   ├── middleware/       # JWT parsing and Role access (RBAC)
│   │   ├── models/           # Mongoose DB collection schemas
│   │   └── routes/           # API endpoints (Rate-limited, CORS protected)
│   ├── .env                  # Environment Variables
│   ├── package.json          # Node dependencies
│   └── server.js             # Express & Socket.io server entry point
│
└── frontend/                 # Vite + React + Tailwind CSS Frontend
    ├── src/
    │   ├── components/       # Global layouts, Navbar, Booking Modal
    │   ├── pages/            # Dashboard, Workout Tracker, Meal Planner
    │   ├── sections/         # 13 Landing sections
    │   └── utils/            # Axios API routes
    ├── package.json          # Frontend dependencies
    └── vite.config.js        # Vite configurations
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18+ recommended)
- [MongoDB](https://www.mongodb.com/) (running locally or a cloud Mongo Atlas URI)

### 1. Database Setup
Ensure your local MongoDB instance is active on standard port `27017` (`mongodb://127.0.0.1:27017/aura_fitness`).
> [!NOTE]
> The database will automatically seed the four elite trainer profiles (`Alex Rivers`, `Sarah Jenkins`, `David Vance`, `Emma Stone`) upon its first connection!

### 2. Install Backend Dependencies & Start Server
Navigate to the `backend` folder, install dependencies, and launch:
```bash
cd backend
npm install
npm run start
```
The server will start executing on **`http://localhost:5000`**.

### 3. Install Frontend Dependencies & Start Client
Navigate to the `frontend` folder, install libraries, and run the development bundle:
```bash
cd ../frontend
npm install
npm run dev
```
The client app will launch locally on **`http://localhost:5173`**.

---

## Key Features Implemented

1. **Role-Based Access Control (RBAC):** Restrict capabilities specifically for `user`, `trainer`, and `admin` roles using Express middleware.
2. **Interactive Planners:** Add, complete, and delete entries inside the Workout Schedule and Meal Planner pages, which sync immediately with MongoDB.
3. **Weight Analytics Chart:** Area charts rendered using clean, dynamic SVG plots directly inside the User Dashboard.
4. **Stripe Subscription Simulator:** Custom checkout logic simulates membership billing.
5. **Real-time WebSockets:** Live chat integrations and alert routing handled via Socket.io.
6. **API Security:** Powered by Helmet, CORS protections, password bcrypt hashing, input sanitization, and route-specific rate limits.
