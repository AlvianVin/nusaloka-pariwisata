import { Link } from 'react-router-dom';
import { Calendar, Users, Star, ArrowRight } from 'lucide-react';
import { formatRupiah } from '../lib/api';

export default function PackageCard({ pkg }) {
  const discountPct =
    pkg.original_price && pkg.original_price > pkg.price
      ? Math.round(((pkg.original_price - pkg.price) / pkg.original_price) * 100)
      : 0;

  return (
    <article className="group rounded-3xl bg-white border border-sand-200 overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col">
      <div className="relative h-52 overflow-hidden bg-sand-100">
        <img
          src={pkg.image_url}
          alt={pkg.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          loading="lazy"
        />
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          {pkg.is_popular && (
            <span className="rounded-full bg-coral-500 text-white text-xs font-semibold px-3 py-1 shadow">
              Terlaris
            </span>
          )}
          {discountPct > 0 && (
            <span className="rounded-full bg-emerald-600 text-white text-xs font-semibold px-2.5 py-1 shadow">
              Hemat {discountPct}%
            </span>
          )}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
          <span className="font-semibold text-ocean-700">{pkg.destination_name || pkg.province}</span>
          <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {pkg.rating}
          </span>
        </div>

        <Link to={`/paket/${pkg.slug}`}>
          <h3 className="font-bold text-lg text-slate-900 group-hover:text-ocean-700 transition leading-snug">
            {pkg.title}
          </h3>
        </Link>
        <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 flex-1">{pkg.subtitle}</p>

        <div className="flex items-center gap-4 text-xs text-slate-500 mt-4">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-ocean-600" />
            {pkg.duration_days} Hari
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-ocean-600" />
            Maks. {pkg.max_guests} org
          </span>
          <span className="px-2 py-0.5 rounded-md bg-sand-100 text-slate-700 font-medium">
            {pkg.difficulty}
          </span>
        </div>

        <div className="mt-4 pt-4 border-t border-sand-100 flex items-center justify-between gap-3">
          <div>
            {pkg.original_price && pkg.original_price > pkg.price && (
              <span className="text-xs text-slate-400 line-through block">
                {formatRupiah(pkg.original_price)}
              </span>
            )}
            <span className="font-bold text-lg text-ocean-800">
              {formatRupiah(pkg.price)}
              <span className="text-xs font-normal text-slate-500"> /org</span>
            </span>
          </div>

          <Link
            to={`/booking?package=${pkg.slug}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-ocean-700 hover:bg-ocean-800 text-white text-xs font-semibold transition"
          >
            <span>Pesan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
