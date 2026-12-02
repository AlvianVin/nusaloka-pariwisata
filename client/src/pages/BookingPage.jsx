import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, Calendar, Users, Ticket, ShieldCheck, ArrowRight } from 'lucide-react';
import { api, formatRupiah, formatDateID } from '../lib/api';

export default function BookingPage() {
  const [searchParams] = useSearchParams();
  const initialPkgSlug = searchParams.get('package') || '';
  const initialDestId = searchParams.get('destination') || '';

  const [packages, setPackages] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [mode, setMode] = useState(initialDestId && !initialPkgSlug ? 'destination' : 'package');
  const [selectedPkgId, setSelectedPkgId] = useState('');
  const [selectedDestId, setSelectedDestId] = useState(initialDestId);

  const [form, setForm] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    travel_date: '',
    guests: 2,
    special_requests: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    Promise.allSettled([api.getPackages(), api.getDestinations()]).then(([pkgRes, destRes]) => {
      if (pkgRes.status === 'fulfilled') {
        setPackages(pkgRes.value);
        if (initialPkgSlug) {
          const found = pkgRes.value.find((p) => p.slug === initialPkgSlug);
          if (found) setSelectedPkgId(String(found.id));
        } else if (pkgRes.value.length > 0 && !selectedPkgId) {
          setSelectedPkgId(String(pkgRes.value[0].id));
        }
      }
      if (destRes.status === 'fulfilled') {
        setDestinations(destRes.value);
        if (!initialDestId && destRes.value.length > 0) {
          setSelectedDestId(String(destRes.value[0].id));
        }
      }
    });
  }, [initialPkgSlug, initialDestId]);

  const selectedPackage = useMemo(
    () => packages.find((p) => String(p.id) === String(selectedPkgId)),
    [packages, selectedPkgId]
  );

  const selectedDestination = useMemo(
    () => destinations.find((d) => String(d.id) === String(selectedDestId)),
    [destinations, selectedDestId]
  );

  const unitPrice =
    mode === 'package'
      ? selectedPackage?.price || 0
      : selectedDestination?.price_estimate || 0;

  const totalPrice = unitPrice * (Number(form.guests) || 1);

  const minDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const payload = {
        package_id: mode === 'package' ? Number(selectedPkgId) : null,
        destination_id: mode === 'destination' ? Number(selectedDestId) : selectedPackage?.destination_id,
        ...form,
        guests: Number(form.guests),
      };
      const created = await api.createBooking(payload);
      setConfirmedBooking(created);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedBooking) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-14">
        <div className="rounded-3xl bg-white border border-sand-200 p-8 shadow-xl space-y-6">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="w-9 h-9 shrink-0" />
            <div>
              <span className="text-xs uppercase font-bold tracking-wider">Pemesanan Berhasil</span>
              <h1 className="font-serif text-3xl font-bold text-slate-900">E-Tiket Wisata Anda Terbit!</h1>
            </div>
          </div>

          <div className="rounded-2xl bg-ocean-900 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs text-teal-200 uppercase tracking-wider">Kode Booking</span>
              <div className="text-2xl font-mono font-bold tracking-widest mt-0.5">
                {confirmedBooking.booking_code}
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-semibold">
              Terkonfirmasi
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-y border-sand-100 py-5">
            <div>
              <span className="text-slate-400 text-xs block">Paket / Destinasi</span>
              <span className="font-semibold text-slate-900">
                {confirmedBooking.package_title || confirmedBooking.destination_name}
              </span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block">Tanggal Berangkat</span>
              <span className="font-semibold text-slate-900">{formatDateID(confirmedBooking.travel_date)}</span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block">Pemesan</span>
              <span className="font-semibold text-slate-900">
                {confirmedBooking.customer_name} ({confirmedBooking.guests} orang)
              </span>
            </div>
            <div>
              <span className="text-slate-400 text-xs block">Total Pembayaran</span>
              <span className="font-bold text-ocean-800 text-base">
                {formatRupiah(confirmedBooking.total_price)}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            Simpan kode booking di atas untuk mengecek atau mengelola pesanan Anda kapan saja di halaman{' '}
            <Link to="/pesanan" className="text-ocean-700 font-semibold underline">
              Cek Pesanan
            </Link>
            .
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to={`/pesanan?code=${confirmedBooking.booking_code}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ocean-700 text-white text-sm font-semibold"
            >
              <Ticket className="w-4 h-4" />
              <span>Lihat Detail Pesanan</span>
            </Link>
            <button
              type="button"
              onClick={() => setConfirmedBooking(null)}
              className="px-5 py-3 rounded-xl border border-sand-200 text-sm font-semibold text-slate-700 hover:bg-sand-50"
            >
              Buat Pesanan Lain
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-8">
        <span className="text-xs uppercase tracking-widest font-bold text-coral-500">
          Reservasi Online
        </span>
        <h1 className="font-serif text-4xl font-bold text-slate-900 mt-1">
          Pesan Perjalanan Anda
        </h1>
        <p className="text-slate-600 mt-2">
          Isi detail perjalanan Anda di bawah ini. Data pemesanan tersimpan langsung di database PostgreSQL dengan kode booking instan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 rounded-3xl bg-white border border-sand-200 p-6 sm:p-8 shadow-sm space-y-6"
        >
          {/* Mode Switch */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Jenis Pemesanan
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode('package')}
                className={`py-3 px-4 rounded-xl text-sm font-semibold border transition ${
                  mode === 'package'
                    ? 'bg-ocean-700 text-white border-ocean-700'
                    : 'bg-sand-50 text-slate-700 border-sand-200'
                }`}
              >
                Paket Wisata Lengkap
              </button>
              <button
                type="button"
                onClick={() => setMode('destination')}
                className={`py-3 px-4 rounded-xl text-sm font-semibold border transition ${
                  mode === 'destination'
                    ? 'bg-ocean-700 text-white border-ocean-700'
                    : 'bg-sand-50 text-slate-700 border-sand-200'
                }`}
              >
                Trip Custom Destinasi
              </button>
            </div>
          </div>

          {mode === 'package' ? (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Pilih Paket Wisata
              </label>
              <select
                value={selectedPkgId}
                onChange={(e) => setSelectedPkgId(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm font-medium focus:outline-none focus:border-ocean-600"
              >
                {packages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} — {formatRupiah(p.price)}/org
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Pilih Destinasi Tujuan
              </label>
              <select
                value={selectedDestId}
                onChange={(e) => setSelectedDestId(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm font-medium focus:outline-none focus:border-ocean-600"
              >
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.province}) — Est. {formatRupiah(d.price_estimate)}/org
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Tanggal Keberangkatan
              </label>
              <div className="relative">
                <input
                  type="date"
                  min={minDate}
                  required
                  value={form.travel_date}
                  onChange={(e) => setForm({ ...form, travel_date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Jumlah Peserta
              </label>
              <input
                type="number"
                min={1}
                max={mode === 'package' && selectedPackage ? selectedPackage.max_guests : 30}
                required
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Nama Lengkap Pemesan
              </label>
              <input
                type="text"
                required
                value={form.customer_name}
                onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                placeholder="Nama sesuai KTP/Paspor"
                className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Email Aktif
              </label>
              <input
                type="email"
                required
                value={form.customer_email}
                onChange={(e) => setForm({ ...form, customer_email: e.target.value })}
                placeholder="email@anda.com"
                className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Nomor WhatsApp / Telepon
            </label>
            <input
              type="tel"
              required
              value={form.customer_phone}
              onChange={(e) => setForm({ ...form, customer_phone: e.target.value })}
              placeholder="0812xxxxxxxx"
              className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Permintaan Khusus (Opsional)
            </label>
            <textarea
              rows={3}
              value={form.special_requests}
              onChange={(e) => setForm({ ...form, special_requests: e.target.value })}
              placeholder="Contoh: Menu makanan halal/vegetarian, penjemputan di bandara pagi..."
              className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
            />
          </div>

          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-sm text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-semibold shadow-lg transition disabled:opacity-60"
          >
            <span>{submitting ? 'Memproses Pesanan...' : 'Konfirmasi & Terbitkan Kode Booking'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Summary Card */}
        <aside className="lg:col-span-4 rounded-3xl bg-white border border-sand-200 p-6 shadow-sm space-y-5 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl font-bold text-slate-900">Ringkasan Biaya</h2>

          {(selectedPackage || selectedDestination) && (
            <div className="rounded-2xl overflow-hidden border border-sand-200 bg-sand-50">
              <img
                src={mode === 'package' ? selectedPackage?.image_url : selectedDestination?.image_url}
                alt="Pilihan wisata"
                className="w-full h-36 object-cover"
              />
              <div className="p-3.5">
                <p className="font-bold text-sm text-slate-900">
                  {mode === 'package' ? selectedPackage?.title : selectedDestination?.name}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {mode === 'package'
                    ? `${selectedPackage?.duration_days} Hari · ${selectedPackage?.destination_name}`
                    : `${selectedDestination?.duration_suggestion} · ${selectedDestination?.province}`}
                </p>
              </div>
            </div>
          )}

          <div className="space-y-2.5 text-sm border-y border-sand-100 py-4">
            <div className="flex justify-between text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-ocean-600" /> Harga per peserta
              </span>
              <span className="font-semibold text-slate-900">{formatRupiah(unitPrice)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-ocean-600" /> Jumlah peserta
              </span>
              <span className="font-semibold text-slate-900">{form.guests} orang</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">Total Estimasi</span>
            <span className="text-2xl font-bold text-ocean-800">{formatRupiah(totalPrice)}</span>
          </div>

          <div className="rounded-2xl bg-teal-50 border border-teal-200 p-3.5 flex items-start gap-2.5 text-xs text-teal-900">
            <ShieldCheck className="w-4 h-4 text-ocean-700 shrink-0 mt-0.5" />
            <span>Gratis pembatalan fleksibel hingga H-7 keberangkatan langsung dari halaman Cek Pesanan.</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
