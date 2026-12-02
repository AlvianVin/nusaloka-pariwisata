import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRouter from './routes/api.js';
import { ensureDatabaseReady, formatDbError } from './db/index.js';

dotenv.config();

const app = express();

const allowedOrigins = [
  process.env.CLIENT_URL,
  'http://localhost:5173',
  'http://127.0.0.1:5173',
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || process.env.VERCEL) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);
app.use(express.json());

// Auto-initialize schema & seed on first DB request (helpful for fresh cloud Postgres / Vercel)
app.use('/api', async (req, res, next) => {
  if (req.path === '/health') return next();
  try {
    await ensureDatabaseReady();
    next();
  } catch (err) {
    next(err);
  }
});

app.get('/api', (req, res) => {
  res.json({
    name: 'NusaLoka Pariwisata API',
    version: '1.0.0',
    endpoints: '/api/health, /api/destinations, /api/packages, /api/bookings, /api/articles',
  });
});

app.use('/api', apiRouter);

// Global error handler
app.use((err, req, res, next) => {
  const detail = formatDbError(err);
  console.error('[API Error]', detail);
  if (
    err.code === 'ECONNREFUSED' ||
    err.code === '28P01' ||
    err.code === '3D000' ||
    err.name === 'AggregateError'
  ) {
    return res.status(503).json({
      message: 'Koneksi ke database PostgreSQL gagal. Periksa konfigurasi DATABASE_URL atau jalankan PostgreSQL.',
      detail,
    });
  }
  res.status(500).json({
    message: 'Terjadi kesalahan pada server.',
    detail: process.env.NODE_ENV === 'production' ? undefined : detail,
  });
});

export default app;
