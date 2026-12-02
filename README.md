# NusaLoka — Website Pariwisata Modern Nusantara

Platform wisata full-stack interaktif yang dibangun menggunakan **React + Vite + Tailwind CSS**, **Three.js**, **Node.js + Express**, dan **PostgreSQL**.

## Fitur Utama & Halaman

- **Beranda (`/`)**: Hero dengan **Globe & Kepulauan Nusantara 3D Interaktif (Three.js)** beserta pin destinasi yang dapat diklik, pencarian cepat, destinasi pilihan, paket terlaris, dan artikel panduan.
- **Direktori Destinasi (`/destinasi`)**: Filter berdasarkan kategori, wilayah pulau, kata kunci, dan pengurutan rating/harga.
- **Detail Destinasi (`/destinasi/:slug`)**: Dilengkapi **Diorama Topografi 3D (Three.js)** sesuai bioma masing-masing destinasi (`archipelago`, `volcano`, `temple`, `lake`, `coral`), daftar fasilitas, paket terkait, serta ulasan wisatawan + form kirim ulasan (tersimpan di PostgreSQL).
- **Paket Wisata & Detail (`/paket`, `/paket/:slug`)**: Filter anggaran maksimal, rincian itinerary per hari, serta daftar fasilitas termasuk/tidak termasuk.
- **Pemesanan Online (`/booking`)**: Form reservasi paket atau trip custom dengan kalkulasi biaya otomatis dan penerbitan kode booking instan (`NLS-XXXXXX`).
- **Cek Status Pesanan (`/pesanan`)**: Pelacakan e-tiket via kode booking atau email serta pembatalan pesanan.
- **Rencana Perjalanan / Wishlist (`/rencana`)**: Simpan destinasi favorit, tulis catatan trip, dan hitung total estimasi anggaran.
- **Panduan & Artikel (`/artikel`, `/artikel/:slug`)**: Tips perjalanan, budaya lokal, dan panduan persiapan wisata.
- **Tentang & Kontak (`/tentang`, `/kontak`)**: Profil platform, FAQ interaktif, dan form konsultasi yang tersimpan di PostgreSQL.

## Struktur Proyek

```
pariwisata/
├── docker-compose.yml        # Container PostgreSQL 16 + auto-init schema & seed
├── package.json              # Skrip orkestrasi root
├── server/                   # Backend Node.js + Express + pg
│   ├── db/
│   │   ├── schema.sql        # Skema tabel PostgreSQL
│   │   ├── seed.sql          # Data awal destinasi, paket, ulasan, artikel
│   │   ├── index.js          # Pool koneksi PostgreSQL
│   │   └── init.js           # Skrip inisialisasi DB
│   ├── routes/api.js         # REST API endpoints
│   └── index.js              # Entry point Express
└── client/                   # Frontend React + Vite + Three.js + Tailwind
    ├── public/images/        # Aset gambar destinasi lokal
    └── src/
        ├── components/       # Navbar, Footer, Cards, Three.js 3D scenes
        ├── context/          # Wishlist / Rencana Perjalanan context
        ├── lib/api.js        # Client API & formatter Rupiah/Tanggal
        └── pages/            # Semua halaman pariwisata
```

## Cara Menjalankan

### 1. Database PostgreSQL Lokal
PostgreSQL 16 lokal sudah terpasang di `D:\postgresql` dengan direktori data `D:\postgresql\data` (database `nusaloka_pariwisata` sudah dibuat dan diisi data awal).
Saat menjalankan `npm run dev`, skrip otomatis menyalakan PostgreSQL lokal jika port `5432` belum aktif. Anda juga dapat mengelolanya secara manual:
```bash
npm run db:start
npm run db:stop
```
*(Alternatif: gunakan `docker compose up -d` jika memakai Docker Desktop, atau atur `DATABASE_URL` di `server/.env` lalu jalankan `npm run db:init`.)*

### 2. Install Dependensi
```bash
npm run install:all
```

### 3. Jalankan Backend & Frontend
Dari folder root, jalankan keduanya sekaligus:
```bash
npm run dev
```
Atau buka dua terminal secara terpisah:
```bash
# Terminal 1 — Backend Node.js (port 5000)
npm run dev:server

# Terminal 2 — Frontend React + Vite (port 5173)
npm run dev:client
```
Akses website di `http://localhost:5173`.
