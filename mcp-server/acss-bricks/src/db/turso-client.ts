import { createClient, Client } from '@libsql/client';
import * as dotenv from 'dotenv';

dotenv.config();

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
