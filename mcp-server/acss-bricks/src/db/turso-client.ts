import { createClient, Client } from '@libsql/client';
import * as dotenv from 'dotenv';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '../../.env') });

let dbClient: Client | null = null;

export function getDbClient(): Client {
  if (!dbClient) {
    dbClient = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN,
    });
  }
  return dbClient;
}

export function closeDbClient() {
  if (dbClient) {
    dbClient.close();
    dbClient = null;
  }
}

// Database query helpers
export async function query(sql: string, params: any[] = []) {
  const client = getDbClient();
  return await client.execute({ sql, args: params });
}

export async function queryOne(sql: string, params: any[] = []) {
  const result = await query(sql, params);
  return result.rows[0] || null;
}

export async function queryAll(sql: string, params: any[] = []) {
  const result = await query(sql, params);
  return result.rows;
}
