# 🚀 Quick Command Reference

## Starting the Application

### All-in-One (First Time Setup)

```bash
# Windows
setup.bat

# Or manually on any OS:
cd backend && npm install && npm run dev
# (in another terminal)
cd govt-jobs-explorer && npm install && npm run dev
```

---

## Backend Commands

```bash
cd backend

# Install dependencies
npm install

# Development (with auto-reload)
npm run dev

# Production (one-time run)
npm start

# Create .env file
copy .env.example .env       # Windows
cp .env.example .env          # Mac/Linux

# Check Node.js/npm versions
node --version
npm --version

# View backend logs
# (they print directly to terminal)
```

---

## Frontend Commands

```bash
cd govt-jobs-explorer

# Install dependencies
npm install

# Development (with hot reload)
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview

# Run tests
npm test

# Run tests in watch mode
npm test:watch

# Lint code
npm run lint

# Create .env file
copy .env.example .env       # Windows
cp .env.example .env          # Mac/Linux
```

---

## MongoDB Commands

### Local MongoDB

```bash
# Windows
net start MongoDB          # Start service
net stop MongoDB           # Stop service

# Check if running
mongosh
use govjobs
db.jobs.countDocuments()  # Should show 8

# Exit mongosh
exit
```

### MongoDB Atlas (Cloud)

```
1. Create account: https://www.mongodb.com/cloud/atlas
2. Create cluster
3. Get connection string
4. Add to backend/.env as MONGODB_URI
```

---

## Git Commands

```bash
# Clone repository
git clone https://github.com/nikhil-chittaboina/govt-jobs-explorer.git

# Check status
git status

# Add files
git add .

# Commit
git commit -m "Your message"

# Push
git push origin main

# Create new branch
git checkout -b feature/name

# Switch branch
git checkout main
```

---

## Testing APIs

### Using curl

```bash
# Get all jobs
curl http://localhost:3001/api/jobs

# Get specific job
curl http://localhost:3001/api/jobs/JOB_ID

# Get job stats
curl http://localhost:3001/api/jobs/stats

# Register user
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123",
    "name": "Test User"
  }'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }'
# Save the returned token

# Apply for job (replace TOKEN and JOB_ID)
curl -X POST http://localhost:3001/api/applications \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"job_id": "JOB_ID"}'

# Get my applications
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:3001/api/applications

# Get profile
curl -H "Authorization: Bearer TOKEN" \
  http://localhost:3001/api/auth/profile
```

### Using Postman/Thunder Client

```
1. Create new request
2. Set method (GET/POST/PUT/DELETE)
3. Set URL: http://localhost:3001/api/...
4. Add header: Authorization: Bearer TOKEN
5. Add body (JSON) if POST/PUT
6. Send
```

---

## Debugging

### Backend Logs

```bash
# All backend logs go to terminal
# Check for errors, connection status

# Enable debug mode
DEBUG=* npm run dev
```

### Frontend Logs

```bash
# Open browser DevTools
F12 or Ctrl+Shift+I

# View console
Console tab

# View network requests
Network tab → Filter: XHR

# View local storage
Application → Local Storage → http://localhost:5173
```

### Database

```bash
# Connect to MongoDB
mongosh

# Use govjobs database
use govjobs

# View jobs
db.jobs.find()
db.jobs.find({ state: "Telangana" })
db.jobs.countDocuments()

# View users
db.users.find()

# View applications
db.applications.find()

# Clear all jobs (for reset)
db.jobs.deleteMany({})

# Exit
exit
```

---

## Troubleshooting Commands

```bash
# Check if port is in use (Windows)
netstat -ano | findstr :3001

# Kill process on port 3001 (Windows)
taskkill /PID process_id /F

# Or use tool:
npm install -g kill-port
kill-port 3001

# Clear npm cache
npm cache clean --force

# Reinstall node_modules
rm -rf node_modules package-lock.json  # Mac/Linux
rmdir /s node_modules                  # Windows
npm install

# Check Node.js installation
node -v
npm -v

# View npm global packages
npm list -g

# Update npm
npm install -g npm@latest
```

---

## Environment Variables

### Backend (.env)

```bash
MONGODB_URI=mongodb://localhost:27017/govjobs
JWT_SECRET=your-super-secret-key-32-chars-min
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)

```bash
VITE_API_URL=http://localhost:3001/api
```

---

## File Locations

```
Project Root: c:\Users\HP\OneDrive\Desktop\yuva\

Backend:
├── backend/src/server.js        (Main entry)
├── backend/src/models/          (Database schemas)
├── backend/src/routes/          (API routes)
├── backend/src/controllers/     (Business logic)
├── backend/.env                 (Configuration)
└── backend/package.json

Frontend:
├── govt-jobs-explorer/src/main.tsx  (Entry)
├── govt-jobs-explorer/src/App.tsx   (Root component)
├── govt-jobs-explorer/src/services/ (API calls)
├── govt-jobs-explorer/src/pages/    (Routes)
├── govt-jobs-explorer/.env          (Configuration)
└── govt-jobs-explorer/package.json

Docs:
├── README.md                    (Overview)
├── SETUP_GUIDE.md              (Setup instructions)
├── INTEGRATION_GUIDE.md        (How it works)
├── backend/ARCHITECTURE.md     (Backend design)
└── backend/API_DOCUMENTATION.md (API reference)
```

---

## Browser URLs

```
Frontend:           http://localhost:5173
Backend:            http://localhost:3001
API Health:         http://localhost:3001/api/health
API Jobs:           http://localhost:3001/api/jobs
API Login:          http://localhost:3001/api/auth/login

DevTools:           F12 or Ctrl+Shift+I
Network Inspector:  F12 → Network tab
Console:            F12 → Console tab
Local Storage:      F12 → Application → Local Storage
```

---

## npm Package Management

```bash
# Install all dependencies
npm install

# Install specific package
npm install package-name

# Install dev dependency
npm install --save-dev package-name

# Update all packages
npm update

# Check outdated packages
npm outdated

# Uninstall package
npm uninstall package-name

# View installed packages
npm list

# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

---

## Useful VS Code Extensions

```
Install these for better development:
- MongoDB for VS Code
- Thunder Client (API testing)
- Prettier (Code formatter)
- ESLint
- REST Client
- MongoDB Explorer
```

---

## Production Deployment

### Backend (Example: Railway)

```bash
# 1. Connect GitHub repo to Railway
# 2. Set environment variables in Railway dashboard
MONGODB_URI=mongodb+srv://...
JWT_SECRET=production-secret
NODE_ENV=production
FRONTEND_URL=https://yourdomain.com

# 3. Push to main branch
git push origin main
# Railway auto-deploys

# 4. Get production API URL
# Example: https://api.railway.app/api
```

### Frontend (Example: Vercel)

```bash
# 1. Build production version
npm run build

# 2. Deploy using Vercel CLI
npm install -g vercel
vercel --prod

# 3. Or connect GitHub to Vercel
# Vercel auto-deploys on push to main

# 4. Set environment variable
VITE_API_URL=https://api.railway.app/api
```

---

## Common Issues & Quick Fixes

| Problem               | Command/Solution                                      |
| --------------------- | ----------------------------------------------------- |
| Port 3001 in use      | `kill-port 3001`                                      |
| MongoDB won't connect | `net start MongoDB`                                   |
| Dependencies missing  | `npm install`                                         |
| Stale cache           | `npm cache clean --force`                             |
| Build fails           | `rm -rf dist && npm run build`                        |
| Token invalid         | Clear localStorage: F12 → Application → Local Storage |
| CORS error            | Check FRONTEND_URL in .env                            |
| Module not found      | `npm install` (missing deps)                          |

---

## Useful Links

```
MongoDB:        https://www.mongodb.com
Mongoose:       https://mongoosejs.com
Express:        https://expressjs.com
React:          https://react.dev
Vite:           https://vitejs.dev
TanStack Query: https://tanstack.com/query
Tailwind CSS:   https://tailwindcss.com
shadcn/ui:      https://ui.shadcn.com
```

---

## Tips & Best Practices

1. **Always** run `npm install` after pulling code
2. **Check** MongoDB is running before starting backend
3. **Use** .env files (never commit real secrets)
4. **Test** APIs with curl before using in frontend
5. **Monitor** backend logs for errors
6. **Clear** browser cache if UI looks wrong
7. **Restart** services if they hang
8. **Backup** MongoDB regularly
9. **Version** your API endpoints (/api/v1/...)
10. **Document** any changes you make

---

**Need more help?** Check [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions!
