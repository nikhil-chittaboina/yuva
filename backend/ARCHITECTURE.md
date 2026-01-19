# Backend Architecture

## 📁 Folder Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.js           # MongoDB connection setup
│   ├── models/
│   │   ├── User.js               # User schema with authentication
│   │   ├── Job.js                # Government job notifications
│   │   ├── Application.js        # User job applications
│   │   └── Favorite.js           # User favorite jobs
│   ├── routes/
│   │   ├── authRoutes.js         # Authentication endpoints
│   │   ├── jobRoutes.js          # Job CRUD endpoints
│   │   ├── applicationRoutes.js  # Application management
│   │   └── favoriteRoutes.js     # Favorites management
│   ├── controllers/
│   │   ├── authController.js     # Auth business logic
│   │   ├── jobController.js      # Job business logic
│   │   ├── applicationController.js
│   │   └── favoriteController.js
│   ├── middleware/
│   │   └── auth.js               # JWT authentication & error handling
│   ├── utils/
│   │   └── jwt.js                # JWT token generation/verification
│   ├── data/
│   │   └── mockJobs.js           # Seed data for testing
│   └── server.js                 # Main Express app
├── package.json
├── .env                          # Environment variables (not in git)
├── .env.example                  # Template for .env
└── .gitignore

```

## 🔐 Authentication Flow

```
1. User Registration (POST /api/auth/register)
   - Validate email, password, name
   - Hash password with bcrypt (10 salt rounds)
   - Save to MongoDB
   - Generate JWT token (expires in 7 days)
   - Return token + user data
   - Store token in localStorage (frontend)

2. User Login (POST /api/auth/login)
   - Validate credentials
   - Compare password with stored hash
   - Generate JWT token
   - Return token + user data

3. Protected Requests
   - Frontend sends: Authorization: Bearer TOKEN
   - Backend middleware verifies JWT
   - If valid: continue, if invalid: 401 Unauthorized
   - Token in header automatically added by axios interceptor
```

## 🗄️ Database Schema

### Users Collection

```javascript
{
  _id: ObjectId,
  email: String (unique),
  password: String (hashed),
  name: String,
  phone: String,
  role: String (user | admin),
  preferences: {
    states: [String],
    jobTypes: [String],
    qualifications: [String],
    departments: [String]
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Jobs Collection

```javascript
{
  _id: ObjectId,
  job_id: String (unique, stable ID),
  title: String,
  state: String,
  department: String,
  job_type: String,
  qualification_required: [String],
  total_vacancies: String,
  age_limit: {
    minimum: Number,
    maximum: Number,
    relaxation: String
  },
  application_fee: {
    general: String,
    reserved: String
  },
  important_dates: {
    notification_release: String,
    application_start: String,
    application_end: String,
    exam_date: String,
    result_date: String
  },
  selection_process: [String],
  salary_details: String,
  official_notification_pdf: String,
  official_application_link: String,
  official_website: String,
  job_status: String (Upcoming | Open | Closed),
  summary: String,
  source_verification: {
    verified: Boolean,
    source_domain: String,
    last_checked: Date
  },
  createdAt: Date,
  updatedAt: Date
}

Indexes:
- job_id (unique)
- state, job_status (compound)
- department, job_type (compound)
- title, summary (full-text search)
```

### Applications Collection

```javascript
{
  _id: ObjectId,
  user_id: ObjectId (ref: User),
  job_id: ObjectId (ref: Job),
  status: String (Applied | Preparing | Ignored | Shortlisted | Failed),
  notes: String,
  applied_date: Date,
  exam_roll_number: String,
  createdAt: Date,
  updatedAt: Date
}

Unique: (user_id, job_id)
```

### Favorites Collection

```javascript
{
  _id: ObjectId,
  user_id: ObjectId (ref: User),
  job_id: ObjectId (ref: Job),
  createdAt: Date,
  updatedAt: Date
}

Unique: (user_id, job_id)
```

## 🔌 API Response Format

### Success Response

```json
{
  "data": { ... },
  "message": "Operation successful",
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 20,
    "pages": 5
  }
}
```

### Error Response

```json
{
  "error": "Error message",
  "details": "Additional info if available"
}
```

## 🔄 Data Flow

```
Frontend Form
    ↓
API Service (jobService.js)
    ↓
Axios (with token header)
    ↓
Backend Route Handler
    ↓
Authentication Middleware (verify JWT)
    ↓
Controller Function
    ↓
MongoDB Model (Mongoose)
    ↓
Database Query
    ↓
Response → Frontend
```

## 🔗 Scraper Integration

The backend is designed to accept incoming job data from external scrapers:

```javascript
// Scraper (Python/Node.js) collects data
const jobData = {
  job_id: "TSPSC_POLICE_001",
  title: "Police Constable",
  official_notification_pdf: "https://tspsc.gov.in/...",
  // ... all required fields
};

// POST to backend with admin auth
POST /api/jobs
Authorization: Bearer ADMIN_TOKEN
Content-Type: application/json

{
  ...jobData
}

// Backend validates, deduplicates, stores
Response: { job, message: "Job created" }
```

## 🔍 Query Optimization

### Indexes Created

- `job_id`: Fast lookup by unique ID
- `state`, `job_status`: Fast filtering
- `department`, `job_type`: Fast filtering
- Full-text search on `title`, `summary`

### Pagination

- Default limit: 20 jobs/page
- Supports custom page and limit
- Returns total count for UI pagination

### Filtering Examples

```
/api/jobs?state=Telangana
/api/jobs?state=Telangana&job_status=Open
/api/jobs?job_type=Police,Education
/api/jobs?search=teacher
/api/jobs?page=2&limit=50
```

## 🛡️ Security Features

1. **Password Hashing**: bcryptjs with 10 salt rounds
2. **JWT Tokens**: Expires in 7 days
3. **CORS**: Restricted to frontend origin
4. **Input Validation**: Zod validation on routes
5. **Error Handling**: Consistent error middleware
6. **Rate Limiting**: Ready for implementation
7. **SQL Injection**: Not applicable (NoSQL with Mongoose)
8. **XSS Protection**: Ensured by framework defaults

## 🚀 Deployment Checklist

- [ ] Change JWT_SECRET to 32+ character random string
- [ ] Set NODE_ENV=production
- [ ] Configure MongoDB Atlas connection
- [ ] Set FRONTEND_URL to production domain
- [ ] Enable HTTPS
- [ ] Add rate limiting middleware
- [ ] Set up error logging/monitoring
- [ ] Configure backup strategy for MongoDB
- [ ] Test all API endpoints in production
- [ ] Set up CI/CD pipeline

## 📊 Performance Considerations

- **Pagination**: Handles large datasets
- **Indexing**: Optimized queries
- **Caching**: Ready for Redis integration
- **Async Operations**: All controllers are async
- **Error Handling**: Centralized middleware

## 🔮 Future Enhancements

1. **Scraper Integration**: Automated job collection
2. **Email Notifications**: User alerts for new jobs
3. **Admin Dashboard**: Bulk operations, analytics
4. **Rate Limiting**: Prevent API abuse
5. **Caching Layer**: Redis for frequently accessed data
6. **Change Detection**: Track job updates
7. **Analytics**: Job trends, user behavior
8. **Mobile App**: React Native client
