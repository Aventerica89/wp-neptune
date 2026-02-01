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

const BASE_URL = 'https://docs.automaticcss.com/3.0';
const OUTPUT_DIR = join(process.cwd(), 'data', 'acss-scraped');

// Main sections to scrape from ACSS 3.0 docs
const SECTIONS = [
  '/',
  '/getting-started',
  '/variables',
  '/utilities',
  '/workflow',
  '/advanced',
];

async function scrapeACSSWebsite() {
  console.log('Starting AutomaticCSS 3.0 documentation scraper...');
  console.log(`Target: ${BASE_URL}\n`);

  // Create output directory
  mkdirSync(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const scrapedPages: ScrapedPage[] = [];
  const visitedUrls = new Set<string>();

  try {
    // Start from main page and collect all internal links
    console.log('Collecting documentation pages...');
    await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 60000 });

    // Get all internal documentation links from navigation/sidebar
    const links = await page.$$eval(
      'a[href*="/3.0"], nav a, aside a, .sidebar a, .nav a',
      (elements) =>
        elements
          .map((el) => (el as any).href)
          .filter((href: string) => href.includes('/3.0') && !href.includes('/4.'))
    );

    // Remove duplicates
    const uniqueLinks = [...new Set(links)];
    console.log(`Found ${uniqueLinks.length} documentation pages\n`);

    // Scrape each page
    for (const link of uniqueLinks) {
      if (visitedUrls.has(link)) continue;
      visitedUrls.add(link);

      try {
        console.log(`  Scraping: ${link}`);
        await page.goto(link, { waitUntil: 'networkidle', timeout: 30000 });

        const html = await page.content();
        const $ = cheerio.load(html);

        // Extract title
        const title =
          $('h1').first().text().trim() ||
          $('article h1').first().text().trim() ||
          $('title').text().trim().replace(' | AutomaticCSS', '');

        // Extract main content
        const content = $('article, .markdown-body, .content, main, .docs-content')
          .first()
          .text()
          .trim();

        // Determine category from URL path
        const urlPath = new URL(link).pathname;
        const category = urlPath.split('/')[2] || 'general'; // /3.0/[category]/...

        // Extract section headings as tags
        const tags: string[] = [];
        $('h2, h3').each((_, el) => {
          const heading = $(el).text().trim();
          if (heading && heading.length < 50) {
            tags.push(heading.toLowerCase().replace(/[^a-z0-9\s-]/g, ''));
          }
        });

        if (title && content && content.length > 50) {
          const scraped: ScrapedPage = {
            title,
            content,
            url: link,
            category,
            tags: [...new Set(tags)], // Remove duplicate tags
          };

          scrapedPages.push(scraped);

          // Save individual file
          const filename = urlPath.split('/').pop() || 'index';
          const filepath = join(OUTPUT_DIR, `${category}-${filename}.json`);
          writeFileSync(filepath, JSON.stringify(scraped, null, 2));
        }

        // Be respectful - wait between requests
        await page.waitForTimeout(1500);
      } catch (error) {
        console.error(`  Error scraping ${link}:`, (error as any).message);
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
