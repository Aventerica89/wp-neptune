import { queryAll } from '../db/turso-client.js';

export async function listACSSTokens(args: { category?: string }) {
  const { category } = args;

  let sql = 'SELECT name, value, category, description FROM acss_tokens';
  const params: string[] = [];

  if (category) {
    sql += ' WHERE category = ?';
    params.push(category);
  }

  sql += ' ORDER BY category, name';

  const tokens = await queryAll(sql, params);

  const formatted = tokens.map((row: any) => ({
    name: row.name,
    value: row.value,
    category: row.category,
    description: row.description,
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
