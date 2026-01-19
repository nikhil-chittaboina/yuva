import express from 'express';
import jobScraper from '../services/jobScraper.js';
import Job from '../models/Job.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * POST /api/scraper/fetch-all
 * Fetch all jobs from official sources and update database
 * Admin only endpoint
 */
router.post('/fetch-all', authenticate, async (req, res) => {
  try {
    // In a real app, check if user is admin
    // For now, we'll allow any authenticated user to trigger scraping
    
    console.log('🔄 Manually triggered job scraping...');
    
    const jobs = await jobScraper.getAllJobs();
    
    if (jobs.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No jobs found from scrapers',
      });
    }

    // Remove duplicates based on job_id
    const uniqueJobs = Array.from(
      new Map(jobs.map(job => [job.job_id, job])).values()
    );

    // Update or insert jobs
    let insertedCount = 0;
    let updatedCount = 0;

    for (const job of uniqueJobs) {
      const existingJob = await Job.findOne({ job_id: job.job_id });
      
      if (existingJob) {
        await Job.updateOne({ job_id: job.job_id }, { $set: job });
        updatedCount++;
      } else {
        await Job.insertOne(job);
        insertedCount++;
      }
    }

    res.json({
      success: true,
      message: 'Scraping completed',
      summary: {
        total_jobs_found: uniqueJobs.length,
        newly_inserted: insertedCount,
        updated: updatedCount,
      },
      jobs: uniqueJobs,
    });
  } catch (error) {
    console.error('Scraper error:', error);
    res.status(500).json({
      success: false,
      message: 'Error during scraping: ' + error.message,
    });
  }
});

/**
 * POST /api/scraper/fetch/:source
 * Fetch jobs from specific source
 * Sources: tspsc, appsc, ssc, rrb, telangana-police
 */
router.post('/fetch/:source', authenticate, async (req, res) => {
  try {
    const { source } = req.params;
    let jobs = [];

    switch (source.toLowerCase()) {
      case 'tspsc':
        jobs = await jobScraper.scrapeTSPSC();
        break;
      case 'appsc':
        jobs = await jobScraper.scrapeAPPSC();
        break;
      case 'ssc':
        jobs = await jobScraper.scrapeSSC();
        break;
      case 'rrb':
        jobs = await jobScraper.scrapeRRB();
        break;
      case 'telangana-police':
        jobs = await jobScraper.scrapeTelanganaPolice();
        break;
      default:
        return res.status(400).json({
          success: false,
          message: 'Unknown source. Valid sources: tspsc, appsc, ssc, rrb, telangana-police',
        });
    }

    if (jobs.length === 0) {
      return res.status(400).json({
        success: false,
        message: `No jobs found from ${source}`,
      });
    }

    // Insert into database
    let insertedCount = 0;
    for (const job of jobs) {
      const existingJob = await Job.findOne({ job_id: job.job_id });
      if (!existingJob) {
        await Job.create(job);
        insertedCount++;
      }
    }

    res.json({
      success: true,
      message: `Fetched ${jobs.length} jobs from ${source}`,
      summary: {
        total_found: jobs.length,
        newly_inserted: insertedCount,
      },
      jobs,
    });
  } catch (error) {
    console.error('Scraper error:', error);
    res.status(500).json({
      success: false,
      message: 'Error during scraping: ' + error.message,
    });
  }
});

/**
 * GET /api/scraper/sources
 * Get list of all available scraper sources
 */
router.get('/sources', (req, res) => {
  res.json({
    success: true,
    sources: [
      {
        name: 'tspsc',
        label: 'Telangana State Public Service Commission',
        description: 'Jobs from TSPSC including Police, Admin Services, etc.',
      },
      {
        name: 'appsc',
        label: 'Andhra Pradesh Public Service Commission',
        description: 'Jobs from APPSC including Group-1, Teachers, etc.',
      },
      {
        name: 'ssc',
        label: 'Staff Selection Commission',
        description: 'Pan-India SSC jobs including CGL, CHSL, etc.',
      },
      {
        name: 'rrb',
        label: 'Railway Recruitment Board',
        description: 'Railway jobs including Group D, RRB NTPC, etc.',
      },
      {
        name: 'telangana-police',
        label: 'Telangana Police',
        description: 'Telangana Police recruitment notifications',
      },
    ],
  });
});

export default router;
