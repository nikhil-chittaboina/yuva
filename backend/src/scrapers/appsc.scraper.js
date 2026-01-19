import { chromium } from 'playwright';

/**
 * APPSC (Andhra Pradesh Public Service Commission) Robust Real Scraper
 * Fetches actual notifications with retries and multiple URL fallbacks
 */
class APPSCScraper {
  constructor() {
    this.baseUrls = [
      'https://appsc.gov.in/recruitment',
      'https://appsc.gov.in',
      'https://appsc.gov.in/notifications'
    ];
    this.retries = 2;
  }

  async fetchNotifications() {
    let browser;
    try {
      console.log('🔍 Fetching APPSC notifications from official website...');
      
      for (const baseUrl of this.baseUrls) {
        for (let attempt = 1; attempt <= this.retries; attempt++) {
          try {
            browser = await chromium.launch({ 
              headless: true,
              args: ['--disable-blink-features=AutomationControlled']
            });
            const page = await browser.newPage({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' });
            
            console.log(`   Attempt ${attempt}/${this.retries}: Loading ${baseUrl}`);
            await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
            await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {});
            
            // Try multiple selector strategies
            const selectors = ['table tbody tr', '.recruitment-item', '[data-recruitment]', '.notification-row'];
            let jobs = [];
            
            for (const selector of selectors) {
              try {
                const exists = await page.$(selector);
                if (exists) {
                  console.log(`   ✓ Found elements with selector: ${selector}`);
                  jobs = await page.$$eval(selector, rows =>
                    rows.map(row => {
                      const cols = row.querySelectorAll('td');
                      return {
                        date: cols[0]?.innerText?.trim() || new Date().toISOString(),
                        title: cols[1]?.innerText?.trim() || 'APPSC Notification',
                        pdf: cols[1]?.querySelector('a')?.href || cols[1]?.querySelector('a')?.getAttribute('href') || null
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
              console.log(`✅ Found ${jobs.length} APPSC notifications`);
              return jobs.map((job, index) => ({
                job_id: `APPSC-${Date.now()}-${index}`,
                title: job.title,
                state: 'Andhra Pradesh',
                department: 'APPSC',
                job_type: 'Officer',
                qualification_required: ['Check PDF'],
                total_vacancies: 'Check PDF',
                application_start: null,
                application_deadline: null,
                exam_date: null,
                official_notification_pdf: job.pdf,
                official_pdf: job.pdf,
                official_website: 'https://appsc.gov.in',
                source_verification: 'Official APPSC Website - appsc.gov.in',
                job_status: 'Open',
                description: job.title,
                summary: `APPSC Notification - ${job.title}`
              }));
            }
          } finally {
            if (browser) await browser.close();
          }
          
          if (attempt < this.retries) {
            console.log(`   Waiting 2 seconds before retry...`);
            await new Promise(r => setTimeout(r, 2000));
          }
        }
      }
      
      console.warn('⚠️ Could not fetch real APPSC data. Returning empty.');
      return [];
    } catch (err) {
      console.error('❌ APPSC Scraper Error:', err.message);
      return [];
    }
  }
}

export default new APPSCScraper();
