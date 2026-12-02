import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const { Pool } = pg;

export function formatDbError(err) {
  if (!err) return 'Unknown database error';
  if (Array.isArray(err.errors) && err.errors.length > 0) {
    return err.errors.map((e) => e.message || e.code).join('; ');
  }
  return err.message || err.code || String(err);
}

const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  'postgresql://postgres:postgres@127.0.0.1:5432/nusaloka_pariwisata';

const isLocalDb =
  connectionString.includes('127.0.0.1') || connectionString.includes('localhost');

export const pool = new Pool({
  connectionString,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
  ssl: isLocalDb ? false : { rejectUnauthorized: false },
});

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', formatDbError(err));
});

export async function query(text, params) {
  return pool.query(text, params);
}

export async function withTransaction(fn) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await fn((sql, params = []) => client.query(sql, params));
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

async function createDatabaseIfMissing() {
  if (!isLocalDb) return;
  const parsed = new URL(connectionString);
  const dbName = parsed.pathname.replace(/^\//, '');
  if (!dbName || !/^[a-zA-Z0-9_]+$/.test(dbName)) return;

  parsed.pathname = '/postgres';
  const adminPool = new Pool({
    connectionString: parsed.toString(),
    connectionTimeoutMillis: 4000,
  });

  try {
    const existsRes = await adminPool.query('SELECT 1 FROM pg_database WHERE datname = $1', [dbName]);
    if (existsRes.rows.length === 0) {
      console.log(`Membuat database "${dbName}"...`);
      await adminPool.query(`CREATE DATABASE "${dbName}"`);
    }
  } finally {
    await adminPool.end();
  }
}

let readyPromise = null;
let schemaVerified = false;

export async function ensureDatabaseReady() {
  if (schemaVerified) return;
  if (readyPromise) return readyPromise;

  readyPromise = (async () => {
    try {
      const check = await pool.query(`SELECT to_regclass('public.destinations') AS tbl`);
      if (check.rows[0]?.tbl) {
        schemaVerified = true;
        return;
      }
    } catch (err) {
      if (err.code === '3D000') {
        await createDatabaseIfMissing();
      } else {
        throw err;
      }
    }

    const client = await pool.connect();
    try {
      const check = await client.query(`SELECT to_regclass('public.destinations') AS tbl`);
      if (!check.rows[0]?.tbl) {
        console.log('Menginisialisasi skema & data awal PostgreSQL...');
        const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');
        await client.query(schemaSql);
        const seedSql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf-8');
        await client.query(seedSql);
        console.log('Skema & data awal PostgreSQL berhasil dibuat!');
      }
      schemaVerified = true;
    } finally {
      client.release();
    }
  })();

  try {
    await readyPromise;
  } finally {
    readyPromise = null;
  }
}
