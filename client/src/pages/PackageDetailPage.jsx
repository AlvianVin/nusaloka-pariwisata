import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Users, Check, X, Star, MapPin } from 'lucide-react';
import { api, formatRupiah } from '../lib/api';

export default function PackageDetailPage() {
  const { slug } = useParams();
  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getPackage(slug)
      .then((data) => setPkg(data))
      .catch(() => setPkg(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="h-96 rounded-3xl bg-sand-200/70 animate-pulse" />
      </div>
    );
  }

  if (!pkg) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold">Paket Wisata Tidak Ditemukan</h1>
        <Link to="/paket" className="inline-block mt-4 text-ocean-700 font-semibold">
          ← Kembali ke Daftar Paket
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <Link to="/paket" className="inline-flex items-center gap-2 text-sm font-semibold text-ocean-700">
        <ArrowLeft className="w-4 h-4" />
        <span>Semua Paket Wisata</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Content */}
        <div className="lg:col-span-8 space-y-8">
          <div className="rounded-3xl overflow-hidden shadow-lg bg-sand-100 h-[340px] sm:h-[420px]">
            <img src={pkg.image_url} alt={pkg.title} className="w-full h-full object-cover" />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <Link
                to={`/destinasi/${pkg.destination_slug}`}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-ocean-700/10 text-ocean-800"
              >
                <MapPin className="w-3.5 h-3.5" />
                {pkg.destination_name}
              </Link>
              <span className="inline-flex items-center gap-1 text-amber-600">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {pkg.rating}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">{pkg.title}</h1>
            <p className="text-slate-600 text-base">{pkg.subtitle}</p>
          </div>

          {/* Itinerary */}
          <div className="rounded-3xl bg-white border border-sand-200 p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-6">
              Rencana Perjalanan (Itinerary)
            </h2>
            <div className="space-y-5">
              {(pkg.itinerary || []).map((item) => (
                <div key={item.day} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-2xl bg-ocean-700 text-white font-bold text-sm flex flex-col items-center justify-center">
                    <span className="text-[10px] uppercase opacity-80">Hari</span>
                    <span>{item.day}</span>
                  </div>
                  <div className="pb-5 border-b border-sand-100 flex-1 last:border-0">
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions / Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-sand-200 p-6 shadow-sm">
              <h3 className="font-bold text-lg text-slate-900 mb-4">Termasuk dalam Paket</h3>
              <ul className="space-y-2.5">
                {(pkg.inclusions || []).map((inc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-sand-200 p-6 shadow-sm">
              <h3 className="font-bold text-lg text-slate-900 mb-4">Tidak Termasuk</h3>
              <ul className="space-y-2.5">
                {(pkg.exclusions || []).map((exc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-white border border-sand-200 p-6 shadow-lg space-y-5">
          <div>
            {pkg.original_price && pkg.original_price > pkg.price && (
              <span className="text-sm text-slate-400 line-through block">
                {formatRupiah(pkg.original_price)}
              </span>
            )}
            <div className="text-3xl font-bold text-ocean-800">
              {formatRupiah(pkg.price)}
              <span className="text-sm font-normal text-slate-500"> / orang</span>
            </div>
          </div>

          <div className="space-y-2.5 text-sm text-slate-700 border-y border-sand-100 py-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-slate-500">
                <Calendar className="w-4 h-4 text-ocean-600" /> Durasi
              </span>
              <span className="font-semibold">{pkg.duration_days} Hari</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-slate-500">
                <Users className="w-4 h-4 text-ocean-600" /> Kapasitas
              </span>
              <span className="font-semibold">Maks. {pkg.max_guests} Peserta</span>
            </div>
          </div>

          <Link
            to={`/booking?package=${pkg.slug}`}
            className="block w-full text-center py-3.5 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-semibold shadow transition"
          >
            Lanjutkan Pemesanan
          </Link>

          <Link
            to={`/destinasi/${pkg.destination_slug}`}
            className="block w-full text-center py-2.5 rounded-xl border border-sand-200 hover:bg-sand-50 text-sm font-semibold text-slate-700 transition"
          >
            Lihat Diorama 3D Destinasi
          </Link>
        </aside>
      </div>
    </div>
  );
}
