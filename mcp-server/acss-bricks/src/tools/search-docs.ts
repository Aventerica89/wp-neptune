import { queryAll } from '../db/turso-client.js';

export async function searchACSSDocs(args: { query: string; limit?: number }) {
  const { query, limit = 10 } = args;

  // Use full-text search
  const results = await queryAll(
    `
    SELECT d.id, d.title, d.content, d.url, d.category, d.tags
    FROM acss_docs d
    JOIN acss_docs_fts fts ON d.id = fts.rowid
    WHERE acss_docs_fts MATCH ?
    ORDER BY rank
    LIMIT ?
    `,
    [query, limit]
  );

  if (results.length === 0) {
    return {
      content: [
        {
          type: 'text',
          text: `No documentation found for "${query}". Try broader search terms or check category-specific searches.`,
        },
      ],
    };
  }

  const formatted = results.map((row: any) => ({
    title: row.title,
    category: row.category,
    content: row.content,
    url: row.url,
    tags: row.tags ? row.tags.split(',') : [],
  }));

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(formatted, null, 2),
      },
    ],
  };
}
