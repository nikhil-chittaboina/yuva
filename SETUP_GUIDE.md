# Government Jobs Explorer - Full Stack Setup Guide

A production-ready platform for discovering and tracking government job notifications from Telangana and Andhra Pradesh.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                  Frontend (React + Vite)                     │
│              - Job Discovery & Filtering                    │
│              - User Applications Tracking                   │
│              - Favorites Management                         │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP/REST API (localhost:3001/api)
                       │
┌──────────────────────▼──────────────────────────────────────┐
│              Backend (Node.js + Express)                     │
│              - Authentication & Authorization               │
│              - Job CRUD Operations                          │
│              - Application Management                       │
│              - Scraper Integration Points                   │
└──────────────────────┬──────────────────────────────────────┘
                       │ Mongoose ODM
                       │
┌──────────────────────▼──────────────────────────────────────┐
│           Database (MongoDB - Local or Atlas)                │
│           - Jobs Collection                                 │
│           - Users Collection                                │
│           - Applications Collection                         │
│           - Favorites Collection                            │
└─────────────────────────────────────────────────────────────┘
```

## 📋 Prerequisites

- **Node.js** (v16 or higher)
- **MongoDB** (Local installation or MongoDB Atlas cloud)
- **Git** (for cloning the repo)
- **npm** or **bun** (package manager)

## 🚀 Setup Instructions

### Step 1: MongoDB Setup

#### Option A: Local MongoDB (Windows)

```bash
# Download from https://www.mongodb.com/try/download/community
# Install MongoDB Community Server
# Start MongoDB service
net start MongoDB
```

#### Option B: MongoDB Atlas (Cloud) - Recommended

```
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Use it in the .env file
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Edit .env with your values:
# - MONGODB_URI (local: mongodb://localhost:27017/govjobs or Atlas URL)
# - JWT_SECRET (change to something secure)
# - PORT (3001 recommended)
# - FRONTEND_URL (http://localhost:5173 for development)
```

#### .env Template

```env
MONGODB_URI=mongodb://localhost:27017/govjobs
JWT_SECRET=your-very-secure-secret-key-min-32-characters
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

#### Start Backend

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start

# Expected output:
# ✅ MongoDB Connected Successfully
# 📊 Seeding database with government jobs...
# ✅ Database seeded with 8 government jobs
# 🚀 Government Jobs API Server Running
# 📍 Port: 3001
# 🔗 Backend URL: http://localhost:3001
```

### Step 3: Frontend Setup

```bash
# Navigate to frontend directory
cd govt-jobs-explorer

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# .env content:
VITE_API_URL=http://localhost:3001/api
```

#### Start Frontend

```bash
# Development mode
npm run dev

# Expected output:
# VITE v5.4.19 ready in XXX ms
# ➜ Local: http://localhost:5173/
# ➜ press h + enter to show help
```

### Step 4: Access the Application

```
Frontend: http://localhost:5173
Backend:  http://localhost:3001/api
API Health Check: http://localhost:3001/api/health
```

## 🔐 Testing Authentication

### Create Test User (Manual via API)

```bash
# Register new user
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "TestPassword123",
    "name": "Test User",
    "phone": "9876543210"
  }'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "testuser@example.com",
    "password": "TestPassword123"
  }'

# You'll receive a token - use it in subsequent requests:
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:3001/api/applications
```

## 📚 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires token)
- `PUT /api/auth/profile` - Update profile (requires token)

### Jobs

- `GET /api/jobs` - Get all jobs (with filters)
- `GET /api/jobs/:id` - Get specific job
- `GET /api/jobs/stats` - Get job statistics
- `POST /api/jobs` - Create job (admin only)
- `PUT /api/jobs/:id` - Update job (admin only)
- `DELETE /api/jobs/:id` - Delete job (admin only)

### Applications

- `POST /api/applications` - Apply for job (requires token)
- `GET /api/applications` - Get my applications (requires token)
- `PUT /api/applications/:id` - Update application status
- `DELETE /api/applications/:id` - Delete application

### Favorites

- `POST /api/favorites` - Add to favorites (requires token)
- `GET /api/favorites` - Get my favorites (requires token)
- `DELETE /api/favorites/:job_id` - Remove from favorites

## 🎯 Query Parameters for Jobs

```bash
# Get open jobs in Telangana
http://localhost:3001/api/jobs?state=Telangana&job_status=Open

# Search jobs
http://localhost:3001/api/jobs?search=Police&job_type=Police

# Filter by qualification
http://localhost:3001/api/jobs?qualification=BTech,Degree

# Pagination
http://localhost:3001/api/jobs?page=1&limit=20

# Multiple filters
http://localhost:3001/api/jobs?state=Telangana,Andhra%20Pradesh&job_type=State%20Govt&job_status=Open&page=1&limit=20
```

## 📊 Mock Data

The backend automatically seeds 8 sample government jobs on first startup:

- TSPSC Police Constable
- APPSC DSC (Teaching Jobs)
- TSPSC Gurukul Teacher
- SSC CHSL
- APPSC Police
- Telangana Health Department
- AP Engineering Jobs
- TSPSC Group IV

To reset data:

```bash
# Stop the server and delete:
# (MongoDB CLI)
db.jobs.deleteMany({})

# Or restart the server - it will reseed
```

## 🔌 Integration Points

### Adding a Scraper

Create a scraper worker that:

```javascript
// 1. Scrapes official gov.in websites
// 2. Calls: POST /api/jobs (with admin auth)
// 3. Updates job_status when dates pass
// 4. Removes duplicates using job_id

const newJob = {
  job_id: "UNIQUE_ID",
  title: "...",
  official_notification_pdf: "https://...",
  // ... other fields
};

await api.post("/api/jobs", newJob, {
  headers: { Authorization: `Bearer ${adminToken}` },
});
```

### LLM Data Extraction

```javascript
// Pass raw PDF/page content to LLM:
const rawJobData = scrapeUrl(url);
const structuredJob = await llm.extract(rawJobData, systemPrompt);
// Returns validated job object
```

## 🛠️ Development Tips

### Hot Reload

- Frontend: Changes refresh instantly (Vite)
- Backend: Restart needed (nodemon can be configured)

### Database Inspection

```bash
# MongoDB CLI
mongosh

# Connect to db
use govjobs

# View jobs
db.jobs.find()

# View users
db.users.find()

# Create index
db.jobs.createIndex({ title: "text" })
```

### Debug Mode

```bash
# Backend debug logging
DEBUG=* npm run dev

# Frontend React DevTools
# Install extension in Chrome
```

## 📦 Production Deployment

### Backend (Render/Railway/AWS)

```bash
# Build for production
npm install --production

# Set environment variables on hosting platform
MONGODB_URI=mongodb+srv://...
JWT_SECRET=production-secret
NODE_ENV=production
FRONTEND_URL=https://yourdomain.com
```

### Frontend (Vercel/Netlify)

```bash
# Build static files
npm run build

# Output in dist/ directory
# Deploy to Vercel/Netlify
```

### Environment Variables Checklist

- [ ] MONGODB_URI points to production database
- [ ] JWT_SECRET is 32+ characters and random
- [ ] FRONTEND_URL matches your domain
- [ ] CORS origin is set correctly
- [ ] API_URL in frontend matches backend domain

## 🐛 Troubleshooting

### MongoDB Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:27017
Solution:
  - Start MongoDB: net start MongoDB (Windows)
  - Or use MongoDB Atlas cloud connection
```

### CORS Error

```
Access to XMLHttpRequest blocked
Solution:
  - Check FRONTEND_URL in backend .env
  - Ensure frontend is running on correct port
```

### Token Invalid/Expired

```
Error: Invalid or expired token
Solution:
  - Login again to get new token
  - Tokens expire in 7 days
```

### Port Already in Use

```
Error: listen EADDRINUSE :::3001
Solution:
  - npm install -g kill-port
  - kill-port 3001
  - Or change PORT in .env
```

## 📖 Documentation

- **Frontend Components**: See `govt-jobs-explorer/src/components/`
- **Backend Models**: See `backend/src/models/`
- **API Routes**: See `backend/src/routes/`
- **Database Schema**: See `backend/src/models/`

## 🤝 Contributing

1. Create a branch for features: `git checkout -b feature/name`
2. Make changes and test locally
3. Commit: `git commit -am 'Add feature'`
4. Push: `git push origin feature/name`
5. Create Pull Request

## 📄 License

This project is open source.

---

**Need Help?**

- Check backend logs for errors
- Verify MongoDB connection
- Check CORS configuration
- Review API response in browser DevTools
