import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import { api } from '../lib/api';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setStatus({ type: '', message: '' });
    try {
      const res = await api.subscribeNewsletter(email);
      setStatus({ type: 'success', message: res.message });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-ocean-900 text-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-500/20 border border-teal-400/30 text-teal-300 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-serif font-bold text-xl text-white">NusaLoka</span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              Platform pariwisata modern untuk menjelajahi destinasi alam, bahari, dan budaya terbaik di seluruh kepulauan Indonesia dengan pengalaman 3D interaktif.
            </p>
            <div className="space-y-1.5 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                <span>Jl. Kemang Raya No. 88, Jakarta Selatan</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-teal-400" />
                <span>+62 21 5550 8899</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-teal-400" />
                <span>halo@nusaloka.id</span>
              </div>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-semibold text-white mb-4">Jelajahi</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/destinasi" className="hover:text-teal-300 transition">Semua Destinasi</Link></li>
              <li><Link to="/paket" className="hover:text-teal-300 transition">Paket Wisata Unggulan</Link></li>
              <li><Link to="/artikel" className="hover:text-teal-300 transition">Panduan & Artikel</Link></li>
              <li><Link to="/rencana" className="hover:text-teal-300 transition">Rencana Perjalanan</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-4">Layanan</h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link to="/booking" className="hover:text-teal-300 transition">Pemesanan Online</Link></li>
              <li><Link to="/pesanan" className="hover:text-teal-300 transition">Cek Status Pesanan</Link></li>
              <li><Link to="/tentang" className="hover:text-teal-300 transition">Tentang NusaLoka</Link></li>
              <li><Link to="/kontak" className="hover:text-teal-300 transition">Hubungi Konsultan Tur</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-white mb-2">Inspirasi Liburan Mingguan</h4>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              Dapatkan info promo paket wisata, rekomendasi musim terbaik, dan rute tersembunyi langsung ke email Anda.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="flex rounded-xl overflow-hidden border border-white/15 bg-white/5 focus-within:border-teal-400">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full bg-transparent px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-3.5 bg-coral-500 hover:bg-coral-600 text-white flex items-center justify-center transition disabled:opacity-60"
                  aria-label="Langganan newsletter"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {status.message && (
                <p className={`text-xs flex items-center gap-1.5 ${status.type === 'success' ? 'text-teal-300' : 'text-rose-300'}`}>
                  {status.type === 'success' && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                  <span>{status.message}</span>
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} NusaLoka Pariwisata. Dibangun dengan React, Node.js, Three.js & PostgreSQL.</p>
          <p>Wisata Berkelanjutan untuk Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
