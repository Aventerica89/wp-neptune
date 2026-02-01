import { queryOne } from '../db/turso-client.js';

export async function getACSSToken(args: { name: string }) {
  const { name } = args;

  // Normalize token name (remove -- prefix if present)
  const tokenName = name.startsWith('--') ? name.substring(2) : name;

  const token = await queryOne(
    'SELECT * FROM acss_tokens WHERE name = ?',
    [tokenName]
  );

  if (!token) {
    return {
      content: [
        {
          type: 'text',
          text: `Token "${name}" not found. Use list_acss_tokens to see all available tokens.`,
        },
      ],
    };
  }

  const formatted = {
    name: `--${token.name}`,
    value: token.value,
    category: token.category,
    description: token.description,
    cssProperty: token.css_property,
    examples: token.examples ? JSON.parse(token.examples as string) : [],
  };

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(formatted, null, 2),
      },
    ],
  };
}
