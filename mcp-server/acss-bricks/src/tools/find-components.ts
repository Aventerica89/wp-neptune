import { queryAll } from '../db/turso-client.js';

export async function findSimilarComponents(args: { description: string; limit?: number }) {
  const { description, limit = 5 } = args;

  // Use full-text search on component examples
  const results = await queryAll(
    `
    SELECT c.id, c.name, c.type, c.description, c.bem_structure, c.css, c.control_panel_vars, c.tags
    FROM component_examples c
    JOIN component_examples_fts fts ON c.id = fts.rowid
    WHERE component_examples_fts MATCH ?
    ORDER BY rank
    LIMIT ?
    `,
    [description, limit]
  );

  if (results.length === 0) {
    return {
      content: [
        {
          type: 'text',
          text: `No similar components found for "${description}". Try broader terms like "hero", "card", "form", etc.`,
        },
      ],
    };
  }

  const formatted = results.map((row: any) => ({
    name: row.name,
    type: row.type,
    description: row.description,
    bemStructure: row.bem_structure,
    css: row.css,
    controlPanelVars: row.control_panel_vars ? JSON.parse(row.control_panel_vars as string) : {},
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
