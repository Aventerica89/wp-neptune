import { createClient } from '@libsql/client';
import * as dotenv from 'dotenv';

dotenv.config();

const client = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function setupDatabase() {
  console.log('Setting up Turso database...');

  try {
    // ACSS Tokens Table
    await client.execute(`
      CREATE TABLE IF NOT EXISTS acss_tokens (
        name TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT,
        css_property TEXT,
        examples TEXT,
        created_at INTEGER DEFAULT (strftime('%s', 'now'))
      )
    `);

    // ACSS Documentation Table
    await client.execute(`
      CREATE TABLE IF NOT EXISTS acss_docs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        url TEXT,
        category TEXT,
        tags TEXT,
        created_at INTEGER DEFAULT (strftime('%s', 'now'))
      )
    `);

    // Full-text search index for docs
    await client.execute(`
      CREATE VIRTUAL TABLE IF NOT EXISTS acss_docs_fts USING fts5(
        title,
        content,
        category,
        tags,
        content='acss_docs',
        content_rowid='id'
      )
    `);

    // Bricks Builder API Table
    await client.execute(`
      CREATE TABLE IF NOT EXISTS bricks_api (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        element_type TEXT,
        api_name TEXT NOT NULL,
        description TEXT,
        documentation TEXT NOT NULL,
        examples TEXT,
        created_at INTEGER DEFAULT (strftime('%s', 'now'))
      )
    `);

    // Component Examples Table
    await client.execute(`
      CREATE TABLE IF NOT EXISTS component_examples (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        type TEXT,
        description TEXT,
        bem_structure TEXT,
        css TEXT,
        control_panel_vars TEXT,
        screenshot_url TEXT,
        source_url TEXT,
        tags TEXT,
        created_at INTEGER DEFAULT (strftime('%s', 'now'))
      )
    `);

    // Full-text search for components
    await client.execute(`
      CREATE VIRTUAL TABLE IF NOT EXISTS component_examples_fts USING fts5(
        name,
        description,
        tags,
        content='component_examples',
        content_rowid='id'
      )
    `);

    console.log('✓ Database schema created successfully');
    console.log('\nTables created:');
    console.log('  - acss_tokens');
    console.log('  - acss_docs (with FTS)');
    console.log('  - bricks_api');
    console.log('  - component_examples (with FTS)');

  } catch (error) {
    console.error('Error setting up database:', error);
    throw error;
  } finally {
    client.close();
  }
}

setupDatabase();
