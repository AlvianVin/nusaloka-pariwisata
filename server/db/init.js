import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool, ensureDatabaseReady, formatDbError } from './index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function initDatabase() {
  await ensureDatabaseReady();
  const client = await pool.connect();
  try {
    console.log('Menjalankan skema PostgreSQL...');
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');
    await client.query(schemaSql);

    console.log('Mengisi data awal pariwisata...');
    const seedSql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf-8');
    await client.query(seedSql);

    console.log('Database NusaLoka berhasil diinisialisasi!');
  } finally {
    client.release();
    await pool.end();
  }
}

initDatabase().catch((err) => {
  console.error('Gagal menginisialisasi database:', formatDbError(err));
  process.exit(1);
});
