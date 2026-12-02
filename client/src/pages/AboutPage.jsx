import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Award, Users, ChevronDown, Compass } from 'lucide-react';

const FAQS = [
  {
    q: 'Apakah harga paket wisata di NusaLoka sudah termasuk pemandu lokal?',
    a: 'Ya, seluruh paket wisata kami sudah mencakup pemandu lokal berpengalaman dan bersertifikat di setiap destinasi, sehingga perjalanan lebih aman dan informatif.',
  },
  {
    q: 'Bagaimana cara membatalkan atau mengubah jadwal pesanan?',
    a: 'Anda dapat membuka halaman Cek Pesanan, masukkan kode booking (NLS-XXXXXX) atau email Anda, lalu klik Batalkan Pesanan maksimal H-7 sebelum keberangkatan.',
  },
  {
    q: 'Apakah saya bisa memesan perjalanan custom di luar paket yang tersedia?',
    a: 'Tentu saja! Anda bisa memilih mode Trip Custom Destinasi di halaman Pemesanan atau menghubungi tim konsultan kami lewat halaman Kontak.',
  },
  {
    q: 'Apa fungsi visualisasi 3D pada halaman destinasi?',
    a: 'Fitur 3D berbasis Three.js membantu Anda melihat gambaran geografis kepulauan Nusantara serta kontur diorama destinasi (pulau karst, gunung berapi, candi, dan danau kaldera) secara interaktif.',
  },
];

export default function AboutPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* Intro */}
      <section className="rounded-3xl bg-ocean-900 text-white p-8 sm:p-14 relative overflow-hidden">
        <div className="max-w-2xl space-y-4 relative z-10">
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold text-amber-300">
            <Compass className="w-4 h-4" /> Tentang NusaLoka
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight">
            Menghubungkan Wisatawan dengan Keaslian Nusantara
          </h1>
          <p className="text-teal-100 leading-relaxed">
            NusaLoka lahir dari semangat menghadirkan pengalaman wisata Indonesia yang modern, transparan, dan memberdayakan komunitas lokal dari Sabang hingga Raja Ampat.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-white border border-sand-200 p-6 shadow-sm space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Leaf className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-xl text-slate-900">Pariwisata Berkelanjutan</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Kami mengedukasi wisatawan tentang etika konservasi terumbu karang, satwa langka, dan pengurangan plastik sekali pakai di destinasi alam.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-sand-200 p-6 shadow-sm space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-teal-50 text-ocean-700 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-xl text-slate-900">Pemberdayaan Komunitas</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Bermitra langsung dengan pengelola homestay desa wisata, pemilik kapal lokal, pengrajin batik, dan pemandu daerah setempat.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-sand-200 p-6 shadow-sm space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-xl text-slate-900">Standar Layanan Teruji</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Setiap rute dan akomodasi melalui kurasi berkala demi memastikan kenyamanan, keselamatan, dan kejelasan biaya sejak awal.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto space-y-6">
        <div className="text-center">
          <span className="text-xs uppercase tracking-widest font-bold text-coral-500">FAQ</span>
          <h2 className="font-serif text-3xl font-bold text-slate-900 mt-1">
            Pertanyaan yang Sering Diajukan
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-sand-200 overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-900"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition ${openIdx === idx ? 'rotate-180' : ''}`}
                />
              </button>
              {openIdx === idx && (
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-sand-100 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            to="/kontak"
            className="inline-flex items-center px-6 py-3 rounded-xl bg-ocean-700 hover:bg-ocean-800 text-white text-sm font-semibold transition"
          >
            Masih Ada Pertanyaan? Hubungi Kami
          </Link>
        </div>
      </section>
    </div>
  );
}
