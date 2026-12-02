import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { api, formatDateID } from '../lib/api';

export default function ArticleDetailPage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getArticle(slug)
      .then((data) => setArticle(data))
      .catch(() => setArticle(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="h-80 rounded-3xl bg-sand-200/70 animate-pulse" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold">Artikel Tidak Ditemukan</h1>
        <Link to="/artikel" className="inline-block mt-4 text-ocean-700 font-semibold">
          ← Kembali ke Panduan
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <Link to="/artikel" className="inline-flex items-center gap-2 text-sm font-semibold text-ocean-700">
        <ArrowLeft className="w-4 h-4" />
        <span>Semua Artikel</span>
      </Link>

      <div className="space-y-3">
        <span className="inline-block px-3 py-1 rounded-full bg-ocean-700/10 text-ocean-800 text-xs font-semibold">
          {article.category}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
          {article.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <User className="w-3.5 h-3.5" /> {article.author_name}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" /> {formatDateID(article.published_at)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Baca {article.read_time}
          </span>
        </div>
      </div>

      <div className="rounded-3xl overflow-hidden shadow-md bg-sand-100 h-72 sm:h-96">
        <img src={article.image_url} alt={article.title} className="w-full h-full object-cover" />
      </div>

      <div className="rounded-3xl bg-white border border-sand-200 p-6 sm:p-8 shadow-sm space-y-4 text-slate-700 leading-relaxed">
        {article.content.split('\n\n').map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
    </article>
  );
}
