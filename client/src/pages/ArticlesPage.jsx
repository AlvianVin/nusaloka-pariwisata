import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, User } from 'lucide-react';
import { api, formatDateID } from '../lib/api';

const ARTICLE_CATEGORIES = ['Semua', 'Tips Perjalanan', 'Destinasi', 'Budaya & Adat', 'Petualangan'];

export default function ArticlesPage() {
  const [category, setCategory] = useState('Semua');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getArticles(category)
      .then((data) => setArticles(data))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="max-w-2xl">
        <span className="text-xs uppercase tracking-widest font-bold text-coral-500">
          Jurnal & Panduan
        </span>
        <h1 className="font-serif text-4xl font-bold text-slate-900 mt-1">
          Artikel & Panduan Wisata
        </h1>
        <p className="text-slate-600 mt-2">
          Tips persiapan, etika budaya lokal, hingga rekomendasi musim terbaik untuk menjelajahi Indonesia.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {ARTICLE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
              category === cat
                ? 'bg-ocean-700 text-white'
                : 'bg-white border border-sand-200 text-slate-700 hover:bg-sand-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-72 rounded-3xl bg-sand-200/60 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.map((art) => (
            <Link
              key={art.id}
              to={`/artikel/${art.slug}`}
              className="group rounded-3xl bg-white border border-sand-200 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col sm:flex-row"
            >
              <div className="sm:w-56 h-52 sm:h-auto shrink-0 overflow-hidden bg-sand-100">
                <img
                  src={art.image_url}
                  alt={art.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ocean-700 mb-2">
                    <BookOpen className="w-3.5 h-3.5" />
                    {art.category}
                  </span>
                  <h2 className="font-bold text-xl text-slate-900 group-hover:text-ocean-700 transition leading-snug">
                    {art.title}
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-3">{art.excerpt}</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-400 mt-4 pt-3 border-t border-sand-100">
                  <span className="inline-flex items-center gap-1">
                    <User className="w-3.5 h-3.5" /> {art.author_name}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {art.read_time}
                  </span>
                  <span>{formatDateID(art.published_at)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
