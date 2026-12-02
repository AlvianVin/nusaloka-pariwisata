import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import { api } from '../lib/api';
import DestinationCard from '../components/DestinationCard';

const CATEGORIES = [
  'Semua',
  'Pantai & Laut',
  'Gunung & Alam',
  'Budaya & Sejarah',
  'Danau & Dataran Tinggi',
];

const REGIONS = ['Semua', 'Papua', 'Jawa', 'Bali & Nusa Tenggara', 'Sumatera'];

export default function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'Semua');
  const [region, setRegion] = useState(searchParams.get('region') || 'Semua');
  const [sort, setSort] = useState('rating');
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .getDestinations({ q, category, region, sort })
      .then((data) => setDestinations(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [q, category, region, sort]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'Semua') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="max-w-2xl mb-8">
        <span className="text-xs uppercase tracking-widest font-bold text-coral-500">
          Direktori Wisata
        </span>
        <h1 className="font-serif text-4xl font-bold text-slate-900 mt-1">
          Jelajahi Destinasi Indonesia
        </h1>
        <p className="text-slate-600 mt-2">
          Temukan tempat wisata alam, bahari, dan budaya lengkap dengan pratinjau diorama 3D serta ulasan wisatawan.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-3xl bg-white border border-sand-200 p-4 sm:p-5 mb-8 space-y-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-200">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari nama destinasi atau provinsi..."
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </div>

          <div className="md:col-span-3 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-sand-50 border border-sand-200">
            <MapPin className="w-4 h-4 text-ocean-700 shrink-0" />
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-slate-700 focus:outline-none"
            >
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  Wilayah: {r}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-sand-50 border border-sand-200">
            <SlidersHorizontal className="w-4 h-4 text-ocean-700 shrink-0" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-slate-700 focus:outline-none"
            >
              <option value="rating">Rating Tertinggi</option>
              <option value="price_asc">Estimasi Termurah</option>
              <option value="price_desc">Estimasi Tertinggi</option>
              <option value="name">Nama (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                category === cat
                  ? 'bg-ocean-700 text-white shadow-sm'
                  : 'bg-sand-100 text-slate-700 hover:bg-sand-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {error && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-800 mb-6">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-96 rounded-3xl bg-sand-200/60 animate-pulse" />
          ))}
        </div>
      ) : destinations.length === 0 ? (
        <div className="rounded-3xl bg-white border border-sand-200 p-12 text-center">
          <p className="text-slate-600 font-medium">Tidak ada destinasi yang cocok dengan filter pencarian Anda.</p>
          <button
            type="button"
            onClick={() => {
              setQ('');
              setCategory('Semua');
              setRegion('Semua');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-ocean-700 text-white text-sm font-semibold"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      )}
    </div>
  );
}
