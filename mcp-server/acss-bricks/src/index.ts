#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from '@modelcontextprotocol/sdk/types.js';

import { listACSSTokens } from './tools/list-tokens.js';
import { getACSSToken } from './tools/get-token.js';
import { searchACSSDocs } from './tools/search-docs.js';
import { searchBricksAPI } from './tools/search-bricks.js';
import { findSimilarComponents } from './tools/find-components.js';

// Define available tools
const tools: Tool[] = [
  {
    name: 'list_acss_tokens',
    description: 'Get all ACSS design tokens, optionally filtered by category (colors, spacing, typography, etc.)',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          description: 'Optional: Filter by category (colors, spacing, typography, borders, transitions)',
        },
      },
    },
  },
  {
    name: 'get_acss_token',
    description: 'Get detailed information about a specific ACSS token including value, category, description, and examples',
    inputSchema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Token name (e.g., "primary", "space-m", "h1")',
        },
      },
      required: ['name'],
    },
  },
  {
    name: 'search_acss_docs',
    description: 'Search AutomaticCSS documentation and tutorials for patterns, best practices, and usage examples',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query (e.g., "grid layout", "responsive design", "hero section")',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of results (default: 10)',
          default: 10,
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'search_bricks_api',
    description: 'Search Bricks Builder API documentation for element structure, custom CSS usage, and %root% placeholder system',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search query (e.g., "custom css", "%root%", "element structure")',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of results (default: 10)',
          default: 10,
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'find_similar_components',
    description: 'Find similar component examples based on description or type (hero, card, form, etc.)',
    inputSchema: {
      type: 'object',
      properties: {
        description: {
          type: 'string',
          description: 'Component description or type (e.g., "hero section with CTA", "pricing card")',
        },
        limit: {
          type: 'number',
          description: 'Maximum number of results (default: 5)',
          default: 5,
        },
      },
      required: ['description'],
    },
  },
];

// Create MCP server
const server = new Server(
  {
    name: '@wp-neptune/acss-bricks-mcp',
    version: '0.1.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Handle tool listing
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

// Handle tool execution
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case 'list_acss_tokens':
        return await listACSSTokens(args as { category?: string });

      case 'get_acss_token':
        return await getACSSToken(args as { name: string });

      case 'search_acss_docs':
        return await searchACSSDocs(args as { query: string; limit?: number });

      case 'search_bricks_api':
        return await searchBricksAPI(args as { query: string; limit?: number });

      case 'find_similar_components':
        return await findSimilarComponents(args as { description: string; limit?: number });

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return {
      content: [{ type: 'text', text: `Error: ${errorMessage}` }],
      isError: true,
    };
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('ACSS + Bricks MCP server running on stdio');
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
