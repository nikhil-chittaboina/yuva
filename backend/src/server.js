import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import { errorHandler } from './middleware/auth.js';
import authRoutes from './routes/authRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';
import favoriteRoutes from './routes/favoriteRoutes.js';
import scraperRoutes from './routes/scraperRoutes.js';
import Job from './models/Job.js';
import jobScraper from './services/jobScraper.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Dynamic CORS configuration to accept all development origins
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (mobile apps, curl requests, etc)
    if (!origin) return callback(null, true);
    
    // Allow localhost and 127.0.0.1 on any port
    if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
      return callback(null, true);
    }
    
    // Allow local network IP addresses (192.168.x.x, 10.x.x.x)
    if (origin.match(/^http:\/\/(192\.168|10)\.\d+\.\d+:\d+$/)) {
      return callback(null, true);
    }
    
    // Allow explicit FRONTEND_URL from env
    if (process.env.FRONTEND_URL && origin === process.env.FRONTEND_URL) {
      return callback(null, true);
    }
    
    callback(null, true); // For development, allow all origins
  },
  credentials: true,
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Government Jobs API is running' });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/scraper', scraperRoutes);

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Database connection and server startup
const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Fetch real government jobs from scrapers
    console.log('\n🔄 Initializing real government job scraping...\n');
    try {
      const jobs = await jobScraper.getAllJobs();
      
      console.log(`\n📊 Scraper Summary:`);
      console.log(`   Total jobs fetched: ${jobs.length}`);
      
      if (jobs.length > 0) {
        // Log first job for debugging
        console.log(`   First job sample:`, JSON.stringify(jobs[0], null, 2));
        
        // Remove duplicates based on job_id
        const uniqueJobs = Array.from(
          new Map(jobs.map(job => [job.job_id, job])).values()
        );
        
        // Clear old jobs and insert new ones
        await Job.deleteMany({});
        const insertResult = await Job.insertMany(uniqueJobs);
        console.log(`   ✅ Loaded ${insertResult.length} unique jobs into database\n`);
      } else {
        console.log(`   ⚠️  No jobs found from scrapers. Database will be empty.\n`);
      }
    } catch (scraperError) {
      console.error('⚠️  Scraper initialization error:', scraperError.message);
      console.log('   Jobs will be fetched on-demand when endpoints are called\n');
    }

    // Start server
    app.listen(PORT, () => {
      console.log(`\n🚀 Government Jobs API Server Running`);
      console.log(`📍 Port: ${PORT}`);
      console.log(`🔗 Backend URL: http://localhost:${PORT}`);
      console.log(`📦 Database: MongoDB`);
      console.log(`✅ Ready for frontend connections\n`);
    });
  } catch (error) {
    console.error('❌ Server startup failed:', error.message);
    process.exit(1);
  }
};

startServer();

export default app;
