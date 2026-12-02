import { useState } from 'react';
import { Mail, MapPin, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';
import { api } from '../lib/api';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback({ type: '', text: '' });
    try {
      const res = await api.sendInquiry(form);
      setFeedback({ type: 'success', text: res.message });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-10">
        <span className="text-xs uppercase tracking-widest font-bold text-coral-500">Hubungi Kami</span>
        <h1 className="font-serif text-4xl font-bold text-slate-900 mt-1">
          Konsultasi Perjalanan Anda
        </h1>
        <p className="text-slate-600 mt-2">
          Punya rencana wisata grup kantor, study tour, atau perjalanan privat? Kirimkan pesan kepada konsultan wisata kami.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-3xl bg-ocean-900 text-white p-7 space-y-6">
            <h2 className="font-serif text-2xl font-bold">Informasi Kantor</h2>
            <div className="space-y-4 text-sm text-teal-100">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Kantor Pusat Jakarta</div>
                  <span>Jl. Kemang Raya No. 88, Mampang Prapatan, Jakarta Selatan 12730</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Telepon & WhatsApp</div>
                  <span>+62 21 5550 8899 / +62 811 9988 7766</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Email Resmi</div>
                  <span>halo@nusaloka.id</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Jam Operasional</div>
                  <span>Senin – Minggu, 08.00 – 21.00 WIB</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-3xl bg-white border border-sand-200 p-6 sm:p-8 shadow-sm space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Nama Anda</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Nama lengkap"
                className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Alamat Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="email@anda.com"
                className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Subjek Pertanyaan</label>
            <input
              type="text"
              required
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              placeholder="Contoh: Penawaran Paket Rombongan Raja Ampat 15 Orang"
              className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Pesan Detail</label>
            <textarea
              rows={5}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tuliskan rencana tanggal, jumlah peserta, dan preferensi Anda..."
              className="w-full px-4 py-3 rounded-xl bg-sand-50 border border-sand-200 text-sm focus:outline-none focus:border-ocean-600"
            />
          </div>

          {feedback.text && (
            <div
              className={`rounded-xl p-3.5 text-sm flex items-center gap-2 ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                  : 'bg-rose-50 border border-rose-200 text-rose-700'
              }`}
            >
              {feedback.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
              <span>{feedback.text}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-coral-500 hover:bg-coral-600 text-white text-sm font-semibold shadow transition disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            <span>{loading ? 'Mengirim Pesan...' : 'Kirim Pesan'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
