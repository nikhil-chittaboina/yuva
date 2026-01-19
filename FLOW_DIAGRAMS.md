# 🔐 Authentication & Data Flow Diagrams

## Authentication Flow

```
┌─────────────────┐
│   User Visits   │
│  localhost:5173 │
└────────┬────────┘
         │
         ▼
┌─────────────────────┐
│  Not Authenticated? │ ──No──┐
└────────┬────────────┘       │
        Yes                   │
         │                    │
         ▼                    │
┌──────────────────────┐      │
│ Header Shows:        │      │
│ - "Sign In" button   │      │
│ - "Get Started" link │      │
└────────┬─────────────┘      │
         │                    │
    Click Sign In             │
         │                    │
         ▼                    │
┌─────────────────┐           │
│   /login page   │           │
│  - Email input  │           │
│  - Password     │           │
│  - Submit btn   │           │
└────────┬────────┘           │
         │                    │
    POST to API               │
         │                    │
         ▼                    │
┌───────────────────────┐     │
│ POST /api/auth/login  │     │
│ {email, password}     │     │
└────────┬──────────────┘     │
         │                    │
    Backend:                  │
    1. Find user             │
    2. Verify password       │
    3. Generate JWT          │
         │                    │
         ▼                    │
┌──────────────────┐          │
│ Return response: │          │
│ {token, user}    │          │
└────────┬─────────┘          │
         │                    │
    Save to localStorage      │
         │                    │
         ▼                    │
┌──────────────────────┐      │
│ Authenticated User!  │◄─────┘
│ Header Shows:        │
│ - User name          │
│ - Dropdown menu      │
│ - Logout button      │
└──────────────────────┘
```

## Registration Flow

```
┌──────────────────────────────┐
│   User Clicks Register       │
│   "Get Started" button       │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│   /register page             │
│   - Name input               │
│   - Email input              │
│   - Phone (optional)         │
│   - Password input           │
│   - Confirm password         │
│   - Submit button            │
└──────────────┬───────────────┘
               │
        Validation:
        ✓ All fields filled
        ✓ Password >= 6 chars
        ✓ Passwords match
               │
               ▼
┌──────────────────────────────┐
│ POST /api/auth/register      │
│ {name, email, password, ...} │
└──────────────┬───────────────┘
               │
        Backend:
        1. Validate email unique
        2. Hash password
        3. Create user doc
               │
               ▼
┌──────────────────────────────┐
│ Success: Account created!    │
│ Redirect to login page       │
└──────────────┬───────────────┘
               │
    User can now login with
    their credentials
```

## Data Loading Flow

```
┌─────────────────────────────┐
│   Backend starts:           │
│   npm run dev               │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│ 1. Connect to MongoDB       │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│ 2. Check jobs count         │
│    db.jobs.countDocuments() │
└────────────┬────────────────┘
             │
       Count = 0?
             │
       Yes ──┴─┐ No
             │ └──→ Skip scraping
             │      Ready to serve
             ▼
┌─────────────────────────────┐
│ 3. Run Job Scraper          │
│    jobScraper.getAllJobs()  │
└────────────┬────────────────┘
             │
    Parallel fetch from:
    ─────────────────────────
    ├─ TSPSC (Telangana)
    ├─ APPSC (Andhra Pradesh)
    ├─ SSC (Pan-India)
    ├─ RRB (Railways)
    └─ Telangana Police
             │
             ▼
┌─────────────────────────────┐
│ 4. Processing:              │
│    - Remove duplicates      │
│    - Validate data          │
│    - Format dates           │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│ 5. Insert into MongoDB      │
│    40,000+ jobs            │
└────────────┬────────────────┘
             │
             ▼
┌─────────────────────────────┐
│ ✅ Server Ready             │
│ 📡 Frontend can now         │
│    GET /api/jobs            │
└─────────────────────────────┘
```

## API Request Flow (Authenticated)

```
Frontend                Backend
┌──────────────┐       ┌──────────────┐
│  Browser     │       │  Express     │
│  localStorage│       │  Server      │
│  {token}     │       │              │
└──────┬───────┘       └──────┬───────┘
       │                      │
       │ 1. Make request      │
       │    GET /api/jobs     │
       │    Headers:          │
       │    Auth: Bearer ...  │
       ├─────────────────────→│
       │                      │
       │                      │ 2. Middleware:
       │                      │    Verify token
       │                      │    ├─ Check signature
       │                      │    ├─ Check expiry
       │                      │    └─ Extract user
       │                      │
       │                      │ 3. Get data from DB
       │                      │    Find jobs with
       │                      │    filters & pagination
       │                      │
       │ 4. Return response   │
       │    {jobs: [...], ...}│
       │←─────────────────────┤
       │                      │
       │ 5. Update state      │
       │    (TanStack Query)  │
       │    Re-render UI      │
       │                      │
       ▼                      ▼
```

## Job Application Flow

```
User (Authenticated)
        │
        ▼
   Browse Jobs
        │
        ├─ Search/Filter
        │  GET /api/jobs?state=Telangana
        │
        ▼
   Select Job
        │
        ├─ View Details
        │  GET /api/jobs/:id
        │
        ▼
   Apply Button
        │
        ├─ POST /api/applications
        │  {userId, jobId, notes}
        │
        ├─ Backend:
        │  1. Verify user authenticated
        │  2. Verify job exists
        │  3. Check not already applied
        │  4. Create application record
        │
        ▼
   Success!
        │
   ├─ Application saved
   ├─ Confirmation message
   └─ Redirect to "My Applications"
```

## Header State Management

```
┌───────────────────────────────────┐
│         Header Component           │
└──────────────┬────────────────────┘
               │
        useEffect on mount:
        Load user from localStorage
               │
               ▼
        ┌──────────────────┐
        │  user state?     │
        └──────┬────┬──────┘
             YES│   │NO
               │    │
        ┌──────┘    └──────┐
        │                  │
        ▼                  ▼
   ┌─────────────┐  ┌──────────────────┐
   │ Logged In   │  │ Not Logged In     │
   │             │  │                  │
   │ Show:       │  │ Show:            │
   │ • User name │  │ • "Sign In"      │
   │ • Dropdown  │  │ • "Get Started"  │
   │ • Logout btn│  │ • Subscribe btn  │
   └─────────────┘  └──────────────────┘
        │                    │
    Dropdown:            Click either:
    • Applications     ├─→ /login
    • Favorites       └─→ /register
    • Profile
    • Logout
```

## Job Data Structure

```
Job Document (MongoDB)
├─ job_id: "TSPSC-2024-001"
├─ title: "Assistant Commissioner"
├─ state: "Telangana"
├─ department: "TSPSC"
├─ job_type: "Officer"
├─ qualifications: ["Bachelor's Degree", "Age: 21-42"]
├─ total_vacancies: "45"
├─ application_start: 2024-01-15
├─ application_deadline: 2024-02-15
├─ exam_date: 2024-04-20
├─ official_pdf: "https://..."
├─ source_verification: "Official TSPSC Website"
├─ job_status: "Open"
├─ description: "Recruitment for..."
├─ created_at: 2024-01-10
└─ updated_at: 2024-01-10
```

## User Document Structure

```
User Document (MongoDB)
├─ _id: ObjectId
├─ email: "user@example.com"
├─ password: "$2a$10$..." (hashed)
├─ name: "John Doe"
├─ phone: "+91 9876543210"
├─ role: "user"
├─ created_at: 2024-01-10
└─ updated_at: 2024-01-10
```

## API Authentication Flow

```
1. LOGIN REQUEST
   ┌─────────────────────────┐
   │ POST /api/auth/login    │
   │ Body: {email, password} │
   └────────────┬────────────┘
                │
                ▼
   Backend (server.js):
   ├─ Hash incoming password
   ├─ Compare with stored hash
   ├─ If match: Generate JWT
   │  jwt.sign({userId, email}, SECRET, {expiresIn: '7d'})
   ├─ Return: {token, user}
   └─ Frontend stores token
                │
                ▼

2. SUBSEQUENT REQUESTS
   ┌────────────────────────────────┐
   │ GET /api/jobs                  │
   │ Headers:                       │
   │ Authorization: Bearer <token>  │
   └────────────┬───────────────────┘
                │
                ▼
   Backend (middleware/auth.js):
   ├─ Extract token from header
   ├─ Verify signature with SECRET
   ├─ Check expiry date
   ├─ Extract userId
   ├─ Attach to request object
   └─ Call next() to continue
                │
                ▼
   Route Handler:
   ├─ Access req.userId
   ├─ Fetch authenticated user's data
   └─ Return response
```

## Token Lifecycle

```
User Logs In
     │
     ├─ POST /api/auth/login
     │
     └─ Backend generates token
        jwt.sign({userId: "123", email: "..."}, SECRET, {expiresIn: '7d'})
               │
               ├─ Exp time: now + 7 days
               │
               └─→ "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                       │
                       └─→ Frontend stores in localStorage
                           │
                           ├─→ Used in every API request
                           │
                           └─→ Valid for 7 days
                               │
                               After 7 days:
                               ├─ Token expires
                               ├─ API returns 401 Unauthorized
                               ├─ Frontend clears localStorage
                               └─ Redirects to /login
```

---

These diagrams show how all the pieces fit together:

- Authentication (Login/Register/Logout)
- Job data loading from multiple sources
- API request/response flow
- User state management
- Data structures

**Key Points:**
✅ Secure JWT-based authentication
✅ Real government job data from 5 sources
✅ Automatic data loading on startup
✅ User-friendly UI state management
✅ Extensible scraper for new sources
