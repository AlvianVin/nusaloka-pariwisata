import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { api, formatRupiah } from '../lib/api';
import PackageCard from '../components/PackageCard';

export default function PackagesPage() {
  const [packages, setPackages] = useState([]);
  const [q, setQ] = useState('');
  const [maxPrice, setMaxPrice] = useState(8000000);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getPackages({ q, max_price: maxPrice })
      .then((data) => setPackages(data))
      .catch(() => setPackages([]))
      .finally(() => setLoading(false));
  }, [q, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-8">
        <span className="text-xs uppercase tracking-widest font-bold text-coral-500">
          Paket Terkurasi
        </span>
        <h1 className="font-serif text-4xl font-bold text-slate-900 mt-1">
          Paket Wisata Siap Berangkat
        </h1>
        <p className="text-slate-600 mt-2">
          Lengkap dengan akomodasi, transportasi lokal, pemandu berpengalaman, dan itinerary yang tertata rapi.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-3xl bg-white border border-sand-200 p-5 mb-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center shadow-sm">
        <div className="md:col-span-7 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-200">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cari paket Phinisi, Bromo, Raja Ampat..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
        </div>
        <div className="md:col-span-5 space-y-1">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Batas Harga Maksimal</span>
            <span className="text-ocean-700">{formatRupiah(maxPrice)}</span>
          </div>
          <input
            type="range"
            min={1500000}
            max={8000000}
            step={250000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-ocean-700"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-96 rounded-3xl bg-sand-200/60 animate-pulse" />
          ))}
        </div>
      ) : packages.length === 0 ? (
        <div className="rounded-3xl bg-white border border-sand-200 p-12 text-center text-slate-600">
          Tidak ada paket wisata sesuai filter Anda. Coba naikkan batas anggaran atau ubah kata kunci.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      )}
    </div>
  );
}
