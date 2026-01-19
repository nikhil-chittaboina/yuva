# 🔗 Frontend-Backend Integration Guide

## How the Application Works End-to-End

```
USER BROWSER (Frontend)
    ↓
    ├─→ React Components (UI)
    ├─→ User Actions (Click, Submit)
    ├─→ React Hooks (useState, useContext)
    ├─→ API Service Layer (jobService.js)
    ├─→ Axios Client with Interceptors
    ├─→ Send HTTP Request with JWT Token
    │
    ↓
NETWORK REQUEST
    GET /api/jobs HTTP/1.1
    Host: localhost:3001
    Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
    Content-Type: application/json
    │
    ↓
EXPRESS SERVER (Backend)
    ├─→ Route Handler (jobRoutes.js)
    ├─→ Controller Function (jobController.js)
    ├─→ Authentication Middleware (verify JWT)
    ├─→ Validation & Business Logic
    ├─→ Database Query (Mongoose)
    │
    ↓
MONGODB DATABASE
    ├─→ Find Documents
    ├─→ Apply Filters
    ├─→ Sort & Paginate
    ├─→ Return Results
    │
    ↓
EXPRESS SERVER (Processing Response)
    ├─→ Format JSON Response
    ├─→ Add Pagination Info
    ├─→ Send HTTP Response
    │
    ↓
NETWORK RESPONSE
    HTTP/1.1 200 OK
    Content-Type: application/json

    {
      "jobs": [...],
      "pagination": {...}
    }
    │
    ↓
BROWSER (Frontend Processing)
    ├─→ Axios Interceptor (check status)
    ├─→ TanStack Query (cache data)
    ├─→ React State Update
    ├─→ Component Re-render
    ├─→ Display Jobs to User
```

---

## Data Flow Examples

### Example 1: User Browses Jobs

```
1. User opens app → Index.tsx mounts
                    ↓
2. useJobs() hook executes
   - Calls jobService.getJobs()
   - Makes GET /api/jobs
                    ↓
3. Backend processes request
   - Verifies query parameters
   - Builds MongoDB filter
   - Executes find() query
   - Returns paginated results
                    ↓
4. Frontend receives data
   - TanStack Query caches response
   - Component state updates
   - Jobs render in JobCard components
                    ↓
5. User sees list of government jobs
   - Filters work instantly (cached)
   - Can click job for details
```

### Example 2: User Registers & Logs In

```
1. User fills registration form (Frontend)
   Email: "user@example.com"
   Password: "SecurePass123"
   Name: "John Doe"
                    ↓
2. authService.register() called
   - Validates form fields
   - Makes POST /api/auth/register
   - Sends: { email, password, name, phone }
                    ↓
3. Backend processes registration
   - Validates input (email format, password length)
   - Checks if user already exists
   - Hash password with bcrypt (10 salt rounds)
   - Create new User document
   - Generate JWT token (7-day expiry)
   - Return: { token, user }
                    ↓
4. Frontend receives response
   - Save token to localStorage
   - Save user data to localStorage
   - AuthContext updates (user state)
   - Redirect to dashboard
                    ↓
5. User logged in
   - Token automatically added to all requests
   - Can access protected endpoints
   - Can apply for jobs, add favorites
```

### Example 3: User Applies for a Job

```
1. User clicks "Apply" button (JobDetailModal.tsx)
   - jobId = selected job._id
                    ↓
2. useApplyForJob() mutation triggered
   - Calls applicationService.applyForJob(jobId)
   - Makes POST /api/applications
   - Includes: { job_id: jobId }
   - Includes token: Authorization: Bearer TOKEN
                    ↓
3. Backend processes application
   - Authenticate middleware verifies token
   - Extract user ID from token
   - Check if already applied (prevent duplicate)
   - Create new Application document
   - Link user_id + job_id
   - Save with status: "Applied"
                    ↓
4. Frontend handles response
   - invalidateQueries(['applications'])
   - Refetch user's applications
   - Show success toast message
   - Update UI to show "Applied"
   - Disable "Apply" button
                    ↓
5. User sees confirmation
   - Application added to MyApplications
   - Can now update status (Preparing, Ignored, etc.)
   - Can add exam roll number
```

---

## File Connections

### When User Clicks a Job Title

```
Frontend:
  JobCard.tsx
    ↓ (calls onClick handler)
  Navigate to /job/:id
    ↓
  JobDetailModal.tsx mounts
    ↓ (calls useJobById hook)
  useJobs.ts (custom hook)
    ↓ (calls jobService)
  jobService.js (getJobById)
    ↓ (uses axios api client)
  api.js (interceptor adds token)
    ↓ HTTP GET /api/jobs/{id}

Backend:
  jobRoutes.js
    ↓ (routes request)
  jobController.js (getJobById)
    ↓ (queries database)
  Job.js (Mongoose model)
    ↓ (queries MongoDB)
  MongoDB
    ↓ (finds document)
  Returns job data
    ↓
  Frontend displays in modal
```

---

## Authentication Token Flow

```
LOGIN:
┌─────────────────────────────────────────┐
│ User submits email + password           │
│ → authService.login(email, password)    │
│ → POST /api/auth/login                  │
│ → Backend verifies & returns JWT token  │
│ → localStorage.setItem('token', token)  │
│ → AuthContext.user = userData           │
└─────────────────────────────────────────┘
                    ↓
PROTECTED REQUEST:
┌─────────────────────────────────────────┐
│ Any API call:                           │
│ → axios.get('/api/applications')        │
│ → api.js interceptor reads localStorage │
│ → Adds: Authorization: Bearer TOKEN     │
│ → Sends request to backend              │
│ → Backend middleware verifies JWT       │
│ → If valid: allow request               │
│ → If invalid: return 401 Unauthorized   │
└─────────────────────────────────────────┘
                    ↓
REFRESH NEEDED:
┌─────────────────────────────────────────┐
│ Token expires (7 days) or invalid       │
│ → api.js error interceptor catches 401  │
│ → Removes token from localStorage       │
│ → Redirects to /login                   │
│ → User logs in again                    │
└─────────────────────────────────────────┘
```

---

## State Management

### Global State (Auth Context)

```javascript
// App.tsx wraps everything with AuthProvider
<AuthProvider>
  <BrowserRouter>
    <Routes>{/* All components can access useAuth() */}</Routes>
  </BrowserRouter>
</AuthProvider>;

// Any component can use:
const { user, login, logout, isAuthenticated } = useAuth();
```

### Server State (TanStack Query)

```javascript
// Manages API data caching & sync
const { data: jobs, isLoading, error } = useJobs(filters);

// Automatically:
// - Caches API responses
// - Deduplicates requests
// - Background refetch
// - Invalidates on mutations
// - Pagination support
```

### Component State (useState)

```javascript
// Local component state
const [filters, setFilters] = useState({});
const [page, setPage] = useState(1);

// Re-renders on change
```

---

## API Call Examples from Frontend

### 1. Get All Jobs (Public)

```javascript
// components/JobsPage.tsx
const JobsPage = () => {
  const [filters, setFilters] = useState({
    state: "Telangana",
    job_status: "Open",
  });

  // useJobs hook from hooks/useJobs.ts
  const { data, isLoading } = useJobs(filters);

  return (
    <div>
      {data?.jobs.map((job) => (
        <JobCard key={job._id} job={job} />
      ))}
    </div>
  );
};
```

### 2. Apply for Job (Protected)

```javascript
// components/JobDetailModal.tsx
const applyMutation = useApplyForJob();

const handleApply = async () => {
  try {
    // jobService.applyForJob(jobId)
    // → POST /api/applications
    // → Backend creates Application
    await applyMutation.mutateAsync(jobId);
    toast.success("Applied successfully!");
  } catch (error) {
    toast.error(error.message);
  }
};
```

### 3. Get User Profile (Protected)

```javascript
// components/UserProfile.tsx
const ProfilePage = () => {
  const { user } = useAuth();
  // user from AuthContext
  // Already has data from login

  const handleUpdate = async (updates) => {
    // authService.updateProfile(updates)
    // → PUT /api/auth/profile
    const response = await authService.updateProfile(updates);
    // AuthContext updates
  };
};
```

### 4. Add to Favorites (Protected)

```javascript
// components/JobCard.tsx
const addToFavorites = useAddFavorite();

const handleFavorite = async () => {
  // favoriteService.addFavorite(jobId)
  // → POST /api/favorites
  await addToFavorites.mutateAsync(jobId);

  // TanStack Query invalidates ['favorites']
  // Refetch happens automatically
};
```

---

## Database Relationships

```
User
 ├── Applications (one-to-many)
 │    └── Job (many-to-one)
 │
 └── Favorites (one-to-many)
      └── Job (many-to-one)

Job
 ├── Applications (one-to-many)
 │    └── User (many-to-one)
 │
 └── Favorites (one-to-many)
      └── User (many-to-one)
```

### Example Query:

```javascript
// Get user's applications with job details
Application.find({ user_id }).populate("job_id"); // Joins Job data
// Returns: [{ user_id, job_id: { _id, title, ... }, ... }]
```

---

## Performance Optimizations

### Frontend

1. **Code Splitting** - Route-based lazy loading
2. **Caching** - TanStack Query caches API responses
3. **Pagination** - Load 20 jobs at a time
4. **Debouncing** - Search input debounced
5. **Memoization** - useMemo for expensive calculations

### Backend

1. **Indexing** - MongoDB indexes on frequently queried fields
2. **Pagination** - Limit results to 20-50 per request
3. **Filtering** - Pre-filter in database, not in app
4. **Connection Pooling** - Mongoose manages MongoDB connections
5. **Middleware** - Auth check early in request pipeline

### Network

1. **Compression** - gzip enabled by default
2. **Headers** - Cache-Control for static files
3. **Token** - JWT avoids database lookup on every request

---

## Error Handling

### Frontend

```javascript
try {
  const response = await api.get("/api/jobs");
  // Success
} catch (error) {
  // Axios interceptor might redirect to login
  if (error.response?.status === 401) {
    // Already handled by interceptor
  } else if (error.response?.status === 400) {
    toast.error(error.response.data.error);
  }
}
```

### Backend

```javascript
// All controllers wrapped with error handler
export const getJobs = async (req, res, next) => {
  try {
    // ... logic ...
  } catch (error) {
    next(error); // Passes to error middleware
  }
};

// Error middleware (middleware/auth.js)
export const errorHandler = (err, req, res, next) => {
  // Centralized error response
  res.status(err.status || 500).json({ error: err.message });
};
```

---

## Real-Time Data Sync

Currently using polling (TanStack Query background refetch).

Future enhancements:

```javascript
// Could use WebSocket for real-time updates
const socket = io("http://localhost:3001");

socket.on("job:created", (newJob) => {
  queryClient.invalidateQueries(["jobs"]);
});
```

---

## Security Considerations

### Frontend

- ✅ Token stored in localStorage (can add httpOnly if backend enables Set-Cookie)
- ✅ Validation before API calls (Zod)
- ✅ Protected routes (require authentication)
- ✅ HTTPS in production

### Backend

- ✅ JWT token verification
- ✅ Password hashing (bcryptjs)
- ✅ Input validation (Zod)
- ✅ CORS restricted to frontend origin
- ✅ HTTP-only cookies possible (future)
- ✅ Rate limiting ready (future)

---

## Testing the Integration

### Manual Test Checklist

```
1. Backend Health
   [ ] npm run dev in backend/
   [ ] curl http://localhost:3001/api/health
   [ ] Response: { status: "OK" }

2. Register Flow
   [ ] Frontend opens at http://localhost:5173
   [ ] Click "Register"
   [ ] Fill form and submit
   [ ] Verify success message
   [ ] Check browser localStorage for token

3. Login Flow
   [ ] Logout first
   [ ] Click "Login"
   [ ] Enter credentials
   [ ] Verify redirected to dashboard
   [ ] Verify token in localStorage

4. Browse Jobs
   [ ] See list of 8 mock jobs
   [ ] Apply filters
   [ ] Search for "police"
   [ ] Verify pagination works

5. Apply for Job
   [ ] Click "Apply" on a job
   [ ] Verify application created
   [ ] Check MyApplications page

6. Add Favorites
   [ ] Click heart icon on job
   [ ] Navigate to Favorites
   [ ] Verify job appears

7. API Verification
   [ ] curl http://localhost:3001/api/jobs
   [ ] curl -H "Auth: Bearer TOKEN" http://localhost:3001/api/auth/profile
```

---

## Next Steps for Production

1. **Deploy Backend**:
   - Set up MongoDB Atlas
   - Deploy to Railway/Render/AWS
   - Configure environment variables
   - Test all endpoints

2. **Deploy Frontend**:
   - Build: `npm run build`
   - Deploy to Vercel/Netlify
   - Set VITE_API_URL to production backend

3. **Add Scraper**:
   - Create Python/Node scraper
   - Schedule with cron jobs
   - Post data to `/api/jobs` endpoint

4. **Monitor**:
   - Set up error logging
   - Monitor API response times
   - Check database queries

---

This integration provides a **complete, scalable foundation** for your government jobs platform!
