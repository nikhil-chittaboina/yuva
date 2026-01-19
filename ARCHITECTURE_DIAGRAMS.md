# 📊 Architecture & Data Flow Visualization

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           USER'S BROWSER                                 │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                      FRONTEND (Vite + React)                      │  │
│  │  ┌──────────────────────────────────────────────────────────┐   │  │
│  │  │  Pages: Jobs, Details, Applications, Favorites, Profile │   │  │
│  │  └──────────────────────────────────────────────────────────┘   │  │
│  │  ┌──────────────────────────────────────────────────────────┐   │  │
│  │  │  Services: API client, Job Service, Auth Service        │   │  │
│  │  └──────────────────────────────────────────────────────────┘   │  │
│  │  ┌──────────────────────────────────────────────────────────┐   │  │
│  │  │  Hooks: useJobs, useAuth, TanStack Query Integration    │   │  │
│  │  └──────────────────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                  │                                       │
│              HTTP + JWT Token (in Authorization header)                 │
│                                  │                                       │
└──────────────────────────────────┼───────────────────────────────────────┘
                                   ▼
            ┌──────────────────────────────────────┐
            │    Internet / Network Layer           │
            │    (HTTPS in production)              │
            └──────────────────────────────────────┘
                                   │
┌──────────────────────────────────▼───────────────────────────────────────┐
│                         BACKEND SERVER                                     │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │ Express.js Application (Node.js)                                  │  │
│  │ Running on: http://localhost:3001                                 │  │
│  │                                                                    │  │
│  │  ┌──────────────────────────────────────────────────────────┐   │  │
│  │  │  Routes Layer (Express Router)                           │   │  │
│  │  │  - /api/auth/* (Authentication)                          │   │  │
│  │  │  - /api/jobs/* (Job Management)                          │   │  │
│  │  │  - /api/applications/* (Applications)                    │   │  │
│  │  │  - /api/favorites/* (Favorites)                          │   │  │
│  │  └──────────────────────────────────────────────────────────┘   │  │
│  │                         │ Request handling                        │  │
│  │  ┌──────────────────────▼──────────────────────────────────┐   │  │
│  │  │  Middleware Layer                                       │   │  │
│  │  │  - Authentication (JWT verification)                    │   │  │
│  │  │  - CORS (Cross-Origin)                                  │   │  │
│  │  │  - Error Handling                                       │   │  │
│  │  │  - Body Parsing (JSON)                                  │   │  │
│  │  └──────────────────────▬──────────────────────────────────┘   │  │
│  │                         │ Validated request                      │  │
│  │  ┌──────────────────────▼──────────────────────────────────┐   │  │
│  │  │  Controllers Layer (Business Logic)                     │   │  │
│  │  │  - authController (register, login)                     │   │  │
│  │  │  - jobController (fetch, create, update)                │   │  │
│  │  │  - applicationController (track applications)           │   │  │
│  │  │  - favoriteController (manage favorites)                │   │  │
│  │  └──────────────────────▬──────────────────────────────────┘   │  │
│  │                         │ Database query                         │  │
│  │  ┌──────────────────────▼──────────────────────────────────┐   │  │
│  │  │  Models Layer (Mongoose Schema)                         │   │  │
│  │  │  - User (email, password, preferences)                  │   │  │
│  │  │  - Job (title, dates, qualifications)                   │   │  │
│  │  │  - Application (user → job relationship)                │   │  │
│  │  │  - Favorite (user → job bookmark)                       │   │  │
│  │  └──────────────────────┬──────────────────────────────────┘   │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                   │ MongoDB Protocol                       │
└───────────────────────────────────┼──────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼──────────────────────────────────────┐
│                         DATABASE LAYER                                     │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │  MongoDB (NoSQL Document Database)                                │  │
│  │  Location: localhost:27017 (local) or MongoDB Atlas (cloud)      │  │
│  │                                                                    │  │
│  │  Collections:                                                     │  │
│  │                                                                    │  │
│  │  ┌─────────────────────┐  ┌──────────────────┐                  │  │
│  │  │   Jobs Collection   │  │ Users Collection │                  │  │
│  │  │                     │  │                  │                  │  │
│  │  │ - 8+ Job documents  │  │ - User documents │                  │  │
│  │  │ - Full-text indexes │  │ - Hashed passwd  │                  │  │
│  │  │ - State, type filter│  │ - Preferences    │                  │  │
│  │  └─────────────────────┘  └──────────────────┘                  │  │
│  │                                                                    │  │
│  │  ┌──────────────────────┐  ┌──────────────────┐                │  │
│  │  │Applications Collection│  │Favorites Collection│              │  │
│  │  │                       │  │                  │                 │  │
│  │  │- Tracks user apps    │  │- User favorites  │                │  │
│  │  │- Links user ↔ job    │  │- Links user ↔ job│                │  │
│  │  │- Status tracking     │  │- Quick access    │                │  │
│  │  └──────────────────────┘  └──────────────────┘                │  │
│  │                                                                    │  │
│  │  Indexes: state, job_status, full-text search, compound        │  │
│  └────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## Request/Response Cycle

```
┌─────────────────────────────────────────────────────────────────┐
│                     USER INTERACTION                             │
│  User clicks "Browse Jobs" button on frontend                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│             FRONTEND REACT COMPONENT                            │
│  JobsPage.tsx executes:                                        │
│  const { data } = useJobs({ state: 'Telangana' })             │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│         TANSTACK QUERY HOOKS (hooks/useJobs.ts)               │
│  ├─ Check cache for previous results                          │
│  ├─ If not cached, trigger API call                           │
│  └─ useQuery hooks jobService.getJobs()                       │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│         API SERVICE LAYER (services/jobService.js)            │
│  jobService.getJobs(filters) creates:                         │
│                                                                 │
│  GET /api/jobs?state=Telangana                                │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│          AXIOS HTTP CLIENT (services/api.js)                   │
│  ├─ Reads JWT token from localStorage                         │
│  ├─ Adds to request header:                                   │
│  │  Authorization: Bearer JWT_TOKEN_HERE                      │
│  ├─ Sets Content-Type: application/json                       │
│  └─ Sends HTTP GET request                                    │
└────────────────────────────┬────────────────────────────────────┘
                             │
                  NETWORK REQUEST >>>
                  GET /api/jobs?state=Telangana
                  Authorization: Bearer ...
                             │
┌────────────────────────────▼────────────────────────────────────┐
│           EXPRESS SERVER (backend/src/server.js)               │
│  Receives request, routes to appropriate handler               │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│          ROUTE HANDLER (routes/jobRoutes.js)                   │
│  router.get('/', getJobs)  // Calls controller                 │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│       MIDDLEWARE (middleware/auth.js)                          │
│  authenticate middleware:                                      │
│  ├─ Extract token from Authorization header                  │
│  ├─ Call verifyToken(token)                                  │
│  ├─ If valid: add user to req.user                          │
│  ├─ If invalid: return 401 Unauthorized                     │
│  └─ Continue to next middleware                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│       CONTROLLER (controllers/jobController.js)                │
│  getJobs async function:                                       │
│  ├─ Extract query params (state, job_type, etc)             │
│  ├─ Build MongoDB filter object                             │
│  ├─ Call Job.find(filter).skip().limit()                   │
│  └─ Return paginated results                                │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│      MONGOOSE MODEL (models/Job.js)                            │
│  Job.find() schema:                                            │
│  ├─ Validates document structure                             │
│  ├─ Applies indexes for optimization                        │
│  ├─ Returns cursor for querying                            │
│  └─ Executes: skip(0).limit(20)                            │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│         MONGODB DATABASE                                        │
│  db.jobs.find({ state: 'Telangana' })                         │
│           .skip(0)                                            │
│           .limit(20)                                          │
│  ├─ Uses indexes for fast lookup                             │
│  ├─ Filters: state = 'Telangana'                            │
│  ├─ Returns first 20 matching documents                     │
│  └─ Counts total matching documents                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                  <<< RESPONSE SENT
                   Response: 200 OK
                  [ 20 job documents ]
                             │
┌────────────────────────────▼────────────────────────────────────┐
│        EXPRESS RESPONSE HANDLER                                │
│  Format response object:                                       │
│  {                                                             │
│    "jobs": [...20 documents...],                              │
│    "pagination": {                                            │
│      "total": 45,                                             │
│      "page": 1,                                               │
│      "limit": 20,                                             │
│      "pages": 3                                               │
│    }                                                           │
│  }                                                             │
│  res.json(response)                                           │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│         AXIOS CLIENT (Response Handler)                        │
│  ├─ Check HTTP status (200 = OK)                             │
│  ├─ Parse JSON response                                      │
│  ├─ Resolve promise with data                               │
│  └─ Send to TanStack Query                                  │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│      TANSTACK QUERY                                            │
│  ├─ Receive API response                                      │
│  ├─ Cache the response                                        │
│  ├─ Mark query as "success"                                  │
│  ├─ Trigger component update                                 │
│  └─ Set staleTime = (refetch if outdated)                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│       REACT COMPONENT                                          │
│  JobsPage.tsx re-renders:                                     │
│  ├─ data now = { jobs: [...], pagination: {...} }           │
│  ├─ isLoading = false                                        │
│  ├─ Render JobCard components for each job                  │
│  ├─ Display pagination controls                             │
│  └─ User sees 20 government jobs from Telangana             │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│         BROWSER RENDERS UI                                     │
│  ✅ User sees list of government jobs                          │
│  ✅ Can filter, search, and apply for jobs                     │
│  ✅ Pagination works smoothly                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Authentication Token Flow

```
┌──────────────────────────────┐
│ User Registration Page       │
│ Enters: email, password, name│
└───────────┬──────────────────┘
            │
┌───────────▼──────────────────┐
│ authService.register()       │
│ POST /api/auth/register      │
│ {email, password, name}      │
└───────────┬──────────────────┘
            │
┌───────────▼──────────────────┐
│ Backend: authController.js   │
│ ├─ Validate inputs          │
│ ├─ Hash password bcrypt(10) │
│ ├─ Save User document       │
│ ├─ generateToken(user._id)  │
│ └─ Return {token, user}     │
└───────────┬──────────────────┘
            │
┌───────────▼──────────────────────────────────┐
│ Frontend receives token                      │
│ ├─ Save to localStorage.setItem('token')    │
│ ├─ Save user data to localStorage           │
│ ├─ AuthContext.user = userData              │
│ └─ Redirect to /dashboard                   │
└───────────┬──────────────────────────────────┘
            │
   NOW USER IS AUTHENTICATED
            │
┌───────────▼──────────────────────────────────┐
│ Any Protected Request (e.g., /applications)  │
│                                              │
│ axios.get('/api/applications')               │
│           ↓                                   │
│ API interceptor reads localStorage           │
│ Adds: Authorization: Bearer TOKEN            │
│           ↓                                   │
│ POST /api/applications                       │
│ Headers: {                                   │
│   Authorization: Bearer eyJhbGc...          │
│ }                                            │
└───────────┬──────────────────────────────────┘
            │
┌───────────▼──────────────────────────────────┐
│ Backend Middleware: auth.js                 │
│                                              │
│ authenticate(req, res, next) {               │
│  const token = req.headers.authorization    │
│                 .split(' ')[1]              │
│  const decoded = verifyToken(token)         │
│  if (!decoded) return 401                   │
│  req.user = decoded                         │
│  next()  // Continue to controller          │
│ }                                            │
└───────────┬──────────────────────────────────┘
            │
┌───────────▼──────────────────────────────────┐
│ Controller has access to req.user.userId    │
│ Can retrieve user-specific data             │
│ ├─ My applications                          │
│ ├─ My favorites                             │
│ ├─ My profile                               │
│ └─ Create applications linked to user       │
└───────────┬──────────────────────────────────┘
            │
       Success Response
   Return user's data
            │
┌───────────▼──────────────────────────────────┐
│ Token expires in 7 days                      │
│ User needs to login again                    │
│ New token generated                          │
│ Process repeats...                           │
└───────────────────────────────────────────────┘
```

---

## Data Model Relationships

```
┌─────────────────────────────────────────────────────────────────┐
│                     DATABASE RELATIONSHIPS                       │
└─────────────────────────────────────────────────────────────────┘

                          USER
                      ┌────────┐
                      │ _id    │
                      │ email  │
                      │ name   │
                      │ role   │
                      └────┬───┘
                           │
                ┌──────────┴──────────┐
                │                     │
         ┌──────▼──────┐      ┌───────▼────────┐
         │ APPLICATIONS│      │   FAVORITES    │
         ├─────────────┤      ├────────────────┤
         │ user_id ──┐ │      │ user_id ────┐ │
         │ job_id  ──┼┼──┐    │ job_id ────┼┼──┐
         │ status    │ │  │    │ createdAt  │ │  │
         │ notes     │ │  │    └────────────┘ │  │
         │ applied   │ │  │                   │  │
         │ date      │ │  │                   │  │
         └───────────┘ │  │                   │  │
                       │  │                   │  │
                       │  ├───────────────┬───┘  │
                       │  │               │      │
                    ┌──▼──┴──────────────┴──────▼──┐
                    │         JOB                  │
                    ├──────────────────────────────┤
                    │ _id                          │
                    │ job_id                       │
                    │ title                        │
                    │ state                        │
                    │ department                   │
                    │ job_type                     │
                    │ qualifications[]             │
                    │ vacancies                    │
                    │ salary                       │
                    │ official_pdf                 │
                    │ job_status                   │
                    │ createdAt, updatedAt         │
                    └──────────────────────────────┘

                        RELATIONSHIPS:
    1 User → Many Applications (1 user applies to many jobs)
    1 User → Many Favorites (1 user favorites many jobs)
    Many Applications → 1 Job (multiple users apply to 1 job)
    Many Favorites → 1 Job (multiple users favorite 1 job)
```

---

## Component Hierarchy

```
App.tsx (Root)
│
├─ AuthProvider (Context)
│  └─ Provides user auth state to entire app
│
├─ BrowserRouter (React Router)
│  │
│  ├─ Route: /
│  │  └─ Index.tsx
│  │
│  ├─ Route: /jobs
│  │  └─ JobsPage.tsx
│  │     ├─ JobFilters.tsx
│  │     ├─ JobCard.tsx (multiple)
│  │     └─ Pagination
│  │
│  ├─ Route: /job/:id
│  │  └─ JobDetailModal.tsx
│  │     ├─ Official PDF Link
│  │     ├─ Apply Button
│  │     └─ Favorite Button
│  │
│  ├─ Route: /applications
│  │  └─ MyApplications.tsx
│  │     ├─ Status Filter
│  │     └─ ApplicationCard (multiple)
│  │
│  ├─ Route: /favorites
│  │  └─ MyFavorites.tsx
│  │     └─ JobCard (multiple)
│  │
│  ├─ Route: /profile
│  │  └─ UserProfile.tsx
│  │
│  ├─ Route: /login
│  │  └─ LoginPage.tsx
│  │
│  └─ Route: /register
│     └─ RegisterPage.tsx
│
├─ Header.tsx (Navigation)
├─ Footer.tsx
└─ Toaster (Notifications)
```

---

## API Call Flow

```
FRONTEND                    BACKEND                 DATABASE
  │                           │                         │
  ├─ useJobs()────────GET────>│ /api/jobs               │
  │  (TanStack Query)          │ jobRoutes.js            │
  │                            ├─ getJobs controller    │
  │                            ├─ auth middleware      │
  │                            ├─ build filter         │
  │                            └───────────────────────>│ Job.find()
  │                            │ (MongoDB query)        │
  │  <─────────────────────────┤ <──────────────────────┤
  │  (cached in Query client)   │ [8 job documents]     │
  │                             │                       │
  │                             │                       │
  ├─ useApplyForJob()───POST─->│ /api/applications     │
  │  (Mutation)                 │ applicationRoutes.js   │
  │                             ├─ applyForJob          │
  │                             ├─ auth middleware      │
  │                             ├─ create Application   │
  │                             └──────────────────────>│ Application.save()
  │  <─────────────────────────┤ <──────────────────────┤
  │  (invalidate & refetch)     │ { application... }     │
  │                             │                       │
  │                             │                       │
  ├─ useMyApplications()─GET─-> │ /api/applications     │
  │                             │ auth middleware       │
  │                             │ get user's apps       │
  │                             └──────────────────────>│ Application.find()
  │  <─────────────────────────┤ <──────────────────────┤
  │  (displayed in component)   │ [user's apps + jobs]   │
  │                             │ (populated)           │
```

---

This complete architecture ensures:

- ✅ Scalability
- ✅ Security
- ✅ Maintainability
- ✅ Performance
- ✅ User Experience
