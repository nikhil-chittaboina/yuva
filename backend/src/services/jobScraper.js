import axios from "axios";
import tspscScraper from "../scrapers/tspsc.scraper.js";
import appscScraper from "../scrapers/appsc.scraper.js";
import sscScraper from "../scrapers/ssc.scraper.js";
import rrbScraper from "../scrapers/rrb.scraper.js";

/**
 * Job Scraper Service
 * Coordinates real scrapers from multiple government job sources
 */
class JobScraper {
  /**
   * Scrape TSPSC (Telangana State Public Service Commission)
   */
  async scrapeTSPSC() {
    return tspscScraper.fetchNotifications();
  }

  /**
   * Scrape APPSC (Andhra Pradesh Public Service Commission)
   */
  async scrapeAPPSC() {
    return appscScraper.fetchNotifications();
  }

  /**
   * Scrape SSC (Staff Selection Commission)
   */
  async scrapeSSC() {
    return sscScraper.fetchNotifications();
  }

  /**
   * Scrape RRB (Railway Recruitment Board)
   */
  async scrapeRRB() {
    return rrbScraper.fetchNotifications();
  }

  /**
   * Get all jobs from all sources
   */
  async getAllJobs() {
    console.log("📡 Starting real job scraping from all official sources...");

    const [tspscJobs, appscJobs, sscJobs, rrbJobs] = await Promise.all([
      this.scrapeTSPSC(),
      this.scrapeAPPSC(),
      this.scrapeSSC(),
      this.scrapeRRB(),
    ]);

    const allJobs = [
      ...tspscJobs,
      ...appscJobs,
      ...sscJobs,
      ...rrbJobs,
    ];

    console.log(`✅ Successfully scraped ${allJobs.length} jobs from official sources`);

    return allJobs;
  }
}

export default new JobScraper();
