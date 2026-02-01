import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import * as cheerio from 'cheerio';

interface FrameExample {
  name: string;
  url: string;
  category: string;
  description: string;
  preview_image: string;
  tags: string[];
}

const BASE_URL = 'https://getframes.io';
const OUTPUT_DIR = join(process.cwd(), 'data', 'frames');

async function scrapeFrames() {
  console.log('Starting Frames.io scraper...');

  mkdirSync(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  const frames: FrameExample[] = [];

  try {
    console.log('Loading frames.io/layouts...');
    await page.goto('https://getframes.io/layouts/', { waitUntil: 'networkidle' });

    // Wait for content to load
    await page.waitForTimeout(2000);

    // Extract all frame cards
    const frameCards = await page.$$eval('.frame-card, [data-frame], .layout-card, article', (elements) => {
      return elements.map((el) => {
        const link = el.querySelector('a');
        const title = el.querySelector('h2, h3, .title, [class*="title"]');
        const description = el.querySelector('p, .description');
        const image = el.querySelector('img');
        const tags = Array.from(el.querySelectorAll('.tag, [class*="tag"], [data-tag]')).map((t: any) => t.textContent?.trim() || '');

        return {
          url: link ? (link as any).href : '',
          name: title?.textContent?.trim() || '',
          description: description?.textContent?.trim() || '',
          image: image ? (image as any).src : '',
          tags: tags.filter(Boolean)
        };
      }).filter(f => f.url && f.name);
    });

    console.log(`Found ${frameCards.length} frames`);

    // Visit each frame to get detailed CSS
    for (const card of frameCards) {
      try {
        console.log(`  Scraping: ${card.name}`);

        const frame: FrameExample = {
          name: card.name,
          url: card.url,
          category: 'layout', // Can be extracted from URL or tags
          description: card.description,
          preview_image: card.image,
          tags: card.tags
        };

        frames.push(frame);

        // Save individual frame
        const filename = card.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const filepath = join(OUTPUT_DIR, `${filename}.json`);
        writeFileSync(filepath, JSON.stringify(frame, null, 2));

        // Be respectful
        await page.waitForTimeout(500);
      } catch (error) {
        console.error(`  Error scraping ${card.name}:`, error);
      }
    }

    // Save consolidated file
    const consolidated = join(OUTPUT_DIR, 'all-frames.json');
    writeFileSync(consolidated, JSON.stringify(frames, null, 2));

    console.log(`\n✓ Scraped ${frames.length} Frames examples to ${OUTPUT_DIR}`);
  } finally {
    await browser.close();
  }

  return frames;
}

// Run scraper
scrapeFrames().catch(console.error);
