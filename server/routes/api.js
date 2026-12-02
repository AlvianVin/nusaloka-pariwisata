import { Router } from 'express';
import crypto from 'crypto';
import { query, withTransaction, formatDbError } from '../db/index.js';

const router = Router();

function generateBookingCode() {
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `NLS-${randomPart}`;
}

// Health check & PostgreSQL connection status
router.get('/health', async (req, res) => {
  try {
    await query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      message: 'PostgreSQL belum terhubung. Pastikan service PostgreSQL lokal sudah berjalan.',
      detail: formatDbError(err),
    });
  }
});

// Summary stats
router.get('/stats', async (req, res, next) => {
  try {
    const result = await query(`
      SELECT
        (SELECT COUNT(*)::int FROM destinations) AS destinations_count,
        (SELECT COUNT(*)::int FROM tour_packages) AS packages_count,
        (SELECT COUNT(*)::int FROM reviews) AS reviews_count,
        (SELECT COUNT(*)::int FROM bookings WHERE status != 'cancelled') AS active_bookings_count
    `);
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// List destinations with search, category, region, featured, and sorting
router.get('/destinations', async (req, res, next) => {
  try {
    const { category, region, q, featured, sort = 'rating' } = req.query;
    const conditions = [];
    const params = [];

    if (category && category !== 'Semua') {
      params.push(category);
      conditions.push(`category = $${params.length}`);
    }
    if (region && region !== 'Semua') {
      params.push(region);
      conditions.push(`region = $${params.length}`);
    }
    if (featured === 'true') {
      conditions.push(`is_featured = TRUE`);
    }
    if (q && q.trim()) {
      params.push(`%${q.trim()}%`);
      conditions.push(
        `(name ILIKE $${params.length} OR province ILIKE $${params.length} OR short_description ILIKE $${params.length})`
      );
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    let orderBy = 'rating DESC, review_count DESC';
    if (sort === 'price_asc') orderBy = 'price_estimate ASC';
    else if (sort === 'price_desc') orderBy = 'price_estimate DESC';
    else if (sort === 'name') orderBy = 'name ASC';

    const sql = `
      SELECT id, slug, name, region, province, category, biome_type,
             short_description, price_estimate, rating::float, review_count,
             best_time, duration_suggestion, latitude::float, longitude::float,
             image_url, highlights, is_featured
      FROM destinations
      ${whereClause}
      ORDER BY ${orderBy}
    `;
    const result = await query(sql, params);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// Get single destination by slug with related packages & reviews
router.get('/destinations/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const destResult = await query(
      `SELECT *, rating::float AS rating, latitude::float AS latitude, longitude::float AS longitude
       FROM destinations WHERE slug = $1`,
      [slug]
    );

    if (destResult.rows.length === 0) {
      return res.status(404).json({ message: 'Destinasi tidak ditemukan.' });
    }

    const destination = destResult.rows[0];
    const [packagesResult, reviewsResult] = await Promise.all([
      query(
        `SELECT *, rating::float AS rating FROM tour_packages WHERE destination_id = $1 ORDER BY is_popular DESC, price ASC`,
        [destination.id]
      ),
      query(
        `SELECT * FROM reviews WHERE destination_id = $1 ORDER BY created_at DESC`,
        [destination.id]
      ),
    ]);

    res.json({
      ...destination,
      packages: packagesResult.rows,
      reviews: reviewsResult.rows,
    });
  } catch (err) {
    next(err);
  }
});

// Submit a review for a destination (transactional rating recalculation)
router.post('/destinations/:slug/reviews', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const { author_name, author_city, rating, comment, visit_month } = req.body;

    const numericRating = Number(rating);
    if (!author_name?.trim() || !comment?.trim() || !Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        message: 'Nama, komentar, dan rating (1–5) wajib diisi dengan benar.',
      });
    }

    const txResult = await withTransaction(async (txQuery) => {
      const destRes = await txQuery('SELECT id FROM destinations WHERE slug = $1', [slug]);
      if (destRes.rows.length === 0) {
        return { notFound: true };
      }

      const destinationId = destRes.rows[0].id;
      const insertRes = await txQuery(
        `INSERT INTO reviews (destination_id, author_name, author_city, rating, comment, visit_month)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [
          destinationId,
          author_name.trim(),
          (author_city || 'Indonesia').trim(),
          numericRating,
          comment.trim(),
          (visit_month || '2026').trim(),
        ]
      );

      const statsRes = await txQuery(
        `UPDATE destinations
         SET rating = (SELECT ROUND(AVG(rating)::numeric, 1) FROM reviews WHERE destination_id = $1),
             review_count = (SELECT COUNT(*)::int FROM reviews WHERE destination_id = $1)
         WHERE id = $1
         RETURNING rating::float AS rating, review_count`,
        [destinationId]
      );

      return {
        review: insertRes.rows[0],
        destinationStats: statsRes.rows[0],
      };
    });

    if (txResult.notFound) {
      return res.status(404).json({ message: 'Destinasi tidak ditemukan.' });
    }

    res.status(201).json(txResult);
  } catch (err) {
    next(err);
  }
});

// List tour packages
router.get('/packages', async (req, res, next) => {
  try {
    const { destination_id, popular, q, max_price } = req.query;
    const conditions = [];
    const params = [];

    if (destination_id) {
      params.push(Number(destination_id));
      conditions.push(`tp.destination_id = $${params.length}`);
    }
    if (popular === 'true') {
      conditions.push(`tp.is_popular = TRUE`);
    }
    if (max_price) {
      params.push(Number(max_price));
      conditions.push(`tp.price <= $${params.length}`);
    }
    if (q && q.trim()) {
      params.push(`%${q.trim()}%`);
      conditions.push(`(tp.title ILIKE $${params.length} OR tp.subtitle ILIKE $${params.length} OR d.name ILIKE $${params.length})`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const result = await query(
      `SELECT tp.*, tp.rating::float AS rating,
              d.name AS destination_name, d.slug AS destination_slug, d.region, d.province
       FROM tour_packages tp
       LEFT JOIN destinations d ON d.id = tp.destination_id
       ${whereClause}
       ORDER BY tp.is_popular DESC, tp.price ASC`,
      params
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// Get single package by slug
router.get('/packages/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const result = await query(
      `SELECT tp.*, tp.rating::float AS rating,
              d.name AS destination_name, d.slug AS destination_slug, d.region, d.province, d.biome_type
       FROM tour_packages tp
       LEFT JOIN destinations d ON d.id = tp.destination_id
       WHERE tp.slug = $1`,
      [slug]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Paket wisata tidak ditemukan.' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Create a booking
router.post('/bookings', async (req, res, next) => {
  try {
    const {
      package_id,
      destination_id,
      customer_name,
      customer_email,
      customer_phone,
      travel_date,
      guests,
      special_requests,
    } = req.body;

    const guestCount = Number(guests);
    if (!customer_name?.trim() || !customer_email?.trim() || !customer_phone?.trim() || !travel_date) {
      return res.status(400).json({ message: 'Lengkapi nama, email, nomor telepon, dan tanggal keberangkatan.' });
    }
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 30) {
      return res.status(400).json({ message: 'Jumlah peserta harus antara 1 hingga 30 orang.' });
    }

    let unitPrice = 0;
    let resolvedDestId = destination_id ? Number(destination_id) : null;
    let resolvedPkgId = package_id ? Number(package_id) : null;

    if (resolvedPkgId) {
      const pkgRes = await query('SELECT id, destination_id, price, max_guests FROM tour_packages WHERE id = $1', [
        resolvedPkgId,
      ]);
      if (pkgRes.rows.length === 0) {
        return res.status(404).json({ message: 'Paket wisata yang dipilih tidak ditemukan.' });
      }
      if (guestCount > pkgRes.rows[0].max_guests) {
        return res.status(400).json({
          message: `Maksimal peserta untuk paket ini adalah ${pkgRes.rows[0].max_guests} orang.`,
        });
      }
      unitPrice = pkgRes.rows[0].price;
      resolvedDestId = resolvedDestId || pkgRes.rows[0].destination_id;
    } else if (resolvedDestId) {
      const destRes = await query('SELECT id, price_estimate FROM destinations WHERE id = $1', [resolvedDestId]);
      if (destRes.rows.length === 0) {
        return res.status(404).json({ message: 'Destinasi tidak ditemukan.' });
      }
      unitPrice = destRes.rows[0].price_estimate;
    } else {
      return res.status(400).json({ message: 'Pilih paket wisata atau destinasi terlebih dahulu.' });
    }

    const totalPrice = unitPrice * guestCount;
    const bookingCode = generateBookingCode();

    const insertRes = await query(
      `INSERT INTO bookings (
        booking_code, package_id, destination_id, customer_name, customer_email,
        customer_phone, travel_date, guests, total_price, special_requests, status
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'confirmed')
      RETURNING *`,
      [
        bookingCode,
        resolvedPkgId,
        resolvedDestId,
        customer_name.trim(),
        customer_email.trim().toLowerCase(),
        customer_phone.trim(),
        travel_date,
        guestCount,
        totalPrice,
        (special_requests || '').trim(),
      ]
    );

    const detailRes = await query(
      `SELECT b.*, tp.title AS package_title, tp.duration_days, d.name AS destination_name, d.province
       FROM bookings b
       LEFT JOIN tour_packages tp ON tp.id = b.package_id
       LEFT JOIN destinations d ON d.id = b.destination_id
       WHERE b.id = $1`,
      [insertRes.rows[0].id]
    );

    res.status(201).json(detailRes.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Look up bookings by booking code or email
router.get('/bookings', async (req, res, next) => {
  try {
    const { code, email } = req.query;
    if (!code && !email) {
      return res.status(400).json({ message: 'Masukkan kode booking atau alamat email untuk mencari pesanan.' });
    }

    const conditions = [];
    const params = [];
    if (code && code.trim()) {
      params.push(code.trim().toUpperCase());
      conditions.push(`b.booking_code = $${params.length}`);
    }
    if (email && email.trim()) {
      params.push(email.trim().toLowerCase());
      conditions.push(`LOWER(b.customer_email) = $${params.length}`);
    }

    const result = await query(
      `SELECT b.*, tp.title AS package_title, tp.duration_days, tp.image_url AS package_image,
              d.name AS destination_name, d.province, d.slug AS destination_slug
       FROM bookings b
       LEFT JOIN tour_packages tp ON tp.id = b.package_id
       LEFT JOIN destinations d ON d.id = b.destination_id
       WHERE ${conditions.join(' AND ')}
       ORDER BY b.created_at DESC`,
      params
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// Cancel a booking
router.patch('/bookings/:code/cancel', async (req, res, next) => {
  try {
    const code = req.params.code.trim().toUpperCase();
    const result = await query(
      `UPDATE bookings SET status = 'cancelled' WHERE booking_code = $1 AND status != 'cancelled' RETURNING *`,
      [code]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Pesanan tidak ditemukan atau sudah dibatalkan.' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Articles / Travel Guides
router.get('/articles', async (req, res, next) => {
  try {
    const { category } = req.query;
    const params = [];
    let where = '';
    if (category && category !== 'Semua') {
      params.push(category);
      where = `WHERE category = $1`;
    }
    const result = await query(
      `SELECT * FROM articles ${where} ORDER BY published_at DESC`,
      params
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

router.get('/articles/:slug', async (req, res, next) => {
  try {
    const result = await query('SELECT * FROM articles WHERE slug = $1', [req.params.slug]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Artikel tidak ditemukan.' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
});

// Contact inquiry
router.post('/inquiries', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return res.status(400).json({ message: 'Semua kolom pesan wajib diisi.' });
    }
    const result = await query(
      `INSERT INTO inquiries (name, email, subject, message) VALUES ($1, $2, $3, $4) RETURNING *`,
      [name.trim(), email.trim().toLowerCase(), subject.trim(), message.trim()]
    );
    res.status(201).json({
      message: 'Terima kasih! Pesan Anda telah kami terima dan tim kami akan segera menghubungi Anda.',
      inquiry: result.rows[0],
    });
  } catch (err) {
    next(err);
  }
});

// Newsletter subscription
router.post('/newsletter', async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email?.trim() || !email.includes('@')) {
      return res.status(400).json({ message: 'Masukkan alamat email yang valid.' });
    }
    await query(
      `INSERT INTO newsletter_subscribers (email) VALUES ($1) ON CONFLICT (email) DO NOTHING`,
      [email.trim().toLowerCase()]
    );
    res.status(201).json({ message: 'Berhasil berlangganan info promo & destinasi terbaru!' });
  } catch (err) {
    next(err);
  }
});

export default router;
