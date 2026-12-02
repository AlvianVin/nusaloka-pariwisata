-- Seed data for NusaLoka Pariwisata (idempotent via ON CONFLICT)

INSERT INTO destinations (
  slug, name, region, province, category, biome_type,
  short_description, description, price_estimate, rating, review_count,
  best_time, duration_suggestion, latitude, longitude, image_url,
  gallery, highlights, facilities, is_featured
) VALUES
(
  'raja-ampat',
  'Kepulauan Raja Ampat',
  'Papua',
  'Papua Barat Daya',
  'Pantai & Laut',
  'archipelago',
  'Surga gugusan pulau karst zamrud dan keanekaragaman hayati laut terkaya di dunia.',
  'Raja Ampat merupakan mahkota bahari Indonesia yang terdiri dari lebih dari 1.500 pulau kecil, gugusan karst ikonik di Piaynemo dan Wayag, serta terumbu karang yang menjadi rumah bagi 75% spesies koral dunia. Pengunjung dapat menyelam di Misool, menyusuri laguna biru toska, hingga menyaksikan burung Cenderawasih di pagi hari.',
  6500000, 4.9, 3,
  'Oktober – April', '4 Hari 3 Malam', -0.506000, 130.514000,
  '/images/raja-ampat.jpg',
  '["/images/raja-ampat.jpg", "/images/labuan-bajo.jpg"]'::jsonb,
  '["Puncak Panorama Piaynemo", "Snorkeling di Arborek & Yenbuba", "Laguna Bintang Teluk Kabui", "Pengamatan Cenderawasih di Waigeo"]'::jsonb,
  '["Homestay Tepi Laut", "Speedboat Charter", "Peralatan Selam & Snorkel", "Pemandu Lokal Tersertifikasi"]'::jsonb,
  TRUE
),
(
  'gunung-bromo',
  'Taman Nasional Bromo Tengger Semeru',
  'Jawa',
  'Jawa Timur',
  'Gunung & Alam',
  'volcano',
  'Lautan pasir vulkanik magis dengan siluet matahari terbit terbaik di Pulau Jawa.',
  'Kawasan kaldera Tengger menawarkan pemandangan dramatis kawah Gunung Bromo yang mengepul di tengah lautan pasir luas, dikelilingi Bukit Teletubbies yang hijau serta Puncak Penanjakan. Wisatawan dapat menaiki jeep 4x4 menjelajahi sabana dan mendaki tangga menuju bibir kawah.',
  1450000, 4.9, 2,
  'Mei – September', '2 Hari 1 Malam', -7.942493, 112.953012,
  '/images/bromo.jpg',
  '["/images/bromo.jpg", "/images/toba.jpg"]'::jsonb,
  '["Sunrise dari Bukit Kingkong & Penanjakan", "Eksplorasi Lautan Pasir Berbisik", "Trekking Bibir Kawah Bromo", "Sabana Lembah Watangan"]'::jsonb,
  '["Jeep 4x4 Hardtop", "Penginapan Hangat di Cemoro Lawang", "Penyewaan Jaket & Perlengkapan", "Pemandu Gunung Lokal"]'::jsonb,
  TRUE
),
(
  'ubud-nusa-penida',
  'Ubud & Nusa Penida, Bali',
  'Bali & Nusa Tenggara',
  'Bali',
  'Pantai & Laut',
  'archipelago',
  'Perpaduan ketenangan sawah terasering seni Ubud dan tebing samudra megah Nusa Penida.',
  'Nikmati dua sisi terbaik Pulau Dewata: pagi hari di tengah hijau sawah terasering Tegallalang, pura suci Tirta Empul, dan galeri seni Ubud, lalu berlayar menyeberang ke Nusa Penida untuk menyaksikan tebing ikonik Pantai Kelingking serta berenang bersama pari manta di Manta Bay.',
  2950000, 4.8, 2,
  'April – Oktober', '4 Hari 3 Malam', -8.506900, 115.262500,
  '/images/bali.jpg',
  '["/images/bali.jpg", "/images/raja-ampat.jpg"]'::jsonb,
  '["Terasering Sawah Tegallalang", "Tebing Kelingking & Broken Beach", "Snorkeling Manta Point", "Pertunjukan Tari Kecak Senja"]'::jsonb,
  '["Resort Butik Tropis", "Fast Boat PP Sanur–Penida", "Transportasi Privat AC", "Kuliner Khas Bali Halal & Non-Halal"]'::jsonb,
  TRUE
),
(
  'labuan-bajo-komodo',
  'Labuan Bajo & Taman Nasional Komodo',
  'Bali & Nusa Tenggara',
  'Nusa Tenggara Timur',
  'Pantai & Laut',
  'coral',
  'Berlayar dengan kapal phinisi menyusuri Pulau Padar, Pink Beach, dan habitat asli Komodo.',
  'Labuan Bajo adalah gerbang menuju keajaiban purba Taman Nasional Komodo. Rasakan pengalaman live-on-board kapal phinisi mewah atau klasik, mendaki puncak Pulau Padar saat fajar, bersantai di pasir merah muda Pink Beach, dan berjumpa langsung dengan komodo bersama ranger profesional.',
  4200000, 4.9, 2,
  'April – November', '3 Hari 2 Malam', -8.496400, 119.887700,
  '/images/labuan-bajo.jpg',
  '["/images/labuan-bajo.jpg", "/images/bali.jpg"]'::jsonb,
  '["Trekking Fajar Pulau Padar", "Pasir Merah Muda Pink Beach", "Pulau Rinca & Komodo Ranger Tour", "Sunset Kalong Island"]'::jsonb,
  '["Kapal Phinisi Kabin AC", "Dokumentasi Drone & Underwater", "Makan 3x Sehari di Kapal", "Peralatan Snorkeling"]'::jsonb,
  TRUE
),
(
  'yogyakarta-borobudur',
  'Yogyakarta & Candi Borobudur',
  'Jawa',
  'DI Yogyakarta & Jawa Tengah',
  'Budaya & Sejarah',
  'temple',
  'Jantung warisan budaya Jawa dengan kemegahan candi Buddha terbesar di dunia dan keraton bersejarah.',
  'Jelajahi kekayaan sejarah Nusantara mulai dari matahari terbit menghadap stupa Candi Borobudur, kemegahan Candi Prambanan, hingga suasana hangat Malioboro, Keraton Yogyakarta, serta petualangan tubing Gua Pindul dan jip lava Merapi.',
  1850000, 4.8, 1,
  'Sepanjang Tahun', '3 Hari 2 Malam', -7.607874, 110.203751,
  '/images/yogyakarta.jpg',
  '["/images/yogyakarta.jpg", "/images/bromo.jpg"]'::jsonb,
  '["Eksplorasi Stupa Candi Borobudur", "Kompleks Candi Prambanan & Ramayana Ballet", "Wisata Sejarah Keraton & Taman Sari", "Workshop Batik Tradisional"]'::jsonb,
  '["Hotel Heritage Bintang 4", "Tiket Masuk Terusan Candi", "Mobil Privat & Driver Ramah", "Pemandu Sejarah Budaya"]'::jsonb,
  TRUE
),
(
  'danau-toba-samosir',
  'Danau Toba & Pulau Samosir',
  'Sumatera',
  'Sumatera Utara',
  'Danau & Dataran Tinggi',
  'lake',
  'Danau kaldera vulkanik terbesar di dunia dengan budaya Batak yang hangat di Pulau Samosir.',
  'Terbentuk dari letusan supervulkan ribuan tahun lalu, Danau Toba menghadirkan hamparan air biru tenang dikelilingi perbukitan hijau Bukit Holbung dan air terjun Sipiso-piso. Di Pulau Samosir, wisatawan dapat mengenal rumah adat Bolon, tarian Sigale-gale, dan kopi lintong asli.',
  2100000, 4.7, 1,
  'Mei – September', '3 Hari 2 Malam', 2.611400, 98.828600,
  '/images/toba.jpg',
  '["/images/toba.jpg", "/images/yogyakarta.jpg"]'::jsonb,
  '["Panorama Bukit Holbung & Sibea-bea", "Desa Adat Tomok & Ambarita", "Air Terjun Sipiso-piso", "Wisata Kopi & Tenun Ulos"]'::jsonb,
  '["Resort Tepi Danau", "Ferry Penyeberangan Samosir", "Transportasi Privat", "Kuliner Khas Toba"]'::jsonb,
  TRUE
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO tour_packages (
  slug, destination_id, title, subtitle, duration_days, price, original_price,
  max_guests, difficulty, rating, image_url, inclusions, exclusions, itinerary, is_popular
) VALUES
(
  'raja-ampat-piaynemo-explorer-4d3m',
  (SELECT id FROM destinations WHERE slug = 'raja-ampat'),
  'Raja Ampat Piaynemo & Lagoon Explorer 4H3M',
  'Island hopping eksklusif ke Piaynemo, Teluk Kabui, dan spot snorkeling terbaik',
  4, 6850000, 7600000, 10, 'Santai', 4.9,
  '/images/raja-ampat.jpg',
  '["Resort/Homestay tepi laut 3 malam", "Speedboat charter selama tur", "Makan pagi, siang, malam & air mineral", "Tiket masuk kawasan konservasi & PIN", "Peralatan snorkeling & pelampung", "Dokumentasi foto & video drone"]'::jsonb,
  '["Tiket pesawat PP menuju Sorong", "Asuransi perjalanan pribadi", "Pengeluaran pribadi & tips"]'::jsonb,
  '[{"day":1,"title":"Tiba di Sorong & Menuju Waisai","desc":"Penjemputan di Bandara Domine Eduard Osok, penyeberangan kapal cepat ke Waisai, check-in resort dan sunset di tepi pantai."},{"day":2,"title":"Piaynemo, Teluk Bintang & Arborek","desc":"Mendaki gardu pandang Piaynemo, foto di Teluk Bintang, makan siang di Desa Wisata Arborek, dan snorkeling bersama ikan karang."},{"day":3,"title":"Pasir Timbul & Kali Biru Warsambin","desc":"Bermain di hamparan pasir putih tengah laut saat surut dan berenang di kejernihan air Kali Biru."},{"day":4,"title":"Belanja Oleh-Oleh & Kembali ke Sorong","desc":"Sarapan santai, penyeberangan kembali ke Sorong, dan pengantaran ke bandara."}]'::jsonb,
  TRUE
),
(
  'bromo-midnight-sunrise-adventure-2d1m',
  (SELECT id FROM destinations WHERE slug = 'gunung-bromo'),
  'Bromo Sunrise & Lautan Pasir Jeep Adventure 2H1M',
  'Paket praktis dari Malang atau Surabaya lengkap dengan Jeep 4x4 dan penginapan hangat',
  2, 1450000, 1750000, 12, 'Menengah', 4.9,
  '/images/bromo.jpg',
  '["Transportasi AC PP Malang/Surabaya", "Jeep Hardtop 4x4 eksplorasi 4 spot", "Penginapan 1 malam dekat kawasan Bromo", "Tiket masuk TNBTS domestik", "Sarapan & kopi hangat di puncak"]'::jsonb,
  '["Sewa kuda menuju kaki kawah", "Makan siang & makan malam pribadi", "Jaket tebal (bisa sewa di lokasi)"]'::jsonb,
  '[{"day":1,"title":"Penjemputan & Check-in Cemoro Lawang","desc":"Berangkat siang dari Malang/Surabaya menuju kawasan Bromo, menikmati suasana desa pegunungan Tengger."},{"day":2,"title":"Golden Sunrise & Kawah Bromo","desc":"Pukul 03.00 naik Jeep menuju Bukit Kingkong/Penanjakan, dilanjutkan ke Kawah Bromo, Pasir Berbisik, dan Bukit Teletubbies."}]'::jsonb,
  TRUE
),
(
  'labuan-bajo-phinisi-sailing-3d2m',
  (SELECT id FROM destinations WHERE slug = 'labuan-bajo-komodo'),
  'Sailing Komodo Kapal Phinisi Kabin AC 3H2M',
  'Menginap di atas kapal phinisi menyusuri Padar, Pink Beach, Taka Makassar & Manta Point',
  3, 4250000, 4800000, 14, 'Santai', 4.9,
  '/images/labuan-bajo.jpg',
  '["Live on board kapal phinisi 3H2M kabin AC", "Makan 7x di kapal + kopi, teh, camilan sore", "Antar-jemput Bandara Komodo", "Alat snorkeling & dokumentasi underwater/drone", "Pemandu wisata & kru berpengalaman"]'::jsonb,
  '["Tiket masuk Taman Nasional Komodo", "Tiket pesawat PP ke Labuan Bajo", "Kebutuhan pribadi"]'::jsonb,
  '[{"day":1,"title":"Pulau Kelor, Manjarite & Kalong","desc":"Penjemputan bandara, berlayar menuju Pulau Kelor untuk trekking ringan, snorkeling di Manjarite, dan sunset di Pulau Kalong."},{"day":2,"title":"Pulau Padar, Pink Beach & Pulau Komodo","desc":"Fajar di puncak Pulau Padar, bersantai di Pink Beach, trekking melihat Komodo, dan snorkeling di Manta Point serta Taka Makassar."},{"day":3,"title":"Pulau Kanawa & Kembali ke Bajo","desc":"Snorkeling pagi di Pulau Kanawa yang jernih, berlayar kembali ke pelabuhan Labuan Bajo, dan transfer bandara."}]'::jsonb,
  TRUE
),
(
  'bali-ubud-nusa-penida-escape-4d3m',
  (SELECT id FROM destinations WHERE slug = 'ubud-nusa-penida'),
  'Bali Ubud Culture & Nusa Penida Cliff Escape 4H3M',
  'Kombinasi healing di Ubud dan petualangan pantai eksotis Nusa Penida',
  4, 2950000, 3400000, 10, 'Santai', 4.8,
  '/images/bali.jpg',
  '["Hotel butik 3 malam di Ubud & Sanur", "Fast boat PP Sanur – Nusa Penida", "Tur mobil privat di Bali & Nusa Penida", "Tiket masuk objek wisata & Tari Kecak", "Sarapan harian & 2x makan siang"]'::jsonb,
  '["Tiket pesawat PP ke Denpasar", "Pengeluaran pribadi"]'::jsonb,
  '[{"day":1,"title":"Tiba di Bali & Suasana Seni Ubud","desc":"Penjemputan bandara, menuju Ubud, mengunjungi Monkey Forest atau pasar seni, dan makan malam santai."},{"day":2,"title":"Tegallalang, Kintamani & Tirta Empul","desc":"Menikmati pagi di sawah terasering Tegallalang, kopi luwak, panorama Gunung Batur, dan sumber air suci Tirta Empul."},{"day":3,"title":"Day Trip Nusa Penida Barat","desc":"Menyeberang pagi dengan fast boat ke Kelingking Beach, Broken Beach, Angel Billabong, dan Crystal Bay."},{"day":4,"title":"Belanja Oleh-Oleh & Kepulangan","desc":"Waktu bebas membeli oleh-oleh khas Bali sebelum pengantaran ke Bandara Ngurah Rai."}]'::jsonb,
  TRUE
),
(
  'jogja-heritage-borobudur-3d2m',
  (SELECT id FROM destinations WHERE slug = 'yogyakarta-borobudur'),
  'Yogyakarta Royal Heritage & Borobudur 3H2M',
  'Wisata sejarah, seni membatik, kuliner legendaris, dan pesona candi megah',
  3, 1850000, 2150000, 15, 'Santai', 4.8,
  '/images/yogyakarta.jpg',
  '["Hotel bintang 4 strategis 2 malam", "Transportasi privat AC + BBM + driver", "Tiket Candi Borobudur (naik struktur) & Prambanan", "Workshop batik & kunjungan Keraton"]'::jsonb,
  '["Tiket kereta/pesawat ke Yogyakarta", "Makan malam pribadi di Malioboro"]'::jsonb,
  '[{"day":1,"title":"Keraton, Taman Sari & Malioboro","desc":"Penjemputan di stasiun/bandara, wisata sejarah Keraton Yogyakarta, Taman Sari, dan menikmati malam di Malioboro."},{"day":2,"title":"Borobudur, Workshop Batik & Prambanan","desc":"Mengunjungi kemegahan Candi Borobudur di pagi hari, belajar membatik, lalu menikmati senja di Candi Prambanan."},{"day":3,"title":"Kuliner Gudeg & Kepulangan","desc":"Belanja bakpia hangat, mencicipi gudeg legendaris, lalu pengantaran pulang."}]'::jsonb,
  FALSE
),
(
  'toba-samosir-highland-retreat-3d2m',
  (SELECT id FROM destinations WHERE slug = 'danau-toba-samosir'),
  'Danau Toba & Budaya Samosir Retreat 3H2M',
  'Menyusuri kaldera megah, bukit sabana Holbung, dan desa adat Pulau Samosir',
  3, 2100000, 2450000, 12, 'Santai', 4.7,
  '/images/toba.jpg',
  '["Resort tepi Danau Toba 2 malam", "Transportasi privat dari Bandara Silangit/Kualanamu", "Tiket ferry penyeberangan Samosir", "Tiket wisata Bukit Holbung, Sipiso-piso & Desa Tomok"]'::jsonb,
  '["Tiket pesawat PP", "Makan malam pribadi"]'::jsonb,
  '[{"day":1,"title":"Bandara Silangit – Bukit Sibea-bea – Samosir","desc":"Penjemputan bandara, berhenti di patung & jalan berkelok Sibea-bea, lalu menyeberang ke Pulau Samosir."},{"day":2,"title":"Desa Adat Tomok, Ambarita & Bukit Holbung","desc":"Mengenal sejarah Raja Sidabutar, pertunjukan Sigale-gale, dan menikmati panorama 360 derajat di Bukit Holbung."},{"day":3,"title":"Air Terjun Sipiso-piso & Kembali","desc":"Menyaksikan air terjun setinggi 120 meter di tepi utara Toba sebelum kembali ke bandara."}]'::jsonb,
  FALSE
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO reviews (destination_id, author_name, author_city, rating, comment, visit_month)
SELECT d.id, v.author_name, v.author_city, v.rating, v.comment, v.visit_month
FROM (VALUES
  ('raja-ampat', 'Nadia Pratama', 'Jakarta', 5, 'Pemandangan dari puncak Piaynemo benar-benar seperti lukisan hidup. Airnya jernih sekali dan pemandu lokal sangat ramah!', 'Oktober 2026'),
  ('raja-ampat', 'Dimas Wicaksono', 'Bandung', 5, 'Snorkeling di Yenbuba bikin takjub, terumbu karangnya masih sangat terjaga. Wajib masuk bucket list minimal sekali seumur hidup.', 'September 2026'),
  ('raja-ampat', 'Sinta Dewi', 'Surabaya', 5, 'Pengalaman homestay tepi lautnya autentik dan nyaman, malam hari bisa melihat bintang bertaburan tanpa polusi cahaya.', 'Agustus 2026'),
  ('gunung-bromo', 'Raka Nugraha', 'Semarang', 5, 'Sunrise dari Bukit Kingkong luar biasa! Driver jeep sangat sigap mencari spot foto terbaik tanpa terburu-buru.', 'Juli 2026'),
  ('gunung-bromo', 'Melati Putri', 'Tangerang', 5, 'Udara dinginnya sepadan dengan pemandangan lautan pasir dan kepulan asap kawah Bromo. Sangat terorganisir.', 'Agustus 2026'),
  ('ubud-nusa-penida', 'Andi Saputra', 'Medan', 5, 'Kombinasi Ubud yang tenang dan Nusa Penida yang dramatis sangat pas untuk liburan 4 hari.', 'September 2026'),
  ('ubud-nusa-penida', 'Clara Wijaya', 'Jakarta', 4, 'Kelingking Beach megah sekali. Disarankan pakai alas kaki nyaman jika ingin turun ke bawah.', 'Juni 2026'),
  ('labuan-bajo-komodo', 'Fajar Ramadhan', 'Yogyakarta', 5, 'Menginap di kapal phinisi selama 3 hari adalah liburan terbaik tahun ini. Melihat Padar saat fajar tidak terlupakan!', 'Agustus 2026'),
  ('labuan-bajo-komodo', 'Tari Kusuma', 'Bekasi', 5, 'Pink Beach beneran berwarna pink lembut dan ikan-ikan di Manjarite sangat jinak.', 'September 2026'),
  ('yogyakarta-borobudur', 'Budi Santoso', 'Palembang', 5, 'Jogja selalu bikin rindu. Naik ke struktur Candi Borobudur dengan pemandu sejarah membuat pengalaman jauh lebih bermakna.', 'Oktober 2026'),
  ('danau-toba-samosir', 'Grace Simanjuntak', 'Batam', 5, 'Bukit Holbung dan kopi di tepi Danau Toba memberikan ketenangan luar biasa. Penduduk Samosir sangat hangat.', 'Juli 2026')
) AS v(slug, author_name, author_city, rating, comment, visit_month)
JOIN destinations d ON d.slug = v.slug
WHERE NOT EXISTS (
  SELECT 1 FROM reviews r WHERE r.destination_id = d.id AND r.author_name = v.author_name
);

INSERT INTO articles (slug, title, category, excerpt, content, author_name, read_time, image_url, published_at) VALUES
(
  'panduan-lengkap-berlayar-phinisi-labuan-bajo',
  'Panduan Lengkap Berlayar Kapal Phinisi di Labuan Bajo untuk Pemula',
  'Tips Perjalanan',
  'Mulai dari memilih musim terbaik, perlengkapan wajib bawa, hingga etika menjaga ekosistem Taman Nasional Komodo.',
  'Berlayar dengan kapal phinisi di perairan Taman Nasional Komodo adalah salah satu pengalaman wisata bahari paling ikonik di Asia Tenggara. Agar perjalanan Anda berjalan mulus, waktu terbaik berkunjung adalah April hingga November saat langit cerah dan ombak relatif tenang.\n\nPertama, pilih jenis kapal sesuai kebutuhan: open trip cocok untuk pelancong solo atau pasangan yang ingin bertemu teman baru, sedangkan private charter ideal untuk keluarga atau rombongan. Pastikan kapal memiliki izin layar resmi dan peralatan keselamatan lengkap.\n\nKedua, siapkan perlengkapan ramah lingkungan seperti sunblock reef-safe agar tidak merusak terumbu karang di Pink Beach maupun Taka Makassar. Bawa juga sepatu trekking ringan untuk mendaki Pulau Padar saat fajar.\n\nTerakhir, selalu ikuti arahan ranger saat bertemu satwa Komodo di Pulau Rinca atau Pulau Komodo, jaga jarak aman, dan jangan meninggalkan sampah plastik di pulau mana pun.',
  'Rania Larasati',
  '5 menit',
  '/images/labuan-bajo.jpg',
  '2026-10-15'
),
(
  'waktu-terbaik-menjelajahi-raja-ampat-dan-tips-hemat',
  'Waktu Terbaik Menjelajahi Raja Ampat & Cara Merencanakan Anggaran Cerdas',
  'Destinasi',
  'Mengenal musim angin teduh di Papua Barat Daya serta strategi membagi biaya transportasi laut agar tetap ramah kantong.',
  'Banyak wisatawan mengira Raja Ampat hanya bisa dinikmati dengan anggaran sangat besar. Padahal, dengan perencanaan matang bersama rombongan kecil 4–6 orang, biaya sewa speedboat dapat dibagi rata sehingga jauh lebih ekonomis.\n\nMusim paling bersahabat adalah Oktober hingga April ketika angin selatan mereda dan jarak pandang bawah laut mencapai 20–30 meter. Hindari memesan penerbangan mepet dengan jadwal kapal penyeberangan Sorong–Waisai yang biasanya berangkat pukul 09.00 dan 14.00 WIT.\n\nMenginap di homestay yang dikelola masyarakat lokal di Pulau Arborek, Yenbuba, atau Kri bukan hanya lebih terjangkau, tetapi juga mendukung ekonomi warga setempat secara langsung sambil mencicipi masakan laut segar setiap hari.',
  'Bagas Mahendra',
  '6 menit',
  '/images/raja-ampat.jpg',
  '2026-11-02'
),
(
  'etika-wisata-budaya-di-bali-dan-yogyakarta',
  'Etika Wisata Budaya: Menghormati Adat di Pura Bali dan Kawasan Candi Jawa',
  'Budaya & Adat',
  'Hal-hal sederhana yang membuat perjalanan Anda lebih bermakna sekaligus menghormati tradisi masyarakat setempat.',
  'Indonesia kaya akan situs suci dan warisan budaya yang masih hidup hingga kini. Saat mengunjungi pura di Bali atau kompleks candi di Jawa Tengah dan Yogyakarta, mengenakan pakaian sopan yang menutup bahu dan lutut merupakan bentuk penghormatan dasar.\n\nDi Bali, pengunjung wajib mengenakan kain kamen dan selendang sebelum memasuki area pura. Hindari berjalan di depan umat yang sedang bersembahyang atau menggunakan flash kamera terlalu dekat.\n\nDi Candi Borobudur dan Prambanan, alas kaki khusus (upanat) disediakan untuk melindungi struktur batu andesit kuno dari keausan. Jangan memanjat stupa atau menyentuh relief secara berlebihan agar warisan dunia ini tetap lestari untuk generasi mendatang.',
  'Sekar Ayuningtyas',
  '4 menit',
  '/images/yogyakarta.jpg',
  '2026-11-18'
),
(
  'persiapan-mendaki-dan-sunrise-gunung-bromo',
  'Checklist Persiapan Sunrise di Gunung Bromo: Jangan Sampai Kedinginan!',
  'Petualangan',
  'Suhu dini hari di Penanjakan bisa turun hingga 5 derajat Celsius. Simak perlengkapan wajib agar tetap nyaman.',
  'Pesona matahari terbit di Gunung Bromo memang tiada duanya, tetapi banyak wisatawan pemula terkejut oleh dinginnya angin pegunungan Tengger sekitar pukul 03.30 WIB.\n\nGunakan sistem berpakaian berlapis (layering): kaos berbahan breathable di dalam, jaket fleece di tengah, dan windbreaker tahan angin di luar. Tambahkan kupluk, sarung tangan, serta masker atau buff karena debu lautan pasir bisa beterbangan saat angin kencang.\n\nJangan lupa membawa senter kecil atau headlamp, uang tunai secukupnya untuk membeli kopi atau bakso hangat di warung puncak, serta powerbank karena suhu dingin membuat baterai ponsel lebih cepat berkurang.',
  'Arif Setiawan',
  '4 menit',
  '/images/bromo.jpg',
  '2026-11-25'
)
ON CONFLICT (slug) DO NOTHING;
