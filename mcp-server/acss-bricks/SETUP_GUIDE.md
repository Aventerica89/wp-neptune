# MCP Server Setup Guide

Step-by-step instructions for setting up the ACSS + Bricks MCP server.

## Prerequisites

- Node.js 18+ installed
- Turso account (free tier works fine)
- AutomaticCSS plugin files
- Bricks Builder plugin files

---

## Step 1: Set Up Turso Database

### Create Turso Account
```bash
# Install Turso CLI
curl -sSfL https://get.tur.so/install.sh | bash

# Login
turso auth login

# Create database
turso db create acss-bricks

# Get database URL and auth token
turso db show acss-bricks

# You'll need:
# - Database URL (like: libsql://acss-bricks-your-org.turso.io)
# - Auth token (get with: turso db tokens create acss-bricks)
```

---

## Step 2: Configure Environment

```bash
cd mcp-server/acss-bricks

# Copy environment template
cp .env.example .env

# Edit .env and add your Turso credentials
# TURSO_DATABASE_URL=libsql://your-database.turso.io
# TURSO_AUTH_TOKEN=your-auth-token
```

---

## Step 3: Install Dependencies

```bash
npm install
```

---

## Step 4: Provide Plugin Files

### AutomaticCSS Plugin

1. **Get the plugin** (you mentioned you have it)
2. **Extract to:** `data/plugins/automatic-css/`
3. **We need these files:**
   - Token definitions (CSS variables)
   - Framework configuration
   - Any PHP files with `--` prefixed CSS variables

### Bricks Builder Plugin

1. **Get the plugin** (you mentioned you have it)
2. **Extract to:** `data/plugins/bricks/`
3. **We need these files:**
   - Element class definitions
   - Custom CSS API documentation
   - `%root%` placeholder documentation

**File Structure:**
```
data/
├── plugins/
│   ├── automatic-css/
│   │   ├── framework/
│   │   ├── tokens/
│   │   └── ... (all plugin files)
│   └── bricks/
│       ├── includes/
│       ├── elements/
│       └── ... (all plugin files)
└── acss-scraped/
    └── (will be created by scraper)
```

---

## Step 5: Scrape AutomaticCSS Website

```bash
# Run scraper
npm run scrape

# This will create:
# - data/acss-scraped/docs/*.json
# - data/acss-scraped/tutorials/*.json
# - data/acss-scraped/all-pages.json
```

**Note:** The scraper may need adjustments based on the actual ACSS website structure. Check the output and update selectors in `src/scrapers/acss-scraper.ts` if needed.

---

## Step 6: Set Up Database Schema

```bash
npm run setup-db

# Should output:
# ✓ Database schema created successfully
# Tables created:
#   - acss_tokens
#   - acss_docs (with FTS)
#   - bricks_api
#   - component_examples (with FTS)
```

---

## Step 7: Seed Database

This requires creating the seed script that processes:
1. Scraped ACSS documentation
2. Plugin files (token extraction)
3. Existing components (like vol-hero)

```bash
npm run seed-db
```

**TODO:** We need to create `src/scripts/seed-database.ts` that:
- Parses `data/acss-scraped/*.json` and inserts into `acss_docs`
- Extracts tokens from ACSS plugin PHP and inserts into `acss_tokens`
- Parses Bricks plugin and inserts into `bricks_api`
- Imports vol-hero component into `component_examples`

---

## Step 8: Build MCP Server

```bash
npm run build

# Should create dist/ directory with compiled JavaScript
```

---

## Step 9: Register with Claude Code

Add to `~/.claude/mcp-config.json`:

```json
{
  "mcpServers": {
    "acss-bricks": {
      "command": "node",
      "args": ["/absolute/path/to/wp-neptune/mcp-server/acss-bricks/dist/index.js"],
      "env": {
        "TURSO_DATABASE_URL": "libsql://your-database.turso.io",
        "TURSO_AUTH_TOKEN": "your-auth-token"
      }
    }
  }
}
```

**Important:** Use absolute path, not relative!

---

## Step 10: Test MCP Server

Restart Claude Code, then test in a chat:

```
Can you list all ACSS color tokens?
```

Claude should use the `list_acss_tokens` MCP tool and return the token list.

---

## Troubleshooting

### "MCP server not found"
- Check `~/.claude/mcp-config.json` path is absolute
- Verify `dist/index.js` exists (run `npm run build`)
- Restart Claude Code

### "Database connection failed"
- Check `.env` has correct TURSO_DATABASE_URL and TURSO_AUTH_TOKEN
- Test Turso connection: `turso db shell acss-bricks`

### "No tokens found"
- Run seed script: `npm run seed-db`
- Check database: `turso db shell acss-bricks` → `SELECT COUNT(*) FROM acss_tokens;`

### "Scraper not working"
- Check ACSS website URL structure
- Update selectors in `src/scrapers/acss-scraper.ts`
- Run manually and inspect output

---

## Next Steps

Once MCP server is working:

1. **Test all tools:**
   - `list_acss_tokens`
   - `get_acss_token`
   - `search_acss_docs`
   - `find_similar_components`

2. **Generate first component with MCP:**
   ```
   Generate CSS for a hero section using ACSS tokens
   ```

3. **Build web app UI** (Phase 2)

---

## Need Help?

The key pieces we need from you:

1. **AutomaticCSS plugin ZIP** - Extract to `data/plugins/automatic-css/`
2. **Bricks Builder plugin ZIP** - Extract to `data/plugins/bricks/`
3. **Test Turso connection** - Make sure credentials work

Once you have those ready, we can create the seed script to populate the database with real ACSS token data!
