import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';
import { query } from '../db/turso-client.js';

const PLUGINS_DIR = join(process.cwd(), 'data', 'plugins');
const SCRAPED_DIR = join(process.cwd(), 'data', 'acss-scraped');
const FRAMES_DIR = join(process.cwd(), 'data', 'frames');
const COMPONENTS_DIR = join(process.cwd(), '../../components'); // wp-neptune/components

interface ACSSToken {
  name: string;
  value: string;
  category: string;
  description?: string;
  cssProperty?: string;
}

async function seedDatabase() {
  console.log('Starting database seeding...\n');

  try {
    // 1. Extract and seed ACSS tokens from plugin
    await seedACSSTokens();

    // 2. Seed ACSS documentation
    await seedACSSDocs();

    // 3. Seed Frames examples
    await seedFramesExamples();

    // 4. Seed existing components (vol-hero)
    await seedExistingComponents();

    console.log('\n✓ Database seeding complete!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

async function seedACSSTokens() {
  console.log('1. Extracting ACSS tokens from plugin...');

  const tokens: ACSSToken[] = [];
  const acssPath = join(PLUGINS_DIR, 'automatic-css');

  // Find all PHP and CSS files in the plugin
  const files = findFiles(acssPath, ['.php', '.css', '.scss']);

  console.log(`   Found ${files.length} plugin files to parse`);

  for (const file of files) {
    try {
      const content = readFileSync(file, 'utf-8');

      // Extract CSS custom properties
      // Pattern: --token-name: value;
      const cssVarRegex = /--([\w-]+)\s*:\s*([^;]+);/g;
      let match;

      while ((match = cssVarRegex.exec(content)) !== null) {
        const name = match[1];
        const value = match[2].trim();

        // Categorize by name prefix
        const category = categorizeToken(name);

        // Avoid duplicates
        if (!tokens.find(t => t.name === name)) {
          tokens.push({
            name,
            value,
            category,
            description: generateTokenDescription(name, value),
          });
        }
      }
    } catch (error) {
      console.error(`   Error parsing ${file}:`, error);
    }
  }

  console.log(`   Extracted ${tokens.length} unique tokens`);

  // Insert into database
  for (const token of tokens) {
    await query(
      `INSERT OR REPLACE INTO acss_tokens (name, value, category, description, css_property)
       VALUES (?, ?, ?, ?, ?)`,
      [token.name, token.value, token.category, token.description || '', token.cssProperty || '']
    );
  }

  console.log(`   ✓ Seeded ${tokens.length} ACSS tokens\n`);
}

async function seedACSSDocs() {
  console.log('2. Seeding ACSS documentation...');

  try {
    const allPagesFile = join(SCRAPED_DIR, 'all-pages.json');
    const pages = JSON.parse(readFileSync(allPagesFile, 'utf-8'));

    for (const page of pages) {
      await query(
        `INSERT INTO acss_docs (title, content, url, category, tags)
         VALUES (?, ?, ?, ?, ?)`,
        [
          page.title,
          page.content,
          page.url,
          page.category,
          page.tags ? page.tags.join(',') : ''
        ]
      );

      // Insert into FTS
      await query(
        `INSERT INTO acss_docs_fts (title, content, category, tags)
         SELECT title, content, category, tags FROM acss_docs WHERE id = last_insert_rowid()`
      );
    }

    console.log(`   ✓ Seeded ${pages.length} documentation pages\n`);
  } catch (error) {
    console.log('   ⚠ No scraped docs found (run npm run scrape first)\n');
  }
}

async function seedFramesExamples() {
  console.log('3. Seeding Frames examples...');

  try {
    const allFramesFile = join(FRAMES_DIR, 'all-frames.json');
    const frames = JSON.parse(readFileSync(allFramesFile, 'utf-8'));

    for (const frame of frames) {
      await query(
        `INSERT INTO component_examples (name, type, description, tags, screenshot_url, source_url)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          frame.name,
          'frame',
          frame.description,
          frame.tags ? frame.tags.join(',') : '',
          frame.preview_image,
          frame.url
        ]
      );

      // Insert into FTS
      await query(
        `INSERT INTO component_examples_fts (name, description, tags)
         SELECT name, description, tags FROM component_examples WHERE id = last_insert_rowid()`
      );
    }

    console.log(`   ✓ Seeded ${frames.length} Frames examples\n`);
  } catch (error) {
    console.log('   ⚠ Error seeding Frames:', error);
  }
}

async function seedExistingComponents() {
  console.log('4. Seeding existing components (vol-hero)...');

  try {
    // Read vol-hero component
    const volHeroCSS = readFileSync(
      join(COMPONENTS_DIR, 'vol-hero', 'vol-hero-complete.css'),
      'utf-8'
    );
    const volHeroREADME = readFileSync(
      join(COMPONENTS_DIR, 'vol-hero', 'README.md'),
      'utf-8'
    );

    // Extract BEM structure from README
    const bemMatch = volHeroREADME.match(/```\n(vol-hero[\s\S]+?)```/);
    const bemStructure = bemMatch ? bemMatch[1] : '';

    // Extract Control Panel variables
    const controlPanelMatch = volHeroCSS.match(/🎛️ SECTION CONTROL PANEL[\s\S]+?(?=🎨 SECTION STYLES)/);
    const controlPanelVars = controlPanelMatch ? extractVariables(controlPanelMatch[0]) : {};

    await query(
      `INSERT INTO component_examples (name, type, description, bem_structure, css, control_panel_vars, tags)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        'vol-hero',
        'hero',
        'Volunteer Hero section with campaign style (red/white/navy)',
        bemStructure,
        volHeroCSS,
        JSON.stringify(controlPanelVars),
        'hero,volunteer,campaign,cta,grid'
      ]
    );

    // Insert into FTS
    await query(
      `INSERT INTO component_examples_fts (name, description, tags)
       SELECT name, description, tags FROM component_examples WHERE id = last_insert_rowid()`
    );

    console.log('   ✓ Seeded vol-hero component\n');
  } catch (error) {
    console.log('   ⚠ Could not seed vol-hero:', error);
  }
}

// Helper functions

function findFiles(dir: string, extensions: string[]): string[] {
  const files: string[] = [];

  function walk(currentDir: string) {
    const items = readdirSync(currentDir);

    for (const item of items) {
      const fullPath = join(currentDir, item);
      const stat = statSync(fullPath);

      if (stat.isDirectory()) {
        walk(fullPath);
      } else if (extensions.some(ext => item.endsWith(ext))) {
        files.push(fullPath);
      }
    }
  }

  walk(dir);
  return files;
}

function categorizeToken(name: string): string {
  if (name.startsWith('base') || name.includes('color') || name.includes('primary') || name.includes('secondary') || name.includes('white') || name.includes('neutral') || name.includes('text') || name.includes('bg') || name.includes('border')) {
    return 'colors';
  }
  if (name.includes('space') || name.includes('gap') || name.includes('gutter') || name.includes('padding') || name.includes('margin')) {
    return 'spacing';
  }
  if (name.includes('h1') || name.includes('h2') || name.includes('h3') || name.includes('text-') || name.includes('font') || name.includes('heading')) {
    return 'typography';
  }
  if (name.includes('radius')) {
    return 'borders';
  }
  if (name.includes('transition') || name.includes('duration')) {
    return 'transitions';
  }
  return 'other';
}

function generateTokenDescription(name: string, value: string): string {
  const category = categorizeToken(name);

  if (category === 'colors') {
    return `Color token for ${name.replace(/-/g, ' ')}`;
  }
  if (category === 'spacing') {
    return `Spacing value: ${value}`;
  }
  if (category === 'typography') {
    return `Typography token for ${name.replace(/-/g, ' ')}`;
  }

  return `Design token: ${name}`;
}

function extractVariables(controlPanel: string): Record<string, string> {
  const vars: Record<string, string> = {};
  const varRegex = /--([\w-]+)\s*:\s*([^;]+);/g;
  let match;

  while ((match = varRegex.exec(controlPanel)) !== null) {
    vars[`--${match[1]}`] = match[2].trim();
  }

  return vars;
}

// Run seeder
seedDatabase();
