# 🇮🇳 Government Jobs Explorer - Full Stack Application

A **production-ready platform** for discovering, tracking, and managing government job notifications from Telangana and Andhra Pradesh.

## 📱 Live Demo

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001/api
- **API Docs**: See `backend/API_DOCUMENTATION.md`

---

## 🏗️ Tech Stack

### Frontend

- **React 18** + Vite (Fast development, SPA)
- **TypeScript** (Type safety)
- **Tailwind CSS** + **shadcn/ui** (Beautiful, accessible components)
- **React Router** (Client-side routing)
- **TanStack Query** (Server state management & caching)
- **Axios** (HTTP client with interceptors)
- **React Hook Form** (Form management)
- **Zod** (Schema validation)

### Backend

- **Node.js** + **Express** (REST API)
- **MongoDB** + **Mongoose** (Document database & ODM)
- **JWT** (Authentication & Authorization)
- **bcryptjs** (Password hashing)
- **Zod** (Input validation)
- **CORS** (Cross-origin requests)

---

## 🎯 Features

### User Features (MVP)

✅ Browse government jobs (Telangana & Andhra Pradesh)  
✅ Advanced filtering (State, Department, Job Type, Qualification, Status)  
✅ Full-text search  
✅ Job details with official documents & application links  
✅ User authentication (Register/Login)  
✅ Apply for jobs  
✅ Track application status  
✅ Add jobs to favorites  
✅ User profile & preferences  
✅ Exam calendar view

### Admin Features

✅ Create/Edit/Delete job postings  
✅ Mark jobs as Open/Upcoming/Closed  
✅ Bulk operations (future)  
✅ Analytics dashboard (future)

### Technical Features

✅ RESTful API with proper status codes  
✅ JWT-based authentication  
✅ MongoDB indexing for performance  
✅ Pagination & filtering  
✅ Full-text search  
✅ Error handling & validation  
✅ CORS configuration  
✅ Environment-based configuration

---

## 📦 Installation & Setup

### Prerequisites

- Node.js v16+
- MongoDB (local or Atlas cloud)
- Git
- npm or bun

### Quick Start (Windows)

```bash
# Run the automated setup script
setup.bat

# OR manually:
# 1. Backend setup
cd backend
npm install
copy .env.example .env
# Edit .env with MongoDB URI
npm run dev

# 2. Frontend setup (in another terminal)
cd govt-jobs-explorer
npm install
npm run dev

# 3. Open browser
# http://localhost:5173
```

### Manual Setup (All Platforms)

**Backend:**

```bash
cd backend
npm install
cp .env.example .env

# Edit .env:
# - MONGODB_URI=mongodb://localhost:27017/govjobs
# - JWT_SECRET=your-32-char-secret-key
# - PORT=3001
# - FRONTEND_URL=http://localhost:5173

npm run dev
# ✅ Server running on port 3001
```

**Frontend:**

```bash
cd govt-jobs-explorer
npm install
cp .env.example .env

# .env already configured correctly

npm run dev
# ✅ App running on http://localhost:5173
```

---

## 🗂️ Project Structure

```
yuva/
├── backend/                      # Node.js + Express API
│   ├── src/
│   │   ├── config/              # Database & environment config
│   │   ├── models/              # Mongoose schemas
│   │   ├── routes/              # API routes
│   │   ├── controllers/         # Business logic
│   │   ├── middleware/          # Auth, error handling
│   │   ├── utils/               # JWT, helpers
│   │   ├── data/                # Mock data, seeders
│   │   └── server.js            # Express app entry
│   ├── .env                     # Environment variables
│   ├── package.json
│   ├── ARCHITECTURE.md          # Detailed architecture
│   └── API_DOCUMENTATION.md     # Complete API reference
│
├── govt-jobs-explorer/          # React + Vite frontend
│   ├── src/
│   │   ├── components/          # UI components
│   │   ├── pages/               # Route pages
│   │   ├── services/            # API services
│   │   ├── context/             # Auth context
│   │   ├── hooks/               # Custom React hooks
│   │   ├── lib/                 # Utilities
│   │   └── main.tsx             # App entry
│   ├── .env                     # API endpoint config
│   └── package.json
│
├── SETUP_GUIDE.md               # Detailed setup instructions
├── API_DOCUMENTATION.md         # API reference (link to backend)
└── README.md                    # This file
```

---

## 📡 API Endpoints

### Base URL: `http://localhost:3001/api`

**Authentication**

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/profile` - Get user profile (requires token)
- `PUT /auth/profile` - Update profile (requires token)

**Jobs**

- `GET /jobs` - Get all jobs with filters
- `GET /jobs/:id` - Get single job
- `GET /jobs/stats` - Get statistics
- `POST /jobs` - Create job (admin)
- `PUT /jobs/:id` - Update job (admin)
- `DELETE /jobs/:id` - Delete job (admin)

**Applications**

- `POST /applications` - Apply for job (requires token)
- `GET /applications` - Get my applications (requires token)
- `PUT /applications/:id` - Update application status
- `DELETE /applications/:id` - Delete application

**Favorites**

- `POST /favorites` - Add to favorites (requires token)
- `GET /favorites` - Get my favorites (requires token)
- `DELETE /favorites/:job_id` - Remove from favorites

---

## 🔍 Query Examples

```bash
# Get all open jobs in Telangana
GET /api/jobs?state=Telangana&job_status=Open

# Search for police jobs
GET /api/jobs?search=police&job_type=Police

# Filter by qualification with pagination
GET /api/jobs?qualification=Degree,BTech&page=1&limit=20

# Get statistics
GET /api/jobs/stats

# Search with multiple filters
GET /api/jobs?state=Telangana,Andhra%20Pradesh&job_type=Police&job_status=Open
```

---

## 🔐 Authentication Flow

```
1. User visits app
   ↓
2. Click "Register" or "Login"
   ↓
3. Submit credentials
   ↓
4. Backend validates & returns JWT token
   ↓
5. Frontend stores token in localStorage
   ↓
6. Axios interceptor adds token to all requests
   ↓
7. Protected endpoints verify JWT
   ↓
8. If valid → Allow access
   If invalid → Redirect to login
```

### Test Credentials (Create Your Own)

Register a new user through the app UI:

- Email: `testuser@example.com`
- Password: `SecurePass123`
- Name: `Test User`

---

## 📊 Database Schema

### Jobs Collection

Stores official government job notifications with fields:

- `job_id`: Unique stable identifier
- `title`: Job title
- `state`: Telangana, Andhra Pradesh, or Both
- `department`: Department name
- `job_type`: Police, Education, Health, Engineering, etc.
- `qualification_required`: Array of required qualifications
- `total_vacancies`: Number of positions
- `age_limit`: Min/Max with relaxations
- `important_dates`: Notification, application, exam dates
- `salary_details`: Pay scale information
- `official_notification_pdf`: Link to official PDF
- `job_status`: Open, Upcoming, or Closed
- `source_verification`: Verification status & domain

### Users Collection

- Email (unique)
- Password (hashed with bcrypt)
- Name, phone
- Role (user or admin)
- Preferences (states, job types, qualifications)

### Applications & Favorites

- Tracks user-job relationships
- Status tracking for applications
- Supports pagination & filtering

---

## 🚀 Development Workflow

### Starting the Stack

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
# Watching for changes...
```

**Terminal 2 - Frontend:**

```bash
cd govt-jobs-explorer
npm run dev
# Local: http://localhost:5173
```

### Making Changes

**Backend**: Changes auto-reload with nodemon
**Frontend**: Changes auto-refresh with Vite

### Testing APIs

Use curl or API client (Postman, Thunder Client):

```bash
# Get jobs
curl http://localhost:3001/api/jobs

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"pass"}'

# Protected request
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:3001/api/auth/profile
```

---

## 🔌 Integrating a Scraper

The backend is ready to accept job data from external scrapers:

### 1. Scraper Collects Data

```python
# Python scraper or Node.js collector
jobs = scrape_government_sites()  # Collects from official sources
```

### 2. Post to Backend

```javascript
const adminToken = await loginAsAdmin();

for (const job of jobs) {
  const response = await fetch("http://localhost:3001/api/jobs", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${adminToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      job_id: generateUniqueId(),
      title: job.title,
      state: detectState(job),
      official_notification_pdf: job.pdfUrl,
      // ... other fields
    }),
  });
}
```

### 3. Backend Validates & Stores

- Validates PDF is accessible
- Deduplicates based on job_id
- Saves to MongoDB
- Returns confirmation

---

## 🛠️ Production Deployment

### Backend (Railway, Render, or AWS)

1. **Set environment variables**:

   ```
   MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/govjobs
   JWT_SECRET=64-character-random-string
   NODE_ENV=production
   FRONTEND_URL=https://yourdomain.com
   ```

2. **Deploy**:

   ```bash
   git push heroku main  # Or your hosting provider's command
   ```

3. **Verify**:
   ```bash
   curl https://api.yourdomain.com/api/health
   ```

### Frontend (Vercel, Netlify)

1. **Build**:

   ```bash
   npm run build
   # Output: dist/ folder
   ```

2. **Deploy**:

   ```bash
   # Vercel
   vercel --prod

   # Or Netlify
   netlify deploy --prod --dir dist
   ```

3. **Set environment**:
   ```
   VITE_API_URL=https://api.yourdomain.com/api
   ```

---

## 📈 Performance Tips

1. **Pagination**: Use limit=20 for large datasets
2. **Filtering**: Narrow results before pagination
3. **Search**: Use full-text search instead of browsing all
4. **Caching**: TanStack Query caches API responses
5. **Indexing**: MongoDB indexes optimize queries

---

## 🐛 Troubleshooting

| Issue                    | Solution                                                         |
| ------------------------ | ---------------------------------------------------------------- |
| MongoDB connection error | Ensure MongoDB is running: `net start MongoDB`                   |
| Port already in use      | `kill-port 3001` or change PORT in .env                          |
| CORS errors              | Check FRONTEND_URL in backend .env                               |
| Token invalid            | Clear browser localStorage, login again                          |
| API not responding       | Ensure backend is running on port 3001                           |
| Build errors             | Delete `node_modules` and `package-lock.json`, run `npm install` |

---

## 📚 Documentation

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Detailed setup instructions
- **[backend/ARCHITECTURE.md](./backend/ARCHITECTURE.md)** - Backend architecture details
- **[backend/API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md)** - Complete API reference
- **[govt-jobs-explorer/README.md](./govt-jobs-explorer/README.md)** - Frontend details

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -m "Add new feature"`
4. Push: `git push origin feature/new-feature`
5. Create Pull Request

---

## 📄 License

Open Source - Use freely with attribution

---

## 🚀 Roadmap

### Phase 2 - Smart Features

- [ ] Personalized job alerts (email/WhatsApp)
- [ ] User preferences-based recommendations
- [ ] Job statistics & trends dashboard
- [ ] Simplified notification view with extracted data

### Phase 3 - Advanced Features

- [ ] Change detection (date extensions, new PDFs)
- [ ] Application tracker with calendar
- [ ] AI-powered job matching score
- [ ] Exam readiness checklist

### Phase 4 - Scale

- [ ] Mobile app (React Native)
- [ ] Push notifications
- [ ] Admin dashboard
- [ ] Analytics & reporting
- [ ] Automated scraper with LLM extraction

---

## 📞 Support

For issues or questions:

1. Check [SETUP_GUIDE.md](./SETUP_GUIDE.md) Troubleshooting section
2. Review API documentation
3. Check MongoDB connection
4. Review browser console for errors

---

## ✨ Features Showcase

### Current (MVP)

✅ Job Discovery
✅ Advanced Filtering
✅ User Authentication
✅ Application Tracking
✅ Favorites Management
✅ Official Document Links
✅ Mobile Responsive UI

### Coming Soon

🔜 Automated Job Collection
🔜 Email Alerts
🔜 Analytics Dashboard
🔜 Mobile App
🔜 WhatsApp Notifications
🔜 Change Detection

---

**Made with ❤️ for Government Job Seekers in India**

Last Updated: January 2026
