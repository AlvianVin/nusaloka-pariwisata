import { useEffect, useState } from 'react';
import { Database, AlertTriangle } from 'lucide-react';
import { api } from '../lib/api';

export default function DbStatusBanner() {
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    api
      .getHealth()
      .then(() => setErrorMsg(''))
      .catch((err) => {
        setErrorMsg(
          err.message ||
            'Backend atau database PostgreSQL belum terhubung. Jalankan Docker Postgres dan server Node.js.'
        );
      });
  }, []);

  if (!errorMsg) return null;

  return (
    <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-xs sm:text-sm text-amber-900">
      <div className="max-w-7xl mx-auto flex items-center gap-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
        <p className="flex-1">
          <span className="font-semibold">Status Database: </span>
          {errorMsg} Jalankan <code className="bg-amber-100 px-1.5 py-0.5 rounded">docker compose up -d</code> lalu{' '}
          <code className="bg-amber-100 px-1.5 py-0.5 rounded">npm run db:init</code>.
        </p>
        <Database className="w-4 h-4 text-amber-600 shrink-0 hidden sm:block" />
      </div>
    </div>
  );
}
