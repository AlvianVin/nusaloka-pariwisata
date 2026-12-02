-- NusaLoka Pariwisata - PostgreSQL Database Schema

CREATE TABLE IF NOT EXISTS destinations (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(120) UNIQUE NOT NULL,
  name VARCHAR(160) NOT NULL,
  region VARCHAR(100) NOT NULL,
  province VARCHAR(100) NOT NULL,
  category VARCHAR(60) NOT NULL, -- 'Pantai & Laut', 'Gunung & Alam', 'Budaya & Sejarah', 'Danau & Dataran Tinggi'
  biome_type VARCHAR(40) NOT NULL DEFAULT 'archipelago', -- 'archipelago', 'volcano', 'temple', 'lake', 'coral'
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  price_estimate INTEGER NOT NULL,
  rating NUMERIC(2,1) NOT NULL DEFAULT 4.8,
  review_count INTEGER NOT NULL DEFAULT 0,
  best_time VARCHAR(120) NOT NULL,
  duration_suggestion VARCHAR(80) NOT NULL,
  latitude NUMERIC(9,6) NOT NULL,
  longitude NUMERIC(9,6) NOT NULL,
  image_url TEXT NOT NULL,
  gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  facilities JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS tour_packages (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(140) UNIQUE NOT NULL,
  destination_id INTEGER REFERENCES destinations(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  subtitle VARCHAR(255) NOT NULL,
  duration_days INTEGER NOT NULL,
  price INTEGER NOT NULL,
  original_price INTEGER,
  max_guests INTEGER NOT NULL DEFAULT 12,
  difficulty VARCHAR(40) NOT NULL DEFAULT 'Santai',
  rating NUMERIC(2,1) NOT NULL DEFAULT 4.9,
  image_url TEXT NOT NULL,
  inclusions JSONB NOT NULL DEFAULT '[]'::jsonb,
  exclusions JSONB NOT NULL DEFAULT '[]'::jsonb,
  itinerary JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_popular BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY,
  booking_code VARCHAR(24) UNIQUE NOT NULL,
  package_id INTEGER REFERENCES tour_packages(id) ON DELETE SET NULL,
  destination_id INTEGER REFERENCES destinations(id) ON DELETE SET NULL,
  customer_name VARCHAR(140) NOT NULL,
  customer_email VARCHAR(160) NOT NULL,
  customer_phone VARCHAR(40) NOT NULL,
  travel_date DATE NOT NULL,
  guests INTEGER NOT NULL CHECK (guests > 0 AND guests <= 30),
  total_price INTEGER NOT NULL,
  special_requests TEXT DEFAULT '',
  status VARCHAR(30) NOT NULL DEFAULT 'confirmed', -- 'confirmed', 'pending', 'cancelled'
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id SERIAL PRIMARY KEY,
  destination_id INTEGER NOT NULL REFERENCES destinations(id) ON DELETE CASCADE,
  author_name VARCHAR(120) NOT NULL,
  author_city VARCHAR(100) NOT NULL DEFAULT 'Indonesia',
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  visit_month VARCHAR(40) NOT NULL DEFAULT '2026',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS articles (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(160) UNIQUE NOT NULL,
  title VARCHAR(220) NOT NULL,
  category VARCHAR(60) NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  author_name VARCHAR(120) NOT NULL,
  read_time VARCHAR(30) NOT NULL DEFAULT '5 menit',
  image_url TEXT NOT NULL,
  published_at DATE NOT NULL DEFAULT CURRENT_DATE
);

CREATE TABLE IF NOT EXISTS inquiries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(140) NOT NULL,
  email VARCHAR(160) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id SERIAL PRIMARY KEY,
  email VARCHAR(160) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_destinations_category ON destinations(category);
CREATE INDEX IF NOT EXISTS idx_destinations_region ON destinations(region);
CREATE INDEX IF NOT EXISTS idx_bookings_code ON bookings(booking_code);
CREATE INDEX IF NOT EXISTS idx_bookings_email ON bookings(customer_email);
CREATE INDEX IF NOT EXISTS idx_reviews_destination ON reviews(destination_id);
