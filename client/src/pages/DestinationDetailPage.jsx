import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Star,
  Clock,
  Calendar,
  Heart,
  CheckCircle2,
  ArrowLeft,
  Send,
} from 'lucide-react';
import { api, formatRupiah } from '../lib/api';
import { useWishlist } from '../context/WishlistContext';
import DestinationBiome3D from '../components/three/DestinationBiome3D';
import PackageCard from '../components/PackageCard';

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const { isSaved, toggleSave } = useWishlist();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Review form state
  const [reviewForm, setReviewForm] = useState({
    author_name: '',
    author_city: '',
    rating: 5,
    visit_month: 'Desember 2026',
    comment: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [reviewMsg, setReviewMsg] = useState('');

  useEffect(() => {
    setLoading(true);
    api
      .getDestination(slug)
      .then((data) => setDestination(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setReviewMsg('');
    try {
      const res = await api.createReview(slug, reviewForm);
      setDestination((prev) => ({
        ...prev,
        rating: res.destinationStats.rating,
        review_count: res.destinationStats.review_count,
        reviews: [res.review, ...(prev.reviews || [])],
      }));
      setReviewForm({
        author_name: '',
        author_city: '',
        rating: 5,
        visit_month: 'Desember 2026',
        comment: '',
      });
      setReviewMsg('Ulasan Anda berhasil disimpan ke PostgreSQL!');
    } catch (err) {
      setReviewMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 space-y-6">
        <div className="h-80 rounded-3xl bg-sand-200/70 animate-pulse" />
        <div className="h-64 rounded-3xl bg-sand-200/70 animate-pulse" />
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-slate-900">Destinasi Tidak Ditemukan</h1>
        <p className="text-slate-600 mt-2">{error || 'Maaf, destinasi yang Anda cari tidak tersedia.'}</p>
        <Link
          to="/destinasi"
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-xl bg-ocean-700 text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Destinasi
        </Link>
      </div>
    );
  }

  const saved = isSaved(destination.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <Link
        to="/destinasi"
        className="inline-flex items-center gap-2 text-sm font-semibold text-ocean-700 hover:text-ocean-800"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Semua Destinasi</span>
      </Link>

      {/* Hero Photo + Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 rounded-3xl overflow-hidden shadow-lg bg-sand-100 min-h-[340px]">
          <img
            src={destination.image_url}
            alt={destination.name}
            className="w-full h-full object-cover max-h-[460px]"
          />
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-white border border-sand-200 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-ocean-700/10 text-ocean-800 text-xs font-semibold">
                {destination.category}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-600">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                {destination.rating} ({destination.review_count} ulasan)
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              {destination.name}
            </h1>

            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin className="w-4 h-4 text-coral-500" />
              <span>
                {destination.province} · Wilayah {destination.region}
              </span>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {destination.description}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-sand-50 border border-sand-200">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-ocean-600" />
                  Waktu Terbaik
                </span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                  {destination.best_time}
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-sand-50 border border-sand-200">
                <span className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-ocean-600" />
                  Durasi Ideal
                </span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                  {destination.duration_suggestion}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-sand-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs text-slate-500 block">Estimasi Biaya Mulai</span>
              <span className="text-2xl font-bold text-ocean-800">
                {formatRupiah(destination.price_estimate)}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => toggleSave(destination)}
                className={`p-3 rounded-xl border transition ${
                  saved
                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                    : 'bg-sand-50 border-sand-200 text-slate-700 hover:bg-sand-100'
                }`}
                aria-label="Simpan ke rencana perjalanan"
              >
                <Heart className={`w-5 h-5 ${saved ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
              <Link
                to={`/booking?destination=${destination.id}`}
                className="px-5 py-3 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-sm font-semibold shadow transition"
              >
                Pesan Perjalanan
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Three.js Diorama + Highlights & Facilities */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6">
          <DestinationBiome3D biome={destination.biome_type} title={destination.name} />
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-3xl bg-white border border-sand-200 p-6 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4">
              Daya Tarik Utama
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(destination.highlights || []).map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-ocean-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white border border-sand-200 p-6 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4">
              Fasilitas Tersedia
            </h2>
            <div className="flex flex-wrap gap-2">
              {(destination.facilities || []).map((fac, i) => (
                <span
                  key={i}
                  className="px-3.5 py-2 rounded-xl bg-sand-50 border border-sand-200 text-xs sm:text-sm font-medium text-slate-700"
                >
                  {fac}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Tour Packages */}
      {destination.packages && destination.packages.length > 0 && (
        <section>
          <h2 className="font-serif text-3xl font-bold text-slate-900 mb-6">
            Paket Wisata ke {destination.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destination.packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </section>
      )}

      {/* Traveler Reviews + Submit Review */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-serif text-3xl font-bold text-slate-900">
            Ulasan Wisatawan ({destination.reviews?.length || 0})
          </h2>

          {destination.reviews && destination.reviews.length > 0 ? (
            <div className="space-y-4">
              {destination.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl bg-white border border-sand-200 p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{rev.author_name}</h4>
                      <span className="text-xs text-slate-500">
                        {rev.author_city} · Berkunjung {rev.visit_month}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-4 h-4 ${
                            idx < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">Belum ada ulasan. Jadilah yang pertama berbagi pengalaman!</p>
          )}
        </div>

        {/* Review Form */}
        <form
          onSubmit={handleReviewSubmit}
          className="lg:col-span-5 rounded-3xl bg-white border border-sand-200 p-6 shadow-sm space-y-4"
        >
          <h3 className="font-serif text-2xl font-bold text-slate-900">Tulis Ulasan Anda</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap</label>
              <input
                type="text"
                required
                value={reviewForm.author_name}
                onChange={(e) => setReviewForm({ ...reviewForm, author_name: e.target.value })}
                placeholder="Contoh: Raka Pratama"
                className="w-full px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kota Asal</label>
              <input
                type="text"
                value={reviewForm.author_city}
                onChange={(e) => setReviewForm({ ...reviewForm, author_city: e.target.value })}
                placeholder="Contoh: Bandung"
                className="w-full px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Rating</label>
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none"
              >
                <option value={5}>5 ★ - Luar Biasa</option>
                <option value={4}>4 ★ - Sangat Bagus</option>
                <option value={3}>3 ★ - Cukup Baik</option>
                <option value={2}>2 ★ - Kurang</option>
                <option value={1}>1 ★ - Buruk</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Bulan Kunjungan</label>
              <input
                type="text"
                value={reviewForm.visit_month}
                onChange={(e) => setReviewForm({ ...reviewForm, visit_month: e.target.value })}
                placeholder="Desember 2026"
                className="w-full px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Pengalaman Anda</label>
            <textarea
              required
              rows={3}
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              placeholder="Ceritakan hal paling berkesan dari perjalanan Anda..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-ocean-700 hover:bg-ocean-800 text-white text-sm font-semibold transition disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            <span>{submitting ? 'Mengirim...' : 'Kirim Ulasan'}</span>
          </button>

          {reviewMsg && (
            <p className="text-xs font-medium text-ocean-700 bg-teal-50 border border-teal-200 rounded-xl p-3">
              {reviewMsg}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
