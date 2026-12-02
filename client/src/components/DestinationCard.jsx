import { Link } from 'react-router-dom';
import { Heart, MapPin, Star, Clock } from 'lucide-react';
import { formatRupiah } from '../lib/api';
import { useWishlist } from '../context/WishlistContext';

export default function DestinationCard({ destination }) {
  const { isSaved, toggleSave } = useWishlist();
  const saved = isSaved(destination.slug);

  return (
    <article className="group rounded-3xl bg-white border border-sand-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col">
      <div className="relative h-56 overflow-hidden bg-sand-100">
        <Link to={`/destinasi/${destination.slug}`} className="block w-full h-full">
          <img
            src={destination.image_url}
            alt={destination.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            loading="lazy"
          />
        </Link>
        <div className="absolute inset-x-0 top-0 p-3.5 flex items-center justify-between pointer-events-none">
          <span className="rounded-full bg-slate-950/65 backdrop-blur-md text-white text-xs font-medium px-3 py-1">
            {destination.category}
          </span>
          <button
            type="button"
            onClick={() => toggleSave(destination)}
            className="pointer-events-auto w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow transition"
            aria-label={saved ? 'Hapus dari rencana' : 'Simpan ke rencana'}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-rose-500 text-rose-500' : 'text-slate-700'}`} />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
          <span className="inline-flex items-center gap-1 font-medium text-ocean-700">
            <MapPin className="w-3.5 h-3.5" />
            {destination.province}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {destination.rating} ({destination.review_count})
          </span>
        </div>

        <Link to={`/destinasi/${destination.slug}`}>
          <h3 className="font-bold text-lg text-slate-900 group-hover:text-ocean-700 transition leading-snug">
            {destination.name}
          </h3>
        </Link>

        <p className="text-sm text-slate-600 mt-2 line-clamp-2 flex-1">
          {destination.short_description}
        </p>

        <div className="mt-4 pt-4 border-t border-sand-100 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] text-slate-400 block">Estimasi mulai</span>
            <span className="font-bold text-ocean-800">{formatRupiah(destination.price_estimate)}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5" />
            <span>{destination.duration_suggestion}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
