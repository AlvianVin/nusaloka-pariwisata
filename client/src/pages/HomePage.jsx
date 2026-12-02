import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  ShieldCheck,
  Sparkles,
  Headphones,
  ArrowRight,
  Compass,
  BookOpen,
} from 'lucide-react';
import { api } from '../lib/api';
import ArchipelagoGlobe3D from '../components/three/ArchipelagoGlobe3D';
import DestinationCard from '../components/DestinationCard';
import PackageCard from '../components/PackageCard';

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [destinations, setDestinations] = useState([]);
  const [packages, setPackages] = useState([]);
  const [articles, setArticles] = useState([]);
  const [stats, setStats] = useState({
    destinations_count: 6,
    packages_count: 6,
    reviews_count: 11,
    active_bookings_count: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([
      api.getDestinations({ featured: 'true' }),
      api.getPackages({ popular: 'true' }),
      api.getArticles(),
      api.getStats(),
    ]).then(([destRes, pkgRes, artRes, statsRes]) => {
      if (destRes.status === 'fulfilled') setDestinations(destRes.value);
      if (pkgRes.status === 'fulfilled') setPackages(pkgRes.value.slice(0, 3));
      if (artRes.status === 'fulfilled') setArticles(artRes.value.slice(0, 3));
      if (statsRes.status === 'fulfilled') setStats(statsRes.value);
      setLoading(false);
    });
  }, []);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (category !== 'Semua') params.set('category', category);
    navigate(`/destinasi?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero Section with Interactive Three.js Globe */}
      <section className="hero-gradient text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold text-teal-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Eksplorasi Wisata Nusantara Interaktif 3D</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight">
                Temukan Keajaiban{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-teal-300">
                  Nusantara
                </span>{' '}
                di Setiap Pulau
              </h1>

              <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-xl">
                Dari puncak kawah Bromo hingga laguna zamrud Raja Ampat. Rencanakan liburan impian, jelajahi pratinjau 3D, dan pesan paket wisata terkurasi dalam satu platform.
              </p>

              {/* Quick Search Bar */}
              <form
                onSubmit={handleQuickSearch}
                className="p-2 rounded-2xl bg-white/95 shadow-2xl flex flex-col sm:flex-row gap-2 text-slate-900"
              >
                <div className="flex items-center gap-2.5 px-3 py-2 flex-1">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari Raja Ampat, Bromo, Bali..."
                    className="w-full bg-transparent text-sm focus:outline-none placeholder:text-slate-400"
                  />
                </div>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-sand-100 text-sm font-medium text-slate-700 focus:outline-none"
                >
                  <option value="Semua">Semua Kategori</option>
                  <option value="Pantai & Laut">Pantai & Laut</option>
                  <option value="Gunung & Alam">Gunung & Alam</option>
                  <option value="Budaya & Sejarah">Budaya & Sejarah</option>
                  <option value="Danau & Dataran Tinggi">Danau & Dataran Tinggi</option>
                </select>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-sm font-semibold transition shrink-0"
                >
                  Cari Wisata
                </button>
              </form>

              {/* Quick Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-2 max-w-md">
                <div>
                  <div className="text-2xl font-bold text-white">{stats.destinations_count}+</div>
                  <div className="text-xs text-teal-200/80">Destinasi Ikonik</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{stats.packages_count}+</div>
                  <div className="text-xs text-teal-200/80">Paket Terkurasi</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">4.8★</div>
                  <div className="text-xs text-teal-200/80">{stats.reviews_count} Ulasan Asli</div>
                </div>
              </div>
            </div>

            {/* Interactive Three.js Globe */}
            <div className="lg:col-span-6">
              <ArchipelagoGlobe3D destinations={destinations} />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest font-bold text-coral-500">
              Pilihan Editor
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              Destinasi Populer Nusantara
            </h2>
          </div>
          <Link
            to="/destinasi"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-700 hover:text-ocean-800"
          >
            <span>Lihat Semua Destinasi</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-96 rounded-3xl bg-sand-200/60 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.slice(0, 6).map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        )}
      </section>

      {/* Value Propositions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="rounded-3xl bg-white border border-sand-200 p-8 sm:p-12 shadow-sm">
          <div className="max-w-2xl mb-10">
            <span className="text-xs uppercase tracking-widest font-bold text-ocean-700">
              Mengapa NusaLoka
            </span>
            <h2 className="font-serif text-3xl font-bold text-slate-900 mt-1">
              Liburan Tanpa Ribet, Pengalaman Lebih Bermakna
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-teal-50 text-ocean-700 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">Pratinjau 3D Sebelum Berangkat</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Kenali kontur alam, kepulauan, gunung, dan lokasi destinasi lewat visualisasi 3D interaktif sebelum memesan.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-orange-50 text-coral-500 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">Harga Transparan & Mitra Lokal</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Seluruh paket bekerja sama langsung dengan pemandu lokal bersertifikat tanpa biaya tersembunyi.
              </p>
            </div>
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Headphones className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">Dukungan Perjalanan 24/7</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Kode booking instan, pelacakan pesanan mudah, serta konsultasi rute fleksibel sesuai jadwal Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Tour Packages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest font-bold text-coral-500">
              Siap Berangkat
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
              Paket Wisata Terlaris
            </h2>
          </div>
          <Link
            to="/paket"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-700 hover:text-ocean-800"
          >
            <span>Semua Paket Wisata</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* Travel Guides / Articles */}
      {articles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs uppercase tracking-widest font-bold text-ocean-700">
                Jurnal Perjalanan
              </span>
              <h2 className="font-serif text-3xl font-bold text-slate-900 mt-1">
                Panduan & Tips Wisata Terbaru
              </h2>
            </div>
            <Link
              to="/artikel"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-700 hover:text-ocean-800"
            >
              <span>Baca Semua Panduan</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Link
                key={article.id}
                to={`/artikel/${article.slug}`}
                className="group rounded-3xl bg-white border border-sand-200 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-sand-100">
                  <img
                    src={article.image_url}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-ocean-700 font-semibold mb-2">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{article.category}</span>
                    <span className="text-slate-400">· {article.read_time}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 group-hover:text-ocean-700 transition leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2 flex-1">{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="rounded-3xl bg-gradient-to-r from-ocean-800 to-ocean-700 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl text-center lg:text-left">
            <h2 className="font-serif text-3xl font-bold">Siap Merencanakan Petualangan Berikutnya?</h2>
            <p className="text-teal-100 text-sm sm:text-base">
              Konsultasikan rencana liburan keluarga, honeymoon, atau rombongan kantor bersama konsultan wisata kami.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/booking"
              className="px-6 py-3 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-semibold text-sm shadow transition"
            >
              Pesan Paket Sekarang
            </Link>
            <Link
              to="/kontak"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition"
            >
              Konsultasi Gratis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
