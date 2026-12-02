import app from './app.js';
import { ensureDatabaseReady, formatDbError } from './db/index.js';

const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
  res.json({
    name: 'NusaLoka Pariwisata API',
    version: '1.0.0',
    endpoints: '/api/health, /api/destinations, /api/packages, /api/bookings, /api/articles',
  });
});

app.listen(PORT, () => {
  console.log(`NusaLoka API server berjalan di http://localhost:${PORT}`);
  ensureDatabaseReady().catch((err) => {
    console.warn('Menunggu koneksi PostgreSQL:', formatDbError(err));
  });
});
