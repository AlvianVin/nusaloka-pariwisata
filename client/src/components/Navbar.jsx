import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Compass, Heart, Menu, X, Ticket } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/destinasi', label: 'Destinasi' },
  { to: '/paket', label: 'Paket Wisata' },
  { to: '/artikel', label: 'Panduan' },
  { to: '/pesanan', label: 'Cek Pesanan' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/kontak', label: 'Kontak' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { savedItems } = useWishlist();

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-sand-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-ocean-700 text-white flex items-center justify-center shadow-sm group-hover:bg-ocean-600 transition">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif font-bold text-xl tracking-tight text-slate-900">NusaLoka</span>
            <span className="hidden sm:block text-[10px] uppercase tracking-widest text-ocean-700 font-semibold -mt-1">
              Pesona Nusantara
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? 'bg-ocean-700/10 text-ocean-800 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-sand-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/rencana"
            className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-sand-200 bg-white hover:bg-sand-100 text-sm font-medium text-slate-700 transition"
            title="Rencana Perjalanan & Wishlist"
          >
            <Heart className={`w-4 h-4 ${savedItems.length > 0 ? 'fill-rose-500 text-rose-500' : 'text-slate-500'}`} />
            <span className="hidden sm:inline">Rencana</span>
            {savedItems.length > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-coral-500 text-white text-[11px] font-bold">
                {savedItems.length}
              </span>
            )}
          </Link>

          <Link
            to="/booking"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ocean-700 hover:bg-ocean-800 text-white text-sm font-semibold shadow-sm transition"
          >
            <Ticket className="w-4 h-4" />
            <span>Pesan Tur</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl border border-sand-200 bg-white text-slate-700"
            aria-label="Buka menu navigasi"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-sand-200 bg-white px-4 py-4 space-y-1.5">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  isActive ? 'bg-ocean-700 text-white' : 'text-slate-700 hover:bg-sand-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/booking"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-coral-500 text-white text-sm font-semibold"
          >
            <Ticket className="w-4 h-4" />
            <span>Pesan Paket Wisata</span>
          </Link>
        </div>
      )}
    </header>
  );
}
