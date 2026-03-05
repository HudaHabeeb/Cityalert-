# CityAlert Project Development Plan & Todo

This document outlines the detailed steps to develop the CityAlert platform, based on the specific design and requirements documents provided.

## 1. Prerequisites (Human / Setup)

Before the LLM can effectively take over the full development, the following environments and accounts must be set up.

### System Requirements
- [ ] **Node.js**: Install LTS version (v18+).
- [ ] **Python**: Install version 3.10+.
- [ ] **MySQL**: Install MySQL Server locally OR set up a cloud instance (e.g., Railway, PlanetScale).
- [ ] **Git**: Ensure Git is installed and configured.
- [ ] **VS Code**: Recommended IDE with extensions:
    -   ESLint, Prettier
    -   Python, Pylance
    -   Tailwind CSS IntelliSense

### Cloud Services Setup
- [ ] **Firebase Project**:
    -   Create a new project at [console.firebase.google.com](https://console.firebase.google.com/).
    -   Enable **Authentication** (Email/Password, Google).
    -   Enable **Cloud Messaging** (for Push Notifications).
    -   Enable **Storage** (for media files).
    -   **Action**: Download `google-services.json` (for Mobile) and get Web Config (API Key, Auth Domain, etc.).
- [ ] **Google Maps Platform** (Optional but recommended for Geo-location):
    -   Get API Key for Maps SDK and Geocoding API.
- [ ] **HuggingFace** (for AI Models):
    -   Create account and get Access Token (if using hosted inference API).

---

## 2. Platform Setup & Initialization

### Frontend (Web) - *Existing*
The initial design is already built using Vite + React + TypeScript + Tailwind.
- [ ] **Audit Dependencies**:
    -   Current `package.json` includes `shadcn/ui` components, `react-router-dom`, `react-query`.
    -   **Missing**: Install `framer-motion` (for animations mentioned in Design Doc) and `axios` (for API requests).
    -   Command: `npm install framer-motion axios`
- [ ] **Environment Variables**:
    -   Create `.env` file in root.
    -   Add: `VITE_API_URL=http://localhost:8000`, `VITE_FIREBASE_API_KEY=...`

### Backend (API) - *To Be Created*
- [ ] **Initialize Folder**: Create `backend` directory in root.
- [ ] **Virtual Environment**:
    -   Run: `python -m venv venv`
    -   Activate: `.\venv\Scripts\activate` (Windows)
- [ ] **Install Dependencies**:
    -   Command: `pip install fastapi uvicorn[standard] sqlalchemy pymysql python-jose[cryptography] passlib[bcrypt] python-multipart python-dotenv httpx`
- [ ] **Structure**:
    -   Create `app/main.py`, `app/models`, `app/schemas`, `app/routers`.

### Mobile (App) - *To Be Created*
- [ ] **Initialize Expo**:
    -   Command: `npx create-expo-app@latest mobile -t expo-template-blank-typescript`
- [ ] **Install Core Libs**:
    -   Command: `npx expo install react-native-maps expo-location expo-file-system axios`

---

## 3. Human Development Steps

These are tasks best performed by the developer to ensure security and proper configuration.

- [ ] **Database Creation**:
    -   Log in to MySQL and create database: `CREATE DATABASE cityalert;`
    -   Update Backend `.env` with `DATABASE_URL=mysql+pymysql://user:pass@localhost/cityalert`.
- [ ] **Firebase Config Injection**:
    -   Place `google-services.json` in `mobile/` root.
    -   Add Firebase Web Config to `src/firebaseConfig.ts` (create if missing).
- [ ] **Repository Management**:
    -   Ensure `.gitignore` covers `venv/`, `node_modules/`, `.env`, `*.pyc`.

---

## 4. LLM Development Steps

This section details the tasks for the AI Assistant to implement, broken down by phase.

### Phase 1: Backend Core & Database (FastAPI)
- [ ] **Database Models (SQLAlchemy)**:
    -   Create `User` model (id, email, password_hash, role, location).
    -   Create `News` model (id, title, content, category, location, verification_score).
    -   Create `Report` model (Citizen submissions).
    -   Create `Poll` & `Vote` models.
- [ ] **Pydantic Schemas**:
    -   Define Request/Response schemas for all models to ensure data validation.
- [ ] **Authentication Module**:
    -   Implement `auth.py` with JWT token generation and verification.
    -   Create `get_current_user` dependency for protected routes.
- [ ] **Initial Migration**:
    -   Setup Alembic (optional) or use `engine.begin()` to create tables on startup.

### Phase 2: Backend Feature Implementation
- [ ] **News API**:
    -   `GET /news`: Fetch verified news (filter by location/category).
    -   `POST /news`: Admin/Staff create news.
- [ ] **Citizen Reporting API**:
    -   `POST /report`: Upload image/text.
    -   Implement logic to flag for moderation.
- [ ] **Geo-Fencing Logic**:
    -   Implement utility to query "Reports within X km of User Location".
- [ ] **AI Integration (Stub/Real)**:
    -   Create service to "score" news credibility (can be mock function initially, then integrate HuggingFace).

### Phase 3: Frontend Integration (Web Portal)
*Note: Integrate with existing UI components.*
- [ ] **API Client**:
    -   Setup `api.ts` with Axios interceptors for JWT token injection.
- [ ] **Auth Flow**:
    -   Connect Login/Register forms to Backend `/auth/login`.
    -   Store JWT in `localStorage` or Cookie.
- [ ] **Dashboard State**:
    -   Use `React Query` to fetch Admin Analytics from Backend.
- [ ] **News Feed**:
    -   Replace mock data in grid view with real data from `GET /news`.
- [ ] **Real-time Updates**:
    -   Integrate Socket.io client (or polling) for live alerts.

### Phase 4: Mobile App Development (React Native)
- [ ] **Navigation Setup**:
    -   Implement Tab Navigator (Home, Map, Report, Profile).
- [ ] **Location Services**:
    -   Request permissions and get user coordinates.
- [ ] **Map View**:
    -   Display User location and nearby Warning markers.
- [ ] **Push Notifications**:
    -   Integrate Firebase Cloud Messaging listener.

### Phase 5: Polish & Final Review
- [ ] **Dark Mode**: Ensure Tailwind `dark:` classes are active based on system pref.
- [ ] **Animations**: Add `framer-motion` transitions to Web page loads.
- [ ] **Testing**: Verify API endpoints with Postman/Swagger UI (`/docs`).
