import { chromium } from 'playwright';

/**
 * TSPSC (Telangana State Public Service Commission) Robust Real Scraper
 * Fetches actual notifications with retries and multiple URL fallbacks
 */
class TSPSCScraper {
  constructor() {
    this.baseUrls = [
      'https://tspsc.gov.in/TSPSCNoticeBoard',
      'https://tspsc.gov.in/notifications',
      'https://tspsc.gov.in'
    ];
    this.retries = 2;
  }

  async fetchNotifications() {
    let browser;
    try {
      console.log('🔍 Fetching TSPSC notifications from official website...');
      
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
            const selectors = ['#noticeTable tbody tr', 'table tbody tr', '.notification-row', '[data-notice]'];
            let notifications = [];
            
            for (const selector of selectors) {
              try {
                const exists = await page.$(selector);
                if (exists) {
                  console.log(`   ✓ Found elements with selector: ${selector}`);
                  notifications = await page.$$eval(selector, rows =>
                    rows.map((row) => {
                      const cols = row.querySelectorAll('td');
                      return {
                        date: cols[0]?.innerText?.trim() || new Date().toISOString(),
                        title: cols[1]?.innerText?.trim() || 'TSPSC Notification',
                        pdf: cols[1]?.querySelector('a')?.href || cols[1]?.querySelector('a')?.getAttribute('href') || null
                      };
                    })
                  );
                  if (notifications.length > 0) break;
                }
              } catch (e) {
                // Continue to next selector
              }
            }
            
            if (notifications.length > 0) {
              console.log(`✅ Found ${notifications.length} TSPSC notifications`);
              return notifications.map((job, index) => ({
                job_id: `TSPSC-${Date.now()}-${index}`,
                title: job.title,
                state: 'Telangana',
                department: 'TSPSC',
                job_type: 'Officer',
                qualification_required: ['See official PDF'],
                total_vacancies: 'See official PDF',
                application_start: null,
                application_deadline: null,
                exam_date: null,
                official_notification_pdf: job.pdf,
                official_pdf: job.pdf,
                official_website: 'https://tspsc.gov.in',
                source_verification: 'Official TSPSC Website - tspsc.gov.in',
                job_status: 'Open',
                description: job.title,
                summary: `TSPSC Notification - ${job.title}`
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
      
      console.warn('⚠️ Could not fetch real TSPSC data. Returning empty.');
      return [];
    } catch (err) {
      console.error('❌ TSPSC Scraper Error:', err.message);
      return [];
    }
  }
}

export default new TSPSCScraper();
