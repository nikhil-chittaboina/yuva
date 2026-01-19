import { chromium } from 'playwright';

/**
 * SSC (Staff Selection Commission) Robust Real Scraper
 * Fetches actual notifications with retries and improved selectors
 */
class SSCScraper {
  constructor() {
    this.baseUrl = 'https://ssc.nic.in/Portal/JobNotifications';
    this.retries = 3;
  }

  async fetchNotifications() {
    let browser;
    try {
      console.log('🔍 Fetching SSC notifications from official website...');
      
      for (let attempt = 1; attempt <= this.retries; attempt++) {
        try {
          browser = await chromium.launch({ 
            headless: true,
            args: ['--disable-blink-features=AutomationControlled']
          });
          const page = await browser.newPage({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' });
          
          console.log(`   Attempt ${attempt}/${this.retries}: Loading SSC portal`);
          await page.goto(this.baseUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
          
          // Try multiple selector strategies
          let jobs = [];
          const selectors = ['table tbody tr', '.notification-item', '[data-notification]', 'tr.job-row'];
          
          for (const selector of selectors) {
            try {
              const exists = await page.$(selector);
              if (exists) {
                console.log(`   ✓ Found elements with selector: ${selector}`);
                jobs = await page.$$eval(selector, rows =>
                  rows.map((row, index) => {
                    const cols = row.querySelectorAll('td');
                    const titleCol = cols[1] || cols[0];
                    return {
                      job_id: `SSC-${Date.now()}-${index}`,
                      title: titleCol?.innerText?.trim() || 'SSC Notification',
                      date: cols[0]?.innerText?.trim() || new Date().toISOString(),
                      official_notification_pdf: titleCol?.querySelector('a')?.href || titleCol?.querySelector('a')?.getAttribute('href') || null,
                      official_pdf: titleCol?.querySelector('a')?.href || titleCol?.querySelector('a')?.getAttribute('href') || null,
                      state: 'Pan-India',
                      department: 'Staff Selection Commission',
                      job_type: 'Clerk',
                      qualification_required: ['See official PDF'],
                      total_vacancies: 'See official PDF',
                      application_start: null,
                      application_deadline: null,
                      exam_date: null,
                      official_website: 'https://ssc.nic.in',
                      source_verification: 'Official SSC Website - ssc.nic.in',
                      job_status: 'Open',
                      description: titleCol?.innerText?.trim() || 'SSC Notification',
                      summary: `SSC Notification - ${titleCol?.innerText?.trim() || 'Staff Selection Commission'}`
                    };
                  })
                );
                if (jobs.length > 0) break;
              }
            } catch (e) {
              // Continue to next selector
            }
          }
          
          if (jobs.length > 0) {
            console.log(`✅ Found ${jobs.length} SSC notifications (Attempt ${attempt})`);
            return jobs;
          }
          
          console.log(`   ⚠️  No jobs found (Attempt ${attempt})`);
          if (attempt < this.retries) {
            console.log(`   Waiting 3 seconds before retry...`);
            await new Promise(r => setTimeout(r, 3000));
          }
        } finally {
          if (browser) await browser.close();
        }
      }
      
      console.warn('⚠️ Could not fetch real SSC data after retries. Returning empty.');
      return [];
    } catch (err) {
      console.error('❌ SSC Scraper Error:', err.message);
      return [];
    }
  }
}

export default new SSCScraper();
