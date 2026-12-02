import { Link } from 'react-router-dom';
import { Heart, Trash2, MapPin, ArrowRight, Compass } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { formatRupiah } from '../lib/api';

export default function TripPlannerPage() {
  const { savedItems, updateItemNotes, removeItem } = useWishlist();

  const totalEstimate = savedItems.reduce(
    (sum, item) => sum + (Number(item.price_estimate) || 0),
    0
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-coral-500">
            Wishlist & Perencanaan
          </span>
          <h1 className="font-serif text-4xl font-bold text-slate-900 mt-1">
            Rencana Perjalanan Anda
          </h1>
          <p className="text-slate-600 mt-2">
            Simpan destinasi favorit, catat kebutuhan khusus, dan hitung estimasi anggaran liburan Anda.
          </p>
        </div>

        {savedItems.length > 0 && (
          <div className="rounded-2xl bg-ocean-900 text-white px-5 py-3.5 shrink-0">
            <span className="text-xs text-teal-200 block">Total Estimasi ({savedItems.length} Destinasi)</span>
            <span className="text-xl font-bold">{formatRupiah(totalEstimate)}</span>
          </div>
        )}
      </div>

      {savedItems.length === 0 ? (
        <div className="rounded-3xl bg-white border border-sand-200 p-14 text-center space-y-4">
          <Heart className="w-12 h-12 text-slate-300 mx-auto" />
          <h2 className="font-serif text-2xl font-bold text-slate-900">Belum Ada Destinasi Tersimpan</h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Klik ikon hati pada kartu destinasi mana pun untuk menambahkannya ke papan rencana perjalanan Anda.
          </p>
          <Link
            to="/destinasi"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ocean-700 text-white text-sm font-semibold"
          >
            <Compass className="w-4 h-4" />
            <span>Jelajahi Destinasi</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {savedItems.map((item) => (
            <div
              key={item.slug}
              className="rounded-3xl bg-white border border-sand-200 p-5 shadow-sm flex flex-col md:flex-row gap-5"
            >
              <img
                src={item.image_url}
                alt={item.name}
                className="w-full md:w-52 h-40 object-cover rounded-2xl bg-sand-100 shrink-0"
              />
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-ocean-700">
                      <MapPin className="w-3.5 h-3.5" /> {item.province}
                    </span>
                    <Link to={`/destinasi/${item.slug}`}>
                      <h3 className="font-bold text-xl text-slate-900 hover:text-ocean-700">
                        {item.name}
                      </h3>
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                    aria-label="Hapus destinasi"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <textarea
                  rows={2}
                  value={item.notes || ''}
                  onChange={(e) => updateItemNotes(item.slug, e.target.value)}
                  placeholder="Tulis catatan perjalanan (misal: bawa kamera underwater, berangkat pagi...)"
                  className="w-full px-3.5 py-2 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-sm font-bold text-ocean-800">
                    Est. {formatRupiah(item.price_estimate)} · {item.duration_suggestion}
                  </span>
                  <Link
                    to={`/booking?destination=${item.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-xs font-semibold transition"
                  >
                    <span>Pesan Sekarang</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
