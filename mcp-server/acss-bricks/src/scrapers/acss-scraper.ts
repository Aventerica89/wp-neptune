import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import * as cheerio from 'cheerio';

interface ScrapedPage {
  title: string;
  content: string;
  url: string;
  category: string;
  tags: string[];
}

const BASE_URL = 'https://automaticss.com';
const OUTPUT_DIR = join(process.cwd(), 'data', 'acss-scraped');

// Categories to scrape
const CATEGORIES = {
  docs: '/docs',
  tutorials: '/tutorials',
  tokens: '/design-tokens', // Adjust based on actual URL structure
};

async function scrapeACSSWebsite() {
  console.log('Starting AutomaticCSS website scraper...');

  // Create output directories
  mkdirSync(join(OUTPUT_DIR, 'docs'), { recursive: true });
  mkdirSync(join(OUTPUT_DIR, 'tutorials'), { recursive: true });
  mkdirSync(join(OUTPUT_DIR, 'tokens'), { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const scrapedPages: ScrapedPage[] = [];

  try {
    // Scrape each category
    for (const [category, path] of Object.entries(CATEGORIES)) {
      console.log(`\nScraping ${category}...`);
      const categoryUrl = `${BASE_URL}${path}`;

      try {
        await page.goto(categoryUrl, { waitUntil: 'networkidle' });

        // Get all documentation links
        const links = await page.$$eval('a[href*="/docs"], a[href*="/tutorials"]', (elements) =>
          elements.map((el) => (el as HTMLAnchorElement).href)
        );

        console.log(`Found ${links.length} pages in ${category}`);

        // Scrape each page
        for (const link of links) {
          try {
            console.log(`  Scraping: ${link}`);
            await page.goto(link, { waitUntil: 'networkidle' });

            const html = await page.content();
            const $ = cheerio.load(html);

            // Extract content (adjust selectors based on actual site structure)
            const title = $('h1').first().text().trim() || $('title').text().trim();
            const content = $('article, .content, main')
              .first()
              .text()
              .trim();

            // Extract tags from meta or content
            const tags: string[] = [];
            $('meta[name="keywords"]').each((_, el) => {
              const keywords = $(el).attr('content');
              if (keywords) {
                tags.push(...keywords.split(',').map((k) => k.trim()));
              }
            });

            if (title && content) {
              const scraped: ScrapedPage = {
                title,
                content,
                url: link,
                category,
                tags,
              };

              scrapedPages.push(scraped);

              // Save individual file
              const filename = link.split('/').pop() || 'index';
              const filepath = join(OUTPUT_DIR, category, `${filename}.json`);
              writeFileSync(filepath, JSON.stringify(scraped, null, 2));
            }

            // Be respectful - wait between requests
            await page.waitForTimeout(1000);
          } catch (error) {
            console.error(`  Error scraping ${link}:`, error);
          }
        }
      } catch (error) {
        console.error(`Error scraping category ${category}:`, error);
      }
    }

    // Save consolidated file
    const consolidated = join(OUTPUT_DIR, 'all-pages.json');
    writeFileSync(consolidated, JSON.stringify(scrapedPages, null, 2));

    console.log(`\n✓ Scraping complete! Saved ${scrapedPages.length} pages to ${OUTPUT_DIR}`);
  } finally {
    await browser.close();
  }

  return scrapedPages;
}

// Run scraper
scrapeACSSWebsite().catch(console.error);
