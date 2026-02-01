import { queryAll } from '../db/turso-client.js';

export async function searchBricksAPI(args: { query: string; limit?: number }) {
  const { query, limit = 10 } = args;

  const results = await queryAll(
    `
    SELECT *
    FROM bricks_api
    WHERE api_name LIKE ? OR description LIKE ? OR documentation LIKE ?
    LIMIT ?
    `,
    [`%${query}%`, `%${query}%`, `%${query}%`, limit]
  );

  if (results.length === 0) {
    return {
      content: [
        {
          type: 'text',
          text: `No Bricks Builder API documentation found for "${query}".`,
        },
      ],
    };
  }

  const formatted = results.map((row: any) => ({
    elementType: row.element_type,
    apiName: row.api_name,
    description: row.description,
    documentation: row.documentation,
    examples: row.examples ? JSON.parse(row.examples as string) : [],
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
