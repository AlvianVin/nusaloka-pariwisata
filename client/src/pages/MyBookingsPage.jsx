import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Ticket, Calendar, Users, XCircle } from 'lucide-react';
import { api, formatRupiah, formatDateID } from '../lib/api';

export default function MyBookingsPage() {
  const [searchParams] = useSearchParams();
  const [code, setCode] = useState(searchParams.get('code') || '');
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const runLookup = async (lookupCode, lookupEmail) => {
    if (!lookupCode.trim() && !lookupEmail.trim()) return;
    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const params = {};
      if (lookupCode.trim()) params.code = lookupCode.trim();
      if (lookupEmail.trim()) params.email = lookupEmail.trim();
      const res = await api.lookupBookings(params);
      setBookings(res);
    } catch (err) {
      setError(err.message);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialCode = searchParams.get('code');
    if (initialCode) {
      runLookup(initialCode, '');
    }
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    runLookup(code, email);
  };

  const handleCancel = async (bookingCode) => {
    try {
      const updated = await api.cancelBooking(bookingCode);
      setBookings((prev) =>
        prev.map((b) => (b.booking_code === bookingCode ? { ...b, status: updated.status } : b))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <span className="text-xs uppercase tracking-widest font-bold text-coral-500">
          Kelola Reservasi
        </span>
        <h1 className="font-serif text-4xl font-bold text-slate-900 mt-1">
          Cek Status Pesanan
        </h1>
        <p className="text-slate-600 mt-2">
          Masukkan kode booking (contoh: <code className="bg-sand-200/70 px-1.5 py-0.5 rounded">NLS-XXXXXX</code>) atau email pemesan untuk melihat detail e-tiket Anda.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-white border border-sand-200 p-5 sm:p-6 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
      >
        <div className="sm:col-span-5">
          <label className="block text-xs font-semibold text-slate-700 mb-1">Kode Booking</label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="NLS-A1B2C3"
            className="w-full px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-200 text-sm uppercase focus:outline-none focus:border-ocean-600"
          />
        </div>
        <div className="sm:col-span-5">
          <label className="block text-xs font-semibold text-slate-700 mb-1">Atau Email Pemesan</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@anda.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-ocean-700 hover:bg-ocean-800 text-white text-sm font-semibold transition"
        >
          <Search className="w-4 h-4" />
          <span>Cari</span>
        </button>
      </form>

      {error && (
        <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="h-44 rounded-3xl bg-sand-200/60 animate-pulse" />
      ) : searched && bookings.length === 0 ? (
        <div className="rounded-3xl bg-white border border-sand-200 p-10 text-center space-y-3">
          <Ticket className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="font-medium text-slate-700">Pesanan tidak ditemukan.</p>
          <Link to="/booking" className="inline-block text-sm font-semibold text-ocean-700 underline">
            Buat Pemesanan Baru →
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="rounded-3xl bg-white border border-sand-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono font-bold text-ocean-800 bg-ocean-700/10 px-3 py-1 rounded-lg text-sm">
                    {b.booking_code}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      b.status === 'confirmed'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {b.status === 'confirmed' ? 'Terkonfirmasi' : 'Dibatalkan'}
                  </span>
                </div>

                <h3 className="font-bold text-lg text-slate-900">
                  {b.package_title || b.destination_name}
                </h3>

                <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-ocean-600" />
                    {formatDateID(b.travel_date)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-ocean-600" />
                    {b.guests} Peserta ({b.customer_name})
                  </span>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3">
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Total</span>
                  <span className="text-xl font-bold text-ocean-800">{formatRupiah(b.total_price)}</span>
                </div>
                {b.status === 'confirmed' && (
                  <button
                    type="button"
                    onClick={() => handleCancel(b.booking_code)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 px-3 py-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 transition"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Batalkan Pesanan
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
