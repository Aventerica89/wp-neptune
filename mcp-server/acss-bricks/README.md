# ACSS + Bricks Builder MCP Server

MCP server providing AutomaticCSS and Bricks Builder knowledge for CSS component generation.

## Features

- **ACSS Token Database** - Complete token definitions with values
- **ACSS Documentation** - Searchable docs and tutorials
- **Bricks Builder API** - Element structure and custom CSS system
- **Component Examples** - Pre-built component patterns

## MCP Tools

### `list_acss_tokens`
Get all ACSS design tokens, optionally filtered by category.

**Parameters:**
- `category` (optional): Filter by category (colors, spacing, typography, etc.)

**Returns:** Array of tokens with name, value, category, description

**Example:**
```json
{
  "category": "colors"
}
```

### `get_acss_token`
Get detailed information about a specific ACSS token.

**Parameters:**
- `name` (required): Token name (e.g., "primary", "space-m")

**Returns:** Token details including value, category, description, examples

**Example:**
```json
{
  "name": "primary"
}
```

### `search_acss_docs`
Search ACSS documentation and tutorials.

**Parameters:**
- `query` (required): Search query
- `limit` (optional): Max results (default: 10)

**Returns:** Relevant documentation sections

**Example:**
```json
{
  "query": "grid layout responsive",
  "limit": 5
}
```

### `search_bricks_api`
Search Bricks Builder API documentation.

**Parameters:**
- `query` (required): Search query (e.g., "custom css", "%root%")

**Returns:** API documentation sections

### `find_similar_components`
Find similar component examples based on description.

**Parameters:**
- `description` (required): Component description
- `limit` (optional): Max results (default: 5)

**Returns:** Similar components with CSS, BEM structure, examples

**Example:**
```json
{
  "description": "hero section with buttons",
  "limit": 3
}
```

## Setup

### 1. Install Dependencies
```bash
cd mcp-server/acss-bricks
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Edit .env with your Turso credentials
```

### 3. Set Up Database
```bash
npm run setup-db
```

### 4. Scrape Data
```bash
# Scrape AutomaticCSS website
npm run scrape

# Or manually add plugin data to data/plugins/
```

### 5. Seed Database
```bash
npm run seed-db
```

### 6. Build
```bash
npm run build
```

### 7. Register MCP Server
Add to `~/.claude/mcp-config.json`:
```json
{
  "mcpServers": {
    "acss-bricks": {
      "command": "node",
      "args": ["/path/to/wp-neptune/mcp-server/acss-bricks/dist/index.js"]
    }
  }
}
```

### 8. Test
Open Claude Code and try:
```
Can you list all ACSS color tokens?
```

## Data Sources

### AutomaticCSS Website (Scraped)
- Documentation: `data/acss-scraped/docs/`
- Tutorials: `data/acss-scraped/tutorials/`
- Token reference: `data/acss-scraped/tokens/`

### AutomaticCSS Plugin (User Provided)
- Place plugin files in: `data/plugins/automatic-css/`
- Extractor will parse PHP for token definitions

### Bricks Builder Plugin (User Provided)
- Place plugin files in: `data/plugins/bricks/`
- Extractor will parse custom CSS API

## Database Schema

See `src/scripts/setup-database.ts` for full schema.

**Tables:**
- `acss_tokens` - Design token definitions
- `acss_docs` - Documentation sections
- `bricks_api` - Bricks Builder API docs
- `component_examples` - Example components

## Development

```bash
# Watch mode
npm run dev

# Build for production
npm run build

# Start server
npm start
```

## Usage in Claude Code

Once registered, Claude Code can use the MCP tools automatically:

```
User: "Generate CSS for a volunteer hero section"

Claude (internally):
1. Uses list_acss_tokens() to get available tokens
2. Uses search_acss_docs("hero section") for patterns
3. Uses find_similar_components("hero") for examples
4. Generates CSS with exact ACSS token values
5. Saves to /components/vol-hero/
```

## License

MIT
